/**
 * 06 WHAT WE DO
 * Clear first: every skill as a big English word with its Hebrew name, in
 * three groups (design / broadcast & video / marketing & content), all on
 * one screen on a computer.
 * Then alive: the rows roll in letter by letter; while you scroll, a cobalt
 * highlight runs down the list skill by skill and a matching work pops up
 * beside it with one line about the skill. The pointer takes over: the row
 * under it fills with cobalt, its letters roll over, and the work follows
 * the pointer. On phones the list is one column and glides up as you scroll.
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

  // ---- the list ----
  const list = el('div', 'skills', pan);
  const heads = []; const rows = []; const items = [];
  cfg.groups.forEach((g, gi) => {
    const hd = el('div', 'sk-head', list);
    hd.innerHTML = `<span class="sk-hn">${String(gi + 1).padStart(2, '0')}</span><span class="sk-hen">${g.en}</span><span class="sk-hhe" dir="rtl" lang="he">${g.he}</span><i class="sk-hl"></i>`;
    heads.push(hd);
    g.items.forEach((it) => {
      const r = el('div', 'sk-row', list);
      r.tabIndex = 0;
      r.setAttribute('aria-label', `${it.he}: ${it.line}`);
      const en = [...it.en].map((ch, i) => `<span class="ch" style="--i:${i}"><span>${ch === ' ' ? '&nbsp;' : ch}</span><span>${ch === ' ' ? '&nbsp;' : ch}</span></span>`).join('');
      r.innerHTML = `<i class="sk-fill"></i><span class="sk-en" aria-hidden="true">${en}</span><span class="sk-he" dir="rtl" lang="he" aria-hidden="true">${it.he}</span>`;
      rows.push(r); items.push(it);
    });
  });

  // the work that pops up next to the active skill
  const pop = el('div', 'sk-pop', pan);
  pop.setAttribute('aria-hidden', 'true');
  pop.innerHTML = '<span class="sk-pimg"><img alt=""></span><span class="sk-pline" dir="rtl" lang="he"></span>';
  const popImg = pop.querySelector('img'); const popLine = pop.querySelector('.sk-pline');
  let active = -1; let hovered = -1;
  const P = { w: 240, h: 300 };
  function placePop(i, fx, fy) {
    const it = items[i];
    if (popImg.getAttribute('src') !== it.img) popImg.src = it.img;
    popLine.textContent = it.line;
    let x; let y;
    if (fx != null) { x = fx + 60; y = fy - P.h / 2; } else {
      const r = rows[i];
      x = r.offsetLeft + r.offsetWidth - P.w * 0.55; y = r.offsetTop + r.offsetHeight / 2 - P.h / 2;
    }
    const pw = stage.mode === 'mobile' ? 300 : P.w;
    x = Math.min(x, (stage.mode === 'mobile' ? 1080 : 1920) - pw - 30);
    gsap.to(pop, { left: x, top: y, duration: fx != null ? 0.35 : 0.5, ease: 'power3.out', overwrite: 'auto' });
  }
  function show(i, fx, fy) {
    rows.forEach((r, k) => r.classList.toggle('on', k === i));
    if (i < 0) { pop.classList.remove('on'); return; }
    placePop(i, fx, fy); pop.classList.add('on');
  }
  const toFrame = (e) => { const r = s.art.getBoundingClientRect(); const k = r.width / 1920; return [(e.clientX - r.left) / k, (e.clientY - r.top) / k - (parseFloat(pan.dataset.y) || 0)]; };
  rows.forEach((r, i) => {
    r.addEventListener('pointerenter', (e) => { hovered = i; const [x, y] = toFrame(e); show(i, e.pointerType === 'mouse' ? x : null, y); });
    r.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; const [x, y] = toFrame(e); placePop(i, x, y); });
    r.addEventListener('pointerleave', () => { hovered = -1; show(active); });
    r.addEventListener('focus', () => { hovered = i; show(i); });
    r.addEventListener('blur', () => { hovered = -1; show(active); });
  });

  let panBy = 0;
  const part = {
    layout() {
      const L = cfg.list[stage.mode] || cfg.list.desktop;
      const colW = (L.w - (L.cols - 1) * L.colGap) / L.cols;
      let k = 0; let y = L.y; let bottom = 0;
      cfg.groups.forEach((g, gi) => {
        const col = L.cols > 1 ? gi % L.cols : 0;
        const x = L.x + col * (colW + L.colGap);
        if (L.cols > 1) y = L.y;
        Object.assign(heads[gi].style, { left: `${x}px`, top: `${y}px`, width: `${colW}px`, height: `${L.head}px` });
        y += L.head;
        g.items.forEach(() => { Object.assign(rows[k].style, { left: `${x}px`, top: `${y}px`, width: `${colW}px`, height: `${L.row}px` }); y += L.row; k++; });
        y += L.gapAfter || 0;
        bottom = Math.max(bottom, y);
      });
      list.style.cssText = 'left:0;top:0';
      const frameH = stage.mode === 'mobile' ? 1920 : 1080;
      panBy = Math.max(0, bottom + L.bottom - frameH);
      if (stage.staticMode) s.section.style.height = `${Math.max(100, ((bottom + 80) / frameH) * 100)}vh`;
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
      // group lines draw, then each word rolls up out of its row, letter by letter
      .fromTo(heads.map((h) => h.querySelector('.sk-hl')), { scaleX: 0 }, { scaleX: 1, transformOrigin: '0 50%', duration: 2, stagger: 0.3, ease: 'power2.inOut' }, b0 + 0.3)
      .fromTo(heads.map((h) => [...h.querySelectorAll('span')]).flat(), { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, stagger: 0.08, ease: 'power3.out' }, b0 + 0.6)
      .fromTo(rows.map((r) => r.querySelector('.sk-en')), { yPercent: 110 }, { yPercent: 0, duration: 1.4, stagger: 0.16, ease: 'power3.out' }, b0 + 1)
      .fromTo(rows.map((r) => r.querySelector('.sk-he')), { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 1.2, stagger: 0.16, ease: 'power2.out' }, b0 + 1.5)
      // while you scroll on, the highlight runs through the skills one by one
      .to(run, {
        p: 1, duration: s1 - s0, ease: 'none',
        onUpdate: () => {
          const i = run.p <= 0 || run.p >= 1 ? -1 : Math.min(rows.length - 1, Math.floor(run.p * rows.length));
          const y = -run.p * panBy; pan.style.transform = `translate3d(0, ${y}px, 0)`; pan.dataset.y = y;
          if (i !== active) { active = i; if (hovered < 0) show(i); }
        },
      }, s0);

    const [g0] = T.tsc;
    tl.to(list, { y: -70, opacity: 0, duration: 2, ease: 'power2.in' }, g0)
      .to(s.section, { autoAlpha: 0, duration: 1.5 }, g0 + 1.6);
  }

  return { s, scroll, titles: words.flatMap((w) => w.chars) };
}
