/**
 * 05 ON AIR: Channel 14
 * A screen of its own on cobalt, like a broadcast: an ON AIR light that
 * pulses, a huge white title, and the Channel 14 works switching on like a
 * TV screen (a bright line that opens into the picture). Click = large view.
 * So it is clear at once that this is Channel 14, the title is CHANNEL over a
 * huge 14, and a megaphone next to it sends out sound waves.
 */
import { headline, copy, tagline, badge, el } from '../core/text.js';
import { srHeading, follower } from './common.js';
import { openProject, playOnHover } from './spotlight.js';

export function createChannel(stage, cfg) {
  const s = stage.add(cfg, document.getElementById('scene-channel'));
  srHeading(s.section, 'ON AIR: Channel 14');
  const LG = (n) => stage.group(cfg.id, n, el('div', 'layout', s.art));
  const gHead = LG('head'); const gWorks = LG('works');

  const b = badge(gHead, cfg.badge, cfg.index);
  b.root.classList.add('badge-light'); b.num.style.color = '#DCE3FF';
  const live = el('div', 'onair', gHead, { left: `${cfg.live.x}px`, top: `${cfg.live.y}px` });
  live.innerHTML = `<i></i>${cfg.live.text}`;
  live.setAttribute('aria-hidden', 'true');
  const words = cfg.title.map((t) => headline(gHead, t));
  const tag = tagline(gHead, cfg.tagline);
  const c = copy(gHead, cfg.copy);

  const M = cfg.megaphone;
  const mega = el('div', 'ch-mega', gHead, { left: `${M.x}px`, top: `${M.y}px`, width: `${M.w}px`, height: `${M.w * 1002 / 1115}px` });
  mega.innerHTML = '<i class="ch-wave"></i><i class="ch-wave"></i><i class="ch-wave"></i><div class="ch-mega-in"><img src="assets/scene/megaphone.webp" alt="מגפון כחול"></div>';
  const megaIn = mega.querySelector('.ch-mega-in');

  const cards = cfg.items.map((it, i) => {
    const t = el('button', 'tv', gWorks, { left: `${it.x}px`, top: `${it.y}px`, width: `${it.w}px`, height: `${it.w / it.ar}px`, rotate: `${it.rot}deg` });
    t.type = 'button';
    t.setAttribute('aria-label', `${it.name}, ${it.cat}. פתיחה בגדול`);
    t.innerHTML = `<span class="tv-in"><img src="${it.src}" alt="" loading="lazy" decoding="async"></span><span class="tv-flash"></span><span class="lbl" dir="rtl"><b>${it.name}</b> · ${it.cat}</span>`;
    t.addEventListener('click', () => openProject([{ name: 'ערוץ 14', cat: 'קורס עברית ומוצרי קידום', items: cfg.items.map((x) => ({ ...x, cap: x.cat })) }], 0));
    playOnHover(t);
    return t;
  });

  function scroll(tl, T) {
    const [e0, e1] = T.t4c;
    const [b0] = T.channel.build;
    tl.fromTo(s.section, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }, e0 + 2.6)
      // the cobalt comes in as a growing circle
      .fromTo(s.section, { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)', duration: e1 - e0 - 2, ease: 'power2.inOut' }, e0 + 2.6)
      .set(s.section, { clipPath: 'none' }, e1 + 0.7)
      .fromTo([b.root, b.num, live], { opacity: 0 }, { opacity: 1, duration: 1, stagger: 0.2 }, b0)
      .fromTo(words[0].chars, { opacity: 0 }, { opacity: 1, duration: 0.25, stagger: 0.12, ease: 'steps(2)' }, b0 + 0.4)
      .fromTo(words[0].chars, { yPercent: 40 }, { yPercent: 0, duration: 1.6, stagger: 0.15, ease: 'power3.out' }, b0 + 0.4)
      .fromTo(words[1].chars, { opacity: 0 }, { opacity: 1, duration: 0.25, stagger: 0.12, ease: 'steps(2)' }, b0 + 1)
      .fromTo(words[1].chars, { yPercent: 40 }, { yPercent: 0, duration: 1.6, stagger: 0.15, ease: 'power3.out' }, b0 + 1)
      .fromTo(tag.root, { opacity: 0 }, { opacity: 1, duration: 1.4 }, b0 + 2.4)
      .fromTo(tag.line, { scaleX: 0 }, { scaleX: 1, transformOrigin: '0 50%', duration: 1.8, ease: 'power2.out' }, b0 + 2.6)
      .fromTo(c.lines.map((l) => l.firstChild), { yPercent: 110 }, { yPercent: 0, duration: 1.6, stagger: 0.35, ease: 'power3.out' }, b0 + 3);
    // each work switches on like a TV: a thin bright line opens into the picture
    cards.forEach((t, i) => {
      const at = b0 + 1.6 + i * 1.4;
      tl.fromTo(t, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6 }, at)
        .fromTo(t.querySelector('.tv-in'), { clipPath: 'inset(49.5% 0% 49.5% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.8, ease: 'expo.inOut' }, at + 0.3)
        .fromTo(t.querySelector('.tv-flash'), { opacity: 1 }, { opacity: 0, duration: 1.6, ease: 'power2.out' }, at + 1.2);
    });

    // the 14 draws in, the megaphone swings in and starts calling
    tl.fromTo(mega, { x: -200, rotate: -25, opacity: 0 }, { x: 0, rotate: 0, opacity: 1, duration: 2, ease: 'back.out(1.6)' }, b0 + 1.4);

    const [f0] = T.tcs;
    tl.to(cards, { y: -60, opacity: 0, duration: 2, stagger: 0.2, ease: 'power2.in' }, f0)
      .to([...words.map((w) => w.root), tag.root, tag.line, c.root, b.root, b.num, live, mega], { opacity: 0, y: -30, duration: 2, ease: 'power2.in' }, f0)
      .to(s.section, { autoAlpha: 0, duration: 1.6 }, f0 + 2);
  }

  // the works drift with the pointer (on the inner picture: the card itself is scroll-animated)
  const fs = cards.map((t, i) => follower(t.querySelector('.tv-in'), (nx, ny) => ({ x: nx * (16 + i * 14), y: ny * (9 + i * 7) }), 1.1 + i * 0.2));
  function pointer(nx, ny) { fs.forEach((f) => f(nx, ny)); }

  return { s, scroll, pointer, titles: words.flatMap((w) => w.chars) };
}
