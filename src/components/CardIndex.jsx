import { useState } from 'react';
import { libraries } from '../data/content.js';
import { Search } from './Icons.jsx';
import Rich from './Rich.jsx';
import Segmented from './Segmented.jsx';

// A drawer with one card for each page. The card that a search finds comes up in front of the others.
export default function CardIndex() {
  const { cards, searches } = libraries.fehrist, [id, setId] = useState(searches[0].id), { query, finds, text } = searches.find((s) => s.id === id);
  const order = cards.map((card) => card.title).sort((a, b) => (a === finds) - (b === finds)), front = order.at(-1);

  return (
    <div className="view">
      <div className="index" data-found={Boolean(finds)}>
        <p className="query"><Search />{query}</p>
        {!finds && <p className="none">No page matches.</p>}
        <ul className="cards">
          {cards.map(({ title, heading, body }, i) => (
            <li key={title} aria-hidden={title !== finds} data-front={title === front} style={{ '--tab': i, '--at': order.indexOf(title) }}>
              <p className="tab">{title}</p>
              <p className="heading"><Rich>{heading}</Rich></p>
              <p><Rich>{body}</Rich></p>
            </li>
          ))}
        </ul>
      </div>
      <div className="controls">
        <Segmented label="What to search for" options={searches} value={id} onChange={setId} />
        <p aria-live="polite">{text}</p>
      </div>
    </div>
  );
}
