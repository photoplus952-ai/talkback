/**
 * 04 MORE WORKS: the rest of the works, running.
 * "MORE WORKS" runs huge and pale behind, one line above and one below, each
 * its own way; between them the strip of works runs the other way.
 * It is easy to reach every work: hovering stops the strip, it can be dragged
 * sideways (mouse or finger), the arrow buttons move it one work at a time,
 * and "כל העבודות" opens all the works laid out together. A click on a work
 * opens it large. The strip runs only while the screen is shown.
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

  // ---- controls: arrows + "all works" ----
  const ctrl = el('div', 'mw-ctrl', art);
  ctrl.innerHTML = `<button class="gw-btn" type="button" data-d="-1" aria-label="אחורה">←</button><button class="gw-btn" type="button" data-d="1" aria-label="קדימה">→</button><button class="mw-all" type="button">כל העבודות <span aria-hidden="true">↗</span></button>`;

  // ---- the "all works" sheet ----
  let sheet = null;
  function openAll() {
    if (!sheet) {
      sheet = el('div', 'allw', document.body); sheet.hidden = true; sheet.setAttribute('data-lenis-prevent', '');
      sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.setAttribute('aria-label', 'כל העבודות');
      sheet.innerHTML = `<div class="allw-top"><button class="pv-close" type="button">← BACK</button><span class="allw-t">ALL WORKS</span><span class="allw-n" dir="rtl">${cfg.items.length} עבודות</span></div><div class="allw-grid"></div>`;
      const grid = sheet.querySelector('.allw-grid');
      cfg.items.forEach((it) => {
        const t = el('button', 'allw-it', grid); t.type = 'button';
        t.style.setProperty('--ar', it.ar);
        t.innerHTML = `<img src="${it.poster || it.src}" alt="" loading="lazy" decoding="async"><span class="lb" dir="rtl">${it.name} · ${it.cat}</span>`;
        t.setAttribute('aria-label', `${it.name}, ${it.cat}`);
        t.addEventListener('click', () => openProject([{ name: it.name, cat: it.cat, items: [it] }], 0));
      });
      const close = () => { sheet.hidden = true; document.documentElement.classList.remove('spot-open'); ctrl.querySelector('.mw-all').focus(); };
      sheet.querySelector('.pv-close').addEventListener('click', close);
      addEventListener('keydown', (e) => { if (!sheet.hidden && e.key === 'Escape' && document.querySelector('.pv')?.hidden !== false) close(); });
    }
    sheet.hidden = false; document.documentElement.classList.add('spot-open');
    gsap.fromTo(sheet, { opacity: 0 }, { opacity: 1, duration: 0.3 });
    gsap.fromTo(sheet.querySelectorAll('.allw-it'), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.04, ease: 'power3.out' });
    sheet.querySelector('.pv-close').focus();
  }
  ctrl.querySelector('.mw-all').addEventListener('click', openAll);

  // ---- the motion: one offset that runs, can be dragged and stepped ----
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches || stage.staticMode;
  const wordTweens = reduced ? [] : [
    gsap.fromTo(words[0].run, { xPercent: 0 }, { xPercent: -50, duration: 60, ease: 'none', repeat: -1, paused: true }),
    gsap.fromTo(words[1].run, { xPercent: -50 }, { xPercent: 0, duration: 70, ease: 'none', repeat: -1, paused: true }),
  ];
  let off = 0; let speed = reduced ? 0 : 1; let target = speed; let goal = null;
  const loopW = () => run.scrollWidth / 2 || 1;
  const wrap = (v) => { const w = loopW(); return ((v % w) + w) % w; };
  const hold = () => { target = 0; };
  const resume = () => { if (!reduced) target = 1; };
  let drag = null; let moved = 0; let resumeT = null;
  strip.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hold(); });
  strip.addEventListener('pointerleave', () => { if (!drag) resume(); });
  strip.addEventListener('dragstart', (e) => e.preventDefault());
  strip.addEventListener('pointerdown', (e) => { drag = { x: e.clientX }; moved = 0; goal = null; hold(); });
  addEventListener('pointermove', (e) => {
    if (!drag) return; const k = s.art.getBoundingClientRect().width / 1920 || 1;
    const dx = (e.clientX - drag.x) / k; drag.x = e.clientX; moved += Math.abs(dx); off = wrap(off - dx);
  });
  addEventListener('pointerup', (e) => { if (!drag) return; drag = null; if (e.pointerType !== 'mouse' || !strip.matches(':hover')) resume(); });
  strip.addEventListener('click', (e) => { if (moved > 8) { e.stopPropagation(); e.preventDefault(); } }, true);
  ctrl.querySelectorAll('.gw-btn').forEach((btn) => btn.addEventListener('click', () => {
    hold(); goal = off + +btn.dataset.d * 520;
    clearTimeout(resumeT); resumeT = setTimeout(() => { if (!strip.matches(':hover')) resume(); }, 3500);
  }));
  const shown = () => s.section.style.visibility !== 'hidden' && +getComputedStyle(s.section).opacity > 0;
  gsap.ticker.add((t, dt) => {
    const on = shown();
    wordTweens.forEach((tw) => tw.paused(!on));
    if (!on) return;
    speed += (target - speed) * 0.08;
    if (goal !== null) { const d = goal - off; off += d * 0.14; if (Math.abs(d) < 0.5) { off = goal; goal = null; } }
    else off += speed * dt * 0.09;
    // keep the offset inside one loop; a pending goal moves with it
    const w = loopW();
    if (off >= w) { off -= w; if (goal !== null) goal -= w; } else if (off < 0) { off += w; if (goal !== null) goal += w; }
    run.style.transform = `translate3d(${-off}px, 0, 0)`;
  });

  function scroll(tl, T) {
    const [m0, m1] = T.t4m;
    const [b0] = T.more.build;
    tl.fromTo(s.section, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.5 }, m0 + 2.2)
      .fromTo([b.root, b.num, tag, ctrl], { opacity: 0 }, { opacity: 1, duration: 1, stagger: 0.1 }, b0)
      .fromTo(words.map((w) => w.w), { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 2.2, stagger: 0.3, ease: 'power3.out' }, m0 + 2.4)
      .fromTo(strip, { x: 500, opacity: 0 }, { x: 0, opacity: 1, duration: 2.6, ease: 'power3.out' }, m1 - 1);

    const [e0] = T.t4c;
    tl.to(strip, { y: -60, opacity: 0, duration: 2, ease: 'power2.in' }, e0)
      .to(words.map((w) => w.w), { opacity: 0, duration: 1.8 }, e0)
      .to(s.section, { autoAlpha: 0, duration: 1.5 }, e0 + 1.4);
  }

  return { s, scroll, titles: [] };
}
