/**
 * 07 SO LET'S TALK
 * Centred and calm. The title sits in the middle of the page with the cobalt
 * telephone handset resting on TALK and the smile under it (like the glasses
 * on screen 01). Under it, one centred form: name and phone/email side by
 * side, the message under them, the send button in the middle, and the
 * contact details as one small line at the bottom.
 * The handset drops onto the title and rings; it rings again when the pointer
 * reaches the send button; sending lifts it and shows a thank-you line.
 */
import { headline, badge, el, arrowSvg } from '../core/text.js';
import { srHeading, follower } from './common.js';

export function createContact(stage, cfg) {
  const s = stage.add(cfg, document.getElementById('scene-contact'));
  srHeading(s.section, 'so let’s TALK');
  const LG = (n) => stage.group(cfg.id, n, el('div', 'layout', s.art));
  const gHead = LG('head'); const gForm = LG('form');
  const CX = cfg.cx;

  // ---- head: badge, title, handset, smile (all centred on CX) ----
  const b = badge(gHead, { x: 0, y: cfg.badge.y, size: cfg.badge.size, num: { x: 0, y: cfg.badge.y + 8, size: cfg.badge.num.size } }, cfg.index);
  const titleBox = el('div', 'depth', gHead);
  const words = cfg.title.map((t) => headline(titleBox, { ...t, x: 0 }));
  const S = cfg.smile;
  const smile = el('div', 'smile', gHead, { top: `${S.y}px`, width: `${S.w}px`, height: `${S.w * 174 / 245}px` });
  smile.innerHTML = '<img src="assets/scene/smile.png" alt="">';
  const Ph = cfg.phone;
  const phone = el('div', 'phone', gHead, { top: `${Ph.y}px`, width: `${Ph.w}px`, height: `${Ph.w * 1108 / 889}px` });
  phone.innerHTML = `<i class="ring-wave"></i><i class="ring-wave"></i><div class="float"><img src="${Ph.src}" alt="שפופרת טלפון כחולה"></div>`;
  const float = phone.querySelector('.float'); const handset = float.firstChild;

  // ---- the form ----
  const F = cfg.form;
  const form = el('form', 'cform', gForm, { left: `${CX - F.w / 2}px`, top: `${F.y}px`, width: `${F.w}px` });
  form.dir = 'rtl'; form.lang = 'he'; form.noValidate = true;
  const h = el('div', 'cform-title', form); h.textContent = F.title;
  const grid = el('div', 'cform-grid', form);
  const fields = F.fields.map((f) => {
    const wrap = el('label', `field ${f.type === 'textarea' ? 'tall' : ''} ${f.half ? 'half' : ''}`, grid);
    const lab = el('span', 'lab', wrap); lab.textContent = f.label;
    const input = el(f.type === 'textarea' ? 'textarea' : 'input', '', wrap);
    input.id = `contact-${f.id}`; input.name = f.id; input.required = true;
    if (f.type !== 'textarea') { input.type = f.type; input.autocomplete = f.autocomplete; } else input.rows = 2;
    el('i', 'ul', wrap);
    input.addEventListener('input', () => wrap.classList.toggle('filled', !!input.value));
    return wrap;
  });
  const btn = el('button', 'cta', form); btn.type = 'submit';
  btn.innerHTML = `<span>${F.send}</span><span class="cta-arrow">${arrowSvg()}</span>`;
  const note = el('div', 'cform-note', form); note.setAttribute('role', 'status');
  const details = el('div', 'details', form);
  details.dir = 'ltr';
  cfg.details.forEach((d) => {
    const item = el('button', 'detail', details); item.type = 'button';
    item.innerHTML = `<span class="k">${d.key}</span><span class="v" dir="auto">${d.value}</span>`;
    item.setAttribute('aria-label', `${d.key}: ${d.value}. לחיצה מעתיקה`);
    item.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(d.value); item.classList.add('copied'); setTimeout(() => item.classList.remove('copied'), 1400); } catch (_) { /* refused */ }
    });
  });

  // centre everything on CX once the fonts have their real widths
  const part = {
    layout() {
      const fw = (stage.mode === 'mobile' && F.mobileW) || F.w;
      Object.assign(form.style, { left: `${CX - fw / 2}px`, width: `${fw}px` });
      words.forEach((w) => { w.root.style.left = `${CX - w.root.offsetWidth / 2}px`; });
      const talk = words[1].root;
      const tr = CX + talk.offsetWidth / 2;
      const bw = b.root.offsetWidth + 14 + b.num.offsetWidth;
      b.root.style.left = `${CX - bw / 2}px`; b.num.style.left = `${CX - bw / 2 + b.root.offsetWidth + 14}px`;
      phone.style.left = `${tr + Ph.dx}px`;
      smile.style.left = `${tr - S.dx - S.w / 2}px`;
    },
  };
  stage.part(cfg.id, part);
  part.layout(); document.fonts?.ready.then(() => part.layout());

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
    const [e0, e1] = T.tsc;
    const [b0] = T.contact.build;
    tl.fromTo(s.section, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.5 }, e0 + 2.4)
      .fromTo(s.cam, { yPercent: 6 }, { yPercent: 0, duration: e1 - e0, ease: 'power3.out' }, e0 + 2.4)
      .fromTo([b.root, b.num], { opacity: 0 }, { opacity: 1, duration: 1 }, b0)
      .fromTo(words[0].chars, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.5, stagger: 0.09, ease: 'back.out(2)' }, b0)
      .fromTo(words[1].root, { scale: 1.4, opacity: 0, transformOrigin: '50% 60%' }, { scale: 0.98, opacity: 1, duration: 1.3, ease: 'power3.in' }, b0 + 0.7)
      .to(words[1].root, { scale: 1, duration: 1.2, ease: 'back.out(3)' }, b0 + 2)
      // the handset drops onto TALK, lands, then rings
      .fromTo(phone, { y: -380, rotate: -14, opacity: 0 }, { y: 0, rotate: 0, opacity: 1, duration: 1.8, ease: 'power2.in' }, b0 + 1.6)
      .to(phone, { keyframes: { y: [0, -26, 0, -8, 0] }, duration: 1.2, ease: 'power1.out' }, b0 + 3.4)
      .fromTo(handset, { rotation: 0 }, { keyframes: { rotation: [-4, 4, -3.5, 3.5, -2, 2, 0] }, duration: 1.4, ease: 'none', transformOrigin: '50% 60%' }, b0 + 4.4)
      .fromTo(smile, { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'power2.inOut' }, b0 + 3)
      .fromTo(h, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 1.4, ease: 'power3.out' }, b0 + 2.6)
      .fromTo(fields.map((f) => f.querySelector('.ul')), { scaleX: 0 }, { scaleX: 1, transformOrigin: '50% 50%', duration: 1.6, stagger: 0.3, ease: 'power2.inOut' }, b0 + 3)
      .fromTo(fields.map((f) => f.querySelector('.lab')), { opacity: 0 }, { opacity: 1, duration: 1, stagger: 0.3 }, b0 + 3.4)
      .fromTo(btn, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 1.4, ease: 'back.out(2)' }, b0 + 4.2)
      .fromTo(details.children, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, stagger: 0.2, ease: 'power3.out' }, b0 + 4.6);
  }

  const fTitle = follower(titleBox, (nx, ny) => ({ x: nx * 12, y: ny * 6 }));
  const fPhone = follower(float, (nx, ny) => ({ x: nx * 22, y: ny * 12 }), 1);
  function pointer(nx, ny) { fTitle(nx, ny); fPhone(nx, ny); }

  return { s, scroll, pointer, titles: words.flatMap((w) => w.chars) };
}
