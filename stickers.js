/* ==========================================================================
   Noel AI Ethics Slides — Animated Christmas SVG Sticker Library
   Faithfully inspired by the user's attached "Tổng Kết Cuối Năm Giáng Sinh" PDF
   (pink-nose waving Santa, red-bow pine tree, cool sunglasses snowman, cocoa
   mug gingerbread buddy, peeking reindeer, poinsettia, holly, elf/tree cats)
   ========================================================================== */
(function (global) {
  'use strict';

  const STICKERS = {
    // Full adorable waving Santa (used for the hopping cursor & progress jumper!)
    santaFull: `<svg viewBox="0 0 100 112" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Waving left arm -->
      <g class="santa-wave-arm" style="transform-origin:30px 66px">
        <path d="M29 66 C18 62, 13 55, 11 49" stroke="#C91D22" stroke-width="14" stroke-linecap="round"/>
        <circle cx="13" cy="51" r="6.5" fill="#FFFDF4"/>
        <circle cx="9" cy="43" r="6.5" fill="#FFD9C6"/>
        <circle cx="4.5" cy="41" r="2.2" fill="#FFD9C6"/>
        <circle cx="7.5" cy="37" r="2.1" fill="#FFD9C6"/>
        <circle cx="11.5" cy="37.5" r="2.1" fill="#FFD9C6"/>
      </g>
      <!-- Right arm -->
      <path d="M71 66 C82 70, 86 76, 87 82" stroke="#C91D22" stroke-width="14" stroke-linecap="round"/>
      <circle cx="86" cy="80" r="6.5" fill="#FFFDF4"/>
      <circle cx="89" cy="86" r="5.5" fill="#FFD9C6"/>
      <!-- Boots & pants -->
      <g class="santa-legs">
        <rect x="33" y="84" width="15" height="14" rx="4" fill="#7D4927"/>
        <rect x="52" y="84" width="15" height="14" rx="4" fill="#7D4927"/>
        <path d="M27 97 C27 93, 31 92, 48 92 L48 104 C48 106, 46 107, 43 107 L30 107 C27 107, 27 102, 27 97Z" fill="#C91D22"/>
        <path d="M73 97 C73 93, 69 92, 52 92 L52 104 C52 106, 54 107, 57 107 L70 107 C73 107, 73 102, 73 97Z" fill="#C91D22"/>
      </g>
      <!-- Plump coat -->
      <path d="M26 68 C26 52, 74 52, 74 68 L77 86 C77 90, 23 90, 23 86 Z" fill="#D42228"/>
      <!-- White coat fur hem -->
      <rect x="21" y="80" width="58" height="10" rx="5" fill="#FFFDF4"/>
      <!-- Belt & brass buckle -->
      <rect x="24" y="71" width="52" height="7.5" rx="2.5" fill="#FFFDF4"/>
      <rect x="42" y="69" width="16" height="11.5" rx="2.5" fill="#9E5A1F"/>
      <rect x="45.5" y="72" width="9" height="5.5" rx="1.2" fill="#FFFDF4"/>
      <!-- Fluffy cloud beard -->
      <circle cx="38" cy="48" r="10.5" fill="#FFFDF4"/>
      <circle cx="62" cy="48" r="10.5" fill="#FFFDF4"/>
      <circle cx="43" cy="56" r="10.5" fill="#FFFDF4"/>
      <circle cx="57" cy="56" r="10.5" fill="#FFFDF4"/>
      <circle cx="50" cy="59" r="11" fill="#FFFDF4"/>
      <!-- Warm face -->
      <ellipse cx="50" cy="40" rx="15" ry="11.5" fill="#FFD9C6"/>
      <!-- Cute eyes -->
      <circle cx="45" cy="36.5" r="2.1" fill="#4E2208"/>
      <circle cx="55" cy="36.5" r="2.1" fill="#4E2208"/>
      <!-- Rosy cheeks -->
      <ellipse cx="39" cy="41.5" rx="3.2" ry="1.8" fill="#F4A3A8" opacity="0.7"/>
      <ellipse cx="61" cy="41.5" rx="3.2" ry="1.8" fill="#F4A3A8" opacity="0.7"/>
      <!-- Iconic oval pink nose (from PDF p.1/4/12!) -->
      <ellipse cx="50" cy="41.5" rx="5.2" ry="3.4" fill="#EA95B2"/>
      <!-- Gentle smile -->
      <path d="M46 47.5 Q50 50.5 54 47.5" stroke="#6E3514" stroke-width="2" stroke-linecap="round"/>
      <!-- Hat -->
      <g class="santa-hat" style="transform-origin:50px 26px">
        <path d="M31 28 C33 10, 62 4, 75 18 C79 22, 81 26, 80 28 C72 24, 65 24, 67 28 Z" fill="#D42228"/>
        <circle cx="80" cy="26" r="6.5" fill="#FFFDF4"/>
        <rect x="29" y="23" width="42" height="10" rx="5" fill="#FFFDF4"/>
      </g>
    </svg>`,

    // Santa smiling face icon
    santaHead: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="24" cy="48" r="11" fill="#FFFDF4"/>
      <circle cx="54" cy="48" r="11" fill="#FFFDF4"/>
      <circle cx="31" cy="58" r="12" fill="#FFFDF4"/>
      <circle cx="47" cy="58" r="12" fill="#FFFDF4"/>
      <circle cx="39" cy="61" r="12" fill="#FFFDF4"/>
      <ellipse cx="39" cy="39" rx="17" ry="13" fill="#FFD9C6"/>
      <circle cx="33.5" cy="36" r="2.3" fill="#4E2208"/>
      <circle cx="44.5" cy="36" r="2.3" fill="#4E2208"/>
      <ellipse cx="39" cy="41.5" rx="5.6" ry="3.7" fill="#EA95B2"/>
      <path d="M35 48 Q39 51 43 48" stroke="#6E3514" stroke-width="2.1" stroke-linecap="round"/>
      <path d="M18 28 C21 8, 54 3, 68 18 C72 22, 74 26, 72 29 C64 25, 57 25, 59 29 Z" fill="#D42228"/>
      <circle cx="71" cy="27" r="6.5" fill="#FFFDF4"/>
      <rect x="16" y="23" width="46" height="11" rx="5.5" fill="#FFFDF4"/>
    </svg>`,

    // Iconic scalloped pine tree with red bows & yellow ornaments (PDF p.1/3/12/13)
    pineTree: `<svg viewBox="0 0 110 128" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M41 102 L69 102 L67 120 C67 122, 43 122, 43 120 Z" fill="#8C522B"/>
      <path d="M55 18 C62 30, 76 34, 75 43 C74 47, 67 48, 67 48 C79 53, 88 61, 86 69 C85 73, 77 74, 77 74 C91 80, 101 90, 98 99 C95 107, 75 107, 55 106 C35 107, 15 107, 12 99 C9 90, 19 80, 33 74 C33 74, 25 73, 24 69 C22 61, 31 53, 43 48 C43 48, 36 47, 35 43 C34 34, 48 30, 55 18Z" fill="#1C6E42"/>
      <!-- Star topper -->
      <path d="M55 2 L59.4 12.2 L70.4 13.1 L62 20.4 L64.5 31.2 L55 25.4 L45.5 31.2 L48 20.4 L39.6 13.1 L50.6 12.2 Z" fill="#F7D12E"/>
      <!-- Yellow baubles -->
      <circle cx="51" cy="43" r="4.5" fill="#F7D12E"/>
      <circle cx="65" cy="56" r="5" fill="#F7D12E"/>
      <circle cx="44" cy="72" r="4.8" fill="#F7D12E"/>
      <circle cx="26" cy="95" r="5.5" fill="#F7D12E"/>
      <circle cx="85" cy="94" r="5.2" fill="#F7D12E"/>
      <!-- Snow dots -->
      <circle cx="61" cy="39" r="2.2" fill="#FFFDF4"/>
      <circle cx="41" cy="55" r="2.6" fill="#FFFDF4"/>
      <circle cx="56" cy="64" r="2.2" fill="#FFFDF4"/>
      <circle cx="63" cy="79" r="2.6" fill="#FFFDF4"/>
      <circle cx="48" cy="92" r="2.8" fill="#FFFDF4"/>
      <circle cx="38" cy="84" r="2" fill="#FFFDF4"/>
      <circle cx="74" cy="68" r="2" fill="#FFFDF4"/>
      <!-- Red bows -->
      <g transform="translate(27,59) rotate(-12)">
        <path d="M9 6 C2 1, 0 9, 8 8 M9 6 C16 1, 18 9, 10 8" stroke="#D92626" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <path d="M8 8 L5 18 M10 8 L14 17" stroke="#D92626" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="9" cy="7" r="2.3" fill="#B81919"/>
      </g>
      <g transform="translate(68,75) rotate(12)">
        <path d="M9 6 C2 1, 0 9, 8 8 M9 6 C16 1, 18 9, 10 8" stroke="#D92626" stroke-width="3.2" fill="none" stroke-linecap="round"/>
        <path d="M8 8 L5 18 M10 8 L14 17" stroke="#D92626" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="9" cy="7" r="2.3" fill="#B81919"/>
      </g>
    </svg>`,

    // Cute cool snowman with sunglasses (PDF p.13!)
    coolSnowman: `<svg viewBox="0 0 90 105" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="45" cy="67" r="30" fill="#F4F7FC"/>
      <circle cx="45" cy="30" r="19" fill="#F4F7FC"/>
      <!-- Curly hair tuft -->
      <path d="M39 11 C40 6, 44 6, 43 10 C42 13, 47 13, 48 9 C49 6, 53 7, 51 11" stroke="#22304A" stroke-width="2" stroke-linecap="round"/>
      <!-- Arms adjusting shades -->
      <path d="M21 51 C16 40, 21 30, 29 28" stroke="#22304A" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M69 51 C74 40, 69 30, 61 28" stroke="#22304A" stroke-width="3.2" stroke-linecap="round"/>
      <!-- Sunglasses -->
      <rect x="28" y="22" width="15" height="11" rx="3" fill="#1E2C47"/>
      <rect x="47" y="22" width="15" height="11" rx="3" fill="#1E2C47"/>
      <path d="M43 26 L47 26" stroke="#1E2C47" stroke-width="2.6"/>
      <path d="M31 29 L36 24 M50 29 L55 24" stroke="#8FB4E8" stroke-width="1.6" stroke-linecap="round"/>
      <!-- Carrot nose -->
      <path d="M44 33 L35 36.5 L45 38 Z" fill="#F08A24"/>
      <!-- Confident smirk -->
      <path d="M48 39 Q52 40 54 37.5" stroke="#22304A" stroke-width="1.8" stroke-linecap="round"/>
      <!-- Red bow tie -->
      <path d="M45 48 L36 43 L36 53 Z M45 48 L54 43 L54 53 Z" fill="#D93025"/>
      <circle cx="45" cy="48" r="2.8" fill="#A61914"/>
      <!-- Coal buttons -->
      <circle cx="45" cy="60" r="2.3" fill="#22304A"/>
      <circle cx="45" cy="69" r="2.3" fill="#22304A"/>
      <circle cx="45" cy="78" r="2.3" fill="#22304A"/>
    </svg>`,

    // Red cocoa mug with smiling gingerbread man & marshmallows (PDF p.13!)
    cocoaMug: `<svg viewBox="0 0 100 92" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Handle -->
      <path d="M77 45 C92 45, 92 71, 75 71" stroke="#D93129" stroke-width="9" stroke-linecap="round" fill="none"/>
      <!-- Gingerbread buddy sitting in cocoa -->
      <g class="ginger-bob">
        <path d="M22 46 C15 41, 14 35, 19 33 C23 32, 26 36, 29 38 L46 39 C51 35, 55 31, 59 34 C62 37, 58 43, 52 47 Z" fill="#D89B4C"/>
        <circle cx="34" cy="27" r="13" fill="#D89B4C"/>
        <circle cx="30" cy="24" r="1.7" fill="#4E2208"/>
        <circle cx="38.5" cy="25" r="1.7" fill="#4E2208"/>
        <path d="M29.5 30 Q34 34 39 30.5" stroke="#FFFDF4" stroke-width="2" stroke-linecap="round"/>
      </g>
      <!-- Mug rim & cocoa -->
      <ellipse cx="47" cy="43" rx="31" ry="8" fill="#522610"/>
      <!-- Marshmallows -->
      <rect x="52" y="37" width="8.5" height="7" rx="2" fill="#FFFDF4" transform="rotate(-6 52 37)"/>
      <rect x="61" y="38.5" width="8" height="6.5" rx="2" fill="#FFFDF4" transform="rotate(8 61 38.5)"/>
      <!-- Mug body -->
      <path d="M16 43 C16 74, 26 84, 47 84 C68 84, 78 74, 78 43 C68 48, 26 48, 16 43 Z" fill="#D93129"/>
      <!-- Little white tree & snowflakes on mug -->
      <path d="M47 54 L54 63 L50 63 L56 71 L38 71 L44 63 L40 63 Z" stroke="#FFFDF4" stroke-width="2.2" stroke-linejoin="round"/>
      <line x1="47" y1="71" x2="47" y2="76" stroke="#FFFDF4" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M28 58 L28 68 M23 63 L33 63 M24.5 59.5 L31.5 66.5 M31.5 59.5 L24.5 66.5" stroke="#FFFDF4" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M66 58 L66 68 M61 63 L71 63 M62.5 59.5 L69.5 66.5 M69.5 59.5 L62.5 66.5" stroke="#FFFDF4" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`,

    // Gingerbread cottage (PDF p.5/13)
    gingerbreadHouse: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="61" y="16" width="12" height="18" rx="2" fill="#B52B27"/>
      <rect x="59" y="13" width="16" height="6" rx="3" fill="#FFFDF4"/>
      <path d="M18 46 L48 18 L78 46 L76 80 L20 80 Z" fill="#8C4F20"/>
      <!-- Snow frosted roof -->
      <path d="M11 49 L48 14 L85 49" stroke="#FFFDF4" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M14 52 C19 56, 24 51, 29 53 C34 55, 39 50, 48 22 C57 50, 62 55, 67 53 C72 51, 77 56, 82 52" stroke="#D93025" stroke-width="2.2" stroke-dasharray="3 5" stroke-linecap="round"/>
      <!-- Door & glowing window -->
      <path d="M40 80 L40 62 C40 57, 56 57, 56 62 L56 80 Z" fill="#FDE6B1" stroke="#FFFDF4" stroke-width="2.6"/>
      <circle cx="52" cy="70" r="1.8" fill="#8C4F20"/>
      <rect x="41" y="38" width="14" height="12" rx="2" fill="#FDE6B1" stroke="#FFFDF4" stroke-width="2.2"/>
      <line x1="48" y1="38" x2="48" y2="50" stroke="#8C4F20" stroke-width="1.8"/>
      <line x1="41" y1="44" x2="55" y2="44" stroke="#8C4F20" stroke-width="1.8"/>
      <!-- Candy gumdrops -->
      <circle cx="28" cy="65" r="4.5" fill="#D93025"/>
      <circle cx="68" cy="65" r="4.5" fill="#217848"/>
      <path d="M16 81 Q32 76 48 81 Q64 86 80 81" stroke="#FFFDF4" stroke-width="5" stroke-linecap="round"/>
    </svg>`,

    // Smiling gingerbread cookie (PDF p.5)
    gingerbreadMan: `<svg viewBox="0 0 80 90" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M16 40 C10 40, 10 51, 17 51 L29 51 L25 76 C24 83, 35 84, 37 77 L40 64 L43 77 C45 84, 56 83, 55 76 L51 51 L63 51 C70 51, 70 40, 64 40 L51 40 C51 34, 29 34, 29 40 Z" fill="#9E5624"/>
      <circle cx="40" cy="24" r="14.5" fill="#9E5624"/>
      <circle cx="35" cy="21" r="2" fill="#FFFDF4"/>
      <circle cx="45" cy="21" r="2" fill="#FFFDF4"/>
      <path d="M35 28 Q40 32.5 45 28" stroke="#FFFDF4" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Pink bow tie -->
      <path d="M40 39 L33 35 L33 43 Z M40 39 L47 35 L47 43 Z" fill="#F29DB8"/>
      <circle cx="40" cy="49" r="2.2" fill="#F7D12E"/>
      <circle cx="40" cy="57" r="2.2" fill="#F7D12E"/>
      <!-- Icing cuffs -->
      <path d="M18 41 Q16 45.5 18 50" stroke="#FFFDF4" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M62 41 Q64 45.5 62 50" stroke="#FFFDF4" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,

    // Peeking reindeer with pink antlers & rosy nose (PDF p.5!)
    reindeer: `<svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Pink playful antlers -->
      <path d="M31 31 L27 12 M28 19 L19 17 M29 25 L22 25" stroke="#EC8AA8" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M57 31 L61 12 M60 19 L69 17 M59 25 L66 25" stroke="#EC8AA8" stroke-width="5.5" stroke-linecap="round"/>
      <!-- Ears -->
      <ellipse cx="21" cy="36" rx="9" ry="5" transform="rotate(20 21 36)" fill="#8B5125"/>
      <ellipse cx="67" cy="36" rx="9" ry="5" transform="rotate(-20 67 36)" fill="#8B5125"/>
      <!-- Head -->
      <path d="M23 43 C23 28, 65 28, 65 43 C68 62, 62 76, 44 76 C26 76, 20 62, 23 43Z" fill="#8B5125"/>
      <!-- Eyes -->
      <circle cx="37" cy="48" r="4.2" fill="#FFFDF4"/>
      <circle cx="51" cy="48" r="4.2" fill="#FFFDF4"/>
      <circle cx="38" cy="48.5" r="2.2" fill="#2A1205"/>
      <circle cx="50" cy="48.5" r="2.2" fill="#2A1205"/>
      <!-- Red nose -->
      <ellipse cx="44" cy="60" rx="8.5" ry="6.8" fill="#E02D2D"/>
      <ellipse cx="41.5" cy="57.5" rx="2.5" ry="1.4" fill="#F8A1A1" opacity="0.7"/>
    </svg>`,

    // Christmas Red Bow with white trim (PDF p.4 & p.9!)
    redBow: `<svg viewBox="0 0 104 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M44 34 L22 65 L35 58 L41 67 L50 38 Z" fill="#C91D22"/>
      <path d="M60 34 L82 65 L69 58 L63 67 L54 38 Z" fill="#C91D22"/>
      <path d="M26 59 L35 54 L40 61" stroke="#FFFDF4" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M78 59 L69 54 L64 61" stroke="#FFFDF4" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M48 29 C30 12, 10 8, 8 19 C6 33, 21 44, 48 36 Z" fill="#D92626"/>
      <path d="M56 29 C74 12, 94 8, 96 19 C98 33, 83 44, 56 36 Z" fill="#D92626"/>
      <path d="M11 22 C20 27, 32 30, 44 31" stroke="#FFFDF4" stroke-width="2" stroke-linecap="round" opacity="0.88"/>
      <path d="M93 22 C84 27, 72 30, 60 31" stroke="#FFFDF4" stroke-width="2" stroke-linecap="round" opacity="0.88"/>
      <rect x="44" y="23" width="16" height="17" rx="4.5" fill="#B5171C" stroke="#FFFDF4" stroke-width="2"/>
    </svg>`,

    // Holly corner leaves + 3 red berries (PDF p.11!)
    hollyCorner: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M42 56 C24 44, 15 26, 26 8 C34 18, 42 18, 47 12 C48 26, 56 30, 56 46 Z" fill="#1C6B3F"/>
      <path d="M42 56 L30 22" stroke="#FFFDF4" stroke-width="1.8" stroke-linecap="round" opacity="0.7"/>
      <path d="M48 62 C32 70, 14 70, 4 56 C14 52, 16 44, 12 38 C26 42, 34 40, 48 54 Z" fill="#165833"/>
      <path d="M52 60 C68 62, 82 58, 90 42 C78 42, 74 34, 76 26 C64 34, 58 38, 48 52 Z" fill="#1F7545"/>
      <circle cx="48" cy="54" r="12" fill="#D92626"/>
      <circle cx="31" cy="70" r="13" fill="#C91D22"/>
      <circle cx="62" cy="73" r="13.5" fill="#D92626"/>
      <path d="M23 68 A6 6 0 0 1 28 62" stroke="#FFFDF4" stroke-width="2.2" stroke-linecap="round" opacity="0.75"/>
      <path d="M68 66 A6 6 0 0 1 71 73" stroke="#FFFDF4" stroke-width="2.2" stroke-linecap="round" opacity="0.75"/>
    </svg>`,

    // Poinsettia flower (PDF p.13!)
    poinsettia: `<svg viewBox="0 0 92 86" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M44 43 C24 36, 12 20, 14 8 C26 12, 39 21, 46 39 Z" fill="#6BB69E"/>
      <path d="M48 43 C66 30, 78 26, 88 30 C82 42, 69 50, 50 47 Z" fill="#6BB69E"/>
      <path d="M46 43 C38 22, 41 10, 48 4 C54 14, 56 27, 49 43 Z" fill="#B51B20"/>
      <path d="M46 43 C28 32, 14 34, 6 42 C17 48, 30 50, 46 46 Z" fill="#D4242A"/>
      <path d="M46 43 C66 36, 76 42, 82 52 C68 56, 56 54, 46 46 Z" fill="#C61E24"/>
      <path d="M46 45 C32 58, 25 69, 26 80 C38 74, 45 62, 47 47 Z" fill="#D4242A"/>
      <path d="M48 45 C58 59, 60 71, 56 82 C47 74, 45 62, 46 47 Z" fill="#B51B20"/>
      <circle cx="46" cy="44" r="3" fill="#FFFDF4"/>
      <circle cx="41.5" cy="43" r="1.9" fill="#F7D12E"/>
      <circle cx="50.5" cy="43" r="1.9" fill="#F7D12E"/>
      <circle cx="46" cy="39.5" r="1.9" fill="#F7D12E"/>
      <circle cx="46" cy="48.5" r="1.9" fill="#F7D12E"/>
    </svg>`,

    // Cute Christmas wreath (PDF p.13!)
    wreath: `<svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="44" cy="42" r="24" stroke="#1E7446" stroke-width="15" stroke-dasharray="12 3" stroke-linecap="round"/>
      <circle cx="44" cy="42" r="24" stroke="#288A56" stroke-width="9" stroke-dasharray="4 10" stroke-linecap="round"/>
      <circle cx="28" cy="28" r="3.4" fill="#F7D12E"/>
      <circle cx="62" cy="31" r="3.4" fill="#E84B4B"/>
      <circle cx="63" cy="52" r="3.2" fill="#F7D12E"/>
      <circle cx="24" cy="49" r="3.2" fill="#F5A7B8"/>
      <circle cx="44" cy="18" r="3.2" fill="#FFFDF4"/>
      <g transform="translate(27,54)">
        <path d="M17 10 C6 2, 1 13, 14 13 M17 10 C28 2, 33 13, 20 13" stroke="#D92626" stroke-width="5" stroke-linecap="round" fill="none"/>
        <path d="M14 13 L9 27 M20 13 L25 27" stroke="#D92626" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="17" cy="11" r="4" fill="#B5171C"/>
      </g>
    </svg>`,

    // Adorable orange cat in Christmas tree cape & hat (PDF p.13!)
    treeCat: `<svg viewBox="0 0 92 98" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Tail -->
      <path d="M23 76 C8 76, 6 58, 17 58" stroke="#EFA12E" stroke-width="7" stroke-linecap="round" fill="none"/>
      <!-- Body -->
      <ellipse cx="48" cy="70" rx="23" ry="19" fill="#F4A832"/>
      <!-- Green tree cape -->
      <path d="M20 62 C30 50, 66 50, 76 62 C71 71, 61 69, 55 64 C51 71, 45 71, 41 64 C35 69, 25 71, 20 62Z" fill="#1C6E42" stroke="#FFFDF4" stroke-width="1.6"/>
      <circle cx="31" cy="61" r="2" fill="#F7D12E"/>
      <circle cx="65" cy="61" r="2" fill="#D92626"/>
      <!-- Ears & Head -->
      <path d="M30 39 L34 25 L43 35 Z" fill="#F4A832"/>
      <path d="M66 39 L62 25 L53 35 Z" fill="#F4A832"/>
      <ellipse cx="48" cy="45" rx="19" ry="14.5" fill="#F7B844"/>
      <circle cx="40.5" cy="44" r="3.4" fill="#2A1205"/>
      <circle cx="55.5" cy="44" r="3.4" fill="#2A1205"/>
      <circle cx="39.5" cy="43" r="1.2" fill="#FFFDF4"/>
      <circle cx="54.5" cy="43" r="1.2" fill="#FFFDF4"/>
      <path d="M46 48 L50 48 L48 50.5 Z" fill="#D9534F"/>
      <!-- Tiny paws -->
      <ellipse cx="40" cy="88" rx="6" ry="3.5" fill="#D96B27"/>
      <ellipse cx="56" cy="88" rx="6" ry="3.5" fill="#D96B27"/>
      <!-- Pine tree hat -->
      <path d="M48 9 L60 32 L36 32 Z" fill="#1C6E42"/>
      <path d="M42 22 Q48 25 54 22 M39 28 Q48 31 57 28" stroke="#FFFDF4" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M48 2 L49.8 6.4 L54.5 6.8 L50.9 9.8 L52 14.3 L48 11.9 L44 14.3 L45.1 9.8 L41.5 6.8 L46.2 6.4 Z" fill="#F7D12E"/>
    </svg>`,

    // Adorable orange cat in red-green elf hood (PDF p.13!)
    elfCat: `<svg viewBox="0 0 92 98" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M26 80 C10 83, 10 66, 21 67" stroke="#E9B872" stroke-width="7" stroke-linecap="round" fill="none"/>
      <ellipse cx="48" cy="70" rx="22" ry="19" fill="#E9B872"/>
      <!-- Red scalloped cloak -->
      <path d="M23 58 C34 49, 62 49, 73 58 L71 67 C63 63, 56 68, 48 64 C40 68, 33 63, 25 67 Z" fill="#D92626" stroke="#FFFDF4" stroke-width="1.6"/>
      <!-- Twin-ear elf hood -->
      <path d="M24 50 C20 34, 21 18, 28 12 C37 16, 44 26, 48 32 C52 26, 59 16, 68 12 C75 18, 76 34, 72 50 Z" fill="#D92626"/>
      <path d="M24 28 L39 23 L42 30 L23 36 Z M72 28 L57 23 L54 30 L73 36 Z" fill="#1C6E42"/>
      <circle cx="26" cy="11" r="5" fill="#FFFDF4"/>
      <circle cx="70" cy="11" r="5" fill="#FFFDF4"/>
      <ellipse cx="48" cy="45" rx="16" ry="13.5" fill="#E9B872"/>
      <circle cx="42" cy="43" r="2.2" fill="#4E2208"/>
      <circle cx="54" cy="43" r="2.2" fill="#4E2208"/>
      <path d="M46 47.5 Q48 49.5 50 47.5" stroke="#8C4A20" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M48 60 L44 68 M48 60 L52 68" stroke="#1C6E42" stroke-width="2" stroke-linecap="round"/>
    </svg>`,

    // Stacked gifts (PDF p.13!)
    gifts: `<svg viewBox="0 0 92 78" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="29" cy="19" r="9" fill="#5DB29B"/>
      <circle cx="43" cy="19" r="9" fill="#5DB29B"/>
      <rect x="10" y="25" width="52" height="45" rx="4" fill="#1B6652"/>
      <rect x="8" y="22" width="56" height="12" rx="3" fill="#5DB29B"/>
      <rect x="30" y="22" width="12" height="48" fill="#E64B4B"/>
      <rect x="49" y="40" width="34" height="30" rx="3.5" fill="#F29DB0"/>
      <rect x="47" y="37" width="38" height="9" rx="2.5" fill="#F6B4C2"/>
      <rect x="62" y="37" width="8" height="33" fill="#D92E2E"/>
    </svg>`,

    // Striped red ornament bauble (PDF p.13!)
    bauble: `<svg viewBox="0 0 76 88" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="31" y="12" width="14" height="10" rx="2" fill="#D9A438"/>
      <circle cx="38" cy="9" r="4.5" stroke="#D9A438" stroke-width="2.5"/>
      <circle cx="38" cy="52" r="29" fill="#D42228"/>
      <path d="M10 46 Q38 56 66 46 L65 62 Q38 72 11 62 Z" fill="#FFFDF4"/>
      <circle cx="24" cy="57" r="3" fill="#D42228"/>
      <circle cx="38" cy="60" r="3" fill="#D42228"/>
      <circle cx="52" cy="57" r="3" fill="#D42228"/>
      <path d="M22 28 L12 19 M26 25 L23 15 M54 28 L64 19 M50 25 L53 15" stroke="#6BB69E" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,

    // Mini station icons for the 16-station chapter progress track
    elf: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M13 36 L6 31 L14 43 Z M51 36 L58 31 L50 43 Z" fill="#FFD9C6"/>
      <circle cx="32" cy="39" r="15" fill="#FFD9C6"/>
      <circle cx="26.5" cy="38" r="2.2" fill="#4E2208"/>
      <circle cx="37.5" cy="38" r="2.2" fill="#4E2208"/>
      <ellipse cx="22" cy="42" rx="3" ry="1.8" fill="#F4A3A8"/>
      <ellipse cx="42" cy="42" rx="3" ry="1.8" fill="#F4A3A8"/>
      <path d="M28 45 Q32 48.5 36 45" stroke="#6E3514" stroke-width="2" stroke-linecap="round"/>
      <path d="M15 31 C18 14, 34 6, 48 14 L54 19 C46 19, 44 26, 49 31 Z" fill="#1C6E42"/>
      <path d="M13 29 L22 33 L32 28 L42 33 L51 29 L48 24 L16 24 Z" fill="#D92626"/>
      <circle cx="54" cy="19" r="4.5" fill="#F7D12E"/>
    </svg>`,

    sleigh: `<svg viewBox="0 0 72 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M8 46 L56 46 C64 46, 68 40, 64 34" stroke="#E4B43C" stroke-width="4" stroke-linecap="round"/>
      <line x1="20" y1="36" x2="18" y2="46" stroke="#E4B43C" stroke-width="3.2"/>
      <line x1="46" y1="36" x2="48" y2="46" stroke="#E4B43C" stroke-width="3.2"/>
      <rect x="20" y="11" width="14" height="14" rx="2" fill="#1C6E42"/>
      <rect x="33" y="15" width="13" height="12" rx="2" fill="#F7D12E"/>
      <path d="M10 18 C12 34, 16 38, 30 38 L52 38 C59 38, 62 31, 56 26 C50 28, 45 27, 41 24 L19 24 C15 24, 14 18, 10 18Z" fill="#D42228"/>
      <path d="M11 19 C15 24, 21 24, 41 24 C45 27, 51 28, 56 26" stroke="#F7D12E" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`,

    angel: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="32" cy="10" rx="10" ry="3.4" stroke="#F7D12E" stroke-width="3"/>
      <path d="M27 36 C11 24, 4 30, 8 42 C11 49, 20 48, 27 42 Z" fill="#FFFDF4"/>
      <path d="M37 36 C53 24, 60 30, 56 42 C53 49, 44 48, 37 42 Z" fill="#FFFDF4"/>
      <path d="M22 57 L27 36 L37 36 L42 57 Z" fill="#D92626"/>
      <path d="M22 57 L42 57" stroke="#F7D12E" stroke-width="3" stroke-linecap="round"/>
      <circle cx="32" cy="26" r="10.5" fill="#FFD9C6"/>
      <path d="M21 25 C22 15, 42 15, 43 25 C38 20, 26 20, 21 25 Z" fill="#D9A438"/>
      <circle cx="28.5" cy="26" r="1.6" fill="#4E2208"/>
      <circle cx="35.5" cy="26" r="1.6" fill="#4E2208"/>
      <path d="M29.5 30 Q32 32 34.5 30" stroke="#6E3514" stroke-width="1.6" stroke-linecap="round"/>
    </svg>`,

    train: `<svg viewBox="0 0 72 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="52" cy="11" r="4.5" fill="#FFFDF4" opacity="0.9"/>
      <circle cx="44" cy="8" r="3.5" fill="#FFFDF4" opacity="0.7"/>
      <rect x="47" y="16" width="9" height="12" rx="1.5" fill="#1C6E42"/>
      <rect x="12" y="17" width="22" height="24" rx="2.5" fill="#D42228"/>
      <rect x="10" y="13" width="26" height="5" rx="2" fill="#E4B43C"/>
      <rect x="17" y="22" width="11" height="9" rx="1.5" fill="#FFF2B8"/>
      <rect x="33" y="24" width="25" height="17" rx="3" fill="#1C6E42"/>
      <path d="M58 34 L66 42 L58 42 Z" fill="#E4B43C"/>
      <circle cx="22" cy="43" r="6.5" fill="#4E2208" stroke="#E4B43C" stroke-width="2.5"/>
      <circle cx="40" cy="44" r="5" fill="#4E2208" stroke="#E4B43C" stroke-width="2.2"/>
      <circle cx="52" cy="44" r="5" fill="#4E2208" stroke="#E4B43C" stroke-width="2.2"/>
    </svg>`,

    bell: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="32" cy="51" r="5.5" fill="#B8821D"/>
      <path d="M32 14 C21 14, 17 24, 16 36 L11 46 C10 48, 12 50, 15 50 L49 50 C52 50, 54 48, 53 46 L48 36 C47 24, 43 14, 32 14 Z" fill="#F2C94C"/>
      <path d="M23 23 C21 29, 20 35, 19 41" stroke="#FFFDF4" stroke-width="2.6" stroke-linecap="round" opacity="0.65"/>
      <path d="M32 15 C24 8, 17 13, 25 18 M32 15 C40 8, 47 13, 39 18" stroke="#D92626" stroke-width="4" stroke-linecap="round" fill="none"/>
      <circle cx="32" cy="15" r="3.5" fill="#A61914"/>
    </svg>`,

    candle: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M32 6 C38 14, 39 20, 32 24 C25 20, 26 14, 32 6 Z" fill="#F7D12E"/>
      <path d="M32 12 C35 16, 35 20, 32 22 C29 20, 29 16, 32 12 Z" fill="#FFFDF4"/>
      <rect x="22" y="25" width="20" height="27" rx="3" fill="#FFF8E2"/>
      <path d="M22 28 Q27 33 30 27 Q35 35 42 29" stroke="#F0DFB0" stroke-width="3" stroke-linecap="round"/>
      <rect x="13" y="50" width="38" height="7" rx="3.5" fill="#D9A438"/>
      <circle cx="20" cy="49" r="3.2" fill="#D92626"/>
      <circle cx="44" cy="49" r="3.2" fill="#1C6E42"/>
    </svg>`,

    scroll: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="14" y="14" width="36" height="38" rx="4" fill="#FFF8E2" stroke="#C99A3B" stroke-width="2.5"/>
      <rect x="10" y="10" width="44" height="9" rx="4.5" fill="#E4B43C"/>
      <rect x="10" y="46" width="44" height="9" rx="4.5" fill="#E4B43C"/>
      <line x1="22" y1="26" x2="42" y2="26" stroke="#8C4F20" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="22" y1="33" x2="42" y2="33" stroke="#8C4F20" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="22" y1="40" x2="35" y2="40" stroke="#8C4F20" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="43" cy="41" r="4.5" fill="#D42228"/>
    </svg>`,

    // Vintage 8-point gold star (PDF p.1 & p.6!)
    star8: `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M16 1 L18.7 10.6 L26.6 5.4 L21.4 13.3 L31 16 L21.4 18.7 L26.6 26.6 L18.7 21.4 L16 31 L13.3 21.4 L5.4 26.6 L10.6 18.7 L1 16 L10.6 13.3 L5.4 5.4 L13.3 10.6 Z" fill="#D8A73A"/>
    </svg>`,

    // Sparkler wand (PDF p.6!)
    sparkler: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="12" y1="68" x2="44" y2="36" stroke="#1E6B52" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M44 6 L48 27 L64 12 L52 31 L74 28 L53 38 L71 52 L50 43 L54 65 L43 45 L30 62 L38 42 L16 44 L36 35 L20 20 L40 29 Z" fill="#F8C8D4"/>
      <path d="M44 22 L47 32 L57 32 L49 38 L52 48 L44 42 L36 48 L39 38 L31 32 L41 32 Z" fill="#FFFDF4"/>
    </svg>`,

    // Cookies pair (PDF p.5!)
    cookiePair: `<svg viewBox="0 0 88 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M27 45 C12 35, 8 22, 16 15 C22 10, 27 16, 27 19 C27 16, 32 10, 38 15 C46 22, 42 35, 27 45 Z" fill="#9E5624" stroke="#FFFDF4" stroke-width="2.5"/>
      <path d="M27 37 C19 31, 16 24, 21 20 C24 18, 27 21, 27 23 C27 21, 30 18, 33 20 C38 24, 35 31, 27 37 Z" stroke="#FFFDF4" stroke-width="1.6"/>
      <path d="M62 18 L66.5 29 L78 30 L69 37.5 L72 49 L62 43 L52 49 L55 37.5 L46 30 L57.5 29 Z" fill="#9E5624" stroke="#FFFDF4" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="62" cy="35" r="3" fill="#FFFDF4"/>
    </svg>`,

    // Santa sleigh flying silhouette for cinematic wipe transition!
    sleighSilhouette: `<svg viewBox="0 0 320 90" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Golden stardust ribbon -->
      <path d="M6 62 Q90 36 165 54 Q230 68 300 32" stroke="#F7D12E" stroke-width="2.5" stroke-dasharray="6 6" opacity="0.8"/>
      <!-- Reins -->
      <path d="M110 42 Q165 36 225 41" stroke="#F7D12E" stroke-width="1.6" opacity="0.85"/>
      <!-- Sleigh -->
      <g transform="translate(36, 22)">
        <path d="M6 48 L66 48 C76 48, 82 40, 77 32" stroke="#F2C94C" stroke-width="4" stroke-linecap="round"/>
        <path d="M10 18 C12 36, 18 40, 36 40 L60 40 C68 40, 72 32, 65 26 L22 26 C16 26, 15 18, 10 18Z" fill="#D42228"/>
        <circle cx="44" cy="18" r="7" fill="#FFD9C6"/>
        <path d="M36 14 C39 5, 51 5, 55 12" fill="#D42228"/>
        <circle cx="55" cy="12" r="2.8" fill="#FFFDF4"/>
        <rect x="20" y="14" width="14" height="12" rx="2" fill="#1C6E42"/>
      </g>
      <!-- Two bounding reindeer -->
      <g transform="translate(168, 22)">
        <ellipse cx="26" cy="28" rx="16" ry="8" fill="#8B5125"/>
        <path d="M37 24 L45 14 L52 16 L46 25 Z" fill="#8B5125"/>
        <path d="M43 13 L40 4 M46 13 L50 5" stroke="#EC8AA8" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M16 33 L8 46 M22 34 L19 48 M34 33 L44 44 M38 31 L50 38" stroke="#8B5125" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="52" cy="16" r="2.4" fill="#E02D2D"/>
      </g>
      <g transform="translate(232, 16)">
        <ellipse cx="26" cy="28" rx="16" ry="8" fill="#9E5E2D"/>
        <path d="M37 24 L45 14 L53 16 L46 25 Z" fill="#9E5E2D"/>
        <path d="M43 13 L40 3 M46 13 L51 4" stroke="#EC8AA8" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M16 33 L8 46 M22 34 L19 48 M34 33 L44 44 M38 31 L50 38" stroke="#9E5E2D" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="53.5" cy="16" r="3.4" fill="#FF3B3B"/>
      </g>
    </svg>`
  };

  global.NoelStickers = STICKERS;
})(window);
