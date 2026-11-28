import * as THREE from 'three';

/** Small procedural canvas textures (no asset downloads needed). */

function canvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')!] as const;
}

function tex(c: HTMLCanvasElement, repeat?: [number, number]) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  return t;
}

const hex = (n: number) => '#' + n.toString(16).padStart(6, '0');

export function makeSignTexture(text: string, color: number) {
  const [c, g] = canvas(1024, 256);
  g.fillStyle = '#16191d';
  roundRect(g, 8, 8, 1008, 240, 36); g.fill();
  g.fillStyle = hex(color);
  roundRect(g, 8, 8, 40, 240, 18); g.fill();
  g.fillStyle = '#ffffff';
  g.font = '600 96px system-ui, -apple-system, Segoe UI, sans-serif';
  g.textBaseline = 'middle';
  let size = 96;
  while (g.measureText(text).width > 900 && size > 40) { size -= 4; g.font = `600 ${size}px system-ui, sans-serif`; }
  g.fillText(text, 80, 132);
  return tex(c);
}

/** Short white label on a soft rounded pill (station arrows). */
export function makeTextTexture(text: string, color: number) {
  const [c, g] = canvas(512, 128);
  g.fillStyle = hex(color);
  roundRect(g, 4, 4, 504, 120, 56); g.fill();
  g.fillStyle = '#ffffff';
  g.font = '700 64px system-ui, -apple-system, Segoe UI, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, 256, 68);
  return tex(c);
}

/** Lift info board: coloured header with the name, details underneath. */
export function makeBoardTexture(title: string, sub: string, color: number) {
  const [c, g] = canvas(640, 400);
  g.fillStyle = '#f6f1e7';
  g.fillRect(0, 0, 640, 400);
  g.fillStyle = hex(color);
  roundRect(g, 24, 24, 592, 150, 28); g.fill();
  g.fillStyle = '#ffffff';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  let size = 72;
  g.font = `700 ${size}px system-ui, sans-serif`;
  while (g.measureText(title).width > 560 && size > 32) { size -= 4; g.font = `700 ${size}px system-ui, sans-serif`; }
  g.fillText(title, 320, 102);
  g.fillStyle = '#3d4a6b';
  g.font = '600 34px system-ui, sans-serif';
  g.fillText(sub, 320, 236);
  g.font = '600 30px system-ui, sans-serif';
  g.fillStyle = '#6b7894';
  g.fillText('Lift line this way  ⟶', 320, 320);
  return tex(c);
}

function roundRect(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

let seed = 1;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

export function woodFloorTexture() {
  seed = 7;
  const [c, g] = canvas(512, 512);
  const plankH = 64;
  for (let y = 0; y < 512; y += plankH) {
    let x = -rnd() * 300;
    while (x < 512) {
      const w = 200 + rnd() * 220;
      const l = 32 + rnd() * 14;
      g.fillStyle = `hsl(28, 45%, ${l}%)`;
      g.fillRect(x, y, w, plankH);
      g.strokeStyle = 'rgba(40,20,5,0.18)';
      for (let k = 0; k < 7; k++) {
        g.beginPath();
        const yy = y + 6 + rnd() * (plankH - 12);
        g.moveTo(x, yy);
        g.bezierCurveTo(x + w * 0.3, yy + rnd() * 6 - 3, x + w * 0.6, yy + rnd() * 6 - 3, x + w, yy);
        g.stroke();
      }
      g.fillStyle = 'rgba(20,10,0,0.55)';
      g.fillRect(x, y, 2, plankH);
      x += w;
    }
    g.fillStyle = 'rgba(20,10,0,0.6)';
    g.fillRect(0, y, 512, 2);
  }
  return tex(c, [4, 4]);
}

export function logWallTexture() {
  seed = 11;
  const [c, g] = canvas(512, 512);
  const logH = 64;
  for (let y = 0; y < 512; y += logH) {
    const grad = g.createLinearGradient(0, y, 0, y + logH);
    const l = 38 + rnd() * 8;
    grad.addColorStop(0, `hsl(30, 40%, ${l - 14}%)`);
    grad.addColorStop(0.25, `hsl(30, 42%, ${l}%)`);
    grad.addColorStop(0.7, `hsl(30, 40%, ${l - 4}%)`);
    grad.addColorStop(1, `hsl(30, 40%, ${l - 20}%)`);
    g.fillStyle = grad;
    g.fillRect(0, y, 512, logH);
    g.strokeStyle = 'rgba(30,15,5,0.2)';
    for (let k = 0; k < 10; k++) {
      g.beginPath();
      const yy = y + 8 + rnd() * (logH - 16);
      g.moveTo(0, yy); g.lineTo(512, yy + rnd() * 4 - 2); g.stroke();
    }
    // knots
    for (let k = 0; k < 2; k++) {
      g.fillStyle = 'rgba(40,20,5,0.45)';
      g.beginPath(); g.ellipse(rnd() * 512, y + logH / 2, 10, 6, 0, 0, Math.PI * 2); g.fill();
    }
  }
  return tex(c, [3, 1.5]);
}

export function stoneTexture() {
  seed = 23;
  const [c, g] = canvas(512, 512);
  g.fillStyle = '#5b5a57'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 140; i++) {
    const x = rnd() * 512, y = rnd() * 512, r = 18 + rnd() * 30;
    const l = 40 + rnd() * 25;
    g.fillStyle = `hsl(30, 6%, ${l}%)`;
    g.beginPath(); g.ellipse(x, y, r, r * (0.6 + rnd() * 0.3), rnd() * 3, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 3; g.stroke();
  }
  return tex(c, [2, 1]);
}

/** Painted window view: sky, snowy peaks, conifers. */
export function windowViewTexture(variant = 0) {
  seed = 31 + variant * 7;
  const [c, g] = canvas(512, 512);
  const sky = g.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, '#6fa6dc'); sky.addColorStop(0.55, '#cfe3f5'); sky.addColorStop(1, '#f4f8fc');
  g.fillStyle = sky; g.fillRect(0, 0, 512, 512);
  const ridge = (base: number, amp: number, col: string, snow: boolean) => {
    g.fillStyle = col;
    g.beginPath(); g.moveTo(0, 512);
    const pts: [number, number][] = [];
    for (let x = 0; x <= 512; x += 16) { const y = base - Math.abs(Math.sin(x * 0.012 + rnd())) * amp - rnd() * amp * 0.3; pts.push([x, y]); g.lineTo(x, y); }
    g.lineTo(512, 512); g.closePath(); g.fill();
    if (snow) {
      g.fillStyle = 'rgba(255,255,255,0.9)';
      g.beginPath();
      for (const [x, y] of pts) g.lineTo(x, y);
      for (let i = pts.length - 1; i >= 0; i--) g.lineTo(pts[i][0], pts[i][1] + 30 + rnd() * 30);
      g.closePath(); g.fill();
    }
  };
  ridge(300, 160, '#8796ab', true);
  ridge(380, 90, '#a8b5c6', true);
  g.fillStyle = '#f2f6fa'; g.fillRect(0, 420, 512, 92);
  for (let i = 0; i < 40; i++) {
    const x = rnd() * 512, y = 400 + rnd() * 90, h = 30 + rnd() * 50;
    g.fillStyle = `hsl(150, 25%, ${14 + rnd() * 10}%)`;
    g.beginPath(); g.moveTo(x, y - h); g.lineTo(x - h * 0.28, y); g.lineTo(x + h * 0.28, y); g.closePath(); g.fill();
  }
  return tex(c);
}

export function menuBoardTexture(title: string, items: { name: string; price: number }[]) {
  const [c, g] = canvas(1024, 640);
  g.fillStyle = '#1f2a22'; g.fillRect(0, 0, 1024, 640);
  g.strokeStyle = '#6b4a2b'; g.lineWidth = 28; g.strokeRect(14, 14, 996, 612);
  g.fillStyle = '#f4efe2';
  g.font = '700 64px Georgia, serif';
  g.textAlign = 'center';
  g.fillText(title, 512, 104);
  g.font = '400 30px Georgia, serif';
  g.fillStyle = '#d9cfb4';
  g.fillText('— Mountain Kitchen —', 512, 148);
  g.textAlign = 'left';
  g.font = '500 40px system-ui, sans-serif';
  items.slice(0, 7).forEach((it, i) => {
    const y = 220 + i * 58;
    g.fillStyle = '#f4efe2';
    g.fillText(it.name, 90, y);
    g.textAlign = 'right';
    g.fillText('$' + it.price, 934, y);
    g.textAlign = 'left';
    g.fillStyle = 'rgba(244,239,226,0.25)';
    g.fillRect(90, y + 14, 844, 2);
  });
  return tex(c);
}

export function labelTexture(text: string) {
  const [c, g] = canvas(512, 128);
  g.fillStyle = '#2d1d10'; roundRect(g, 4, 4, 504, 120, 20); g.fill();
  g.strokeStyle = '#c9a36a'; g.lineWidth = 6; roundRect(g, 10, 10, 492, 108, 16); g.stroke();
  g.fillStyle = '#f3e3c3';
  g.font = '700 54px Georgia, serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  let size = 54;
  while (g.measureText(text).width > 460 && size > 24) { size -= 2; g.font = `700 ${size}px Georgia, serif`; }
  g.fillText(text, 256, 68);
  return tex(c);
}
