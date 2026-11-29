/**
 * 05 SO LET'S TALK
 * Built like screen 01: a huge two-line title with a cobalt object resting on
 * it (a telephone handset instead of the sunglasses) and the smile under it.
 * The handset drops in and rings; the smile is drawn; the form's lines draw
 * themselves. Hovering the send button makes the phone ring again; sending
 * lifts the handset off and shows a thank-you line.
 */
import { headline, tagline, copy, badge, el, arrowSvg } from '../core/text.js';
import { srHeading, follower } from './common.js';

export function createContact(stage, cfg) {
  const s = stage.add(cfg, document.getElementById('scene-contact'));
  const art = s.art;
  srHeading(s.section, 'so let’s TALK');

  const LG = (n) => stage.group(cfg.id, n, el('div', 'layout', art));
  const gHead = LG('head'); const gInfo = LG('info'); const gForm = LG('form');

  // ---- head: badge, title, smile, phone ----
  const b = badge(gHead, cfg.badge, cfg.index);
  const titleBox = el('div', 'depth', gHead);
  const words = cfg.title.map((t) => headline(titleBox, t));
  const S = cfg.smile;
  const smile = el('div', 'smile', gHead, { left: `${S.x}px`, top: `${S.y}px`, width: `${S.w}px`, height: `${S.w * 174 / 245}px` });
  smile.innerHTML = '<img src="assets/scene/smile.png" alt="">';
  const Ph = cfg.phone;
  const phone = el('div', 'phone', gHead, { left: `${Ph.x}px`, top: `${Ph.y}px`, width: `${Ph.w}px`, height: `${Ph.w * 456 / 694}px` });
  phone.innerHTML = '<div class="float"><img src="assets/scene/phone.png" alt="שפופרת טלפון כחולה"></div>';
  const float = phone.firstChild; const handset = float.firstChild;

  // ---- info: tagline, copy, details ----
  const tag = tagline(gInfo, cfg.tagline);
  const c = copy(gInfo, cfg.copy);
  const D = cfg.detailsBox;
  const details = el('div', 'details', gInfo, { left: `${D.x}px`, top: `${D.y}px` });
  cfg.details.forEach((d) => {
    const item = el('button', 'detail', details); item.type = 'button';
    item.innerHTML = `<span class="k">${d.key}</span><span class="v" dir="auto">${d.value}</span>`;
    item.setAttribute('aria-label', `${d.key}: ${d.value}. לחיצה מעתיקה`);
    item.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(d.value); item.classList.add('copied'); setTimeout(() => item.classList.remove('copied'), 1400); } catch (_) { /* refused */ }
    });
  });

  // ---- form ----
  const F = cfg.form;
  const form = el('form', 'cform', gForm, { left: `${F.x}px`, top: `${F.y}px`, width: `${F.w}px` });
  form.dir = 'rtl'; form.lang = 'he'; form.noValidate = true;
  const h = el('div', 'cform-title', form); h.textContent = F.title;
  const fields = F.fields.map((f) => {
    const wrap = el('label', `field ${f.type === 'textarea' ? 'tall' : ''}`, form);
    const lab = el('span', 'lab', wrap); lab.textContent = f.label;
    const input = el(f.type === 'textarea' ? 'textarea' : 'input', '', wrap);
    input.id = `contact-${f.id}`; input.name = f.id; input.required = true;
    if (f.type !== 'textarea') { input.type = f.type; input.autocomplete = f.autocomplete; } else input.rows = 2;
    el('i', 'ul', wrap);
    const sync = () => wrap.classList.toggle('filled', !!input.value);
    input.addEventListener('input', sync);
    return wrap;
  });
  const btn = el('button', 'cta', form); btn.type = 'submit';
  btn.innerHTML = `<span>${F.send}</span><span class="cta-arrow">${arrowSvg()}</span>`;
  const note = el('div', 'cform-note', form); note.setAttribute('role', 'status');

  const ring = () => gsap.fromTo(handset, { rotation: 0 }, { keyframes: { rotation: [-4, 4, -3.5, 3.5, -2, 2, 0] }, duration: 0.7, ease: 'none', transformOrigin: '50% 60%' });
  btn.addEventListener('pointerenter', ring);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const empty = fields.find((w) => !w.querySelector('input,textarea').value.trim());
    if (empty) { empty.classList.add('err'); empty.querySelector('input,textarea').focus(); setTimeout(() => empty.classList.remove('err'), 1200); return; }
    // no form service is connected yet: show the thank-you state
    gsap.timeline()
      .to(handset, { y: -40, rotation: -8, duration: 0.45, ease: 'power2.out' })
      .to(handset, { y: 0, rotation: 0, duration: 0.9, ease: 'bounce.out' });
    note.textContent = F.sent; form.classList.add('sent');
  });

  function scroll(tl, T) {
    const [e0, e1] = T.t45;
    const [b0] = T.contact.build;
    tl.fromTo(s.section, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.5 }, e0 + 2.7)
      .fromTo(s.cam, { yPercent: 6 }, { yPercent: 0, duration: e1 - e0, ease: 'power3.out' }, e0 + 2.7)
      .fromTo([b.root, b.num], { opacity: 0 }, { opacity: 1, duration: 1 }, b0)
      .fromTo(words[0].chars, { yPercent: 60, rotate: (i) => (i % 2 ? 9 : -10), opacity: 0 }, { yPercent: 0, rotate: 0, opacity: 1, duration: 1.6, stagger: 0.1, ease: 'back.out(2)' }, b0)
      .fromTo(words[1].root, { scale: 1.5, opacity: 0, transformOrigin: '20% 60%' }, { scale: 0.97, opacity: 1, duration: 1.4, ease: 'power3.in' }, b0 + 0.8)
      .to(words[1].root, { scale: 1, duration: 1.3, ease: 'back.out(3)' }, b0 + 2.2)
      // the handset drops onto the title, then rings
      .fromTo(phone, { y: -420, rotate: -16, opacity: 0 }, { y: 0, rotate: 0, opacity: 1, duration: 2.2, ease: 'bounce.out' }, b0 + 1)
      .fromTo(handset, { rotation: 0 }, { keyframes: { rotation: [-4, 4, -3.5, 3.5, -2, 2, 0] }, duration: 1.4, ease: 'none', transformOrigin: '50% 60%' }, b0 + 3.3)
      .fromTo(smile, { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'power2.inOut' }, b0 + 3)
      .fromTo(tag.root, { opacity: 0 }, { opacity: 1, duration: 1.6, ease: 'power2.out' }, b0 + 2.6)
      .fromTo(tag.line, { scaleX: 0 }, { scaleX: 1, transformOrigin: '0 50%', duration: 1.8, ease: 'power2.out' }, b0 + 2.8)
      .fromTo(c.lines.map((l) => l.firstChild), { yPercent: 110 }, { yPercent: 0, duration: 1.6, stagger: 0.35, ease: 'power3.out' }, b0 + 3)
      .fromTo(details.children, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1.4, stagger: 0.25, ease: 'power3.out' }, b0 + 3.6)
      .fromTo(h, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1.4, ease: 'power3.out' }, b0 + 2.4)
      .fromTo(fields.map((f) => f.querySelector('.ul')), { scaleX: 0 }, { scaleX: 1, transformOrigin: '100% 50%', duration: 1.6, stagger: 0.35, ease: 'power2.inOut' }, b0 + 2.8)
      .fromTo(fields.map((f) => f.querySelector('.lab')), { opacity: 0 }, { opacity: 1, duration: 1, stagger: 0.35 }, b0 + 3.2)
      .fromTo(btn, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 1.4, ease: 'back.out(2)' }, b0 + 4.4);
  }

  const fTitle = follower(titleBox, (nx, ny) => ({ x: nx * 14, y: ny * 8 }));
  const fPhone = follower(float, (nx, ny) => ({ x: nx * 24, y: ny * 14 }), 1);
  function pointer(nx, ny) { fTitle(nx, ny); fPhone(nx, ny); }

  return { s, scroll, pointer, titles: words.flatMap((w) => w.chars) };
}
