/**
 * 06 WHAT WE DO
 * The skills as a row of cards that slides sideways while you scroll down.
 * Cards alternate cobalt / white / light blue, each with a big number, the
 * skill in English and Hebrew and one line about it. They deal in like a hand
 * of cards and lift on hover. Without motion they sit in a plain grid.
 */
import { headline, copy, tagline, badge, el } from '../core/text.js';
import { srHeading } from './common.js';

export function createSkills(stage, cfg) {
  const s = stage.add(cfg, document.getElementById('scene-skills'));
  srHeading(s.section, 'what WE DO: SKILLS & TOOLS');
  const LG = (n) => stage.group(cfg.id, n, el('div', 'layout', s.art));
  const gHead = LG('head');
  const b = badge(gHead, cfg.badge, cfg.index);
  const words = cfg.title.map((t) => headline(gHead, t));
  const tag = tagline(gHead, cfg.tagline);
  const c = copy(gHead, cfg.copy);

  const row = el('ul', 'cards', s.art);
  row.setAttribute('aria-label', 'היכולות');
  const cards = cfg.items.map((it, i) => {
    const li = el('li', `card card-${i % 3}`, row);
    li.innerHTML = `<div class="card-in"><span class="card-n">${String(i + 1).padStart(2, '0')}</span>`
      + `<span class="card-en">${it.en}</span>`
      + `<span class="card-he" dir="rtl" lang="he">${it.he}</span>`
      + `<span class="card-line" dir="rtl" lang="he">${it.line}</span>`
      + `<span class="card-arrow" aria-hidden="true"></span></div>`;
    return li;
  });

  let slideBy = 0;
  const part = {
    layout() {
      const C = cfg.cards[stage.mode] || cfg.cards.desktop;
      // static page: a grid; moving page: one long row
      const cols = stage.staticMode ? Math.max(1, Math.floor((C.view + C.gap) / (C.w + C.gap))) : cards.length;
      const rows = Math.ceil(cards.length / cols);
      cards.forEach((li, i) => Object.assign(li.style, { left: `${(i % cols) * (C.w + C.gap)}px`, top: `${Math.floor(i / cols) * (C.h + C.gap)}px`, width: `${C.w}px`, height: `${C.h}px` }));
      const total = cols * C.w + (cols - 1) * C.gap;
      Object.assign(row.style, { left: `${C.x}px`, top: `${C.y}px`, width: `${total}px`, height: `${rows * (C.h + C.gap) - C.gap}px` });
      slideBy = Math.max(0, total - C.view);
      if (stage.staticMode) {
        const frameH = stage.mode === 'mobile' ? 1920 : 1080;
        s.section.style.height = `${((C.y + rows * (C.h + C.gap) + 80) / frameH) * 100}vh`;
      }
      // English label: shrink long words so they fit the card
      cards.forEach((li) => {
        const en = li.querySelector('.card-en'); en.style.fontSize = '';
        const max = C.w - 2 * parseFloat(getComputedStyle(li.firstChild).paddingLeft || 0);
        const w = en.scrollWidth; if (w > max) en.style.fontSize = `${parseFloat(getComputedStyle(en).fontSize) * (max / w)}px`;
      });
    },
  };
  stage.part(cfg.id, part);
  part.layout();
  document.fonts?.ready.then(() => part.layout());

  function scroll(tl, T) {
    const [f0, f1] = T.tcs;
    const [b0] = T.skills.build;
    const [s0, s1] = T.skills.slide;
    const slide = { p: 0, v: 0 };
    tl.fromTo(s.section, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.5 }, f0 + 2.4)
      .fromTo(s.cam, { yPercent: 6 }, { yPercent: 0, duration: f1 - f0, ease: 'power3.out' }, f0 + 2.4)
      .fromTo([b.root, b.num], { opacity: 0 }, { opacity: 1, duration: 1 }, b0)
      .fromTo(words[0].chars, { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.6, stagger: 0.1, ease: 'back.out(2)' }, b0)
      .fromTo(words[1].chars, { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.6, stagger: 0.1, ease: 'back.out(2)' }, b0 + 0.5)
      .fromTo(tag.root, { opacity: 0, letterSpacing: '2px' }, { opacity: 1, letterSpacing: `${cfg.tagline.ls}px`, duration: 2, ease: 'expo.out' }, b0 + 1)
      .fromTo(tag.line, { scaleX: 0 }, { scaleX: 1, transformOrigin: '0 50%', duration: 1.8, ease: 'power2.out' }, b0 + 1.3)
      .fromTo(c.lines.map((l) => l.firstChild), { yPercent: 110 }, { yPercent: 0, duration: 1.6, stagger: 0.35, ease: 'power3.out' }, b0 + 1.5)
      // dealt like a hand of cards
      .fromTo(cards, { x: 260, y: 120, rotate: (i) => 10 + i * 2, opacity: 0 }, { x: 0, y: 0, rotate: 0, opacity: 1, duration: 2.4, stagger: 0.18, ease: 'power3.out' }, b0 + 0.6)
      // then the row slides sideways with the scroll
      .to(slide, {
        p: 1, duration: s1 - s0, ease: 'none',
        onUpdate: () => { row.style.transform = `translate3d(${-slide.p * slideBy}px, 0, 0)`; },
      }, s0);

    const [g0] = T.tsc;
    tl.to(cards, { y: -70, opacity: 0, duration: 2, stagger: 0.05, ease: 'power2.in' }, g0)
      .to(s.section, { autoAlpha: 0, duration: 1.5 }, g0 + 1.6);
  }

  return { s, scroll, titles: words.flatMap((w) => w.chars) };
}
