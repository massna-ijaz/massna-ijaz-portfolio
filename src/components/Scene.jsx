import { useEffect, useRef } from 'react';
import portrait from '../assets/massna-ijaz.webp';
import { createScene } from '../scene/engine.js';
import { CLASSES } from '../scene/filters.js';
import { hero, person } from '../data/content.js';

export default function Scene({ mode, night, paused }) {
  const box = useRef(null), land = useRef(null), lens = useRef(null), face = useRef(null), scene = useRef(null), bars = useRef([]);

  useEffect(() => {
    const onShares = (share) => bars.current.forEach((el, i) => { el.textContent = `${Math.round(share[i] * 100)}%`; });
    scene.current = createScene({ box: box.current, canvas: land.current, lens: lens.current, portrait: face.current, onShares });
    return () => scene.current.destroy();
  }, []);

  useEffect(() => { scene.current?.set({ mode, night, paused }); }, [mode, night, paused]);

  return (
    <div className="scene" ref={box}>
      <canvas className="land" ref={land} aria-hidden="true" />
      <img className="portrait" ref={face} src={portrait} alt={`Portrait of ${person.first} ${person.last}, ${hero.role.toLowerCase()}`} width="546" height="504" fetchPriority="high" />
      <canvas className="lens" ref={lens} aria-hidden="true" />
      <div className="shares" data-on={mode === 'cover'} aria-hidden="true">
        {CLASSES.map((c, i) => (
          <span key={c.name} style={{ background: `rgb(${c.colour})`, color: c.dark ? '#fff' : '#0c2233' }}>
            <b>{c.name}</b><i ref={(el) => { if (el) bars.current[i] = el; }}>0%</i>
          </span>
        ))}
      </div>
    </div>
  );
}
