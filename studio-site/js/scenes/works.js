/**
 * 04 READY TO SEE?
 * A showcase: every project's pieces stand large and whole in one long row,
 * with the project's number, name and field under them. Scrolling moves the
 * row sideways, project after project. A project comes into colour as it
 * reaches the middle of the screen and goes back to grey when it leaves, so
 * the eye always knows where to look. Hover lifts a project; a click opens
 * the project view (spotlight.js). Same on phones, at phone size.
 */
import { headline, copy, tagline, badge, el } from '../core/text.js';
import { srHeading } from './common.js';
import { openProject, playOnHover } from './spotlight.js';

const isVideo = (it) => it.src.endsWith('.mp4');

export function createWorks(stage, cfg) {
  const s = stage.add(cfg, document.getElementById('scene-works'));
  srHeading(s.section, 'ready TO SEE? SELECTED WORKS');

  const LG = (n) => stage.group(cfg.id, n, el('div', 'layout', s.art));
  const gHead = LG('head'); const gCopy = LG('copy');
  const b = badge(gHead, cfg.badge, cfg.index);
  const words = cfg.title.map((t) => headline(gHead, t));
  const tag = tagline(gCopy, cfg.tagline);
  const c = copy(gCopy, cfg.copy);

  // ---- the row ----
  const track = el('div', 'show', s.art);
  const list = el('ul', 'sr-only', s.section);
  const n2 = (i) => String(i + 1).padStart(2, '0');
  const projects = cfg.projects.map((pr, i) => {
    const p = el('button', 'sp', track);
    p.type = 'button';
    p.setAttribute('aria-label', `${pr.name}, ${pr.cat}. פתיחת הפרויקט`);
    p.innerHTML = `<span class="sp-pieces">${pr.items.map((it) => `<span class="sp-piece">${isVideo(it)
      ? `<video src="${it.src}" poster="${it.poster}" muted loop playsinline preload="metadata"></video>`
      : `<img src="${it.src}" alt="" loading="lazy" decoding="async">`}</span>`).join('')}</span>`
      + `<span class="sp-meta"><span class="sp-n">${n2(i)}</span><b>${pr.name}</b><span class="sp-cat" dir="rtl" lang="he">${pr.cat}${pr.items.length > 1 ? ` · ${pr.items.length} חלקים` : ''}</span><span class="sp-go" aria-hidden="true">→</span></span>`;
    el('li', '', list).textContent = `${pr.name}: ${pr.cat}`;
    p.addEventListener('click', () => openProject(cfg.projects, i));
    playOnHover(p);
    return p;
  });

  let slideBy = 0; let L = cfg.show.desktop; const centers = [];
  const part = {
    layout() {
      L = cfg.show[stage.mode] || cfg.show.desktop;
      let x = 0;
      projects.forEach((p, i) => {
        const its = cfg.projects[i].items;
        const pieces = [...p.querySelectorAll('.sp-piece')];
        let px = 0;
        pieces.forEach((el2, k) => {
          const w = its[k].ar * L.h;
          Object.assign(el2.style, { left: `${px}px`, top: '0px', width: `${w}px`, height: `${L.h}px` });
          px += w + L.gapIn;
        });
        const pw = px - L.gapIn;
        Object.assign(p.style, { left: `${x}px`, top: '0px', width: `${pw}px`, height: `${L.h + 90}px` });
        centers[i] = x + pw / 2;
        x += pw + L.gapOut;
      });
      const total = x - L.gapOut;
      Object.assign(track.style, { left: `${L.x}px`, top: `${L.y}px`, width: `${total}px`, height: `${L.h + 90}px` });
      slideBy = Math.max(0, total - L.view);
      if (stage.staticMode) track.style.transform = 'none';
      light(0);
    },
  };
  // colour for the project nearest the middle of the view
  function light(off) {
    const mid = L.view / 2 + off;
    let best = 0; let bd = Infinity;
    centers.forEach((cx, i) => { const d = Math.abs(cx - mid); if (d < bd) { bd = d; best = i; } });
    projects.forEach((p, i) => p.classList.toggle('lit', i === best));
  }
  stage.part(cfg.id, part);
  part.layout();

  function scroll(tl, T) {
    const [d0] = T.t34;
    const [b0] = T.works.build;
    const [p0, p1] = T.works.pan;
    const run = { p: 0 };
    tl.fromTo(s.section, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.5 }, d0 + 4)
      .fromTo(words.flatMap((w) => w.chars), { yPercent: 80, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 2, stagger: 0.12, ease: 'back.out(2)' }, b0)
      .fromTo([b.root, b.num], { opacity: 0 }, { opacity: 1, duration: 1 }, b0)
      .fromTo(tag.root, { opacity: 0, letterSpacing: '2px' }, { opacity: 1, letterSpacing: `${cfg.tagline.ls}px`, duration: 2.4, ease: 'expo.out' }, b0 + 1)
      .fromTo(tag.line, { scaleX: 0 }, { scaleX: 1, transformOrigin: '0 50%', duration: 2, ease: 'power2.out' }, b0 + 1.4)
      .fromTo(c.lines.map((l) => l.firstChild), { yPercent: 110 }, { yPercent: 0, duration: 1.8, stagger: 0.4, ease: 'power3.out' }, b0 + 1.6)
      // the first projects slide in from the right
      .fromTo(projects, { x: 260, opacity: 0 }, { x: 0, opacity: 1, duration: 2.6, stagger: 0.2, ease: 'power3.out' }, b0 + 0.4)
      // then the row moves sideways with the scroll
      .to(run, {
        p: 1, duration: p1 - p0, ease: 'none',
        onUpdate: () => { const off = run.p * slideBy; track.style.transform = `translate3d(${-off}px, 0, 0)`; light(off); },
      }, p0);

    const [e0] = T.t4c;
    tl.to(track, { y: -80, opacity: 0, duration: 2, ease: 'power2.in' }, e0)
      .to(s.section, { autoAlpha: 0, duration: 1.5 }, e0 + 1.2);
  }

  return { s, scroll, titles: words.flatMap((w) => w.chars) };
}
