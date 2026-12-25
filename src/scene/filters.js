// What the lens does to the picture. Every filter reads real pixels, every frame.

const EDGE_LOW = [12, 34, 51], EDGE_HIGH = [255, 224, 231];

function infrared({ data: d }, out) {
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i], g = d[i + 1], b = d[i + 2], plant = Math.max(0, g - r * 0.45 - b * 0.55);
    out[i] = Math.min(255, (r + g + b) * 0.28 + plant * 5 + Math.max(0, r - g) * 1.1);
    out[i + 1] = r * 0.76;
    out[i + 2] = g * 0.8;
    out[i + 3] = 255;
  }
}

let grey = new Float32Array(0);
function edges({ width: w, height: h, data: d }, out) {
  if (grey.length < w * h) grey = new Float32Array(w * h);
  const L = grey;
  for (let i = 0, j = 0; j < w * h; i += 4, j++) L[j] = d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11;
  for (let y = 0; y < h; y++) {
    const u = Math.max(y - 1, 0) * w, m = y * w, n = Math.min(y + 1, h - 1) * w;
    for (let x = 0; x < w; x++) {
      const l = x ? x - 1 : 0, q = x < w - 1 ? x + 1 : x;
      const gx = L[u + q] + 2 * L[m + q] + L[n + q] - L[u + l] - 2 * L[m + l] - L[n + l];
      const gy = L[n + l] + 2 * L[n + x] + L[n + q] - L[u + l] - 2 * L[u + x] - L[u + q];
      const e = Math.min(1, Math.sqrt(gx * gx + gy * gy) / 330), i = (m + x) * 4;
      out[i] = EDGE_LOW[0] + (EDGE_HIGH[0] - EDGE_LOW[0]) * e;
      out[i + 1] = EDGE_LOW[1] + (EDGE_HIGH[1] - EDGE_LOW[1]) * e;
      out[i + 2] = EDGE_LOW[2] + (EDGE_HIGH[2] - EDGE_LOW[2]) * e;
      out[i + 3] = 255;
    }
  }
}

function fill(out, w, x, y, xe, ye, r, g, b) {
  for (let j = y; j < ye; j++) for (let k = x; k < xe; k++) {
    const i = (j * w + k) * 4;
    out[i] = r; out[i + 1] = g; out[i + 2] = b; out[i + 3] = 255;
  }
}

function pooling({ width: w, height: h, data: d }, out, R) {
  const s = Math.round(13 * R);
  for (let y = 0; y < h; y += s) for (let x = 0; x < w; x += s) {
    let r = 0, g = 0, b = 0;
    const ye = Math.min(y + s, h), xe = Math.min(x + s, w);
    for (let j = y; j < ye; j++) for (let k = x; k < xe; k++) {
      const i = (j * w + k) * 4;
      if (d[i] > r) r = d[i];
      if (d[i + 1] > g) g = d[i + 1];
      if (d[i + 2] > b) b = d[i + 2];
    }
    fill(out, w, x, y, xe, ye, r, g, b);
  }
}

/* A minimum-distance classifier: each small square takes the class whose sample
   colour is closest. It looks at nothing but colour, which is why it is easy to fool. */
export const CLASSES = [
  { name: 'Crops', colour: [178, 207, 96], samples: ['#6f8a4a', '#839a57', '#5c7a43', '#9aa765', '#7c9350', '#93a077'] },
  { name: 'Trees', colour: [31, 107, 82], dark: true, samples: ['#4a6540', '#456539', '#38512f', '#2f4530'] },
  { name: 'Water', colour: [47, 111, 158], dark: true, samples: ['#3c6470', '#335b69', '#2c5161', '#1c2c44', '#1a2030', '#2f5f96'] },
  { name: 'Bare soil', colour: [236, 212, 140], samples: ['#b9ac78', '#c4b488', '#cdbf97', '#a08f64', '#dcc445'] },
  { name: 'Built-up', colour: [221, 92, 74], samples: ['#6d7477', '#c9c8bf', '#8f979c', '#b5715a', '#c08d70', '#a9604c', '#d9a08c', '#e3b5a4'] },
  { name: 'Cloud', colour: [255, 255, 255], samples: ['#ffffff', '#eef1f4', '#dfe4e8'] },
];

let table;
function classOf(r, g, b) {
  if (!table) {
    const points = CLASSES.flatMap((c, k) => c.samples.map((s) => [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16), k]));
    table = new Uint8Array(32768);
    for (let i = 0; i < 32768; i++) {
      const R = ((i >> 10) & 31) * 8 + 4, G = ((i >> 5) & 31) * 8 + 4, B = (i & 31) * 8 + 4;
      let best = Infinity;
      for (const [pr, pg, pb, k] of points) {
        const e = (R - pr) ** 2 + (G - pg) ** 2 + (B - pb) ** 2;
        if (e < best) { best = e; table[i] = k; }
      }
    }
  }
  return table[((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3)];
}

export const shares = new Float32Array(CLASSES.length);
function landCover({ width: w, height: h, data: d }, out, R) {
  const s = Math.max(2, Math.round(4 * R));
  let cells = 0;
  shares.fill(0);
  for (let y = 0; y < h; y += s) for (let x = 0; x < w; x += s) {
    const ye = Math.min(y + s, h), xe = Math.min(x + s, w);
    let r = 0, g = 0, b = 0, n = 0;
    for (let j = y; j < ye; j += 2) for (let k = x; k < xe; k += 2) {
      const i = (j * w + k) * 4;
      r += d[i]; g += d[i + 1]; b += d[i + 2]; n++;
    }
    const k = classOf(r / n, g / n, b / n), c = CLASSES[k].colour;
    shares[k]++; cells++;
    fill(out, w, x, y, xe, ye, c[0], c[1], c[2]);
  }
  for (let k = 0; k < shares.length; k++) shares[k] /= cells;
}

export const FILTERS = { infrared, edges, pooling, cover: landCover };
