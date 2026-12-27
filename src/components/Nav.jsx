import { useEffect, useRef, useState } from 'react';
import { useBrowserEffect } from '../hooks.js';
import { person } from '../data/content.js';
import { Moon, Sun } from './Icons.jsx';

const HOME = [
  ['top', `${person.first} ${person.last}`], ['research', 'Research'], ['publication', 'Publication'],
  ['projects', 'Projects'], ['background', 'Background'], ['contact', 'Contact'],
];

// A link is the id of a section on this page, or an address that starts with a slash.
export default function Nav({ links = HOME, night, onToggle }) {
  const list = useRef(null), marker = useRef(null), [here, setHere] = useState('top');

  // Which section is in the middle of the screen?
  useEffect(() => {
    const io = new IntersectionObserver((seen) => seen.forEach((e) => { if (e.isIntersecting) setHere(e.target.id); }), { rootMargin: '-45% 0px -50%' });
    links.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [links]);

  // Slide the marker under that link, and keep the link in view on small screens.
  useBrowserEffect(() => {
    const move = () => {
      const a = list.current?.querySelector('[aria-current]');
      if (!a) return;
      marker.current.style.transform = `translateX(${a.offsetLeft}px)`;
      marker.current.style.width = `${a.offsetWidth}px`;
      list.current.scrollTo({ left: a.offsetLeft - list.current.clientWidth / 2 + a.offsetWidth / 2, behavior: 'smooth' });
    };
    move();
    const ro = new ResizeObserver(move);
    ro.observe(list.current);
    return () => ro.disconnect();
  }, [here]);

  return (
    <nav className="nav" aria-label="Sections">
      <ul ref={list}>
        {links.map(([id, name]) => <li key={id}><a href={id[0] === '/' ? id : `#${id}`} aria-current={here === id ? 'true' : undefined}>{name}</a></li>)}
        <li className="marker" ref={marker} aria-hidden="true" />
      </ul>
      <button type="button" className="toggle" onClick={onToggle} aria-label={night ? 'Switch to day view' : 'Switch to night view'}>
        {night ? <Sun /> : <Moon />}<span>{night ? 'Day' : 'Night'}</span>
      </button>
    </nav>
  );
}
