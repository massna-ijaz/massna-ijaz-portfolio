import { useRef } from 'react';
import CardIndex from './components/CardIndex.jsx';
import Crossing from './components/Crossing.jsx';
import Flow from './components/Flow.jsx';
import FromAbove from './components/FromAbove.jsx';
import Nav from './components/Nav.jsx';
import Rich from './components/Rich.jsx';
import Strands from './components/Strands.jsx';
import Touchstone from './components/Touchstone.jsx';
import { libraries, person, projects } from './data/content.js';
import { words } from './data/words.js';
import { useCopy, useNight } from './hooks.js';

const figures = { ferry: Crossing, kasauti: Touchstone, fehrist: CardIndex, baaz: FromAbove, braid: Strands };
const Text = ({ of }) => of.map((p) => <p key={p}><Rich>{p}</Rich></p>);

// The page of one of my Python libraries. "id" is its name in the address.
export default function LibraryPage({ id }) {
  const page = libraries[id], word = words[id], Figure = figures[id], library = projects.list.find((p) => p.page === `/${id}/`);
  const { accuracy, author, code, how, limits } = page;
  const [night, toggle] = useNight(), command = useRef(null), [state, copy] = useCopy(command);
  return (
    <>
      <a className="skip" href="#how">Skip the introduction</a>
      <Nav links={page.sections} night={night} onToggle={toggle} />
      <main>
        <section className="hero library" id="top" aria-label="Introduction">
          <div className="intro">
            <h1>{library.name}<svg className="urdu" viewBox={word.box} role="img" aria-label={word.label ?? `${library.name} in Urdu`}><path id="word" d={word.path} /></svg></h1>
            <p className="lead">{page.lead}</p>
            <div className="install">
              <code ref={command}>{page.command}</code>
              <button type="button" className="btn main" onClick={() => copy(page.command)}>{state || 'Copy'}</button>
            </div>
            <div className="btns">
              <a className="btn" href={page.pypi}>See it on PyPI</a>
              <a className="btn" href={library.url}>View code</a>
            </div>
            <p className="now">{page.now}</p>
          </div>
          <Figure />
        </section>

        <section className="part" id="how">
          <div className="open">
            <h2>{how.title}</h2>
            <Text of={how.text} />
          </div>
          <Flow stages={library.flow} name={library.name} open />
        </section>

        <section className="pub usage" id="code">
          <div className="paper">
            <h2>{code.title}</h2>
            <Text of={code.text} />
            <a className="btn" href={`${library.url}#readme`}>{code.more}</a>
          </div>
          <div className="cite">
            {code.blocks.map((block) => <pre key={block.code ?? block.output} className={`bibtex ${block.output ? 'output' : ''}`}>{block.code ?? block.output}</pre>)}
          </div>
        </section>

        <section className="part study" id="accuracy">
          <div className="text">
            <h2>{accuracy.title}</h2>
            <Text of={accuracy.text} />
          </div>
          <figure className="fig">
            <table className="bars">
              <thead><tr>{accuracy.head.map((name) => <th scope="col" key={name}>{name}</th>)}</tr></thead>
              <tbody>
                {accuracy.rows.map(({ name, scores, own }) => (
                  <tr key={name} data-own={own}>
                    <th scope="row">{name}</th>
                    {scores.map((score, i) => <td key={accuracy.head[i + 1]} style={{ '--score': (100 * score) / (accuracy.full ?? 100) }}>{score.toFixed(1)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
            <figcaption><Rich>{accuracy.caption}</Rich></figcaption>
          </figure>
        </section>

        <section className="part back" id="limits">
          <h2>{limits.title}</h2>
          <div className="columns"><Text of={limits.text} /></div>
        </section>

        <section className="end alone">
          <div className="write">
            <h2>{author.title}</h2>
            <p><Rich>{author.text}</Rich></p>
            <a className="btn" href="/">{author.more}</a>
            <ul>{person.links.map((l) => <li key={l.name}><a href={l.url} rel="me">{l.name}</a></li>)}</ul>
          </div>
          <svg className="urdu" viewBox={word.box} aria-hidden="true"><use href="#word" /></svg>
        </section>
      </main>
    </>
  );
}
