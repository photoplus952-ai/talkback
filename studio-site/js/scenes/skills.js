/**
 * 06 WHAT WE DO: an index, the way a studio lists its fields.
 * Six big rows (number, field in English, a plus). A row opens to show the
 * Hebrew name, one line, what it covers (tags) and a line icon that draws
 * itself. One row is open
 * at a time. While you scroll on, the open row moves down the index by
 * itself; a click opens any row. Hover fills a row with cobalt from below.
 * Computer: title and copy on the left, the index on the right.
 * Phone: the index under the title; the page glides up as you scroll.
 */
import { headline, copy, tagline, badge, el } from '../core/text.js';
import { srHeading } from './common.js';

// simple line icons (48 x 48), drawn with a stroke so they can "sketch" in
const ICONS = {
  BRANDING: '<path d="M24 6 L36 22 L24 42 L12 22 Z"/><path d="M24 6 V30"/><circle cx="24" cy="30" r="3.5"/><path d="M15 42 H33"/>',
  DIGITAL: '<rect x="6" y="9" width="36" height="28" rx="3"/><path d="M6 16 H42"/><circle cx="11" cy="12.5" r="1"/><circle cx="15" cy="12.5" r="1"/><path d="M13 23 H27 M13 29 H22"/><path d="M18 43 H30 M24 37 V43"/>',
  BROADCAST: '<rect x="6" y="14" width="36" height="24" rx="3"/><path d="M17 6 L24 13 L31 6"/><path d="M16 43 H32"/><circle cx="24" cy="26" r="5"/><path d="M14 20 Q11 26 14 32 M34 20 Q37 26 34 32"/>',
  MOTION: '<rect x="5" y="10" width="38" height="28" rx="4"/><path d="M20 18 L31 24 L20 30 Z"/><path d="M5 16 H11 M5 32 H11 M37 16 H43 M37 32 H43"/>',
  MARKETING: '<path d="M8 20 V28 H14 L30 37 V11 L14 20 Z"/><path d="M14 28 L17 40 H22 L19 29"/><path d="M36 18 Q40 24 36 30"/><path d="M39 14 Q45 24 39 34"/>',
  PRINT: '<path d="M14 18 V6 H34 V18"/><rect x="6" y="18" width="36" height="16" rx="3"/><path d="M14 28 H34 V42 H14 Z"/><path d="M19 34 H29 M19 38 H26"/><circle cx="36" cy="23" r="1.4"/>',
};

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
  const TL = cfg.tools;
  const tools = el('div', 'sk-tools', gHead, { left: `${TL.x}px`, top: `${TL.y}px`, width: `${TL.w}px` });
  tools.innerHTML = TL.groups.map((g) => `<div class="skt-g"><span class="skt-l">${g.label}</span><div class="skt-tags">${g.tags.map((t) => `<i dir="auto">${t}</i>`).join('')}</div></div>`).join('');

  const idx = el('div', 'skx', pan);
  const n2 = (i) => String(i + 1).padStart(2, '0');
  const rows = cfg.items.map((it, i) => {
    const r = el('div', 'skx-row', idx);
    r.innerHTML = `<i class="skx-fill"></i>`
      + `<button class="skx-h" type="button" aria-expanded="false"><span class="skx-n">${n2(i)}</span><span class="skx-w">${it.en}</span><span class="skx-he" dir="rtl" lang="he">${it.he}</span><span class="skx-plus" aria-hidden="true"></span></button>`
      + `<div class="skx-b"><div><div class="skx-in">`
      + `<div class="skx-t" dir="rtl" lang="he"><b>${it.he}</b><p>${it.line}</p><div class="skx-chips">${it.chips.map((t) => `<i>${t}</i>`).join('')}</div></div>`
      + `<div class="skx-ic" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICONS[it.en] || ''}</svg></div>`
      + `</div></div></div>`;
    r.querySelector('.skx-h').addEventListener('click', () => open(r.classList.contains('on') ? -1 : i));
    return r;
  });
  let cur = -1;
  function open(i) {
    cur = i;
    rows.forEach((r, k) => { r.classList.toggle('on', k === i); r.querySelector('.skx-h').setAttribute('aria-expanded', String(k === i)); });
  }
  open(0);

  let panBy = 0;
  const part = {
    layout() {
      const L = cfg.list[stage.mode] || cfg.list.desktop;
      Object.assign(idx.style, { left: `${L.x}px`, top: `${L.y}px`, width: `${L.w}px` });
      // room for the index with one row open (the tallest it gets)
      const frameH = stage.mode === 'mobile' ? 1920 : 1080;
      const closed = rows[0].querySelector('.skx-h').offsetHeight || 96;
      const body = rows[0].querySelector('.skx-in').offsetHeight || 260;
      panBy = Math.max(0, L.y + rows.length * closed + body + (L.bottom || 0) - frameH);
      if (stage.staticMode) s.section.style.height = `${Math.max(100, ((L.y + rows.length * closed + body + 80) / frameH) * 100)}vh`;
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
      .fromTo(tools.querySelectorAll('.skt-l, .skt-tags i'), { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.08, ease: 'back.out(2)' }, b0 + 2)
      // the index: the top rule draws, then each row's word slides in from the left
      .fromTo(idx, { '--rule': 0 }, { '--rule': 1, duration: 1.8, ease: 'power2.inOut' }, b0 + 0.3)
      .fromTo(rows.map((r) => r.querySelector('.skx-w')), { xPercent: -30, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 1.6, stagger: 0.2, ease: 'power3.out' }, b0 + 0.6)
      .fromTo(rows.map((r) => [r.querySelector('.skx-n'), r.querySelector('.skx-plus')]).flat(), { opacity: 0 }, { opacity: 1, duration: 1, stagger: 0.07 }, b0 + 1)
      // scrolling on opens the fields one after another
      .to(run, {
        p: 1, duration: s1 - s0, ease: 'none',
        onUpdate: () => {
          const i = Math.min(rows.length - 1, Math.floor(run.p * rows.length));
          pan.style.transform = `translate3d(0, ${-run.p * panBy}px, 0)`;
          if (run.lastI !== i) { run.lastI = i; open(i); }
        },
      }, s0);

    const [g0] = T.tsc;
    tl.to(idx, { y: -70, opacity: 0, duration: 2, ease: 'power2.in' }, g0)
      .to(s.section, { autoAlpha: 0, duration: 1.5 }, g0 + 1.6);
  }

  return { s, scroll, titles: words.flatMap((w) => w.chars) };
}
