import { useRef } from 'react';
import { prefersCalm, useBrowserEffect } from '../hooks.js';

const BLOCKS = [0.32, 0.2, 0.12, 0.07, 0.035]; // size of one square, compared with the letters
const HOLD = 115;

// The name arrives like a satellite image: a few large pixels first, then sharper and sharper.
// The heading itself is always real text; the squares are only painted over it.
export default function SharpName({ words }) {
  const box = useRef(null), paint = useRef(null);

  useBrowserEffect(() => {
    const h = box.current, c = paint.current;
    if (prefersCalm()) { h.classList.add('ready'); return undefined; }
    let gone = false, timer = 0;
    const done = () => { h.classList.add('ready'); c.width = c.height = 0; };
    const start = () => {
      if (gone) return;
      const R = Math.min(window.devicePixelRatio || 1, 2), area = h.getBoundingClientRect(), style = getComputedStyle(h), size = parseFloat(style.fontSize), pad = size * 0.2;
      const w = Math.ceil((area.width + pad * 2) * R), t = Math.ceil((area.height + pad * 2) * R);
      const full = document.createElement('canvas'); full.width = w; full.height = t;
      const g = full.getContext('2d');
      g.scale(R, R);
      g.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      if ('letterSpacing' in g) g.letterSpacing = style.letterSpacing;
      g.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--ink');
      h.querySelectorAll('.word').forEach((el) => {
        const b = el.getBoundingClientRect(), { fontBoundingBoxAscent: up, fontBoundingBoxDescent: down } = g.measureText('M');
        g.fillText(el.textContent, b.left - area.left + pad, b.top - area.top + pad + (b.height + up - down) / 2);
      });
      c.width = w; c.height = t;
      Object.assign(c.style, { left: `${-pad}px`, top: `${-pad}px`, width: `${w / R}px`, height: `${t / R}px` });
      const out = c.getContext('2d'), small = document.createElement('canvas');
      const step = (i) => {
        if (gone) return;
        if (i === BLOCKS.length) { done(); return; }
        const b = size * BLOCKS[i] * R, cols = Math.ceil(w / b), rows = Math.ceil(t / b);
        small.width = cols; small.height = rows;
        const s = small.getContext('2d');
        s.imageSmoothingQuality = 'high';
        s.drawImage(full, 0, 0, w, t, 0, 0, w / b, t / b);
        out.clearRect(0, 0, w, t);
        out.imageSmoothingEnabled = false;
        out.drawImage(small, 0, 0, cols, rows, 0, 0, cols * b, rows * b);
        timer = setTimeout(() => step(i + 1), HOLD);
      };
      step(0);
    };
    (document.fonts?.load ? document.fonts.load(`850 80px Overpass`) : Promise.resolve()).then(start, done);
    return () => { gone = true; clearTimeout(timer); done(); };
  }, []);

  return (
    <h1 className="name" ref={box}>
      {words.map((w, i) => <span key={w}>{i ? ' ' : ''}<span className="word">{w}</span></span>)}
      <canvas ref={paint} aria-hidden="true" width="0" height="0" />
    </h1>
  );
}
