import { useState } from 'react';
import { hero, lenses, person } from '../data/content.js';
import Scene from './Scene.jsx';
import Segmented from './Segmented.jsx';
import SharpName from './SharpName.jsx';
import { Pause, Play } from './Icons.jsx';

export default function Hero({ night }) {
  const [mode, setMode] = useState('infrared'), [paused, setPaused] = useState(false);
  return (
    <section className="hero" id="top" aria-label="Introduction">
      <div className="intro">
        <SharpName words={[person.first, person.last]} />
        <p className="role">{hero.role}</p>
        <p className="lead">{hero.lead}</p>
        <p className="now">{hero.now}</p>
        <div className="btns">
          <a className="btn main" href="#research">See my research</a>
          <a className="btn" href="#contact">Contact me</a>
          {person.cv && <a className="btn" href={person.cv} download>Download my CV</a>}
        </div>
      </div>
      <div className="view">
        <Scene mode={mode} night={night} paused={paused} />
        <div className="controls">
          <Segmented label="What the lens shows" options={lenses} value={mode} onChange={setMode} />
          <button type="button" className="round" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play the animation' : 'Pause the animation'}>
            {paused ? <Play /> : <Pause />}
          </button>
          <p aria-live="polite">{lenses.find((l) => l.id === mode).text}</p>
        </div>
      </div>
    </section>
  );
}
