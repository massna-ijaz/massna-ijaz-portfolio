import { useEffect, useRef, useState } from 'react';
import { contact, person } from '../data/content.js';
import { useSeen } from '../hooks.js';
import { floatWindow } from '../scene/float.js';
import { paintPair } from '../scene/still.js';
import { Pause, Play } from './Icons.jsx';

export default function Contact() {
  const [box, near] = useSeen({ margin: '900px' }), red = useRef(null), peek = useRef(null), real = useRef(null), float = useRef(null);
  const [paused, setPaused] = useState(false);

  // The same land twice: infrared below, and true colour inside the floating square.
  useEffect(() => {
    if (!near) return undefined;
    const el = box.current, paint = () => paintPair(el, red.current, real.current);
    paint();
    let timer = 0;
    const ro = new ResizeObserver(() => { clearTimeout(timer); timer = setTimeout(paint, 150); });
    ro.observe(el);
    float.current = floatWindow({ box: el, peek: peek.current, inside: real.current });
    return () => { clearTimeout(timer); ro.disconnect(); float.current.destroy(); };
  }, [near, box]);
  useEffect(() => { float.current?.pause(paused); }, [paused]);

  return (
    <section className="end" id="contact">
      <div className="write">
        <h2>{contact.title}</h2>
        <p>{contact.text}</p>
        <a className="mail" href={`mailto:${person.email}`}>{person.email}</a>
        <ul>{person.links.map((l) => <li key={l.name}><a href={l.url} rel="me">{l.name}</a></li>)}</ul>
        <p className="note">{contact.note}</p>
      </div>
      <div className="window" ref={box}>
        <canvas className="red" ref={red} aria-hidden="true" />
        <div className="peek" ref={peek} aria-hidden="true"><canvas ref={real} /></div>
        <button type="button" className="round" onClick={() => setPaused(!paused)} aria-label={paused ? 'Let the window float' : 'Stop the floating window'}>
          {paused ? <Play /> : <Pause />}
        </button>
      </div>
    </section>
  );
}
