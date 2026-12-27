import { useState } from 'react';
import { libraries } from '../data/content.js';
import Segmented from './Segmented.jsx';

const bare = (word) => word.toLowerCase().replace(/^\W+|\W+$/g, '');
const root = (word) => bare(word).replace(/s$/, '');

// Rubs an answer on the stone: words with a source leave gold, words without one leave none.
export default function Touchstone() {
  const { answers, grammar, passages } = libraries.kasauti, [id, setId] = useState(answers[0].id), { answer, missing, score, text } = answers.find((a) => a.id === id);
  const lost = missing.map(bare), words = answer.split(' ').map((word) => [word, lost.includes(bare(word)) ? 'miss' : grammar.includes(bare(word)) ? undefined : 'hit']);
  const found = new Set(words.filter(([, kind]) => kind === 'hit').map(([word]) => root(word)));

  return (
    <div className="view">
      <div className="stone">
        <div>
          <p className="what">Passages</p>
          {passages.map((p) => (
            <p key={p}>{p.split(' ').map((word, i) => [i > 0 && ' ', found.has(root(word)) ? <mark key={i}>{word}</mark> : word])}</p>
          ))}
        </div>
        <div>
          <p className="what">Answer</p>
          <p className="answer" key={id}>{words.map(([word, kind], i) => [i > 0 && ' ', <span key={i} className={kind} style={{ '--i': i }}>{word}</span>])}</p>
        </div>
        <div className="score" style={{ '--score': score }}>
          <p><b>{score.toFixed(2)}</b> {score < 0.5 ? 'Flagged' : 'Backed'}</p>
          <div className="scale" aria-hidden="true"><i /><span /></div>
        </div>
      </div>
      <div className="controls">
        <Segmented label="Which answer to test" options={answers} value={id} onChange={setId} />
        <p aria-live="polite">{text}</p>
      </div>
    </div>
  );
}
