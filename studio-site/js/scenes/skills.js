/**
 * 06 WHAT WE DO
 * Calm and typographic, in the language of screen 03. Left: the heading,
 * "what" over a huge "WE DO" with two pale echo lines under it, and the tools
 * as quiet tags. Right: the six fields in a tidy grid. Each field has a number,
 * the field in English (small, spaced), its Hebrew name and one line about it,
 * all on one top rule. Hover: the rule fills cobalt from the left and the
 * number turns into the blue arrow badge of the site.
 * The cobalt mouse rests on "WE DO" (like the glasses on screen 01): it drops
 * in with the heading, and clicks every time the pointer reaches a field.
 */
import { el, badge, headline, arrowSvg } from '../core/text.js';
import { srHeading, follower } from './common.js';
import { COLORS } from '../config.js';

export function createSkills(stage, cfg) {
  const s = stage.add(cfg, document.getElementById('scene-skills'));
  srHeading(s.section, 'WHAT WE DO');
  const art = s.art;
  const LG = (n) => stage.group(cfg.id, n, el('div', 'layout', art));
  const head = LG('head');
  const b = badge(head, cfg.badge, cfg.index);
  const n2 = (i) => String(i + 1).padStart(2, '0');

  // heading: what / WE DO + echoes (positions are set in layout)
  const t1 = headline(head, { text: cfg.title.word1, x: 0, y: 0, size: 110, ls: -5 });
  const t2 = headline(head, { text: cfg.title.word2, x: 0, y: 0, size: 190, ls: -9 });
  const e1 = headline(head, { text: cfg.title.word2, x: 0, y: 0, size: 190, ls: -9, color: COLORS.echo1 });
  const e2 = headline(head, { text: cfg.title.word2, x: 0, y: 0, size: 190, ls: -9, color: COLORS.echo2 });

  // the mouse, resting on the heading
  const mouse = el('div', 'kv-mouse', head);
  mouse.innerHTML = '<div class="kv-mouse-in"><img src="assets/scene/mouse.webp" alt="עכבר מחשב כחול"></div><i class="kv-click"></i>';
  const mIn = mouse.firstChild; const ripple = mouse.lastChild;
  const click = () => {
    gsap.timeline()
      .to(mIn, { scaleY: 0.94, y: 6, duration: 0.09, ease: 'power2.in', transformOrigin: '50% 100%' })
      .to(mIn, { scaleY: 1, y: 0, duration: 0.35, ease: 'back.out(3)' });
    gsap.fromTo(ripple, { scale: 0.3, opacity: 0.7 }, { scale: 1.6, opacity: 0, duration: 0.7, ease: 'power2.out' });
  };

  const tools = el('div', 'kv-tools', art);
  tools.innerHTML = cfg.tools.groups.map((g) => `<div class="kv-tg"><span class="kv-tl">${g.label}</span><span class="kv-tt" dir="ltr">${g.tags.map((t) => `<i dir="auto">${t}</i>`).join('')}</span></div>`).join('');

  const grid = el('ul', 'kv-grid', art);
  grid.setAttribute('aria-label', 'התחומים');
  const cells = cfg.items.map((it, i) => {
    const li = el('li', 'kv-cell', grid);
    li.tabIndex = 0;
    li.innerHTML = `<i class="kv-rule"></i><div class="kv-top"><span class="kv-n">${n2(i)}</span><span class="kv-badge" aria-hidden="true">${arrowSvg()}</span><span class="kv-en">${it.en}</span></div>`
      + `<b class="kv-he" dir="rtl" lang="he">${it.he}</b><p class="kv-line" dir="rtl" lang="he">${it.line}</p>`;
    li.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') click(); });
    li.addEventListener('focus', click);
    return li;
  });

  const part = {
    layout() {
      const L = cfg.layout[stage.mode] || cfg.layout.desktop;
      const [hx, hy] = L.head;
      const mobile = stage.mode === 'mobile';
      const k = mobile ? 0.82 : 1; // heading scale
      const place = (w, x, y, size) => Object.assign(w.root.style, { left: `${x}px`, top: `${y}px`, fontSize: `${size * k}px` });
      Object.assign(b.root.style, { left: `${hx}px`, top: `${hy - 80}px` }); Object.assign(b.num.style, { left: `${hx + 53}px`, top: `${hy - 72}px` });
      place(t1, hx, hy, 110); place(t2, hx - 6, hy + 92 * k, 190); place(e1, hx - 6, hy + 92 * k + 150 * k, 190); place(e2, hx - 6, hy + 92 * k + 300 * k, 190);
      const [mx, my, mw] = L.mouse; Object.assign(mouse.style, { left: `${mx}px`, top: `${my}px`, width: `${mw}px`, height: `${mw * 749 / 1098}px` });
      const [tx, ty, tw] = L.tools; Object.assign(tools.style, { left: `${tx}px`, top: `${ty}px`, width: `${tw}px` });
      const [gx, gy, gw, cols] = L.grid;
      const gap = mobile ? 0 : 48; const cw = (gw - gap * (cols - 1)) / cols;
      cells.forEach((c, i) => {
        const col = i % cols; const row = Math.floor(i / cols);
        Object.assign(c.style, { left: `${gx + col * (cw + gap)}px`, top: `${gy + row * L.cellH}px`, width: `${cw}px`, height: `${L.cellH - 24}px` });
      });
      art.classList.toggle('kv-mobile', mobile);
    },
  };
  stage.part(cfg.id, part);
  part.layout(); document.fonts?.ready.then(() => part.layout());

  function scroll(tl, T) {
    const [f0, f1] = T.tcs;
    const [b0] = T.skills.build;
    tl.fromTo(s.section, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.5 }, f0 + 2.4)
      .fromTo(s.cam, { yPercent: 6 }, { yPercent: 0, duration: f1 - f0, ease: 'power3.out' }, f0 + 2.4)
      .fromTo([b.root, b.num], { opacity: 0 }, { opacity: 1, duration: 1 }, b0)
      .fromTo(t1.chars, { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.4, stagger: 0.08, ease: 'back.out(2)' }, b0)
      .fromTo(t2.root, { scale: 1.3, opacity: 0, transformOrigin: '20% 60%' }, { scale: 1, opacity: 1, duration: 1.8, ease: 'power3.out' }, b0 + 0.5)
      .fromTo([e1.root, e2.root], { y: -120, opacity: 0 }, { y: 0, opacity: 1, duration: 2, stagger: 0.3, ease: 'power3.out' }, b0 + 1.2)
      // the mouse drops onto the heading and lands with a small bounce
      .fromTo(mouse, { y: -420, rotate: -18, opacity: 0 }, { y: 0, rotate: 0, opacity: 1, duration: 2, ease: 'bounce.out' }, b0 + 1)
      .fromTo(cells.map((c) => c.querySelector('.kv-rule')), { scaleX: 0 }, { scaleX: 1, transformOrigin: '0 50%', duration: 1.6, stagger: 0.15, ease: 'power2.inOut' }, b0 + 0.6)
      .fromTo(cells.map((c) => [...c.children].slice(1)).flat(), { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, stagger: 0.06, ease: 'power3.out' }, b0 + 1)
      .fromTo(tools, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1.4, ease: 'power3.out' }, b0 + 2.4);

    const [g0] = T.tsc;
    tl.to([head, grid, tools], { y: -60, opacity: 0, duration: 2, stagger: 0.08, ease: 'power2.in' }, g0)
      .to(s.section, { autoAlpha: 0, duration: 1.5 }, g0 + 1.6);
  }

  const fMouse = follower(mIn, (nx, ny) => ({ x: nx * 18, rotate: nx * 6 }), 0.9);
  function pointer(nx, ny) { fMouse(nx, ny); }

  return { s, scroll, pointer, titles: [...t1.chars, ...t2.chars] };
}
