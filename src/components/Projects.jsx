import { useId, useState } from 'react';
import { projects } from '../data/content.js';
import Flow from './Flow.jsx';
import { Chevron } from './Icons.jsx';

function Project({ data, first }) {
  const id = useId(), [open, setOpen] = useState(first);
  // The single-file version of the site has no second page to open.
  const page = import.meta.env.MODE !== 'single' && data.page;
  return (
    <li data-open={open}>
      <div className="head">
        <h3>{page ? <a href={page}>{data.name}</a> : data.name}</h3>
        <div className="about"><p>{data.text}</p><p className="tools">{data.tools}</p></div>
        <div className="acts">
          <a href={data.url} aria-label={`View code of ${data.name}`}>View code</a>
          <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>How it works<Chevron /></button>
        </div>
      </div>
      <div className="drawer" id={id} inert={!open}><div><Flow stages={data.flow} name={data.name} open={open} /></div></div>
    </li>
  );
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="open">
        <h2>{projects.title}</h2>
        <p>{projects.intro}</p>
      </div>
      <ul className="projects">
        {projects.list.map((p, i) => <Project key={p.name} data={p} first={i === 0} />)}
      </ul>
    </section>
  );
}
