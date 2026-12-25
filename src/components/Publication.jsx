import { useEffect, useRef, useState } from 'react';
import { publication } from '../data/content.js';
import Rich from './Rich.jsx';
import Segmented from './Segmented.jsx';

export default function Publication() {
  const [style, setStyle] = useState(publication.citations[0].id), [state, setState] = useState(''), box = useRef(null);
  const cite = publication.citations.find((c) => c.id === style);

  useEffect(() => {
    if (!state) return undefined;
    const t = setTimeout(() => setState(''), 2600);
    return () => clearTimeout(t);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(cite.text);
      setState('Copied');
    } catch {
      // Some browsers refuse this on a page opened from disk, so select the text and copy it the old way.
      const range = document.createRange(), picked = getSelection();
      range.selectNodeContents(box.current);
      picked.removeAllRanges();
      picked.addRange(range);
      setState(document.execCommand('copy') ? 'Copied' : 'Press Ctrl+C');
    }
  };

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
          <button type="button" className="btn" onClick={copy}>{state || `Copy ${cite.name}`}</button>
        </div>
        <pre key={style} ref={box} className={style}>{cite.text}</pre>
      </div>
    </section>
  );
}
