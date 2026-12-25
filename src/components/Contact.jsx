import { useEffect, useRef } from 'react';
import { contact, person } from '../data/content.js';
import { useSeen } from '../hooks.js';
import { paintPair } from '../scene/still.js';

export default function Contact() {
  const [ref, near] = useSeen({ margin: '900px' }), [inside, seen] = useSeen({ threshold: 0.35 }), red = useRef(null), real = useRef(null);

  // The same land twice: infrared below, true colour in a square window that follows the pointer.
  useEffect(() => {
    if (!near) return undefined;
    const box = ref.current, paint = () => paintPair(box, red.current, real.current);
    paint();
    let timer = 0;
    const ro = new ResizeObserver(() => { clearTimeout(timer); timer = setTimeout(paint, 150); });
    ro.observe(box);
    const move = (e) => {
      const b = box.getBoundingClientRect();
      box.dataset.live = 'true';
      box.style.setProperty('--x', `${e.clientX - b.left}px`);
      box.style.setProperty('--y', `${e.clientY - b.top}px`);
    };
    box.addEventListener('pointermove', move);
    box.addEventListener('pointerdown', move);
    return () => { clearTimeout(timer); ro.disconnect(); box.removeEventListener('pointermove', move); box.removeEventListener('pointerdown', move); };
  }, [near, ref]);

  return (
    <section className="end" id="contact">
      <div className="write">
        <h2>{contact.title}</h2>
        <p>{contact.text}</p>
        <a className="mail" href={`mailto:${person.email}`}>{person.email}</a>
        <ul>{person.links.map((l) => <li key={l.name}><a href={l.url} rel="me">{l.name}</a></li>)}</ul>
        <p className="note">{contact.note}</p>
      </div>
      <div className="window" ref={(el) => { ref.current = el; inside.current = el; }} data-seen={seen} aria-hidden="true">
        <canvas ref={red} />
        <canvas ref={real} className="true" />
        <i />
      </div>
    </section>
  );
}
