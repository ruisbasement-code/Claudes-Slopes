/**
 * Hand-built SVG illustrations for menu tiles and icons. Kept as code so the
 * menu ships with zero image downloads and stays crisp at any resolution.
 */

const svg = (body: string, vb = '0 0 400 260') =>
  `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${body}</svg>`;

export const TILE_ART = {
  play: svg(`
    <defs>
      <linearGradient id="pSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#1b2a4a"/><stop offset=".55" stop-color="#e9876a"/><stop offset="1" stop-color="#ffd3a1"/>
      </linearGradient>
      <linearGradient id="pSnow" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#b9c8de"/>
      </linearGradient>
      <linearGradient id="pFar" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#7b6a8f"/><stop offset="1" stop-color="#c49aa0"/>
      </linearGradient>
    </defs>
    <rect width="400" height="260" fill="url(#pSky)"/>
    <circle cx="300" cy="120" r="26" fill="#fff1d6" opacity=".9"/>
    <path d="M0 170 L70 105 L120 140 L190 70 L250 130 L310 95 L400 150 L400 260 L0 260Z" fill="url(#pFar)"/>
    <path d="M190 70 L215 95 L200 92 L185 104 L172 90Z" fill="#fff" opacity=".85"/>
    <path d="M0 260 L0 200 Q120 150 230 120 Q320 100 400 135 L400 260Z" fill="url(#pSnow)"/>
    <path d="M335 128 C300 150 250 160 230 185 C210 210 150 220 90 260" fill="none" stroke="#9fb3cf" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round"/>
    <g transform="translate(330 118) rotate(-18)">
      <rect x="-14" y="10" width="28" height="2.5" rx="1" fill="#1d1d1d"/>
      <path d="M-4 -14 L4 -14 L6 2 L2 10 L-4 10 L-6 0Z" fill="#e2483d"/>
      <circle cx="0" cy="-19" r="5" fill="#f2f2f2"/>
      <path d="M-6 -4 L-16 6 M6 -4 L14 8" stroke="#222" stroke-width="2" stroke-linecap="round"/>
    </g>`),

  settings: svg(`
    <defs>
      <linearGradient id="sBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#0f1a2b"/><stop offset="1" stop-color="#22395a"/>
      </linearGradient>
    </defs>
    <rect width="400" height="260" fill="url(#sBg)"/>
    <g opacity=".18" stroke="#9cc4ff" fill="none">
      ${Array.from({ length: 9 }, (_, i) => `<path d="M0 ${40 + i * 26} Q200 ${10 + i * 26} 400 ${50 + i * 26}"/>`).join('')}
    </g>
    <g transform="translate(200 130)">
      <g fill="#dfe9f7">
        ${Array.from({ length: 8 }, (_, i) => `<rect x="-11" y="-74" width="22" height="26" rx="4" transform="rotate(${i * 45})"/>`).join('')}
        <circle r="56"/>
      </g>
      <circle r="24" fill="#22395a"/>
      <circle r="24" fill="none" stroke="#7fb0ff" stroke-width="3"/>
    </g>
    <g fill="#fff" opacity=".7">
      <circle cx="60" cy="50" r="2"/><circle cx="330" cy="70" r="1.5"/><circle cx="90" cy="200" r="1.5"/><circle cx="350" cy="210" r="2"/>
    </g>`),

  customize: svg(`
    <defs>
      <linearGradient id="cBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#2a1b3d"/><stop offset="1" stop-color="#55306b"/>
      </linearGradient>
      <linearGradient id="cLens" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffd166"/><stop offset=".5" stop-color="#ff7b54"/><stop offset="1" stop-color="#b5179e"/>
      </linearGradient>
    </defs>
    <rect width="400" height="260" fill="url(#cBg)"/>
    <circle cx="200" cy="150" r="150" fill="#fff" opacity=".04"/>
    <path d="M110 150 Q110 52 200 52 Q290 52 290 150 L290 166 L110 166Z" fill="#f4f4f6"/>
    <path d="M128 96 Q200 70 272 96" stroke="#d0d0d8" stroke-width="4" fill="none"/>
    <rect x="112" y="128" width="176" height="60" rx="28" fill="#1b1b22"/>
    <rect x="120" y="134" width="160" height="48" rx="24" fill="url(#cLens)"/>
    <path d="M136 146 Q160 138 190 142" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55" fill="none"/>
    <rect x="96" y="150" width="18" height="12" rx="3" fill="#1b1b22"/><rect x="286" y="150" width="18" height="12" rx="3" fill="#1b1b22"/>
    <g opacity=".9">
      <circle cx="330" cy="40" r="9" fill="#e2483d"/><circle cx="330" cy="66" r="9" fill="#3a86ff"/>
      <circle cx="356" cy="40" r="9" fill="#ffbe0b"/><circle cx="356" cy="66" r="9" fill="#06d6a0"/>
    </g>`),

  map: svg(`
    <defs>
      <linearGradient id="mBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#e8eef5"/><stop offset="1" stop-color="#c7d5e6"/>
      </linearGradient>
    </defs>
    <rect width="400" height="260" fill="url(#mBg)"/>
    <g fill="none" stroke="#7d93ad" stroke-width="1.4" opacity=".7">
      <path d="M150 130 m-110 0 a110 80 0 1 0 220 0 a110 80 0 1 0 -220 0"/>
      <path d="M150 130 m-85 0 a85 60 0 1 0 170 0 a85 60 0 1 0 -170 0"/>
      <path d="M155 125 m-60 0 a60 42 0 1 0 120 0 a60 42 0 1 0 -120 0"/>
      <path d="M160 120 m-36 0 a36 25 0 1 0 72 0 a36 25 0 1 0 -72 0"/>
      <path d="M163 117 m-14 0 a14 10 0 1 0 28 0 a14 10 0 1 0 -28 0"/>
      <path d="M310 200 m-80 0 a80 55 0 1 0 160 0 a80 55 0 1 0 -160 0"/>
      <path d="M315 196 m-50 0 a50 34 0 1 0 100 0 a50 34 0 1 0 -100 0"/>
      <path d="M318 192 m-22 0 a22 15 0 1 0 44 0 a22 15 0 1 0 -44 0"/>
    </g>
    <path d="M60 230 C120 200 140 160 163 117" stroke="#2a9d5c" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M210 240 C230 190 200 160 163 117" stroke="#1f6feb" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M163 117 C250 120 290 160 318 192" stroke="#111" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="7 5"/>
    <g transform="translate(318 170)">
      <path d="M0 22 C-14 4 -14 -4 -14 -8 A14 14 0 1 1 14 -8 C14 -4 14 4 0 22Z" fill="#e2483d"/>
      <circle cy="-8" r="5" fill="#fff"/>
    </g>`),

  resume: svg(`
    <defs>
      <linearGradient id="rBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#5aa9e6"/><stop offset="1" stop-color="#d7ecff"/>
      </linearGradient>
    </defs>
    <rect width="400" height="260" fill="url(#rBg)"/>
    <path d="M0 260 L0 160 L90 90 L160 150 L240 60 L320 140 L400 100 L400 260Z" fill="#fff"/>
    <path d="M240 60 L262 86 L248 82 L232 96 L222 80Z" fill="#dbe8f7"/>
    <circle cx="200" cy="120" r="34" fill="#0f1a2b" opacity=".55"/><path d="M190 104 L218 120 L190 136Z" fill="#fff"/>`),

  quit: svg(`
    <rect width="400" height="260" fill="#2b2f36"/>
    <path d="M0 260 L0 190 L120 120 L200 170 L300 110 L400 170 L400 260Z" fill="#3a404a"/>
    <path d="M170 90 L230 90 M200 70 L200 150" stroke="#fff" stroke-width="0" />
    <g transform="translate(200 120)" stroke="#e9eef5" stroke-width="10" stroke-linecap="round" fill="none">
      <path d="M-20 -40 A44 44 0 1 0 20 -40"/><path d="M0 -56 L0 -14"/>
    </g>`),
};

/** Small 24x24 line icons. */
const ic = (d: string) =>
  `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

export const ICONS = {
  back: ic('<path d="M15 18l-6-6 6-6"/>'),
  close: ic('<path d="M6 6l12 12M18 6L6 18"/>'),
  monitor: ic('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'),
  keyboard: ic('<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>'),
  speaker: ic('<path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13"/>'),
  sliders: ic('<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>'),
  pin: ic('<path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'),
  flag: ic('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
  mountain: ic('<path d="M3 20l6-10 4 6 3-4 5 8z"/><path d="M8 12l1-2 1.5 2.2"/>'),
  reset: ic('<path d="M3 12a9 9 0 109-9 9.7 9.7 0 00-6.7 2.8L3 8"/><path d="M3 3v5h5"/>'),
  ski: ic('<path d="M4 20L20 4M8 21L21 8"/>'),
  board: ic('<rect x="3" y="9" width="18" height="6" rx="3" transform="rotate(-30 12 12)"/>'),
  boot: ic('<path d="M7 3h6v8l6 3v5H5V3z"/><path d="M5 17h14"/>'),
  camera: ic('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  lift: ic('<path d="M2 4l20 3M12 5.5V12"/><rect x="7" y="12" width="10" height="6" rx="1.5"/>'),
};
