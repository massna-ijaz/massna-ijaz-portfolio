// Fits rectangles into a box so that each area matches its value and
// every piece stays as close to a square as possible (a "treemap").
export function squarify(items, W, H) {
  const out = {}, scale = (W * H) / items.reduce((n, i) => n + i.value, 0);
  let x = 0, y = 0, w = W, h = H, row = [], rest = items.map((i) => ({ key: i.key, area: i.value * scale })).sort((a, b) => b.area - a.area);
  const total = (r) => r.reduce((n, i) => n + i.area, 0);
  const worst = (r, side) => { const s = total(r), big = r[0].area, small = r[r.length - 1].area; return Math.max((side * side * big) / (s * s), (s * s) / (side * side * small)); };
  const place = () => {
    const thick = total(row) / Math.min(w, h);
    let at = 0;
    for (const i of row) {
      const long = i.area / thick;
      out[i.key] = w >= h ? [x, y + at, thick, long] : [x + at, y, long, thick];
      at += long;
    }
    if (w >= h) { x += thick; w -= thick; } else { y += thick; h -= thick; }
    row = [];
  };
  while (rest.length) {
    const side = Math.min(w, h), next = rest[0];
    if (!row.length || worst([...row, next], side) <= worst(row, side)) { row.push(next); rest = rest.slice(1); } else place();
  }
  if (row.length) place();
  return out;
}
