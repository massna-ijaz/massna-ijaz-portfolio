import { useMemo, useState } from 'react';
import { libraries } from '../data/content.js';
import Segmented from './Segmented.jsx';

const COLORS = ['#ffc857', '#ff7a59', '#f3e3cf'], DARK = ['#a8741a', '#b13f26', '#a99579'], STEP = 4, END = 660;
const line = (points) => `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}`;

// A flat braid that hangs down. Each strand goes over the first strand that it meets, under the next one, and so on.
function weave(count) {
  const [reach, turn] = count > 1 ? [22 + 14 * count, 0.98 / (22 + 14 * count)] : [16, 0.015], width = Math.min(46, (2.1 * reach) / count);
  const strands = Array.from({ length: count }, (_, i) => {
    const angle = (y) => y * turn + (i * 2 * Math.PI) / count, at = (y) => [reach * Math.asin(0.9 * Math.sin(angle(y))) / Math.asin(0.9), y];
    const beside = (y, by) => { const slope = at(y + 0.5)[0] - at(y - 0.5)[0], far = (by * width) / Math.hypot(1, slope); return [at(y)[0] + far, y - far * slope]; };
    const draw = (from, to) => {
      const ys = Array.from({ length: (to - from) / STEP + 1 }, (_, k) => from + STEP * k), long = [from - 2, ...ys, to + 2]; // longer than the gap beside it, so that no seam shows
      return { body: line(long.map(at)), gap: line(ys.map(at)), hair: [-0.29, -0.1, 0.09, 0.28].map((by) => line(long.map((y) => beside(y, by)))).join('') };
    };
    const above = (y) => {
      const fromRight = Math.acos(Math.min(1, Math.max(-1, Math.sin(angle(y))))); // 0 at the right edge, pi at the left one
      return (Math.min(count - 1, Math.max(1, Math.round((fromRight * count) / Math.PI))) % 2 === 1) === Math.cos(angle(y)) >= 0;
    };
    const over = [];
    for (let y = -40, from = y; y < END && count > 1; y += STEP) {
      if (above(y + STEP) === above(y) && y + STEP < END) continue;
      if (above(y)) over.push(draw(from, y + STEP));
      from = y + STEP;
    }
    return { color: COLORS[i % 3], dark: DARK[i % 3], whole: draw(-40, END), over };
  });
  return { width, strands };
}

// A braid of one to five networks, with what the library really says about each.
export default function Strands() {
  const { braids } = libraries.braid, [id, setId] = useState('3'), { networks, right, gain, low, high, text } = braids.find((b) => b.id === id);
  const { width, strands } = useMemo(() => weave(networks), [networks]), signed = (n) => `${n < 0 ? '−' : '+'}${Math.abs(n).toFixed(1)}`;
  const strand = ({ body, hair }, color, dark, key) => <g key={key}><path d={body} stroke={color} strokeWidth={width} /><path d={hair} stroke={dark} strokeWidth="1.6" opacity=".6" /></g>;

  return (
    <div className="view">
      <div className="loom" key={id}>
        <svg viewBox="-125 0 250 600" preserveAspectRatio="xMidYMid slice" fill="none" strokeLinejoin="round" aria-hidden="true">
          {strands.map(({ whole, color, dark }) => strand(whole, color, dark, whole.body))}
          {strands.map(({ over }) => over.map(({ gap }) => <path key={gap} className="gap" d={gap} strokeWidth={width + 8} />))}
          {strands.map(({ over, color, dark }) => over.map((arc) => strand(arc, color, dark, arc.body)))}
        </svg>
        <div className="facts">
          <p className="share"><b>{right}%</b> right</p>
          {gain ? (
            <>
              <p className="more">{signed(gain)} points</p>
              <div className="gauge" data-clear={low > 0} style={{ '--low': low, '--high': high }} aria-hidden="true"><i /><span>0</span></div>
              <p>95% interval: <span>{signed(low)} to {signed(high)}</span></p>
            </>
          ) : <p>The best network alone</p>}
        </div>
      </div>
      <div className="controls">
        <Segmented label="How many networks to join" options={braids} value={id} onChange={setId} />
        <p aria-live="polite">{text}</p>
      </div>
    </div>
  );
}
