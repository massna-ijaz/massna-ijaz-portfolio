// The aerial landscape. Everything is drawn by code in "world" units, once,
// at whatever scale the screen needs. The night picture is made from the day one.
import { seeded } from './random.js';

export const WORLD = { w: 1200, h: 840 };
const TILT = -0.2;

export const ROAD = { a: [-20, 262], b: [1220, 112] };

// The river is two joined curves. The same points draw it and steer the boats.
const RIVER = [
  [[120, -30], [408, 252], [24, 504], [360, 655]],
  [[360, 655], [528, 739], [480, 840], [552, 880]],
];

export function riverPoint(t) {
  const [p0, p1, p2, p3] = RIVER[t < 0.72 ? 0 : 1];
  const u = t < 0.72 ? t / 0.72 : (t - 0.72) / 0.28;
  const v = 1 - u;
  const at = (i) => v * v * v * p0[i] + 3 * v * v * u * p1[i] + 3 * v * u * u * p2[i] + u * u * u * p3[i];
  const slope = (i) => 3 * v * v * (p1[i] - p0[i]) + 6 * v * u * (p2[i] - p1[i]) + 3 * u * u * (p3[i] - p2[i]);
  return { x: at(0), y: at(1), angle: Math.atan2(slope(1), slope(0)) };
}

function riverPath(g) {
  g.beginPath();
  g.moveTo(...RIVER[0][0]);
  for (const [, a, b, c] of RIVER) g.bezierCurveTo(...a, ...b, ...c);
}

/* ---------- things that can stand on a piece of land ---------- */

const CROPS = ['#6f8a4a', '#839a57', '#5c7a43', '#9aa765', '#b9ac78', '#c4b488', '#7c9350', '#a08f64'];
const ROOFS = ['#b5715a', '#d9d4c8', '#8f979c', '#c08d70', '#e6e2d8', '#a9604c'];
const LEAVES = ['#4f7040', '#5e8049', '#456539', '#6b8a50'];

function tree(g, r, x, y, s) {
  g.fillStyle = 'rgba(16,28,18,.42)';
  g.beginPath(); g.arc(x + s * 0.4, y + s * 0.4, s, 0, 7); g.fill();
  g.fillStyle = LEAVES[Math.floor(r() * LEAVES.length)];
  g.beginPath(); g.arc(x, y, s, 0, 7); g.fill();
  g.fillStyle = 'rgba(214,226,150,.2)';
  g.beginPath(); g.arc(x - s * 0.28, y - s * 0.28, s * 0.55, 0, 7); g.fill();
}

function hedge(g, r, x, y, w, h) {
  const across = r() < 0.5;
  for (let i = 4; i < (across ? w : h) - 3; i += 7 + r() * 5) {
    tree(g, r, across ? x + i : x + 5, across ? y + 5 : y + i, 3.4 + r() * 2.4);
  }
}

function crops(g, r, x, y, w, h, lights, colour) {
  g.fillStyle = colour || CROPS[Math.floor(r() * CROPS.length)];
  g.fillRect(x, y, w, h);
  const up = r() < 0.5, gap = 5 + r() * 6, dark = r() < 0.5;
  g.strokeStyle = dark ? 'rgba(40,50,20,.17)' : 'rgba(255,250,220,.16)';
  g.lineWidth = 2;
  g.beginPath();
  for (let i = 0; i < (up ? w : h); i += gap) {
    if (up) { g.moveTo(x + i, y); g.lineTo(x + i, y + h); } else { g.moveTo(x, y + i); g.lineTo(x + w, y + i); }
  }
  g.stroke();
  // the pairs of wheel marks a tractor leaves
  g.strokeStyle = 'rgba(38,44,22,.2)';
  g.lineWidth = 1.2;
  g.beginPath();
  for (let i = 22; i < (up ? w : h) - 8; i += 46) {
    for (const k of [0, 5]) {
      if (up) { g.moveTo(x + i + k, y); g.lineTo(x + i + k, y + h); } else { g.moveTo(x, y + i + k); g.lineTo(x + w, y + i + k); }
    }
  }
  g.stroke();
  if (r() < 0.45) hedge(g, r, x, y, w, h);
}

function houses(g, r, x, y, w, h, lights) {
  g.fillStyle = '#93a077';
  g.fillRect(x, y, w, h);
  g.fillStyle = '#c9c8c0';
  for (let j = 30; j < h; j += 58) {
    g.fillRect(x, y + j, w, 7);
    for (let i = 16; i < w; i += 42) lights.push([x + i, y + j + 3.5, 'lamp']);
  }
  for (let j = 6; j < h - 14; j += 29) {
    for (let i = 7; i < w - 16; i += 27) {
      const a = 14 + r() * 5, b = 12 + r() * 4, hx = x + i, hy = y + j;
      g.fillStyle = 'rgba(20,28,30,.4)';
      g.fillRect(hx + 3, hy + 3, a, b);
      g.fillStyle = ROOFS[Math.floor(r() * ROOFS.length)];
      g.fillRect(hx, hy, a, b);
      g.fillStyle = 'rgba(255,255,255,.2)';
      g.fillRect(hx, hy, a, b / 2);
      g.fillStyle = 'rgba(30,20,16,.28)';
      g.fillRect(hx, hy + b / 2 - 0.5, a, 1);
      if (r() < 0.72) lights.push([hx + 3 + r() * (a - 6), hy + b, 'window']);
      const extra = r();
      if (extra < 0.32) tree(g, r, hx + a + 4, hy + b * 0.5, 3 + r() * 1.6);
      else if (extra < 0.38) { g.fillStyle = '#7fcbd6'; g.fillRect(hx + a + 2, hy + 3, 5, 8); }
    }
  }
}

function forest(g, r, x, y, w, h) {
  g.fillStyle = '#4a6540';
  g.fillRect(x, y, w, h);
  for (let n = (w * h) / 85; n > 0; n--) tree(g, r, x + r() * w, y + r() * h, 4 + r() * 5);
}

function orchard(g, r, x, y, w, h) {
  g.fillStyle = '#b3aa7c';
  g.fillRect(x, y, w, h);
  for (let j = 9; j < h - 3; j += 13) for (let i = 9; i < w - 3; i += 13) tree(g, r, x + i, y + j, 4.2);
}

function pivot(g, r, x, y, w, h) {
  g.fillStyle = '#c2b286';
  g.fillRect(x, y, w, h);
  const R = Math.min(w, h) / 2 - 5, cx = x + w / 2, cy = y + h / 2;
  const cuts = [0, 1.7, 3.3, 4.9, 6.2832], colours = ['#6d8d49', '#87a457', '#5b7d42', '#a8ad68'];
  for (let i = 0; i < 4; i++) {
    g.fillStyle = colours[i];
    g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R, cuts[i], cuts[i + 1]); g.fill();
  }
  g.strokeStyle = 'rgba(34,44,20,.16)';
  g.lineWidth = 1.5;
  for (let q = 9; q < R; q += 8) { g.beginPath(); g.arc(cx, cy, q, 0, 7); g.stroke(); }
  g.strokeStyle = '#eef0ea';
  g.lineWidth = 2.4;
  g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(0.9) * R, cy + Math.sin(0.9) * R); g.stroke();
}

function tanks(g, r, x, y, w, h, lights) {
  g.fillStyle = '#b8b5a6';
  g.fillRect(x, y, w, h);
  const s = Math.min(20, h / 5), nx = Math.max(1, Math.floor(w / (s * 2.5))), ny = Math.max(1, Math.floor(h / (s * 2.4)));
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const cx = x + (w * (i + 0.5)) / nx, cy = y + (h * (j + 0.5)) / ny;
    g.fillStyle = 'rgba(20,28,30,.38)';
    g.beginPath(); g.arc(cx + 6, cy + 6, s, 0, 7); g.fill();
    g.fillStyle = '#f1f3f1';
    g.beginPath(); g.arc(cx, cy, s, 0, 7); g.fill();
    g.strokeStyle = '#c3cacb'; g.lineWidth = 2;
    g.beginPath(); g.arc(cx, cy, s * 0.72, 0, 7); g.stroke();
    g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + s, cy); g.stroke();
    lights.push([cx, cy, 'lamp']);
  }
}

function solar(g, r, x, y, w, h) {
  g.fillStyle = '#a9ad84';
  g.fillRect(x, y, w, h);
  for (let j = 7; j < h - 9; j += 15) {
    g.fillStyle = 'rgba(20,28,30,.3)'; g.fillRect(x + 9, y + j + 3, w - 14, 9);
    g.fillStyle = '#24406a'; g.fillRect(x + 7, y + j, w - 14, 9);
    g.fillStyle = 'rgba(150,190,230,.5)'; g.fillRect(x + 7, y + j, w - 14, 2);
    g.fillStyle = 'rgba(200,220,235,.5)';
    for (let i = 7; i < w - 8; i += 11) g.fillRect(x + i, y + j, 1, 9);
  }
}

function courts(g, r, x, y, w, h, lights, from = 9) {
  g.fillStyle = '#6f8f5a';
  g.fillRect(x, y, w, h);
  const cw = 34, ch = 64;
  for (let j = 9; j + ch < h; j += ch + 12) for (let i = from; i + cw < w; i += cw + 11) {
    g.fillStyle = '#b9694f'; g.fillRect(x + i, y + j, cw, ch);
    g.fillStyle = '#3f7f9d'; g.fillRect(x + i + 5, y + j + 7, cw - 10, ch - 14);
    g.strokeStyle = '#f4f6f4'; g.lineWidth = 1.2;
    g.strokeRect(x + i + 5, y + j + 7, cw - 10, ch - 14);
    g.beginPath();
    g.moveTo(x + i + 3, y + j + ch / 2); g.lineTo(x + i + cw - 3, y + j + ch / 2);
    g.moveTo(x + i + 5, y + j + 19); g.lineTo(x + i + cw - 5, y + j + 19);
    g.moveTo(x + i + 5, y + j + ch - 19); g.lineTo(x + i + cw - 5, y + j + ch - 19);
    g.moveTo(x + i + cw / 2, y + j + 19); g.lineTo(x + i + cw / 2, y + j + ch - 19);
    g.stroke();
    lights.push([x + i, y + j, 'flood'], [x + i + cw, y + j + ch, 'flood']);
  }
}

function diamond(g, r, x, y, w, h, lights) {
  g.fillStyle = '#6d9150';
  g.fillRect(x, y, w, h);
  g.strokeStyle = 'rgba(255,255,255,.1)'; g.lineWidth = 9;
  g.beginPath();
  for (let i = 0; i < w; i += 18) { g.moveTo(x + i, y); g.lineTo(x + i, y + h); }
  g.stroke();
  const R = Math.min(w, h) - 14, cx = x + 9, cy = y + h - 9;
  g.fillStyle = '#c69a6b';
  g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R * 0.62, -Math.PI / 2, 0); g.fill();
  g.fillStyle = '#6d9150';
  g.fillRect(cx + R * 0.09, cy - R * 0.41, R * 0.32, R * 0.32);
  g.fillStyle = '#c69a6b';
  g.beginPath(); g.arc(cx + R * 0.25, cy - R * 0.25, R * 0.05, 0, 7); g.fill();
  g.strokeStyle = '#f4f6f4'; g.lineWidth = 1.6;
  g.beginPath(); g.moveTo(cx, cy - R); g.lineTo(cx, cy); g.lineTo(cx + R, cy); g.stroke();
  g.beginPath(); g.arc(cx, cy, R, -Math.PI / 2, 0); g.stroke();
  lights.push([cx + R * 0.7, cy - R * 0.7, 'flood'], [cx, cy - R, 'flood'], [cx + R, cy, 'flood']);
}

function parking(g, r, x, y, w, h, lights) {
  g.fillStyle = '#7b8284';
  g.fillRect(x, y, w, h);
  const paint = ['#f3f4f2', '#c2154a', '#2d4a66', '#d9d4c8', '#1d2a33', '#8fa9b5'];
  for (let j = 6; j < h - 16; j += 34) {
    for (let i = 6; i < w - 10; i += 11) {
      g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(x + i, y + j, 1, 17);
      if (r() < 0.72) {
        g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x + i + 4, y + j + 3, 6, 13);
        g.fillStyle = paint[Math.floor(r() * paint.length)]; g.fillRect(x + i + 2.5, y + j + 1.5, 6, 13);
        g.fillStyle = 'rgba(10,20,30,.45)'; g.fillRect(x + i + 3.2, y + j + 5, 4.6, 4);
      }
    }
    for (let i = 30; i < w; i += 70) lights.push([x + i, y + j + 25, 'lamp']);
  }
}

const KINDS = { crops, houses, forest, orchard, pivot, tanks, solar, courts, diamond, parking };

// Pieces of land that always hold something special, by their order of drawing.
const PLACED = {
  24: ['pivot'], 52: ['parking'], 80: ['tanks'], 89: ['courts', 50], 122: ['pivot'], 123: ['crops', '#dcc445'],
  124: ['orchard'], 128: ['solar'], 136: ['crops', '#a193c4'], 140: ['pivot'], 142: ['diamond'],
};

/* ---------- the whole picture ---------- */

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.round(w);
  c.height = Math.round(h);
  return c;
}

function drawDay(scale, lights) {
  const { w, h } = WORLD, c = canvas(w * scale, h * scale), g = c.getContext('2d'), r = seeded(11);
  g.scale(scale, scale);
  g.fillStyle = '#a7a78a';
  g.fillRect(0, 0, w, h);

  g.save();
  g.translate(w / 2, h / 2);
  g.rotate(TILT);
  const D = Math.hypot(w, h) / 2 + 40;
  let order = 0;
  const parcel = (x, y, pw, ph) => {
    if (pw > 210 || ph > 170 || (r() < 0.28 && pw > 110 && ph > 90)) {
      const k = 0.35 + r() * 0.3;
      if (pw * 0.8 > ph) { parcel(x, y, pw * k, ph); parcel(x + pw * k, y, pw * (1 - k), ph); } else { parcel(x, y, pw, ph * k); parcel(x, y + ph * k, pw, ph * (1 - k)); }
      return;
    }
    const id = order++, chance = r(), placed = PLACED[id];
    const kind = placed ? placed[0] : chance < 0.62 ? 'crops' : chance < 0.8 ? 'houses' : 'forest';
    x += 2.5; y += 2.5; pw -= 5; ph -= 5;
    g.save();
    g.beginPath(); g.rect(x, y, pw, ph); g.clip();
    // each piece gets its own generator, so changing one never moves the others
    KINDS[kind](g, seeded(id * 977 + 5), x, y, pw, ph, lights, placed?.[1]);
    g.restore();
  };
  parcel(-D, -D, 2 * D, 2 * D);
  g.restore();

  // river: sandy banks, water, a deeper middle
  g.lineCap = 'round';
  for (const [lw, colour] of [[112, 'rgba(90,96,60,.35)'], [104, '#cdbf97'], [90, '#3c6470'], [58, '#335b69'], [30, '#2c5161']]) {
    riverPath(g); g.lineWidth = lw; g.strokeStyle = colour; g.stroke();
  }
  const bank = seeded(77);
  for (let t = 0; t < 1; t += 0.011) {
    const p = riverPoint(t), side = bank() < 0.5 ? 1 : -1;
    if (bank() < 0.55) tree(g, bank, p.x - Math.sin(p.angle) * side * (55 + bank() * 8), p.y + Math.cos(p.angle) * side * (55 + bank() * 8), 4 + bank() * 4);
  }

  // highway
  const line = (lw, colour, dy = 0, dash = []) => {
    g.beginPath(); g.moveTo(ROAD.a[0], ROAD.a[1] + dy); g.lineTo(ROAD.b[0], ROAD.b[1] + dy);
    g.lineWidth = lw; g.strokeStyle = colour; g.setLineDash(dash); g.stroke(); g.setLineDash([]);
  };
  g.lineCap = 'butt';
  line(44, 'rgba(16,24,28,.34)', 7);
  line(44, '#c9c8bf'); line(38, '#6d7477'); line(1.4, 'rgba(255,255,255,.65)', -17); line(1.4, 'rgba(255,255,255,.65)', 17);
  line(1.6, 'rgba(255,255,255,.8)', -9.5, [12, 12]); line(1.6, 'rgba(255,255,255,.8)', 9.5, [12, 12]);
  line(4, '#c9c8bf');
  return c;
}

function drawNight(day, scale, lights) {
  const { w, h } = WORLD, c = canvas(day.width, day.height), g = c.getContext('2d');
  g.drawImage(day, 0, 0);
  g.globalCompositeOperation = 'multiply';
  g.fillStyle = '#4b6394';
  g.fillRect(0, 0, c.width, c.height);
  g.globalCompositeOperation = 'source-over';
  g.fillStyle = 'rgba(7,16,34,.26)';
  g.fillRect(0, 0, c.width, c.height);

  const glow = (colour) => {
    const s = canvas(64, 64), q = s.getContext('2d'), f = q.createRadialGradient(32, 32, 0, 32, 32, 32);
    f.addColorStop(0, `rgba(${colour},.95)`); f.addColorStop(0.18, `rgba(${colour},.5)`); f.addColorStop(1, `rgba(${colour},0)`);
    q.fillStyle = f; q.fillRect(0, 0, 64, 64);
    return s;
  };
  const warm = glow('255,190,96'), lamp = glow('255,196,110'), cold = glow('214,232,255');
  g.scale(scale, scale);
  g.globalCompositeOperation = 'lighter';
  const spot = (img, x, y, s, a = 1) => { g.globalAlpha = a; g.drawImage(img, x - s, y - s, s * 2, s * 2); };

  g.save();
  g.translate(w / 2, h / 2);
  g.rotate(TILT);
  const r = seeded(3);
  for (const [x, y, kind] of lights) {
    if (kind === 'window') {
      spot(warm, x, y, 9 + r() * 5, 0.5);
      g.globalAlpha = 1; g.fillStyle = r() < 0.8 ? '#ffd483' : '#fff1cf'; g.fillRect(x - 1.8, y - 2.4, 3.6, 2.4);
    } else if (kind === 'lamp') spot(lamp, x, y, 15, 0.42);
    else spot(cold, x, y, 40, 0.62);
  }
  g.restore();

  const [ax, ay] = ROAD.a, [bx, by] = ROAD.b;
  for (let t = 0.01; t < 1; t += 0.052) {
    const x = ax + (bx - ax) * t, y = ay + (by - ay) * t;
    spot(lamp, x, y, 30, 0.6);
    g.globalAlpha = 1; g.fillStyle = '#fff6df'; g.fillRect(x - 1.2, y - 1.2, 2.4, 2.4);
  }
  return c;
}

// A copy the lens can read pixels from quickly.
export function readable(source) {
  const c = canvas(source.width, source.height);
  c.getContext('2d', { willReadFrequently: true }).drawImage(source, 0, 0);
  return c;
}

export function makeLand(scale) {
  const lights = [], day = drawDay(scale, lights);
  let night;
  // the night picture is only made when somebody needs it
  return { day, get night() { return (night ??= drawNight(day, scale, lights)); } };
}

// One plain copy of the world shared by the smaller figures on the page.
let shared;
export function sharedDay() {
  shared ??= readable(makeLand(1).day);
  return shared;
}
