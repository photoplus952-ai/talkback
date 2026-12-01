/**
 * The Channel 14 tab: a cobalt tab hanging from the top-right corner on every
 * screen. Hover pulls it down a little. A click drops a cobalt curtain from the
 * tab: the studio photo full width with "CHANNEL 14" huge (with echoes) and
 * its subtitle on it, then every Channel 14 work in a full justified wall.
 * A click opens a work large (spotlight.js); arrows step work by work.
 * Close with the ↑ button or Esc. openCh14() is also used by screen 05.
 */
import { el } from '../core/text.js';
import { openProject } from './spotlight.js';

let panel = null; let cfgRef = null; let tab = null;

function build(cfg) {
  panel = el('div', 'c14', document.body); panel.hidden = true;
  panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true'); panel.setAttribute('aria-label', 'CHANNEL 14');
  panel.setAttribute('data-lenis-prevent', '');
  const works = [cfg.hero, ...cfg.all];
  // each work is its own "project" so the large view steps work by work
  const list = works.map((it) => ({ name: 'CHANNEL 14', cat: it.cap, items: [it] }));
  panel.innerHTML = `
    <div class="c14-top"><span class="c14-live"><i></i>ON AIR</span><span class="c14-count" dir="rtl">${works.length} עבודות</span><button class="c14-close" type="button" aria-label="סגירה">↑</button></div>
    <div class="c14-hero">
      <span class="c14-echo" aria-hidden="true"><span>CHANNEL 14</span><span>CHANNEL 14</span><span>CHANNEL 14</span></span>
      <img class="c14-mark" src="${cfg.logo}" alt="עכשיו 14">
      <button class="c14-tv" type="button" aria-label="כרטיס ציטוט על מסך. פתיחה בגדול"><img src="${cfg.tv}" alt="מסך טלוויזיה עם גרפיקה של ערוץ 14"></button>
      <span class="c14-cap"><b>CHANNEL 14</b><span class="c14-sub" dir="rtl" lang="he">${cfg.subtitle}</span></span>
      <i class="c14-stripe" aria-hidden="true"></i></div>
    <div class="c14-grid"></div>`;
  panel.querySelector('.c14-tv').addEventListener('click', () => openProject(list, works.findIndex((w) => w.src.includes('trump'))));
  const grid = panel.querySelector('.c14-grid');
  cfg.all.forEach((it, i) => {
    const b = el('button', 'c14-it', grid); b.type = 'button'; b.style.setProperty('--ar', it.ar);
    b.innerHTML = `<img src="${it.src}" alt="" loading="lazy" decoding="async"><span class="lb" dir="rtl">${it.cap}</span>`;
    b.setAttribute('aria-label', `${it.cap}. פתיחה בגדול`);
    b.addEventListener('click', () => openProject(list, i + 1));
  });
  panel.querySelector('.c14-close').addEventListener('click', closeCh14);
  addEventListener('keydown', (e) => {
    if (panel.hidden || e.key !== 'Escape') return;
    if (document.querySelector('.pv') && !document.querySelector('.pv').hidden) return; // the large view closes first
    closeCh14();
  });
}

export function openCh14() {
  if (!panel) build(cfgRef);
  panel.hidden = false; document.documentElement.classList.add('spot-open');
  gsap.fromTo(panel, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'expo.inOut' });
  gsap.fromTo(panel.querySelectorAll('.c14-echo span'), { yPercent: -60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power3.out', delay: 0.35 });
  gsap.fromTo(panel.querySelector('.c14-tv'), { y: 80, scale: 0.92, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 1.2, ease: 'power3.out', delay: 0.45 });
  gsap.fromTo(panel.querySelector('.c14-stripe'), { scaleX: 0 }, { scaleX: 1, transformOrigin: '100% 50%', duration: 1, ease: 'expo.inOut', delay: 0.3 });
  gsap.fromTo(panel.querySelectorAll('.c14-it, .c14-cap, .c14-mark'), { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power3.out', delay: 0.5 });
  panel.querySelector('.c14-close').focus();
}

export function closeCh14() {
  gsap.to(panel, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.6, ease: 'expo.in', onComplete: () => {
    panel.hidden = true; 
    document.documentElement.classList.remove('spot-open'); tab?.focus();
  } });
}

export function createCh14Tab(cfg) {
  cfgRef = cfg;
  tab = el('button', 'c14-tab', document.body); tab.type = 'button';
  tab.setAttribute('aria-label', 'CHANNEL 14: פתיחת העבודות של ערוץ 14');
  tab.innerHTML = `<span class="c14-tab-t">CHANNEL 14</span><img src="${cfg.badgeLogo}" alt="">`;
  tab.addEventListener('click', openCh14);
}
