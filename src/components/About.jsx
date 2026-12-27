import { about } from '../data/content.js';

export default function About() {
  return (
    <section id="about">
      <div className="open">
        <h2>{about.title}</h2>
        <p>{about.text}</p>
      </div>
      <ul className="answers">
        {about.list.map((a) => <li key={a.question}><h3>{a.question}</h3><p>{a.answer}</p></li>)}
      </ul>
    </section>
  );
}
