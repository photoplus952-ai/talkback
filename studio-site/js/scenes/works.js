/**
 * 04 READY TO SEE?
 * The works as projects: one card per project. A project's pieces lie on its
 * card like prints on a table (two pieces overlap in a small fan), each one
 * whole. Hover: the card turns cobalt and the pieces spread apart. Click: the
 * project view opens with all its pieces side by side (spotlight.js).
 * Computer: 3 x 2 cards under the title. Phone: one column that glides up
 * as you scroll.
 */
import { headline, copy, tagline, badge, el } from '../core/text.js';
import { srHeading } from './common.js';
import { openProject, playOnHover } from './spotlight.js';

const isVideo = (it) => it.src.endsWith('.mp4');

export function createWorks(stage, cfg) {
  const s = stage.add(cfg, document.getElementById('scene-works'));
  const pan = el('div', 'pan', s.art);
  srHeading(s.section, 'ready TO SEE? SELECTED WORKS');

  const LG = (n) => stage.group(cfg.id, n, el('div', 'layout', pan));
  const gHead = LG('head'); const gCopy = LG('copy');
  const b = badge(gHead, cfg.badge, cfg.index);
  const words = cfg.title.map((t) => headline(gHead, t));
  const tag = tagline(gCopy, cfg.tagline);
  const c = copy(gCopy, cfg.copy);

  const grid = el('div', 'pgrid', pan);
  const list = el('ul', 'sr-only', s.section);
  const cards = cfg.projects.map((pr, i) => {
    const card = el('button', 'pc', grid);
    card.type = 'button';
    card.setAttribute('aria-label', `${pr.name}, ${pr.cat}${pr.items.length > 1 ? `, ${pr.items.length} חלקים` : ''}. פתיחת הפרויקט`);
    card.innerHTML = `<span class="pc-bg"></span><span class="pc-stack">${pr.items.map((it) => `<span class="pc-piece">${isVideo(it)
      ? `<video src="${it.src}" poster="${it.poster}" muted loop playsinline preload="metadata"></video>`
      : `<img src="${it.src}" alt="" loading="lazy" decoding="async">`}</span>`).join('')}</span>`
      + `<span class="pc-meta"><b>${pr.name}</b><span class="pc-cat" dir="rtl" lang="he">${pr.cat}</span>${pr.items.length > 1 ? `<i dir="rtl" lang="he">${pr.items.length} חלקים</i>` : ''}</span>`
      + `<span class="pc-go" aria-hidden="true"></span>`;
    el('li', '', list).textContent = `${pr.name}: ${pr.cat}`;
    card.addEventListener('click', () => openProject(cfg.projects, i));
    playOnHover(card);
    return card;
  });

  let panBy = 0;
  const part = {
    layout() {
      const L = cfg.grid[stage.mode] || cfg.grid.desktop;
      const w = (L.w - (L.cols - 1) * L.gap) / L.cols;
      const pad = stage.mode === 'mobile' ? 36 : 22; const meta = stage.mode === 'mobile' ? 110 : 58;
      cards.forEach((card, i) => {
        const col = i % L.cols; const row = Math.floor(i / L.cols);
        Object.assign(card.style, { left: `${L.x + col * (w + L.gap)}px`, top: `${L.y + row * (L.h + L.gap)}px`, width: `${w}px`, height: `${L.h}px` });
        // lay the pieces in the free area above the label
        const its = cfg.projects[i].items; const n = its.length;
        const AW = w - pad * 2; const AH = L.h - pad - meta;
        let h = AH * (n > 1 ? 0.9 : 0.98);
        const overlap = 0.38; // two pieces overlap by this share of the narrower one
        const need = (hh) => its.reduce((a, it) => a + it.ar * hh, 0) - (n > 1 ? Math.min(...its.map((it) => it.ar * hh)) * overlap : 0);
        if (need(h) > AW * 0.9) h *= (AW * 0.9) / need(h);
        const total = need(h);
        let x = pad + (AW - total) / 2;
        [...card.querySelectorAll('.pc-piece')].forEach((p, k) => {
          const pw = its[k].ar * h;
          const r = n > 1 ? (k === 0 ? -5 : 4) : -1.5;
          const sx = n > 1 ? (k === 0 ? -1 : 1) * pw * 0.12 : 0;
          Object.assign(p.style, { left: `${x}px`, top: `${pad + (AH - h) / 2 + (n > 1 ? (k ? 8 : -6) : 0)}px`, width: `${pw}px`, height: `${h}px`, zIndex: String(k + 1) });
          p.style.setProperty('--r', `${r}deg`); p.style.setProperty('--sx', `${sx}px`);
          x += pw - (n > 1 ? Math.min(...its.map((it) => it.ar * h)) * overlap : 0);
        });
      });
      const rows = Math.ceil(cards.length / L.cols);
      const bottom = L.y + rows * (L.h + L.gap) - L.gap;
      const frameH = stage.mode === 'mobile' ? 1920 : 1080;
      panBy = Math.max(0, bottom + L.bottom - frameH);
      if (stage.staticMode) s.section.style.height = `${Math.max(100, ((bottom + 120) / frameH) * 100)}vh`;
    },
  };
  stage.part(cfg.id, part);
  part.layout();

  function scroll(tl, T) {
    const [d0] = T.t34;
    const [b0] = T.works.build;
    const [p0, p1] = T.works.pan;
    const run = { p: 0 };
    tl.fromTo(s.section, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.5 }, d0 + 4)
      .fromTo(words.flatMap((w) => w.chars), { yPercent: 80, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 2, stagger: 0.12, ease: 'back.out(2)' }, b0)
      .fromTo([b.root, b.num], { opacity: 0 }, { opacity: 1, duration: 1 }, b0)
      .fromTo(tag.root, { opacity: 0, letterSpacing: '2px' }, { opacity: 1, letterSpacing: `${cfg.tagline.ls}px`, duration: 2.4, ease: 'expo.out' }, b0 + 1)
      .fromTo(tag.line, { scaleX: 0 }, { scaleX: 1, transformOrigin: '0 50%', duration: 2, ease: 'power2.out' }, b0 + 1.4)
      .fromTo(c.lines.map((l) => l.firstChild), { yPercent: 110 }, { yPercent: 0, duration: 1.8, stagger: 0.4, ease: 'power3.out' }, b0 + 1.6)
      // the cards rise, then their pieces are dealt onto them
      .fromTo(cards, { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 2, stagger: 0.25, ease: 'power3.out' }, b0 + 0.3)
      .fromTo(cards.map((cd) => [...cd.querySelectorAll('.pc-piece')]).flat(), { y: 50, rotate: (k) => (k % 2 ? 10 : -10), opacity: 0 }, { y: 0, rotate: 0, opacity: 1, duration: 1.8, stagger: 0.15, ease: 'back.out(1.6)' }, b0 + 1)
      // phones: the page glides up to show every card
      .to(run, { p: 1, duration: p1 - p0, ease: 'none', onUpdate: () => { pan.style.transform = `translate3d(0, ${-run.p * panBy}px, 0)`; } }, p0);

    const [e0] = T.t4c;
    tl.to(grid, { y: -80, opacity: 0, duration: 2, ease: 'power2.in' }, e0)
      .to(s.section, { autoAlpha: 0, duration: 1.5 }, e0 + 1.2);
  }

  return { s, scroll, titles: words.flatMap((w) => w.chars) };
}
