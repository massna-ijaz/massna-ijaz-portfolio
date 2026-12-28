import { background, seo } from '../data/content.js';
import Timeline from './Timeline.jsx';

export default function Background() {
  return (
    <section className="back" id="background">
      <div className="open">
        <h2>{background.title}</h2>
        <p><b>Short bio:</b> {seo.bio}</p>
      </div>
      <Timeline groups={background.groups} />
      <div className="lists">
        {background.lists.map((l) => (
          <div key={l.name}>
            <h3>{l.name}</h3>
            <ul>{l.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}
