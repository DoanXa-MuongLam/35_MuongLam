/**
 * DỮ LIỆU CHÍNH THỨC - CỔNG THÔNG TIN TUYÊN TRUYỀN & KẾT NỐI BÌNH YÊN
 * BAN CÔNG TÁC 35 <span class="whitespace-nowrap">XÃ&nbsp;MƯỜNG&nbsp;LẦM</span>, TỈNH SƠN LA
 * 
 * Đã chuẩn hóa toàn bộ 15 bản hành chính chính thức của <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span>:
 * 1. Bản Lốm Hỏm        2. Bản Hịa           3. Bản Mường Nưa
 * 4. Bản Mường Tợ       5. Bản Lấu Ngày      6. Bản Phèn Sàng
 * 7. Bản Củ Luông       8. Bản Đứa Lốc       9. Bản Tặng Sỏn
 * 10. Bản Huổi Lếch     11. Bản Núa Cốc      12. Bản Phá Thóng
 * 13. Bản Hin Phẩng     14. Bản Tỉa Pặt      15. Bản Nà Tấu
 *
 * Đã cập nhật mô hình hành chính mới: <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span> trực thuộc tỉnh Sơn La.
 */

var APP_DATA = window.APP_DATA = {
  agency: {
    partyCommittee: "ĐẢNG BỘ <span class="whitespace-nowrap">XÃ&nbsp;MƯỜNG&nbsp;LẦM</span> - TỈNH SƠN LA",
    steeringCommittee: "BAN CÔNG TÁC 35 <span class="whitespace-nowrap">XÃ&nbsp;MƯỜNG&nbsp;LẦM</span>",
    portalTitle: "TRANG THÔNG TIN TUYÊN TRUYỀN & KẾT NỐI BÌNH YÊN",
    slogan: "Lấy cái đẹp dẹp cái xấu - Giữ vững bình yên bản làng",
    subSlogan: "Bảo vệ nền tảng tư tưởng của Đảng - Đồng hành cùng đồng bào 15 bản <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span>",
    address: "Trụ sở HĐND & UBND <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span>, tỉnh Sơn La",
    hotline: "0862.712.987 (Đ/c Hà Văn Minh - Trưởng Công an <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span>)",
    email: "ban35.muonglam@sonla.gov.vn",
  },

  // DANH SÁCH CHÍNH THỨC CÁC ĐỒNG CHÍ CHỈ HUY CÔNG AN <span class="whitespace-nowrap">XÃ&nbsp;MƯỜNG&nbsp;LẦM</span> (CÔNG AN TỈNH SƠN LA)
  policeCommanders: [
    {
      id: "cmd-01",
      name: "Đ/c Hà Văn Minh",
      position: "Trưởng Công an xã",
      assignedUnit: "Phụ trách Chung",
      phone: "0862.712.987",
      telLink: "tel:0862712987",
      badge: "Trưởng Công an xã",
      roleDesc: "Chỉ huy toàn diện công tác bảo đảm ANTT trên địa bàn xã",
      icon: "⭐",
      color: "red"
    },
    {
      id: "cmd-02",
      name: "Đ/c Trịnh Quốc Tuấn",
      position: "Phó trưởng Công an xã",
      assignedUnit: "Tổ Cảnh sát khu vực",
      phone: "0789.156.585",
      telLink: "tel:0789156585",
      badge: "Phó trưởng Công an xã",
      roleDesc: "Phụ trách công tác quản lý cư trú, nắm tình hình 15 bản làng",
      icon: "🏘️",
      color: "blue"
    },
    {
      id: "cmd-03",
      name: "Đ/c Đinh Thành Chung",
      position: "Phó trưởng Công an xã",
      assignedUnit: "Tổ Cảnh sát Phòng, chống tội phạm",
      phone: "0788.033.393",
      telLink: "tel:0788033393",
      badge: "Phó trưởng Công an xã",
      roleDesc: "Tiếp nhận tin báo, đấu tranh phòng chống tội phạm & tệ nạn",
      icon: "🛡️",
      color: "amber"
    },
    {
      id: "cmd-04",
      name: "Đ/c Thào A Súa",
      position: "Phó trưởng Công an xã",
      assignedUnit: "Tổ An ninh",
      phone: "0788.078.228",
      telLink: "tel:0788078228",
      badge: "Phó trưởng Công an xã",
      roleDesc: "Bảo đảm an ninh nông thôn, an ninh dân tộc, tôn giáo",
      icon: "🔍",
      color: "emerald"
    },
    {
      id: "cmd-05",
      name: "Đ/c Phạm Nhật Huy",
      position: "Phó trưởng Công an xã",
      assignedUnit: "Tổ Cảnh sát trật tự",
      phone: "0789.160.333",
      telLink: "tel:0789160333",
      badge: "Phó trưởng Công an xã",
      roleDesc: "Bảo đảm trật tự an toàn giao thông, trật tự công cộng",
      icon: "🚦",
      color: "purple"
    }
  ],

  // DANH SÁCH 15 BẢN HÀNH CHÍNH <span class="whitespace-nowrap">XÃ&nbsp;MƯỜNG&nbsp;LẦM</span>
  officialVillages: [
    "Bản Lốm Hỏm",
    "Bản Hịa",
    "Bản Mường Nưa",
    "Bản Mường Tợ",
    "Bản Lấu Ngày",
    "Bản Phèn Sàng",
    "Bản Củ Luông",
    "Bản Đứa Lốc",
    "Bản Tặng Sỏn",
    "Bản Huổi Lếch",
    "Bản Núa Cốc",
    "Bản Phá Thóng",
    "Bản Hin Phẩng",
    "Bản Tỉa Pặt",
    "Bản Nà Tấu"
  ],

  // DANH BẠ ĐƯỜNG DÂY NÓNG CÔNG KHAI
  hotlines: [
    {
      id: "ca-xa",
      name: "Đ/c Hà Văn Minh - Trưởng Công an xã",
      role: "Phụ trách Chung • Tiếp nhận tin báo, tố giác tội phạm, phản ánh ANTT 24/7",
      phone: "0862.712.987",
      telLink: "tel:0862712987",
      available: "Trực chiến 24/7",
      address: "Trụ sở Công an <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span>",
      badge: "Chỉ huy trưởng 24/7",
      color: "red"
    },
    {
      id: "ubnd-xa",
      name: "Trực ban UBND <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span>",
      role: "Giải đáp thủ tục hành chính, chính sách dân tộc, đất đai",
      phone: "0212.3836.215",
      telLink: "tel:02123836215",
      available: "Giờ hành chính (T2 - T6)",
      address: "Khu trung tâm hành chính <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span>",
      badge: "Hành chính công",
      color: "blue"
    },
    {
      id: "ban-35",
      name: "Thường trực Ban Công tác 35 xã",
      role: "Tiếp nhận thông tin xấu độc, tin giả trên không gian mạng",
      phone: "0976.234.350",
      telLink: "tel:0976234350",
      available: "Tiếp nhận 24/7",
      address: "Bộ phận Tuyên giáo - Dân vận Đảng ủy <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span>",
      badge: "Bảo vệ tư tưởng",
      color: "amber"
    },
    {
      id: "anm-tinh",
      name: "Phòng An ninh mạng Công an tỉnh Sơn La",
      role: "Đấu tranh phòng chống tội phạm công nghệ cao và tin giả mạo",
      phone: "069.2680.113",
      telLink: "tel:0692680113",
      available: "Trực 24/7",
      address: "Công an tỉnh Sơn La",
      badge: "An ninh mạng tỉnh",
      color: "purple"
    }
  ],

  // 1. DỮ LIỆU FACT-CHECK (TIN ĐỒN VS SỰ THẬT - ĐÃ ĐỒNG BỘ 15 BẢN)
  factChecks: [
    {
      id: "fc-01",
      title: "Cảnh báo tin giả: Mạo danh tin nhắn hỗ trợ hộ nghèo QĐ 1719 nhắm vào Bản Phá Thóng và Bản Núa Cốc",
      category: "Cảnh giác lừa đảo",
      date: "18/11/2026",
      urgent: true,
      views: 1980,
      targetVillages: "Bản Phá Thóng, Bản Núa Cốc, Bản Lốm Hỏm",
      rumor: {
        headline: "TIN ĐỒN / CHIÊU TRÒ LỪA ĐẢO",
        content: "Nhiều bà con tại Bản Phá Thóng và Bản Núa Cốc nhận được tin nhắn SMS hoặc tin nhắn Zalo mạo danh 'Cán bộ Phòng Dân tộc tỉnh Sơn La' thông báo: 'Hộ gia đình bạn được phê duyệt nhận khoản hỗ trợ 5.000.000đ từ Chương trình MTQG phát triển KT-XH vùng đồng bào DTTS năm 2026. Nhấp vào đường link gov-vietnam-hotro.vip để tải app nhận tiền'.",
        source: "Tin nhắn SMS rác, tin nhắn Zalo từ số điện thoại lạ",
        signals: [
          "Yêu cầu nhấp vào link có đuôi lạ (.vip, .cc, .top) không phải cổng chính thức .gov.vn",
          "Yêu cầu nhập số CCCD, số thẻ ngân hàng hoặc mã OTP",
          "Hối thúc người dân nếu không làm ngay trong ngày sẽ bị chuyển suất hỗ trợ cho hộ khác"
        ]
      },
      truth: {
        headline: "SỰ THẬT / THÔNG TIN CHÍNH THỐNG TỪ <span class="whitespace-nowrap">XÃ&nbsp;MƯỜNG&nbsp;LẦM</span>",
        content: "Ban Công tác 35 và UBND <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span> khẳng định: KHÔNG CÓ BẤT KỲ VĂN BẢN HAY HƯỚNG DẪN NÀO yêu cầu người dân cài app lạ hoặc truy cập link qua tin nhắn để nhận tiền hỗ trợ. Mọi chính sách hỗ trợ phát triển sản xuất, nhà ở, nước sinh hoạt theo Quyết định 1719/QĐ-TTg đều được bình xét công khai tại cuộc họp của 15 bản, có chữ ký xác nhận của Trưởng bản và chi trả trực tiếp bằng tiền mặt hoặc chuyển vào tài khoản chính chủ tại Ngân hàng CSXH chi nhánh tỉnh Sơn La.",
        legalBasis: "Nghị định 28/2022/NĐ-CP; Quyết định 1719/QĐ-TTg của Thủ tướng Chính phủ; Kế hoạch phân bổ vốn MTQG năm 2026 của UBND tỉnh Sơn La cho <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span>.",
        advice: [
          "Tuyệt đối KHÔNG bấm vào đường link lạ gửi qua tin nhắn Zalo, SMS, Facebook.",
          "KHÔNG cung cấp mật khẩu ngân hàng, mã xác thực OTP cho bất kỳ ai, kể cả người tự xưng là công an hay cán bộ xã.",
          "Khi có nghi vấn, đến ngay Nhà văn hóa bản gặp Trưởng bản hoặc gọi trực tiếp Chỉ huy Công an <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span>: 0862.712.987 (Đ/c Hà Văn Minh - Trưởng Công an xã) để kiểm chứng."
        ]
      },
      thaiSummary: "Khôm pặc: Báu đảy chơ tin nhắn giục nhận tiền trợ cấp nhấp vào link lừa đảo. Chánh quyền bản <span class="whitespace-nowrap">Mường&nbsp;Lầm</span> báu pặc tin nhắn chơ đòi mã OTP.",
      hmongSummary: "Xov xwm cuav: Tsis txhob ntseeg cov lus xa hauv xov tooj hais tias muab nyiaj pab rau tsev neeg. Tsis txhob nias cov link tsis paub tseeb."
    },
    {
      id: "fc-02",
      title: "Vạch trần chiêu lừa 'Việc nhẹ lương cao 25-30 triệu' dụ dỗ thanh niên Bản Lấu Ngày và Bản Tỉa Pặt",
      category: "Cảnh giác lừa đảo",
      date: "12/11/2026",
      urgent: true,
      views: 2310,
      targetVillages: "Bản Lấu Ngày, Bản Tỉa Pặt, Bản Hin Phẩng",
      rumor: {
        headline: "TIN ĐỒN / LÔI KÉO DỤ DỖ",
        content: "Trên một số nhóm Facebook và TikTok xuất hiện các bài đăng tuyển dụng nhắm vào thanh niên vùng cao Bản Lấu Ngày và Bản Tỉa Pặt: 'Tuyển lao động nam nữ từ 18-35 tuổi, chỉ cần biết dùng điện thoại gõ máy, lương khởi điểm 25 - 30 triệu đồng/tháng, bao ăn ở tại khu kinh tế biên giới, không cần bằng cấp, được tài trợ toàn bộ tiền xe đưa đón'.",
        source: "Các trang cá nhân ảo trên mạng xã hội Facebook, TikTok",
        signals: [
          "Mức lương cao bất thường so với trình độ lao động phổ thông",
          "Dặn thanh niên đi lén lút, không nói cho bố mẹ, chính quyền bản",
          "Hứa hẹn đưa qua đường mòn lối mở biên giới mà không cần hộ chiếu"
        ]
      },
      truth: {
        headline: "SỰ THẬT / CẢNH BÁO TỪ CÔNG AN <span class="whitespace-nowrap">XÃ&nbsp;MƯỜNG&nbsp;LẦM</span>",
        content: "Công an <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span> cảnh báo: Đây là thủ đoạn buôn bán người và cưỡng bức lao động tinh vi. Khi nạn nhân bị lừa đưa qua biên giới sẽ bị giam giữ trong các ổ nhóm lừa đảo trực tuyến, bị đánh đập, bỏ đói, ép buộc gọi điện thoại lừa đảo người khác và gia đình phải nộp hàng trăm triệu đồng tiền chuộc mới được thả về.",
        legalBasis: "Điều 150 Bộ luật Hình sự về tội Mua bán người; Kế hoạch cao điểm tấn công trấn áp tội phạm buôn bán người của Công an tỉnh Sơn La trên địa bàn <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span>.",
        advice: [
          "Thanh niên 15 bản có nhu cầu tìm việc làm hợp pháp cần liên hệ Trung tâm Dịch vụ việc làm tỉnh Sơn La hoặc Đoàn Thanh niên <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span> để được tư vấn chính ngạch.",
          "Các bậc phụ huynh, già làng, trưởng bản thường xuyên nhắc nhở con em không nghe theo lời rủ rê trên mạng.",
          "Báo ngay cho Công an xã nếu phát hiện đối tượng lạ mặt đến bản lân la làm quen, rủ thanh niên đi làm xa."
        ]
      },
      thaiSummary: "Cảnh giác: Báu đảy tin theo lừa đảo đi mần việc lương cao 25-30 triệu qua biên giới. Đảy cảnh giác kẻ buôn bán người hại con em bản mềnh.",
      hmongSummary: "Ceeb toom: Tsis txhob ntseeg cov neeg hais tias mus ua hauj lwm tau nyiaj ntau 25-30 lab ib hlis. Lawv dag coj mus muag rau txawv teb chaws."
    },
    {
      id: "fc-03",
      title: "Bác bỏ luận điệu xuyên tạc về đo đạc, chỉnh lý bản đồ đất lâm nghiệp tại Bản Phèn Sàng và Bản Củ Luông",
      category: "Đất đai & Pháp luật",
      date: "05/11/2026",
      urgent: false,
      views: 1560,
      targetVillages: "Bản Phèn Sàng, Bản Củ Luông, Bản Đứa Lốc",
      rumor: {
        headline: "LUẬN ĐIỆU XUYÊN TẠC / KÍCH ĐỘNG",
        content: "Đối tượng xấu lợi dụng việc cán bộ tài nguyên và đơn vị tư vấn đo đạc thực địa tại khu vực đồi nương Bản Phèn Sàng và Bản Củ Luông để tung tin bịa đặt: 'Chính quyền đo đạc để thu hồi đất nương của bà con giao cho doanh nghiệp ngoài tỉnh trồng rừng kinh doanh mà không hỗ trợ, bà con cần ngăn cản không cho cán bộ cắm mốc'.",
        source: "Rỉ tai truyền miệng tại nương rẫy, thông tin kích động trong nhóm chat kín",
        signals: [
          "Kích động bà con đối đầu, cản trở cơ quan chức năng làm nhiệm vụ",
          "Xuyên tạc mục đích đo đạc nhằm tước đoạt đất đai của đồng bào",
          "Thông tin mập mờ, không có văn bản pháp lý chỉ đạo của Nhà nước"
        ]
      },
      truth: {
        headline: "SỰ THẬT / QUYẾT ĐỊNH CỦA CẤP CÓ THẨM QUYỀN",
        content: "UBND <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span> khẳng định: Việc triển khai đo đạc, cắm mốc chỉnh lý bản đồ địa chính là chủ trương của UBND tỉnh Sơn La nhằm CẤP GIẤY CHỨNG NHẬN QUYỀN SỬ DỤNG ĐẤT LÂM NGHIỆP CHÍNH CHỦ cho từng hộ gia đình bà con bản địa, xác lập quyền sử dụng đất hợp pháp, lâu dài và được hưởng tiền chi trả dịch vụ môi trường rừng hàng năm theo chính sách của Nhà nước. Không có chuyện thu hồi đất nương giao cho doanh nghiệp.",
        legalBasis: "Luật Đất đai năm 2024; Quyết định số 1825/QĐ-UBND của UBND tỉnh Sơn La về việc đo đạc, cấp GCNQSDĐ lâm nghiệp cho đồng bào DTTS <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span>.",
        advice: [
          "Bà con 15 bản phối hợp chặt chẽ với Tổ công tác đo đạc để xác định đúng ranh giới nương rẫy của gia đình mình.",
          "Mọi ý kiến thắc mắc về mốc giới đều được giải quyết công khai tại Nhà văn hóa bản có sự chứng kiến của Ban Quản lý bản và Chi bộ.",
          "Kiên quyết không nghe, không tin lời kích động gây mất đoàn kết nội bộ bản làng."
        ]
      },
      thaiSummary: "Khôm pặc bản sắc: Việc đo đạc đất nương là để làm sổ đỏ cấp cho bà con mềnh có chủ quyền hợp pháp, báu đảy thu hồi đất. Bà con an tâm phối hợp cán bộ.",
      hmongSummary: "Xov xwm tseeb: Kev ntsuas thaj av yog tsoom fwv pab ua ntawv pov thawj tswv av rau txhua tsev neeg, tsis yog yuav muab av rau lwm tus. Thov sawv daws koom tes."
    },
    {
      id: "fc-04",
      title: "Cảnh giác với luận điệu tà đạo 'Bà Cô Dợ', 'Giê-sùa' xâm nhập Bản Huổi Lếch, Bản Tặng Sỏn, Bản Nà Tấu",
      category: "An ninh & Tôn giáo",
      date: "28/10/2026",
      urgent: true,
      views: 2890,
      targetVillages: "Bản Huổi Lếch, Bản Tặng Sỏn, Bản Nà Tấu",
      rumor: {
        headline: "HOẠT ĐỘNG TÀ ĐẠO TRÁI PHÁP LUẬT",
        content: "Một số đối tượng lợi dụng Internet và mạng xã hội tuyên truyền các giáo lý sai trái của tà đạo 'Bà Cô Dợ', 'Giê-sùa': Xúi giục bà con không lao động sản xuất, không cho con em đi học trường lớp, vứt bỏ bàn thờ tổ tiên và văn hóa truyền thống của người Mông, rêu rao ngày tận thế và hứa hẹn về một 'vương quốc riêng' có tiền bạc sung sướng không làm cũng có ăn.",
        source: "Các buổi livestream, video ngắn phát tán trên TikTok, YouTube xuyên biên giới",
        signals: [
          "Bắt nộp tiền 'dâng hiến' theo định kỳ để được cứu rỗi",
          "Kêu gọi không chấp hành pháp luật, chống đối chủ trương chính sách của Đảng và Nhà nước",
          "Gây chia rẽ tình làng nghĩa xóm, bất hòa giữa các dòng họ trong bản"
        ]
      },
      truth: {
        headline: "SỰ THẬT / ĐẢNG ỦY - CHÍNH QUYỀN XÃ KHẲNG ĐỊNH",
        content: "Pháp luật Việt Nam tôn trọng và bảo đảm quyền tự do tín ngưỡng, tôn giáo chính đáng của mọi công dân. Tuy nhiên, 'Bà Cô Dợ' và 'Giê-sùa' KHÔNG PHẢI LÀ TÔN GIÁO HỢP PHÁP, mà là các tổ chức đội lốt tôn giáo nhằm trục lợi tiền bạc, phá hoại cuộc sống bình yên của đồng bào, đi ngược lại thuần phong mỹ tục tốt đẹp của dân tộc Mông. Đảng ủy, HĐND, UBND, Ban Công tác 35 <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span> kiên quyết đấu tranh ngăn chặn, giữ vững sự bình yên cho 15 bản làng.",
        legalBasis: "Luật Tín ngưỡng, Tôn giáo năm 2016; Chỉ thị số 19-CT/TW của Ban Bí thư về tăng cường công tác phòng ngừa, đấu tranh với các hiện tượng tôn giáo mới mang tính tà đạo.",
        advice: [
          "Bà con kiên định phát huy truyền thống cần cù lao động, chăm lo phát triển kinh tế gia đình từ đồi nương, chuồng trại.",
          "Giữ gìn bản sắc văn hóa tốt đẹp của dân tộc Mông (tiếng nói, chữ viết, tiếng khèn, trang phục truyền thống).",
          "Kịp thời báo cáo Già làng, Trưởng bản và Công an xã khi phát hiện người lạ phát tán tài liệu, clip có nội dung tà đạo."
        ]
      },
      thaiSummary: "Chống tà đạo: Giữ vững khối đoàn kết Thái - Mông - Kinh. Báu nghe tà đạo xúi giục bỏ sản xuất, chia rẽ bà con mềnh.",
      hmongSummary: "Tiv thaiv kev ntseeg cuav: Tsis txhob ntseeg cov lus cuav ntawm 'Bà Cô Dợ', 'Giê-sùa'. Ceev cia peb kab lis kev cai Hmoob, mloog lus tsoom fwv, sib hlub sib pab."
    }
  ],

  // 2. GƯƠNG SÁNG <span class="whitespace-nowrap">MƯỜNG&nbsp;LẦM</span> (ĐÃ ĐỒNG BỘ ĐỊA DANH 15 BẢN THẬT)
  roleModels: [
    {
      id: "gm-01",
      title: "Cựu chiến binh Lò Văn Thiện - Bản Mường Nưa: Tiên phong ghép nhãn chín muộn VietGAP, thu nhập 200 triệu/năm",
      ethnic: "Dân tộc Thái",
      village: "Bản Mường Nưa",
      heroName: "Đồng chí Lò Văn Thiện",
      role: "Cựu chiến binh, Đảng viên gương mẫu Bản Mường Nưa",
      badge: "Kinh tế giỏi",
      coverColor: "from-amber-600 to-yellow-500",
      stats: {
        income: "200+ triệu/năm",
        area: "2.8 hecta nhãn VietGAP",
        helped: "15 hộ học tập làm theo"
      },
      quote: "Đảng viên đi trước, làng nước theo sau. Mình muốn bà con tin thì nương nhãn nhà mình phải sai quả, ngọt nước và bán được giá cao trước đã.",
      excerpt: "Mạnh dạn chặt bỏ đồi ngô năng suất thấp để ghép cải tạo giống nhãn chín muộn theo chuẩn an toàn sinh học VietGAP, đồng chí Lò Văn Thiện không chỉ làm giàu cho gia đình mà còn tận tình hướng dẫn kỹ thuật tỉa cành, bao trái cho hàng chục hộ dân trong bản cùng vươn lên thoát nghèo.",
      details: `Tại Bản Mường Nưa (<span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span>, tỉnh Sơn La), nhắc đến đồng chí Lò Văn Thiện - Chi hội trưởng Chi hội Cựu chiến binh bản, ai nấy đều thán phục tinh thần dám nghĩ, dám làm. Trước đây, hơn 2 hecta đất đồi của gia đình chỉ trồng ngô, sắn, thu nhập bấp bênh phụ thuộc vào thời tiết.

Thực hiện chủ trương của Đảng ủy <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span> về chuyển đổi cơ cấu cây trồng trên đất dốc, đồng chí Thiện đã đi đầu tham gia các lớp tập huấn kỹ thuật ghép nhãn do Hội Nông dân tỉnh Sơn La tổ chức. Đến nay, vườn nhãn 2.8 ha của gia đình được công nhận đạt chuẩn VietGAP, quả to, ngọt đậm, được các thương lái ký hợp đồng bao tiêu tận vườn với giá ổn định từ 22.000 - 28.000 đ/kg.

Không giữ nghề cho riêng mình, đồng chí Thiện đã thành lập 'Tổ đồng sở thích trồng nhãn an toàn Bản Mường Nưa', trực tiếp sang từng nương rẫy hướng dẫn kỹ thuật chiết ghép, bón phân hữu cơ vi sinh cho 15 hộ nghèo trong bản, giúp 6 hộ vươn lên thoát nghèo bền vững trong năm qua.`
    },
    {
      id: "gm-02",
      title: "Anh Thào A Sùng - Bản Hin Phẩng: Đột phá với mô hình nuôi bò 3B vỗ béo nhốt chuồng và trồng cỏ voi VA06",
      ethnic: "Dân tộc Mông",
      village: "Bản Hin Phẩng",
      heroName: "Anh Thào A Sùng",
      role: "Thanh niên dân tộc Mông khởi nghiệp tiêu biểu Bản Hin Phẩng",
      badge: "Thanh niên tiêu biểu",
      coverColor: "from-emerald-600 to-teal-500",
      stats: {
        income: "180 triệu/lứa",
        herd: "22 con bò lai 3B",
        pasture: "1.5 ha cỏ voi VA06"
      },
      quote: "Được Đoàn xã và Ngân hàng Chính sách xã hội tỉnh Sơn La cho vay vốn ưu đãi, mình quyết tâm học cách làm mới: nuôi bò nhốt chuồng sạch sẽ, dự trữ rơm cỏ ủ chua cho mùa đông rét mướt.",
      excerpt: "Khắc phục tập quán thả rông gia súc lạc hậu dễ bị chết rét trong mùa đông Tây Bắc, anh Thào A Sùng đã xây dựng chuồng trại kiên cố, trồng cỏ voi và ủ chua thức ăn sinh học, trở thành tấm gương sáng thanh niên dân tộc thiểu số khởi nghiệp làm giàu tại quê hương.",
      details: `Bản Hin Phẩng nằm ở sườn núi cao của <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span>, nơi có đông đảo đồng bào dân tộc Mông sinh sống. Trước đây, vào mùa đông rét buốt kèm sương muối, bà con thường bị thiệt hại nặng do trâu bò thả rông trên núi.

Nhận thấy điều đó, anh Thào A Sùng (sinh năm 1993) đã mạnh dạn vay 100 triệu đồng vốn tín dụng chính sách ưu đãi từ Ngân hàng CSXH chi nhánh tỉnh Sơn La, cùng sự định hướng của Đoàn <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span> để xây chuồng lợp fibro-xi măng có rèm chắn gió và hầm biogas xử lý chất thải. Anh chuyển đổi 1.5 ha đất dốc sang trồng cỏ voi VA06 và cỏ Packchong chịu hạn.

Mỗi lứa anh nuôi từ 15 đến 22 con bò lai hướng thịt. Nhờ tiêm phòng đầy đủ và bổ sung thức ăn ủ men vi sinh, bò lớn nhanh, sau 6-8 tháng xuất chuồng trừ chi phí thu lãi từ 150 - 180 triệu đồng/năm. Mô hình của anh Sùng được Tỉnh đoàn Sơn La biểu dương và chọn làm điểm tham quan học tập.`
    },
    {
      id: "gm-03",
      title: "Già làng Vàng A Páo - Bản Huổi Lếch: Tiên phong vận động xóa bỏ hủ tục cưới xin, tang ma, bài trừ tệ nạn tảo hôn",
      ethnic: "Dân tộc Mông",
      village: "Bản Huổi Lếch",
      heroName: "Cụ Vàng A Páo (74 tuổi)",
      role: "Người có uy tín trong đồng bào DTTS Bản Huổi Lếch",
      badge: "Người có uy tín",
      coverColor: "from-blue-600 to-indigo-500",
      stats: {
        campaigns: "45 buổi họp dòng họ",
        weddings: "100% đám cưới văn minh",
        noEarlyMarriage: "3 năm liền không có tảo hôn"
      },
      quote: "Bản sắc văn hóa của người Mông mềnh là tiếng khèn, váy thêu hoa, tình nghĩa gia đình ấm áp; còn hủ tục thách cưới nặng, để người mất trong nhà nhiều ngày là phải dẹp bỏ để con cháu đỡ khổ.",
      excerpt: "Bằng uy tín và cái tâm sáng, cụ Vàng A Páo đã cùng Chi bộ, Ban Công tác Mặt trận Bản Huổi Lếch đến từng nếp nhà, kiên trì thuyết phục các dòng họ ký cam kết thực hiện nếp sống văn minh, không để xảy ra tảo hôn, giữ vững tình làng nghĩa xóm bình yên.",
      details: `Tại Bản Huổi Lếch, tiếng nói của cụ Vàng A Páo luôn được bà con và các trưởng dòng họ kính trọng. Nhận thấy hủ tục ma chay kéo dài 4-5 ngày giết mổ nhiều trâu bò làm các gia đình lâm vào cảnh nợ nần kiệt quệ sau tang lễ, cụ Páo đã chủ động đứng ra bàn bạc với các dòng họ Vàng, Thào, Sùng xây dựng lại Quy ước bản.

Cụ đề xuất quy định: Đám tang không để quá 48 tiếng, đưa thi hài vào quan tài hợp vệ sinh; đám cưới không thách cưới bạc trắng, không ép rượu say sưa gây rối trật tự. Đặc biệt, cụ kiên quyết cùng Công an xã và nhà trường ngăn chặn các trường hợp học sinh bỏ học lấy chồng sớm.

Nhờ sự kiên trì của cụ, 3 năm liên tiếp Bản Huổi Lếch đạt danh hiệu Bản Văn hóa, 100% các đám cưới thực hiện theo luật Hôn nhân & Gia đình, con em trong bản đều được đi học chữ, học nghề đầy đủ.`
    },
    {
      id: "gm-04",
      title: "Đội Dân phòng xung kích Bản Đứa Lốc: Lá chắn thép giữ vững an ninh trật tự, bảo vệ bình yên bản làng",
      ethnic: "Dân tộc Thái & Khơ Mú",
      village: "Bản Đứa Lốc",
      heroName: "Tổ tự quản Bản Đứa Lốc (Đ/c Cầm Văn Minh làm tổ trưởng)",
      role: "Lực lượng bảo vệ an ninh trật tự ở cơ sở Bản Đứa Lốc",
      badge: "An ninh trật tự",
      coverColor: "from-red-600 to-rose-500",
      stats: {
        patrols: "120 ca tuần tra/năm",
        casesSolved: "Phối hợp làm rõ 4 vụ việc",
        status: "Bản không có ma túy"
      },
      quote: "Mỗi ngọn cỏ, con đường mòn vào bản chúng tôi đều tuần tra thường xuyên. Giữ được sự bình yên cho từng giấc ngủ của bà con chính là niềm hạnh phúc lớn nhất của anh em dân phòng.",
      excerpt: "Mô hình 'Nhóm liên gia tự quản và Đội dân phòng xung kích Bản Đứa Lốc' hoạt động hiệu quả, thường xuyên tuần tra đêm, nắm bắt tâm tư nhân dân, kịp thời hòa giải mâu thuẫn cơ sở và cung cấp tin báo giá trị cho Công an <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span>.",
      details: `Bản Đứa Lốc từng tiềm ẩn nguy cơ về tội phạm trộm cắp tài sản và tệ nạn xã hội. Từ năm 2024, thực hiện Luật Lực lượng tham gia bảo vệ an ninh, trật tự ở cơ sở, Đội dân phòng Bản Đứa Lốc gồm 9 thành viên là cựu chiến binh, đoàn viên thanh niên nhiệt huyết đã được kiện toàn.

Đội duy trì lịch tuần tra ban đêm từ 21h đến 2h sáng hôm sau, kiểm tra việc chấp hành tạm trú tạm vắng, nhắc nhở các hàng quán không mở nhạc khuya. Đội cũng thiết lập 'Hòm thư tố giác tội phạm' đặt tại Nhà văn hóa bản và quản trị nhóm Zalo 'Bản Đứa Lốc Bình Yên'.

Nhờ sự chủ động, năm 2025 và 2026, Bản Đứa Lốc không ghi nhận vụ trộm cắp tài sản nào, không có tụ điểm ma túy, an ninh trật tự được bảo đảm vững chắc, tạo môi trường thuận lợi để bà con yên tâm lao động sản xuất.`
    },
    {
      id: "gm-05",
      title: "Nghệ nhân Cầm Thị Mai - Bản Mường Tợ: Thổi bùng ngọn lửa xòe Thái cổ và nghề dệt thổ cẩm truyền thống",
      ethnic: "Dân tộc Thái",
      village: "Bản Mường Tợ",
      heroName: "Bà Cầm Thị Mai (62 tuổi)",
      role: "Nghệ nhân gìn giữ di sản văn hóa dân tộc Bản Mường Tợ",
      badge: "Văn hóa truyền thống",
      coverColor: "from-purple-600 to-pink-500",
      stats: {
        students: "60+ thiếu nữ học xòe",
        products: "300+ khăn piêu/năm",
        club: "Chủ nhiệm CLB Văn nghệ bản"
      },
      quote: "Mất đi tiếng hát Then, mất đi điệu xòe và chiếc khăn piêu là mất đi cội nguồn dân tộc. Mình phải dạy lại cho con cháu để các cháu thêm yêu quê hương mềnh.",
      excerpt: "Không để văn hóa truyền thống bị mai một trước sự xâm lấn của các sản phẩm lai căng trên mạng, nghệ nhân Cầm Thị Mai đã bền bỉ mở lớp truyền dạy điệu múa xòe, khèn bè và nghệ thuật thêu khăn piêu truyền thống cho thế hệ trẻ <span class="whitespace-nowrap">Mường&nbsp;Lầm</span>.",
      details: `Nghệ nhân Cầm Thị Mai tại Bản Mường Tợ gắn bó với cây khèn bè, tiếng tính tẩu và những đường kim thêu hoa văn Thái từ thuở thiếu thời. Trước làn sóng thông tin đa chiều trên mạng xã hội, bà Mai trăn trở khi thấy nhiều bạn trẻ chỉ mải mê xem video ngắn vô bổ mà quên đi tiếng nói và các điệu múa của dân tộc mình.

Năm 2023, được sự hỗ trợ của Ban Tuyên giáo Đảng ủy và Hội Phụ nữ <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span>, bà Mai thành lập Câu lạc bộ 'Bảo tồn văn hóa Thái Bản Mường Tợ'. Cứ mỗi tối thứ Bảy, Nhà văn hóa bản lại rộn rã tiếng cười vui của các em nhỏ đến học các điệu xòe: Xòe nâng khăn mời rượu, xòe tiến lùi, xòe vòng đoàn kết.

Bà còn hướng dẫn các chị em dệt khăn piêu, đệm bông gạo bán cho du khách, tạo thêm nguồn thu nhập từ 3 - 5 triệu đồng/tháng cho phụ nữ trong lúc nông nhàn.`
    }
  ],

  // 3. THƯ VIỆN ĐA PHƯƠNG TIỆN
  multimedia: {
    podcasts: [
      {
        id: "pod-01",
        title: "Bản tin Phát thanh số 01: Nhận diện thủ đoạn lừa đảo chiếm đoạt tài sản trên không gian mạng",
        language: "Tiếng Phổ thông",
        duration: "04:15",
        date: "20/11/2026",
        speaker: "Ban Công tác 35 & Đài Truyền thanh <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span>",
        description: "Phổ biến các dấu hiệu nhận biết tin nhắn giả mạo cơ quan công an, lừa đảo tuyển dụng làm việc qua biên giới và cách bảo vệ tài khoản cá nhân tại 15 bản.",
        audioVoice: "vi-VN",
        transcript: `[Nhạc hiệu Đài truyền thanh <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span> vang lên]
Đây là chương trình phát thanh tuyên truyền của Ban Công tác 35 <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span>, tỉnh Sơn La.
Kính thưa toàn thể bà con nhân dân 15 bản làng trong xã!
Hiện nay, lợi dụng sự phát triển của điện thoại thông minh và mạng xã hội, các đối tượng xấu đang gia tăng hoạt động lừa đảo nhắm vào người dân các bản vùng cao. Thủ đoạn phổ biến là giả danh cán bộ ngân hàng, công an hoặc cán bộ chính sách gọi điện thoại, gửi tin nhắn thông báo trúng thưởng hoặc nhận tiền hỗ trợ để lừa bà con cung cấp mật khẩu ngân hàng và mã OTP.
Công an <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span> và Ban Công tác 35 xin lưu ý bà con ba nguyên tắc vàng:
Một là: Không bao giờ cung cấp mã OTP, số tài khoản, mật khẩu cho bất kỳ ai.
Hai là: Không bấm vào các đường link lạ gửi qua tin nhắn.
Ba là: Khi có nghi vấn, hãy đến ngay gặp Trưởng bản hoặc gọi số điện thoại Chỉ huy Công an xã: 0862.712.987 (Đ/c Trưởng Công an xã) để được hướng dẫn xử lý an toàn.
Chúc bà con 15 bản làng một ngày lao động sản xuất vui tươi và bình yên!`
      },
      {
        id: "pod-02",
        title: "Bản tin Phát thanh số 02: Tuyên truyền Luật Đất đai và giữ vững khối đại đoàn kết bản làng (Tiếng Thái)",
        language: "Tiếng Thái (Thài)",
        duration: "03:50",
        date: "17/11/2026",
        speaker: "Truyền thanh bản ngữ dân tộc Thái <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span>",
        description: "Bản tin truyền thanh bằng tiếng Thái giải thích việc đo đạc địa chính đất nương rẫy, cấp sổ đỏ và vận động bà con đề cao cảnh giác trước luận điệu xuyên tạc.",
        audioVoice: "vi-VN",
        transcript: `[Nhạc tính tẩu truyền thống vang lên]
Khôm pặc khơi nọng mương bản <span class="whitespace-nowrap">Mường&nbsp;Lầm</span>!
Nỉ lả chưong trình phắt thanh khóng Ban Công tác 35 <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span>, tỉnh Sơn La.
Kính thưa tả bản con mương, pì noọng dân tộc Thái thân mến!
Chánh quyền <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span> thong báo: Việc đo đạc ranh giới nương rẫy đồi rừng trên địa bàn là chủ trương đúng đắn của Nhà nước để cấp sổ đỏ chính chủ cho từng hộ gia đình bà con mềnh.
Bà con báu đảy tin theo lời kẻ xấu kích động xúi giục. Đất nương của gia đình mềnh khai phá từ xưa đến nay đều được bảo vệ theo pháp luật.
Bà con mềnh hãy đoàn kết, tích cực chăm bón vườn nhãn, nuôi con trâu con bò để bản làng ngày càng ấm no, giàu đẹp!
Cần hỏi điều chi, bà con đến gặp ngay Trưởng bản hoặc lên trụ sở UBND <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span>.`
      },
      {
        id: "pod-03",
        title: "Bản tin Phát thanh số 03: Vận động bà con bài trừ hủ tục, cảnh giác tà đạo, giữ gìn bình yên (Tiếng Mông)",
        language: "Tiếng Mông (Hmoob)",
        duration: "04:30",
        date: "10/11/2026",
        speaker: "Truyền thanh bản ngữ Hmoob <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span>",
        description: "Bản tin tiếng Mông tuyên truyền các chính sách hỗ trợ phát triển kinh tế vùng cao, cảnh giác với các tà đạo ngoại lai lôi kéo người dân.",
        audioVoice: "vi-VN",
        transcript: `[Tiếng khèn Mông du dương vang lên]
Nyob zoo cov kwv tij hmoob nyob hauv zos <span class="whitespace-nowrap">Mường&nbsp;Lầm</span>, tỉnh Sơn La!
Nov yog xov xwm tshaj tawm ntawm Ban Công tác 35 <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span>.
Thov ceeb toom rau txhua tus paub:
Peb tsoom fwv ib txwm hlub thiab pab cov pej xeem nyob saum roob. Tsoom fwv pab nyiaj qiv ua lag luam, pab noob nplej noob pob kws, pab kho tsev nyob.
Bà con tsis txhob mloog cov lus dag ntawm cov tà đạo 'Bà Cô Dợ' los yog 'Giê-sùa'. Lawv dag kom sawv daws tsis txhob ua noj ua haus, muab nyiaj rau lawv yog poob rau kev txom nyem.
Peb yuav tsum sib hlub, ceev cia kev thaj yeeb hauv zos, tso menyuam mus kawm ntawv, mloog lus tsoom fwv kom lub neej vam meej!
Ua tsaug ntau!`
      }
    ],

    infographics: [
      {
        id: "info-01",
        title: "Cẩm nang 5 KHÔNG - 3 NÊN khi sử dụng mạng xã hội cho đồng bào vùng cao",
        type: "Infographic đồ họa",
        tag: "Kỹ năng số",
        readTime: "2 phút",
        rules5Khong: [
          "KHÔNG chia sẻ bài viết kích động, chia rẽ dân tộc, chống đối chính sách.",
          "KHÔNG tin vào lời hứa 'việc nhẹ lương cao' hoặc việc làm phi pháp qua biên giới.",
          "KHÔNG cung cấp mật khẩu ngân hàng, mã OTP cho bất kỳ người lạ nào.",
          "KHÔNG nghe, không theo các tà đạo, hiện tượng tôn giáo trái phép.",
          "KHÔNG tự ý mua bán các loại dược liệu, thuốc thần y không rõ nguồn gốc qua mạng."
        ],
        rules3Nen: [
          "NÊN kiểm chứng thông tin tại các kênh chính thống của Đảng, Nhà nước và <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span>, tỉnh Sơn La.",
          "NÊN lan tỏa những hình ảnh đẹp, mô hình làm kinh tế giỏi, nét đẹp văn hóa bản làng.",
          "NÊN báo ngay cho Công an xã hoặc Trưởng bản khi phát hiện trang mạng nghi vấn lừa đảo."
        ]
      },
      {
        id: "info-02",
        title: "Quy trình 3 bước kiểm tra và xử lý khi phát hiện tin giả trên điện thoại",
        type: "Sơ đồ hành động",
        tag: "Fact-Check",
        readTime: "3 phút",
        steps: [
          { step: "Bước 1: Tạm dừng chia sẻ", desc: "Không bấm Like, Share hay bình luận chửi bới làm tăng tương tác của bài viết xấu." },
          { step: "Bước 2: So sánh nguồn tin", desc: "Vào Cổng thông tin Ban Công tác 35 <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span> để tra cứu sự thật." },
          { step: "Bước 3: Chụp màn hình & Gửi phản ánh", desc: "Lưu lại bằng chứng và gửi về Hộp thư phản ánh bí mật của Ban Công tác 35 xã." }
        ]
      },
      {
        id: "info-03",
        title: "Chính sách hỗ trợ đất ở, đất sản xuất và nước sinh hoạt vùng DTTS theo QĐ 1719/QĐ-TTg",
        type: "Tài liệu phổ biến",
        tag: "Chính sách dân tộc",
        readTime: "4 phút",
        highlights: [
          "Hỗ trợ đất ở: Mức hỗ trợ tối đa 40 triệu đồng/hộ chưa có đất ở hợp pháp.",
          "Hỗ trợ nhà ở: Mức hỗ trợ 40 triệu đồng ngân sách trung ương + 4 triệu đồng đối ứng địa phương.",
          "Hỗ trợ chuyển đổi nghề: Hỗ trợ tới 10 triệu đồng/hộ mua sắm nông cụ, máy nông nghiệp.",
          "Hỗ trợ nước sinh hoạt phân tán: Tối đa 3 triệu đồng/hộ mua téc nước hoặc đào giếng khoan."
        ]
      }
    ]
  },

  // 4. KẾT NỐI VỚI CƠ SỞ: ĐẦY ĐỦ 15 BẢN HÀNH CHÍNH <span class="whitespace-nowrap">XÃ&nbsp;MƯỜNG&nbsp;LẦM</span>
  villageZaloGroups: [
    {
      id: "zalo-01",
      village: "Bản Lốm Hỏm",
      groupName: "Bản Lốm Hỏm - Bình Yên & Phát Triển",
      households: 115,
      ethnic: "Dân tộc Thái (85%), Dân tộc Khơ Mú (15%)",
      inCharge: "Đ/c Lò Văn Pâng - Trưởng bản & Đ/c Lò Văn Thiết (Công an viên)",
      phone: "0982.115.001",
      zaloUrl: "https://zalo.me/g/muonglam-lomhom",
      qrLabel: "ZALO BẢN LỐM HỎM",
      badge: "Kinh tế nông lâm",
      color: "emerald"
    },
    {
      id: "zalo-02",
      village: "Bản Hịa",
      groupName: "Bản Hịa - An Ninh Tự Quản & No Ấm",
      households: 98,
      ethnic: "Dân tộc Thái (90%), Dân tộc Kinh (10%)",
      inCharge: "Đ/c Cầm Văn Sơn - Trưởng bản & Đ/c Vì Văn Hải",
      phone: "0978.224.002",
      zaloUrl: "https://zalo.me/g/muonglam-hia",
      qrLabel: "ZALO BẢN HỊA",
      badge: "Bản văn hóa",
      color: "blue"
    },
    {
      id: "zalo-03",
      village: "Bản Mường Nưa",
      groupName: "Bản Mường Nưa - Trung Tâm Đoàn Kết",
      households: 168,
      ethnic: "Dân tộc Thái (95%), Dân tộc Kinh (5%)",
      inCharge: "Đ/c Lò Văn Nam - Trưởng bản & Đ/c Lò Văn Hùng (Công an viên phụ trách)",
      phone: "0984.336.003",
      zaloUrl: "https://zalo.me/g/muonglam-muongnua",
      qrLabel: "ZALO BẢN MƯỜNG NƯA",
      badge: "Khu trung tâm xã",
      color: "red"
    },
    {
      id: "zalo-04",
      village: "Bản Mường Tợ",
      groupName: "Bản Mường Tợ - Nông Thôn Mới Kiểu Mẫu",
      households: 145,
      ethnic: "Dân tộc Thái (92%), Dân tộc Khơ Mú (8%)",
      inCharge: "Đ/c Quàng Văn Biên - Trưởng bản & Đ/c Lò Văn Đức",
      phone: "0971.448.004",
      zaloUrl: "https://zalo.me/g/muonglam-muongto",
      qrLabel: "ZALO BẢN MƯỜNG TỢ",
      badge: "Trồng nhãn VietGAP",
      color: "amber"
    },
    {
      id: "zalo-05",
      village: "Bản Lấu Ngày",
      groupName: "Bản Lấu Ngày - Giữ Vững Bình Yên",
      households: 102,
      ethnic: "Dân tộc Thái (70%), Dân tộc Khơ Mú (30%)",
      inCharge: "Đ/c Vì Văn Thao - Trưởng bản & Đ/c Lò Văn Toàn",
      phone: "0986.559.005",
      zaloUrl: "https://zalo.me/g/muonglam-laungay",
      qrLabel: "ZALO BẢN LẤU NGÀY",
      badge: "Tự quản ANTT",
      color: "teal"
    },
    {
      id: "zalo-06",
      village: "Bản Phèn Sàng",
      groupName: "Bản Phèn Sàng - Đoàn Kết Toàn Dân",
      households: 110,
      ethnic: "Dân tộc Khơ Mú (65%), Dân tộc Thái (35%)",
      inCharge: "Đ/c Cầm Văn Hùng - Trưởng bản",
      phone: "0968.661.006",
      zaloUrl: "https://zalo.me/g/muonglam-phensang",
      qrLabel: "ZALO BẢN PHÈN SÀNG",
      badge: "Văn hóa Khơ Mú",
      color: "purple"
    },
    {
      id: "zalo-07",
      village: "Bản Củ Luông",
      groupName: "Bản Củ Luông - Vững Bước Đi Lên",
      households: 88,
      ethnic: "Dân tộc Thái (80%), Dân tộc Mông (20%)",
      inCharge: "Đ/c Lò Văn Chiêu - Trưởng bản",
      phone: "0973.772.007",
      zaloUrl: "https://zalo.me/g/muonglam-culuong",
      qrLabel: "ZALO BẢN CỦ LUÔNG",
      badge: "Đoàn kết các dân tộc",
      color: "rose"
    },
    {
      id: "zalo-08",
      village: "Bản Đứa Lốc",
      groupName: "Bản Đứa Lốc - An Ninh Bản Làng",
      households: 136,
      ethnic: "Dân tộc Thái (88%), Dân tộc Khơ Mú (12%)",
      inCharge: "Đ/c Cầm Văn Minh - Trưởng bản & Đội trưởng Dân phòng",
      phone: "0985.883.008",
      zaloUrl: "https://zalo.me/g/muonglam-dualoc",
      qrLabel: "ZALO BẢN ĐỨA LỐC",
      badge: "Điểm sáng dân phòng",
      color: "emerald"
    },
    {
      id: "zalo-09",
      village: "Bản Tặng Sỏn",
      groupName: "Bản Tặng Sỏn - Xây Dựng Đời Sống Mới",
      households: 94,
      ethnic: "Dân tộc Mông (60%), Dân tộc Thái (40%)",
      inCharge: "Đ/c Thào A Lềnh - Trưởng bản",
      phone: "0962.994.009",
      zaloUrl: "https://zalo.me/g/muonglam-tangson",
      qrLabel: "ZALO BẢN TẶNG SỎN",
      badge: "Đồng bào Mông ấm no",
      color: "amber"
    },
    {
      id: "zalo-10",
      village: "Bản Huổi Lếch",
      groupName: "Bản Huổi Lếch - Bình Yên Nơi Vùng Cao",
      households: 105,
      ethnic: "Dân tộc Mông (95%), Dân tộc Thái (5%)",
      inCharge: "Đ/c Vàng A Chá - Trưởng bản & Cụ Vàng A Páo",
      phone: "0989.105.010",
      zaloUrl: "https://zalo.me/g/muonglam-huoilech",
      qrLabel: "ZALO BẢN HUỔI LẾCH",
      badge: "Xóa bỏ hủ tục",
      color: "blue"
    },
    {
      id: "zalo-11",
      village: "Bản Núa Cốc",
      groupName: "Bản Núa Cốc - Chăm Lo Sản Xuất",
      households: 82,
      ethnic: "Dân tộc Khơ Mú (75%), Dân tộc Thái (25%)",
      inCharge: "Đ/c Quàng Văn Thân - Trưởng bản",
      phone: "0976.216.011",
      zaloUrl: "https://zalo.me/g/muonglam-nuacoc",
      qrLabel: "ZALO BẢN NÚA CỐC",
      badge: "Chăn nuôi đàn dê",
      color: "teal"
    },
    {
      id: "zalo-12",
      village: "Bản Phá Thóng",
      groupName: "Bản Phá Thóng - Kiên Cường Vươn Lên",
      households: 76,
      ethnic: "Dân tộc Mông (100%)",
      inCharge: "Đ/c Sùng A Vừ - Trưởng bản",
      phone: "0981.327.012",
      zaloUrl: "https://zalo.me/g/muonglam-phathong",
      qrLabel: "ZALO BẢN PHÁ THÓNG",
      badge: "100% người Mông",
      color: "purple"
    },
    {
      id: "zalo-13",
      village: "Bản Hin Phẩng",
      groupName: "Bản Hin Phẩng - Thanh Niên Lập Nghiệp",
      households: 122,
      ethnic: "Dân tộc Mông (90%), Dân tộc Thái (10%)",
      inCharge: "Đ/c Thào A Tủa - Trưởng bản & Anh Thào A Sùng",
      phone: "0965.438.013",
      zaloUrl: "https://zalo.me/g/muonglam-hinphang",
      qrLabel: "ZALO BẢN HIN PHẨNG",
      badge: "Mô hình nuôi bò 3B",
      color: "emerald"
    },
    {
      id: "zalo-14",
      village: "Bản Tỉa Pặt",
      groupName: "Bản Tỉa Pặt - Vành Đai Bình Yên",
      households: 89,
      ethnic: "Dân tộc Thái (85%), Dân tộc Mông (15%)",
      inCharge: "Đ/c Lò Văn Khuyên - Trưởng bản",
      phone: "0974.549.014",
      zaloUrl: "https://zalo.me/g/muonglam-tiapat",
      qrLabel: "ZALO BẢN TỈA PẶT",
      badge: "Phòng chống ma túy",
      color: "rose"
    },
    {
      id: "zalo-15",
      village: "Bản Nà Tấu",
      groupName: "Bản Nà Tấu - Nông Thôn Trù Phú",
      households: 130,
      ethnic: "Dân tộc Thái (90%), Dân tộc Kinh (10%)",
      inCharge: "Đ/c Vì Văn Luông - Trưởng bản",
      phone: "0983.650.015",
      zaloUrl: "https://zalo.me/g/muonglam-natau",
      qrLabel: "ZALO BẢN NÀ TẤU",
      badge: "Lúa nước 2 vụ & Nhãn",
      color: "amber"
    }
  ],

  // 5. CÂU HỎI TRẮC NGHIỆM ĐỐ VUI
  quizQuestions: [
    {
      id: "q-01",
      question: "Nếu có người tự xưng là cán bộ xã gọi điện bảo bà con bấm vào link lạ để nhận 5 triệu đồng tiền hỗ trợ hộ nghèo tại bản, bà con nên làm gì?",
      options: [
        { text: "Bấm vào link ngay để điền số tài khoản nhận tiền kẻo hết suất", correct: false, explain: "Sai! Bấm vào link lạ sẽ bị chiếm đoạt tài khoản ngân hàng hoặc cài mã độc vào điện thoại." },
        { text: "Tuyệt đối không bấm link, báo ngay cho Trưởng bản hoặc Công an <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span> để kiểm tra", correct: true, explain: "Chính xác! Nhà nước và <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span> chỉ chi trả tiền hỗ trợ công khai tại 15 bản, không bao giờ gửi link lạ qua điện thoại." },
        { text: "Chuyển tiếp tin nhắn cho nhiều người khác trong bản cùng bấm", correct: false, explain: "Sai! Như vậy sẽ vô tình tiếp tay cho kẻ xấu lừa đảo thêm nhiều bà con trong bản." }
      ]
    },
    {
      id: "q-02",
      question: "Việc chính quyền <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span> tổ chức đo đạc, chỉnh lý bản đồ đất lâm nghiệp và đồi nương nhằm mục đích gì?",
      options: [
        { text: "Để thu hồi đất của bà con giao cho doanh nghiệp tư nhân", correct: false, explain: "Sai! Đây là luận điệu xuyên tạc của kẻ xấu nhằm kích động chia rẽ người dân với chính quyền." },
        { text: "Để cấp Giấy chứng nhận quyền sử dụng đất (sổ đỏ) hợp pháp, lâu dài cho từng hộ bà con", correct: true, explain: "Rất chính xác! Đo đạc là để xác lập ranh giới rõ ràng, cấp sổ đỏ bảo vệ tài sản của bà con và chi trả tiền dịch vụ môi trường rừng." },
        { text: "Để xử phạt tiền các hộ dân đang canh tác trên nương rẫy", correct: false, explain: "Sai! Nhà nước tạo điều kiện tối đa hỗ trợ bà con DTTS yên tâm canh tác lâu dài." }
      ]
    },
    {
      id: "q-03",
      question: "Khi thấy bài viết trên Facebook rêu rao nội dung mê tín dị đoan, xúi giục bỏ bàn thờ tổ tiên và không cho con đi học, thái độ đúng đắn là gì?",
      options: [
        { text: "Tò mò bấm theo dõi và rủ người thân tham gia cho vui", correct: false, explain: "Rất nguy hiểm! Đây là tà đạo biến tướng nhằm lừa gạt tiền bạc và phá hoại gia đình." },
        { text: "Không tin, không chia sẻ, chụp màn hình gửi phản ánh về Ban Công tác 35 <span class="whitespace-nowrap">xã&nbsp;Mường&nbsp;Lầm</span>", correct: true, explain: "Hoàn toàn đúng! Giữ vững lập trường, bảo vệ bản sắc văn hóa tốt đẹp và báo cơ quan chức năng để xử lý kịp thời." },
        { text: "Chia sẻ bài viết lên các hội nhóm mạng xã hội để mọi người vào chửi bới", correct: false, explain: "Sai! Chia sẻ dù với mục đích chửi bới vẫn vô tình giúp thuật toán của mạng xã hội phát tán tin độc hại rộng hơn." }
      ]
    }
  ]
};

if (typeof window !== 'undefined') {
  window.APP_DATA = APP_DATA;
}
