/* ==========================================================================
   Noel AI Ethics Slides — 2.5D Handcrafted Stop-Motion Shadowbox Dioramas
   Warm matte needle-felt, birch wood, baked gingerbread & paper-cut layers
   with fairy-light bokeh, stitched thread seams, and interactive depth.
   ========================================================================== */
(function (global) {
  'use strict';

  function bokehLights(palette = 'warm', seed = 1) {
    const pts = [
      [12, 24, 16, 0.34], [24, 18, 9, 0.55], [38, 30, 14, 0.28], [54, 16, 11, 0.48],
      [68, 28, 18, 0.3], [82, 20, 10, 0.52], [90, 36, 15, 0.25], [18, 44, 8, 0.35],
      [76, 46, 9, 0.4], [46, 38, 7, 0.32]
    ];
    return pts.map(([x, y, r, o], i) => {
      const dx = ((i * 13 + seed * 7) % 7) - 3;
      const dy = ((i * 9 + seed * 5) % 5) - 2;
      const col = i % 3 === 0 ? '#FFF1BA' : (palette === 'rose' && i % 4 === 1 ? '#FCD4C6' : '#F6C453');
      const dur = (2.6 + (i % 4) * 0.7).toFixed(1);
      const del = ((i * 0.45) % 2.4).toFixed(2);
      return `<circle cx="${(x + dx) * 4}" cy="${(y + dy) * 3}" r="${r}" fill="${col}" opacity="${o}" filter="url(#bokehSoft)" class="twinkle-bulb" style="animation-duration:${dur}s;animation-delay:${del}s"/>`;
    }).join('');
  }

  function bottleBrushPines(tone = 'green') {
    const fillBack = tone === 'green' ? '#0A331E' : '#3E0A0A';
    const fillMid = tone === 'green' ? '#124D2E' : '#184A30';
    return `
      <g opacity="0.72">
        <path d="M44 170 L66 106 L88 170 Z" fill="${fillBack}"/>
        <path d="M48 152 L66 106 L84 152" stroke="#EDE5D2" stroke-width="1.5" stroke-dasharray="2 5" opacity="0.35"/>
        <path d="M18 190 L42 126 L66 190 Z" fill="${fillMid}"/>
        <path d="M318 172 L344 102 L370 172 Z" fill="${fillBack}"/>
        <path d="M342 194 L366 128 L392 194 Z" fill="${fillMid}"/>
        <path d="M294 188 L314 138 L334 188 Z" fill="${fillMid}" opacity="0.8"/>
      </g>
    `;
  }

  function fairyWire() {
    return `
      <path d="M-10 88 Q90 128 200 92 Q300 62 410 104" stroke="#6E4E2E" stroke-width="1.3" fill="none" opacity="0.55"/>
      <g class="fairy-dots">
        <circle cx="48" cy="105" r="4" fill="#FFE8A3" filter="url(#warmGlow)"/>
        <circle cx="118" cy="108" r="3.6" fill="#FFD977" filter="url(#warmGlow)"/>
        <circle cx="195" cy="93" r="4.2" fill="#FFF0C2" filter="url(#warmGlow)"/>
        <circle cx="278" cy="79" r="3.8" fill="#FFD977" filter="url(#warmGlow)"/>
        <circle cx="352" cy="91" r="4" fill="#FFE8A3" filter="url(#warmGlow)"/>
      </g>
    `;
  }

  function snowFloor(y = 222) {
    return `
      <g class="dio-layer-fg">
        <path d="M-10 ${y + 18} Q90 ${y - 16} 195 ${y + 8} Q310 ${y - 18} 410 ${y + 12} L410 310 L-10 310 Z" fill="url(#cottonSnowBack)"/>
        <path d="M-10 ${y + 34} Q115 ${y + 2} 225 ${y + 24} Q330 ${y + 6} 410 ${y + 28} L410 310 L-10 310 Z" fill="url(#cottonSnowFront)" filter="url(#softShadow)"/>
        <path d="M22 ${y + 34} Q115 ${y + 10} 210 ${y + 26}" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.55" fill="none"/>
      </g>
    `;
  }

  // Wrap SVG in interactive 2.5D shadowbox container
  function wrapPhoto(src, alt, badge, caption, aspectClass = '') {
    return `
      <div class="diorama-stage diorama-photo ${aspectClass}" data-tilt data-diorama-click title="Nhấn để ông già Noel rắc bụi sao!">
        <div class="diorama-inner">
          <img src="${src}" alt="${alt}" loading="eager" draggable="false"/>
          <div class="diorama-vignette"></div>
          <div class="diorama-wool-sheen"></div>
          <div class="diorama-stitch"></div>
          ${badge ? `<span class="diorama-badge">${badge}</span>` : ''}
          ${caption ? `<span class="diorama-caption">${caption}</span>` : ''}
        </div>
      </div>
    `;
  }

  function wrapSvg(svgBody, bgClass, badge, caption, viewBox = '0 0 400 300', aspectClass = '') {
    return `
      <div class="diorama-stage diorama-crafted ${bgClass} ${aspectClass}" data-tilt data-diorama-click title="Nhấn để tương tác với nhân vật!">
        <div class="diorama-inner">
          <svg class="diorama-svg" viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${badge || 'Christmas diorama'}">
            ${svgBody}
          </svg>
          <div class="diorama-vignette"></div>
          <div class="diorama-stitch"></div>
          ${badge ? `<span class="diorama-badge">${badge}</span>` : ''}
          ${caption ? `<span class="diorama-caption">${caption}</span>` : ''}
        </div>
      </div>
    `;
  }

  // Global SVG <defs> injected once into document body
  const GLOBAL_DEFS = `
    <svg width="0" height="0" style="position:absolute;pointer-events:none" aria-hidden="true">
      <defs>
        <filter id="feltTex" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="7" result="noise"/>
          <feColorMatrix type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.14  0 0 0 0 0.08  0 0 0 0.11 0" in="noise" result="tint"/>
          <feComposite operator="atop" in="tint" in2="SourceGraphic"/>
        </filter>
        <filter id="softShadow" x="-18%" y="-18%" width="136%" height="145%">
          <feDropShadow dx="0" dy="8" stdDeviation="7" flood-color="#1E0804" flood-opacity="0.38"/>
        </filter>
        <filter id="tightShadow" x="-15%" y="-15%" width="130%" height="136%">
          <feDropShadow dx="0" dy="4" stdDeviation="3.5" flood-color="#220904" flood-opacity="0.32"/>
        </filter>
        <filter id="warmGlow" x="-120%" y="-120%" width="340%" height="340%">
          <feGaussianBlur stdDeviation="5" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="bokehSoft" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="4.2"/>
        </filter>
        <linearGradient id="bgCrimson" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#4A0507"/>
          <stop offset="55%" stop-color="#7D0A0E"/>
          <stop offset="100%" stop-color="#530608"/>
        </linearGradient>
        <linearGradient id="bgPine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#072817"/>
          <stop offset="55%" stop-color="#0E4B2B"/>
          <stop offset="100%" stop-color="#09301C"/>
        </linearGradient>
        <linearGradient id="cottonSnowBack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#EAE1CC"/>
          <stop offset="100%" stop-color="#D7CAAF"/>
        </linearGradient>
        <linearGradient id="cottonSnowFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFFDF5"/>
          <stop offset="55%" stop-color="#F6EED9"/>
          <stop offset="100%" stop-color="#E4D7BA"/>
        </linearGradient>
        <linearGradient id="birchWood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#E8CFA7"/>
          <stop offset="50%" stop-color="#D3B07E"/>
          <stop offset="100%" stop-color="#B08753"/>
        </linearGradient>
        <linearGradient id="feltRed" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stop-color="#C9282D"/>
          <stop offset="55%" stop-color="#A6181D"/>
          <stop offset="100%" stop-color="#780D11"/>
        </linearGradient>
        <linearGradient id="feltGreen" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stop-color="#287B4E"/>
          <stop offset="55%" stop-color="#1A5F3A"/>
          <stop offset="100%" stop-color="#0E3E24"/>
        </linearGradient>
        <linearGradient id="matteBrass" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stop-color="#F7DA7A"/>
          <stop offset="48%" stop-color="#D6A134"/>
          <stop offset="100%" stop-color="#9A6B15"/>
        </linearGradient>
        <linearGradient id="gingerCookie" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stop-color="#B66D34"/>
          <stop offset="55%" stop-color="#94501F"/>
          <stop offset="100%" stop-color="#6B3510"/>
        </linearGradient>
        <radialGradient id="skinWarm" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stop-color="#FFE6D6"/>
          <stop offset="65%" stop-color="#F5C4AC"/>
          <stop offset="100%" stop-color="#DBA288"/>
        </radialGradient>
        <radialGradient id="snowBall" cx="36%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="62%" stop-color="#F3EEE2"/>
          <stop offset="100%" stop-color="#D7CEBC"/>
        </radialGradient>
        <radialGradient id="orangeCat" cx="38%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#F5BE5C"/>
          <stop offset="65%" stop-color="#DF9530"/>
          <stop offset="100%" stop-color="#B56C18"/>
        </radialGradient>
        <radialGradient id="windowAmber" cx="50%" cy="55%" r="60%">
          <stop offset="0%" stop-color="#FFF5C4"/>
          <stop offset="55%" stop-color="#F7BE4F"/>
          <stop offset="100%" stop-color="#C96D1C"/>
        </radialGradient>
        <radialGradient id="glassDome" cx="32%" cy="25%" r="72%">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.32"/>
          <stop offset="55%" stop-color="#E9F3EE" stop-opacity="0.06"/>
          <stop offset="100%" stop-color="#072214" stop-opacity="0.28"/>
        </radialGradient>
      </defs>
    </svg>
  `;

  // Individual handcrafted scenes
  const DIORAMAS = {
    // REAL photographed needle-felt stop-motion hero images!
    heroTree: () => wrapPhoto(
      'assets/scene-01-hero-clean.jpg',
      'Cây thông Noel len nỉ thủ công và ông già Noel vẫy tay bên đèn lồng ấm',
      'Cây thông & Ông già Noel',
      'Mở màn • Nhóm 6',
      'diorama-hero'
    ),

    santaOutro: () => wrapPhoto(
      'assets/santa-felt.jpg',
      'Ông già Noel len nỉ vẫy tay chào tạm biệt bên đèn lồng vàng',
      'Ông già Noel',
      'Cảm ơn đã lắng nghe!',
      'diorama-portrait'
    ),

    reindeer: () => wrapPhoto(
      'assets/char-05-reindeer.jpg',
      'Chú tuần lộc len nỉ quàng khăn len đứng cạnh cân gỗ giữ hai đôi giày len lệch nhau',
      'Chú Tuần lộc',
      'Cán cân công bằng',
      'diorama-wide-sm'
    ),

    giftbox: () => wrapPhoto(
      'assets/char-06-giftbox.jpg',
      'Hộp quà Giáng sinh bọc vải lanh xanh thêu sao vàng và lỗ khóa đồng phát sáng',
      'Hộp quà bí ẩn',
      'Bên trong “hộp đen”',
      'diorama-43'
    ),

    // SLIDE 2: 3 Cute Felt Workshop Elves sorting gift parcels
    elves: () => wrapSvg(`
      <rect width="400" height="300" fill="url(#bgPine)"/>
      ${bokehLights('warm', 2)}
      ${bottleBrushPines('green')}
      ${fairyWire()}
      ${snowFloor(222)}
      <!-- Three adorable needle-felt elves behind birch workbench -->
      <g filter="url(#softShadow)">
        <!-- Elf 1 (left - red hat, Classification stamp) -->
        <g class="anim-bob-1" transform="translate(88, 124)">
          <path d="M-24 62 C-24 38, 24 38, 24 62 L28 95 L-28 95 Z" fill="url(#feltRed)" filter="url(#feltTex)"/>
          <path d="M-22 65 L0 74 L22 65" stroke="#F6EBD2" stroke-width="4" stroke-linecap="round"/>
          <path d="M-24 22 L-34 15 L-22 32 Z M24 22 L34 15 L22 32 Z" fill="url(#skinWarm)"/>
          <circle cx="0" cy="24" r="23" fill="url(#skinWarm)"/>
          <circle cx="-8" cy="24" r="2.9" fill="#2B1408"/><circle cx="-9" cy="23" r="0.9" fill="#FFF"/>
          <circle cx="8" cy="24" r="2.9" fill="#2B1408"/><circle cx="7" cy="23" r="0.9" fill="#FFF"/>
          <ellipse cx="-14" cy="29" rx="4.5" ry="2.6" fill="#E99194" opacity="0.65"/>
          <ellipse cx="14" cy="29" rx="4.5" ry="2.6" fill="#E99194" opacity="0.65"/>
          <ellipse cx="0" cy="27.5" rx="3.4" ry="2.4" fill="#E8A298"/>
          <path d="M-5 33 Q0 37 5 33" stroke="#6B3514" stroke-width="2" stroke-linecap="round" fill="none"/>
          <path d="M-24 12 C-20 -16, 4 -30, 26 -14 C31 -10, 34 -4, 30 0 C18 -2, 16 6, 24 12 Z" fill="url(#feltRed)" filter="url(#feltTex)"/>
          <path d="M-26 11 L-12 17 L0 9 L12 17 L26 11 L22 3 L-22 3 Z" fill="url(#feltGreen)"/>
          <circle cx="31" cy="-2" r="6.5" fill="#FFFDF4"/>
        </g>

        <!-- Elf 2 (center - green hat, Clustering) -->
        <g class="anim-bob-2" transform="translate(200, 112)">
          <path d="M-26 64 C-26 38, 26 38, 26 64 L31 105 L-31 105 Z" fill="url(#feltGreen)" filter="url(#feltTex)"/>
          <path d="M-19 64 L-8 76 L0 64 L8 76 L19 64" fill="url(#feltRed)"/>
          <path d="M-26 22 L-37 14 L-24 33 Z M26 22 L37 14 L24 33 Z" fill="url(#skinWarm)"/>
          <circle cx="0" cy="24" r="25" fill="url(#skinWarm)"/>
          <circle cx="-8.5" cy="24" r="3.1" fill="#2B1408"/><circle cx="-9.5" cy="23" r="1" fill="#FFF"/>
          <circle cx="8.5" cy="24" r="3.1" fill="#2B1408"/><circle cx="7.5" cy="23" r="1" fill="#FFF"/>
          <ellipse cx="-15" cy="29.5" rx="4.8" ry="2.8" fill="#E99194" opacity="0.65"/>
          <ellipse cx="15" cy="29.5" rx="4.8" ry="2.8" fill="#E99194" opacity="0.65"/>
          <ellipse cx="0" cy="28" rx="3.8" ry="2.6" fill="#E8A298"/>
          <path d="M-6 34 Q0 39 6 34" stroke="#6B3514" stroke-width="2.1" stroke-linecap="round" fill="none"/>
          <path d="M-26 12 C-24 -22, 0 -38, 12 -28 C16 -24, 6 -8, 26 12 Z" fill="url(#feltGreen)" filter="url(#feltTex)"/>
          <rect x="-27" y="4" width="54" height="11" rx="5.5" fill="#FFFDF4"/>
          <circle cx="11" cy="-29" r="7" fill="url(#matteBrass)"/>
        </g>

        <!-- Elf 3 (right - cream-red striped hat, Association rules) -->
        <g class="anim-bob-3" transform="translate(310, 124)">
          <path d="M-24 62 C-24 38, 24 38, 24 62 L28 95 L-28 95 Z" fill="url(#feltRed)" filter="url(#feltTex)"/>
          <rect x="-24" y="64" width="48" height="9" rx="4" fill="#FFFDF4"/>
          <path d="M-24 22 L-34 15 L-22 32 Z M24 22 L34 15 L22 32 Z" fill="url(#skinWarm)"/>
          <circle cx="0" cy="24" r="23" fill="url(#skinWarm)"/>
          <circle cx="-8" cy="24" r="2.9" fill="#2B1408"/><circle cx="-9" cy="23" r="0.9" fill="#FFF"/>
          <circle cx="8" cy="24" r="2.9" fill="#2B1408"/><circle cx="7" cy="23" r="0.9" fill="#FFF"/>
          <ellipse cx="-14" cy="29" rx="4.5" ry="2.6" fill="#E99194" opacity="0.65"/>
          <ellipse cx="14" cy="29" rx="4.5" ry="2.6" fill="#E99194" opacity="0.65"/>
          <ellipse cx="0" cy="27.5" rx="3.4" ry="2.4" fill="#E8A298"/>
          <path d="M-5 33 Q0 37 5 33" stroke="#6B3514" stroke-width="2" stroke-linecap="round" fill="none"/>
          <path d="M24 12 C20 -16, -4 -30, -26 -14 C-31 -10, -34 -4, -30 0 C-18 -2, -16 6, -24 12 Z" fill="#F7EFD8" filter="url(#feltTex)"/>
          <path d="M18 0 L-16 -7 M10 -12 L-19 -16" stroke="#B61C22" stroke-width="5" stroke-linecap="round"/>
          <rect x="-25" y="4" width="50" height="10" rx="5" fill="url(#feltGreen)"/>
          <circle cx="-31" cy="-2" r="6.5" fill="#F2C94C"/>
        </g>

        <!-- Cozy birch wooden workbench -->
        <rect x="26" y="206" width="348" height="18" rx="6" fill="url(#birchWood)"/>
        <path d="M40 212 L130 212 M210 216 L345 216" stroke="#9B703E" stroke-width="1.2" opacity="0.45"/>
        <rect x="44" y="224" width="312" height="44" rx="4" fill="#8C592C"/>
        <path d="M44 236 L356 236 M44 252 L356 252" stroke="#6A401C" stroke-width="1.4" opacity="0.5"/>
        <!-- Tiny sorted gift parcels on bench -->
        <g filter="url(#tightShadow)">
          <!-- Left: labelled parcel -->
          <rect x="64" y="180" width="38" height="28" rx="4" fill="#FFF8E2"/>
          <rect x="79" y="180" width="8" height="28" fill="url(#feltRed)"/>
          <circle cx="83" cy="179" r="5" fill="url(#matteBrass)"/>
          <!-- Center: grouped mini cubes -->
          <rect x="166" y="185" width="22" height="22" rx="3" fill="url(#feltRed)"/>
          <rect x="191" y="182" width="24" height="25" rx="3" fill="url(#matteBrass)"/>
          <rect x="218" y="187" width="20" height="20" rx="3" fill="#4BA38B"/>
          <!-- Right: paired parcels linked with golden twine -->
          <rect x="278" y="182" width="26" height="25" rx="3" fill="url(#feltGreen)"/>
          <rect x="314" y="184" width="24" height="23" rx="3" fill="#EFA8B8"/>
          <path d="M291 182 Q308 168 326 184" stroke="#F7D12E" stroke-width="2.6" fill="none" stroke-dasharray="3 2"/>
        </g>
        <!-- Tiny glowing brass lantern -->
        <g transform="translate(132, 174)">
          <rect x="0" y="10" width="20" height="22" rx="4" fill="#4D3418"/>
          <rect x="3" y="13" width="14" height="16" rx="2" fill="url(#windowAmber)" filter="url(#warmGlow)"/>
          <path d="M-2 10 L10 3 L22 10 Z" fill="url(#matteBrass)"/>
        </g>
      </g>
    `, 'dio-pine', 'Yêu tinh nhỏ', 'Xưởng phân loại quà', '0 0 400 280', 'diorama-banner'),

    // SLIDE 3: Magical Center Snow Globe + Holly Wreath (square 1:1!)
    snowglobe: () => wrapSvg(`
      <rect width="320" height="320" fill="url(#bgPine)"/>
      ${bokehLights('warm', 3).replace(/\* 4/g, '')}
      <circle cx="60" cy="56" r="16" fill="#FFE69A" opacity="0.28" filter="url(#bokehSoft)"/>
      <circle cx="264" cy="70" r="14" fill="#F6C453" opacity="0.3" filter="url(#bokehSoft)"/>
      <circle cx="48" cy="252" r="12" fill="#FFF0C2" opacity="0.24" filter="url(#bokehSoft)"/>
      <!-- Outer holly wreath ring -->
      <g filter="url(#softShadow)">
        <circle cx="160" cy="148" r="118" fill="none" stroke="#185C37" stroke-width="24" stroke-dasharray="22 6" stroke-linecap="round"/>
        <circle cx="160" cy="148" r="118" fill="none" stroke="#267D4E" stroke-width="14" stroke-dasharray="10 18" stroke-linecap="round"/>
        <!-- Wreath berries & gold pearls -->
        <circle cx="60" cy="86" r="6.5" fill="#C92228"/><circle cx="71" cy="79" r="5" fill="#E0383E"/>
        <circle cx="258" cy="88" r="6.5" fill="#C92228"/><circle cx="248" cy="80" r="5" fill="#E0383E"/>
        <circle cx="52" cy="186" r="6" fill="#F2C94C"/>
        <circle cx="268" cy="186" r="6" fill="#F2C94C"/>
        <circle cx="102" cy="48" r="5.5" fill="#F7D12E"/>
        <circle cx="218" cy="48" r="5.5" fill="#F7D12E"/>
        <!-- Top red velvet bow -->
        <g transform="translate(160, 32)">
          <path d="M-4 4 C-28 -14, -44 -2, -34 14 C-24 22, -10 14, -4 6 Z" fill="url(#feltRed)"/>
          <path d="M4 4 C28 -14, 44 -2, 34 14 C24 22, 10 14, 4 6 Z" fill="url(#feltRed)"/>
          <path d="M-6 8 L-20 34 L-8 28 Z M6 8 L20 34 L8 28 Z" fill="#941216"/>
          <rect x="-9" y="-3" width="18" height="15" rx="5" fill="#8C1014" stroke="#F6E9C8" stroke-width="1.3"/>
        </g>
      </g>
      <!-- Glass dome interior -->
      <clipPath id="globeClip"><circle cx="160" cy="146" r="94"/></clipPath>
      <circle cx="160" cy="146" r="95" fill="#0B3520" stroke="#E8D7B0" stroke-width="2.5"/>
      <g clip-path="url(#globeClip)">
        <rect x="64" y="50" width="192" height="192" fill="url(#bgCrimson)"/>
        <circle cx="118" cy="96" r="28" fill="#FFE8A3" opacity="0.22" filter="url(#bokehSoft)"/>
        <circle cx="206" cy="90" r="20" fill="#F5C353" opacity="0.2" filter="url(#bokehSoft)"/>
        <!-- Cozy snowy village inside globe -->
        <path d="M60 194 Q120 174 176 188 Q224 172 260 192 L260 250 L60 250 Z" fill="url(#cottonSnowFront)"/>
        <!-- Mini felt pine tree -->
        <g transform="translate(110, 128)">
          <rect x="-5" y="48" width="10" height="12" fill="#7D4927"/>
          <path d="M0 0 L24 50 L-24 50 Z" fill="url(#feltGreen)"/>
          <circle cx="-6" cy="28" r="3" fill="#F7D12E"/>
          <circle cx="8" cy="36" r="3" fill="#D92626"/>
          <circle cx="0" cy="0" r="4.5" fill="#F7D12E" filter="url(#warmGlow)"/>
        </g>
        <!-- Mini wooden shopping cart carrying wrapped gifts! -->
        <g transform="translate(152, 138)" class="anim-bob-2">
          <rect x="6" y="4" width="16" height="15" rx="2" fill="url(#feltRed)"/>
          <rect x="20" y="7" width="15" height="12" rx="2" fill="url(#matteBrass)"/>
          <path d="M-8 6 L0 6 L7 29 L38 29 L44 12 L4 12" stroke="#F6EBD0" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          <line x1="17" y1="12" x2="17" y2="29" stroke="#F6EBD0" stroke-width="1.8"/>
          <line x1="29" y1="12" x2="29" y2="29" stroke="#F6EBD0" stroke-width="1.8"/>
          <circle cx="12" cy="36" r="4.5" fill="url(#matteBrass)"/>
          <circle cx="33" cy="36" r="4.5" fill="url(#matteBrass)"/>
        </g>
        <!-- Swirling falling snow inside globe -->
        <g class="globe-snow">
          <circle cx="96" cy="88" r="2.6" fill="#FFFDF4"/>
          <circle cx="136" cy="76" r="2" fill="#FFFDF4" opacity="0.85"/>
          <circle cx="176" cy="84" r="3" fill="#FFFDF4"/>
          <circle cx="212" cy="108" r="2.2" fill="#FFFDF4" opacity="0.9"/>
          <circle cx="144" cy="116" r="2.5" fill="#FFFDF4"/>
          <circle cx="192" cy="126" r="2" fill="#FFFDF4"/>
          <circle cx="88" cy="142" r="2.1" fill="#FFFDF4" opacity="0.75"/>
          <circle cx="228" cy="146" r="2.6" fill="#FFFDF4"/>
        </g>
      </g>
      <!-- Soft frosted glass sheen -->
      <circle cx="160" cy="146" r="94" fill="url(#glassDome)"/>
      <path d="M98 106 A74 74 0 0 1 154 68" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.34" fill="none"/>
      <!-- Carved crimson & brass wooden stand -->
      <g filter="url(#tightShadow)">
        <rect x="96" y="226" width="128" height="14" rx="7" fill="url(#matteBrass)"/>
        <path d="M84 240 L236 240 L246 276 C246 282, 74 282, 74 276 Z" fill="url(#feltRed)"/>
        <rect x="114" y="249" width="92" height="19" rx="4" fill="#FFF8E2" stroke="#C99A3B" stroke-width="1.6"/>
        <text x="160" y="262.5" text-anchor="middle" font-family="'Be Vietnam Pro',sans-serif" font-size="9.5" font-weight="800" fill="#4E2208">AI &amp; DỮ LIỆU</text>
      </g>
    `, 'dio-pine dio-round', '', '', '0 0 320 300', 'diorama-globe'),

    // SLIDE 4: Frosted Gingerbread House with Glowing Private Windows & Brass Padlock
    gingerbread: () => wrapSvg(`
      <rect width="400" height="300" fill="url(#bgCrimson)"/>
      ${bokehLights('warm', 4)}
      ${bottleBrushPines('red')}
      ${fairyWire()}
      ${snowFloor(226)}
      <!-- Gentle rising chimney smoke -->
      <g class="anim-smoke">
        <circle cx="262" cy="70" r="8" fill="#FFF9EC" opacity="0.55"/>
        <circle cx="272" cy="52" r="11" fill="#FFF9EC" opacity="0.38"/>
        <circle cx="264" cy="34" r="13" fill="#FFF9EC" opacity="0.22"/>
      </g>
      <!-- Spiced gingerbread cottage -->
      <g filter="url(#softShadow)">
        <!-- Chimney -->
        <rect x="246" y="80" width="32" height="50" rx="4" fill="url(#feltRed)"/>
        <path d="M240 81 C242 71, 282 71, 284 81 C284 87, 276 89, 262 87 C248 89, 240 87, 240 81 Z" fill="#FFFDF4"/>
        <!-- Walls -->
        <path d="M104 150 L200 66 L296 150 L292 246 L108 246 Z" fill="url(#gingerCookie)" filter="url(#feltTex)"/>
        <!-- Hand-piped icing edge dots -->
        <path d="M114 242 L114 154 M286 242 L286 154" stroke="#FFFDF4" stroke-width="4" stroke-dasharray="1 10" stroke-linecap="round"/>
        <!-- Snow frosted roof -->
        <path d="M78 160 L200 54 L322 160" stroke="#FFFDF5" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" fill="none" filter="url(#tightShadow)"/>
        <path d="M92 164 Q112 174 128 158 Q144 142 158 128 Q174 114 200 68 Q226 114 242 128 Q256 142 272 158 Q288 174 308 164" stroke="#F4EAD2" stroke-width="8" stroke-linecap="round" fill="none"/>
        <!-- Candy gumdrops along roof -->
        <circle cx="116" cy="134" r="7" fill="#C92228"/>
        <circle cx="148" cy="106" r="7" fill="#1E7446"/>
        <circle cx="252" cy="106" r="7" fill="#1E7446"/>
        <circle cx="284" cy="134" r="7" fill="#C92228"/>
        <circle cx="200" cy="56" r="8" fill="url(#matteBrass)"/>
        <!-- Glowing attic window -->
        <circle cx="200" cy="126" r="18" fill="url(#windowAmber)" stroke="#FFFDF4" stroke-width="4.5" filter="url(#warmGlow)"/>
        <line x1="200" y1="108" x2="200" y2="144" stroke="#8C4A1D" stroke-width="2.6"/>
        <line x1="182" y1="126" x2="218" y2="126" stroke="#8C4A1D" stroke-width="2.6"/>
        <!-- Side glowing windows with velvet curtains -->
        <g transform="translate(128, 174)">
          <rect width="34" height="32" rx="5" fill="url(#windowAmber)" stroke="#FFFDF4" stroke-width="3.5" filter="url(#warmGlow)"/>
          <path d="M0 0 L13 0 Q8 16 0 22 Z M34 0 L21 0 Q26 16 34 22 Z" fill="#9E151B"/>
          <line x1="17" y1="0" x2="17" y2="32" stroke="#8C4A1D" stroke-width="2"/>
        </g>
        <g transform="translate(238, 174)">
          <rect width="34" height="32" rx="5" fill="url(#windowAmber)" stroke="#FFFDF4" stroke-width="3.5" filter="url(#warmGlow)"/>
          <path d="M0 0 L13 0 Q8 16 0 22 Z M34 0 L21 0 Q26 16 34 22 Z" fill="#9E151B"/>
          <line x1="17" y1="0" x2="17" y2="32" stroke="#8C4A1D" stroke-width="2"/>
        </g>
        <!-- Arched wooden front door + cute oversized antique brass padlock! -->
        <path d="M174 246 L174 188 C174 170, 226 170, 226 188 L226 246 Z" fill="#633214" stroke="#FFFDF4" stroke-width="4"/>
        <g class="anim-swing" style="transform-origin:200px 206px" filter="url(#tightShadow)">
          <path d="M190 207 L190 198 C190 190, 210 190, 210 198 L210 207" stroke="url(#matteBrass)" stroke-width="5" fill="none" stroke-linecap="round"/>
          <rect x="184" y="206" width="32" height="25" rx="7" fill="url(#matteBrass)"/>
          <circle cx="200" cy="216" r="3.4" fill="#4E2208"/>
          <path d="M198.2 217 L201.8 217 L202.5 225 L197.5 225 Z" fill="#4E2208"/>
        </g>
      </g>
      <!-- Tiny snow-covered stepping stones & holly -->
      <ellipse cx="200" cy="260" rx="22" ry="6" fill="#D4C4A8"/>
      <ellipse cx="192" cy="274" rx="18" ry="5" fill="#C9B798"/>
      <circle cx="118" cy="248" r="6" fill="#C92228"/><circle cx="129" cy="251" r="5" fill="#1E7446"/>
      <circle cx="282" cy="248" r="6" fill="#C92228"/><circle cx="271" cy="251" r="5" fill="#1E7446"/>
    `, 'dio-crimson', 'Nhà bánh gừng', 'Cửa sổ & Ổ khóa riêng tư', '0 0 400 300', 'diorama-43'),

    // SLIDE 7: Cool Sunglasses Snowman Detective + Alert Bell (directly honors PDF p.13!)
    snowman: () => wrapSvg(`
      <rect width="400" height="300" fill="url(#bgPine)"/>
      ${bokehLights('warm', 7)}
      ${bottleBrushPines('green')}
      ${fairyWire()}
      ${snowFloor(228)}
      <g filter="url(#softShadow)">
        <!-- Swinging tiny alert brass bell on wooden signpost -->
        <g transform="translate(292, 112)">
          <rect x="18" y="8" width="12" height="122" rx="4" fill="url(#birchWood)"/>
          <rect x="-26" y="14" width="60" height="10" rx="4" fill="url(#birchWood)"/>
          <g class="anim-bell" style="transform-origin:-8px 24px">
            <line x1="-8" y1="24" x2="-8" y2="38" stroke="#C92228" stroke-width="3"/>
            <path d="M-8 36 C-22 36, -26 48, -28 64 L-33 74 C-34 77, 18 77, 17 74 L12 64 C10 48, 6 36, -8 36 Z" fill="url(#matteBrass)"/>
            <circle cx="-8" cy="78" r="6" fill="#8C5B10"/>
            <!-- Soft alert ring waves -->
            <path d="M-38 48 Q-44 58 -38 68 M22 48 Q28 58 22 68" stroke="#FFE28A" stroke-width="2.8" stroke-linecap="round" fill="none" class="twinkle-bulb"/>
          </g>
        </g>
        <!-- Iconic Cool Sunglasses Snowman (needle-felted cotton wool!) -->
        <g class="anim-bob-2" transform="translate(174, 152)">
          <!-- Body snowball -->
          <circle cx="0" cy="48" r="62" fill="url(#snowBall)" filter="url(#feltTex)"/>
          <!-- Coal felt buttons -->
          <circle cx="0" cy="30" r="5" fill="#23304A"/>
          <circle cx="0" cy="50" r="5" fill="#23304A"/>
          <circle cx="0" cy="70" r="5" fill="#23304A"/>
          <!-- Head snowball -->
          <circle cx="0" cy="-26" r="42" fill="url(#snowBall)" filter="url(#feltTex)"/>
          <!-- Signature curly hair tuft (from PDF p.13!) -->
          <path d="M-14 -68 C-12 -80, -3 -80, -5 -70 C-7 -63, 5 -63, 7 -72 C9 -80, 17 -77, 13 -67" stroke="#22304A" stroke-width="4" stroke-linecap="round" fill="none"/>
          <!-- Left stick arm adjusting shades -->
          <path d="M-54 22 C-66 -4, -56 -24, -36 -30" stroke="#4D2E1A" stroke-width="7" stroke-linecap="round" fill="none"/>
          <!-- Right stick arm holding brass magnifying glass -->
          <path d="M52 24 C74 14, 82 2, 86 -14" stroke="#4D2E1A" stroke-width="7" stroke-linecap="round" fill="none"/>
          <g transform="translate(86, -26) rotate(18)">
            <circle cx="0" cy="-14" r="19" fill="#FFFDF4" fill-opacity="0.28" stroke="url(#matteBrass)" stroke-width="5.5"/>
            <path d="M-9 -22 A12 12 0 0 1 6 -25" stroke="#FFF" stroke-width="2.6" stroke-linecap="round" opacity="0.65" fill="none"/>
            <rect x="-3.5" y="4" width="7" height="22" rx="3.5" fill="#7D4420"/>
          </g>
          <!-- Retro matte navy sunglasses (PDF p.13!) -->
          <rect x="-35" y="-42" width="31" height="22" rx="6" fill="#1C2942"/>
          <rect x="4" y="-42" width="31" height="22" rx="6" fill="#1C2942"/>
          <line x1="-4" y1="-33" x2="4" y2="-33" stroke="#1C2942" stroke-width="5"/>
          <path d="M-28 -26 L-18 -36 M11 -26 L21 -36" stroke="#8BB0E0" stroke-width="2.8" stroke-linecap="round" opacity="0.65"/>
          <!-- Felted carrot nose -->
          <path d="M-2 -18 L-26 -11 L1 -8 Z" fill="#E37B24"/>
          <!-- Rosy cheeks & confident smirk -->
          <ellipse cx="-24" cy="-15" rx="6" ry="3.5" fill="#F29EA3" opacity="0.55"/>
          <ellipse cx="24" cy="-15" rx="6" ry="3.5" fill="#F29EA3" opacity="0.55"/>
          <path d="M6 -8 Q15 -5 20 -11" stroke="#22304A" stroke-width="3.2" stroke-linecap="round" fill="none"/>
          <!-- Knitted crimson bow tie -->
          <path d="M0 11 L-20 0 L-20 22 Z M0 11 L20 0 L20 22 Z" fill="url(#feltRed)"/>
          <circle cx="0" cy="11" r="6" fill="#8C1014"/>
        </g>
      </g>
    `, 'dio-pine', 'Người tuyết thám tử', 'Kiểm tra cảnh báo sai', '0 0 400 280', 'diorama-banner'),

    // SLIDE 8: Carved Wooden Santa Sleigh packed with 4 Case-Study Gift Parcels
    sleigh: () => wrapSvg(`
      <rect width="460" height="200" fill="url(#bgCrimson)"/>
      ${bokehLights('warm', 8)}
      <circle cx="400" cy="48" r="24" fill="#FFF1BD" opacity="0.24" filter="url(#bokehSoft)"/>
      <path d="M-10 158 Q120 130 245 152 Q365 130 470 148 L470 210 L-10 210 Z" fill="url(#cottonSnowFront)"/>
      <!-- Golden stardust trail -->
      <path d="M18 134 Q90 108 168 128" stroke="#F7D12E" stroke-width="3" stroke-dasharray="6 7" fill="none" opacity="0.72"/>
      <!-- Hand-carved crimson & brass wooden sleigh gliding -->
      <g class="anim-glide" transform="translate(112, 30)" filter="url(#softShadow)">
        <!-- Brass runners -->
        <path d="M10 124 L214 124 C236 124, 248 106, 236 90" stroke="url(#matteBrass)" stroke-width="8" stroke-linecap="round" fill="none"/>
        <line x1="54" y1="98" x2="46" y2="124" stroke="url(#matteBrass)" stroke-width="6"/>
        <line x1="118" y1="98" x2="118" y2="124" stroke="url(#matteBrass)" stroke-width="6"/>
        <line x1="178" y1="98" x2="188" y2="124" stroke="url(#matteBrass)" stroke-width="6"/>
        <!-- 4 stacked linen gift parcels (the 4 risk groups!) -->
        <rect x="44" y="22" width="44" height="44" rx="5" fill="url(#feltGreen)" transform="rotate(-7 66 44)"/>
        <rect x="61" y="21" width="9" height="44" fill="#F2C94C" transform="rotate(-7 66 44)"/>
        <rect x="86" y="14" width="48" height="50" rx="5" fill="#FFF8E2" transform="rotate(4 110 39)"/>
        <rect x="106" y="14" width="9" height="50" fill="url(#feltRed)" transform="rotate(4 110 39)"/>
        <rect x="132" y="28" width="42" height="38" rx="5" fill="#4D9E86" transform="rotate(-3 153 47)"/>
        <rect x="148" y="28" width="9" height="38" fill="#FFF8E2" transform="rotate(-3 153 47)"/>
        <rect x="166" y="38" width="32" height="28" rx="4" fill="#F2A4B5" transform="rotate(8 182 52)"/>
        <!-- Sleigh body -->
        <path d="M16 42 C24 92, 40 104, 84 104 L188 104 C214 104, 224 84, 206 70 C188 76, 172 72, 158 62 L58 62 C38 62, 34 42, 16 42 Z" fill="url(#feltRed)" filter="url(#feltTex)"/>
        <path d="M20 45 C36 62, 52 62, 158 62 C172 72, 190 76, 206 70" stroke="url(#matteBrass)" stroke-width="5" stroke-linecap="round" fill="none"/>
        <path d="M52 84 L182 84" stroke="#FFF4D2" stroke-width="2" stroke-dasharray="6 6" opacity="0.7"/>
      </g>
    `, 'dio-crimson', 'Xe trượt tuyết', 'Chuyến quà 4 nhóm ví dụ thật', '0 0 460 190', 'diorama-strip'),

    // SLIDE 9: Cozy Hot Cocoa Mug with Waving Gingerbread Man (directly honors PDF p.13!)
    cocoa: () => wrapSvg(`
      <rect width="400" height="300" fill="url(#bgPine)"/>
      ${bokehLights('warm', 9)}
      ${fairyWire()}
      <!-- Rustic birch tabletop -->
      <path d="M-10 218 L410 218 L410 310 L-10 310 Z" fill="url(#birchWood)"/>
      <path d="M0 244 L400 244 M0 276 L400 276" stroke="#8C5D30" stroke-width="1.5" opacity="0.3"/>
      <!-- Cinnamon stick & star anise -->
      <rect x="44" y="248" width="66" height="12" rx="6" fill="#7D411E" transform="rotate(-14 77 254)"/>
      <rect x="52" y="256" width="60" height="11" rx="5.5" fill="#9A5328" transform="rotate(-4 82 261)"/>
      <!-- Rising animated warm cocoa steam -->
      <g class="anim-smoke" stroke="#FFF9EB" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.52">
        <path d="M168 68 Q154 48 168 30 Q182 14 168 2"/>
        <path d="M214 62 Q228 42 214 24 Q202 10 216 -4"/>
        <path d="M254 74 Q242 56 254 40"/>
      </g>
      <!-- Cozy red matte ceramic mug -->
      <g filter="url(#softShadow)" transform="translate(20, 12)">
        <!-- Handle -->
        <path d="M262 128 C318 128, 318 214, 254 214" stroke="url(#feltRed)" stroke-width="24" stroke-linecap="round" fill="none"/>
        <path d="M264 128 C306 128, 306 206, 256 210" stroke="#DF4B4E" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.3"/>
        <!-- Smiling baked gingerbread cookie peeking out! -->
        <g class="anim-bob-1" transform="translate(148, 96)">
          <path d="M-46 34 C-66 18, -68 0, -52 -6 C-40 -10, -30 4, -22 12 L24 14 C36 2, 48 -10, 60 -2 C70 6, 58 26, 40 36 Z" fill="url(#gingerCookie)" filter="url(#feltTex)"/>
          <circle cx="-4" cy="-16" r="34" fill="url(#gingerCookie)" filter="url(#feltTex)"/>
          <circle cx="-14" cy="-22" r="4.2" fill="#2A1205"/>
          <circle cx="8" cy="-20" r="4.2" fill="#2A1205"/>
          <ellipse cx="-22" cy="-13" rx="5.5" ry="3.2" fill="#E98F92" opacity="0.55"/>
          <ellipse cx="16" cy="-12" rx="5.5" ry="3.2" fill="#E98F92" opacity="0.55"/>
          <path d="M-15 -7 Q-3 5 11 -6" stroke="#FFFDF4" stroke-width="4.2" stroke-linecap="round" fill="none"/>
          <!-- Icing cuffs & cute bow -->
          <path d="M-54 6 Q-46 14 -40 4 M44 8 Q52 16 58 6" stroke="#FFFDF4" stroke-width="3.2" stroke-linecap="round" fill="none"/>
          <path d="M-2 17 L-14 11 L-14 24 Z M-2 17 L10 11 L10 24 Z" fill="#F29DB8"/>
        </g>
        <!-- Cocoa surface -->
        <ellipse cx="176" cy="126" rx="92" ry="22" fill="#4E230E" stroke="#F8F0DC" stroke-width="5"/>
        <!-- Fluffy marshmallows -->
        <rect x="192" y="108" width="24" height="20" rx="6" fill="#FFFDF6" transform="rotate(-9 204 118)"/>
        <rect x="220" y="112" width="22" height="18" rx="5" fill="#F9F2DF" transform="rotate(11 231 121)"/>
        <rect x="206" y="121" width="20" height="14" rx="4" fill="#FFFDF6" transform="rotate(2 216 128)"/>
        <!-- Mug cylinder -->
        <path d="M84 126 C84 220, 114 250, 176 250 C238 250, 268 220, 268 126 C236 144, 116 144, 84 126 Z" fill="url(#feltRed)" filter="url(#feltTex)"/>
        <!-- Painted white tree & snowflakes (from PDF p.13!) -->
        <path d="M176 160 L198 188 L186 188 L204 212 L148 212 L166 188 L154 188 Z" stroke="#FFFDF4" stroke-width="4.5" stroke-linejoin="round" fill="none"/>
        <line x1="176" y1="212" x2="176" y2="226" stroke="#FFFDF4" stroke-width="4.5" stroke-linecap="round"/>
        <g stroke="#FFFDF4" stroke-width="3.2" stroke-linecap="round">
          <path d="M122 174 L122 198 M110 186 L134 186 M114 178 L130 194 M130 178 L114 194"/>
          <path d="M230 174 L230 198 M218 186 L242 186 M222 178 L238 194 M238 178 L222 194"/>
        </g>
        <!-- Kraft paper vintage price tag hanging on mug handle! -->
        <g class="anim-swing" style="transform-origin:295px 175px" transform="translate(284, 176) rotate(12)">
          <line x1="11" y1="0" x2="11" y2="16" stroke="#E8D3A4" stroke-width="2"/>
          <path d="M-2 16 L24 16 L24 52 L-2 52 Z" rx="3" fill="#FFF6DC" stroke="#B88738" stroke-width="1.8"/>
          <circle cx="11" cy="23" r="2.8" fill="#7D4420"/>
          <text x="11" y="42" text-anchor="middle" font-size="14" font-weight="800" fill="#A6181D">%</text>
        </g>
      </g>
    `, 'dio-pine', 'Cốc cacao & Bánh gừng', 'Nhãn giá cá nhân hóa', '0 0 400 290', 'diorama-43'),

    // SLIDE 10: Handcrafted Paper-Cut Winged Christmas Angel with Legal Scroll
    angel: () => wrapSvg(`
      <rect width="400" height="300" fill="url(#bgCrimson)"/>
      ${bokehLights('warm', 10)}
      <circle cx="200" cy="118" r="88" fill="#FFE6A3" opacity="0.16" filter="url(#bokehSoft)"/>
      ${fairyWire()}
      ${snowFloor(232)}
      <g class="anim-bob-2" transform="translate(200, 140)" filter="url(#softShadow)">
        <!-- Gently fluttering layered paper-cut wings -->
        <g class="anim-wing-l" style="transform-origin:-10px 0px">
          <path d="M-12 -14 C-78 -60, -118 -26, -104 20 C-92 50, -48 44, -14 18 Z" fill="#FFF9EA" stroke="#E2CFA6" stroke-width="2"/>
          <path d="M-18 -4 C-64 -34, -88 -12, -78 16 C-68 34, -40 30, -18 14 Z" fill="#F3E5C3"/>
        </g>
        <g class="anim-wing-r" style="transform-origin:10px 0px">
          <path d="M12 -14 C78 -60, 118 -26, 104 20 C92 50, 48 44, 14 18 Z" fill="#FFF9EA" stroke="#E2CFA6" stroke-width="2"/>
          <path d="M18 -4 C64 -34, 88 -12, 78 16 C68 34, 40 30, 18 14 Z" fill="#F3E5C3"/>
        </g>
        <!-- Halo -->
        <ellipse cx="0" cy="-94" rx="28" ry="8" fill="none" stroke="url(#matteBrass)" stroke-width="5.5" filter="url(#warmGlow)"/>
        <!-- Knit pine-green winter robe + cream trim -->
        <path d="M-46 98 L-24 -8 L24 -8 L46 98 Z" fill="url(#feltGreen)" filter="url(#feltTex)"/>
        <path d="M-46 98 L46 98" stroke="#FFFDF4" stroke-width="11" stroke-linecap="round"/>
        <path d="M-38 86 L38 86" stroke="#F2C94C" stroke-width="2.5" stroke-dasharray="5 5"/>
        <!-- Crimson shoulder cape -->
        <path d="M-32 10 C-26 -16, 26 -16, 32 10 Q0 24 -32 10 Z" fill="url(#feltRed)"/>
        <!-- Hair & Head -->
        <circle cx="0" cy="-42" r="32" fill="#8C5324"/>
        <circle cx="0" cy="-38" r="27" fill="url(#skinWarm)"/>
        <path d="M-28 -44 C-22 -72, 22 -72, 28 -44 C14 -56, -14 -56, -28 -44 Z" fill="#C98A3A"/>
        <circle cx="-10" cy="-37" r="3" fill="#3A1C0A"/>
        <circle cx="10" cy="-37" r="3" fill="#3A1C0A"/>
        <ellipse cx="-17" cy="-31" rx="5" ry="3" fill="#EC969C" opacity="0.65"/>
        <ellipse cx="17" cy="-31" rx="5" ry="3" fill="#EC969C" opacity="0.65"/>
        <path d="M-6 -26 Q0 -21 6 -26" stroke="#6E3514" stroke-width="2.2" stroke-linecap="round" fill="none"/>
        <!-- Rolled cream law parchment scroll -->
        <g transform="translate(0, 34) rotate(-6)" filter="url(#tightShadow)">
          <rect x="-42" y="-12" width="84" height="24" rx="10" fill="#FFF8E2" stroke="#C99A3B" stroke-width="2"/>
          <ellipse cx="-40" cy="0" rx="5" ry="11" fill="#E8D4A6" stroke="#C99A3B" stroke-width="1.5"/>
          <rect x="-7" y="-13" width="14" height="26" fill="url(#feltRed)"/>
          <circle cx="0" cy="0" r="6" fill="url(#matteBrass)"/>
        </g>
        <!-- Tiny mittens holding scroll -->
        <circle cx="-26" cy="36" r="9" fill="#FFFDF4"/>
        <circle cx="26" cy="32" r="9" fill="#FFFDF4"/>
      </g>
    `, 'dio-crimson', 'Thiên thần Giáng sinh', 'Bảo vệ quyền dữ liệu', '0 0 400 280', 'diorama-banner'),

    // SLIDE 11: Hand-painted Birch Wood Polar Express Toy Train
    train: () => wrapSvg(`
      <rect width="520" height="160" fill="url(#bgPine)"/>
      ${bokehLights('warm', 11)}
      <!-- Golden headlamp beam -->
      <path d="M402 98 L530 64 L530 138 Z" fill="#FFE8A3" opacity="0.16"/>
      <!-- Snowy track bed -->
      <rect x="0" y="130" width="520" height="32" fill="url(#cottonSnowFront)"/>
      <line x1="0" y1="130" x2="520" y2="130" stroke="#7A4C24" stroke-width="5"/>
      <line x1="0" y1="135" x2="520" y2="135" stroke="#593518" stroke-width="3" stroke-dasharray="12 12"/>
      <!-- Cotton steam puffs -->
      <g class="anim-smoke">
        <circle cx="352" cy="34" r="11" fill="#FFFDF4" opacity="0.72"/>
        <circle cx="326" cy="24" r="14" fill="#FFFDF4" opacity="0.52"/>
        <circle cx="294" cy="19" r="16" fill="#FFFDF4" opacity="0.34"/>
        <circle cx="260" cy="18" r="13" fill="#FFFDF4" opacity="0.2"/>
      </g>
      <!-- Toy carriages & locomotive -->
      <g class="anim-chug" filter="url(#tightShadow)">
        <!-- Carriage 1 -->
        <rect x="36" y="72" width="76" height="44" rx="6" fill="url(#feltRed)"/>
        <rect x="30" y="64" width="88" height="10" rx="4" fill="url(#matteBrass)"/>
        <rect x="49" y="82" width="18" height="16" rx="3" fill="url(#windowAmber)"/>
        <rect x="78" y="82" width="18" height="16" rx="3" fill="url(#windowAmber)"/>
        <circle cx="56" cy="120" r="10" fill="#4E2208" stroke="url(#matteBrass)" stroke-width="3.5"/>
        <circle cx="94" cy="120" r="10" fill="#4E2208" stroke="url(#matteBrass)" stroke-width="3.5"/>
        <rect x="112" y="102" width="18" height="6" fill="url(#matteBrass)"/>
        <!-- Carriage 2 (gift car) -->
        <rect x="130" y="88" width="76" height="28" rx="5" fill="#1C6E42"/>
        <rect x="140" y="66" width="24" height="24" rx="3" fill="#FFF8E2"/>
        <rect x="150" y="66" width="5" height="24" fill="#D42228"/>
        <rect x="168" y="70" width="26" height="20" rx="3" fill="url(#feltRed)"/>
        <rect x="179" y="70" width="5" height="20" fill="#F2C94C"/>
        <circle cx="150" cy="120" r="10" fill="#4E2208" stroke="url(#matteBrass)" stroke-width="3.5"/>
        <circle cx="188" cy="120" r="10" fill="#4E2208" stroke="url(#matteBrass)" stroke-width="3.5"/>
        <rect x="206" y="102" width="18" height="6" fill="url(#matteBrass)"/>
        <!-- Locomotive engine -->
        <rect x="224" y="48" width="66" height="68" rx="6" fill="url(#feltRed)"/>
        <rect x="216" y="40" width="82" height="11" rx="4" fill="url(#matteBrass)"/>
        <rect x="238" y="60" width="38" height="24" rx="4" fill="url(#windowAmber)"/>
        <!-- Boiler -->
        <rect x="290" y="66" width="106" height="50" rx="8" fill="url(#feltGreen)"/>
        <rect x="316" y="66" width="8" height="50" fill="url(#matteBrass)"/>
        <rect x="358" y="66" width="8" height="50" fill="url(#matteBrass)"/>
        <!-- Funnel -->
        <path d="M342 66 L336 42 L368 42 L362 66 Z" fill="#8C1216"/>
        <rect x="333" y="38" width="38" height="7" rx="3" fill="url(#matteBrass)"/>
        <!-- Cowcatcher & Headlamp -->
        <path d="M396 96 L422 124 L396 124 Z" fill="url(#matteBrass)"/>
        <circle cx="399" cy="88" r="8" fill="#FFF2B8" filter="url(#warmGlow)"/>
        <!-- Wheels -->
        <circle cx="256" cy="118" r="14" fill="#4E2208" stroke="url(#matteBrass)" stroke-width="4.5"/>
        <circle cx="316" cy="120" r="11" fill="#4E2208" stroke="url(#matteBrass)" stroke-width="3.8"/>
        <circle cx="364" cy="120" r="11" fill="#4E2208" stroke="url(#matteBrass)" stroke-width="3.8"/>
        <line x1="256" y1="118" x2="364" y2="120" stroke="#F7D12E" stroke-width="3"/>
      </g>
    `, 'dio-pine', 'Đoàn tàu Bắc Cực', '6 chặng quy trình dữ liệu', '0 0 520 156', 'diorama-strip'),

    // SLIDE 12: Golden Hanging Bells & Poinsettia
    bells: () => wrapSvg(`
      <rect width="460" height="170" fill="url(#bgCrimson)"/>
      ${bokehLights('warm', 12)}
      <!-- Pine garland arch across top -->
      <path d="M-10 24 Q115 62 230 30 Q345 62 470 24" stroke="#185C37" stroke-width="24" stroke-linecap="round" fill="none"/>
      <path d="M-10 24 Q115 62 230 30 Q345 62 470 24" stroke="#288252" stroke-width="10" stroke-dasharray="10 14" stroke-linecap="round" fill="none"/>
      <!-- 5 Swaying golden bells (representing the 5 responsible AI principles!) -->
      ${[76, 154, 230, 306, 384].map((x, idx) => `
        <g class="anim-bell" style="transform-origin:${x}px 42px;animation-delay:${(idx * 0.32).toFixed(2)}s" filter="url(#tightShadow)">
          <line x1="${x}" y1="36" x2="${x}" y2="62" stroke="#F2C94C" stroke-width="3"/>
          <path d="M${x} 58 C${x - 18} 58, ${x - 24} 76, ${x - 26} 100 L${x - 32} 114 C${x - 33} 118, ${x + 33} 118, ${x + 32} 114 L${x + 26} 100 C${x + 24} 76, ${x + 18} 58, ${x} 58 Z" fill="url(#matteBrass)"/>
          <circle cx="${x}" cy="121" r="7.5" fill="#8C5B10"/>
          <path d="M${x - 12} 76 C${x - 14} 88, ${x - 16} 96, ${x - 18} 104" stroke="#FFF9E0" stroke-width="3" stroke-linecap="round" opacity="0.55" fill="none"/>
          <path d="M${x} 59 C${x - 14} 46, ${x - 24} 54, ${x - 10} 63 M${x} 59 C${x + 14} 46, ${x + 24} 54, ${x + 10} 63" stroke="#C91D22" stroke-width="6.5" stroke-linecap="round" fill="none"/>
          <circle cx="${x}" cy="59" r="5.5" fill="#8C1014"/>
          <text x="${x}" y="99" text-anchor="middle" font-family="'Fraunces',serif" font-size="18" font-weight="800" fill="#5A2C08">${idx + 1}</text>
        </g>
      `).join('')}
    `, 'dio-crimson', '5 Chuông vàng Giáng sinh', '5 nguyên tắc AI có trách nhiệm', '0 0 460 156', 'diorama-strip'),

    // SLIDE 13: Two Adorable Needle-Felted Christmas Cats (directly honors PDF p.13!)
    cats: () => wrapSvg(`
      <rect width="460" height="190" fill="url(#bgCrimson)"/>
      ${bokehLights('warm', 13)}
      ${fairyWire()}
      <rect x="0" y="148" width="460" height="48" fill="url(#birchWood)"/>
      <!-- Wooden toy blocks labeled 1-2-3-4 -->
      <g filter="url(#tightShadow)" transform="translate(186, 114)">
        <rect x="0" y="14" width="24" height="24" rx="3" fill="#FFF8E2" stroke="#C99A3B" stroke-width="1.5"/>
        <text x="12" y="31" text-anchor="middle" font-size="12" font-weight="800" fill="#A6181D">1</text>
        <rect x="27" y="14" width="24" height="24" rx="3" fill="#FFF8E2" stroke="#C99A3B" stroke-width="1.5"/>
        <text x="39" y="31" text-anchor="middle" font-size="12" font-weight="800" fill="#1A5F3A">2</text>
        <rect x="54" y="14" width="24" height="24" rx="3" fill="#FFF8E2" stroke="#C99A3B" stroke-width="1.5"/>
        <text x="66" y="31" text-anchor="middle" font-size="12" font-weight="800" fill="#A6181D">3</text>
        <rect x="27" y="-12" width="24" height="24" rx="3" fill="url(#matteBrass)"/>
        <text x="39" y="5" text-anchor="middle" font-size="12" font-weight="800" fill="#4E2208">4</text>
      </g>
      <!-- Left: Elf-hood Orange Kitten (PDF p.13!) -->
      <g class="anim-bob-1" transform="translate(114, 108)" filter="url(#softShadow)">
        <path d="M-28 36 C-56 40, -56 12, -36 16" stroke="#DF9D45" stroke-width="12" stroke-linecap="round" fill="none"/>
        <ellipse cx="0" cy="22" rx="34" ry="29" fill="url(#orangeCat)" filter="url(#feltTex)"/>
        <!-- Red scalloped cloak -->
        <path d="M-36 4 C-18 -10, 18 -10, 36 4 L34 18 C22 12, 12 20, 0 14 C-12 20, -22 12, -34 18 Z" fill="url(#feltRed)" stroke="#FFFDF4" stroke-width="2.2"/>
        <!-- Striped twin-ear elf hood -->
        <path d="M-34 -8 C-40 -34, -38 -56, -28 -66 C-14 -58, -4 -44, 0 -36 C4 -44, 14 -58, 28 -66 C38 -56, 40 -34, 34 -8 Z" fill="url(#feltRed)" filter="url(#feltTex)"/>
        <path d="M-36 -40 L-12 -46 L-9 -36 L-37 -29 Z M36 -40 L12 -46 L9 -36 L37 -29 Z" fill="url(#feltGreen)"/>
        <circle cx="-30" cy="-67" r="7.5" fill="#FFFDF4"/>
        <circle cx="30" cy="-67" r="7.5" fill="#FFFDF4"/>
        <ellipse cx="0" cy="-14" rx="26" ry="21" fill="url(#orangeCat)"/>
        <circle cx="-9" cy="-16" r="3.4" fill="#2A1205"/><circle cx="-10" cy="-17" r="1.1" fill="#FFF"/>
        <circle cx="9" cy="-16" r="3.4" fill="#2A1205"/><circle cx="8" cy="-17" r="1.1" fill="#FFF"/>
        <ellipse cx="-16" cy="-11" rx="4.5" ry="2.5" fill="#F29B9F" opacity="0.55"/>
        <ellipse cx="16" cy="-11" rx="4.5" ry="2.5" fill="#F29B9F" opacity="0.55"/>
        <path d="M-4 -9 Q0 -5 4 -9" stroke="#5A2B0E" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      </g>
      <!-- Right: Christmas-Tree-Cape Orange Kitten (PDF p.13!) -->
      <g class="anim-bob-3" transform="translate(344, 108)" filter="url(#softShadow)">
        <path d="M30 34 C58 34, 58 8, 38 12" stroke="#DF9D45" stroke-width="12" stroke-linecap="round" fill="none"/>
        <ellipse cx="0" cy="22" rx="35" ry="29" fill="url(#orangeCat)" filter="url(#feltTex)"/>
        <path d="M-40 10 C-24 -8, 24 -8, 40 10 C32 22, 18 20, 10 13 C4 22, -4 22, -10 13 C-18 20, -32 22, -40 10 Z" fill="url(#feltGreen)" stroke="#FFFDF4" stroke-width="2.2"/>
        <circle cx="-24" cy="9" r="3.2" fill="#F7D12E"/>
        <circle cx="24" cy="9" r="3.2" fill="#E02D2D"/>
        <path d="M-26 -24 L-20 -44 L-6 -30 Z M26 -24 L20 -44 L6 -30 Z" fill="#DF9530"/>
        <ellipse cx="0" cy="-14" rx="28" ry="22" fill="url(#orangeCat)"/>
        <circle cx="-11" cy="-15" r="4.8" fill="#2A1205"/><circle cx="-12.5" cy="-16.8" r="1.6" fill="#FFF"/>
        <circle cx="11" cy="-15" r="4.8" fill="#2A1205"/><circle cx="9.5" cy="-16.8" r="1.6" fill="#FFF"/>
        <path d="M-3 -9 L3 -9 L0 -5 Z" fill="#D9534F"/>
        <!-- Pine tree hat -->
        <path d="M0 -70 L20 -32 L-20 -32 Z" fill="url(#feltGreen)" filter="url(#feltTex)"/>
        <path d="M-10 -48 Q0 -43 10 -48 M-15 -38 Q0 -33 15 -38" stroke="#FFFDF4" stroke-width="2.3" stroke-linecap="round" fill="none"/>
        <circle cx="0" cy="-73" r="6.5" fill="#F7D12E" filter="url(#warmGlow)"/>
      </g>
    `, 'dio-crimson', 'Hai chú Mèo Noel', 'Xưởng quản trị AI', '0 0 460 185', 'diorama-strip'),

    // SLIDE 14: Cozy Glowing Christmas Fireplace & 4 Stockings
    hearth: () => wrapSvg(`
      <rect width="460" height="190" fill="url(#bgCrimson)"/>
      ${bokehLights('warm', 14)}
      <!-- Warm hearth ambient radial glow -->
      <circle cx="230" cy="145" r="128" fill="#FFBC4B" opacity="0.22" filter="url(#bokehSoft)"/>
      <!-- Wooden mantlepiece -->
      <g filter="url(#softShadow)">
        <rect x="86" y="54" width="288" height="136" fill="#7D3B26"/>
        <!-- Subtle matte bricks -->
        <path d="M86 80 L374 80 M86 106 L374 106 M86 132 L374 132 M86 158 L374 158" stroke="#5E2716" stroke-width="2" opacity="0.45"/>
        <!-- Firebox arch -->
        <path d="M158 190 L158 122 C158 92, 302 92, 302 122 L302 190 Z" fill="#260D06"/>
        <!-- Cozy birch logs -->
        <rect x="184" y="168" width="92" height="16" rx="7" fill="#633519"/>
        <rect x="196" y="160" width="68" height="14" rx="6" fill="#7D4622" transform="rotate(-8 230 167)"/>
        <!-- Animated warm hearth flames -->
        <g class="anim-flame" style="transform-origin:230px 168px">
          <path d="M230 108 C258 134, 266 158, 230 172 C194 158, 202 134, 230 108 Z" fill="#F07B22" filter="url(#warmGlow)"/>
          <path d="M210 128 C226 144, 228 162, 210 170 C192 162, 194 144, 210 128 Z" fill="#F5A623"/>
          <path d="M250 130 C264 146, 266 162, 250 170 C234 162, 236 146, 250 130 Z" fill="#F5A623"/>
          <path d="M230 132 C244 148, 246 164, 230 171 C214 164, 216 148, 230 132 Z" fill="#FFF2B2"/>
        </g>
        <!-- Mantle shelf -->
        <rect x="68" y="42" width="324" height="18" rx="5" fill="url(#birchWood)"/>
        <!-- 4 hanging knitted stockings (for 4 members of Nhóm 6!) -->
        ${[112, 146, 314, 348].map((sx, i) => `
          <g class="anim-swing" style="transform-origin:${sx}px 60px;animation-delay:${i * 0.4}s">
            <path d="M${sx - 9} 60 L${sx + 9} 60 L${sx + 9} 96 C${sx + 9} 105, ${sx - 18} 108, ${sx - 18} 98 C${sx - 18} 91, ${sx - 9} 90, ${sx - 9} 84 Z" fill="${i % 2 === 0 ? 'url(#feltRed)' : 'url(#feltGreen)'}"/>
            <rect x="${sx - 11}" y="58" width="22" height="9" rx="3.5" fill="#FFFDF4"/>
          </g>
        `).join('')}
        <!-- Glowing candles on mantle -->
        ${[190, 230, 270].map((cx, i) => {
          const h = i === 1 ? 26 : 18;
          return `
            <rect x="${cx - 8}" y="${42 - h}" width="16" height="${h}" rx="2.5" fill="#FFF8E2"/>
            <path d="M${cx} ${28 - h} C${cx + 5} ${35 - h}, ${cx + 5} ${40 - h}, ${cx} ${41 - h} C${cx - 5} ${40 - h}, ${cx - 5} ${35 - h}, ${cx} ${28 - h} Z" fill="#FFE073" filter="url(#warmGlow)"/>
          `;
        }).join('')}
      </g>
    `, 'dio-crimson', 'Lò sưởi đêm Giáng sinh', 'Ấm áp & Trách nhiệm con người', '0 0 460 185', 'diorama-strip')
  };

  global.NoelDioramas = DIORAMAS;
  global.NOEL_SVG_DEFS = GLOBAL_DEFS;
})(window);
