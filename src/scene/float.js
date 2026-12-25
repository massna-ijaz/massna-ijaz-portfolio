// The window at the end of the page: a square of true colour that floats over the
// infrared land, follows the pointer, and floats on when the pointer leaves.
import { follow, glide } from './glide.js';

export function floatWindow({ box, peek, inside }) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0, h = 0, s = 0, at = null, aim = null, clock = 2, last = 0, frame = 0, seen = false, paused = false;

  function place() {
    const x = Math.max(0, Math.min(w - s, at[0] - s / 2)), y = Math.max(0, Math.min(h - s, at[1] - s / 2));
    peek.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    inside.style.transform = `translate3d(${-x}px, ${-y}px, 0)`;
  }
  function step(now) {
    frame = requestAnimationFrame(step);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!paused) clock += dt;
    at = follow(at, aim || glide(w, h, clock), dt, aim);
    place();
  }
  const run = () => {
    cancelAnimationFrame(frame);
    if (seen && w && !calm) { last = performance.now(); frame = requestAnimationFrame(step); }
  };

  const sizes = new ResizeObserver(() => {
    w = box.clientWidth; h = box.clientHeight;
    if (!w || !h) return;
    s = Math.round(Math.min(190, w * 0.4, h * 0.4));
    peek.style.width = peek.style.height = `${s}px`;
    inside.style.width = `${w}px`; inside.style.height = `${h}px`;
    at = at ? [Math.min(at[0], w), Math.min(at[1], h)] : glide(w, h, clock);
    place();
    run();
  });
  sizes.observe(box);
  const sight = new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); });
  sight.observe(box);

  const point = (e) => {
    const b = box.getBoundingClientRect();
    aim = [e.clientX - b.left, e.clientY - b.top];
    if (calm && w) { at = aim; place(); }
  };
  const leave = () => { aim = null; };
  const events = { pointermove: point, pointerdown: point, pointerleave: leave, pointercancel: leave };
  for (const [name, act] of Object.entries(events)) box.addEventListener(name, act);

  return {
    pause(value) { paused = value; },
    destroy() {
      cancelAnimationFrame(frame); sizes.disconnect(); sight.disconnect();
      for (const [name, act] of Object.entries(events)) box.removeEventListener(name, act);
    },
  };
}
