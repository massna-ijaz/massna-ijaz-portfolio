import { useEffect, useState } from 'react';
import { research } from '../data/content.js';
import { prefersCalm, useSeen } from '../hooks.js';

const VOTES = [1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1].map(Boolean), COUNT = VOTES.length;
const LOW = 6, HIGH = 14;

// How each copy of the scan is flipped, turned, moved or resized.
const VIEWS = VOTES.map((_, i) => {
  const size = i < 8 ? 1 : i < 14 ? 1.18 : 0.88, x = i > 7 ? [0, 6, -6][i % 3] : 0, y = i > 7 ? [0, -6, 6][(i >> 1) % 3] : 0;
  return `translate(${x}%, ${y}%) rotate(${(i % 4) * 90}deg) scale(${(i >> 2) % 2 ? -size : size}, ${size})`;
});

const Scan = () => (
  <svg width="0" height="0" className="hidden" aria-hidden="true">
    <symbol id="scan" viewBox="0 0 100 100">
      <path d="M0 4C46 6 88 26 88 52S44 95 0 97Z" fill="#234257" />
      <g fill="none" stroke="#7FA0B0" strokeLinecap="round" strokeWidth="1.500">
        <path d="M2 18C28 20 52 30 78 44M2 32c24 1 44 8 62 18M2 50c22-3 48-2 82 2M2 68c26-6 44-10 74-8M2 84c22-6 40-12 62-22" opacity=".75" />
        <path d="M22 21c6 8 10 14 18 18M34 60c8 8 14 12 22 14M20 51c8-6 12-8 20-10" opacity=".5" />
      </g>
      <path d="M50 38c4-6 12-5 15 0s1 8-1 12-9 6-14 2-4-9 0-14Z" fill="#FBE3E9" />
      <path d="M49 37l-6-6M65 37l6-5M64 51l5 7M50 52l-7 5M57 34l1-7M66 45l8 1" stroke="#FBE3E9" strokeWidth="1.700" strokeLinecap="round" />
    </symbol>
  </svg>
);

export default function VoteFigure() {
  const [grid, seen] = useSeen({ threshold: 0.5 }), [votes, setVotes] = useState(VOTES), [dealt, setDealt] = useState(COUNT);

  // Deal the twenty views out one by one the first time they come into sight.
  useEffect(() => { if (!prefersCalm()) setDealt(0); }, []);
  useEffect(() => {
    if (!seen || prefersCalm()) return undefined;
    const t = setInterval(() => setDealt((n) => { if (n >= COUNT) clearInterval(t); return Math.min(COUNT, n + 1); }), 110);
    return () => clearInterval(t);
  }, [seen]);

  const yes = votes.slice(0, dealt).filter(Boolean).length, zone = yes >= HIGH ? 'high' : yes <= LOW ? 'low' : 'mid', done = dealt === COUNT;
  const flip = (i) => { setDealt(COUNT); setVotes(votes.map((v, k) => (k === i ? !v : v))); };
  return (
    <figure className="fig voting">
      <Scan />
      <div className="votes" ref={grid} role="group" aria-label="Twenty views of one drawn scan">
        {votes.map((v, i) => (
          <button key={i} type="button" aria-pressed={v} aria-label={`View ${i + 1}, voted ${v ? 'suspicious' : 'clear'}`} data-dealt={i < dealt} onClick={() => flip(i)}>
            <svg viewBox="0 0 100 100" aria-hidden="true" style={{ transform: i < dealt ? VIEWS[i] : 'none' }}><use href="#scan" /></svg>
          </button>
        ))}
      </div>
      <div className="tally" data-zone={done ? zone : ''} aria-hidden="true">
        <div className="track">{votes.map((_, i) => <i key={i} data-on={i < yes} />)}</div>
        <div className="zones"><span className="low">Clear</span><span className="mid">Ask a person</span><span className="high">Suspicious</span></div>
      </div>
      <p className="say" aria-live="polite">
        {done ? `${yes} of 20 views say suspicious. ${{ high: 'The vote is clear: mark the scan as suspicious.', low: 'The vote is clear: no sign found.', mid: 'The vote is split: send the scan to a person.' }[zone]}` : `Counting votes: ${dealt} of 20.`}
      </p>
      <figcaption>{research.voting.caption}</figcaption>
    </figure>
  );
}
