/**
 * 06 WHAT WE DO
 * Six fields, merged so nothing repeats, as six tiles (3 x 2; one column on
 * phones). Each tile: number, the field in English, its Hebrew name and what
 * it covers. The tools (Adobe, AI) are a line of the copy above.
 * Alive: tiles rise in; while you scroll, the tiles light up one by one
 * (cobalt fills from the bottom, letters roll to white, a matching work slides
 * in at the side); the pointer does the same on any tile.
 */
import { headline, copy, tagline, badge, el } from '../core/text.js';
import { srHeading } from './common.js';

export function createSkills(stage, cfg) {
  const s = stage.add(cfg, document.getElementById('scene-skills'));
  srHeading(s.section, 'what WE DO: SKILLS & TOOLS');
  const pan = el('div', 'pan', s.art);
  const LG = (n) => stage.group(cfg.id, n, el('div', 'layout', pan));
  const gHead = LG('head');
  const b = badge(gHead, cfg.badge, cfg.index);
  const words = cfg.title.map((t) => headline(gHead, t));
  const tag = tagline(gHead, cfg.tagline);
  const c = copy(gHead, cfg.copy);

  const grid = el('ul', 'sk-grid', pan);
  grid.setAttribute('aria-label', 'התחומים');
  const tiles = cfg.items.map((it, i) => {
    const li = el('li', 'sk-tile', grid);
    li.tabIndex = 0;
    const en = [...it.en].map((ch, k) => `<span class="ch" style="--i:${k}"><span>${ch}</span><span>${ch}</span></span>`).join('');
    li.innerHTML = `<i class="sk-fill"></i><span class="sk-img"><img src="${it.img}" alt="" loading="lazy" decoding="async"></span>`
      + `<span class="sk-n">${String(i + 1).padStart(2, '0')}</span>`
      + `<span class="sk-txt" dir="rtl" lang="he"><b>${it.he}</b><span>${it.inc}</span></span>`
      + `<span class="sk-en" aria-hidden="true">${en}</span>`;
    return li;
  });

  let active = -1; let hovered = -1;
  const paint = () => tiles.forEach((t, k) => t.classList.toggle('on', k === (hovered >= 0 ? hovered : active)));
  tiles.forEach((t, i) => {
    t.addEventListener('pointerenter', () => { hovered = i; paint(); });
    t.addEventListener('pointerleave', () => { hovered = -1; paint(); });
    t.addEventListener('focus', () => { hovered = i; paint(); });
    t.addEventListener('blur', () => { hovered = -1; paint(); });
  });

  let panBy = 0;
  const part = {
    layout() {
      const L = cfg.grid[stage.mode] || cfg.grid.desktop;
      const w = (L.w - (L.cols - 1) * L.gap) / L.cols;
      tiles.forEach((t, i) => {
        const col = i % L.cols; const row = Math.floor(i / L.cols);
        Object.assign(t.style, { left: `${L.x + col * (w + L.gap)}px`, top: `${L.y + row * (L.h + L.gap)}px`, width: `${w}px`, height: `${L.h}px` });
      });
      const rows = Math.ceil(tiles.length / L.cols);
      const bottom = L.y + rows * (L.h + L.gap) - L.gap;
      const frameH = stage.mode === 'mobile' ? 1920 : 1080;
      panBy = Math.max(0, bottom + L.bottom - frameH);
      if (stage.staticMode) s.section.style.height = `${Math.max(100, ((bottom + 120) / frameH) * 100)}vh`;
    },
  };
  stage.part(cfg.id, part);
  part.layout();

  function scroll(tl, T) {
    const [f0, f1] = T.tcs;
    const [b0] = T.skills.build;
    const [s0, s1] = T.skills.slide;
    const run = { p: 0 };
    tl.fromTo(s.section, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.5 }, f0 + 2.4)
      .fromTo(s.cam, { yPercent: 6 }, { yPercent: 0, duration: f1 - f0, ease: 'power3.out' }, f0 + 2.4)
      .fromTo([b.root, b.num], { opacity: 0 }, { opacity: 1, duration: 1 }, b0)
      .fromTo(words[0].chars, { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.6, stagger: 0.1, ease: 'back.out(2)' }, b0)
      .fromTo(words[1].chars, { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.6, stagger: 0.1, ease: 'back.out(2)' }, b0 + 0.5)
      .fromTo(tag.root, { opacity: 0, letterSpacing: '2px' }, { opacity: 1, letterSpacing: `${cfg.tagline.ls}px`, duration: 2, ease: 'expo.out' }, b0 + 1)
      .fromTo(tag.line, { scaleX: 0 }, { scaleX: 1, transformOrigin: '0 50%', duration: 1.8, ease: 'power2.out' }, b0 + 1.3)
      .fromTo(c.lines.map((l) => l.firstChild), { yPercent: 110 }, { yPercent: 0, duration: 1.6, stagger: 0.35, ease: 'power3.out' }, b0 + 1.5)
      .fromTo(tiles, { y: 80, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, duration: 2, stagger: 0.25, ease: 'power3.out' }, b0 + 0.6)
      // scrolling on lights the fields up one by one (and glides the page up on phones)
      .to(run, {
        p: 1, duration: s1 - s0, ease: 'none',
        onUpdate: () => {
          const i = run.p <= 0 || run.p >= 1 ? -1 : Math.min(tiles.length - 1, Math.floor(run.p * tiles.length));
          pan.style.transform = `translate3d(0, ${-run.p * panBy}px, 0)`;
          if (i !== active) { active = i; paint(); }
        },
      }, s0);

    const [g0] = T.tsc;
    tl.to(tiles, { y: -70, opacity: 0, duration: 2, stagger: 0.06, ease: 'power2.in' }, g0)
      .to(s.section, { autoAlpha: 0, duration: 1.5 }, g0 + 1.6);
  }

  return { s, scroll, titles: words.flatMap((w) => w.chars) };
}
