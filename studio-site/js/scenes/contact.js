/**
 * 07 LET'S TALK
 * Left: "LET'S / TALK" huge with two pale echoes of TALK (like screen 03), and
 * the cobalt handset resting on the title, ringing now and then.
 * Right, on the same top line: one Hebrew line, the ways to reach as big
 * rows (a click copies the value), and a short form: name, phone/email, send.
 * Phones: everything in one column.
 */
import { el, badge, headline, arrowSvg } from '../core/text.js';
import { srHeading, follower } from './common.js';
import { COLORS } from '../config.js';

export function createContact(stage, cfg) {
  const s = stage.add(cfg, document.getElementById('scene-contact'));
  srHeading(s.section, 'LET’S TALK');
  const art = s.art;
  const b = badge(art, cfg.badge, cfg.index);
  const tag = el('div', 'gw-tag', art); tag.textContent = cfg.tagline; tag.setAttribute('aria-hidden', 'true');

  const words = [
    headline(art, { text: 'LET’S', x: 0, y: 0, size: 200, ls: -9 }),
    headline(art, { text: 'TALK', x: 0, y: 0, size: 200, ls: -9 }),
    headline(art, { text: 'TALK', x: 0, y: 0, size: 200, ls: -9, color: COLORS.echo1 }),
    headline(art, { text: 'TALK', x: 0, y: 0, size: 200, ls: -9, color: COLORS.echo2 }),
  ];
  const phone = el('div', 'ct-phone', art);
  phone.innerHTML = '<div class="float"><img src="assets/scene/phone2.webp" alt="שפופרת טלפון כחולה"></div>';
  const handset = phone.querySelector('img'); const float = phone.firstChild;

  const right = el('div', 'ct-right', art);
  right.innerHTML = `<p class="ct-intro" dir="rtl" lang="he">${cfg.intro}</p>`;
  const links = cfg.details.map((d) => {
    const row = el('button', 'ct-link', right); row.type = 'button';
    row.innerHTML = `<span class="k">${d.key}</span><span class="v" dir="auto">${d.value}</span><span class="ok" dir="rtl">הועתק ✓</span><span class="ar" aria-hidden="true">→</span>`;
    row.setAttribute('aria-label', `${d.key}: ${d.value}. לחיצה מעתיקה`);
    row.addEventListener('click', async () => { try { await navigator.clipboard.writeText(d.value); row.classList.add('copied'); setTimeout(() => row.classList.remove('copied'), 1500); } catch (_) { /* refused */ } });
    return row;
  });

  const F = cfg.form;
  const form = el('form', 'ct-form', right); form.dir = 'rtl'; form.lang = 'he'; form.noValidate = true;
  const fields = F.fields.map((f) => {
    const wrap = el('label', 'field', form);
    el('span', 'lab', wrap).textContent = f.label;
    const input = el('input', '', wrap); input.id = `contact-${f.id}`; input.name = f.id; input.type = f.type; input.autocomplete = f.autocomplete; input.required = true;
    el('i', 'ul', wrap);
    input.addEventListener('input', () => wrap.classList.toggle('filled', !!input.value));
    return wrap;
  });
  const btn = el('button', 'cta', form); btn.type = 'submit';
  btn.innerHTML = `<span>${F.send}</span><span class="cta-arrow">${arrowSvg()}</span>`;
  const note = el('div', 'cform-note', right); note.setAttribute('role', 'status');

  const ring = () => gsap.fromTo(handset, { rotation: 0 }, { keyframes: { rotation: [-6, 6, -5, 5, -3, 3, 0] }, duration: 0.7, ease: 'none', transformOrigin: '50% 50%' });
  btn.addEventListener('pointerenter', ring);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const empty = fields.find((w) => !w.querySelector('input').value.trim());
    if (empty) { empty.classList.add('err'); empty.querySelector('input').focus(); setTimeout(() => empty.classList.remove('err'), 1200); return; }
    ring(); note.textContent = F.sent; form.classList.add('sent');
  });

  const part = {
    layout() {
      const L = cfg.layout[stage.mode] || cfg.layout.desktop;
      const [tx, ty, size] = L.title; const step = size * 0.84;
      words.forEach((w, i) => Object.assign(w.root.style, { left: `${tx}px`, top: `${ty + i * step}px`, fontSize: `${size}px` }));
      const [px, py, pw] = L.phone; Object.assign(phone.style, { left: `${px}px`, top: `${py}px`, width: `${pw}px`, height: `${pw * 1108 / 889}px` });
      const [rx, ry, rw] = L.right; Object.assign(right.style, { left: `${rx}px`, top: `${ry}px`, width: `${rw}px` });
      art.classList.toggle('ct-mobile', stage.mode === 'mobile');
    },
  };
  stage.part(cfg.id, part);
  part.layout();

  // the handset rings by itself every few seconds while the screen is shown
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced) setInterval(() => { if (s.section.style.visibility !== 'hidden' && +getComputedStyle(s.section).opacity > 0.8) ring(); }, 4200);

  function scroll(tl, T) {
    const [e0, e1] = T.tsc;
    const [b0] = T.contact.build;
    tl.fromTo(s.section, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.5 }, e0 + 2.4)
      .fromTo(s.cam, { yPercent: 6 }, { yPercent: 0, duration: e1 - e0, ease: 'power3.out' }, e0 + 2.4)
      .fromTo([b.root, b.num, tag], { opacity: 0 }, { opacity: 1, duration: 1, stagger: 0.1 }, b0)
      .fromTo(words[0].chars, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.4, stagger: 0.08, ease: 'back.out(2)' }, b0)
      .fromTo(words[1].root, { scale: 1.35, opacity: 0, transformOrigin: '10% 60%' }, { scale: 1, opacity: 1, duration: 1.6, ease: 'power3.out' }, b0 + 0.6)
      .fromTo([words[2].root, words[3].root], { y: -140, opacity: 0 }, { y: 0, opacity: 1, duration: 1.8, stagger: 0.25, ease: 'power3.out' }, b0 + 1.2)
      .fromTo(phone, { y: -360, rotate: -20, opacity: 0 }, { y: 0, rotate: 0, opacity: 1, duration: 2, ease: 'bounce.out' }, b0 + 1.4)
      .fromTo(right.querySelector('.ct-intro'), { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2 }, b0 + 1.6)
      .fromTo(links, { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 1.4, stagger: 0.2, ease: 'power3.out' }, b0 + 2)
      .fromTo(form, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1.4, ease: 'power3.out' }, b0 + 3);
  }

  const fPhone = follower(float, (nx, ny) => ({ x: nx * 20, y: ny * 12 }), 1);
  function pointer(nx, ny) { fPhone(nx, ny); }

  return { s, scroll, pointer, titles: words.slice(0, 2).flatMap((w) => w.chars) };
}
