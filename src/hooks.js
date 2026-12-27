import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

export const useBrowserEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export const prefersCalm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// True once the element has been seen (or is close, when a margin is given).
export function useSeen({ margin = '0px', threshold = 0 } = {}) {
  const ref = useRef(null), [seen, setSeen] = useState(false);
  useEffect(() => {
    if (seen || !ref.current) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setSeen(true); }, { rootMargin: margin, threshold });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [seen, margin, threshold]);
  return [ref, seen];
}

// Copies a text, and says for a moment what happened. "box" is the element that shows the text.
export function useCopy(box) {
  const [state, setState] = useState('');
  useEffect(() => {
    if (!state) return undefined;
    const t = setTimeout(() => setState(''), 2600);
    return () => clearTimeout(t);
  }, [state]);
  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setState('Copied');
    } catch {
      // Some browsers refuse this on a page opened from disk, so select the text and copy it the old way.
      const range = document.createRange(), picked = getSelection();
      range.selectNodeContents(box.current);
      picked.removeAllRanges();
      picked.addRange(range);
      setState(document.execCommand('copy') ? 'Copied' : 'Press Ctrl+C');
    }
  };
  return [state, copy, setState];
}

// Day or night. The first choice is made in index.html before anything is painted.
export function useNight() {
  const [night, setNight] = useState(false);
  useEffect(() => { setNight(document.documentElement.dataset.theme === 'night'); }, []);
  const toggle = useCallback(() => {
    const root = document.documentElement, next = root.dataset.theme !== 'night';
    try { localStorage.setItem('view', next ? 'night' : 'day'); } catch { /* private window */ }
    const turn = () => { root.dataset.theme = next ? 'night' : 'day'; flushSync(() => setNight(next)); };
    if (document.startViewTransition && !prefersCalm()) document.startViewTransition(turn);
    else turn();
  }, []);
  return [night, toggle];
}
