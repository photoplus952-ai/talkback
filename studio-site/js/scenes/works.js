/**
 * 04 READY TO SEE?
 * The works in groups (print, branding & web, motion). Every work whole at its
 * own proportions; every row starts on the title's left edge and ends on the
 * same right edge. Each group has a label line (number, English, Hebrew).
 * The works arrive in black and white and turn to colour as you scroll, and
 * the whole page glides up so the lower groups come into view.
 * A click opens the large view (spotlight.js).
 */
import { headline, copy, tagline, badge, el } from '../core/text.js';
import { srHeading } from './common.js';
import { openSpot, tileHTML, playOnHover } from './spotlight.js';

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

  // ---- the gallery ----
  const all = cfg.groups.flatMap((g) => g.items);
  const gal = el('div', 'gallery', pan);
  const list = el('ul', 'sr-only', s.section);
  let k = 0;
  const groupTiles = cfg.groups.map((g) => g.items.map((it) => {
    const i = k++;
    const t = el('button', 'tile', gal);
    t.type = 'button';
    t.setAttribute('aria-label', `${it.name}, ${it.cat}. פתיחה בגדול`);
    t.innerHTML = tileHTML(it);
    el('li', '', list).textContent = `${g.he}: ${it.name} — ${it.cat}`;
    t.addEventListener('click', () => openSpot(all, i));
    playOnHover(t);
    return t;
  }));
  const tiles = groupTiles.flat();
  const labels = cfg.groups.map((g, gi) => {
    const l = el('div', 'glabel', gal);
    l.innerHTML = `<span class="gl-n">${String(gi + 1).padStart(2, '0')}</span><span class="gl-en">${g.en}</span>`
      + `<span class="gl-he" dir="rtl" lang="he">${g.he}</span><span class="gl-c">${g.items.length} עבודות</span><i class="gl-line"></i>`;
    l.setAttribute('aria-hidden', 'true');
    return l;
  });

  let panBy = 0;
  const galPart = {
    layout() {
      const L = cfg.gallery[stage.mode] || cfg.gallery.desktop;
      const used = cfg.groups.map(() => 0);
      let y = L.y;
      labels.forEach((l) => { l.style.display = 'none'; });
      L.lines.forEach((line) => {
        // which works sit on this line, and the gaps between them
        const segs = line.map(({ g, n }) => { const from = used[g]; used[g] += n; return { g, from, idx: groupTiles[g].slice(from, from + n), its: cfg.groups[g].items.slice(from, from + n) }; });
        const nGaps = segs.reduce((a, sg) => a + sg.its.length - 1, 0);
        const sumAr = segs.reduce((a, sg) => a + sg.its.reduce((b2, it) => b2 + it.ar, 0), 0);
        const h = (L.w - nGaps * L.gap - (segs.length - 1) * L.groupGap) / sumAr;
        const hasLabel = segs.some((sg) => sg.from === 0);
        const top = y + (hasLabel ? L.label : 0);
        let x = L.x;
        segs.forEach((sg) => {
          const x0 = x;
          sg.its.forEach((it, j) => {
            const w = it.ar * h;
            Object.assign(sg.idx[j].style, { left: `${x}px`, top: `${top}px`, width: `${w}px`, height: `${h}px` });
            x += w + L.gap;
          });
          x += L.groupGap - L.gap;
          if (sg.from === 0) Object.assign(labels[sg.g].style, { display: '', left: `${x0}px`, top: `${y}px`, width: `${x - L.groupGap - x0}px` });
        });
        y = top + h + L.lineGap;
      });
      const bottom = y - L.lineGap + L.bottom;
      const frameH = stage.mode === 'mobile' ? 1920 : 1080;
      panBy = Math.max(0, bottom - frameH);
      if (stage.staticMode) s.section.style.height = `${Math.max(100, (bottom / frameH) * 100)}vh`;
    },
  };
  stage.part(cfg.id, galPart);
  galPart.layout();

  function scroll(tl, T) {
    const [d0] = T.t34;
    const [b0] = T.works.build;
    const [p0, p1] = T.works.pan;
    const [c0, c1] = T.works.colour;
    const panP = { p: 0 };
    tl.fromTo(s.section, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.5 }, d0 + 4)
      .fromTo(words.flatMap((w) => w.chars), { yPercent: 80, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 2, stagger: 0.12, ease: 'back.out(2)' }, b0)
      .fromTo([b.root, b.num], { opacity: 0 }, { opacity: 1, duration: 1 }, b0)
      .fromTo(tag.root, { opacity: 0, letterSpacing: '2px' }, { opacity: 1, letterSpacing: `${cfg.tagline.ls}px`, duration: 2.4, ease: 'expo.out' }, b0 + 1)
      .fromTo(tag.line, { scaleX: 0 }, { scaleX: 1, transformOrigin: '0 50%', duration: 2, ease: 'power2.out' }, b0 + 1.4)
      .fromTo(c.lines.map((l) => l.firstChild), { yPercent: 110 }, { yPercent: 0, duration: 1.8, stagger: 0.4, ease: 'power3.out' }, b0 + 1.6)
      .fromTo(labels.map((l) => l.querySelector('.gl-line')), { scaleX: 0 }, { scaleX: 1, transformOrigin: '0 50%', duration: 2.4, stagger: 0.6, ease: 'power2.inOut' }, b0 + 0.6)
      .fromTo(labels.map((l) => [...l.querySelectorAll('span')]).flat(), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, stagger: 0.12, ease: 'power3.out' }, b0 + 1)
      // the works rise in black and white
      .fromTo(tiles, { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: 2.4, stagger: 0.22, ease: 'power3.out' }, b0 + 0.4)
      // colour runs through them, one after another
      .fromTo(tiles.map((t) => t.querySelector('.c')), { clipPath: 'inset(0% 100% 0% 0%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, stagger: (c1 - c0 - 1.6) / (tiles.length - 1), ease: 'power2.inOut',
      }, c0)
      // and the page glides up to show the lower groups
      .to(panP, { p: 1, duration: p1 - p0, ease: 'none', onUpdate: () => { pan.style.transform = `translate3d(0, ${-panP.p * panBy}px, 0)`; } }, p0);

    const [e0] = T.t4c;
    tl.to(gal, { y: -80, opacity: 0, duration: 2, ease: 'power2.in' }, e0)
      .to(s.section, { autoAlpha: 0, duration: 1.5 }, e0 + 1.2);
  }

  return { s, scroll, titles: words.flatMap((w) => w.chars) };
}
