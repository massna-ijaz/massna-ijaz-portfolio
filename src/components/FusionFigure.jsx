import { useEffect, useMemo, useRef, useState } from 'react';
import { networks, research } from '../data/content.js';
import { prefersCalm, useSeen } from '../hooks.js';
import { squarify } from '../scene/squarify.js';
import Segmented from './Segmented.jsx';
import { Cross } from './Icons.jsx';

const ALL = networks.map((n) => n.name), BEST = networks.filter((n) => n.best).map((n) => n.name), TOP3 = ['ResNet-152', 'ResNet-101', 'ResNet-50'];
const features = (names) => networks.filter((n) => names.includes(n.name)).reduce((s, n) => s + n.features, 0);
const TOTAL = features(ALL), same = (a, b) => a.length === b.length && a.every((n) => b.includes(n));
const FAMILIES = [['resnet', 'ResNet'], ['efficient', 'EfficientNet'], ['vgg', 'VGG'], ['alex', 'AlexNet-style']];

function plots(names, [W, H]) {
  // the same number of features always takes the same amount of land
  const k = Math.sqrt(features(names) / TOTAL);
  return squarify(networks.filter((n) => names.includes(n.name)).map((n) => ({ key: n.name, value: n.features })), W * k, H * k);
}

export default function FusionFigure() {
  const [picked, setPicked] = useState(ALL), [size, setSize] = useState([640, 408]), touched = useRef(false);
  const [field, seen] = useSeen({ threshold: 0.75 });

  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setSize([e.contentRect.width, e.contentRect.height]));
    ro.observe(field.current);
    return () => ro.disconnect();
  }, [field]);

  // Show the finding once, unless the visitor is already trying things out.
  useEffect(() => {
    if (!seen) return undefined;
    const t = setTimeout(() => { if (!touched.current) setPicked(BEST); }, prefersCalm() ? 0 : 1500);
    return () => clearTimeout(t);
  }, [seen]);

  const home = useMemo(() => plots(ALL, size), [size]), now = useMemo(() => plots(picked, size), [picked, size]);
  const pick = (names) => { touched.current = true; if (names.length) setPicked(names); };
  const sum = features(picked), n = sum.toLocaleString('en');
  let say;
  if (picked.length === ALL.length) say = `All sixteen networks: ${n} features for every image.`;
  else if (same(picked, BEST)) say = `The best five: ${n} features. That is ${(TOTAL / sum).toFixed(2)} times fewer, with no significant loss of accuracy.`;
  else if (same(picked, TOP3)) say = `The best three: ${n} features. I tested this set too.`;
  else if (picked.length === 1) say = `One network alone: ${n} features. A mix is only worth it if it beats the best single network.`;
  else say = `${picked.length} networks: ${n} features. This is your own mix, so there is no result for it here.`;

  return (
    <figure className="fig">
      <Segmented
        label="Networks to combine" options={[{ id: 'all', name: 'All sixteen' }, { id: 'best', name: 'Best five' }]}
        value={picked.length === ALL.length ? 'all' : same(picked, BEST) ? 'best' : ''} onChange={(id) => pick(id === 'all' ? ALL : BEST)}
      />
      <div className="plots" ref={field} role="group" aria-label="Networks in the mix">
        {networks.map((net, i) => {
          const on = picked.includes(net.name), [x, y, w, h] = on ? now[net.name] : home[net.name], pct = (v, of) => `${((v / of) * 100).toFixed(3)}%`;
          // in a small field the colour already tells the family, so "B7" or "152" is enough
          const short = net.name.startsWith('Alex') ? 'AlexNet' : net.name.split('-').pop();
          return (
            <button
              type="button" key={net.name} className={`plot ${net.family}`} data-on={on} disabled={!on} aria-hidden={!on}
              data-room={h > 62 && w > 64 ? 'full' : h > 30 && w > short.length * 9.8 + 14 ? 'name' : 'none'}
              aria-label={`${net.name} ${net.features.toLocaleString('en')} features, leave it out`} title={`${net.name}, ${net.features.toLocaleString('en')} features`}
              style={{ left: pct(x, size[0]), top: pct(y, size[1]), width: pct(w, size[0]), height: pct(h, size[1]), '--turn': `${(i * 47) % 180}deg` }}
              onClick={() => pick(picked.filter((p) => p !== net.name))}
            >
              <span className="soil"><b>{w > net.name.length * 7.9 + 22 ? net.name : short}</b>{' '}<i>{net.features.toLocaleString('en')}</i><em><Cross /></em></span>
            </button>
          );
        })}
      </div>
      <ul className="key">{FAMILIES.map(([id, name]) => <li key={id}><i className={id} />{name}</li>)}</ul>
      <p className="say" aria-live="polite">{say}</p>
      <figcaption>{research.fusion.caption}</figcaption>
    </figure>
  );
}
