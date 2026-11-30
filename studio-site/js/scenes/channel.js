/**
 * 05 CHANNEL 14
 * Stays on cobalt, in the language of the selected works: "CHANNEL 14" huge
 * behind in white with two paler echo lines, the works large in front, the
 * number, name and field below, a pulsing LIVE tag, and the channel's logo
 * top right once the file is provided (cfg.logo). Click = project view.
 */
import { el, badge } from '../core/text.js';
import { srHeading } from './common.js';
import { openProject, playOnHover } from './spotlight.js';
import { lay } from './works.js';
import { openCh14 } from './ch14tab.js';

export function createChannel(stage, cfg) {
  const s = stage.add(cfg, document.getElementById('scene-channel'));
  srHeading(s.section, 'CHANNEL 14');
  const art = s.art;
  const b = badge(art, cfg.badge, cfg.index);
  b.root.classList.add('badge-light'); b.num.style.color = '#DCE3FF';
  const tag = el('div', 'gw-tag ch-tag', art); tag.innerHTML = `<i></i>${cfg.tagline}`; tag.setAttribute('aria-hidden', 'true');
  const logo = cfg.logo ? el('img', 'ch-logo', art) : null;
  if (logo) { logo.src = cfg.logo; logo.alt = 'ערוץ 14'; }

  const name = el('div', 'gw-name ch-name', art); name.setAttribute('aria-hidden', 'true');
  name.innerHTML = `<div>${cfg.word}</div><div>${cfg.word}</div><div>${cfg.word}</div>`;
  const project = { name: cfg.name, cat: cfg.cat, items: cfg.items };
  const pieces = cfg.items.map((it) => {
    const p = el('button', 'gw-piece', art); p.type = 'button';
    p.setAttribute('aria-label', `${cfg.name}, ${it.cap}. פתיחה בגדול`);
    p.innerHTML = `<img src="${it.src}" alt="" loading="lazy" decoding="async">`;
    p.addEventListener('click', () => openProject([project], 0));
    playOnHover(p);
    return p;
  });
  const meta = el('div', 'gw-meta ch-meta', art);
  meta.innerHTML = `<span class="n">${cfg.index}</span><b>${cfg.name}</b><span class="c" dir="rtl" lang="he">${cfg.cat}</span>`;

  const see = el('button', 'c14-see ch-see', art); see.type = 'button';
  see.innerHTML = 'SEE ALL <span aria-hidden="true">→</span>';
  see.addEventListener('click', openCh14);

  const part = {
    layout() {
      const L = cfg.stage[stage.mode] || cfg.stage.desktop;
      Object.assign(name.style, { top: `${L.name.top}px`, fontSize: `${L.name.size}px` });
      lay(cfg.items, L.box, L.vertical).forEach((r, k) => Object.assign(pieces[k].style, { left: `${r.x}px`, top: `${r.y}px`, width: `${r.w}px`, height: `${r.h}px`, rotate: `${r.rot}deg`, zIndex: String(3 + k) }));
      art.classList.toggle('gw-mobile', stage.mode === 'mobile');
    },
  };
  stage.part(cfg.id, part);
  part.layout();

  function scroll(tl, T) {
    const [e0, e1] = T.t4c;
    const [b0] = T.channel.build;
    tl.fromTo(s.section, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }, e0 + 2.6)
      .fromTo(s.section, { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)', duration: e1 - e0 - 2, ease: 'power2.inOut' }, e0 + 2.6)
      .set(s.section, { clipPath: 'none' }, e1 + 0.7)
      .fromTo([b.root, b.num, tag, logo].filter(Boolean), { opacity: 0 }, { opacity: 1, duration: 1, stagger: 0.12 }, b0)
      .fromTo(name.children, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 2, stagger: 0.18, ease: 'power3.out' }, b0 + 0.2)
      .fromTo(pieces, { y: 120, opacity: 0, scale: 0.94 }, { y: 0, opacity: 1, scale: 1, duration: 2.2, stagger: 0.25, ease: 'power3.out' }, b0 + 0.8)
      .fromTo(meta, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1.4, ease: 'power3.out' }, b0 + 1.6)
      .fromTo(see, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: 'back.out(2)' }, b0 + 2);

    const [f0] = T.tcs;
    tl.to([...pieces, meta, see], { y: -60, opacity: 0, duration: 2, stagger: 0.08, ease: 'power2.in' }, f0)
      .to(name.children, { yPercent: -40, opacity: 0, duration: 2, stagger: 0.08, ease: 'power2.in' }, f0)
      .to(s.section, { autoAlpha: 0, duration: 1.6 }, f0 + 2);
  }

  return { s, scroll, titles: [] };
}
