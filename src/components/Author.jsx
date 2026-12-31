import { person } from '../data/content.js';
import Rich from './Rich.jsx';

// The red end of a page: who made this. Inside is the mark that stands beside the text.
export default function Author({ of, box, children }) {
  return (
    <section className="end alone">
      <div className="write">
        <h2>{of.title}</h2>
        <p><Rich>{of.text}</Rich></p>
        <a className="btn" href="/">{of.more}</a>
        <ul>{person.links.map((l) => <li key={l.name}><a href={l.url} rel="me">{l.name}</a></li>)}</ul>
      </div>
      <svg className="urdu" viewBox={box} aria-hidden="true">{children}</svg>
    </section>
  );
}
