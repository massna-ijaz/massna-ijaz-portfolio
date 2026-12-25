// Six simple image filters, standing in for six channels of a network layer.
import { sharedDay } from './land.js';

export const PICTURES = [
  { id: 'river', name: 'River', at: [96, 392, 176] },
  { id: 'fields', name: 'Fields', at: [836, 214, 176] },
  { id: 'houses', name: 'Houses', at: [426, 6, 122] },
];
export const CHANNELS = ['Green plants', 'Water', 'Bright areas', 'Level lines', 'Upright lines', 'Fine texture'];
export const N = 132;

const unit = (v) => Math.min(1, Math.max(0, v));

export function crop({ at: [x, y, s] }, size) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.imageSmoothingQuality = 'high';
  g.drawImage(sharedDay(), x, y, s, s, 0, 0, size, size);
  return c;
}

function run(picture) {
  const d = crop(picture, N).getContext('2d').getImageData(0, 0, N, N).data, P = N * N, L = new Float32Array(P);
  const maps = CHANNELS.map(() => new Float32Array(P));
  for (let i = 0; i < P; i++) L[i] = (d[i * 4] * 0.3 + d[i * 4 + 1] * 0.59 + d[i * 4 + 2] * 0.11) / 255;
  for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) {
    const i = y * N + x, r = d[i * 4] / 255, g = d[i * 4 + 1] / 255, b = d[i * 4 + 2] / 255;
    maps[0][i] = unit((g - r * 0.5 - b * 0.5) * 5.5);
    maps[1][i] = unit((b - r) * 5.5);
    maps[2][i] = unit((L[i] - 0.66) * 4.2);
    maps[3][i] = unit(Math.abs(L[i + N - 1] + 2 * L[i + N] + L[i + N + 1] - L[i - N - 1] - 2 * L[i - N] - L[i - N + 1]) * 1.25);
    maps[4][i] = unit(Math.abs(L[i - N + 1] + 2 * L[i + 1] + L[i + N + 1] - L[i - N - 1] - 2 * L[i - 1] - L[i + N - 1]) * 1.25);
    maps[5][i] = unit(Math.abs(4 * L[i] - L[i - 1] - L[i + 1] - L[i - N] - L[i + N]) * 2.4);
  }
  return maps.map((m) => ({ map: m, mean: m.reduce((s, v) => s + v, 0) / P }));
}

// For every picture: six maps, the average of each, and a weight that compares
// that average with what is usual for the same filter.
let results;
export function channels() {
  if (results) return results;
  const all = PICTURES.map(run);
  results = Object.fromEntries(PICTURES.map((p, k) => [p.id, all[k].map(({ map, mean }, c) => {
    const others = all.map((a) => a[c].mean), usual = others.reduce((s, v) => s + v, 0) / others.length;
    const spread = Math.sqrt(others.reduce((s, v) => s + (v - usual) ** 2, 0) / others.length) || 1;
    return { map, mean, weight: 1 / (1 + Math.exp(-2.1 * ((mean - usual) / spread))) };
  })]));
  return results;
}

export function paintMap(canvas, map) {
  const g = canvas.getContext('2d'), img = g.createImageData(N, N);
  for (let i = 0; i < map.length; i++) {
    const e = Math.pow(map[i], 0.8);
    img.data[i * 4] = 12 + 243 * e; img.data[i * 4 + 1] = 34 + 190 * e; img.data[i * 4 + 2] = 51 + 180 * e; img.data[i * 4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
}
