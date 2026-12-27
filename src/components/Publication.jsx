import { useRef, useState } from 'react';
import { publication } from '../data/content.js';
import { useCopy } from '../hooks.js';
import Rich from './Rich.jsx';
import Segmented from './Segmented.jsx';

export default function Publication() {
  const [style, setStyle] = useState(publication.citations[0].id), box = useRef(null), [state, copy, setState] = useCopy(box);
  const cite = publication.citations.find((c) => c.id === style);

  return (
    <section className="pub" id="publication">
      <div className="paper">
        <h2>{publication.title}</h2>
        <p><Rich>{publication.authors}</Rich></p>
        <p>{publication.about}</p>
        <a className="btn main" href={publication.url}>Read the paper</a>
      </div>
      <div className="cite">
        <div className="row">
          <Segmented label="Citation style" options={publication.citations} value={style} onChange={(id) => { setStyle(id); setState(''); }} />
          <button type="button" className="btn" onClick={() => copy(cite.text)}>{state || `Copy ${cite.name}`}</button>
        </div>
        <pre key={style} ref={box} className={style}>{cite.text}</pre>
      </div>
    </section>
  );
}
