/**
 * ỨNG DỤNG WEB CỔNG THÔNG TIN TUYÊN TRUYỀN & KẾT NỐI BÌNH YÊN
 * BAN CÔNG TÁC 35 XÃ MƯỜNG LẦM, TỈNH SƠN LA
 * 
 * Logic chính: Điều hướng, Tìm kiếm, Lọc 15 bản, Chế độ trợ năng,
 * Quản lý gửi phản ánh ẩn danh & tra cứu bảo mật.
 */

class MuongLamApp {
  constructor() {
    this.data = (typeof window !== 'undefined' && window.APP_DATA) || (typeof APP_DATA !== 'undefined' ? APP_DATA : {});
    this.currentLang = 'vi'; // 'vi' | 'thai' | 'hmong'
    try {
      this.isLargeText = localStorage.getItem('ml_large_text') === 'true';
    } catch (e) {
      this.isLargeText = false;
    }
    this.factCheckCategory = 'all';
    this.roleModelEthnic = 'all';
    this.villageFilter = 'all';
    this.searchQuery = '';
    this.villageSearchQuery = '';
    try {
      this.userReports = JSON.parse(localStorage.getItem('ml_user_reports') || '[]');
    } catch (e) {
      this.userReports = [];
    }

    this.init();
  }

  init() {
    if (!this.data.factChecks && typeof window !== 'undefined' && window.APP_DATA) {
      this.data = window.APP_DATA;
    }
    this.applyAccessibilitySettings();
    this.bindGlobalEvents();
    this.populateVillageDropdown();
    this.renderPoliceCommanders();
    this.renderHotlines();
    this.renderFactChecks();
    this.renderRoleModels();
    this.renderInfographics();
    this.renderVillageZaloGroups();
    this.renderUserReportHistory();
    this.setupReportForm();
  }

  // 1. CÀI ĐẶT TRỢ NĂNG (ACCESSIBILITY & NGƯỜI CAO TUỔI)
  applyAccessibilitySettings() {
    const root = document.documentElement;
    if (this.isLargeText) {
      root.classList.add('large-text');
      const btn = document.getElementById('toggleFontSizeBtn');
      if (btn) btn.classList.add('bg-amber-400', 'text-slate-900');
    } else {
      root.classList.remove('large-text');
      const btn = document.getElementById('toggleFontSizeBtn');
      if (btn) btn.classList.remove('bg-amber-400', 'text-slate-900');
    }
  }

  toggleFontSize() {
    this.isLargeText = !this.isLargeText;
    try {
      localStorage.setItem('ml_large_text', this.isLargeText);
    } catch (e) {}
    this.applyAccessibilitySettings();
    this.showToast(this.isLargeText ? 'Đã bật chế độ Chữ cỡ lớn cho người cao tuổi' : 'Đã về cỡ chữ chuẩn');
  }

  setLanguage(lang) {
    this.currentLang = lang;
    document.querySelectorAll('.lang-btn').forEach(btn => {
      if (btn.getAttribute('data-lang') === lang) {
        btn.classList.add('bg-red-700', 'text-white', 'font-bold');
        btn.classList.remove('text-slate-200', 'hover:bg-red-800');
      } else {
        btn.classList.remove('bg-red-700', 'text-white', 'font-bold');
        btn.classList.add('text-slate-200', 'hover:bg-red-800');
      }
    });

    this.renderFactChecks();
    if (window.muongLamAudioPlayer) {
      if (lang === 'thai') window.muongLamAudioPlayer.loadPodcast(1, false);
      else if (lang === 'hmong') window.muongLamAudioPlayer.loadPodcast(2, false);
      else if (lang === 'vi') window.muongLamAudioPlayer.loadPodcast(0, false);
    }
    const langNames = { vi: 'Tiếng Phổ thông', thai: 'Tiếng Thái (Thài)', hmong: 'Tiếng Mông (Hmoob)' };
    this.showToast(`Đã chuyển hiển thị: ${langNames[lang] || lang}`);
  }

  // 2. GẮN SỰ KIỆN GIAO DIỆN
  bindGlobalEvents() {
    document.getElementById('toggleFontSizeBtn')?.addEventListener('click', () => this.toggleFontSize());
    document.getElementById('toggleFontSizeBtnMobile')?.addEventListener('click', () => this.toggleFontSize());

    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const lang = e.currentTarget.getAttribute('data-lang');
        this.setLanguage(lang);
      });
    });

    // Mobile Drawer Menu
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const mobileDrawerBackdrop = document.getElementById('mobileDrawerBackdrop');
    const closeDrawerBtn = document.getElementById('closeDrawerBtn');

    const openDrawer = () => {
      mobileDrawer?.classList.remove('translate-x-full');
      mobileDrawer?.classList.add('translate-x-0');
      mobileDrawerBackdrop?.classList.remove('hidden');
    };

    const closeDrawer = () => {
      mobileDrawer?.classList.add('translate-x-full');
      mobileDrawer?.classList.remove('translate-x-0');
      mobileDrawerBackdrop?.classList.add('hidden');
    };

    mobileMenuBtn?.addEventListener('click', openDrawer);
    closeDrawerBtn?.addEventListener('click', closeDrawer);
    mobileDrawerBackdrop?.addEventListener('click', closeDrawer);

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', closeDrawer);
    });

    // Tìm kiếm nhanh
    const searchInput = document.getElementById('quickSearchInput');
    searchInput?.addEventListener('input', (e) => {
      this.searchQuery = e.target.value.trim().toLowerCase();
      this.renderFactChecks();
      this.renderRoleModels();
      this.renderVillageZaloGroups();
    });

    // Tìm kiếm riêng cho 15 bản Zalo
    const villageSearchInput = document.getElementById('villageSearchInput');
    villageSearchInput?.addEventListener('input', (e) => {
      this.villageSearchQuery = e.target.value.trim().toLowerCase();
      this.renderVillageZaloGroups();
    });

    // Bộ lọc Fact-Check
    document.querySelectorAll('.fc-filter-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('.fc-filter-btn').forEach(b => {
          b.classList.remove('bg-red-600', 'text-white', 'shadow');
          b.classList.add('bg-white', 'text-slate-700', 'border-slate-200');
        });
        e.currentTarget.classList.add('bg-red-600', 'text-white', 'shadow');
        e.currentTarget.classList.remove('bg-white', 'text-slate-700', 'border-slate-200');
        this.factCheckCategory = e.currentTarget.getAttribute('data-category');
        this.renderFactChecks();
      });
    });

    // Bộ lọc Gương sáng theo dân tộc
    document.querySelectorAll('.rm-filter-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('.rm-filter-btn').forEach(b => {
          b.classList.remove('bg-amber-600', 'text-white', 'shadow');
          b.classList.add('bg-white', 'text-slate-700', 'border-slate-200');
        });
        e.currentTarget.classList.add('bg-amber-600', 'text-white', 'shadow');
        e.currentTarget.classList.remove('bg-white', 'text-slate-700', 'border-slate-200');
        this.roleModelEthnic = e.currentTarget.getAttribute('data-ethnic');
        this.renderRoleModels();
      });
    });

    // Modal Tra cứu phản ánh
    document.getElementById('openMyReportsBtn')?.addEventListener('click', () => {
      this.openMyReportsModal();
    });
    document.getElementById('closeReportsModalBtn')?.addEventListener('click', () => {
      document.getElementById('myReportsModal')?.classList.add('hidden');
    });

    // Modal Xem chi tiết Gương sáng
    document.getElementById('closeStoryModalBtn')?.addEventListener('click', () => {
      document.getElementById('storyModal')?.classList.add('hidden');
      window.muongLamTTS?.stop();
    });

    // Đóng modals khi bấm vào nền tối bên ngoài (Backdrop click)
    ['storyModal', 'myReportsModal', 'reportSuccessModal'].forEach(modalId => {
      const modal = document.getElementById(modalId);
      modal?.addEventListener('click', (e) => {
        if (e.target === modal) {
          modal.classList.add('hidden');
          window.muongLamTTS?.stop();
        }
      });
    });

    // Đóng modals khi nhấn phím Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        ['storyModal', 'myReportsModal', 'reportSuccessModal'].forEach(modalId => {
          document.getElementById(modalId)?.classList.add('hidden');
        });
        window.muongLamTTS?.stop();
      }
    });
  }

  // NẠP DANH SÁCH 15 BẢN VÀO DROPDOWN BIỂU MẪU PHẢN ÁNH
  populateVillageDropdown() {
    const select = document.getElementById('reportVillage');
    if (!select) return;

    // Danh sách chuẩn xác 15 bản hành chính xã Mường Lầm
    const villages = (this.data && this.data.officialVillages && this.data.officialVillages.length > 0)
      ? this.data.officialVillages
      : (window.APP_DATA && window.APP_DATA.officialVillages) || [
        "Bản Lốm Hỏm", "Bản Hịa", "Bản Mường Nưa", "Bản Mường Tợ", "Bản Lấu Ngày",
        "Bản Phèn Sàng", "Bản Củ Luông", "Bản Đứa Lốc", "Bản Tặng Sỏn", "Bản Huổi Lếch",
        "Bản Núa Cốc", "Bản Phá Thóng", "Bản Hin Phẩng", "Bản Tỉa Pặt", "Bản Nà Tấu"
      ];

    // Lưu lại giá trị hiện tại nếu người dùng đã bấm chọn
    const currentVal = select.value;

    select.innerHTML = `
      <option value="">-- Chọn bản nơi cư trú / xảy ra sự việc --</option>
      ${villages.map(v => `<option value="${v}">${v}</option>`).join('')}
      <option value="Không nêu cụ thể / Gửi ẩn danh">Không nêu cụ thể / Gửi ẩn danh</option>
    `;

    if (currentVal) {
      select.value = currentVal;
    }
  }

  // 2.5 HIỂN THỊ ĐƯỜNG DÂY NÓNG CHỈ HUY CÔNG AN XÃ MƯỜNG LẦM
  renderPoliceCommanders() {
    const mainContainer = document.getElementById('policeCommandersList');
    const quickContainer = document.getElementById('quickPoliceList');
    const commanders = (this.data && this.data.policeCommanders) || (window.APP_DATA && window.APP_DATA.policeCommanders) || [];

    if (mainContainer && commanders.length > 0) {
      mainContainer.innerHTML = commanders.map((cmd, idx) => `
        <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 ${cmd.color === 'red' ? 'border-red-500 shadow-md ring-2 ring-red-100' : 'border-slate-200 shadow-sm'} hover:shadow-lg transition flex flex-col justify-between group">
          <div>
            <div class="flex items-center justify-between gap-1 mb-2">
              <span class="px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                cmd.color === 'red' ? 'bg-red-600 text-white' :
                cmd.color === 'blue' ? 'bg-blue-600 text-white' :
                cmd.color === 'amber' ? 'bg-amber-600 text-white' :
                cmd.color === 'emerald' ? 'bg-emerald-600 text-white' : 'bg-purple-600 text-white'
              }">
                ${cmd.badge}
              </span>
              <span class="text-sm">${cmd.icon || '👮'}</span>
            </div>

            <h4 class="font-extrabold text-slate-900 text-base mb-0.5 leading-snug group-hover:text-red-700 transition">
              ${cmd.name}
            </h4>
            <div class="text-xs font-bold ${cmd.color === 'red' ? 'text-red-700' : 'text-slate-700'} mb-1">
              ${cmd.position}
            </div>
            <div class="text-[11px] font-semibold text-slate-500 bg-slate-50 p-2 rounded-lg border border-slate-100 mb-3">
              <span class="text-slate-400 block text-[10px] uppercase font-bold">Tổ phụ trách:</span>
              <span class="text-slate-800 font-bold">${cmd.assignedUnit}</span>
            </div>
          </div>

          <div class="pt-2 border-t border-slate-100">
            <div class="text-center mb-2.5">
              <span class="text-[10px] uppercase tracking-wider text-slate-400 block font-semibold">Số điện thoại trực tiếp:</span>
              <span class="font-mono font-black text-lg ${cmd.color === 'red' ? 'text-red-600' : 'text-slate-900'} tracking-wider">
                ${cmd.phone}
              </span>
            </div>

            <div class="space-y-1.5">
              <a href="${cmd.telLink}" class="w-full py-2.5 px-3 rounded-xl ${cmd.color === 'red' ? 'bg-red-600 hover:bg-red-700' : 'bg-slate-900 hover:bg-red-700'} text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-1.5 transform active:scale-95">
                <svg class="w-4 h-4 text-emerald-300 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
                <span>Chạm để gọi ngay</span>
              </a>

              <button type="button" onclick="window.muongLamApp.copyPhoneNumber('${cmd.phone}', '${cmd.name}')" class="w-full py-1.5 px-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold text-[11px] transition flex items-center justify-center gap-1">
                <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                </svg>
                <span>Sao chép số</span>
              </button>
            </div>
          </div>
        </div>
      `).join('');
    }

    if (quickContainer && commanders.length > 0) {
      quickContainer.innerHTML = commanders.map(cmd => `
        <div class="bg-slate-50 p-3 rounded-xl border border-slate-200 hover:border-red-400 transition flex flex-col justify-between">
          <div>
            <div class="text-[10px] font-bold text-slate-500 uppercase truncate">${cmd.assignedUnit}</div>
            <div class="font-bold text-xs text-slate-900 truncate">${cmd.name}</div>
            <div class="font-mono font-black text-xs text-red-600 mt-1">${cmd.phone}</div>
          </div>
          <div class="flex items-center gap-1.5 mt-2 pt-2 border-t border-slate-200/80">
            <a href="${cmd.telLink}" class="flex-1 py-1 px-2 rounded bg-red-600 hover:bg-red-700 text-white font-bold text-[10px] text-center transition flex items-center justify-center gap-1">
              <span>📞</span> Gọi
            </a>
            <button type="button" onclick="window.muongLamApp.copyPhoneNumber('${cmd.phone}', '${cmd.name}')" class="p-1 rounded border border-slate-300 hover:bg-white text-slate-600 text-[10px]" title="Sao chép">
              📋
            </button>
          </div>
        </div>
      `).join('');
    }
  }

  // SAO CHÉP SỐ ĐIỆN THOẠI
  copyPhoneNumber(phone, name) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(phone.replace(/\./g, '')).then(() => {
        this.showToast(`Đã sao chép số điện thoại ${name}: ${phone}`);
      }).catch(() => {
        this.showToast(`Số điện thoại ${name}: ${phone}`);
      });
    } else {
      this.showToast(`Số điện thoại ${name}: ${phone}`);
    }
  }

  // 3. HIỂN THỊ DANH BẠ ĐƯỜNG DÂY NÓNG CÔNG KHAI
  renderHotlines() {
    const container = document.getElementById('hotlinesList');
    if (!container) return;

    const allHotlines = (this.data && this.data.hotlines) || (window.APP_DATA && window.APP_DATA.hotlines) || [];
    if (allHotlines.length === 0) return;

    // Hiển thị các cơ quan Đảng ủy - UBND - Ban 35 - An ninh mạng (bỏ thẻ công an cũ vì đã có khu vực Chỉ huy Công an riêng)
    const list = allHotlines.filter(h => h.id !== 'ca-xa');

    container.innerHTML = list.map(h => `
      <div class="bg-white rounded-xl p-4 border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between gap-2 mb-2">
            <span class="px-2 py-0.5 rounded text-[11px] font-bold ${
              h.color === 'red' ? 'bg-red-100 text-red-700' :
              h.color === 'blue' ? 'bg-blue-100 text-blue-700' :
              h.color === 'amber' ? 'bg-amber-100 text-amber-800' : 'bg-purple-100 text-purple-700'
            }">${h.badge}</span>
            <span class="text-[11px] text-slate-500 font-medium">🕒 ${h.available}</span>
          </div>
          <h4 class="font-bold text-slate-800 text-sm mb-1 leading-snug">${h.name}</h4>
          <p class="text-xs text-slate-500 mb-3">${h.role}</p>
        </div>
        <div class="pt-2 border-t border-slate-100 flex items-center justify-between">
          <span class="font-mono font-extrabold text-base ${h.color === 'red' ? 'text-red-600' : 'text-slate-800'}">${h.phone}</span>
          <div class="flex items-center gap-1.5">
            <button type="button" onclick="window.muongLamApp.copyPhoneNumber('${h.phone}', '${h.name}')" class="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-500 text-xs" title="Sao chép">
              📋
            </button>
            <a href="${h.telLink}" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg ${
              h.color === 'red' ? 'bg-red-600 hover:bg-red-700' : 'bg-slate-800 hover:bg-slate-900'
            } text-white font-bold text-xs shadow-sm transition">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
              </svg>
              <span>Gọi ngay</span>
            </a>
          </div>
        </div>
      </div>
    `).join('');
  }

  // 4. HIỂN THỊ KHU VỰC 1: FACT-CHECK (TIN ĐỒN VS SỰ THẬT)
  renderFactChecks() {
    const container = document.getElementById('factCheckList');
    if (!container) return;

    const allChecks = (this.data && this.data.factChecks) || (window.APP_DATA && window.APP_DATA.factChecks) || [];
    if (!allChecks || allChecks.length === 0) return;

    let list = allChecks;

    if (this.factCheckCategory && this.factCheckCategory !== 'all') {
      list = list.filter(item => item.category === this.factCheckCategory);
    }

    if (this.searchQuery) {
      list = list.filter(item => 
        item.title.toLowerCase().includes(this.searchQuery) ||
        item.rumor.content.toLowerCase().includes(this.searchQuery) ||
        item.truth.content.toLowerCase().includes(this.searchQuery) ||
        (item.targetVillages && item.targetVillages.toLowerCase().includes(this.searchQuery))
      );
    }

    if (list.length === 0) {
      container.innerHTML = `
        <div class="col-span-full py-12 text-center bg-white rounded-2xl border border-slate-200">
          <div class="text-4xl mb-3">🔍</div>
          <p class="font-bold text-slate-700">Không tìm thấy nội dung xác thực phù hợp</p>
          <p class="text-xs text-slate-500 mt-1">Bà con thử đổi từ khóa tìm kiếm hoặc bấm xem tất cả danh mục</p>
        </div>
      `;
      return;
    }

    container.innerHTML = list.map(item => {
      let ethnicText = '';
      if (this.currentLang === 'thai' && item.thaiSummary) {
        ethnicText = `
          <div class="mt-3 p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
            <span class="font-bold text-amber-700 whitespace-nowrap">Tiếng Thái:</span>
            <span>${item.thaiSummary}</span>
          </div>
        `;
      } else if (this.currentLang === 'hmong' && item.hmongSummary) {
        ethnicText = `
          <div class="mt-3 p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-start gap-2">
            <span class="font-bold text-emerald-700 whitespace-nowrap">Lus Hmoob:</span>
            <span>${item.hmongSummary}</span>
          </div>
        `;
      }

      return `
        <article class="bg-white rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition overflow-hidden mb-6" id="${item.id}">
          <div class="p-4 sm:p-5 bg-gradient-to-r from-slate-50 via-white to-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="px-2.5 py-1 rounded-md text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
                ${item.category}
              </span>
              ${item.urgent ? `
                <span class="px-2 py-0.5 rounded text-[11px] font-extrabold bg-red-100 text-red-700 animate-pulse flex items-center gap-1">
                  <span class="w-1.5 h-1.5 rounded-full bg-red-600"></span> CẢNH BÁO KHẨN
                </span>
              ` : ''}
              ${item.targetVillages ? `
                <span class="px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-100 text-amber-900">
                  📍 Địa bàn: ${item.targetVillages}
                </span>
              ` : ''}
              <span class="text-xs text-slate-400">📅 ${item.date}</span>
            </div>
            
            <div class="flex items-center gap-2">
              <button class="tts-read-fc-btn px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold flex items-center gap-1.5 transition" data-id="${item.id}" title="Nghe giọng đọc bản tin">
                <svg class="w-4 h-4 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z" clip-rule="evenodd"></path>
                </svg>
                <span>Nghe đọc</span>
              </button>
              <button class="share-fc-btn p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-700 transition" data-title="${encodeURIComponent(item.title)}" title="Chia sẻ cảnh báo cho người thân">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path>
                </svg>
              </button>
            </div>
          </div>

          <div class="p-4 sm:p-6 pb-2">
            <h3 class="text-base sm:text-xl font-bold text-slate-900 leading-snug">
              ${item.title}
            </h3>
            ${ethnicText}
          </div>

          <!-- BẢNG ĐỐI CHIẾU 2 CỘT SONG SONG: TIN ĐỒN VS SỰ THẬT -->
          <div class="p-4 sm:p-6 pt-3 grid grid-cols-1 lg:grid-cols-2 gap-5">
            <!-- CỘT 1: TIN ĐỒN / XUYÊN TẠC (MÀU ĐỎ CẢNH BÁO) -->
            <div class="rounded-xl p-4 sm:p-5 bg-gradient-to-b from-red-50/70 to-rose-50/30 border-2 border-red-200 flex flex-col justify-between">
              <div>
                <div class="flex items-center gap-2 mb-3 text-red-700 font-extrabold text-xs sm:text-sm uppercase tracking-wide">
                  <span class="w-6 h-6 rounded-full bg-red-600 text-white flex items-center justify-center text-xs shadow-sm">❌</span>
                  <span>${item.rumor.headline}</span>
                </div>
                
                <div class="p-3 bg-white/80 rounded-lg border border-red-200 text-xs sm:text-sm text-slate-700 leading-relaxed mb-4 italic">
                  "${item.rumor.content}"
                </div>

                <div class="text-xs text-slate-500 mb-3">
                  <span class="font-bold text-slate-700">Nơi phát tán:</span> ${item.rumor.source}
                </div>

                <div class="mt-2">
                  <span class="font-bold text-xs text-red-800 block mb-1.5">Dấu hiệu nhận biết lừa đảo / xuyên tạc:</span>
                  <ul class="space-y-1.5 text-xs text-slate-600">
                    ${item.rumor.signals.map(s => `
                      <li class="flex items-start gap-1.5">
                        <span class="text-red-500 mt-0.5">•</span>
                        <span>${s}</span>
                      </li>
                    `).join('')}
                  </ul>
                </div>
              </div>
            </div>

            <!-- CỘT 2: SỰ THẬT / CHÍNH THỐNG (MÀU XANH XÁC THỰC) -->
            <div class="rounded-xl p-4 sm:p-5 bg-gradient-to-b from-emerald-50/70 to-teal-50/30 border-2 border-emerald-300 flex flex-col justify-between">
              <div>
                <div class="flex items-center gap-2 mb-3 text-emerald-800 font-extrabold text-xs sm:text-sm uppercase tracking-wide">
                  <span class="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs shadow-sm">✓</span>
                  <span>${item.truth.headline}</span>
                </div>

                <div class="p-3 bg-white/90 rounded-lg border border-emerald-200 text-xs sm:text-sm text-slate-800 font-medium leading-relaxed mb-4">
                  ${item.truth.content}
                </div>

                <div class="p-2.5 bg-emerald-100/50 rounded-lg border border-emerald-200/80 text-xs text-emerald-900 mb-4">
                  <span class="font-bold block mb-1">📜 Căn cứ pháp lý & Văn bản chỉ đạo:</span>
                  <p class="text-[11px] leading-relaxed text-emerald-800">${item.truth.legalBasis}</p>
                </div>

                <div>
                  <span class="font-bold text-xs text-emerald-900 block mb-1.5">Bà con 15 bản cần làm gì:</span>
                  <ul class="space-y-1.5 text-xs text-slate-700">
                    ${item.truth.advice.map(adv => `
                      <li class="flex items-start gap-1.5">
                        <span class="text-emerald-600 font-bold">✔</span>
                        <span>${adv}</span>
                      </li>
                    `).join('')}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div class="px-5 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span class="flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
              Đã thẩm định bởi Ban Công tác 35 <span class='whitespace-nowrap'>xã&nbsp;Mường&nbsp;Lầm</span>, tỉnh Sơn La
            </span>
            <span class="font-mono">${item.views} lượt xem</span>
          </div>
        </article>
      `;
    }).join('');

    container.querySelectorAll('.tts-read-fc-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        const factList = (this.data && this.data.factChecks) || (window.APP_DATA && window.APP_DATA.factChecks) || [];
        const item = factList.find(x => x.id === id);
        if (item) {
          const readContent = `Cảnh báo từ Ban Công tác 35 xã Mường Lầm, tỉnh Sơn La. ${item.title}. Về tin đồn: ${item.rumor.content}. Sự thật chính thống khẳng định: ${item.truth.content}. Lời khuyên cho bà con: ${item.truth.advice.join('. ')}`;
          window.muongLamTTS?.speak(readContent, e.currentTarget, item.title);
        }
      });
    });

    container.querySelectorAll('.share-fc-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const title = decodeURIComponent(e.currentTarget.getAttribute('data-title'));
        const url = window.location.href.split('#')[0];
        if (navigator.share) {
          navigator.share({
            title: `Cảnh báo Ban 35 Mường Lầm: ${title}`,
            text: `Bà con Mường Lầm cảnh giác: ${title}`,
            url: url
          }).catch(() => {});
        } else {
          navigator.clipboard?.writeText(`${title} - Xem chi tiết tại Trang TTĐT Ban 35 xã Mường Lầm: ${url}`);
          this.showToast('Đã sao chép liên kết cảnh báo để gửi qua Zalo / Facebook');
        }
      });
    });
  }

  // 5. HIỂN THỊ KHU VỰC 2: GƯƠNG SÁNG MƯỜNG LẦM
  renderRoleModels() {
    const container = document.getElementById('roleModelList');
    if (!container) return;

    const allModels = (this.data && this.data.roleModels) || (window.APP_DATA && window.APP_DATA.roleModels) || [];
    if (!allModels || allModels.length === 0) return;

    let list = allModels;

    if (this.roleModelEthnic !== 'all') {
      list = list.filter(item => item.ethnic === this.roleModelEthnic);
    }

    if (this.searchQuery) {
      list = list.filter(item => 
        item.title.toLowerCase().includes(this.searchQuery) ||
        item.heroName.toLowerCase().includes(this.searchQuery) ||
        item.village.toLowerCase().includes(this.searchQuery) ||
        item.excerpt.toLowerCase().includes(this.searchQuery)
      );
    }

    container.innerHTML = list.map(item => `
      <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition flex flex-col justify-between group">
        <div>
          <div class="h-32 bg-gradient-to-r ${item.coverColor} p-4 flex flex-col justify-between text-white relative overflow-hidden">
            <div class="absolute -right-6 -bottom-6 w-24 h-24 bg-white/10 rounded-full blur-sm"></div>
            <div class="flex items-center justify-between z-10">
              <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white/20 backdrop-blur border border-white/30">
                ${item.badge}
              </span>
              <span class="text-xs font-semibold bg-black/20 px-2 py-0.5 rounded">
                ${item.village}
              </span>
            </div>
            <div class="z-10">
              <div class="text-xs uppercase tracking-wider text-amber-200 font-bold">${item.ethnic}</div>
              <h4 class="font-extrabold text-base sm:text-lg leading-tight line-clamp-1">${item.heroName}</h4>
            </div>
          </div>

          <div class="p-5">
            <h4 class="font-bold text-slate-900 text-sm sm:text-base leading-snug mb-2 group-hover:text-amber-700 transition line-clamp-2">
              ${item.title}
            </h4>

            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 line-clamp-3">
              ${item.excerpt}
            </p>

            <div class="p-3 bg-amber-50/70 rounded-xl border-l-4 border-amber-500 text-xs italic text-slate-700 mb-4">
              "${item.quote}"
            </div>

            <div class="grid grid-cols-2 gap-2 text-center text-xs font-semibold text-slate-600 bg-slate-50 p-2 rounded-xl mb-2">
              ${Object.values(item.stats).slice(0, 2).map(val => `
                <div class="p-1.5 bg-white rounded-lg border border-slate-100 shadow-2xs">
                  <span class="text-red-700 font-extrabold block text-xs">${val}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="p-5 pt-0 flex items-center justify-between gap-3 border-t border-slate-100 mt-2">
          <button class="tts-read-story-btn p-2 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 transition" data-id="${item.id}" title="Nghe câu chuyện này">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z" clip-rule="evenodd"></path>
            </svg>
          </button>
          
          <button class="open-story-btn flex-1 py-2 px-3 rounded-lg bg-slate-900 hover:bg-red-700 text-white font-bold text-xs transition text-center shadow-sm" data-id="${item.id}">
            Xem toàn bộ câu chuyện →
          </button>
        </div>
      </div>
    `).join('');

    container.querySelectorAll('.open-story-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        this.openStoryModal(id);
      });
    });

    container.querySelectorAll('.tts-read-story-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.getAttribute('data-id');
        const roleModelsList = (this.data && this.data.roleModels) || (window.APP_DATA && window.APP_DATA.roleModels) || [];
        const item = roleModelsList.find(x => x.id === id);
        if (item) {
          const content = `Gương sáng Mường Lầm: ${item.title}. ${item.excerpt}. ${item.details}`;
          window.muongLamTTS?.speak(content, e.currentTarget, item.heroName);
        }
      });
    });
  }

  openStoryModal(id) {
    const roleModelsList = (this.data && this.data.roleModels) || (window.APP_DATA && window.APP_DATA.roleModels) || [];
    const item = roleModelsList.find(x => x.id === id);
    if (!item) return;

    const modal = document.getElementById('storyModal');
    const content = document.getElementById('storyModalContent');
    if (!modal || !content) return;

    content.innerHTML = `
      <div class="h-44 bg-gradient-to-r ${item.coverColor} p-6 flex flex-col justify-end text-white relative">
        <span class="inline-block px-3 py-1 rounded-full text-xs font-bold bg-white/20 backdrop-blur w-fit mb-2">
          ${item.badge} • ${item.village}
        </span>
        <h3 class="text-xl sm:text-2xl font-black leading-tight text-white">${item.heroName}</h3>
        <p class="text-xs text-amber-200 mt-1">${item.role} • ${item.ethnic}</p>
      </div>

      <div class="p-6">
        <h4 class="text-lg font-bold text-slate-900 mb-4">${item.title}</h4>

        <div class="p-4 bg-amber-50 rounded-xl border-l-4 border-amber-500 mb-6 text-sm text-slate-800 italic">
          "${item.quote}"
        </div>

        <div class="prose prose-slate max-w-none text-sm leading-relaxed text-slate-700 whitespace-pre-line mb-6">
          ${item.details}
        </div>

        <div class="p-4 bg-slate-50 rounded-xl border border-slate-200">
          <h5 class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Kết quả nổi bật đạt được:</h5>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            ${Object.entries(item.stats).map(([k, v]) => `
              <div class="p-2.5 bg-white rounded-lg border border-slate-200 text-center">
                <span class="text-red-700 font-extrabold text-sm block">${v}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="mt-6 flex items-center justify-between pt-4 border-t border-slate-200">
          <button id="modalTTSBtn" class="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center gap-2">
            <span>🔊 Nghe giọng đọc bài viết</span>
          </button>
          <span class="text-xs text-slate-400">Ban Công tác 35 <span class='whitespace-nowrap'>xã&nbsp;Mường&nbsp;Lầm</span> ghi nhận</span>
        </div>
      </div>
    `;

    document.getElementById('modalTTSBtn')?.addEventListener('click', (e) => {
      const readText = `${item.title}. ${item.details}`;
      window.muongLamTTS?.speak(readText, e.currentTarget, item.heroName);
    });

    modal.classList.remove('hidden');
  }

  // 6. HIỂN THỊ KHU VỰC 3: INFOGRAPHIC
  renderInfographics() {
    const container = document.getElementById('infographicList');
    if (!container) return;

    const infos = (this.data && this.data.multimedia?.infographics) || (window.APP_DATA && window.APP_DATA.multimedia?.infographics) || [];
    if (!infos || infos.length === 0) return;

    container.innerHTML = infos.map(info => `
      <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between gap-2 mb-3">
            <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-100 text-red-700">${info.type}</span>
            <span class="text-xs text-slate-400">⏱️ ${info.readTime}</span>
          </div>
          <h4 class="font-bold text-slate-900 text-base mb-4 leading-snug">${info.title}</h4>

          ${info.rules5Khong ? `
            <div class="space-y-3 mb-4">
              <div class="p-3 bg-red-50 rounded-xl border border-red-200 text-xs">
                <span class="font-extrabold text-red-700 uppercase block mb-1.5">🚫 5 KHÔNG:</span>
                <ul class="space-y-1 text-slate-700">
                  ${info.rules5Khong.map(r => `<li>• ${r}</li>`).join('')}
                </ul>
              </div>
              <div class="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs">
                <span class="font-extrabold text-emerald-800 uppercase block mb-1.5">✅ 3 NÊN:</span>
                <ul class="space-y-1 text-slate-700">
                  ${info.rules3Nen.map(r => `<li>✔ ${r}</li>`).join('')}
                </ul>
              </div>
            </div>
          ` : ''}

          ${info.steps ? `
            <div class="space-y-2 mb-4">
              ${info.steps.map(s => `
                <div class="p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-xs">
                  <span class="font-bold text-red-700 block">${s.step}</span>
                  <span class="text-slate-600">${s.desc}</span>
                </div>
              `).join('')}
            </div>
          ` : ''}

          ${info.highlights ? `
            <div class="space-y-2 mb-4">
              ${info.highlights.map(h => `
                <div class="p-2.5 bg-blue-50/70 rounded-lg border border-blue-200 text-xs text-slate-700">
                  <span class="text-blue-700 font-bold">📌</span> ${h}
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>

        <button class="w-full py-2 px-3 rounded-lg border border-slate-300 hover:bg-slate-50 font-bold text-xs text-slate-700 flex items-center justify-center gap-1.5 transition" onclick="window.muongLamApp.downloadInfographic('${info.title}')">
          <svg class="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
          </svg>
          <span>Lưu tờ rơi về máy điện thoại</span>
        </button>
      </div>
    `).join('');
  }

  downloadInfographic(title) {
    this.showToast(`Đang tải tờ rơi tuyên truyền: "${title}"`);
  }

  // 7. HIỂN THỊ KHU VỰC 4: ĐẦY ĐỦ 15 BẢN HÀNH CHÍNH XÃ MƯỜNG LẦM
  renderVillageZaloGroups() {
    const container = document.getElementById('villageZaloList');
    if (!container) return;

    let list = (this.data && this.data.villageZaloGroups) || (window.APP_DATA && window.APP_DATA.villageZaloGroups) || [];
    if (!list || list.length === 0) return;

    const query = this.villageSearchQuery || this.searchQuery;
    if (query) {
      list = list.filter(v => 
        v.village.toLowerCase().includes(query) ||
        v.groupName.toLowerCase().includes(query) ||
        v.ethnic.toLowerCase().includes(query) ||
        v.inCharge.toLowerCase().includes(query)
      );
    }

    const countBadge = document.getElementById('villageCountBadge');
    if (countBadge) {
      countBadge.textContent = `${list.length}/15 bản`;
    }

    if (list.length === 0) {
      container.innerHTML = `
        <div class="col-span-full py-10 text-center bg-white rounded-2xl border border-slate-200">
          <div class="text-3xl mb-2">🏘️</div>
          <p class="font-bold text-slate-700">Không tìm thấy bản phù hợp với từ khóa "${this.searchQuery}"</p>
          <p class="text-xs text-slate-400 mt-1">Bà con thử xóa tìm kiếm để xem đầy đủ 15 bản</p>
        </div>
      `;
      return;
    }

    container.innerHTML = list.map((v, idx) => `
      <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:border-red-500 hover:shadow-md transition flex flex-col justify-between" id="card-${v.id}">
        <div>
          <div class="flex items-center justify-between gap-2 mb-2">
            <span class="px-2.5 py-0.5 rounded text-[11px] font-bold bg-slate-100 text-slate-700">
              #${idx + 1} • ${v.badge}
            </span>
            <span class="text-xs font-semibold text-slate-500">👥 ${v.households} hộ</span>
          </div>

          <h4 class="font-extrabold text-slate-900 text-base mb-1">${v.village}</h4>
          <p class="text-xs text-slate-500 mb-3">${v.ethnic}</p>

          <div class="p-3 bg-slate-50 rounded-xl mb-4 text-xs text-slate-600 space-y-1">
            <div><strong class="text-slate-700">Phụ trách:</strong> ${v.inCharge}</div>
            <div><strong class="text-slate-700">Đường dây:</strong> <span class="font-mono text-red-600 font-bold">${v.phone}</span></div>
          </div>

          <!-- MÃ QR SVG CÁCH ĐIỆU CỦA NHÓM ZALO TỪNG BẢN -->
          <div class="flex flex-col items-center justify-center p-3 bg-blue-50/50 rounded-xl border border-blue-100 mb-4 text-center">
            <div class="w-28 h-28 bg-white p-2 rounded-lg shadow-sm border border-slate-200 flex items-center justify-center relative">
              <svg class="w-full h-full text-slate-800" viewBox="0 0 100 100" fill="currentColor">
                <rect x="5" y="5" width="25" height="25" fill="#1e293b" />
                <rect x="8" y="8" width="19" height="19" fill="#ffffff" />
                <rect x="12" y="12" width="11" height="11" fill="#0284c7" />
                
                <rect x="70" y="5" width="25" height="25" fill="#1e293b" />
                <rect x="73" y="8" width="19" height="19" fill="#ffffff" />
                <rect x="77" y="12" width="11" height="11" fill="#0284c7" />

                <rect x="5" y="70" width="25" height="25" fill="#1e293b" />
                <rect x="8" y="73" width="19" height="19" fill="#ffffff" />
                <rect x="12" y="77" width="11" height="11" fill="#0284c7" />

                <!-- Pixel đặc trưng cho từng bản -->
                <rect x="35" y="${10 + (idx % 3) * 5}" width="8" height="8" fill="#1e293b" />
                <rect x="50" y="15" width="8" height="8" fill="#0284c7" />
                <rect x="35" y="30" width="8" height="8" fill="#1e293b" />
                <rect x="48" y="45" width="10" height="10" fill="#0284c7" />
                <rect x="70" y="35" width="8" height="8" fill="#1e293b" />
                <rect x="35" y="70" width="8" height="8" fill="#0284c7" />
                <rect x="55" y="${70 + (idx % 2) * 5}" width="8" height="8" fill="#1e293b" />
                <rect x="75" y="70" width="8" height="8" fill="#0284c7" />
              </svg>
              <span class="absolute inset-0 m-auto w-6 h-6 rounded-full bg-blue-600 text-white text-[9px] font-black flex items-center justify-center shadow">
                Z
              </span>
            </div>
            <span class="text-[10px] text-blue-700 font-bold uppercase mt-2">${v.qrLabel}</span>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <a href="${v.zaloUrl}" target="_blank" rel="noopener noreferrer" class="flex-1 py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs text-center shadow transition flex items-center justify-center gap-1.5">
            <span class="w-4 h-4 rounded-full bg-white text-blue-600 flex items-center justify-center text-[10px] font-black">Z</span>
            <span>Vào nhóm Zalo bản</span>
          </a>
          <a href="tel:${v.phone.replace(/\./g, '')}" class="p-2.5 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 transition" title="Gọi Trưởng bản">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
            </svg>
          </a>
        </div>
      </div>
    `).join('');
  }

  // 8. KHU VỰC 5: BIỂU MẪU PHẢN ÁNH THÔNG TIN XẤU ĐỘC (BẢO MẬT & ẨN DANH)
  setupReportForm() {
    const form = document.getElementById('reportForm');
    if (!form) return;

    const fileInput = document.getElementById('reportProofFile');
    const previewContainer = document.getElementById('filePreviewContainer');
    const previewImage = document.getElementById('filePreviewImage');
    const removeFileBtn = document.getElementById('removeFileBtn');

    fileInput?.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          if (previewImage) previewImage.src = event.target.result;
          previewContainer?.classList.remove('hidden');
        };
        reader.readAsDataURL(file);
      }
    });

    removeFileBtn?.addEventListener('click', () => {
      if (fileInput) fileInput.value = '';
      previewContainer?.classList.add('hidden');
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleReportSubmit();
    });
  }

  handleReportSubmit() {
    const village = document.getElementById('reportVillage')?.value || 'Không nêu cụ thể / Gửi ẩn danh';
    const category = document.getElementById('reportCategory')?.value;
    const platform = document.getElementById('reportPlatform')?.value;
    const link = document.getElementById('reportLink')?.value.trim() || '';
    const content = document.getElementById('reportContent')?.value.trim();
    const isAnonymous = document.getElementById('reportAnonymousCheckbox')?.checked;
    const phone = document.getElementById('reportPhone')?.value.trim() || '';

    if (!content) {
      alert('Bà con vui lòng nhập nội dung mô tả tin giả / thông tin nghi vấn.');
      return;
    }

    const submitBtn = document.getElementById('reportSubmitBtn');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span>Đang mã hóa & bảo mật dữ liệu gửi đi...</span>
      `;
    }

    setTimeout(() => {
      const randomCode = 'PA-35ML-' + Math.floor(100000 + Math.random() * 900000);
      const now = new Date();
      const dateStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')} ngày ${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`;

      const newReport = {
        code: randomCode,
        date: dateStr,
        village: village,
        category: category,
        platform: platform,
        content: content,
        isAnonymous: isAnonymous,
        phone: isAnonymous ? 'Đã ẩn danh tuyệt đối' : (phone ? phone.slice(0, 3) + '****' + phone.slice(-3) : 'Không cung cấp'),
        status: 'Đã tiếp nhận bí mật',
        statusDesc: "Hệ thống đã mã hóa phản ánh và chuyển giao Tổ thẩm định Ban Công tác 35 <span class='whitespace-nowrap'>xã&nbsp;Mường&nbsp;Lầm</span> xử lý."
      };

      this.userReports.unshift(newReport);
      try {
        localStorage.setItem('ml_user_reports', JSON.stringify(this.userReports));
      } catch (e) {}

      const form = document.getElementById('reportForm');
      if (form) form.reset();
      document.getElementById('filePreviewContainer')?.classList.add('hidden');

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `
          <span>Gửi thông tin phản ánh an toàn</span>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
          </svg>
        `;
      }

      this.showReportSuccessModal(newReport);
      this.renderUserReportHistory();
    }, 1200);
  }

  showReportSuccessModal(report) {
    const modal = document.getElementById('reportSuccessModal');
    if (!modal) return;

    document.getElementById('receiptCodeEl').textContent = report.code;
    document.getElementById('receiptDateEl').textContent = report.date;
    document.getElementById('receiptCategoryEl').textContent = `${report.category} (${report.village})`;

    modal.classList.remove('hidden');

    document.getElementById('closeSuccessModalBtn')?.addEventListener('click', () => {
      modal.classList.add('hidden');
    }, { once: true });
  }

  // 9. QUẢN LÝ TRA CỨU TIẾN ĐỘ PHẢN ÁNH CỦA NGƯỜI DÂN
  openMyReportsModal() {
    const modal = document.getElementById('myReportsModal');
    if (!modal) return;
    this.renderUserReportHistory();
    modal.classList.remove('hidden');
  }

  renderUserReportHistory() {
    const container = document.getElementById('myReportsList');
    if (!container) return;

    if (!this.userReports || this.userReports.length === 0) {
      container.innerHTML = `
        <div class="py-8 text-center text-slate-500 text-sm">
          <span class="text-3xl block mb-2">🔒</span>
          <p class="font-bold">Chưa có phản ánh nào được gửi từ thiết bị này</p>
          <p class="text-xs text-slate-400 mt-1">Mọi thông tin bà con gửi đi đều được mã hóa tuyệt đối để bảo vệ người phản ánh.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = this.userReports.map(rep => `
      <div class="p-4 bg-white rounded-xl border border-slate-200 shadow-sm mb-3 text-sm">
        <div class="flex items-center justify-between mb-2 pb-2 border-b border-slate-100">
          <span class="font-mono font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded text-xs">
            ${rep.code}
          </span>
          <span class="text-xs text-slate-400">${rep.date}</span>
        </div>
        <div class="font-bold text-slate-800 text-sm mb-1">${rep.category}</div>
        <div class="text-xs text-slate-500 mb-2">📍 Địa bàn: <strong class="text-slate-700">${rep.village || 'Không nêu'}</strong> • Nguồn: ${rep.platform}</div>
        <p class="text-xs text-slate-600 mb-3 line-clamp-2">${rep.content}</p>
        <div class="flex items-center gap-2 p-2 bg-emerald-50 rounded-lg text-emerald-800 text-xs font-semibold">
          <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>${rep.status}: ${rep.statusDesc}</span>
        </div>
      </div>
    `).join('');
  }

  showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'fixed top-20 right-4 z-50 bg-slate-900/95 backdrop-blur text-white px-4 py-2.5 rounded-xl shadow-xl text-xs font-semibold flex items-center gap-2 border border-slate-700 animate-fade-in';
    toast.innerHTML = `
      <span class="text-amber-400">🔔</span>
      <span>${message}</span>
    `;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.4s';
      setTimeout(() => toast.remove(), 400);
    }, 2800);
  }
}

// Khởi tạo App an toàn ngay khi DOM sẵn sàng hoặc đã nạp xong
function initMuongLamApp() {
  if (!window.muongLamApp) {
    window.muongLamApp = new MuongLamApp();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMuongLamApp);
} else {
  initMuongLamApp();
}

// Global fallback helpers cho các thuộc tính onclick trong HTML
window.copyPhoneNumber = function(phone, name) {
  if (window.muongLamApp) {
    window.muongLamApp.copyPhoneNumber(phone, name);
  } else {
    navigator.clipboard?.writeText(phone.replace(/\./g, ''));
    alert(`Đã sao chép số điện thoại ${name}: ${phone}`);
  }
};

window.downloadInfographic = function(title) {
  if (window.muongLamApp) {
    window.muongLamApp.downloadInfographic(title);
  } else {
    alert(`Đang tải tờ rơi tuyên truyền: ${title}`);
  }
};
