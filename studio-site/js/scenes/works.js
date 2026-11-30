/**
 * 04 SELECTED WORKS
 * One project at a time, in the language of screen 03: the project's name
 * huge and pale behind (three echo lines), its works large in front, slightly
 * tilted, with number, name and field below.
 * The scroll only brings the screen in and out. Projects change with the
 * arrow buttons (top right), the keyboard arrows while the screen is shown,
 * or a swipe on phones. A click on a work opens the project view.
 */
import { el, badge } from '../core/text.js';
import { srHeading } from './common.js';
import { openProject, playOnHover } from './spotlight.js';

const isVideo = (it) => it.src.endsWith('.mp4');
const n2 = (i) => String(i + 1).padStart(2, '0');

/** lay pieces into a box: side by side (or stacked) overlapping a little, tilted */
export function lay(items, [bx, by, bw, bh], vertical) {
  const n = items.length; const ov = n > 1 ? 60 : 0;
  if (vertical) {
    let w = bw * (n > 1 ? 0.86 : 0.94);
    const sumH = items.reduce((a, it) => a + w / it.ar, 0) - ov * (n - 1);
    if (sumH > bh) w *= bh / sumH;
    const total = items.reduce((a, it) => a + w / it.ar, 0) - ov * (n - 1);
    let y = by + (bh - total) / 2;
    return items.map((it, k) => { const h = w / it.ar; const r = { x: bx + (bw - w) / 2 + (n > 1 ? (k ? 40 : -40) : 0), y, w, h, rot: n > 1 ? (k ? 3 : -3) : -2 }; y += h - ov; return r; });
  }
  let h = bh; const sum = items.reduce((a, it) => a + it.ar, 0);
  if (sum * h - ov * (n - 1) > bw) h = (bw + ov * (n - 1)) / sum;
  const total = sum * h - ov * (n - 1); let x = bx + (bw - total) / 2;
  return items.map((it, k) => { const w = it.ar * h; const r = { x, y: by + (bh - h) / 2 + (n > 1 ? (k ? 40 : -30) : 0), w, h, rot: n > 1 ? (k ? 4 : -3) : -2 }; x += w - ov; return r; });
}

export function createWorks(stage, cfg) {
  const s = stage.add(cfg, document.getElementById('scene-works'));
  srHeading(s.section, 'SELECTED WORKS');
  const art = s.art;
  const b = badge(art, cfg.badge, cfg.index);
  const tag = el('div', 'gw-tag', art); tag.textContent = cfg.tagline; tag.setAttribute('aria-hidden', 'true');

  // the controls: ← 01 / 03 →
  const ctrl = el('div', 'gw-ctrl', art);
  ctrl.innerHTML = `<button class="gw-btn" type="button" data-d="-1" aria-label="הפרויקט הקודם">←</button><span class="gw-count" aria-live="polite"></span><button class="gw-btn" type="button" data-d="1" aria-label="הפרויקט הבא">→</button>`;
  const count = ctrl.querySelector('.gw-count');
  const dots = el('div', 'gw-dots', art);
  dots.innerHTML = cfg.projects.map((pr, i) => `<button type="button" aria-label="${pr.name}" data-i="${i}"></button>`).join('');

  const box = el('div', 'gw-box', art); // everything the scroll fades in and out
  const shows = cfg.projects.map((pr, i) => {
    const name = el('div', 'gw-name', box); name.setAttribute('aria-hidden', 'true');
    name.innerHTML = `<div>${pr.word}</div><div>${pr.word}</div><div>${pr.word}</div>`;
    const pieces = pr.items.map((it) => {
      const p = el('button', 'gw-piece', box); p.type = 'button';
      p.setAttribute('aria-label', `${pr.name}${it.cap ? `, ${it.cap}` : ''}. פתיחה בגדול`);
      p.innerHTML = isVideo(it) ? `<video src="${it.src}" poster="${it.poster}" muted loop playsinline preload="metadata"></video>` : `<img src="${it.src}" alt="" loading="lazy" decoding="async">`;
      p.addEventListener('click', () => openProject(cfg.projects, i));
      playOnHover(p);
      return p;
    });
    const meta = el('div', 'gw-meta', box);
    meta.innerHTML = `<span class="n">${n2(i)}</span><b>${pr.name}</b><span class="c" dir="rtl" lang="he">${pr.cat}${pr.items.length > 1 ? ` · ${pr.items.length} חלקים` : ''}</span>`;
    const all = [name, ...pieces, meta];
    gsap.set(all, { autoAlpha: i === 0 ? 1 : 0 });
    return { name, pieces, meta, all };
  });

  const part = {
    layout() {
      const L = cfg.stage[stage.mode] || cfg.stage.desktop;
      shows.forEach((sh, i) => {
        Object.assign(sh.name.style, { top: `${L.name.top}px`, fontSize: `${L.name.size}px` });
        lay(cfg.projects[i].items, L.box, L.vertical).forEach((r, k) => {
          Object.assign(sh.pieces[k].style, { left: `${r.x}px`, top: `${r.y}px`, width: `${r.w}px`, height: `${r.h}px`, rotate: `${r.rot}deg`, zIndex: String(3 + k) });
        });
      });
      art.classList.toggle('gw-mobile', stage.mode === 'mobile');
    },
  };
  stage.part(cfg.id, part);
  part.layout();

  // ---- switching projects (time based, never tied to the scroll) ----
  let cur = 0; let busy = null;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function mark() {
    count.textContent = `${n2(cur)} / ${n2(cfg.projects.length - 1)}`;
    [...dots.children].forEach((d, k) => d.setAttribute('aria-current', k === cur ? 'true' : 'false'));
  }
  function enter(sh, d) {
    gsap.set(sh.all, { autoAlpha: 1 });
    if (reduced) return;
    gsap.fromTo(sh.name.children, { yPercent: 50, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power3.out' });
    gsap.fromTo(sh.pieces, { x: 260 * d, y: 30, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: 'power3.out', delay: 0.1 });
    gsap.fromTo(sh.meta, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 0.3 });
  }
  function go(i, d = Math.sign(i - cur) || 1) {
    const next = (i + cfg.projects.length) % cfg.projects.length;
    if (next === cur) return;
    const out = shows[cur]; const inn = shows[next];
    busy?.progress(1);
    busy = gsap.timeline()
      .to(out.name.children, { yPercent: -40, opacity: 0, duration: reduced ? 0 : 0.45, stagger: 0.04, ease: 'power2.in' }, 0)
      .to(out.pieces, { x: -260 * d, opacity: 0, duration: reduced ? 0 : 0.5, stagger: 0.05, ease: 'power2.in' }, 0)
      .to(out.meta, { opacity: 0, duration: reduced ? 0 : 0.3 }, 0)
      .add(() => { gsap.set(out.all, { autoAlpha: 0 }); gsap.set(out.name.children, { yPercent: 0, opacity: 1 }); gsap.set(out.pieces, { x: 0, opacity: 1 }); enter(inn, d); });
    cur = next; mark();
  }
  ctrl.querySelectorAll('.gw-btn').forEach((btn) => btn.addEventListener('click', () => go(cur + +btn.dataset.d, +btn.dataset.d)));
  dots.querySelectorAll('button').forEach((btn) => btn.addEventListener('click', () => go(+btn.dataset.i)));
  const shown = () => s.section.style.visibility !== 'hidden' && +getComputedStyle(s.section).opacity > 0.6 && !document.documentElement.classList.contains('spot-open');
  addEventListener('keydown', (e) => {
    if (!shown() || e.target.closest?.('input,textarea')) return;
    if (e.key === 'ArrowRight') go(cur + 1, 1);
    if (e.key === 'ArrowLeft') go(cur - 1, -1);
  });
  // phones: swipe sideways on the works
  let sx = null; let sy = null;
  box.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  box.addEventListener('touchend', (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx; const dy = e.changedTouches[0].clientY - sy; sx = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) go(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  }, { passive: true });
  mark();

  function scroll(tl, T) {
    const [d0] = T.t34;
    const [b0] = T.works.build;
    tl.fromTo(s.section, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.5 }, d0 + 4)
      .fromTo([b.root, b.num, tag, ctrl, dots], { opacity: 0 }, { opacity: 1, duration: 1, stagger: 0.1 }, b0)
      .fromTo(box, { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: 2.4, ease: 'power3.out' }, b0 + 0.2);

    const [e0] = T.t4m;
    tl.to(box, { y: -80, opacity: 0, duration: 2, ease: 'power2.in' }, e0)
      .to(s.section, { autoAlpha: 0, duration: 1.5 }, e0 + 1.6);
  }

  return { s, scroll, titles: [] };
}
