/**
 * 06 WHAT WE DO: a type poster instead of a heading.
 * The six fields fill the screen as huge words, one per row, alternating left
 * and right, each with its Hebrew name small on the other side.
 * Pointer: the other words turn to outlines, the word under the pointer
 * turns bright, and a card follows the pointer with a line icon that draws
 * itself, the field's Hebrew name, one line and what it covers.
 * Keyboard focus shows the same card beside the row. The tools are tags in
 * the top corner. Phone: every field open in one column; the page glides up.
 */
import { badge, el } from '../core/text.js';
import { srHeading } from './common.js';

// simple line icons (48 x 48), drawn with a stroke so they can "sketch" in
const ICONS = {
  BRANDING: '<path d="M24 6 L36 22 L24 42 L12 22 Z"/><path d="M24 6 V30"/><circle cx="24" cy="30" r="3.5"/><path d="M15 42 H33"/>',
  DIGITAL: '<rect x="6" y="9" width="36" height="28" rx="3"/><path d="M6 16 H42"/><path d="M13 23 H27 M13 29 H22"/><path d="M18 43 H30 M24 37 V43"/>',
  BROADCAST: '<rect x="6" y="14" width="36" height="24" rx="3"/><path d="M17 6 L24 13 L31 6"/><path d="M16 43 H32"/><circle cx="24" cy="26" r="5"/><path d="M14 20 Q11 26 14 32 M34 20 Q37 26 34 32"/>',
  MOTION: '<rect x="5" y="10" width="38" height="28" rx="4"/><path d="M20 18 L31 24 L20 30 Z"/><path d="M5 16 H11 M5 32 H11 M37 16 H43 M37 32 H43"/>',
  MARKETING: '<path d="M8 20 V28 H14 L30 37 V11 L14 20 Z"/><path d="M14 28 L17 40 H22 L19 29"/><path d="M36 18 Q40 24 36 30"/><path d="M39 14 Q45 24 39 34"/>',
  PRINT: '<path d="M14 18 V6 H34 V18"/><rect x="6" y="18" width="36" height="16" rx="3"/><path d="M14 28 H34 V42 H14 Z"/><path d="M19 34 H29 M19 38 H26"/>',
};
const icon = (en) => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICONS[en] || ''}</svg>`;
const chips = (it) => `<div class="skc-chips">${it.chips.map((t) => `<i>${t}</i>`).join('')}</div>`;

export function createSkills(stage, cfg) {
  const s = stage.add(cfg, document.getElementById('scene-skills'));
  srHeading(s.section, 'WHAT WE DO');
  const pan = el('div', 'pan', s.art);
  const b = badge(pan, cfg.badge, cfg.index);
  const lab = el('div', 'skp-label', pan, { left: `${cfg.label.x}px`, top: `${cfg.label.y}px` });
  lab.textContent = cfg.label.text; lab.setAttribute('aria-hidden', 'true');

  // ---- the poster rows ----
  const poster = el('ul', 'skp', pan);
  poster.setAttribute('aria-label', 'התחומים');
  const n2 = (i) => String(i + 1).padStart(2, '0');
  const rows = cfg.items.map((it, i) => {
    const li = el('li', `skp-row ${i % 2 ? 'r' : 'l'}`, poster);
    li.innerHTML = `<button class="skp-h" type="button"><span class="skp-w">${it.en}</span><span class="skp-side"><span class="skp-n">${n2(i)}</span><span class="skp-he" dir="rtl" lang="he">${it.he}</span></span></button>`
      + `<div class="skp-more" dir="rtl" lang="he"><p>${it.line}</p>${chips(it)}</div>`;
    const btn = li.firstChild;
    btn.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') pick(i); });
    btn.addEventListener('focus', () => { pick(i); placeByRow(i); });
    btn.setAttribute('aria-label', `${it.he}: ${it.line}`);
    return li;
  });

  // ---- the card that follows the pointer ----
  const card = el('div', 'skc', pan);
  card.setAttribute('aria-hidden', 'true');
  let cur = -1;
  function pick(i) {
    poster.classList.add('live');
    rows.forEach((r, k) => r.classList.toggle('on', k === i));
    if (i === cur) return;
    cur = i;
    const it = cfg.items[i];
    card.innerHTML = `<div class="skc-ic">${icon(it.en)}</div><div class="skc-t" dir="rtl" lang="he"><b>${it.he}</b><p>${it.line}</p>${chips(it)}</div>`;
    card.classList.remove('in'); void card.offsetWidth; card.classList.add('in');
  }
  function unpick() { poster.classList.remove('live'); rows.forEach((r) => r.classList.remove('on')); card.classList.remove('show'); cur = -1; }
  const toFrame = (e) => { const r = s.art.getBoundingClientRect(); const k = r.width / 1920; return [(e.clientX - r.left) / k, (e.clientY - r.top) / k - (parseFloat(pan.dataset.y) || 0)]; };
  const CW = 420;
  function place(x, y) {
    const cx = Math.min(Math.max(x + 40, 40), 1920 - CW - 40);
    const cy = Math.min(Math.max(y + 70, 40), 1080 - 330);
    gsap.to(card, { left: cx, top: cy, duration: 0.45, ease: 'power3.out', overwrite: 'auto' });
    card.classList.add('show');
  }
  function placeByRow(i) { const r = rows[i]; place(i % 2 ? r.offsetLeft + 80 : r.offsetLeft + r.offsetWidth - CW - 160, r.offsetTop + 40); }
  poster.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse' || cur < 0) return; const [x, y] = toFrame(e); place(x, y); });
  poster.addEventListener('pointerleave', unpick);
  poster.addEventListener('focusout', (e) => { if (!poster.contains(e.relatedTarget)) unpick(); });

  // ---- the tools ----
  const tools = el('div', 'sk-tools', pan);
  tools.innerHTML = cfg.tools.groups.map((g) => `<div class="skt-g"><span class="skt-l">${g.label}</span><div class="skt-tags">${g.tags.map((t) => `<i dir="auto">${t}</i>`).join('')}</div></div>`).join('');

  let panBy = 0;
  const part = {
    layout() {
      const mobile = stage.mode === 'mobile';
      const L = cfg.poster[stage.mode] || cfg.poster.desktop;
      poster.classList.toggle('skp-open', mobile);
      Object.assign(poster.style, { left: `${L.x}px`, top: `${L.y}px`, width: `${L.w}px` });
      poster.style.setProperty('--size', `${L.size}px`); poster.style.setProperty('--row', L.row ? `${L.row}px` : 'auto');
      const ph = poster.offsetHeight || 800;
      if (mobile) Object.assign(tools.style, { left: `${L.x}px`, top: `${L.y + ph + 60}px`, right: 'auto', width: `${L.w}px` });
      else Object.assign(tools.style, { left: 'auto', right: `${1920 - (L.x + L.w)}px`, top: `${cfg.badge.y - 4}px`, width: 'auto' });
      const frameH = mobile ? 1920 : 1080;
      const bottom = mobile ? L.y + ph + 60 + (tools.offsetHeight || 300) + 300 : 0;
      panBy = Math.max(0, bottom - frameH);
      if (stage.staticMode) s.section.style.height = `${Math.max(100, ((Math.max(bottom, L.y + ph) + 120) / frameH) * 100)}vh`;
    },
  };
  stage.part(cfg.id, part);
  part.layout(); document.fonts?.ready.then(() => part.layout());

  function scroll(tl, T) {
    const [f0, f1] = T.tcs;
    const [b0] = T.skills.build;
    const [s0, s1] = T.skills.slide;
    const run = { p: 0 };
    tl.fromTo(s.section, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.5 }, f0 + 2.4)
      .fromTo(s.cam, { yPercent: 6 }, { yPercent: 0, duration: f1 - f0, ease: 'power3.out' }, f0 + 2.4)
      .fromTo([b.root, b.num, lab], { opacity: 0 }, { opacity: 1, duration: 1, stagger: 0.15 }, b0)
      // the words sweep in from their own side, one after another
      .fromTo(rows.map((r) => r.querySelector('.skp-w')), { xPercent: (i) => (i % 2 ? 40 : -40), opacity: 0 }, { xPercent: 0, opacity: 1, duration: 2, stagger: 0.22, ease: 'power4.out' }, b0 + 0.3)
      .fromTo(rows.map((r) => r.querySelector('.skp-side')), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 1.2, stagger: 0.22, ease: 'power3.out' }, b0 + 1.2)
      .fromTo(tools.querySelectorAll('.skt-l, .skt-tags i'), { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.05, ease: 'back.out(2)' }, b0 + 1.6)
      // phones: the page glides up so every field can be read
      .to(run, { p: 1, duration: s1 - s0, ease: 'none', onUpdate: () => { const y = -run.p * panBy; pan.style.transform = `translate3d(0, ${y}px, 0)`; pan.dataset.y = y; } }, s0);

    const [g0] = T.tsc;
    tl.to([poster, tools], { y: -60, opacity: 0, duration: 2, stagger: 0.1, ease: 'power2.in' }, g0)
      .to(s.section, { autoAlpha: 0, duration: 1.5 }, g0 + 1.6);
  }

  return { s, scroll, titles: [] };
}
