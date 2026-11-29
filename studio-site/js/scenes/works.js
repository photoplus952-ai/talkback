/**
 * 04 READY TO SEE?
 * The answer to the question: a wall of every work, each one whole at its own
 * proportions (nothing cropped). The works arrive in black and white and turn
 * to colour one after another as you scroll; hovering lifts a work into colour.
 * A click opens the spotlight view: the work large and complete, a huge
 * outlined number, the name and arrows, with a cobalt wipe between works.
 */
import { headline, copy, tagline, badge, el } from '../core/text.js';
import { srHeading } from './common.js';

/** justified rows: each row holds `counts[i]` works and fills width w exactly */
function justify(items, w, counts, gap) {
  const rows = []; let i = 0;
  for (const n of counts) {
    const idx = items.slice(i, i + n).map((_, j) => i + j); i += n;
    const sum = idx.reduce((a, k) => a + items[k].ar, 0);
    rows.push({ idx, h: (w - gap * (idx.length - 1)) / sum });
  }
  return rows;
}

export function createWorks(stage, cfg) {
  const s = stage.add(cfg, document.getElementById('scene-works'));
  const art = s.art;
  srHeading(s.section, 'ready TO SEE? SELECTED WORKS');

  const LG = (n) => stage.group(cfg.id, n, el('div', 'layout', art));
  const gHead = LG('head'); const gCopy = LG('copy');
  const b = badge(gHead, cfg.badge, cfg.index);
  const words = cfg.title.map((t) => headline(gHead, t));
  const tag = tagline(gCopy, cfg.tagline);
  const c = copy(gCopy, cfg.copy);

  // ---- the wall ----
  const wall = el('div', 'wall', art);
  const list = el('ul', 'sr-only', s.section);
  const tiles = cfg.items.map((it, i) => {
    const t = el('button', 'tile', wall);
    t.type = 'button';
    t.setAttribute('aria-label', `${it.name}, ${it.cat}. פתיחה בגדול`);
    const still = it.poster || it.src;
    t.innerHTML = `<span class="g"><img src="${still}" alt="" loading="lazy" decoding="async"></span>`
      + `<span class="c">${it.src.endsWith('.mp4') ? `<video src="${it.src}" poster="${it.poster}" muted loop playsinline preload="metadata"></video>` : `<img src="${it.src}" alt="" loading="lazy" decoding="async">`}</span>`
      + `<span class="lbl" dir="rtl"><b>${it.name}</b> · ${it.cat}</span>`;
    el('li', '', list).textContent = `${it.name} — ${it.cat}`;
    t.addEventListener('click', () => openWork(i));
    const v = t.querySelector('video');
    if (v) { t.addEventListener('pointerenter', () => v.play().catch(() => {})); t.addEventListener('pointerleave', () => v.pause()); }
    return t;
  });

  // place the tiles for the current layout (desktop / mobile)
  const wallPart = {
    layout() {
      const W = cfg.wall[stage.mode] || cfg.wall.desktop;
      const gap = stage.mode === 'mobile' ? 16 : 18;
      const rows = justify(cfg.items, W.w, W.rows, gap);
      const total = rows.reduce((a, r) => a + r.h, 0) + gap * (rows.length - 1);
      const k = Math.min(1, W.h / total);
      let y = 0;
      rows.forEach((r, ri) => {
        const rw = r.idx.reduce((a, i) => a + cfg.items[i].ar * r.h * k, 0) + gap * (r.idx.length - 1);
        let x = (W.w - rw) / 2;
        r.idx.forEach((i) => {
          const tw = cfg.items[i].ar * r.h * k; const th = r.h * k;
          Object.assign(tiles[i].style, { left: `${x}px`, top: `${y}px`, width: `${tw}px`, height: `${th}px` });
          tiles[i].dataset.row = ri;
          x += tw + gap;
        });
        y += r.h * k + gap;
      });
      Object.assign(wall.style, { left: `${W.x}px`, top: `${W.y}px`, width: `${W.w}px`, height: `${y - gap}px` });
    },
  };
  stage.part(cfg.id, wallPart);
  wallPart.layout();

  // ---- spotlight view ----
  const box = el('div', 'spot', document.body); box.hidden = true;
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'עבודה');
  box.innerHTML = `<button class="spot-close" type="button">← ALL WORKS</button>
    <div class="spot-num" aria-hidden="true"></div>
    <div class="spot-text"><div class="spot-name"></div><div class="spot-cat"></div></div>
    <div class="spot-nav"><button class="spot-prev" type="button" aria-label="הקודמת">←</button><button class="spot-next" type="button" aria-label="הבאה">→</button></div>
    <div class="spot-media"></div><div class="spot-wipe" aria-hidden="true"></div>`;
  const q = (c2) => box.querySelector(c2);
  let cur = 0;
  function fill(i) {
    cur = (i + cfg.items.length) % cfg.items.length;
    const it = cfg.items[cur];
    q('.spot-media').innerHTML = it.src.endsWith('.mp4')
      ? `<video src="${it.src}" poster="${it.poster}" autoplay muted loop playsinline controls></video>`
      : `<img src="${it.src}" alt="${it.name}, ${it.cat}">`;
    q('.spot-num').textContent = String(cur + 1).padStart(2, '0');
    q('.spot-name').textContent = it.name; q('.spot-cat').textContent = it.cat;
  }
  function step(d) {
    gsap.timeline()
      .fromTo(q('.spot-wipe'), { scaleX: 0, transformOrigin: d > 0 ? '0% 50%' : '100% 50%' }, { scaleX: 1, duration: 0.38, ease: 'power3.in' })
      .add(() => fill(cur + d))
      .set(q('.spot-wipe'), { transformOrigin: d > 0 ? '100% 50%' : '0% 50%' })
      .to(q('.spot-wipe'), { scaleX: 0, duration: 0.45, ease: 'power3.out' })
      .fromTo(q('.spot-num'), { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, '<');
  }
  let opener = null;
  function openWork(i) {
    opener = document.activeElement;
    fill(i); box.hidden = false; document.documentElement.classList.add('spot-open');
    gsap.fromTo(box, { opacity: 0 }, { opacity: 1, duration: 0.35 });
    gsap.fromTo(q('.spot-media'), { scale: 0.94, y: 30 }, { scale: 1, y: 0, duration: 0.7, ease: 'expo.out' });
    gsap.fromTo([q('.spot-num'), q('.spot-text')], { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out' });
    q('.spot-next').focus();
  }
  function close() {
    gsap.to(box, { opacity: 0, duration: 0.25, onComplete: () => { box.hidden = true; q('.spot-media').innerHTML = ''; document.documentElement.classList.remove('spot-open'); opener?.focus?.(); } });
  }
  q('.spot-close').addEventListener('click', close);
  q('.spot-prev').addEventListener('click', () => step(-1));
  q('.spot-next').addEventListener('click', () => step(1));
  addEventListener('keydown', (e) => {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });

  function scroll(tl, T) {
    const [d0] = T.t34;
    const [b0] = T.works.build;
    const [c0, c1] = T.works.colour;
    tl.fromTo(s.section, { autoAlpha: 0 }, { autoAlpha: 1, duration: 2 }, d0 + 3)
      .fromTo(words.flatMap((w) => w.chars), { yPercent: 80, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 2, stagger: 0.12, ease: 'back.out(2)' }, b0)
      .fromTo([b.root, b.num], { opacity: 0 }, { opacity: 1, duration: 1 }, b0)
      .fromTo(tag.root, { opacity: 0, letterSpacing: '2px' }, { opacity: 1, letterSpacing: `${cfg.tagline.ls}px`, duration: 2.4, ease: 'expo.out' }, b0 + 1)
      .fromTo(tag.line, { scaleX: 0 }, { scaleX: 1, transformOrigin: '0 50%', duration: 2, ease: 'power2.out' }, b0 + 1.4)
      .fromTo(c.lines.map((l) => l.firstChild), { yPercent: 110 }, { yPercent: 0, duration: 1.8, stagger: 0.4, ease: 'power3.out' }, b0 + 1.6)
      // the wall rises row by row, works still in black and white
      .fromTo(tiles, { y: 120, opacity: 0, rotate: (i) => (i % 2 ? 2 : -2) }, { y: 0, opacity: 1, rotate: 0, duration: 2.6, stagger: 0.25, ease: 'power3.out' }, d0 + 3.5)
      // then colour runs through the wall, one work after another
      .fromTo(tiles.map((t) => t.querySelector('.c')), { clipPath: 'inset(0% 100% 0% 0%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, stagger: (c1 - c0 - 1.6) / (tiles.length - 1), ease: 'power2.inOut',
      }, c0);

    const [e0] = T.t45;
    tl.to(wall, { y: -80, opacity: 0, duration: 2, ease: 'power2.in' }, e0)
      .to(s.section, { autoAlpha: 0, duration: 1.5 }, e0 + 1.2);
  }

  return { s, scroll, titles: words.flatMap((w) => w.chars) };
}
