/**
 * TRÌNH PHÁT PHÁT THANH TRUYỀN THANH CƠ SỞ (RADIO BROADCAST PLAYER)
 * Tích hợp Web Audio API giả lập âm thanh phát thanh loa bản làng,
 * phối hợp cùng Web Speech API để phát lời bản tin 3 thứ tiếng (Việt, Thái, Mông).
 */

class MuongLamAudioPlayer {
  constructor() {
    this.audioCtx = null;
    this.currentPodcastIndex = 0;
    this.isPlaying = false;
    this.playbackRate = 1.0;
    this.currentTime = 0;
    this.duration = 240; // Giả lập thời lượng mặc định
    this.timer = null;
    this.speechUtterance = null;
    this.podcasts = (window.APP_DATA && window.APP_DATA.multimedia?.podcasts) || (typeof APP_DATA !== 'undefined' ? APP_DATA.multimedia?.podcasts : []);
    this.visualizerInterval = null;
    
    this.initElements();
    this.bindEvents();
  }

  initElements() {
    this.playBtn = document.getElementById('audioPlayBtn');
    this.playIcon = document.getElementById('audioPlayIcon');
    this.pauseIcon = document.getElementById('audioPauseIcon');
    this.prevBtn = document.getElementById('audioPrevBtn');
    this.nextBtn = document.getElementById('audioNextBtn');
    this.speedBtn = document.getElementById('audioSpeedBtn');
    this.timeCurrentEl = document.getElementById('audioCurrentTime');
    this.timeDurationEl = document.getElementById('audioDuration');
    this.progressBar = document.getElementById('audioProgressBar');
    this.progressFill = document.getElementById('audioProgressFill');
    this.titleEl = document.getElementById('audioCurrentTitle');
    this.speakerEl = document.getElementById('audioCurrentSpeaker');
    this.langBadgeEl = document.getElementById('audioCurrentLang');
    this.transcriptContainer = document.getElementById('audioTranscriptContainer');
    this.visualizerBars = document.querySelectorAll('.audio-bar');
    this.podcastListContainer = document.getElementById('podcastListContainer');
  }

  bindEvents() {
    if (this.playBtn) {
      this.playBtn.addEventListener('click', () => this.togglePlay());
    }
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => this.prevPodcast());
    }
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => this.nextPodcast());
    }
    if (this.speedBtn) {
      this.speedBtn.addEventListener('click', () => this.cycleSpeed());
    }
    if (this.progressBar) {
      this.progressBar.addEventListener('click', (e) => this.seek(e));
    }

    // Render danh sách podcast
    this.renderPodcastList();
    this.loadPodcast(0, false);
  }

  getAudioContext() {
    if (!this.audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        this.audioCtx = new AudioContextClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  // Phát tiếng chuông nhạc hiệu mở đầu bản tin phát thanh xã Mường Lầm
  playRadioJingle() {
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      // Hợp âm ngũ cung Tây Bắc: C4, E4, G4, A4, C5 (261.63, 329.63, 392.00, 440.00, 523.25)
      const notes = [261.63, 329.63, 392.00, 440.00, 523.25, 440.00, 523.25];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        // Tạo âm sắc ấm mô phỏng tiếng chuông truyền thanh
        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.18);

        // Hiệu ứng phai dần
        gain.gain.setValueAtTime(0, now + i * 0.18);
        gain.gain.linearRampToValueAtTime(0.2, now + i * 0.18 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.18 + 0.35);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + i * 0.18);
        osc.stop(now + i * 0.18 + 0.36);
      });
    } catch (e) {
      console.warn('AudioContext jingle error:', e);
    }
  }

  loadPodcast(index, autoPlay = true) {
    if (!this.podcasts || this.podcasts.length === 0) return;
    this.currentPodcastIndex = (index + this.podcasts.length) % this.podcasts.length;
    const podcast = this.podcasts[this.currentPodcastIndex];

    this.stopSpeech();
    this.currentTime = 0;
    this.duration = this.parseDuration(podcast.duration) || 240;

    if (this.titleEl) this.titleEl.innerHTML = podcast.title;
    if (this.speakerEl) this.speakerEl.innerHTML = `${podcast.speaker} • ${podcast.date}`;
    if (this.langBadgeEl) {
      this.langBadgeEl.textContent = podcast.language;
      this.langBadgeEl.className = `px-2 py-0.5 rounded text-xs font-bold text-white ${
        podcast.language.includes('Thái') ? 'bg-amber-600' :
        podcast.language.includes('Mông') ? 'bg-emerald-600' : 'bg-red-600'
      }`;
    }
    if (this.timeDurationEl) this.timeDurationEl.textContent = podcast.duration;
    if (this.timeCurrentEl) this.timeCurrentEl.textContent = "00:00";
    if (this.progressFill) this.progressFill.style.width = '0%';

    // Cập nhật transcript
    this.renderTranscript(podcast.transcript);

    // Cập nhật active trong danh sách
    this.updateActiveListItem();

    if (autoPlay) {
      this.play();
    } else {
      this.pause();
    }
  }

  parseDuration(durationStr) {
    if (!durationStr) return 240;
    const parts = durationStr.split(':').map(Number);
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    return 240;
  }

  formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  togglePlay() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  play() {
    this.getAudioContext();
    this.playRadioJingle();
    this.isPlaying = true;
    this.updatePlayStateUI(true);

    // Kích hoạt giọng đọc nếu trình duyệt hỗ trợ
    const podcast = this.podcasts[this.currentPodcastIndex];
    if (podcast) {
      this.startSpeech(podcast.transcript);
    }

    // Bắt đầu đồng hồ thời gian
    if (this.timer) clearInterval(this.timer);
    this.timer = setInterval(() => {
      this.currentTime += 1;
      if (this.currentTime >= this.duration) {
        this.nextPodcast();
        return;
      }
      this.updateProgressUI();
    }, 1000 / this.playbackRate);

    // Chạy visualizer
    this.startVisualizer();
  }

  pause() {
    this.isPlaying = false;
    this.updatePlayStateUI(false);
    if (this.timer) clearInterval(this.timer);
    this.stopSpeech();
    this.stopVisualizer();
  }

  nextPodcast() {
    this.loadPodcast(this.currentPodcastIndex + 1, true);
  }

  prevPodcast() {
    this.loadPodcast(this.currentPodcastIndex - 1, true);
  }

  cycleSpeed() {
    const speeds = [0.8, 1.0, 1.25];
    const currentIdx = speeds.indexOf(this.playbackRate);
    this.playbackRate = speeds[(currentIdx + 1) % speeds.length];
    if (this.speedBtn) {
      this.speedBtn.textContent = `${this.playbackRate}x`;
    }
    if (this.isPlaying) {
      // Khởi động lại timer theo tốc độ mới
      clearInterval(this.timer);
      this.timer = setInterval(() => {
        this.currentTime += 1;
        if (this.currentTime >= this.duration) {
          this.nextPodcast();
          return;
        }
        this.updateProgressUI();
      }, 1000 / this.playbackRate);
    }
  }

  seek(event) {
    if (!this.progressBar) return;
    const rect = this.progressBar.getBoundingClientRect();
    const pos = (event.clientX - rect.left) / rect.width;
    this.currentTime = Math.floor(pos * this.duration);
    this.updateProgressUI();
  }

  updateProgressUI() {
    if (this.timeCurrentEl) {
      this.timeCurrentEl.textContent = this.formatTime(this.currentTime);
    }
    if (this.progressFill) {
      const percentage = Math.min(100, (this.currentTime / this.duration) * 100);
      this.progressFill.style.width = `${percentage}%`;
    }
  }

  updatePlayStateUI(isPlaying) {
    if (this.playIcon && this.pauseIcon) {
      if (isPlaying) {
        this.playIcon.classList.add('hidden');
        this.pauseIcon.classList.remove('hidden');
      } else {
        this.playIcon.classList.remove('hidden');
        this.pauseIcon.classList.add('hidden');
      }
    }
  }

  startSpeech(text) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    // Làm sạch text (bỏ các ký hiệu ghi chú âm nhạc [..] và thẻ HTML nếu có)
    const cleanText = text
      .replace(/<[^>]*>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/\[.*?\]/g, '')
      .trim();
    this.speechUtterance = new SpeechSynthesisUtterance(cleanText);
    this.speechUtterance.rate = this.playbackRate;
    this.speechUtterance.lang = 'vi-VN';

    // Thử chọn giọng tiếng Việt
    const voices = window.speechSynthesis.getVoices();
    const viVoice = voices.find(v => v.lang.includes('vi') || v.lang.includes('VN'));
    if (viVoice) {
      this.speechUtterance.voice = viVoice;
    }

    this.speechUtterance.onend = () => {
      // Khi đọc xong speech, nếu thời gian podcast còn thì giữ visualizer hoặc chuyển tiếp
    };

    window.speechSynthesis.speak(this.speechUtterance);
  }

  stopSpeech() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  startVisualizer() {
    this.stopVisualizer();
    if (!this.visualizerBars || this.visualizerBars.length === 0) return;

    this.visualizerInterval = setInterval(() => {
      this.visualizerBars.forEach(bar => {
        const height = Math.floor(Math.random() * 85) + 15;
        bar.style.height = `${height}%`;
      });
    }, 120);
  }

  stopVisualizer() {
    if (this.visualizerInterval) clearInterval(this.visualizerInterval);
    if (this.visualizerBars) {
      this.visualizerBars.forEach(bar => {
        bar.style.height = '15%';
      });
    }
  }

  renderTranscript(transcriptText) {
    if (!this.transcriptContainer) return;
    const lines = transcriptText.split('\n').filter(l => l.trim().length > 0);
    this.transcriptContainer.innerHTML = lines.map((line, idx) => {
      const isSound = line.startsWith('[');
      return `
        <p class="mb-2 text-sm leading-relaxed transition-all duration-300 ${isSound ? 'text-amber-600 font-semibold italic' : 'text-slate-700'}" id="transcript-line-${idx}">
          ${isSound ? '📻 ' : ''}${line}
        </p>
      `;
    }).join('');
  }

  renderPodcastList() {
    if (!this.podcastListContainer || !this.podcasts) return;

    this.podcastListContainer.innerHTML = this.podcasts.map((pod, idx) => `
      <div class="podcast-item p-3 rounded-lg border border-slate-200 hover:border-red-500 hover:bg-red-50/40 transition cursor-pointer flex items-center justify-between gap-3 ${idx === this.currentPodcastIndex ? 'border-red-600 bg-red-50/60 font-semibold' : ''}" data-index="${idx}">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full flex items-center justify-center ${idx === this.currentPodcastIndex ? 'bg-red-600 text-white' : 'bg-slate-100 text-slate-700'}">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z" clip-rule="evenodd"></path>
            </svg>
          </div>
          <div>
            <h4 class="text-sm font-bold text-slate-800 line-clamp-1">${pod.title}</h4>
            <div class="flex items-center gap-2 mt-1 text-xs text-slate-500">
              <span class="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold text-white ${
                pod.language.includes('Thái') ? 'bg-amber-600' :
                pod.language.includes('Mông') ? 'bg-emerald-600' : 'bg-red-600'
              }">${pod.language}</span>
              <span>• ${pod.duration}</span>
            </div>
          </div>
        </div>
        <button class="p-2 text-red-600 hover:text-red-700" title="Phát bài này">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path>
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        </button>
      </div>
    `).join('');

    // Bắt sự kiện chọn podcast
    this.podcastListContainer.querySelectorAll('.podcast-item').forEach(item => {
      item.addEventListener('click', () => {
        const idx = parseInt(item.getAttribute('data-index'), 10);
        this.loadPodcast(idx, true);
      });
    });
  }

  updateActiveListItem() {
    if (!this.podcastListContainer) return;
    const items = this.podcastListContainer.querySelectorAll('.podcast-item');
    items.forEach((item, idx) => {
      if (idx === this.currentPodcastIndex) {
        item.classList.add('border-red-600', 'bg-red-50/60', 'font-semibold');
        item.classList.remove('border-slate-200');
      } else {
        item.classList.remove('border-red-600', 'bg-red-50/60', 'font-semibold');
        item.classList.add('border-slate-200');
      }
    });
  }
}

// Khởi tạo player an toàn ngay khi DOM sẵn sàng hoặc đã nạp xong
function initMuongLamAudioPlayer() {
  if (!window.muongLamAudioPlayer) {
    window.muongLamAudioPlayer = new MuongLamAudioPlayer();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMuongLamAudioPlayer);
} else {
  initMuongLamAudioPlayer();
}
