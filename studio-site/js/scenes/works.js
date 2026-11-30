/**
 * 04 SELECTED WORKS
 * One screen per selected project, in the language of screen 03: the
 * project's name huge and pale behind (three echo lines), its works large in
 * front, tilted a little, with the number, full name and field below.
 * Scrolling moves from project to project: the name lines slide away and the
 * next rise, the works leave to the left and the next come in from the right.
 * A click on a work opens the project view (spotlight.js).
 */
import { el } from '../core/text.js';
import { badge } from '../core/text.js';
import { srHeading } from './common.js';
import { openProject, playOnHover } from './spotlight.js';

const isVideo = (it) => it.src.endsWith('.mp4');
const n2 = (i) => String(i + 1).padStart(2, '0');

/** lay pieces into a box: side by side (or stacked) overlapping a little, tilted */
function lay(items, [bx, by, bw, bh], vertical) {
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
  const count = el('div', 'gw-count', art); count.setAttribute('aria-hidden', 'true');

  const shows = cfg.projects.map((pr, i) => {
    const name = el('div', 'gw-name', art); name.setAttribute('aria-hidden', 'true');
    name.innerHTML = `<div>${pr.word}</div><div>${pr.word}</div><div>${pr.word}</div>`;
    const pieces = pr.items.map((it, k) => {
      const p = el('button', 'gw-piece', art); p.type = 'button';
      p.setAttribute('aria-label', `${pr.name}${it.cap ? `, ${it.cap}` : ''}. פתיחה בגדול`);
      p.innerHTML = isVideo(it) ? `<video src="${it.src}" poster="${it.poster}" muted loop playsinline preload="metadata"></video>` : `<img src="${it.src}" alt="" loading="lazy" decoding="async">`;
      p.addEventListener('click', () => openProject(cfg.projects, i));
      playOnHover(p);
      p.dataset.k = k;
      return p;
    });
    const meta = el('div', 'gw-meta', art);
    meta.innerHTML = `<span class="n">${n2(i)}</span><b>${pr.name}</b><span class="c" dir="rtl" lang="he">${pr.cat}${pr.items.length > 1 ? ` · ${pr.items.length} חלקים` : ''}</span>`;
    return { name, pieces, meta };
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

  // the counter follows the project on screen
  const setCount = (i) => { count.textContent = `${n2(i)} / ${n2(cfg.projects.length - 1)}`; };
  setCount(0);

  function scroll(tl, T) {
    const [d0] = T.t34;
    const [b0] = T.works.build;
    const [p0, p1] = T.works.pan;
    const n = shows.length; const seg = (p1 - p0) / Math.max(1, n - 1);
    tl.fromTo(s.section, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.5 }, d0 + 4)
      .fromTo([b.root, b.num, tag, count], { opacity: 0 }, { opacity: 1, duration: 1, stagger: 0.1 }, b0);
    // every project starts hidden; the first one comes in with the screen
    shows.forEach((sh, i) => {
      // project i rests at p0 + seg * i; it leaves soon after, and the next one arrives right behind it
      const inAt = i === 0 ? b0 + 0.2 : p0 + seg * (i - 1) + seg * 0.4;
      const outAt = p0 + seg * i + seg * 0.12;
      tl.fromTo(sh.name.children, { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 2, stagger: 0.18, ease: 'power3.out' }, inAt)
        .fromTo(sh.pieces, { x: 380, y: 60, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 2.2, stagger: 0.25, ease: 'power3.out' }, inAt + 0.4)
        .fromTo(sh.meta, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1.4, ease: 'power3.out' }, inAt + 1)
        .call(() => setCount(i), null, inAt + 0.5);
      if (i < n - 1) {
        tl.to(sh.name.children, { yPercent: -60, opacity: 0, duration: 1.6, stagger: 0.1, ease: 'power2.in' }, outAt)
          .to(sh.pieces, { x: -420, opacity: 0, duration: 1.8, stagger: 0.12, ease: 'power2.in' }, outAt)
          .to(sh.meta, { opacity: 0, duration: 1 }, outAt)
          .call(() => setCount(Math.max(0, i)), null, outAt - 0.01);
      }
    });

    const [e0] = T.t4m;
    const last = shows[n - 1];
    tl.to([...last.pieces, last.meta], { y: -80, opacity: 0, duration: 2, stagger: 0.08, ease: 'power2.in' }, e0)
      .to(last.name.children, { yPercent: -50, opacity: 0, duration: 2, stagger: 0.08, ease: 'power2.in' }, e0)
      .to(s.section, { autoAlpha: 0, duration: 1.5 }, e0 + 1.6);
  }

  return { s, scroll, titles: [] };
}
