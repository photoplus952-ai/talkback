/**
 * The project view, shared by the gallery (04) and Channel 14 (05).
 * A project opens over the page with ALL its pieces side by side, each whole
 * (on phones they stack and scroll). Arrows / arrow keys move to the next or
 * previous project with a cobalt wipe; Esc or "ALL WORKS" closes.
 */
import { el } from '../core/text.js';

let box = null; let projects = []; let cur = 0; let opener = null;
const q = (c) => box.querySelector(c);
const isVideo = (it) => it.src.endsWith('.mp4');

function build() {
  box = el('div', 'pv', document.body); box.hidden = true; box.setAttribute('data-lenis-prevent', '');
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'פרויקט');
  box.innerHTML = `<div class="pv-top"><button class="pv-close" type="button">← ALL WORKS</button><span class="pv-count" aria-hidden="true"></span></div>
    <div class="pv-head"><div class="pv-num" aria-hidden="true"></div><div class="pv-name"></div><div class="pv-cat" dir="rtl" lang="he"></div></div>
    <div class="pv-stage"><div class="pv-row"></div></div>
    <div class="pv-nav"><button class="pv-prev" type="button" aria-label="הפרויקט הקודם">←</button><button class="pv-next" type="button" aria-label="הפרויקט הבא">→</button></div>
    <div class="pv-wipe" aria-hidden="true"></div>`;
  q('.pv-close').addEventListener('click', close);
  q('.pv-prev').addEventListener('click', () => step(-1));
  q('.pv-next').addEventListener('click', () => step(1));
  addEventListener('keydown', (e) => {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });
  addEventListener('resize', () => { if (!box.hidden) size(); });
}

/** lay the pieces side by side at one height, as large as the stage allows */
function size() {
  const row = q('.pv-row'); const stage = q('.pv-stage');
  const its = projects[cur].items; const pieces = [...row.children];
  const mobile = innerWidth < 760 || innerWidth / innerHeight < 0.8;
  const gap = mobile ? 14 : 28;
  if (mobile) { pieces.forEach((p) => { p.style.width = '100%'; p.style.height = 'auto'; }); return; }
  const W = stage.clientWidth; const H = stage.clientHeight;
  const sumAr = its.reduce((a, it) => a + it.ar, 0);
  const h = Math.min(H, (W - gap * (its.length - 1)) / sumAr);
  pieces.forEach((p, k) => { p.style.height = `${h}px`; p.style.width = `${its[k].ar * h}px`; });
}

function fill(i) {
  cur = (i + projects.length) % projects.length;
  const pr = projects[cur];
  q('.pv-row').innerHTML = pr.items.map((it) => `<figure class="pv-piece">${isVideo(it)
    ? `<video src="${it.src}" poster="${it.poster}" autoplay muted loop playsinline controls></video>`
    : `<img src="${it.src}" alt="${pr.name}${it.cap ? `, ${it.cap}` : ''}">`}${it.cap ? `<figcaption dir="rtl">${it.cap}</figcaption>` : ''}</figure>`).join('');
  q('.pv-num').textContent = String(cur + 1).padStart(2, '0');
  q('.pv-count').textContent = `${String(cur + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}`;
  q('.pv-name').textContent = pr.name;
  q('.pv-cat').textContent = pr.items.length > 1 ? `${pr.cat} · ${pr.items.length} חלקים` : pr.cat;
  q('.pv-nav').hidden = projects.length < 2;
  size();
}

function enter() {
  gsap.fromTo(q('.pv-row').children, { y: 60, opacity: 0, rotate: (k) => (k % 2 ? 3 : -3) }, { y: 0, opacity: 1, rotate: 0, duration: 0.8, stagger: 0.1, ease: 'expo.out' });
  gsap.fromTo([q('.pv-num'), q('.pv-name'), q('.pv-cat')], { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, ease: 'power3.out' });
}

function step(d) {
  gsap.timeline()
    .fromTo(q('.pv-wipe'), { scaleX: 0, transformOrigin: d > 0 ? '0% 50%' : '100% 50%' }, { scaleX: 1, duration: 0.38, ease: 'power3.in' })
    .add(() => { fill(cur + d); q('.pv-stage').scrollTop = 0; })
    .set(q('.pv-wipe'), { transformOrigin: d > 0 ? '100% 50%' : '0% 50%' })
    .to(q('.pv-wipe'), { scaleX: 0, duration: 0.45, ease: 'power3.out' })
    .add(enter, '<0.1');
}

function close() {
  gsap.to(box, { opacity: 0, duration: 0.25, onComplete: () => { box.hidden = true; q('.pv-row').innerHTML = ''; document.documentElement.classList.remove('spot-open'); opener?.focus?.(); } });
}

/** open project i of the given list */
export function openProject(list, i) {
  if (!box) build();
  projects = list; opener = document.activeElement;
  box.hidden = false; document.documentElement.classList.add('spot-open');
  fill(i);
  gsap.fromTo(box, { opacity: 0 }, { opacity: 1, duration: 0.3 });
  enter();
  (projects.length > 1 ? q('.pv-next') : q('.pv-close')).focus();
}

export function playOnHover(t) {
  t.addEventListener('pointerenter', () => t.querySelectorAll('video').forEach((v) => v.play().catch(() => {})));
  t.addEventListener('pointerleave', () => t.querySelectorAll('video').forEach((v) => v.pause()));
}
