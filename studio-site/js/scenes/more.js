/**
 * 04 MORE WORKS: the rest of the works, running.
 * "MORE WORKS" runs huge and pale behind, one line above and one below, each
 * its own way; between them the strip of works runs the other way. Hovering
 * the strip slows it to a stop, the work under the pointer lifts and shows its
 * name; a click opens it large. The strip runs on time (not on scroll) and
 * only while the screen is shown.
 */
import { el, badge } from '../core/text.js';
import { srHeading } from './common.js';
import { openProject, playOnHover } from './spotlight.js';

const isVideo = (it) => it.src.endsWith('.mp4');

export function createMore(stage, cfg) {
  const s = stage.add(cfg, document.getElementById('scene-more'));
  srHeading(s.section, 'MORE WORKS');
  const art = s.art;
  const b = badge(art, cfg.badge, cfg.index);
  const tag = el('div', 'gw-tag', art); tag.textContent = cfg.tagline; tag.setAttribute('aria-hidden', 'true');

  const words = [0, 1].map((k) => {
    const w = el('div', `mw-word mw-word-${k}`, art); w.setAttribute('aria-hidden', 'true');
    const run = el('div', 'mw-run', w);
    const one = Array(4).fill(`<span>${cfg.word}</span>`).join('');
    run.innerHTML = one + one;
    return { w, run };
  });

  const strip = el('div', 'mw-strip', art);
  const run = el('div', 'mw-run', strip);
  const list = el('ul', 'sr-only', s.section);
  // enough copies to fill twice the screen width, so the loop never shows a gap
  const reps = Math.max(2, Math.ceil(8 / cfg.items.length));
  const seq = Array.from({ length: reps }, () => cfg.items).flat();
  const tiles = [...seq, ...seq].map((it, j) => {
    const t = el('button', 'mw-it', run); t.type = 'button';
    if (j >= seq.length) t.tabIndex = -1; // the second copy is only for the loop
    t.setAttribute('aria-label', `${it.name}, ${it.cat}. פתיחה בגדול`);
    t.innerHTML = `${isVideo(it) ? `<video src="${it.src}" poster="${it.poster}" muted loop playsinline preload="metadata"></video>` : `<img src="${it.src}" alt="" loading="lazy" decoding="async">`}<span class="lb" dir="rtl">${it.name} · ${it.cat}</span>`;
    t.addEventListener('click', () => openProject([{ name: it.name, cat: it.cat, items: [it] }], 0));
    playOnHover(t);
    return t;
  });
  cfg.items.forEach((it) => { el('li', '', list).textContent = `${it.name}: ${it.cat}`; });

  const part = {
    layout() {
      const L = cfg.strip[stage.mode] || cfg.strip.desktop;
      Object.assign(strip.style, { top: `${L.top}px`, height: `${L.h}px` });
      tiles.forEach((t, j) => { const it = seq[j % seq.length]; Object.assign(t.style, { width: `${it.ar * L.h}px`, height: `${L.h}px` }); });
      words.forEach(({ w }, k) => { Object.assign(w.style, { top: `${L.word[k]}px`, fontSize: `${L.size}px` }); });
    },
  };
  stage.part(cfg.id, part);
  part.layout();

  // the running motion, paused while the screen is hidden
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches || stage.staticMode;
  const tweens = reduced ? [] : [
    gsap.fromTo(words[0].run, { xPercent: 0 }, { xPercent: -50, duration: 60, ease: 'none', repeat: -1, paused: true }),
    gsap.fromTo(words[1].run, { xPercent: -50 }, { xPercent: 0, duration: 70, ease: 'none', repeat: -1, paused: true }),
    gsap.fromTo(run, { xPercent: -50 }, { xPercent: 0, duration: 16 * cfg.items.length, ease: 'none', repeat: -1, paused: true }),
  ];
  const stripTw = tweens[2];
  strip.addEventListener('pointerenter', (e) => { if (stripTw && e.pointerType === 'mouse') gsap.to(stripTw, { timeScale: 0, duration: 0.6 }); });
  strip.addEventListener('pointerleave', () => { if (stripTw) gsap.to(stripTw, { timeScale: 1, duration: 0.6 }); });
  if (tweens.length) gsap.ticker.add(() => { const on = s.section.style.visibility !== 'hidden' && +getComputedStyle(s.section).opacity > 0; tweens.forEach((t) => t.paused(!on)); });

  function scroll(tl, T) {
    const [m0, m1] = T.t4m;
    const [b0] = T.more.build;
    tl.fromTo(s.section, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.5 }, m0 + 2.2)
      .fromTo([b.root, b.num, tag], { opacity: 0 }, { opacity: 1, duration: 1, stagger: 0.1 }, b0)
      .fromTo(words.map((w) => w.w), { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 2.2, stagger: 0.3, ease: 'power3.out' }, m0 + 2.4)
      .fromTo(strip, { x: 500, opacity: 0 }, { x: 0, opacity: 1, duration: 2.6, ease: 'power3.out' }, m1 - 1);

    const [e0] = T.t4c;
    tl.to(strip, { y: -60, opacity: 0, duration: 2, ease: 'power2.in' }, e0)
      .to(words.map((w) => w.w), { opacity: 0, duration: 1.8 }, e0)
      .to(s.section, { autoAlpha: 0, duration: 1.5 }, e0 + 1.4);
  }

  return { s, scroll, titles: [] };
}
