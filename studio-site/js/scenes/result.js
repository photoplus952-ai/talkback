/**
 * 03 AND THE RESULT
 * Type: RESULT is stamped onto the page, its two echo lines slide out from
 * underneath like printed copies.
 * Objects: the devices rise in whole (the laptop open, its site already on
 * screen, which lights up softly); the phone slides in, the glass star turns.
 */
import { headline, copy, badge, el } from '../core/text.js';
import { photo, srHeading, depth, mapped, follower, hoverLift } from './common.js';
import { LAYERS } from '../layers.generated.js';

export function createResult(stage, cfg) {
  const s = stage.add(cfg, document.getElementById('scene-result'));
  const art = s.art;
  srHeading(s.section, 'And the RESULT');

  const LG = (n) => stage.group(cfg.id, n, el('div', 'layout', art));
  const type = depth(LG('type'), 'type');
  const bdg = badge(type, cfg.badge, cfg.index);
  const parts = cfg.title.map((t) => ({ t, w: headline(type, t) }));
  const small = parts.find((p) => p.t.role === 'small').w;
  const main = parts.find((p) => p.t.role === 'main').w;
  const echoes = parts.filter((p) => p.t.role === 'echo');
  const c = copy(LG('copy'), cfg.copy);

  const dev = mapped(LG('devices'), 'devices', cfg.devices);
  // the photo mock-up exactly as shot (its own tilt), never stretched or skewed
  photo(dev, 's3-base', 'dev-base');
  const lid = depth(dev, 'lid');
  photo(lid, 's3-lid', 'dev-lid');
  const full = photo(lid, 's3-lid-screen');
  const phone = photo(dev, 's3-phone', 'dev-phone');
  const star = photo(dev, 's3-star', 'dev-star');

  function scroll(tl, T) {
    const [c0, c1] = T.t23;
    const [b0] = T.result.build;
    tl.fromTo(s.section, { autoAlpha: 0 }, { autoAlpha: 1, duration: 2, ease: 'power1.out' }, c0 + 5)
      .fromTo(s.cam, { scale: 0.8, yPercent: 5 }, { scale: 1, yPercent: 0, duration: c1 - c0 - 3, ease: 'power3.out' }, c0 + 4.5)
      // the stamp
      .fromTo(main.root, { scale: 1.6, opacity: 0, transformOrigin: '20% 60%' }, { scale: 0.97, opacity: 1, duration: 1.8, ease: 'power3.in' }, b0)
      .to(main.root, { scale: 1, duration: 1.6, ease: 'back.out(3)' }, b0 + 1.8)
      .fromTo([bdg.root, bdg.num], { opacity: 0 }, { opacity: 1, duration: 1 }, b0 + 0.6)
      .fromTo(small.chars, { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.6, stagger: 0.12, ease: 'back.out(2)' }, b0 + 1.2);
    echoes.forEach((e, i) => {
      tl.fromTo(e.w.root, { y: -(e.t.y - 388), opacity: 0 }, { y: 0, opacity: 1, duration: 2.6 + i * 0.6, ease: 'power3.out' }, b0 + 2 + i * 0.4);
    });
    tl.fromTo(c.lines.map((l) => l.firstChild), { yPercent: 110 }, { yPercent: 0, duration: 2, stagger: 0.4, ease: 'power3.out' }, b0 + 5)
      // the devices rise in whole; the screen switches on (light only, no change of shape)
      .fromTo(dev, { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 3.5, ease: 'power3.out' }, c0 + 5)
      .fromTo(full, { filter: 'brightness(0.2)' }, { filter: 'brightness(1)', duration: 2.2, ease: 'power2.out' }, b0 + 0.8)
      // the phone and the star are part of the same photo as the laptop's base, so they
      // never leave their place (that would show a gap); they answer in place instead
      .fromTo(phone, { scale: 1 }, { keyframes: { scale: [1, 1.045, 1] }, duration: 1.6, ease: 'power2.inOut' }, b0 + 2.9)
      .fromTo(star, { rotate: 0, scale: 1 }, { keyframes: { rotate: [0, -12, 6, 0], scale: [1, 1.08, 1] }, duration: 2.2, ease: 'power2.inOut' }, b0 + 3.2);

    const [d0] = T.t34;
    tl.to(s.cam, { scale: 0.86, duration: 4.5, ease: 'power2.in' }, d0)
      .to(s.section, { autoAlpha: 0, duration: 2 }, d0 + 2.5);
  }

  const fType = follower(type, (nx, ny) => ({ x: nx * -14, y: ny * -8 }), 1.1);
  const echoF = echoes.map((e, i) => follower(e.w.root, (nx) => ({ x: nx * -(14 + i * 14) }), 1.2 + i * 0.1));
  const fDev = follower(dev, (nx) => ({ x: nx * 22 }), 1.1);
  function pointer(nx, ny) { fType(nx, ny); echoF.forEach((f) => f(nx, ny)); fDev(nx, ny); }
  hoverLift(phone, { scale: 1.05 });
  hoverLift(star, { scale: 1.12, rotate: 12 });

  return { s, scroll, pointer, titles: [...small.chars, ...main.chars] };
}
