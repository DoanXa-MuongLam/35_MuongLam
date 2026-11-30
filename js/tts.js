/**
 * BỘ ĐỌC TRỢ NĂNG DÀNH CHO ĐỒNG BÀO VÀ NGƯỜI CAO TUỔI (TEXT-TO-SPEECH)
 * Tích hợp Web Speech API đọc to nội dung thẻ Fact-Check và bài viết Gương Sáng.
 */

class MuongLamTTS {
  constructor() {
    this.synth = window.speechSynthesis;
    this.currentUtterance = null;
    this.isPlaying = false;
    this.currentActiveBtn = null;
    this.rate = 1.0;
    this.floatingBar = null;

    this.initFloatingBar();
  }

  initFloatingBar() {
    if (document.getElementById('ttsFloatingBar')) {
      this.floatingBar = document.getElementById('ttsFloatingBar');
      return;
    }
    if (!document.body) {
      document.addEventListener('DOMContentLoaded', () => this.initFloatingBar());
      return;
    }

    // Tạo thanh điều khiển đọc nổi ở đáy màn hình khi kích hoạt đọc bài
    const bar = document.createElement('div');
    bar.id = 'ttsFloatingBar';
    bar.className = 'fixed bottom-4 left-1/2 -translate-x-1/2 z-50 bg-slate-900/95 backdrop-blur text-white px-4 py-2.5 rounded-full shadow-2xl flex items-center gap-3 border border-red-500/50 transition-all duration-300 transform translate-y-24 opacity-0 pointer-events-none max-w-[90vw]';
    bar.innerHTML = `
      <div class="flex items-center gap-2">
        <span class="relative flex h-3 w-3">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span class="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
        </span>
        <span class="text-xs font-bold text-amber-300 whitespace-nowrap" id="ttsStatusText">Đang đọc bài viết...</span>
      </div>
      <div class="h-4 w-px bg-slate-700"></div>
      <div class="flex items-center gap-1.5">
        <button id="ttsTogglePlayBtn" class="p-1.5 rounded-full hover:bg-slate-800 text-white transition" title="Tạm dừng/Tiếp tục">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" id="ttsPlayPauseIcon">
            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd"></path>
          </svg>
        </button>
        <button id="ttsSpeedBtn" class="px-2 py-0.5 rounded text-xs font-bold bg-slate-800 hover:bg-slate-700 text-amber-300 transition" title="Đổi tốc độ đọc">1.0x</button>
        <button id="ttsStopBtn" class="p-1.5 rounded-full hover:bg-red-900/80 text-red-400 hover:text-white transition" title="Dừng đọc">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      </div>
    `;

    document.body.appendChild(bar);
    this.floatingBar = bar;

    // Gắn sự kiện các nút trên thanh nổi
    document.getElementById('ttsTogglePlayBtn')?.addEventListener('click', () => this.togglePause());
    document.getElementById('ttsSpeedBtn')?.addEventListener('click', () => this.cycleSpeed());
    document.getElementById('ttsStopBtn')?.addEventListener('click', () => this.stop());
  }

  speak(text, sourceBtn = null, title = "Đang đọc bản tin...") {
    if (!this.synth) {
      alert("Trình duyệt của bạn chưa hỗ trợ tính năng đọc văn bản tự động. Vui lòng sử dụng Chrome, Edge hoặc Safari mới nhất.");
      return;
    }

    // Nếu đang phát chính bài này thì dừng lại
    if (this.isPlaying && this.currentActiveBtn === sourceBtn) {
      this.stop();
      return;
    }

    this.stop();

    // Làm sạch chuỗi và loại bỏ HTML tags nếu có
    const cleanText = text
      .replace(/<[^>]*>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/\[.*?\]/g, '')
      .replace(/https?:\/\/\S+/g, '')
      .trim();
    if (!cleanText) return;

    this.currentUtterance = new SpeechSynthesisUtterance(cleanText);
    this.currentUtterance.lang = 'vi-VN';
    this.currentUtterance.rate = this.rate;

    // Tìm giọng đọc tiếng Việt
    const voices = this.synth.getVoices();
    const viVoice = voices.find(v => v.lang.includes('vi') || v.lang.includes('VN'));
    if (viVoice) {
      this.currentUtterance.voice = viVoice;
    }

    this.currentActiveBtn = sourceBtn;
    if (sourceBtn) {
      sourceBtn.classList.add('tts-active-btn', 'ring-2', 'ring-red-500');
    }

    this.currentUtterance.onstart = () => {
      this.isPlaying = true;
      this.showFloatingBar(title);
    };

    this.currentUtterance.onend = () => {
      this.stop();
    };

    this.currentUtterance.onerror = (e) => {
      console.warn("TTS Error:", e);
      this.stop();
    };

    this.synth.speak(this.currentUtterance);
  }

  showFloatingBar(title) {
    if (!this.floatingBar) return;
    const titleEl = document.getElementById('ttsStatusText');
    if (titleEl) titleEl.textContent = title;

    this.floatingBar.classList.remove('translate-y-24', 'opacity-0', 'pointer-events-none');
    this.floatingBar.classList.add('translate-y-0', 'opacity-100', 'pointer-events-auto');
  }

  hideFloatingBar() {
    if (!this.floatingBar) return;
    this.floatingBar.classList.add('translate-y-24', 'opacity-0', 'pointer-events-none');
    this.floatingBar.classList.remove('translate-y-0', 'opacity-100', 'pointer-events-auto');
  }

  togglePause() {
    if (!this.synth) return;
    const icon = document.getElementById('ttsPlayPauseIcon');

    if (this.synth.paused) {
      this.synth.resume();
      if (icon) {
        icon.innerHTML = `<path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd"></path>`;
      }
    } else if (this.synth.speaking) {
      this.synth.pause();
      if (icon) {
        icon.innerHTML = `<path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd"></path>`;
      }
    }
  }

  cycleSpeed() {
    const speeds = [0.8, 1.0, 1.25];
    const curIdx = speeds.indexOf(this.rate);
    this.rate = speeds[(curIdx + 1) % speeds.length];
    const speedBtn = document.getElementById('ttsSpeedBtn');
    if (speedBtn) speedBtn.textContent = `${this.rate}x`;

    // Nếu đang đọc, cần đọc lại với tốc độ mới
    if (this.currentUtterance && this.isPlaying) {
      const remainingText = this.currentUtterance.text;
      const title = document.getElementById('ttsStatusText')?.textContent || "Đang đọc bản tin...";
      const btn = this.currentActiveBtn;
      this.speak(remainingText, btn, title);
    }
  }

  stop() {
    if (this.synth) {
      this.synth.cancel();
    }
    this.isPlaying = false;
    if (this.currentActiveBtn) {
      this.currentActiveBtn.classList.remove('tts-active-btn', 'ring-2', 'ring-red-500');
      this.currentActiveBtn = null;
    }
    this.hideFloatingBar();
  }
}

// Khởi tạo TTS an toàn ngay khi DOM sẵn sàng hoặc đã nạp xong
function initMuongLamTTS() {
  if (!window.muongLamTTS) {
    window.muongLamTTS = new MuongLamTTS();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMuongLamTTS);
} else {
  initMuongLamTTS();
}
