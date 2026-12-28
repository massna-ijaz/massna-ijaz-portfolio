import { useState } from 'react';
import coffee from '../assets/baaz/coffee.webp';
import harbor from '../assets/baaz/harbor.webp';
import overpass from '../assets/baaz/overpass.webp';
import parking from '../assets/baaz/parking.webp';
import { libraries } from '../data/content.js';
import Segmented from './Segmented.jsx';

const pictures = { harbor, overpass, parking, coffee };

// A look down at one of four pictures, with the place that Baaz names.
export default function FromAbove() {
  const { sights } = libraries.baaz, [id, setId] = useState(sights[0].id), { says, score, right, shows, text } = sights.find((s) => s.id === id);

  return (
    <div className="view">
      <div className="sky">
        <figure className="sight" key={id} data-right={right}>
          <div><img src={pictures[id]} alt={shows} width="256" height="256" /></div>
          <figcaption>{says} <b>{score}%</b></figcaption>
        </figure>
      </div>
      <div className="controls">
        <Segmented label="Which picture to look at" options={sights} value={id} onChange={setId} />
        <p aria-live="polite">{text}</p>
      </div>
    </div>
  );
}
