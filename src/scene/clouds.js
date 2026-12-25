// Soft clouds made from layered noise, with a matching shadow for the ground.
import { seeded } from './random.js';

function noise(seed) {
  const r = seeded(seed), grid = Float32Array.from({ length: 4096 }, r);
  const at = (x, y) => grid[((y & 63) << 6) | (x & 63)];
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    let u = x - xi, v = y - yi;
    u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
    const top = at(xi, yi) * (1 - u) + at(xi + 1, yi) * u, low = at(xi, yi + 1) * (1 - u) + at(xi + 1, yi + 1) * u;
    return top * (1 - v) + low * v;
  };
}

export function makeCloud(seed, w = 340, h = 200) {
  const n = noise(seed);
  const billow = (x, y) => {
    let v = 0, a = 0.5, f = 1 / 62;
    for (let i = 0; i < 5; i++) { v += a * n(x * f + i * 17, y * f + i * 31); a *= 0.52; f *= 2.05; }
    return v;
  };
  const make = (paint) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d'), img = g.createImageData(w, h);
    paint(img.data); g.putImageData(img, 0, 0);
    return c;
  };
  const bump = new Float32Array(w * h), cover = new Float32Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const dx = (x / w) * 2 - 1, dy = (y / h) * 2 - 1, d = 1 - Math.sqrt(dx * dx + dy * dy), i = y * w + x;
    if (d <= 0) { bump[i] = -0.6; continue; }
    // noise eats into the rim, the middle stays full, and nothing reaches the border
    bump[i] = d * 2.1 + (billow(x, y) - 0.6) * 2.4;
    const v = Math.max(0, Math.min(1, bump[i] * 1.15)) * Math.min(1, d * 7);
    cover[i] = v * v * (3 - 2 * v);
  }
  const at = (x, y) => bump[Math.max(0, Math.min(h - 1, y)) * w + Math.max(0, Math.min(w - 1, x))];
  const light = make((p) => {
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
      // lit from the top left, like everything else in the picture
      const slope = at(x - 4, y - 4) - at(x + 4, y + 4), k = 244 - Math.max(-0.4, Math.min(1, slope * 0.85)) * 36;
      p[i * 4] = k - 3; p[i * 4 + 1] = Math.min(255, k + 1); p[i * 4 + 2] = Math.min(255, k + 6); p[i * 4 + 3] = cover[i] * 250;
    }
  });
  const shadow = make((p) => {
    for (let i = 0; i < w * h; i++) { p[i * 4] = 8; p[i * 4 + 1] = 22; p[i * 4 + 2] = 30; p[i * 4 + 3] = cover[i] * 84; }
  });
  return { light, shadow, w, h };
}
