/**
 * 07 LET'S TALK
 * Top: "LET'S TALK" huge and pale; under the pointer a cobalt copy of it shows
 * through a round "spotlight". The glossy handset hangs by the title and rings
 * now and then. Middle: three big buttons (WhatsApp, email, Instagram) that
 * lean toward the pointer like magnets; a click copies the detail.
 * Bottom: a full-width cobalt band with the form in one row (name, phone or
 * email, subject, send). Phones: the title on two lines, buttons stacked,
 * the form fields one under the other in the blue band.
 */
import { el, badge, arrowSvg } from '../core/text.js';
import { srHeading } from './common.js';

export function createContact(stage, cfg) {
  const s = stage.add(cfg, document.getElementById('scene-contact'));
  srHeading(s.section, 'LET’S TALK');
  const art = s.art;
  const b = badge(art, cfg.badge, cfg.index);
  const tag = el('div', 'gw-tag', art); tag.textContent = cfg.tagline; tag.setAttribute('aria-hidden', 'true');

  // the blue band sits behind everything at the bottom
  const band = el('div', 'kt-band', art);

  const title = el('div', 'kt-title', art); title.setAttribute('aria-hidden', 'true');
  title.innerHTML = '<span>LET’S</span> <span>TALK</span>';
  const spot = el('div', 'kt-title kt-spot', art); spot.setAttribute('aria-hidden', 'true');
  spot.innerHTML = title.innerHTML;

  const phone = el('div', 'kt-phone', art);
  phone.innerHTML = '<img src="assets/scene/phone2.webp" alt="שפופרת טלפון כחולה">';
  const handset = phone.firstChild;

  const row = el('div', 'kt-tiles', art);
  const tiles = cfg.details.map((d) => {
    const t = el('button', 'kt-tile', row); t.type = 'button';
    t.innerHTML = `<span class="k">${d.key}</span><span class="v" dir="ltr">${d.value}</span><span class="h" dir="rtl">${d.he}<i aria-hidden="true">→</i></span>`;
    t.setAttribute('aria-label', `${d.key}: ${d.value}. לחיצה מעתיקה`);
    t.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(d.value); } catch (_) { /* refused */ }
      const h = t.querySelector('.h'); const o = h.innerHTML; h.textContent = 'הועתק ✓';
      setTimeout(() => { h.innerHTML = o; }, 1500);
    });
    return t;
  });

  const F = cfg.form;
  const form = el('form', 'kt-form', art); form.dir = 'rtl'; form.lang = 'he'; form.noValidate = true;
  el('div', 'kt-intro', form).textContent = cfg.intro;
  const fields = F.fields.map((f) => {
    const wrap = el('label', 'kt-field', form);
    el('span', 'lab', wrap).textContent = f.label;
    const input = el('input', '', wrap); input.id = `contact-${f.id}`; input.name = f.id; input.type = f.type; input.autocomplete = f.autocomplete;
    input.required = f.id !== 'msg';
    input.addEventListener('input', () => wrap.classList.toggle('filled', !!input.value));
    return wrap;
  });
  const btn = el('button', 'kt-send', form); btn.type = 'submit';
  btn.innerHTML = `<span>${F.send}</span><span class="cta-arrow">${arrowSvg()}</span>`;
  const note = el('div', 'kt-note', form); note.setAttribute('role', 'status');

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ring = () => { if (!reduced) gsap.fromTo(handset, { rotation: 0 }, { keyframes: { rotation: [-7, 7, -6, 6, -3, 3, 0] }, duration: 0.7, ease: 'none', transformOrigin: '50% 50%' }); };
  btn.addEventListener('pointerenter', ring);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const empty = fields.find((w) => w.querySelector('input').required && !w.querySelector('input').value.trim());
    if (empty) { empty.classList.add('err'); empty.querySelector('input').focus(); setTimeout(() => empty.classList.remove('err'), 1200); return; }
    ring(); note.textContent = F.sent; form.classList.add('sent');
  });

  let L = cfg.layout.desktop;
  const part = {
    layout() {
      L = cfg.layout[stage.mode] || cfg.layout.desktop;
      const mobile = stage.mode === 'mobile';
      const [tx, ty, tw, ts] = L.title;
      [title, spot].forEach((t) => Object.assign(t.style, { left: `${tx}px`, top: `${ty}px`, width: `${tw}px`, fontSize: `${ts}px` }));
      const [px, py, pw] = L.phone; Object.assign(phone.style, { left: `${px}px`, top: `${py}px`, width: `${pw}px`, height: `${pw * 1108 / 889}px` });
      const [rx, ry, rw, rh] = L.tiles; Object.assign(row.style, { left: `${rx}px`, top: `${ry}px`, width: `${rw}px` });
      tiles.forEach((t) => { t.style.height = `${rh}px`; });
      band.style.top = `${L.band}px`;
      const [fx, fy, fw] = L.form; Object.assign(form.style, { left: `${fx}px`, top: `${fy}px`, width: `${fw}px` });
      art.classList.toggle('kt-mobile', mobile);
    },
  };
  stage.part(cfg.id, part);
  part.layout();

  // pointer: the spotlight on the title and the magnetic buttons (computer only)
  const toFrame = (e) => { const r = art.getBoundingClientRect(); const k = r.width / 1920; return [(e.clientX - r.left) / k, (e.clientY - r.top) / k, k]; };
  if (!reduced) {
    s.section.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || stage.mode === 'mobile') return;
      const [x, y] = toFrame(e);
      spot.style.clipPath = `circle(260px at ${x - L.title[0]}px ${y - L.title[1]}px)`;
      tiles.forEach((t) => {
        const cx = t.offsetLeft + row.offsetLeft + t.offsetWidth / 2; const cy = row.offsetTop + t.offsetTop + t.offsetHeight / 2;
        const dx = x - cx; const dy = y - cy; const pull = Math.max(0, 1 - Math.hypot(dx, dy) / 460);
        gsap.to(t, { x: dx * 0.1 * pull, y: dy * 0.1 * pull, rotate: dx * 0.008 * pull, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
      });
      gsap.to(phone, { x: (x - 960) * 0.02, rotate: (x - 960) * 0.005, duration: 0.8, overwrite: 'auto' });
    });
    s.section.addEventListener('pointerleave', () => {
      spot.style.clipPath = 'circle(0px at 50% 50%)';
      gsap.to(tiles, { x: 0, y: 0, rotate: 0, duration: 0.9, ease: 'elastic.out(1, .5)' });
    });
    setInterval(() => { if (s.section.style.visibility !== 'hidden' && +getComputedStyle(s.section).opacity > 0.8) ring(); }, 4200);
  }

  function scroll(tl, T) {
    const [e0, e1] = T.tsc;
    const [b0] = T.contact.build;
    tl.fromTo(s.section, { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.5 }, e0 + 2.4)
      .fromTo(s.cam, { yPercent: 6 }, { yPercent: 0, duration: e1 - e0, ease: 'power3.out' }, e0 + 2.4)
      .fromTo([b.root, b.num, tag], { opacity: 0 }, { opacity: 1, duration: 1, stagger: 0.1 }, b0)
      .fromTo(title.children, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.8, stagger: 0.2, ease: 'power3.out' }, b0)
      .fromTo(phone, { y: -340, rotate: -20, opacity: 0 }, { y: 0, rotate: 0, opacity: 1, duration: 2, ease: 'bounce.out' }, b0 + 0.8)
      .fromTo(row, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.6, ease: 'power3.out' }, b0 + 1.4)
      .fromTo(band, { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 1.8, ease: 'power3.inOut' }, b0 + 1.8)
      .fromTo(form, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.4, ease: 'power3.out' }, b0 + 2.8);
  }

  return { s, scroll, titles: [] };
}
