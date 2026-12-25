// One quiet view of the land, painted once in infrared and once in true colour.
import { sharedDay, makeLand, WORLD } from './land.js';
import { FILTERS } from './filters.js';

export function paintPair(box, red, real) {
  const w = box.clientWidth, h = box.clientHeight;
  if (!w || !h) return;
  const R = Math.min(window.devicePixelRatio || 1, 1.5), pw = Math.round(w * R), ph = Math.round(h * R);
  // the right-hand side of the world, which the opening picture shows least
  const k = Math.max(w / 620, h / 760), land = k * R > 1.35 ? makeLand(k * R).day : sharedDay(), s = land.width / WORLD.w;
  const sw = w / k, sh = h / k, sx = Math.max(0, WORLD.w - sw - 8), sy = Math.max(0, (WORLD.h - sh) * 0.62);
  for (const c of [red, real]) { c.width = pw; c.height = ph; }
  const g = real.getContext('2d', { willReadFrequently: true });
  g.imageSmoothingQuality = 'high';
  g.drawImage(land, sx * s, sy * s, sw * s, sh * s, 0, 0, pw, ph);
  const out = g.createImageData(pw, ph);
  FILTERS.infrared(g.getImageData(0, 0, pw, ph), out.data);
  red.getContext('2d').putImageData(out, 0, 0);
}
