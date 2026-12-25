// Runs the moving picture at the top of the page: land, traffic, boats, clouds,
// a plane, and the lens that shows part of it the way a program would see it.
import { WORLD, ROAD, riverPoint, makeLand, readable } from './land.js';
import { makeCloud } from './clouds.js';
import { FILTERS, shares } from './filters.js';
import { follow, glide } from './glide.js';

const ease = (t) => 1 - Math.pow(1 - t, 4);
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

const CARS = Array.from({ length: 12 }, (_, i) => ({
  at: (i * 0.0867 + 0.02) % 1,
  speed: (0.0085 + (i % 4) * 0.0019) * (i % 2 ? 1 : -1),
  colour: ['#ffffff', '#c2154a', '#0c2233', '#f2e9c9', '#7fa7b8'][i % 5],
  lane: i % 3 ? 6 : 13.3,
}));
const BOATS = [{ at: 0.12, speed: 0.0052 }, { at: 0.62, speed: 0.0044 }];
const DRIFT = [
  { x: 330, y: -34, s: 0.92, speed: 5.2 },
  { x: 1010, y: 70, s: 0.74, speed: 4.1 },
  { x: 1500, y: 330, s: 0.8, speed: 4.8 },
];
// The clouds that hide the land at first and then move apart.
const PARTING = [[-0.12, 0.1, 2.5, -1], [0.62, -0.06, 2.6, 1], [0.1, 0.62, 2.7, -1], [0.72, 0.6, 2.5, 1], [0.36, 0.28, 2.2, 1], [0.24, 0.3, 2.1, -1]];

// Three cloud pictures, made once and shared.
const SEEDS = [5, 21, 34], sprites = [];
function addCloud() {
  const c = makeCloud(SEEDS[sprites.length]);
  sprites.push({ ...c, lens: { light: readable(c.light), shadow: readable(c.shadow) } });
}

export function createScene({ box, canvas, lens, portrait, onShares }) {
  const ctx = canvas.getContext('2d', { alpha: false });
  const lctx = lens.getContext('2d', { willReadFrequently: true });
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const want = { mode: 'infrared', night: document.documentElement.dataset.theme === 'night' ? 1 : 0, paused: false };
  let w = 0, h = 0, R = 1, D = 1, zoom = 1, pace = 16, slow = false, land = null, face = null, frame = 0, last = 0, clock = 0, opened = calm ? 1 : 0;
  let dark = want.night, seen = true, aim = null, at = null, tilt = [0, 0], from = null, wipe = 1, told = 0, out = null, before = null, timer = 0, gone = false;

  /* ---------- setting up ---------- */
  function resize() {
    const b = box.getBoundingClientRect(), r = Math.min(window.devicePixelRatio || 1, b.width < 600 ? 2 : 1.75);
    if (!b.width || !b.height || (b.width === w && b.height === h && r === R)) return;
    w = b.width; h = b.height; R = r;
    D = slow ? 1 : R;
    zoom = Math.max((w * 1.6) / WORLD.w, (h * 1.2) / WORLD.h);
    canvas.width = Math.round(w * R); canvas.height = Math.round(h * R);
    land = makeLand(zoom * R);
    land.lens = readable(land.day);
    measureFace();
    draw(performance.now());
  }

  function measureFace() {
    if (!portrait.naturalWidth || !w) return;
    const c = document.createElement('canvas'), fw = portrait.offsetWidth, fh = portrait.offsetHeight;
    if (!fw) return;
    c.width = Math.round(fw * R); c.height = Math.round(fh * R);
    const g = c.getContext('2d', { willReadFrequently: true });
    g.imageSmoothingQuality = 'high';
    g.drawImage(portrait, 0, 0, c.width, c.height);
    face = { image: c, x: portrait.offsetLeft - fw / 2, y: h - fh, w: fw, h: fh };
  }

  /* ---------- drawing the world on any canvas ---------- */
  function world(c, k, ox, oy, night, forLens) {
    const v = view;
    // ground
    c.setTransform(k * v.push, 0, 0, k * v.push, (ox + v.x + (w / 2) * (1 - v.push)) * k, (oy + v.y + (h / 2) * (1 - v.push)) * k);
    const lw = WORLD.w * zoom, lh = WORLD.h * zoom;
    c.imageSmoothingEnabled = true;
    c.drawImage(forLens ? land.lens : land.day, 0, 0, lw, lh);
    if (night > 0) { c.globalAlpha = night; c.drawImage(land.night, 0, 0, lw, lh); c.globalAlpha = 1; }
    c.scale(zoom, zoom);
    for (const b of BOATS) boat(c, b, night);
    for (const a of CARS) car(c, a, night);
    // shadows lie on the ground, clouds float above it and so move a little more
    DRIFT.forEach((d, i) => { const p = place(d, i); c.globalAlpha = 1 - night * 0.6; c.drawImage(forLens ? sprites[i].lens.shadow : sprites[i].shadow, p.x + 46, p.y + 62, p.w, p.h); });
    c.globalAlpha = 1;
    plane(c, night);
    DRIFT.forEach((d, i) => {
      const p = place(d, i);
      c.globalAlpha = 1 - night * 0.72;
      c.drawImage(forLens ? sprites[i].lens.light : sprites[i].light, p.x + tilt[0] * -7, p.y + tilt[1] * -5, p.w, p.h);
    });
    c.globalAlpha = 1;
  }

  function place(d, i) {
    const c = sprites[i], span = WORLD.w + 700;
    return { x: ((d.x + clock * d.speed) % span) - 500, y: d.y, w: c.w * d.s, h: c.h * d.s };
  }

  function car(c, k, night) {
    const [ax, ay] = ROAD.a, [bx, by] = ROAD.b, x = ax + (bx - ax) * k.at, y = ay + (by - ay) * k.at;
    c.save();
    c.translate(x, y); c.rotate(Math.atan2(by - ay, bx - ax)); c.translate(0, k.speed > 0 ? k.lane : -k.lane);
    if (k.speed < 0) c.scale(-1, 1);
    if (night > 0.05) {
      const beam = c.createLinearGradient(8, 0, 50, 0);
      beam.addColorStop(0, `rgba(255,240,200,${0.6 * night})`); beam.addColorStop(1, 'rgba(255,240,200,0)');
      c.fillStyle = beam; c.beginPath(); c.moveTo(7, -2); c.lineTo(50, -9); c.lineTo(50, 9); c.lineTo(7, 2); c.fill();
    }
    c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(-6, -1, 14, 7);
    c.fillStyle = k.colour; c.fillRect(-7, -3.2, 14, 6.4);
    c.fillStyle = 'rgba(12,24,34,.5)'; c.fillRect(0, -2.4, 3, 4.8); c.fillRect(-5, -2.4, 2, 4.8);
    if (night > 0.05) { c.globalAlpha = night; c.fillStyle = '#ff5a5a'; c.fillRect(-8, -3, 1.6, 2); c.fillRect(-8, 1, 1.6, 2); c.fillStyle = '#fff3cf'; c.fillRect(6.4, -3, 1.6, 2); c.fillRect(6.4, 1, 1.6, 2); c.globalAlpha = 1; }
    c.restore();
  }

  function boat(c, b, night) {
    const p = riverPoint(b.at);
    c.save();
    c.translate(p.x + Math.cos(p.angle + 1.57) * 9, p.y + Math.sin(p.angle + 1.57) * 9); c.rotate(p.angle);
    c.strokeStyle = `rgba(255,255,255,${0.42 - night * 0.22})`; c.lineWidth = 1.4;
    for (const side of [-1, 1]) { c.beginPath(); c.moveTo(6, side * 3); c.quadraticCurveTo(-22, side * 7, -48, side * 14); c.stroke(); }
    c.fillStyle = 'rgba(0,10,20,.35)'; c.beginPath(); c.ellipse(2, 5, 13, 5, 0, 0, 7); c.fill();
    c.fillStyle = night > 0.5 ? '#aebccb' : '#f7f8f6'; c.beginPath(); c.moveTo(16, 0); c.quadraticCurveTo(8, -6, -12, -5); c.lineTo(-12, 5); c.quadraticCurveTo(8, 6, 16, 0); c.fill();
    c.fillStyle = '#b98a5c'; c.fillRect(-8, -3, 11, 6); c.fillStyle = '#2b4c5e'; c.fillRect(-3, -2.4, 5, 4.8);
    if (night > 0.05) { c.globalAlpha = night; c.fillStyle = '#ffe9b0'; c.beginPath(); c.arc(12, 0, 1.8, 0, 7); c.fill(); c.globalAlpha = 1; }
    c.restore();
  }

  function plane(c, night) {
    const lap = 34, t = ((clock + 29) % lap) / 13;
    if (t > 1) return;
    const x = -90 + t * (WORLD.w + 180), y = 410 - t * 390, a = Math.atan2(-390, WORLD.w + 180);
    const shape = () => {
      c.beginPath();
      c.moveTo(27, 0); c.quadraticCurveTo(23, -3.4, 15, -3.6); c.lineTo(7, -3.6); c.lineTo(-6, -25); c.lineTo(-12, -25); c.lineTo(-5, -3.4);
      c.lineTo(-18, -2.8); c.lineTo(-24, -10); c.lineTo(-28, -10); c.lineTo(-25, 0);
      c.lineTo(-28, 10); c.lineTo(-24, 10); c.lineTo(-18, 2.8); c.lineTo(-5, 3.4); c.lineTo(-12, 25); c.lineTo(-6, 25); c.lineTo(7, 3.6); c.lineTo(15, 3.6); c.quadraticCurveTo(23, 3.4, 27, 0);
      c.fill();
    };
    c.save(); c.translate(x + 44, y + 58); c.rotate(a); c.fillStyle = `rgba(8,18,26,${0.3 - night * 0.18})`; shape(); c.restore();
    c.save(); c.translate(x, y); c.rotate(a);
    c.fillStyle = night > 0.5 ? '#aebccb' : '#fbfcfc'; shape();
    c.fillStyle = '#c2154a'; c.fillRect(-26, -1.6, 7, 3.2);
    if (night > 0.05 && clock % 1.2 < 0.16) { c.fillStyle = '#ff6b6b'; c.beginPath(); c.arc(-9, -25, 2.6, 0, 7); c.arc(-9, 25, 2.6, 0, 7); c.fill(); }
    c.restore();
  }

  function parting(p) {
    // haze first, then big clouds sliding out to the sides
    ctx.setTransform(R, 0, 0, R, 0, 0);
    const sky = dark > 0.5 ? '24,40,60' : '222,233,237';
    ctx.fillStyle = `rgba(${sky},${Math.pow(1 - p, 2.2)})`; ctx.fillRect(0, 0, w, h);
    PARTING.forEach(([x, y, s, side], i) => {
      const c = sprites[i % 3], cw = c.w * s * (w / 760), ch = c.h * s * (w / 760);
      ctx.globalAlpha = Math.min(1, (1 - p) * 1.9) * (dark > 0.5 ? 0.35 : 1);
      ctx.drawImage(c.light, x * w - cw * 0.18 + side * p * w * (0.95 + (i % 3) * 0.14), y * h - ch * 0.2 - p * h * 0.1, cw, ch);
    });
    ctx.globalAlpha = 1;
  }

  /* ---------- one frame ---------- */
  const view = { x: 0, y: 0, push: 1 };

  function draw(now) {
    if (!land || sprites.length < SEEDS.length) return;
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    const moving = !want.paused && !calm;
    if (moving) {
      clock += dt;
      for (const k of [...CARS, ...BOATS]) k.at = (k.at + k.speed * dt + 1) % 1;
    }
    opened = Math.min(1, opened + dt / 2.1);
    dark += clamp(want.night - dark, -dt / 0.7, dt / 0.7);
    if (calm) dark = want.night;
    wipe = calm ? 1 : Math.min(1, wipe + dt / 0.36);

    const p = ease(opened), scroll = clamp(window.scrollY, 0, h), lead = aim && !calm ? [aim[0] / w * 2 - 1, aim[1] / h * 2 - 1] : [0, 0];
    const lean = calm ? 1 : 1 - Math.exp(-dt * 5);
    tilt = [tilt[0] + (lead[0] - tilt[0]) * lean, tilt[1] + (lead[1] - tilt[1]) * lean];

    const roomX = WORLD.w * zoom - w - 24, roomY = WORLD.h * zoom - h;
    view.x = -12 - roomX * (0.5 - 0.5 * Math.cos((clock * 2 * Math.PI) / 120 + 0.75)) - tilt[0] * 7;
    // the road stays in sight above the head, however large the screen is
    const top = Math.min(roomY - 8, 62 * zoom);
    view.y = -top - tilt[1] * 5 + (calm ? 0 : Math.min(top - 6, scroll * 0.09));
    view.push = 1 + (1 - p) * 0.14;

    world(ctx, R, 0, 0, dark, false);
    if (p < 1) parting(p);
    const fx = -tilt[0] * 13, fy = calm ? 0 : Math.max(0, tilt[1] * 6) + scroll * 0.05;
    portrait.style.transform = `translate3d(calc(-50% + ${fx.toFixed(2)}px), ${fy.toFixed(2)}px, 0)`;

    magnify(dt, fx, fy, now);
  }

  function magnify(dt, fx, fy, now) {
    const s = Math.round(Math.min(180, w * 0.4, h * 0.32));
    const goal = aim || (calm ? [w * 0.64, h * 0.42] : glide(w, h, clock));
    at = at && !calm ? follow(at, goal, dt, aim) : goal;
    const x = Math.round(clamp(at[0] - s / 2, 0, w - s) * D) / D, y = Math.round(clamp(at[1] - s / 2, 0, h - s) * D) / D, px = Math.round(s * D);
    if (lens.width !== px) {
      lens.width = lens.height = px;
      lens.style.width = lens.style.height = `${s}px`;
      out = lctx.createImageData(px, px); before = lctx.createImageData(px, px);
    }
    world(lctx, D, -x, -y, 0, true);
    if (face) {
      lctx.setTransform(D, 0, 0, D, 0, 0);
      lctx.drawImage(face.image, face.x + fx - x, face.y + fy - y, face.w, face.h);
    }
    const pixels = lctx.getImageData(0, 0, px, px);
    FILTERS[want.mode](pixels, out.data, D);
    lctx.putImageData(out, 0, 0);
    if (wipe < 1 && from) {
      // the new filter sweeps down over the old one
      FILTERS[from](pixels, before.data, D);
      const cut = Math.round(ease(wipe) * px);
      if (cut < px) lctx.putImageData(before, 0, 0, 0, cut, px, px - cut);
      lctx.setTransform(1, 0, 0, 1, 0, 0); lctx.fillStyle = '#fff'; lctx.fillRect(0, cut - 1.5 * D, px, 3 * D);
    }
    lens.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    lens.style.opacity = opened > 0.32 ? 1 : 0;
    if (want.mode === 'cover' && now - told > 240) { told = now; onShares?.(shares); }
  }

  /* ---------- keeping it running ---------- */
  function loop(now) {
    frame = requestAnimationFrame(loop);
    if (!seen) return;
    // a phone that cannot keep up gets a coarser lens, which is by far the heaviest part
    if (!slow && opened === 1 && now - last < 200) {
      pace += (now - last - pace) * 0.04;
      if (pace > 24) { slow = true; D = 1; }
    }
    draw(now);
  }
  const nudge = () => { if (calm) draw(performance.now()); };

  const point = (e) => { const b = box.getBoundingClientRect(); aim = [e.clientX - b.left, e.clientY - b.top]; nudge(); };
  const leave = () => { aim = null; };
  box.addEventListener('pointermove', point);
  box.addEventListener('pointerdown', point);
  box.addEventListener('pointerleave', leave);
  box.addEventListener('pointercancel', leave);
  const sizes = new ResizeObserver(() => { clearTimeout(timer); timer = setTimeout(resize, 140); });
  sizes.observe(box);
  const sight = new IntersectionObserver(([e]) => { seen = e.isIntersecting; last = performance.now(); });
  sight.observe(box);
  const ready = () => { measureFace(); nudge(); };
  portrait.addEventListener('load', ready);

  // Drawing the land and the clouds takes a moment, so it is done piece by piece:
  // in between, the page can still answer a tap or a scroll.
  const pause = () => new Promise((go) => { setTimeout(go); });
  (async () => {
    await pause();
    if (gone) return;
    resize();
    while (sprites.length < SEEDS.length) {
      await pause();
      if (gone) return;
      if (sprites.length < SEEDS.length) addCloud();
    }
    if (calm) draw(performance.now());
    else frame = requestAnimationFrame((t) => { last = t; loop(t); });
    // have the night ready before anybody asks for it
    (window.requestIdleCallback ?? setTimeout)(() => { if (!gone && land) ctx.drawImage(land.night, 0, 0, 1, 1); });
  })();

  return {
    set({ mode, night, paused }) {
      if (mode && mode !== want.mode) { from = want.mode; want.mode = mode; wipe = 0; told = 0; }
      const turned = want.night !== (night ? 1 : 0);
      want.night = night ? 1 : 0; want.paused = paused;
      // where the browser fades the whole page, the picture changes at once and fades with it
      if (turned && document.startViewTransition) { dark = want.night; draw(performance.now()); }
      nudge();
    },
    destroy() {
      gone = true;
      cancelAnimationFrame(frame); clearTimeout(timer); sizes.disconnect(); sight.disconnect();
      portrait.removeEventListener('load', ready);
      box.removeEventListener('pointermove', point); box.removeEventListener('pointerdown', point);
      box.removeEventListener('pointerleave', leave); box.removeEventListener('pointercancel', leave);
    },
  };
}
