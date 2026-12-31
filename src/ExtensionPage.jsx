import ask from './assets/ferry/ask.webp';
import list from './assets/ferry/list.webp';
import Author from './components/Author.jsx';
import Nav from './components/Nav.jsx';
import Rich from './components/Rich.jsx';
import { extension } from './data/content.js';
import { words } from './data/words.js';
import { useNight } from './hooks.js';

// The page of the browser extension of Ferry.
export default function ExtensionPage() {
  const { how, questions } = extension, [night, toggle] = useNight();
  return (
    <>
      <a className="skip" href="#how">Skip the introduction</a>
      <Nav links={extension.sections} night={night} onToggle={toggle} />
      <main>
        <section className="hero library" id="top" aria-label="Introduction">
          <div className="intro">
            <h1 className="claim">{extension.headline}</h1>
            <p className="lead">{extension.lead}</p>
            <div className="btns">{extension.buttons.map(([name, address], i) => <a className={`btn ${i ? '' : 'main'}`} href={address} key={name}>{name}</a>)}</div>
            <p className="now">{extension.now}</p>
          </div>
          <div className="dock">
            <svg viewBox="0 0 720 200" preserveAspectRatio="none" aria-hidden="true">
              <path fill="#14505d" d={`M0 200V22${'q45 -16 90 0t90 0'.repeat(4)}V200Z`} /><path fill="#0d3c47" d={`M0 200V58${'q30 -12 60 0t60 0'.repeat(6)}V200Z`} />
            </svg>
            <img src={ask} width="780" height="933" alt={extension.picture} fetchPriority="high" />
          </div>
        </section>

        <section className="part study" id="how">
          <div className="text">
            <h2>{how.title}</h2>
            <ol className="route">{how.steps.map(([name, text]) => <li key={name}><b>{name}</b> {text}</li>)}</ol>
            <p>{how.after}</p>
          </div>
          <figure className="fig">
            <img className="shot" src={list} width="570" height="708" alt="The list of Ferry: one file is on its way to Google Drive, and another one has arrived" loading="lazy" />
            <figcaption>{how.caption}</figcaption>
          </figure>
        </section>

        <section className="part back" id="questions">
          <h2>Questions</h2>
          <div className="asked">{questions.map(({ question, answer }) => <div key={question}><h3>{question}</h3><p><Rich>{answer}</Rich></p></div>)}</div>
        </section>

        <Author of={extension.author} box={words.ferry.box}><path d={words.ferry.path} /></Author>
      </main>
    </>
  );
}
