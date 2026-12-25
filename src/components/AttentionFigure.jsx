import { useEffect, useRef, useState } from 'react';
import { research } from '../data/content.js';
import { prefersCalm, useSeen } from '../hooks.js';
import { CHANNELS, N, PICTURES, channels, crop, paintMap } from '../scene/channels.js';
import Segmented from './Segmented.jsx';

const { steps, caption } = research.attention;

function Thumb({ picture, ready }) {
  const ref = useRef(null);
  useEffect(() => { if (ready) ref.current.getContext('2d').drawImage(crop(picture, 96), 0, 0); }, [ready, picture]);
  return <canvas ref={ref} width="96" height="96" aria-hidden="true" />;
}

function Channel({ name, data }) {
  const ref = useRef(null);
  useEffect(() => { if (data) paintMap(ref.current, data.map); }, [data]);
  const mean = data?.mean ?? 0, weight = data?.weight ?? 0, shade = Math.pow(mean, 0.8);
  return (
    <li style={{ '--weight': weight, '--shade': `rgb(${12 + 243 * shade} ${34 + 190 * shade} ${51 + 180 * shade})` }}>
      <div className="map">
        <canvas ref={ref} width={N} height={N} role="img" aria-label={`Feature map: ${name}`} />
        <span className="dot"><b>{mean.toFixed(2)}</b></span>
      </div>
      <div className="weight"><i /><b>{weight.toFixed(2)}</b></div>
      {name}
    </li>
  );
}

export default function AttentionFigure() {
  const [near, ready] = useSeen({ margin: '700px' }), [view, seen] = useSeen({ threshold: 0.6 });
  const [picture, setPicture] = useState('river'), [step, setStep] = useState('filter'), [data, setData] = useState(null), touched = useRef(false);

  // The filters run once, a little before the figure comes into view, when the browser has a free moment.
  useEffect(() => {
    if (!ready) return undefined;
    const soon = window.requestIdleCallback ?? setTimeout, drop = window.cancelIdleCallback ?? clearTimeout, id = soon(() => setData(channels()));
    return () => drop(id);
  }, [ready]);

  // Walk through the four steps once.
  useEffect(() => {
    if (!seen) return undefined;
    if (prefersCalm()) { setStep('rescale'); return undefined; }
    const timers = steps.slice(1).map((s, i) => setTimeout(() => { if (!touched.current) setStep(s.id); }, 2000 + i * 2200));
    return () => timers.forEach(clearTimeout);
  }, [seen]);

  const choose = (set) => (v) => { touched.current = true; set(v); };
  return (
    <figure className="fig attention" ref={near} data-step={step}>
      <Segmented label="Picture" className="pictures" value={picture} onChange={choose(setPicture)} options={PICTURES.map((p) => ({ ...p, art: <Thumb picture={p} ready={data !== null} /> }))} />
      <ul className="maps" ref={view}>{CHANNELS.map((name, i) => <Channel key={name} name={name} data={data?.[picture][i]} />)}</ul>
      <Segmented label="Step" className="steps" value={step} onChange={choose(setStep)} options={steps.map((s, i) => ({ id: s.id, name: `${i + 1}. ${s.name}` }))} />
      <p className="say" aria-live="polite">{steps.find((s) => s.id === step).text}</p>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
