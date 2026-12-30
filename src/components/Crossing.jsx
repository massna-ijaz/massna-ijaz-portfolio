import { useState } from 'react';
import { libraries } from '../data/content.js';
import Segmented from './Segmented.jsx';

const SIZE = 42, GAP = 3, crates = (list) => list.flatMap((count, row) => Array.from({ length: count }, (_, i) => [(i + row / 2) * (SIZE + GAP), -SIZE - row * (SIZE + GAP)]));
const LEFT = crates([2, 1]), RIGHT = crates([3, 2, 1]);
// The water and both banks go on far beyond the sides, so that they fill a wide window as well.
const swell = (y, half, height) => `M-720 600V${y}q${half / 2}-${height} ${half} 0${`t${half} 0`.repeat(2160 / half - 1)}V600Z`;

const Crate = ({ x, y, className }) => (
  <g className={className} transform={`translate(${x} ${y})`}>
    <rect width={SIZE} height={SIZE} /><path d="M5 5H37V37H5Z" />
    <text x={SIZE / 2} y="25.5">48 MB</text>
  </g>
);

// A ferry that carries a file from its site to your drive, past a laptop that has nothing to do with it.
export default function Crossing() {
  const { trips } = libraries.ferry, [id, setId] = useState(trips[0].id), { big, small, more, text } = trips.find((t) => t.id === id);

  return (
    <div className="view">
      <div className="crossing" data-trip={id} key={id}>
        <div className="log"><p><b>{big}</b> {small}</p><p>{more}</p></div>
        <div className="river"><svg viewBox="0 222 640 378" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
          <path className="swell far" d={swell(412, 45, 11)} />
          <path className="shore" d="M-720 600V362H128Q152 362 161 384L192 600Z" /><path className="shore" d="M1440 600V362H498Q474 362 465 384L434 600Z" />
          <g className="stack left" transform="translate(34 362)">{LEFT.map(([x, y]) => <Crate key={`${x} ${y}`} x={x} y={y} />)}</g>
          <g className="stack right" transform="translate(489 362)">{RIGHT.map(([x, y], i) => <Crate key={`${x} ${y}`} x={x} y={y} className={i === RIGHT.length - 1 ? 'last' : ''} />)}</g>
          <g className="post" transform="translate(140 362)"><path d="M-3 0V-62H3V0Z" /><path className="board" d="M-29 -92H29V-58H-29Z" /><text y="-69">wait</text></g>
          <g className="boat"><g>
            <g className="load">{[62, 107].map((x) => <Crate key={x} x={x} y={375 - SIZE} />)}</g>
            <path className="hull" d="M4 353 9 349 39 375H205L235 349 240 353 212 408Q208 414 200 414H44Q36 414 32 408Z" /><path className="stripe" d="M20 385H224L217 396H27Z" />
            <path className="hull" d="M163 375V320H182V375Z" /><path className="stripe" d="M157 320H188V312H157Z" /><path className="window" d="M167 328H178V341H167Z" />
            <path className="mast" d="M172 312V284" /><path className="flag" d="M173 284 196 292 173 300Z" />
          </g></g>
          <path className="swell near" d={swell(424, 30, 8)} />
          <path className="ground" d="M-720 600V540Q-300 522 -20 528Q120 494 300 508T660 512Q1000 500 1440 516V600Z" />
          <g className="laptop" transform="translate(248 556)">
            <g className="lid"><path className="metal" d="M12 0V-84Q12 -92 20 -92H136Q144 -92 144 -84V0Z" /><path className="screen" d="M20 -84H136V-6H20Z" /><text x="30" y="-54">$ ferry send</text><path className="cursor" d="M30 -42H37V-28H30Z" /></g>
            <path className="metal" d="M-6 0H162L154 11Q152 13 148 13H8Q4 13 2 11Z" />
          </g>
        </svg></div>
      </div>
      <div className="controls">
        <Segmented label="What happens on the way" options={trips} value={id} onChange={setId} />
        <p aria-live="polite">{text}</p>
      </div>
    </div>
  );
}
