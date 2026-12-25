import { useEffect, useState } from 'react';
import { useSeen } from '../hooks.js';

const START = Date.UTC(2023, 6, 1), END = Date.UTC(2027, 6, 31), YEARS = [2024, 2025, 2026, 2027];
const at = (ms) => ((ms - START) / (END - START)) * 100;

// "2026-06" means the whole month; "2026-06-29" means that day.
function day(text, last) {
  const [y, m, d] = text.split('-').map(Number);
  return d ? Date.UTC(y, m - 1, d + (last ? 1 : 0)) : Date.UTC(y, m - 1 + (last ? 1 : 0), 1);
}

const LINES = YEARS.map((y) => `linear-gradient(var(--panel-line), var(--panel-line)) ${at(Date.UTC(y, 0, 1)).toFixed(2)}% 0 / 1px 100% no-repeat`).join(', ');

function Bar({ from, to, ahead }) {
  return <i className={ahead ? 'span ahead' : 'span'} style={{ left: `${from}%`, width: `${Math.max(1.2, to - from)}%`, '--at': from / 100, '--long': (to - from) / 100 }} />;
}

export default function Timeline({ groups }) {
  const [ref, seen] = useSeen({ margin: '0px 0px -30%' }), [today, setToday] = useState(Date.UTC(2026, 11, 25));
  useEffect(() => { setToday(Math.min(END, Date.now())); }, []);

  return (
    <div className="timeline" ref={ref} data-seen={seen} style={{ '--now': `${at(today)}%`, '--lines': LINES }}>
      <div className="years" aria-hidden="true">
        {YEARS.map((y) => <span key={y} style={{ left: `${at(Date.UTC(y, 0, 1))}%` }}>{y}</span>)}
        <span className="now">Now</span>
      </div>
      {groups.map((g) => (
        <section key={g.name} aria-label={g.name} className={`${g.kind}-kind`}>
          <h3>{g.name}</h3>
          <ol>
            {g.items.map((it) => {
              const from = at(day(it.from)), end = it.to ? at(day(it.to, true)) : at(today), split = Math.min(end, at(today));
              return (
                <li key={it.title}>
                  <div className="what">
                    <b>{it.title}</b>
                    <div><span>{it.place}</span><span>{it.when}</span></div>
                    {it.text && <p>{it.text}</p>}
                  </div>
                  <div className="lane" aria-hidden="true">
                    <Bar from={from} to={split} />
                    {end > split && <Bar from={split} to={end} ahead />}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}
