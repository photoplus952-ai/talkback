/**
 * The Channel 14 tab: a cobalt tab hanging from the top-right corner on every
 * screen. Hover pulls it down a little. A click drops a cobalt curtain from the
 * tab with "CHANNEL 14" huge (with echoes), its own subtitle, the selected
 * works large and a SEE ALL button. SEE ALL lays out every Channel 14 work;
 * a click on a work opens it large (spotlight.js), arrows step between them.
 * Close with the ↑ button or Esc. openCh14() is also used by screen 05.
 */
import { el } from '../core/text.js';
import { openProject } from './spotlight.js';

let panel = null; let cfgRef = null; let tab = null;

function build(cfg) {
  panel = el('div', 'c14', document.body); panel.hidden = true;
  panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true'); panel.setAttribute('aria-label', 'CHANNEL 14');
  panel.setAttribute('data-lenis-prevent', '');
  const all = cfg.items.map((it) => ({ ...it, cap: it.cap }));
  const project = { name: cfg.name, cat: cfg.subtitle, items: all };
  panel.innerHTML = `
    <div class="c14-top"><span class="c14-live"><i></i>ON AIR</span>${cfg.logo ? `<img class="c14-logo" src="${cfg.logo}" alt="ערוץ 14">` : ''}<button class="c14-close" type="button" aria-label="סגירה">↑</button></div>
    <div class="c14-head"><div class="c14-big" aria-hidden="true"><div>CHANNEL 14</div><div>CHANNEL 14</div><div>CHANNEL 14</div></div>
      <p class="c14-sub" dir="rtl" lang="he">${cfg.subtitle}</p></div>
    <div class="c14-feat"></div>
    <div class="c14-actions"><button class="c14-see" type="button">SEE ALL <span aria-hidden="true">→</span></button><span class="c14-count" dir="rtl">${all.length} עבודות</span></div>
    <div class="c14-all" hidden><div class="c14-all-top"><button class="c14-back" type="button">← BACK</button><span class="c14-all-t">ALL CHANNEL 14 WORKS</span></div><div class="c14-grid"></div></div>`;
  const feat = panel.querySelector('.c14-feat');
  all.slice(0, 3).forEach((it, i) => {
    const b = el('button', 'c14-w', feat); b.type = 'button';
    b.style.setProperty('--ar', it.ar); b.style.setProperty('--r', `${i % 2 ? 3 : -3}deg`);
    b.innerHTML = `<img src="${it.src}" alt="${cfg.name}, ${it.cap}">`;
    b.addEventListener('click', () => openProject([project], 0));
  });
  const grid = panel.querySelector('.c14-grid');
  all.forEach((it) => {
    const b = el('button', 'allw-it', grid); b.type = 'button'; b.style.setProperty('--ar', it.ar);
    b.innerHTML = `<img src="${it.src}" alt="" loading="lazy"><span class="lb" dir="rtl">${it.cap}</span>`;
    b.setAttribute('aria-label', it.cap);
    b.addEventListener('click', () => openProject([project], 0));
  });
  const allBox = panel.querySelector('.c14-all');
  panel.querySelector('.c14-see').addEventListener('click', () => {
    allBox.hidden = false;
    gsap.fromTo(allBox, { yPercent: 100 }, { yPercent: 0, duration: 0.6, ease: 'expo.out' });
    gsap.fromTo(grid.children, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.05, ease: 'power3.out', delay: 0.2 });
    panel.querySelector('.c14-back').focus();
  });
  panel.querySelector('.c14-back').addEventListener('click', () => gsap.to(allBox, { yPercent: 100, duration: 0.45, ease: 'power3.in', onComplete: () => { allBox.hidden = true; panel.querySelector('.c14-see').focus(); } }));
  panel.querySelector('.c14-close').addEventListener('click', closeCh14);
  addEventListener('keydown', (e) => {
    if (panel.hidden || e.key !== 'Escape') return;
    if (document.querySelector('.pv') && !document.querySelector('.pv').hidden) return; // the large view closes first
    if (!allBox.hidden) panel.querySelector('.c14-back').click(); else closeCh14();
  });
}

export function openCh14() {
  if (!panel) build(cfgRef);
  panel.hidden = false; document.documentElement.classList.add('spot-open');
  gsap.fromTo(panel, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'expo.inOut' });
  gsap.fromTo(panel.querySelectorAll('.c14-big div'), { yPercent: -60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power3.out', delay: 0.35 });
  gsap.fromTo(panel.querySelectorAll('.c14-w, .c14-sub, .c14-actions'), { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power3.out', delay: 0.5 });
  panel.querySelector('.c14-close').focus();
}

export function closeCh14() {
  gsap.to(panel, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.6, ease: 'expo.in', onComplete: () => {
    panel.hidden = true; panel.querySelector('.c14-all').hidden = true;
    document.documentElement.classList.remove('spot-open'); tab?.focus();
  } });
}

export function createCh14Tab(cfg) {
  cfgRef = cfg;
  tab = el('button', 'c14-tab', document.body); tab.type = 'button';
  tab.setAttribute('aria-label', 'CHANNEL 14: פתיחת העבודות של ערוץ 14');
  tab.innerHTML = cfg.logo ? `<img src="${cfg.logo}" alt="">` : '<span>CHANNEL</span><b>14</b>';
  tab.addEventListener('click', openCh14);
}
