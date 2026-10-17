// The app icon, drawn as vector art (SVG) and rendered with Edge.
// Needs: npm install playwright-core   (uses the installed Microsoft Edge)
// Usage: node tools/make-icon.js icon-master.png        (full icon)
//        node tools/make-icon.js icon-maskable.png 0.8  (smaller artwork for Android's round mask)
// Then resize icon-master.png to icons/icon-512.png, icon-192.png, apple-touch-icon.png (180) and favicon-32.png.

const { chromium } = require('playwright-core');
const out = process.argv[2], fg = +(process.argv[3] || 1);
const INK = '#2a0a3d';

function rays() {
  let s = '';
  for (let i = 0; i < 24; i += 2) {
    const a1 = i * Math.PI / 12, a2 = (i + 1) * Math.PI / 12, R = 1100, cx = 512, cy = 470;
    s += `<polygon points="${cx},${cy} ${cx + R * Math.cos(a1)},${cy + R * Math.sin(a1)} ${cx + R * Math.cos(a2)},${cy + R * Math.sin(a2)}"/>`;
  }
  return s;
}
function cord() { // curly cord from the handset down to the base
  let d = '', x0 = 318, y0 = 520, x1 = 250, y1 = 760, loops = 6;
  for (let i = 0; i <= loops * 12; i++) {
    const t = i / (loops * 12), a = t * loops * Math.PI * 2;
    const x = x0 + (x1 - x0) * t + Math.cos(a) * 24, y = y0 + (y1 - y0) * t + Math.sin(a) * 14;
    d += `${i ? ' L' : 'M'} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}
function dialHoles() {
  let s = '';
  for (let i = 0; i < 10; i++) {
    const a = (-60 + i * 30) * Math.PI / 180;
    s += `<circle cx="${(512 + Math.cos(a) * 60).toFixed(1)}" cy="${(712 + Math.sin(a) * 60).toFixed(1)}" r="14" fill="${INK}" opacity=".85"/>`;
  }
  return s;
}
function coil() { // the curly phone cord
  let d = 'M 235 95', x0 = 235, y0 = 95, x1 = 360, y1 = 330, loops = 7;
  for (let i = 1; i <= loops * 12; i++) {
    const t = i / (loops * 12), a = t * loops * Math.PI * 2;
    const x = x0 + (x1 - x0) * t + Math.cos(a) * 26, y = y0 + (y1 - y0) * t + Math.sin(a) * 26;
    d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}
function vein(cx, cy, r) { // anime "anger vein" mark
  let s = '';
  for (const rot of [0, 90, 180, 270]) {
    const d = `M ${r * .35} ${-r} Q ${r * .35} ${-r * .35} ${r} ${-r * .35}`;
    s += `<path d="${d}" transform="translate(${cx} ${cy}) rotate(${rot})" stroke="${INK}" stroke-width="58" fill="none" stroke-linecap="round"/>`;
    s += `<path d="${d}" transform="translate(${cx} ${cy}) rotate(${rot})" stroke="#ff2e4d" stroke-width="30" fill="none" stroke-linecap="round"/>`;
  }
  return s;
}
const sparkle = (x, y, r, c) => `<path d="M ${x} ${y - r} Q ${x} ${y} ${x + r} ${y} Q ${x} ${y} ${x} ${y + r} Q ${x} ${y} ${x - r} ${y} Q ${x} ${y} ${x} ${y - r} Z" fill="${c}"/>`;

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
<defs>
  <radialGradient id="bg" cx="50%" cy="42%" r="78%">
    <stop offset="0" stop-color="#ff5ab8"/><stop offset=".36" stop-color="#a02cf0"/>
    <stop offset=".74" stop-color="#3b0f80"/><stop offset="1" stop-color="#14052c"/>
  </radialGradient>
  <linearGradient id="pink" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ff9ad6"/><stop offset=".5" stop-color="#ff3ea5"/><stop offset="1" stop-color="#b8136c"/>
  </linearGradient>
  <linearGradient id="cup" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#ff6cbd"/><stop offset="1" stop-color="#a80f61"/>
  </linearGradient>
  <radialGradient id="cloud" cx="40%" cy="35%" r="70%">
    <stop offset="0" stop-color="#d6ff8a"/><stop offset=".6" stop-color="#8fe04a"/><stop offset="1" stop-color="#4fae2a"/>
  </radialGradient>
  <radialGradient id="vig" cx="50%" cy="45%" r="70%">
    <stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/>
  </radialGradient>
  <radialGradient id="halo" cx="50%" cy="50%" r="50%">
    <stop offset="0" stop-color="#ffd1ef" stop-opacity=".55"/><stop offset="1" stop-color="#ffd1ef" stop-opacity="0"/>
  </radialGradient>
  <pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="13" cy="13" r="5.5" fill="#fff"/></pattern>
  <linearGradient id="dotfade" x1="1" y1="1" x2=".4" y2=".4"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <mask id="dotmask"><rect width="1024" height="1024" fill="url(#dotfade)"/></mask>
  <filter id="drop" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="22" stdDeviation="20" flood-color="#12002a" flood-opacity=".6"/></filter>
  <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>

<rect width="1024" height="1024" fill="url(#bg)"/>
<g fill="#fff" opacity=".09">${rays()}</g>
<rect width="1024" height="1024" fill="url(#dots)" mask="url(#dotmask)"/>
<circle cx="512" cy="540" r="420" fill="url(#halo)"/>

<g transform="translate(512 512) scale(${fg}) translate(-512 -512)">
  <!-- ringing lines -->
  <g stroke="#ffd23f" stroke-width="30" fill="none" stroke-linecap="round" filter="url(#glow)">
    <path d="M 196 360 Q 160 440 200 520"/><path d="M 128 320 Q 76 440 132 560"/>
    <path d="M 828 360 Q 864 440 824 520"/><path d="M 896 320 Q 948 440 892 560"/>
  </g>

  <!-- desk phone: cord, base with rotary dial, handset jumping off the cradle -->
  <g filter="url(#drop)">
    <path d="${cord()}" stroke="${INK}" stroke-width="36" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="${cord()}" stroke="#ff6cbd" stroke-width="17" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M 292 812 L 732 812 Q 756 812 748 788 L 690 612 Q 680 586 654 586 L 370 586 Q 344 586 334 612 L 276 788 Q 268 812 292 812 Z" fill="url(#pink)" stroke="${INK}" stroke-width="26" stroke-linejoin="round"/>
    <path d="M 372 612 L 652 612" stroke="#fff" stroke-opacity=".45" stroke-width="16" stroke-linecap="round"/>
    <rect x="378" y="560" width="62" height="42" rx="14" fill="url(#cup)" stroke="${INK}" stroke-width="20"/>
    <rect x="584" y="560" width="62" height="42" rx="14" fill="url(#cup)" stroke="${INK}" stroke-width="20"/>
    <circle cx="512" cy="712" r="94" fill="#ffe6f4" stroke="${INK}" stroke-width="22"/>
    ${dialHoles()}
    <circle cx="512" cy="712" r="30" fill="#ffd23f" stroke="${INK}" stroke-width="12"/>
  </g>
  <g transform="translate(512 430) rotate(-11)" filter="url(#drop)">
    <path d="M -175 18 Q 0 -70 175 18" stroke="${INK}" stroke-width="150" fill="none" stroke-linecap="round"/>
    <path d="M -175 18 Q 0 -70 175 18" stroke="url(#pink)" stroke-width="108" fill="none" stroke-linecap="round"/>
    <path d="M -130 -14 Q 0 -78 130 -14" stroke="#fff" stroke-opacity=".5" stroke-width="20" fill="none" stroke-linecap="round"/>
    <g transform="translate(-200 70) rotate(12)">
      <rect x="-96" y="-58" width="192" height="116" rx="52" fill="url(#cup)" stroke="${INK}" stroke-width="22"/>
      <ellipse cx="0" cy="-26" rx="62" ry="14" fill="#fff" opacity=".35"/>
    </g>
    <g transform="translate(200 70) rotate(-12)">
      <rect x="-96" y="-58" width="192" height="116" rx="52" fill="url(#cup)" stroke="${INK}" stroke-width="22"/>
      <ellipse cx="0" cy="-26" rx="62" ry="14" fill="#fff" opacity=".35"/>
    </g>
  </g>
  <!-- jump lines above the handset -->
  <g stroke="#ffd23f" stroke-width="24" stroke-linecap="round" filter="url(#glow)">
    <path d="M 420 300 L 400 250"/><path d="M 512 290 L 512 236"/><path d="M 604 300 L 624 250"/>
  </g>

  <!-- the victim's "?!" -->
  <g filter="url(#drop)">
    <path d="M 640 110 h 250 a 70 70 0 0 1 70 70 v 120 a 70 70 0 0 1 -70 70 h -120 l -70 70 l 6 -70 h -66 a 70 70 0 0 1 -70 -70 v -120 a 70 70 0 0 1 70 -70 z" fill="#fff" stroke="${INK}" stroke-width="24" stroke-linejoin="round"/>
    <text x="765" y="318" text-anchor="middle" font-family="Rubik" font-weight="900" font-size="200" fill="#ff3ea5" stroke="${INK}" stroke-width="16" paint-order="stroke" letter-spacing="-6">?!</text>
  </g>

  <!-- rage vein -->
  <g opacity=".45" transform="translate(0 16)">${vein(222, 232, 92).replace(/#ff2e4d/g, '${INK}')}</g>
  ${vein(222, 232, 92)}

  <!-- stink cloud (the smoking corner) -->
  <g transform="translate(128 846) scale(.62) translate(-260 -846)">
    <g fill="url(#cloud)" stroke="${INK}" stroke-width="26">
      <circle cx="150" cy="850" r="70"/><circle cx="235" cy="800" r="88"/><circle cx="330" cy="830" r="76"/><circle cx="390" cy="880" r="56"/><circle cx="250" cy="890" r="70"/>
    </g>
    <g fill="url(#cloud)"><circle cx="150" cy="850" r="57"/><circle cx="235" cy="800" r="75"/><circle cx="330" cy="830" r="63"/><circle cx="390" cy="880" r="43"/><circle cx="250" cy="890" r="57"/></g>
    <g stroke="#c4f77d" stroke-width="20" fill="none" stroke-linecap="round">
      <path d="M 190 690 q -24 -32 0 -64 q 24 -32 0 -64"/><path d="M 270 670 q -24 -32 0 -64 q 24 -32 0 -64"/><path d="M 350 694 q -24 -32 0 -64"/>
    </g>
  </g>

  ${sparkle(870, 640, 44, '#ffd23f')}${sparkle(150, 620, 32, '#2de2e6')}${sparkle(880, 880, 30, '#fff')}${sparkle(330, 180, 24, '#fff')}
</g>

<ellipse cx="512" cy="40" rx="620" ry="220" fill="#fff" opacity=".07"/>
<rect width="1024" height="1024" fill="url(#vig)"/>
</svg>`;

(async () => {
  const b = await chromium.launch({ channel: 'msedge', headless: true });
  const p = await b.newPage({ viewport: { width: 1024, height: 1024 } });
  await p.setContent(`<html><head><link href="https://fonts.googleapis.com/css2?family=Rubik:wght@900&display=block" rel="stylesheet"></head>
    <body style="margin:0;background:#000">${svg}</body></html>`);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(500);
  await p.screenshot({ path: out, clip: { x: 0, y: 0, width: 1024, height: 1024 } });
  await b.close();
  console.log('rendered', out);
})();
