/**
 * TRẮC NGHIỆM ĐỐ VUI: "BÀ CON MƯỜNG LẦM NHẬN DIỆN TIN GIẢ & BẢO VỆ BẢN LÀNG"
 * Sáng kiến tương tác giúp nâng cao nhận thức, phòng chống tội phạm lừa đảo và xuyên tạc.
 */

class MuongLamQuiz {
  constructor() {
    this.questions = (window.APP_DATA && window.APP_DATA.quizQuestions) || (typeof APP_DATA !== 'undefined' ? APP_DATA.quizQuestions : []);
    this.currentIndex = 0;
    this.score = 0;
    this.userAnswers = [];
    this.container = document.getElementById('quizContainer');

    this.render();
  }

  render() {
    if (!this.container || !this.questions || this.questions.length === 0) return;

    if (this.currentIndex < this.questions.length) {
      this.renderQuestion();
    } else {
      this.renderResult();
    }
  }

  renderQuestion() {
    const q = this.questions[this.currentIndex];
    this.container.innerHTML = `
      <div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
        <div class="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
          <div class="flex items-center gap-2">
            <span class="inline-flex items-center justify-center w-7 h-7 rounded-full bg-red-100 text-red-700 text-xs font-bold">
              ${this.currentIndex + 1}/${this.questions.length}
            </span>
            <span class="text-xs font-semibold text-slate-500 uppercase tracking-wider">Tình huống thực tế</span>
          </div>
          <div class="flex items-center gap-1">
            ${this.questions.map((_, idx) => `
              <div class="w-6 h-1.5 rounded-full ${idx < this.currentIndex ? 'bg-emerald-500' : idx === this.currentIndex ? 'bg-red-600' : 'bg-slate-200'}"></div>
            `).join('')}
          </div>
        </div>

        <h3 class="text-base sm:text-lg font-bold text-slate-800 mb-5 leading-snug">
          ❓ ${q.question}
        </h3>

        <div class="space-y-3 mb-6" id="quizOptionsList">
          ${q.options.map((opt, oIdx) => `
            <button class="quiz-opt-btn w-full text-left p-4 rounded-xl border border-slate-200 hover:border-red-500 hover:bg-red-50/30 transition text-sm text-slate-700 flex items-start gap-3 group" data-idx="${oIdx}">
              <span class="w-6 h-6 rounded-full border border-slate-300 flex-shrink-0 flex items-center justify-center text-xs font-bold group-hover:border-red-600 group-hover:text-red-600">
                ${String.fromCharCode(65 + oIdx)}
              </span>
              <span class="leading-relaxed flex-1">${opt.text}</span>
            </button>
          `).join('')}
        </div>

        <div id="quizFeedbackBox" class="hidden p-4 rounded-xl mb-4 text-sm"></div>

        <div class="flex justify-end">
          <button id="quizNextBtn" class="hidden px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-md transition items-center gap-2">
            <span>Tiếp tục câu hỏi sau</span>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
            </svg>
          </button>
        </div>
      </div>
    `;

    // Gắn sự kiện chọn đáp án
    const optButtons = this.container.querySelectorAll('.quiz-opt-btn');
    optButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const oIdx = parseInt(btn.getAttribute('data-idx'), 10);
        this.handleSelectOption(oIdx, optButtons);
      });
    });
  }

  handleSelectOption(selectedIdx, allButtons) {
    const q = this.questions[this.currentIndex];
    const selectedOpt = q.options[selectedIdx];
    const feedbackBox = document.getElementById('quizFeedbackBox');
    const nextBtn = document.getElementById('quizNextBtn');

    // Khóa các nút
    allButtons.forEach(b => b.disabled = true);

    if (selectedOpt.correct) {
      this.score += 1;
      allButtons[selectedIdx].classList.remove('hover:border-red-500', 'hover:bg-red-50/30');
      allButtons[selectedIdx].classList.add('border-emerald-500', 'bg-emerald-50', 'text-emerald-900', 'font-semibold');
      feedbackBox.className = 'p-4 rounded-xl mb-4 text-sm bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-start gap-3';
      feedbackBox.innerHTML = `
        <span class="text-xl">✅</span>
        <div>
          <strong class="block mb-1 text-emerald-900">Bà con chọn rất chính xác!</strong>
          <p>${selectedOpt.explain}</p>
        </div>
      `;
    } else {
      allButtons[selectedIdx].classList.add('border-red-500', 'bg-red-50', 'text-red-900');
      // Highlight đáp án đúng
      q.options.forEach((opt, idx) => {
        if (opt.correct) {
          allButtons[idx].classList.add('border-emerald-500', 'bg-emerald-50', 'text-emerald-900', 'font-semibold');
        }
      });
      feedbackBox.className = 'p-4 rounded-xl mb-4 text-sm bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-3';
      feedbackBox.innerHTML = `
        <span class="text-xl">⚠️</span>
        <div>
          <strong class="block mb-1 text-amber-900">Bà con lưu ý nhé:</strong>
          <p>${selectedOpt.explain}</p>
        </div>
      `;
    }

    feedbackBox.classList.remove('hidden');
    if (nextBtn) {
      nextBtn.classList.remove('hidden');
      nextBtn.classList.add('inline-flex');
      nextBtn.addEventListener('click', () => {
        this.currentIndex += 1;
        this.render();
      }, { once: true });
    }
  }

  renderResult() {
    const total = this.questions.length;
    const isPerfect = this.score === total;

    this.container.innerHTML = `
      <div class="bg-gradient-to-br from-red-50 via-white to-amber-50 rounded-2xl p-6 sm:p-8 text-center border-2 border-red-200 shadow-lg">
        <div class="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-full ${isPerfect ? 'bg-amber-100 text-amber-600' : 'bg-red-100 text-red-600'} flex items-center justify-center text-3xl sm:text-4xl shadow-inner mb-4">
          ${isPerfect ? '🏆' : '⭐'}
        </div>
        <h3 class="text-xl sm:text-2xl font-black text-slate-800 mb-2">
          ${isPerfect ? 'XUẤT SẮC: BẢN LĨNH BẢO VỆ BẢN LÀNG!' : 'HOÀN THÀNH BÀI TRẮC NGHIỆM!'}
        </h3>
        <p class="text-slate-600 text-sm max-w-md mx-auto mb-4">
          Bà con đã trả lời đúng <strong class="text-red-600 font-extrabold text-base">${this.score}/${total}</strong> câu hỏi tình huống thực tế tại <span class='whitespace-nowrap'>Mường&nbsp;Lầm</span>.
        </p>

        <!-- Huy hiệu số danh dự -->
        <div class="max-w-sm mx-auto p-4 bg-white rounded-xl border border-amber-300 shadow-sm mb-6 text-left flex items-center gap-4">
          <div class="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-300 flex items-center justify-center text-white text-xl shadow flex-shrink-0">
            🎖️
          </div>
          <div>
            <div class="text-[11px] font-bold uppercase tracking-wider text-amber-700">Chứng nhận danh dự</div>
            <div class="font-bold text-slate-800 text-sm">CÔNG DÂN SỐ GƯƠNG MẪU BẢN LÀNG</div>
            <div class="text-[11px] text-slate-500">Ban Công tác 35 <span class='whitespace-nowrap'>xã&nbsp;Mường&nbsp;Lầm</span> biểu dương</div>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-3">
          <button id="quizRestartBtn" class="px-5 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 font-bold text-sm transition">
            🔄 Làm lại thử thách
          </button>
          <a href="#factcheck" class="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow transition">
            🔍 Xem thêm cảnh báo tin giả
          </a>
        </div>
      </div>
    `;

    document.getElementById('quizRestartBtn')?.addEventListener('click', () => {
      this.currentIndex = 0;
      this.score = 0;
      this.render();
    });
  }
}

// Khởi tạo Quiz an toàn ngay khi DOM sẵn sàng hoặc đã nạp xong
function initMuongLamQuiz() {
  if (!window.muongLamQuiz) {
    window.muongLamQuiz = new MuongLamQuiz();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMuongLamQuiz);
} else {
  initMuongLamQuiz();
}
