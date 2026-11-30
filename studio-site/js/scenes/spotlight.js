/**
 * The large view of a work, shared by the gallery (04) and Channel 14 (05):
 * the work whole and large, a huge outlined number, the name, arrows, and a
 * cobalt wipe between works. Esc closes, arrow keys step.
 */
import { el } from '../core/text.js';

let box = null; let items = []; let cur = 0; let opener = null;
const q = (c) => box.querySelector(c);

function build() {
  box = el('div', 'spot', document.body); box.hidden = true;
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'עבודה');
  box.innerHTML = `<button class="spot-close" type="button">← ALL WORKS</button>
    <div class="spot-num" aria-hidden="true"></div>
    <div class="spot-text"><div class="spot-name"></div><div class="spot-cat"></div></div>
    <div class="spot-nav"><button class="spot-prev" type="button" aria-label="הקודמת">←</button><button class="spot-next" type="button" aria-label="הבאה">→</button></div>
    <div class="spot-media"></div><div class="spot-wipe" aria-hidden="true"></div>`;
  q('.spot-close').addEventListener('click', close);
  q('.spot-prev').addEventListener('click', () => step(-1));
  q('.spot-next').addEventListener('click', () => step(1));
  addEventListener('keydown', (e) => {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });
}

function fill(i) {
  cur = (i + items.length) % items.length;
  const it = items[cur];
  q('.spot-media').innerHTML = it.src.endsWith('.mp4')
    ? `<video src="${it.src}" poster="${it.poster}" autoplay muted loop playsinline controls></video>`
    : `<img src="${it.src}" alt="${it.name}, ${it.cat}">`;
  q('.spot-num').textContent = String(cur + 1).padStart(2, '0');
  q('.spot-name').textContent = it.name; q('.spot-cat').textContent = it.cat;
  q('.spot-nav').hidden = items.length < 2;
}

function step(d) {
  gsap.timeline()
    .fromTo(q('.spot-wipe'), { scaleX: 0, transformOrigin: d > 0 ? '0% 50%' : '100% 50%' }, { scaleX: 1, duration: 0.38, ease: 'power3.in' })
    .add(() => fill(cur + d))
    .set(q('.spot-wipe'), { transformOrigin: d > 0 ? '100% 50%' : '0% 50%' })
    .to(q('.spot-wipe'), { scaleX: 0, duration: 0.45, ease: 'power3.out' })
    .fromTo(q('.spot-num'), { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, '<');
}

function close() {
  gsap.to(box, { opacity: 0, duration: 0.25, onComplete: () => { box.hidden = true; q('.spot-media').innerHTML = ''; document.documentElement.classList.remove('spot-open'); opener?.focus?.(); } });
}

/** open work i of the given list */
export function openSpot(list, i) {
  if (!box) build();
  items = list; opener = document.activeElement;
  fill(i); box.hidden = false; document.documentElement.classList.add('spot-open');
  gsap.fromTo(box, { opacity: 0 }, { opacity: 1, duration: 0.35 });
  gsap.fromTo(q('.spot-media'), { scale: 0.94, y: 30 }, { scale: 1, y: 0, duration: 0.7, ease: 'expo.out' });
  gsap.fromTo([q('.spot-num'), q('.spot-text')], { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out' });
  (items.length > 1 ? q('.spot-next') : q('.spot-close')).focus();
}

/** a work tile: black-and-white still under a colour layer, label on hover */
export function tileHTML(it) {
  const still = it.poster || it.src;
  return `<span class="g"><img src="${still}" alt="" loading="lazy" decoding="async"></span>`
    + `<span class="c">${it.src.endsWith('.mp4') ? `<video src="${it.src}" poster="${it.poster}" muted loop playsinline preload="metadata"></video>` : `<img src="${it.src}" alt="" loading="lazy" decoding="async">`}</span>`
    + `<span class="lbl" dir="rtl"><b>${it.name}</b> · ${it.cat}</span>`;
}

export function playOnHover(t) {
  const v = t.querySelector('video');
  if (v) { t.addEventListener('pointerenter', () => v.play().catch(() => {})); t.addEventListener('pointerleave', () => v.pause()); }
}
