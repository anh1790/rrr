/* ==========================================================================
   Noel AI Ethics Slides — All 16 Slides Content & Interactive Markup
   Slides 1–15 preserve 100% of the exact original Vietnamese content from
   nhom6_chude2 ("RỦI RO VÀ ĐẠO ĐỨC KHI ỨNG DỤNG AI TRONG KHAI PHÁ DỮ LIỆU
   KHÁCH HÀNG"). Slide 16 is a festive "Cảm ơn" closing slide inspired by p.12
   of the user's attached Christmas PDF.
   ========================================================================== */
(function (global) {
  'use strict';

  const S = () => global.NoelStickers;
  const D = () => global.NoelDioramas;

  function starRow(count = 7) {
    let html = '<div class="star-row" aria-hidden="true">';
    for (let i = 0; i < count; i++) {
      html += `<span style="--si:${i}">${S().star8}</span>`;
    }
    html += '</div>';
    return html;
  }

  function sneakerSvg(primary, sole = '#FFFDF4', accent = '#D6A134') {
    return `<svg viewBox="0 0 64 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M8 22 L12 9 C15 13, 21 15, 27 11 L36 16 C43 19, 53 19, 57 24 L57 27 L8 27 Z" fill="${primary}"/>
      <path d="M27 14 L32 17 M31 12 L36 15" stroke="${sole}" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M18 22 Q30 20 42 23" stroke="${accent}" stroke-width="2" stroke-linecap="round"/>
      <rect x="6" y="26" width="52" height="5.5" rx="2.7" fill="${sole}" stroke="#593518" stroke-width="1"/>
    </svg>`;
  }

  function headphoneSvg() {
    return `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M18 46 C18 22, 62 22, 62 46" stroke="#471E07" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M22 44 C22 26, 58 26, 58 44" stroke="#D6A134" stroke-width="2" stroke-linecap="round"/>
      <rect x="12" y="42" width="14" height="24" rx="7" fill="#C92228" stroke="#471E07" stroke-width="2"/>
      <rect x="54" y="42" width="14" height="24" rx="7" fill="#C92228" stroke="#471E07" stroke-width="2"/>
      <rect x="23" y="45" width="5" height="18" rx="2.5" fill="#FFFDF4"/>
      <rect x="52" y="45" width="5" height="18" rx="2.5" fill="#FFFDF4"/>
    </svg>`;
  }

  function miniIcon(type) {
    const icons = {
      cart: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 12.2a1.5 1.5 0 0 0 1.5 1.2h9.2a1.5 1.5 0 0 0 1.4-1.1L21 7H6"/></svg>`,
      chart: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="13" width="3.5" height="7" rx="1"/><rect x="10.2" y="8" width="3.5" height="12" rx="1"/><rect x="16.5" y="4" width="3.5" height="16" rx="1"/></svg>`,
      user: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>`,
      lock: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/><circle cx="12" cy="16" r="1.3" fill="currentColor"/></svg>`,
      search: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.8-3.8"/></svg>`,
      alert: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3L2.5 19.5h19L12 3z"/><line x1="12" y1="9.5" x2="12" y2="14"/><circle cx="12" cy="17" r="0.8" fill="currentColor"/></svg>`,
      check: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M20 20l-4.5-4.5"/><path d="M8 10.5l1.8 1.8L13.5 8.5"/></svg>`,
      headset: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13a8 8 0 0 1 16 0"/><rect x="2.5" y="13" width="3.5" height="6" rx="1.5"/><rect x="18" y="13" width="3.5" height="6" rx="1.5"/><path d="M20 19a3 3 0 0 1-3 3h-3"/></svg>`,
      db: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#1C6B40" stroke-width="1.9"><ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6"/><path d="M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/></svg>`,
      brain: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#A8151A" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="9" r="3.5"/><circle cx="15" cy="9" r="3.5"/><circle cx="8.5" cy="14.5" r="3"/><circle cx="15.5" cy="14.5" r="3"/><path d="M12 6v13"/></svg>`,
      laptop: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#1C6B40" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M1 20h22"/><path d="M7 12l3-3 2.5 2 4-4"/></svg>`,
      shield: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#A8151A" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>`,
      shirt: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#471E07" stroke-width="2" stroke-linejoin="round"><path d="M8 4l4 2 4-2 5 4-3 3-2-1v10H8V10l-2 1-3-3 5-4z"/></svg>`,
      shoe: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#471E07" stroke-width="2" stroke-linejoin="round"><path d="M3 16l2-7c2 2 4 3 6 1l4 3c3 1 5 1 6 3v2H3v-2z"/></svg>`,
      phones: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#471E07" stroke-width="2" stroke-linecap="round"><path d="M4 14a8 8 0 0 1 16 0"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/></svg>`
    };
    return icons[type] || '';
  }

  function buildSlides() {
    return [
      /* ==================== SLIDE 1 ==================== */
      {
        id: 1,
        theme: 'crimson',
        chapter: 'Mở màn',
        mascot: 'Cây thông & Ông già Noel',
        shortTitle: 'Trang bìa · Nhóm 6',
        stationIcon: 'pineTree',
        fx: 'curtain',
        enterAnim: 'slide-enter-dolly',
        render: () => `
          <div class="argyle-band argyle-green"></div>
          <div class="float-sticker" style="left:16px;bottom:14px;width:74px;--rot:-6deg;--bob-dur:5s">${S().gifts}</div>
          <div class="float-sticker" style="right:18px;top:14px;width:62px;--rot:8deg;--bob-dur:4.4s">${S().poinsettia}</div>
          <div class="slide-inner">
            <div class="s1-layout">
              <div class="s1-card stagger" style="--i:0">
                <span class="s1-kicker">★ BÀI THUYẾT TRÌNH · GIÁNG SINH 2026</span>
                <h1 class="s1-title">
                  RỦI RO VÀ ĐẠO ĐỨC KHI ỨNG DỤNG AI TRONG
                  <span>KHAI PHÁ DỮ LIỆU KHÁCH HÀNG</span>
                </h1>
                <div class="s1-meta-grid">
                  <div><strong>Học phần:</strong> Khai phá dữ liệu (AIS1503)</div>
                  <div><strong>Chủ đề 2:</strong> Bán lẻ – thương mại điện tử</div>
                  <div><strong>Góc C:</strong> Rủi ro và đạo đức</div>
                  <div><strong>Nhóm:</strong> Nhóm 6</div>
                </div>
                <div class="s1-members">
                  <span class="s1-members-lbl">Thành viên:</span>
                  <span class="member-chip">Đặng Thị Ngọc Ánh</span>
                  <span class="member-chip">Nguyễn Thị Nhi</span>
                  <span class="member-chip">Đỗ Lê Hân</span>
                  <span class="member-chip">Nguyễn Thanh Hiền</span>
                </div>
                <div class="s1-actions">
                  <button class="btn-festive" data-goto="1">Bắt đầu hành trình Noel →</button>
                  <button class="btn-festive btn-festive-green" data-action="start-music">♪ Bật nhạc Giáng sinh</button>
                </div>
              </div>

              <div class="s1-right stagger" style="--i:1">
                ${starRow(6)}
                ${D().heroTree()}
                ${starRow(6)}
              </div>
            </div>
          </div>
        `
      },

      /* ==================== SLIDE 2 ==================== */
      {
        id: 2,
        theme: 'pine',
        chapter: 'Chương 1 · Nền tảng',
        mascot: 'Yêu tinh nhỏ',
        shortTitle: 'Ba kỹ thuật, ba vai trò',
        stationIcon: 'elf',
        fx: 'sleigh',
        enterAnim: 'slide-enter-next',
        render: () => `
          <div class="argyle-band argyle-red"></div>
          <div class="float-sticker" style="left:12px;bottom:10px;width:62px;--rot:-8deg;--bob-dur:4.8s">${S().cookiePair}</div>
          <div class="slide-inner">
            <div class="s2-top stagger" style="--i:0">
              <div class="slide-title-wrap">
                <span class="slide-kicker">✦ CHƯƠNG 1 · YÊU TINH NHỎ XƯỞNG QUÀ</span>
                <h2 class="slide-title">Ba kỹ thuật, <span class="hl-gold">ba vai trò khác nhau</span></h2>
              </div>
              ${D().elves()}
            </div>

            <div class="s2-cards">
              <article class="card-cream interactive-card tech-card stagger" style="--i:1">
                <div>
                  <h3>Phân loại (Classification)</h3>
                  <p class="tech-desc">Dự đoán nhãn hoặc khả năng mua hàng.</p>
                </div>
                <div class="tech-diagram">
                  <div class="cls-flow">
                    <div class="cls-inputs">
                      <span class="cls-pill">Dữ liệu khách hàng</span>
                      <span class="cls-pill">Hành vi mua sắm</span>
                      <span class="cls-pill">Thông tin sản phẩm</span>
                    </div>
                    <span style="color:#b8821d;font-weight:900;font-size:18px">→</span>
                    <div class="cls-out">Dự đoán<br/>mua hàng</div>
                  </div>
                </div>
                <p class="tech-example"><strong>Ví dụ:</strong> dự đoán khách hàng có khả năng mua hàng.</p>
              </article>

              <article class="card-cream interactive-card tech-card stagger" style="--i:2">
                <div>
                  <h3>Gom cụm (Clustering)</h3>
                  <p class="tech-desc">Nhóm khách hàng có hành vi tương đồng.</p>
                </div>
                <div class="tech-diagram">
                  <svg viewBox="0 0 210 120" width="100%" height="108" aria-label="Biểu đồ 3 cụm khách hàng">
                    <g transform="translate(58,42)">
                      <circle r="30" fill="rgba(201,34,40,0.08)" stroke="#C92228" stroke-width="2" stroke-dasharray="4 4"/>
                      <circle cx="0" cy="0" r="4" fill="#C92228"/>
                      <circle cx="0" cy="-14" r="3.4" fill="#C92228"/><circle cx="12" cy="-7" r="3.4" fill="#C92228"/>
                      <circle cx="12" cy="7" r="3.4" fill="#C92228"/><circle cx="0" cy="14" r="3.4" fill="#C92228"/>
                      <circle cx="-12" cy="7" r="3.4" fill="#C92228"/><circle cx="-12" cy="-7" r="3.4" fill="#C92228"/>
                    </g>
                    <g transform="translate(76,86)">
                      <circle r="27" fill="rgba(28,107,64,0.1)" stroke="#1C6B40" stroke-width="2" stroke-dasharray="4 4"/>
                      <circle cx="0" cy="0" r="3.8" fill="#1C6B40"/>
                      <circle cx="0" cy="-12" r="3" fill="#1C6B40"/><circle cx="11" cy="-5" r="3" fill="#1C6B40"/>
                      <circle cx="10" cy="7" r="3" fill="#1C6B40"/><circle cx="-1" cy="12" r="3" fill="#1C6B40"/>
                      <circle cx="-11" cy="6" r="3" fill="#1C6B40"/><circle cx="-10" cy="-6" r="3" fill="#1C6B40"/>
                    </g>
                    <g transform="translate(152,62)">
                      <circle r="31" fill="rgba(214,161,52,0.14)" stroke="#B8821D" stroke-width="2" stroke-dasharray="4 4"/>
                      <circle cx="0" cy="0" r="4.2" fill="#9C6C16"/>
                      <circle cx="0" cy="-14" r="3.4" fill="#B8821D"/><circle cx="13" cy="-7" r="3.4" fill="#B8821D"/>
                      <circle cx="13" cy="7" r="3.4" fill="#B8821D"/><circle cx="0" cy="14" r="3.4" fill="#B8821D"/>
                      <circle cx="-13" cy="7" r="3.4" fill="#B8821D"/><circle cx="-13" cy="-7" r="3.4" fill="#B8821D"/>
                    </g>
                  </svg>
                </div>
                <p class="tech-example"><strong>Ví dụ:</strong> nhóm khách hàng theo hành vi mua sắm.</p>
              </article>

              <article class="card-cream interactive-card tech-card stagger" style="--i:3">
                <div>
                  <h3>Luật kết hợp (Association Rules)</h3>
                  <p class="tech-desc">Tìm sản phẩm thường được mua cùng nhau.</p>
                </div>
                <div class="tech-diagram">
                  <div style="display:flex;align-items:center;gap:12px">
                    <div style="width:54px;height:54px;border-radius:14px;background:#fff;border:2px solid #1C6B40;display:flex;align-items:center;justify-content:center;color:#C92228;box-shadow:0 4px 10px rgba(0,0,0,0.08)">
                      ${miniIcon('cart')}
                    </div>
                    <div style="display:flex;flex-direction:column;gap:5px;color:#b8821d;font-weight:900">
                      <span>↗</span><span>→</span><span>↘</span>
                    </div>
                    <div style="display:flex;flex-direction:column;gap:5px">
                      <span class="cls-pill" style="display:flex;align-items:center;gap:6px;padding:4px 9px">${miniIcon('shoe')} Giày</span>
                      <span class="cls-pill" style="display:flex;align-items:center;gap:6px;padding:4px 9px">${miniIcon('shirt')} Áo</span>
                      <span class="cls-pill" style="display:flex;align-items:center;gap:6px;padding:4px 9px">${miniIcon('phones')} Tai nghe</span>
                    </div>
                  </div>
                </div>
                <p class="tech-example"><strong>Ví dụ:</strong> tìm các sản phẩm thường được mua cùng nhau.</p>
              </article>
            </div>

            <div class="card-callout stagger" style="--i:4">
              <strong>Chọn kỹ thuật</strong> theo câu hỏi phân tích; không mặc định mọi hệ thống dùng cùng một thuật toán. Phát hiện bất thường (Anomaly Detection) xuất hiện ở phần trách nhiệm.
            </div>
          </div>
        `
      },

      /* ==================== SLIDE 3 ==================== */
      {
        id: 3,
        theme: 'crimson',
        chapter: 'Chương 2 · Bức tranh rủi ro',
        mascot: 'Quả cầu tuyết & Vòng nguyệt quế',
        shortTitle: 'Bản đồ 4 nhóm rủi ro chính',
        stationIcon: 'wreath',
        fx: 'iris',
        enterAnim: 'slide-enter-dolly',
        render: () => `
          <div class="argyle-band argyle-green"></div>
          <div class="slide-inner">
            <div class="slide-header is-centered stagger" style="--i:0">
              <div class="header-bow">${S().redBow}</div>
              <div class="slide-title-wrap" style="align-items:center">
                <span class="slide-kicker">✦ CHƯƠNG 2 · QUẢ CẦU TUYẾT GIÁNG SINH (NHẤN VÀO TỪNG THẺ ĐỂ ĐI TỚI CHI TIẾT)</span>
                <h2 class="slide-title">Bản đồ <span class="hl-gold">4 nhóm rủi ro chính</span></h2>
              </div>
              <div class="header-bow flip">${S().redBow}</div>
            </div>

            <div class="s3-map">
              <button class="card-cream interactive-card risk-card stagger" style="--i:1" data-goto="3">
                <div class="risk-card-top">
                  <div>
                    <h3>Quyền riêng tư:</h3>
                    <p>dữ liệu mua sắm có thể tiết lộ thông tin cá nhân.</p>
                  </div>
                  <span class="risk-ico">${S().gingerbreadHouse}</span>
                </div>
                <div class="risk-pill">
                  <span>mất quyền kiểm soát dữ liệu (Target, 2012)</span>
                  <span class="risk-jump-hint">Slide 4 →</span>
                </div>
              </button>

              <div class="s3-center stagger" style="--i:2">
                ${D().snowglobe()}
                <div class="s3-hub-title">AI trong khai phá dữ liệu<br/>khách hàng</div>
              </div>

              <button class="card-cream interactive-card risk-card stagger" style="--i:3" data-goto="4">
                <div class="risk-card-top">
                  <div>
                    <h3>Thiên lệch:</h3>
                    <p>dữ liệu hoặc thiết kế có thể tạo bất lợi có hệ thống.</p>
                  </div>
                  <span class="risk-ico">${S().reindeer}</span>
                </div>
                <div class="risk-pill">
                  <span>trải nghiệm không công bằng (Orbitz, Amazon)</span>
                  <span class="risk-jump-hint">Slide 5 →</span>
                </div>
              </button>

              <button class="card-cream interactive-card risk-card stagger" style="--i:4" data-goto="5">
                <div class="risk-card-top">
                  <div>
                    <h3>Hộp đen:</h3>
                    <p>khó hiểu vì sao hệ thống đưa ra một kết quả.</p>
                  </div>
                  <span class="risk-ico">${S().gifts}</span>
                </div>
                <div class="risk-pill">
                  <span>khó kiểm tra quyết định (Apple Card)</span>
                  <span class="risk-jump-hint">Slide 6 →</span>
                </div>
              </button>

              <button class="card-cream interactive-card risk-card stagger" style="--i:5" data-goto="6">
                <div class="risk-card-top">
                  <div>
                    <h3>Trách nhiệm:</h3>
                    <p>cần xác định ai kiểm tra và xử lý khi quyết định sai.</p>
                  </div>
                  <span class="risk-ico">${S().coolSnowman}</span>
                </div>
                <div class="risk-pill">
                  <span>khách hàng chịu ảnh hưởng (Air Canada)</span>
                  <span class="risk-jump-hint">Slide 7 →</span>
                </div>
              </button>
            </div>
          </div>
        `
      },

      /* ==================== SLIDE 4 ==================== */
      {
        id: 4,
        theme: 'crimson',
        chapter: 'Rủi ro 1 · Quyền riêng tư',
        mascot: 'Nhà bánh gừng',
        shortTitle: 'Quyền riêng tư & dữ liệu cá nhân',
        stationIcon: 'gingerbreadHouse',
        fx: 'snow',
        enterAnim: 'slide-enter-book',
        render: () => `
          <div class="argyle-band argyle-green"></div>
          <div class="float-sticker" style="right:14px;bottom:10px;width:54px;--rot:10deg;--bob-dur:4.4s">${S().gingerbreadMan}</div>
          <div class="slide-inner">
            <div class="slide-header stagger" style="--i:0">
              <div class="slide-title-wrap">
                <span class="slide-kicker">✦ RỦI RO 1 · NHÀ BÁNH GỪNG &amp; Ổ KHÓA BÍ MẬT</span>
                <h2 class="slide-title">Quyền riêng tư <span class="hl-gold">và dữ liệu cá nhân</span></h2>
              </div>
              <div class="header-bow">${S().hollyCorner}</div>
            </div>

            <div class="s4-grid">
              <div class="s4-left">
                <div class="card-cream interactive-card s4-bullet stagger" style="--i:1">
                  <span class="s4-num">1</span>
                  <p>Lịch sử mua hàng và tìm kiếm có thể được phân tích để suy luận sở thích.</p>
                </div>
                <div class="card-cream interactive-card s4-bullet stagger" style="--i:2">
                  <span class="s4-num">2</span>
                  <p>Clustering là phân nhóm; Classification là dự đoán nhãn hoặc khả năng.</p>
                </div>
                <div class="card-cream interactive-card s4-bullet stagger" style="--i:3">
                  <span class="s4-num">3</span>
                  <p>Suy luận thông tin cá nhân ngoài mong đợi có thể làm giảm quyền kiểm soát của khách hàng.</p>
                </div>
              </div>

              <div class="s4-right">
                <div class="stagger" style="--i:2;display:flex;flex:1;min-height:0">${D().gingerbread()}</div>
                <div class="flow-4 stagger" style="--i:3">
                  <div class="flow-node">
                    <span style="color:#1C6B40">${miniIcon('cart')}</span>
                    <span>Dữ liệu mua sắm</span>
                  </div>
                  <span class="flow-arrow">→</span>
                  <div class="flow-node">
                    <span style="color:#1C6B40">${miniIcon('chart')}</span>
                    <span>Phân tích hành vi</span>
                  </div>
                  <span class="flow-arrow">→</span>
                  <div class="flow-node">
                    <span style="color:#9C6C16">${miniIcon('user')}</span>
                    <span>Suy luận đặc điểm</span>
                  </div>
                  <span class="flow-arrow">→</span>
                  <div class="flow-node is-danger">
                    <span>${miniIcon('lock')}</span>
                    <span>Rủi ro quyền riêng tư</span>
                  </div>
                </div>
                <div class="card-cream card-accent-red s4-case stagger" style="--i:4">
                  <strong style="color:var(--crimson)">Ví dụ thật:</strong> Target (Mỹ, 2012) chấm “điểm mang thai” từ lịch sử mua ~25 nhóm sản phẩm; khách chưa từng khai báo.
                  <br/><span style="font-size:0.9em;color:var(--ink-muted)">Nguồn: Duhigg (2012), NYT Magazine.</span>
                </div>
              </div>
            </div>
          </div>
        `
      },

      /* ==================== SLIDE 5 ==================== */
      {
        id: 5,
        theme: 'pine',
        chapter: 'Rủi ro 2 · Thiên lệch',
        mascot: 'Chú Tuần lộc',
        shortTitle: 'Thiên lệch thuật toán',
        stationIcon: 'reindeer',
        fx: 'flare',
        enterAnim: 'slide-enter-next',
        render: () => `
          <div class="argyle-band argyle-red"></div>
          <div class="slide-inner">
            <div class="slide-header stagger" style="--i:0">
              <div class="slide-title-wrap">
                <span class="slide-kicker">✦ RỦI RO 2 · CHÚ TUẦN LỘC &amp; CÁN CÂN GỖ</span>
                <h2 class="slide-title"><span class="hl-gold">Thiên lệch</span> thuật toán</h2>
              </div>
              <div class="header-bow">${S().redBow}</div>
            </div>

            <div class="s5-top">
              <div class="card-cream s5-search-panel stagger" style="--i:1">
                <div class="s5-compare">
                  <div class="search-col">
                    <div class="search-bar-mock">${miniIcon('search')} Giày thể thao</div>
                    <div class="shoe-grid">
                      <div class="shoe-tile">${sneakerSvg('#E5E8EC', '#FFFFFF', '#263852')}</div>
                      <div class="shoe-tile">${sneakerSvg('#1F304D', '#FFFFFF', '#94A8C4')}</div>
                      <div class="shoe-tile">${sneakerSvg('#5C6F84', '#F4F4F0', '#1F304D')}</div>
                      <div class="shoe-tile">${sneakerSvg('#ECEFF2', '#FFFFFF', '#182436')}</div>
                      <div class="shoe-tile">${sneakerSvg('#252B36', '#ECEFF2', '#7E8D9F')}</div>
                      <div class="shoe-tile">${sneakerSvg('#7A8899', '#FFFFFF', '#3B4859')}</div>
                    </div>
                    <div class="search-group-lbl">Nhóm A</div>
                  </div>
                  <div class="search-col">
                    <div class="search-bar-mock">${miniIcon('search')} Giày thể thao</div>
                    <div class="shoe-grid">
                      <div class="shoe-tile">${sneakerSvg('#EE9FB0', '#FFFFFF', '#C95A75')}</div>
                      <div class="shoe-tile">${sneakerSvg('#F4DDE2', '#FFFFFF', '#D98599')}</div>
                      <div class="shoe-tile">${sneakerSvg('#472D44', '#F8E3E8', '#E58FA3')}</div>
                      <div class="shoe-tile">${sneakerSvg('#E88EA4', '#FFFFFF', '#FFFDF4')}</div>
                      <div class="shoe-tile">${sneakerSvg('#765270', '#F4EAE0', '#DF9BB0')}</div>
                      <div class="shoe-tile">${sneakerSvg('#EFE2CF', '#FFFFFF', '#C99A6B')}</div>
                    </div>
                    <div class="search-group-lbl b">Nhóm B</div>
                  </div>
                </div>
                <p class="disclaimer-txt">Tình huống minh họa — không phải số liệu thực tế</p>
              </div>

              <div class="s5-right stagger" style="--i:2">
                ${D().reindeer()}
                <div class="mini-pipe">
                  <div class="mini-pipe-box">Dữ liệu huấn luyện thiếu đại diện</div>
                  <span class="flow-arrow">→</span>
                  <div class="mini-pipe-box">Kết quả có thể lệch</div>
                  <span class="flow-arrow">→</span>
                  <div class="mini-pipe-box" style="background:#f9e6e4;border-color:#c92228;color:#7d080c">Cần kiểm tra</div>
                </div>
              </div>
            </div>

            <div class="s5-bottom">
              <div class="card-cream interactive-card stagger" style="--i:3">
                <h4>Thiên lệch xảy ra</h4>
                <p>Thiên lệch xảy ra khi dữ liệu, thiết kế hoặc vận hành tạo kết quả bất lợi có hệ thống.</p>
              </div>
              <div class="card-cream interactive-card stagger" style="--i:4">
                <h4>Từ gom cụm đến proxy</h4>
                <p>Gom cụm theo mã bưu chính, thiết bị có thể trùng với thu nhập, sắc tộc → đối xử khác nhau. Ví dụ thật: Orbitz (2012), Amazon (2016).</p>
              </div>
              <div class="card-cream interactive-card stagger" style="--i:5">
                <h4>Đối tượng bị ảnh hưởng</h4>
                <p>Thiên lệch với khách hàng khác với việc ưu tiên một nhóm nhà bán hàng.</p>
              </div>
            </div>

            <p class="slide-source">Nguồn: Mattioli (2012), WSJ, “On Orbitz, Mac Users Steered to Pricier Hotels”; Ingold &amp; Soper (4/2016), Bloomberg.</p>
          </div>
        `
      },

      /* ==================== SLIDE 6 ==================== */
      {
        id: 6,
        theme: 'crimson',
        chapter: 'Rủi ro 3 · Hộp đen',
        mascot: 'Hộp quà bí ẩn',
        shortTitle: 'Hộp đen & thiếu minh bạch',
        stationIcon: 'gifts',
        fx: 'curtain',
        enterAnim: 'slide-enter-dolly',
        render: () => `
          <div class="argyle-band argyle-green"></div>
          <div class="slide-inner">
            <div class="slide-header stagger" style="--i:0">
              <div class="slide-title-wrap">
                <span class="slide-kicker">✦ RỦI RO 3 · HỘP QUÀ BÍ ẨN &amp; LỖ KHÓA VÀNG</span>
                <h2 class="slide-title">Hộp đen và <span class="hl-gold">thiếu minh bạch</span></h2>
              </div>
              <div class="header-bow">${S().bauble}</div>
            </div>

            <div class="s6-stage">
              <div class="card-cream s6-io-card stagger" style="--i:1">
                <h4>Dữ liệu đầu vào</h4>
                <div class="io-row"><span style="color:var(--pine)">${miniIcon('user')}</span><div class="io-bar"></div></div>
                <div class="io-row"><span style="color:var(--crimson)">${miniIcon('cart')}</span><div class="io-bar" style="width:70%"></div></div>
                <div class="io-row"><span style="color:var(--gold-deep)">${miniIcon('search')}</span><div class="io-bar"></div></div>
              </div>

              <div class="s6-arrow-col stagger" style="--i:2">
                <div class="speech-pill">Vì sao?</div>
                <span class="flow-arrow" style="font-size:26px">→</span>
              </div>

              <div class="s6-box-center stagger" style="--i:2">
                ${D().giftbox()}
                <div class="s6-model-label">Mô hình</div>
              </div>

              <div class="s6-arrow-col stagger" style="--i:3">
                <div class="speech-pill">Dựa trên dữ liệu nào?</div>
                <span class="flow-arrow" style="font-size:26px">→</span>
              </div>

              <div class="card-cream s6-io-card stagger" style="--i:4;position:relative">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                  <h4>Kết quả</h4>
                  <span class="speech-pill" style="padding:3px 7px;font-size:10px">Ai kiểm tra?</span>
                </div>
                <div style="background:#fff;border:1.5px solid rgba(201,154,59,0.5);border-radius:12px;padding:10px;display:flex;justify-content:center">
                  ${sneakerSvg('#1F3B5C', '#FFFDF4', '#D6A134')}
                </div>
                <div class="io-row"><div class="io-bar" style="background:var(--crimson-bright)"></div></div>
              </div>
            </div>

            <div class="s6-bottom">
              <div class="card-cream interactive-card num-card stagger" style="--i:3">
                <span class="big-num">1</span>
                <p>Hộp đen là khó hiểu vì sao mô hình đưa ra một kết quả cụ thể.</p>
              </div>
              <div class="card-cream interactive-card num-card stagger" style="--i:4">
                <span class="big-num">2</span>
                <p>Khách hàng có thể không biết vì sao một sản phẩm được đề xuất. Ví dụ thật: Apple Card (2019–2021), khách khó hiểu vì sao hạn mức khác nhau.</p>
              </div>
              <div class="card-cream interactive-card num-card stagger" style="--i:5">
                <span class="big-num">3</span>
                <p>XAI là AI có khả năng giải thích; ghi nhận phiên bản mô hình và kiểm tra định kỳ hỗ trợ giám sát.</p>
              </div>
            </div>

            <p class="slide-source">Nguồn: báo chí Mỹ (11/2019) về khiếu nại Apple Card; NYDFS (3/2021).</p>
          </div>
        `
      },

      /* ==================== SLIDE 7 ==================== */
      {
        id: 7,
        theme: 'pine',
        chapter: 'Rủi ro 4 · Trách nhiệm',
        mascot: 'Người tuyết đeo kính râm',
        shortTitle: 'Nhận diện sai giao dịch',
        stationIcon: 'coolSnowman',
        fx: 'snow',
        enterAnim: 'slide-enter-next',
        render: () => `
          <div class="argyle-band argyle-red"></div>
          <div class="slide-inner">
            <div class="slide-header stagger" style="--i:0">
              <div class="slide-title-wrap">
                <span class="slide-kicker">✦ RỦI RO 4 · NGƯỜI TUYẾT THÁM TỬ &amp; CHUÔNG CẢNH BÁO</span>
                <h2 class="slide-title">Khi hệ thống <span class="hl-gold">nhận diện sai giao dịch</span></h2>
              </div>
            </div>

            <div class="s7-top">
              <div class="card-cream num-card stagger" style="--i:1">
                <span class="big-num">1</span>
                <p>Anomaly Detection nhận diện hành vi khác với thông thường.</p>
              </div>
              <div class="card-cream num-card stagger" style="--i:2">
                <span class="big-num">2</span>
                <p>Minh họa: giao dịch hợp lệ bị gắn cờ, đơn bị giữ. Thật: Rite Aid (Mỹ) bị FTC cấm nhận diện khuôn mặt 5 năm vì cảnh báo sai (12/2023).</p>
              </div>
              <div class="card-cream num-card stagger" style="--i:3">
                <span class="big-num">3</span>
                <p>Sai sót có thể đến từ dữ liệu, mô hình hoặc quy trình xử lý.</p>
              </div>
              <div class="stagger" style="--i:3">${D().snowman()}</div>
            </div>

            <div class="s7-flow">
              <div class="s7-col stagger" style="--i:2">
                <div class="card-cream interactive-card s7-stage-card">
                  <div class="s7-stage-ico">${miniIcon('cart')}</div>
                  <h4>Giao dịch</h4>
                </div>
                <div class="card-cream s7-owner-card">
                  <h5>Nhóm dữ liệu</h5>
                  <p>Chịu trách nhiệm về dữ liệu</p>
                </div>
              </div>
              <div style="display:flex;align-items:center"><span class="flow-arrow">›</span></div>

              <div class="s7-col stagger" style="--i:3">
                <div class="card-cream interactive-card s7-stage-card is-alert">
                  <div class="s7-stage-ico">${miniIcon('alert')}</div>
                  <h4>Cảnh báo của hệ thống</h4>
                </div>
                <div class="card-cream s7-owner-card">
                  <h5>Nhóm phát triển</h5>
                  <p>Chịu trách nhiệm về mô hình</p>
                </div>
              </div>
              <div style="display:flex;align-items:center"><span class="flow-arrow">›</span></div>

              <div class="s7-col stagger" style="--i:4">
                <div class="card-cream interactive-card s7-stage-card">
                  <div class="s7-stage-ico">${miniIcon('check')}</div>
                  <h4>Kiểm tra của nhân viên</h4>
                </div>
                <div class="card-cream s7-owner-card">
                  <h5>Vận hành</h5>
                  <p>Chịu trách nhiệm về quy trình xử lý</p>
                </div>
              </div>
              <div style="display:flex;align-items:center"><span class="flow-arrow">›</span></div>

              <div class="s7-col stagger" style="--i:5">
                <div class="card-cream interactive-card s7-stage-card">
                  <div class="s7-stage-ico">${miniIcon('headset')}</div>
                  <h4>Xử lý khiếu nại</h4>
                </div>
                <div class="card-cream s7-owner-card">
                  <h5>Doanh nghiệp</h5>
                  <p>Chịu trách nhiệm về quyết định cuối cùng</p>
                </div>
              </div>
            </div>

            <p class="slide-source">Nguồn: FTC (19/12/2023), thông cáo về Rite Aid; Moffatt v. Air Canada, 2024 BCCRT 149 (chatbot, trách nhiệm doanh nghiệp).</p>
          </div>
        `
      },

      /* ==================== SLIDE 8 ==================== */
      {
        id: 8,
        theme: 'crimson',
        chapter: 'Tổng hợp · Case study',
        mascot: 'Xe trượt tuyết chở quà',
        shortTitle: 'Tổng hợp rủi ro & ví dụ thật',
        stationIcon: 'sleigh',
        fx: 'sleigh',
        enterAnim: 'slide-enter-book',
        render: () => `
          <div class="argyle-band argyle-green"></div>
          <div class="slide-inner">
            <div class="s8-head-row stagger" style="--i:0">
              <div class="slide-title-wrap">
                <span class="slide-kicker">✦ TỔNG HỢP · XE TRƯỢT TUYẾT CHỞ QUÀ</span>
                <h2 class="slide-title">Tổng hợp rủi ro và <span class="hl-gold">ví dụ thật</span></h2>
              </div>
              ${D().sleigh()}
            </div>

            <div class="card-cream table-wrap stagger" style="--i:1">
              <table class="festive-table">
                <thead>
                  <tr>
                    <th style="width:16%">Rủi ro</th>
                    <th style="width:16%">Kỹ thuật</th>
                    <th style="width:18%">Ví dụ thật</th>
                    <th style="width:31%">Điều đã xảy ra</th>
                    <th style="width:19%">Kiểm soát</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><div class="td-risk-flex"><span class="td-ico">${S().gingerbreadHouse}</span><span>Quyền riêng tư</span></div></td>
                    <td>Clustering, Classification</td>
                    <td>Target “dự đoán mang thai” (2012)</td>
                    <td>Chấm điểm mang thai từ ~25 nhóm sản phẩm; gia đình biết qua phiếu giảm giá</td>
                    <td>Giảm dữ liệu, đồng ý theo mục đích</td>
                  </tr>
                  <tr>
                    <td><div class="td-risk-flex"><span class="td-ico">${S().reindeer}</span><span>Thiên lệch</span></div></td>
                    <td>Clustering, Classification</td>
                    <td>Orbitz (2012), Amazon (2016)</td>
                    <td>Orbitz: khách sạn đắt hơn cho người dùng Mac; Amazon: loại một số khu dân cư khỏi giao trong ngày</td>
                    <td>Kiểm tra đại diện và chênh lệch</td>
                  </tr>
                  <tr>
                    <td><div class="td-risk-flex"><span class="td-ico">${S().gifts}</span><span>Hộp đen</span></div></td>
                    <td>Ranking, Recommendation</td>
                    <td>Apple Card (2019–2021)</td>
                    <td>Khách phản ánh hạn mức nam cao hơn nữ; NYDFS: khách khó hiểu lý do quyết định</td>
                    <td>XAI và ghi nhận phiên bản</td>
                  </tr>
                  <tr>
                    <td><div class="td-risk-flex"><span class="td-ico">${S().coolSnowman}</span><span>Trách nhiệm</span></div></td>
                    <td>Classification, Anomaly Detection</td>
                    <td>Rite Aid (2023), Air Canada (2024)</td>
                    <td>Rite Aid bị cấm nhận diện khuôn mặt 5 năm; Air Canada phải bồi thường vì chatbot</td>
                    <td>Giám sát và cơ chế khiếu nại</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p class="slide-source">Nguồn: NYT Magazine (2012); WSJ (2012); Bloomberg (2016); NYDFS (2021); FTC (2023); BCCRT (2024). Chi tiết ở slide Nguồn tham khảo.</p>
          </div>
        `
      },

      /* ==================== SLIDE 9 ==================== */
      {
        id: 9,
        theme: 'pine',
        chapter: 'Chương 3 · Định giá',
        mascot: 'Người bánh gừng & Cốc cacao',
        shortTitle: 'Surveillance Pricing',
        stationIcon: 'cocoaMug',
        fx: 'flare',
        enterAnim: 'slide-enter-next',
        render: () => `
          <div class="argyle-band argyle-red"></div>
          <div class="slide-inner">
            <div class="slide-header stagger" style="--i:0">
              <div class="slide-title-wrap">
                <span class="slide-kicker">✦ CHƯƠNG 3 · CỐC CACAO NÓNG &amp; NGƯỜI BÁNH GỪNG</span>
                <h2 class="slide-title">Surveillance Pricing: <span class="hl-gold">dữ liệu có thể ảnh hưởng đến giá</span></h2>
              </div>
            </div>

            <div class="s9-grid">
              <div class="s9-left">
                <div class="s9-top-split stagger" style="--i:1">
                  <div class="card-cream" style="display:flex;align-items:center">
                    <ul class="s9-bullets">
                      <li><span class="s9-dot">★</span><span>Surveillance Pricing dùng dữ liệu về khách hàng để hỗ trợ mức giá hoặc ưu đãi khác nhau.</span></li>
                      <li><span class="s9-dot">★</span><span>Cần phân biệt với định giá linh hoạt theo cung cầu, thời gian hoặc tồn kho.</span></li>
                      <li><span class="s9-dot">★</span><span>Báo cáo FTC năm 2025 là nội dung tham khảo; không suy rộng thành kết luận mọi doanh nghiệp đều áp dụng.</span></li>
                    </ul>
                  </div>
                  ${D().cocoa()}
                </div>

                <div class="s9-pipe stagger" style="--i:2">
                  <div class="card-cream s9-pipe-card">
                    <h4>Dữ liệu khách hàng</h4>
                    <span class="s9-chip">Hành vi</span>
                    <span class="s9-chip">Sở thích</span>
                    <span class="s9-chip">Lịch sử mua sắm</span>
                  </div>
                  <div style="display:flex;align-items:center"><span class="flow-arrow">→</span></div>
                  <div class="card-cream s9-pipe-card">
                    <h4>Phân tích</h4>
                    <span class="s9-chip">Clustering là phân nhóm</span>
                    <span class="s9-chip">Regression là dự đoán giá hoặc phản ứng với giá</span>
                  </div>
                  <div style="display:flex;align-items:center"><span class="flow-arrow">→</span></div>
                  <div class="card-cream s9-pipe-card" style="background:linear-gradient(180deg,#fff3d6,#fae3ad)">
                    <div style="font-family:var(--font-display);font-size:32px;font-weight:800;color:var(--crimson);line-height:1">%</div>
                    <h4>Giá hoặc ưu đãi cá nhân hóa</h4>
                  </div>
                </div>
              </div>

              <div class="s9-right stagger" style="--i:3">
                <div class="phones-row">
                  <div class="phone-mock interactive-card">
                    <div class="phone-screen">
                      <div class="phone-notch"></div>
                      <div class="phone-prod-art">${headphoneSvg()}</div>
                      <div>
                        <div class="phone-title">Tai nghe không dây</div>
                        <div class="phone-stars">★★★★★ <span style="color:#7f4a28">(120)</span></div>
                      </div>
                      <div class="phone-price">1.490.000 ₫</div>
                      <div style="height:22px"></div>
                      <div class="phone-cta">Thêm vào giỏ hàng</div>
                    </div>
                  </div>
                  <div class="phone-mock interactive-card">
                    <div class="phone-screen">
                      <div class="phone-notch"></div>
                      <div class="phone-prod-art">${headphoneSvg()}</div>
                      <div>
                        <div class="phone-title">Tai nghe không dây</div>
                        <div class="phone-stars">★★★★★ <span style="color:#7f4a28">(120)</span></div>
                      </div>
                      <div class="phone-price deal">1.290.000 ₫</div>
                      <span class="phone-offer">Ưu đãi dành riêng cho bạn</span>
                      <div class="phone-cta" style="background:var(--crimson-bright)">Thêm vào giỏ hàng</div>
                    </div>
                  </div>
                </div>
                <p class="disclaimer-txt" style="color:#fff8e0;text-shadow:0 1px 4px rgba(0,0,0,0.5)">Minh họa — không phải giá thực tế</p>
              </div>
            </div>

            <p class="slide-source">Nguồn: FTC (1/2025), “Surveillance Pricing” 6(b) study (cần đối chiếu bản gốc tại ftc.gov).</p>
          </div>
        `
      },

      /* ==================== SLIDE 10 ==================== */
      {
        id: 10,
        theme: 'crimson',
        chapter: 'Chương 4 · Pháp lý VN',
        mascot: 'Thiên thần Giáng sinh',
        shortTitle: 'Khung pháp lý Việt Nam',
        stationIcon: 'angel',
        fx: 'iris',
        enterAnim: 'slide-enter-dolly',
        render: () => `
          <div class="argyle-band argyle-green"></div>
          <div class="slide-inner">
            <div class="s10-head stagger" style="--i:0">
              <div class="slide-title-wrap">
                <span class="slide-kicker">✦ CHƯƠNG 4 · THIÊN THẦN GIÁNG SINH &amp; CUỘN LUẬT</span>
                <h2 class="slide-title">Bảo vệ dữ liệu cá nhân: <span class="hl-gold">khung pháp lý Việt Nam</span></h2>
              </div>
              ${D().angel()}
            </div>

            <div class="s10-cards-3">
              <div class="card-cream interactive-card s10-law-card stagger" style="--i:1">
                <p><strong>Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15</strong> (thông qua 26/6/2025): đặt ra nguyên tắc, quyền và nghĩa vụ chung.</p>
              </div>
              <div class="card-cream interactive-card s10-law-card stagger" style="--i:2">
                <p><strong>Nghị định 356/2025/NĐ-CP</strong> (ban hành 31/12/2025): hướng dẫn thi hành Luật, thay Nghị định 13/2023.</p>
              </div>
              <div class="card-cream interactive-card s10-law-card stagger" style="--i:3">
                <p><strong>Nghị định 330/2026/NĐ-CP:</strong> xử phạt hành chính về dữ liệu cá nhân, không có thời gian chuyển tiếp.</p>
              </div>
            </div>

            <div class="s10-chevrons stagger" style="--i:4">
              <div class="law-step">
                <div class="chevron-bar chev-1">Luật 91/2025/QH15</div>
                <span class="date-pill">Hiệu lực 1/1/2026</span>
              </div>
              <div class="law-step">
                <div class="chevron-bar chev-2">NĐ 356/2025/NĐ-CP</div>
                <span class="date-pill">Hiệu lực 1/1/2026</span>
              </div>
              <div class="law-step">
                <div class="chevron-bar chev-3">NĐ 330/2026/NĐ-CP</div>
                <span class="date-pill">Hiệu lực 19/8/2026</span>
              </div>
            </div>

            <div class="s10-bottom-2">
              <div class="card-cream card-accent-green interactive-card stagger" style="--i:5">
                <h4 style="color:var(--pine)">Quyền của chủ thể dữ liệu</h4>
                <p>Được biết, đồng ý, rút lại đồng ý, yêu cầu dừng hoặc hạn chế xử lý, từ chối quảng cáo theo hành vi.</p>
              </div>
              <div class="card-cream card-accent-red interactive-card stagger" style="--i:6">
                <h4 style="color:var(--crimson)">Nghĩa vụ doanh nghiệp</h4>
                <p>Đồng ý riêng từng mục đích, lưu nhật ký, đánh giá tác động. Doanh nghiệp nhỏ, khởi nghiệp được ân hạn 5 năm (Điều 41 NĐ 356).</p>
              </div>
            </div>

            <p class="slide-source">Nguồn: PwC Việt Nam (1/2026); EY Việt Nam (3/2026, 10/2026); VCCI (1/2026).</p>
          </div>
        `
      },

      /* ==================== SLIDE 11 ==================== */
      {
        id: 11,
        theme: 'pine',
        chapter: 'Chương 4 · Tác động quy trình',
        mascot: 'Đoàn tàu Bắc Cực',
        shortTitle: 'Tác động lên 6 bước khai phá',
        stationIcon: 'train',
        fx: 'snow',
        enterAnim: 'slide-enter-next',
        render: () => `
          <div class="argyle-band argyle-red"></div>
          <div class="slide-inner">
            <div class="slide-header stagger" style="--i:0">
              <div class="slide-title-wrap">
                <span class="slide-kicker">✦ ĐOÀN TÀU TỐC HÀNH BẮC CỰC · 6 CHẶNG DỮ LIỆU</span>
                <h2 class="slide-title">Pháp luật ảnh hưởng thế nào <span class="hl-gold">đến quy trình khai phá dữ liệu?</span></h2>
              </div>
            </div>

            <div class="s11-train-wrap stagger" style="--i:1">
              ${D().train()}
            </div>

            <div class="s11-pipeline">
              <div class="s11-stage stagger" style="--i:1">
                <div class="s11-chev s11-c1">Thu thập dữ liệu</div>
                <div class="s11-pin"></div>
                <div class="card-cream interactive-card s11-note">
                  Đồng ý riêng theo mục đích, lưu nhật ký.
                  <span class="s11-fine">Thiếu đồng ý: phạt đến 50 triệu.</span>
                </div>
              </div>

              <div class="s11-stage stagger" style="--i:2">
                <div class="s11-chev s11-c2">Lưu trữ dữ liệu</div>
                <div class="s11-pin"></div>
                <div class="card-cream interactive-card s11-note">
                  Bảo mật, đánh giá tác động.
                  <span class="s11-fine">Lộ dữ liệu do thiếu biện pháp: 20–30 triệu.</span>
                </div>
              </div>

              <div class="s11-stage stagger" style="--i:3">
                <div class="s11-chev s11-c3">Tiền xử lý và làm sạch</div>
                <div class="s11-pin"></div>
                <div class="card-cream interactive-card s11-note">
                  Chia sẻ cần thỏa thuận; không dùng proxy nhạy cảm.
                  <span class="s11-fine">Bán trái phép: đến 3 tỷ.</span>
                </div>
              </div>

              <div class="s11-stage stagger" style="--i:4">
                <div class="s11-chev s11-c4">Khai phá dữ liệu</div>
                <div class="s11-empty-orn" style="--bob-del:0.2s">${S().pineTree}</div>
              </div>

              <div class="s11-stage stagger" style="--i:5">
                <div class="s11-chev s11-c5">Xây dựng và đánh giá mô hình</div>
                <div class="s11-empty-orn" style="--bob-del:0.8s">${S().bauble}</div>
              </div>

              <div class="s11-stage stagger" style="--i:6">
                <div class="s11-chev s11-c6">Triển khai và giám sát</div>
                <div class="s11-pin"></div>
                <div class="card-cream interactive-card s11-note">
                  Giải thích, giám sát; cho từ chối quảng cáo theo hành vi
                  <span class="s11-fine">(50–70 triệu).</span>
                </div>
              </div>
            </div>

            <p class="slide-source">Nguồn: NĐ 356/2025; NĐ 330/2026 (EY Việt Nam, 10/2026); VnExpress (26/8/2026). Mức phạt tham khảo, cần đối chiếu văn bản gốc.</p>
          </div>
        `
      },

      /* ==================== SLIDE 12 ==================== */
      {
        id: 12,
        theme: 'crimson',
        chapter: 'Chương 5 · Giải pháp',
        mascot: '5 Chuông vàng Giáng sinh',
        shortTitle: '5 nguyên tắc AI có trách nhiệm',
        stationIcon: 'bell',
        fx: 'curtain',
        enterAnim: 'slide-enter-book',
        render: () => `
          <div class="argyle-band argyle-green"></div>
          <div class="slide-inner">
            <div class="s12-head stagger" style="--i:0">
              <div class="s12-five">5</div>
              <div class="slide-title-wrap">
                <span class="slide-kicker">✦ CHƯƠNG 5 · 5 CHUÔNG VÀNG GIÁNG SINH</span>
                <h2 class="slide-title">nguyên tắc doanh nghiệp <span class="hl-gold">sử dụng AI có trách nhiệm</span></h2>
              </div>
              ${D().bells()}
            </div>

            <div class="s12-row-2">
              <article class="card-cream interactive-card prin-card stagger" style="--i:1">
                <div class="prin-top">
                  <span class="prin-badge">1</span>
                  <h3>Privacy by Design</h3>
                </div>
                <p>Bảo vệ quyền riêng tư ngay từ khâu thiết kế (Target)</p>
              </article>
              <article class="card-cream interactive-card prin-card stagger" style="--i:2">
                <div class="prin-top">
                  <span class="prin-badge">2</span>
                  <h3>Data Minimization</h3>
                </div>
                <p>Chỉ thu thập dữ liệu cần thiết; bỏ proxy như mã bưu chính khi định giá (Amazon)</p>
              </article>
            </div>

            <div class="s12-row-3">
              <article class="card-cream interactive-card prin-card stagger" style="--i:3">
                <div class="prin-top">
                  <span class="prin-badge">3</span>
                  <h3>Fairness</h3>
                </div>
                <p>Kiểm tra và giảm thiểu thiên lệch (Orbitz, Rite Aid)</p>
              </article>
              <article class="card-cream interactive-card prin-card stagger" style="--i:4">
                <div class="prin-top">
                  <span class="prin-badge">4</span>
                  <h3>Transparency &amp; Explainability</h3>
                </div>
                <p>Giải thích được lý do giá, gợi ý, từ chối (Apple Card)</p>
              </article>
              <article class="card-cream interactive-card prin-card stagger" style="--i:5">
                <div class="prin-top">
                  <span class="prin-badge">5</span>
                  <h3>Human Oversight &amp; Accountability</h3>
                </div>
                <p>Có người giám sát; doanh nghiệp chịu trách nhiệm (Air Canada)</p>
              </article>
            </div>
          </div>
        `
      },

      /* ==================== SLIDE 13 ==================== */
      {
        id: 13,
        theme: 'pine',
        chapter: 'Chương 5 · Quản trị',
        mascot: 'Hai chú Mèo Noel',
        shortTitle: 'Mô hình quản trị AI 4 trụ cột',
        stationIcon: 'treeCat',
        fx: 'sleigh',
        enterAnim: 'slide-enter-next',
        render: () => `
          <div class="argyle-band argyle-red"></div>
          <div class="slide-inner">
            <div class="s13-head stagger" style="--i:0">
              <div class="slide-title-wrap">
                <span class="slide-kicker">✦ XƯỞNG ĐỒ CHƠI · HAI CHÚ MÈO NOEL (MÔ HÌNH ĐỀ XUẤT CHO DOANH NGHIỆP)</span>
                <h2 class="slide-title">Mô hình quản trị AI có trách nhiệm <span class="hl-gold">trong thương mại điện tử</span></h2>
                <p style="color:#fff4d2;font-size:13.5px;font-weight:700;margin-top:2px">Mô hình đề xuất cho doanh nghiệp</p>
              </div>
              ${D().cats()}
            </div>

            <div class="s13-pillars">
              <article class="card-cream interactive-card pillar-card stagger" style="--i:1">
                <div class="pillar-head"><span class="pillar-num">1</span><h3>Dữ liệu</h3></div>
                <div class="pillar-art">${miniIcon('db')}</div>
                <p>kiểm tra nguồn gốc; kiểm soát quyền truy cập; bảo vệ dữ liệu cá nhân</p>
              </article>
              <div style="display:flex;align-items:center"><span class="flow-arrow">›</span></div>

              <article class="card-cream interactive-card pillar-card stagger" style="--i:2">
                <div class="pillar-head"><span class="pillar-num">2</span><h3>Mô hình</h3></div>
                <div class="pillar-art">${miniIcon('brain')}</div>
                <p>đánh giá chất lượng, thiên lệch, độ chính xác và khả năng giải thích</p>
              </article>
              <div style="display:flex;align-items:center"><span class="flow-arrow">›</span></div>

              <article class="card-cream interactive-card pillar-card stagger" style="--i:3">
                <div class="pillar-head"><span class="pillar-num">3</span><h3>Vận hành</h3></div>
                <div class="pillar-art">${miniIcon('laptop')}</div>
                <p>giám sát kết quả, ghi nhận quyết định, tiếp nhận khiếu nại và cho phép con người can thiệp</p>
              </article>
              <div style="display:flex;align-items:center"><span class="flow-arrow">›</span></div>

              <article class="card-cream interactive-card pillar-card stagger" style="--i:4">
                <div class="pillar-head"><span class="pillar-num">4</span><h3>Quản trị</h3></div>
                <div class="pillar-art">${miniIcon('shield')}</div>
                <p>chính sách nội bộ, phân công trách nhiệm, kiểm toán định kỳ và tuân thủ pháp luật</p>
              </article>
            </div>
          </div>
        `
      },

      /* ==================== SLIDE 14 ==================== */
      {
        id: 14,
        theme: 'crimson',
        chapter: 'Kết luận',
        mascot: 'Lò sưởi & Ngọn nến',
        shortTitle: 'Thông điệp cốt lõi',
        stationIcon: 'candle',
        fx: 'flare',
        enterAnim: 'slide-enter-dolly',
        render: () => `
          <div class="slide-inner" style="padding:6px 0">
            <div class="s14-frame stagger" style="--i:0">
              <span class="s1-kicker" style="align-self:center">✦ KẾT LUẬN · LÒ SƯỞI ĐÊM GIÁNG SINH</span>
              <h2 class="s14-quote">
                AI có thể hỗ trợ doanh nghiệp đưa ra quyết định, nhưng trách nhiệm bảo vệ khách hàng vẫn thuộc về <span>con người và tổ chức triển khai.</span>
              </h2>
              <div class="stagger" style="--i:1">${D().hearth()}</div>
              <div class="s14-cards">
                <div class="s14-takeaway interactive-card stagger" style="--i:2">
                  Khai phá dữ liệu phải đi cùng <span>bảo vệ quyền riêng tư.</span>
                </div>
                <div class="s14-takeaway interactive-card stagger" style="--i:3">
                  Mô hình cần được kiểm tra về độ chính xác, <span>công bằng và khả năng giải thích.</span>
                </div>
                <div class="s14-takeaway interactive-card stagger" style="--i:4">
                  Doanh nghiệp cần <span>cơ chế giám sát</span> và phải chịu trách nhiệm.
                </div>
              </div>
              <div class="holly-bl">${S().hollyCorner}</div>
              <div class="holly-br">${S().hollyCorner}</div>
            </div>
          </div>
        `
      },

      /* ==================== SLIDE 15 ==================== */
      {
        id: 15,
        theme: 'pine',
        chapter: 'Tài liệu',
        mascot: 'Cuốn sổ & Hoa trạng nguyên',
        shortTitle: 'Nguồn tham khảo',
        stationIcon: 'scroll',
        fx: 'snow',
        enterAnim: 'slide-enter-book',
        render: () => `
          <div class="argyle-band argyle-green argyle-full"></div>
          <div class="slide-inner" style="padding:4px 0">
            <div class="s15-paper stagger" style="--i:0">
              <div class="s15-head">
                <div>
                  <span class="slide-kicker" style="color:var(--pine);text-shadow:none">✦ CUỐN SỔ GIÁNG SINH · TÀI LIỆU ĐỐI CHIẾU</span>
                  <h2 class="slide-title slide-title-dark">Nguồn <span class="hl-red">tham khảo</span></h2>
                </div>
                <div style="width:62px;height:58px">${S().poinsettia}</div>
              </div>
              <ul class="s15-list">
                <li><span class="ref-idx">01</span><span>Luật BVDLCN số 91/2025/QH15; Nghị định 356/2025/NĐ-CP: thuvienphapluat.vn.</span></li>
                <li><span class="ref-idx">02</span><span>EY Việt Nam, Tin nhanh Pháp lý 10/2026 (NĐ 330/2026) và 3/2026 (NĐ 356/2025): ey.com.</span></li>
                <li><span class="ref-idx">03</span><span>PwC Việt Nam (28/1/2026), “Quy định mới về bảo vệ dữ liệu cá nhân”: pwc.com/vn.</span></li>
                <li><span class="ref-idx">04</span><span>VCCI (15/1/2026), “Luật BVDLCN: Lưu ý về hành lang pháp lý mới cho doanh nghiệp”: vcci.com/vn.</span></li>
                <li><span class="ref-idx">05</span><span>VnExpress (26/8/2026), “Mặc định ‘im lặng là đồng ý…’ có thể bị phạt 70 triệu đồng”.</span></li>
                <li><span class="ref-idx">06</span><span>Duhigg, C. (2012), “How Companies Learn Your Secrets”, The New York Times Magazine.</span></li>
                <li><span class="ref-idx">07</span><span>Mattioli, D. (2012), “On Orbitz, Mac Users Steered to Pricier Hotels”, The Wall Street Journal.</span></li>
                <li><span class="ref-idx">08</span><span>Ingold, D. &amp; Soper, S. (2016), “Amazon Doesn’t Consider the Race of Its Customers. Should It?”, Bloomberg.</span></li>
                <li><span class="ref-idx">09</span><span>FTC (19/12/2023), “Rite Aid Banned from Using AI Facial Recognition…”; FTC (1/2025), Surveillance Pricing 6(b) study: ftc.gov.</span></li>
                <li><span class="ref-idx">10</span><span>NYDFS (3/2021), báo cáo về Apple Card: dfs.ny.gov.</span></li>
                <li style="grid-column:1 / -1"><span class="ref-idx">11</span><span>Moffatt v. Air Canada, 2024 BCCRT 149 (Civil Resolution Tribunal, British Columbia).</span></li>
              </ul>
            </div>
          </div>
        `
      },

      /* ==================== SLIDE 16 (Cảm ơn Finale, inspired by PDF p.12!) ==================== */
      {
        id: 16,
        theme: 'crimson',
        chapter: 'Hạ màn · Q&A',
        mascot: 'Quả châu & Ông già Noel',
        shortTitle: 'Cảm ơn đã lắng nghe!',
        stationIcon: 'santaHead',
        fx: 'iris',
        enterAnim: 'slide-enter-dolly',
        render: () => `
          <div class="argyle-band argyle-green"></div>
          <div class="float-sticker" style="left:6%;top:12%;width:58px;--rot:-12deg;--bob-dur:3.8s">${S().sparkler}</div>
          <div class="float-sticker" style="right:6%;top:12%;width:58px;--rot:12deg;--bob-dur:4.1s">${S().sparkler}</div>
          <div class="slide-inner">
            <div class="s16-wrap">
              <div class="stagger" style="--i:1;display:flex;flex-direction:column;align-items:center;gap:8px">
                <div style="width:clamp(155px,17vw,225px);filter:drop-shadow(0 16px 24px rgba(15,3,2,0.45));animation:gentleBob 4.5s ease-in-out infinite">
                  ${S().pineTree}
                </div>
                <div style="display:flex;gap:8px">
                  <div style="width:46px">${S().elfCat}</div>
                  <div style="width:46px">${S().treeCat}</div>
                </div>
              </div>

              <div class="bauble-stage stagger" style="--i:0">
                <div class="bauble-string"></div>
                <div class="bauble-cap"></div>
                <div class="bauble-circle">
                  <span style="font-size:11px;font-weight:800;letter-spacing:0.12em;color:var(--pine)">MERRY CHRISTMAS · Q&amp;A</span>
                  <h2 class="bauble-title">CẢM ƠN</h2>
                  <p class="bauble-sub">Nhóm 6 · Khai phá dữ liệu (AIS1503)<br/>Chủ đề 2 · Góc C: Rủi ro và đạo đức</p>
                  <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:4px;max-width:290px">
                    <span class="member-chip" style="font-size:10.5px;padding:2px 8px">Đặng Thị Ngọc Ánh</span>
                    <span class="member-chip" style="font-size:10.5px;padding:2px 8px">Nguyễn Thị Nhi</span>
                    <span class="member-chip" style="font-size:10.5px;padding:2px 8px">Đỗ Lê Hân</span>
                    <span class="member-chip" style="font-size:10.5px;padding:2px 8px">Nguyễn Thanh Hiền</span>
                  </div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:6px">
                    <button class="btn-festive" style="padding:7px 14px;font-size:11.8px" data-action="confetti">✨ Tung pháo tuyết</button>
                    <button class="btn-festive btn-festive-green" style="padding:7px 14px;font-size:11.8px" data-goto="0">↩ Từ đầu</button>
                  </div>
                </div>
              </div>

              <div class="stagger" style="--i:2">
                ${D().santaOutro()}
              </div>
            </div>
          </div>
        `
      }
    ];
  }

  global.buildNoelSlides = buildSlides;
})(window);
