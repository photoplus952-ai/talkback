/**
 * 06 WHAT WE DO: the star points.
 * The six fields as big pale words, one per row. The glass star from screen
 * 03 jumps to the field under the pointer (or the one tapped / focused); that
 * word turns cobalt and steps forward, and on the right a big outlined number,
 * the Hebrew name, one line and what the field covers. The tools are tags
 * under it. The first field is shown at the start.
 */
import { el, badge } from '../core/text.js';
import { srHeading } from './common.js';

export function createSkills(stage, cfg) {
  const s = stage.add(cfg, document.getElementById('scene-skills'));
  srHeading(s.section, 'WHAT WE DO');
  const art = s.art;
  const b = badge(art, cfg.badge, cfg.index);
  const tag = el('div', 'gw-tag', art); tag.textContent = cfg.tagline; tag.setAttribute('aria-hidden', 'true');
  const n2 = (i) => String(i + 1).padStart(2, '0');

  const list = el('ul', 'ks-list', art);
  list.setAttribute('aria-label', 'התחומים');
  const rows = cfg.items.map((it, i) => {
    const li = el('li', 'ks-row', list);
    li.innerHTML = `<button type="button" class="ks-w" aria-controls="ks-det">${it.en}</button>`;
    const btn = li.firstChild;
    btn.setAttribute('aria-label', it.he);
    btn.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') pick(i); });
    btn.addEventListener('focus', () => pick(i));
    btn.addEventListener('click', () => pick(i));
    return li;
  });
  const star = el('div', 'ks-star', art);
  star.innerHTML = '<img src="assets/layers/s3-star.webp" alt="">';
  star.setAttribute('aria-hidden', 'true');
  const det = el('div', 'ks-det', art); det.id = 'ks-det'; det.setAttribute('aria-live', 'polite');
  const tools = el('div', 'ks-tools', art);
  tools.innerHTML = cfg.tools.groups.map((g) => `<div class="skt-g"><span class="skt-l">${g.label}</span><div class="skt-tags">${g.tags.map((t) => `<i dir="auto">${t}</i>`).join('')}</div></div>`).join('');

  let L = cfg.layout.desktop; let cur = -1;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function pick(i, instant = false) {
    if (i === cur && !instant) return;
    cur = i;
    rows.forEach((r, k) => r.classList.toggle('on', k === i));
    const it = cfg.items[i];
    det.innerHTML = `<div class="n">${n2(i)}</div><b dir="rtl" lang="he">${it.he}</b><p dir="rtl" lang="he">${it.line}</p><div class="chips" dir="rtl">${it.chips.map((c) => `<i>${c}</i>`).join('')}</div>`;
    const top = L.y + i * L.row + (L.row - L.star) / 2;
    if (instant || reduced) gsap.set(star, { top, rotate: i * 90 });
    else {
      gsap.to(star, { top, rotate: i * 90, duration: 0.7, ease: 'back.out(1.6)', overwrite: 'auto' });
      gsap.fromTo(det.children, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power3.out' });
    }
  }

  const part = {
    layout() {
      L = cfg.layout[stage.mode] || cfg.layout.desktop;
      Object.assign(list.style, { left: `${L.x + L.star + 20}px`, top: `${L.y}px` });
      list.style.setProperty('--row', `${L.row}px`); list.style.setProperty('--size', `${L.size}px`); list.style.setProperty('--shift', `${L.shift}px`);
      Object.assign(star.style, { left: `${L.x}px`, width: `${L.star}px`, height: `${L.star}px` });
      const [dx, dy, dw] = L.det; Object.assign(det.style, { left: `${dx}px`, top: `${dy}px`, width: `${dw}px` });
      const [tx, ty, tw] = L.tools; Object.assign(tools.style, { left: `${tx}px`, top: `${ty}px`, width: `${tw}px` });
      pick(cur < 0 ? 0 : cur, true);
    },
  };
  stage.part(cfg.id, part);
  part.layout();

  function scroll(tl, T) {
    const [f0, f1] = T.tcs;
    const [b0] = T.skills.build;
    tl.fromTo(s.section, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.5 }, f0 + 2.4)
      .fromTo(s.cam, { yPercent: 6 }, { yPercent: 0, duration: f1 - f0, ease: 'power3.out' }, f0 + 2.4)
      .fromTo([b.root, b.num, tag], { opacity: 0 }, { opacity: 1, duration: 1, stagger: 0.1 }, b0)
      .fromTo(rows.map((r) => r.firstChild), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.6, stagger: 0.15, ease: 'power3.out' }, b0 + 0.3)
      .fromTo(star, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.4, ease: 'back.out(1.8)' }, b0 + 1.2)
      .fromTo(det, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1.4, ease: 'power3.out' }, b0 + 1.6)
      .fromTo(tools.querySelectorAll('.skt-l, .skt-tags i'), { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.05, ease: 'back.out(2)' }, b0 + 2.2);

    const [g0] = T.tsc;
    tl.to([list, star, det, tools], { y: -60, opacity: 0, duration: 2, stagger: 0.08, ease: 'power2.in' }, g0)
      .to(s.section, { autoAlpha: 0, duration: 1.5 }, g0 + 1.6);
  }

  return { s, scroll, titles: [] };
}
