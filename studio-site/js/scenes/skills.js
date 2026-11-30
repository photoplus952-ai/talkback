/**
 * 06 WHAT WE DO
 * Computer: the six fields as big words in a list on the right. The pointer
 * drives it: the word under it slides forward with an arrow and a line sweeps
 * under it, the other words step back, and the panel on the left (under the
 * title) shows that field: a line icon that draws itself, the Hebrew name,
 * one line and what it covers. The last field you pointed at stays shown.
 * Keyboard focus and taps do the same. The tools sit as tags under the list.
 * Phone: no hover, so every field is shown open in one column, and the page
 * glides up as you scroll.
 */
import { headline, copy, tagline, badge, el } from '../core/text.js';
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
const chips = (it) => `<div class="skd-chips">${it.chips.map((t) => `<i>${t}</i>`).join('')}</div>`;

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

  // ---- the list of fields ----
  const list = el('ul', 'skl', pan);
  list.setAttribute('aria-label', 'התחומים');
  const n2 = (i) => String(i + 1).padStart(2, '0');
  const rows = cfg.items.map((it, i) => {
    const li = el('li', 'skl-row', list);
    li.innerHTML = `<button class="skl-h" type="button" aria-describedby="skd"><span class="skl-n">${n2(i)}</span><span class="skl-w">${it.en}</span><span class="skl-he" dir="rtl" lang="he">${it.he}</span><span class="skl-arr" aria-hidden="true">→</span><i class="skl-line"></i></button>`
      + `<div class="skl-more" dir="rtl" lang="he"><p>${it.line}</p>${chips(it)}</div>`;
    const btn = li.firstChild;
    btn.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') pick(i); });
    btn.addEventListener('focus', () => pick(i));
    btn.addEventListener('click', () => pick(i));
    return li;
  });
  list.addEventListener('pointerleave', () => list.classList.remove('live'));
  list.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') list.classList.add('live'); });

  // ---- the panel that tells about the field (computer) ----
  const P = cfg.panel;
  const panel = el('div', 'skd', pan, { left: `${P.x}px`, top: `${P.y}px`, width: `${P.w}px` });
  panel.id = 'skd'; panel.setAttribute('aria-live', 'polite');
  let cur = -1;
  function pick(i) {
    if (i === cur) return;
    cur = i;
    rows.forEach((r, k) => r.classList.toggle('on', k === i));
    const it = cfg.items[i];
    panel.innerHTML = `<div class="skd-ic">${icon(it.en)}</div><div class="skd-t" dir="rtl" lang="he"><span class="skd-n">${n2(i)}</span><b>${it.he}</b><p>${it.line}</p>${chips(it)}</div>`;
    panel.classList.remove('in'); void panel.offsetWidth; panel.classList.add('in');
  }
  pick(0);

  // ---- the tools ----
  const tools = el('div', 'sk-tools', pan);
  tools.innerHTML = cfg.tools.groups.map((g) => `<div class="skt-g"><span class="skt-l">${g.label}</span><div class="skt-tags">${g.tags.map((t) => `<i dir="auto">${t}</i>`).join('')}</div></div>`).join('');

  let panBy = 0;
  const part = {
    layout() {
      const L = cfg.list[stage.mode] || cfg.list.desktop;
      const mobile = stage.mode === 'mobile';
      Object.assign(list.style, { left: `${L.x}px`, top: `${L.y}px`, width: `${L.w}px` });
      list.classList.toggle('skl-open', mobile);
      const listH = list.offsetHeight || 700;
      const T = cfg.tools;
      if (mobile) Object.assign(tools.style, { left: `${L.x}px`, top: `${L.y + listH + 60}px`, width: `${L.w}px` });
      else Object.assign(tools.style, { left: `${T.x}px`, top: `${T.y}px`, width: `${T.w}px` });
      const frameH = mobile ? 1920 : 1080;
      const bottom = mobile ? L.y + listH + 60 + (tools.offsetHeight || 260) : T.y + (tools.offsetHeight || 120);
      panBy = Math.max(0, bottom + (L.bottom || 0) - frameH);
      if (stage.staticMode) s.section.style.height = `${Math.max(100, ((bottom + 120) / frameH) * 100)}vh`;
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
      .fromTo([b.root, b.num], { opacity: 0 }, { opacity: 1, duration: 1 }, b0)
      .fromTo(words[0].chars, { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.6, stagger: 0.1, ease: 'back.out(2)' }, b0)
      .fromTo(words[1].chars, { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.6, stagger: 0.1, ease: 'back.out(2)' }, b0 + 0.5)
      .fromTo(tag.root, { opacity: 0, letterSpacing: '2px' }, { opacity: 1, letterSpacing: `${cfg.tagline.ls}px`, duration: 2, ease: 'expo.out' }, b0 + 1)
      .fromTo(tag.line, { scaleX: 0 }, { scaleX: 1, transformOrigin: '0 50%', duration: 1.8, ease: 'power2.out' }, b0 + 1.3)
      .fromTo(c.lines.map((l) => l.firstChild), { yPercent: 110 }, { yPercent: 0, duration: 1.6, stagger: 0.35, ease: 'power3.out' }, b0 + 1.5)
      // the words slide in one under the other, then the panel and the tools
      .fromTo(rows.map((r) => r.querySelector('.skl-w')), { xPercent: -25, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 1.6, stagger: 0.18, ease: 'power3.out' }, b0 + 0.6)
      .fromTo(rows.map((r) => r.querySelector('.skl-n')), { opacity: 0 }, { opacity: 1, duration: 1, stagger: 0.18 }, b0 + 0.9)
      .fromTo(panel, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1.6, ease: 'power3.out' }, b0 + 2)
      .fromTo(tools.querySelectorAll('.skt-l, .skt-tags i'), { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.06, ease: 'back.out(2)' }, b0 + 2.4)
      // phones: the page glides up so every field can be read
      .to(run, { p: 1, duration: s1 - s0, ease: 'none', onUpdate: () => { pan.style.transform = `translate3d(0, ${-run.p * panBy}px, 0)`; } }, s0);

    const [g0] = T.tsc;
    tl.to([list, panel, tools], { y: -60, opacity: 0, duration: 2, stagger: 0.1, ease: 'power2.in' }, g0)
      .to(s.section, { autoAlpha: 0, duration: 1.5 }, g0 + 1.6);
  }

  return { s, scroll, titles: words.flatMap((w) => w.chars) };
}
