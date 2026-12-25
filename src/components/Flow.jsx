import { useState } from 'react';
import { useBrowserEffect, useSeen } from '../hooks.js';

// Draws the steps of a system as boxes and lets a pulse run through the lines between them.
// "stages" is a list of columns, and every column is a list of boxes.
export default function Flow({ stages, name, open }) {
  const [box, seen] = useSeen({ threshold: 0.5 }), [lines, setLines] = useState({ w: 0, h: 0, paths: [] });

  useBrowserEffect(() => {
    const el = box.current;
    const measure = () => {
      const area = el.getBoundingClientRect(), down = getComputedStyle(el).flexDirection === 'column';
      const columns = [...el.querySelectorAll('ul')].map((u) => [...u.children].map((c) => {
        const b = c.getBoundingClientRect();
        return { l: b.left - area.left, r: b.right - area.left, t: b.top - area.top, b: b.bottom - area.top };
      }));
      const mid = (a, b) => (a + b) / 2, paths = [];
      columns.slice(1).forEach((to, i) => columns[i].forEach((p) => to.forEach((q) => {
        const [x1, y1, x2, y2] = down ? [mid(p.l, p.r), p.b, mid(q.l, q.r), q.t] : [p.r, mid(p.t, p.b), q.l, mid(q.t, q.b)];
        const [cx, cy] = [mid(x1, x2), mid(y1, y2)];
        paths.push({ stage: i, d: down ? `M${x1} ${y1}C${x1} ${cy} ${x2} ${cy} ${x2} ${y2}` : `M${x1} ${y1}C${cx} ${y1} ${cx} ${y2} ${x2} ${y2}` });
      })));
      setLines({ w: area.width, h: area.height, paths });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [box, stages]);

  return (
    <div className="flow" ref={box} data-run={open && seen} role="group" aria-label={`How ${name} works, step by step`} style={{ '--stages': stages.length }}>
      <svg width={lines.w} height={lines.h} aria-hidden="true">
        {lines.paths.map(({ d }, i) => <path key={i} d={d} />)}
        {lines.paths.map(({ d, stage }, i) => <path key={`p${i}`} className="pulse" pathLength="100" d={d} style={{ '--stage': stage }} />)}
      </svg>
      {stages.map((column, i) => (
        <ul key={i} style={{ '--stage': i }}>{column.map((step) => <li key={step}>{step}</li>)}</ul>
      ))}
    </div>
  );
}
