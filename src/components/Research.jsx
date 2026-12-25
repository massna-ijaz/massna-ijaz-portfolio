import { research } from '../data/content.js';
import AttentionFigure from './AttentionFigure.jsx';
import FusionFigure from './FusionFigure.jsx';
import Rich from './Rich.jsx';
import VoteFigure from './VoteFigure.jsx';

function Study({ data, children }) {
  return (
    <article className="study">
      <div className="text">
        <h3>{data.title}</h3>
        {data.text.map((t) => <p key={t}><Rich>{t}</Rich></p>)}
        <p className="status">{data.status}</p>
      </div>
      {children}
    </article>
  );
}

export default function Research() {
  return (
    <section id="research">
      <div className="open">
        <h2>{research.title}</h2>
        <p>{research.intro}</p>
      </div>
      <Study data={research.fusion}><FusionFigure /></Study>
      <Study data={research.attention}><AttentionFigure /></Study>
      <Study data={research.voting}><VoteFigure /></Study>
    </section>
  );
}
