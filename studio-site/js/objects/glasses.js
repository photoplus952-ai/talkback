/**
 * The thread of the story: the blue sunglasses from screen 01.
 * They drop in when the site opens and rest on the title. With the scroll they
 * lift off, glide in one smooth curve over the desk of screen 02 and land next
 * to the laptop, where the scene's own copy takes over (see process.js).
 *
 * The photo is never skewed in 3D (that distorts it): the flight uses only
 * position, size and a gentle in-plane turn, plus a shadow that grows softer
 * and further away while they are in the air.
 *
 * Keyframes: t = timeline units, at = [scene, x, y] in frame px,
 * ['desk', x, y] in desk-layer px or ['vp', fx, fy] viewport fractions,
 * w = width in frame px, rz = degrees, rest = the glasses stand still there.
 */
import { WELCOME, PROCESS } from '../config.js';
import { LAND_T, SETTLED } from '../scenes/process.js';

const REST = WELCOME.glasses;
const D = PROCESS.desk;
const ON_DESK = PROCESS.glassesOnDesk;

// the flight, up to a point just above the spot on the desk
export const PATH = [
  { t: 0, at: ['welcome', REST.x, REST.y], w: REST.w, rz: 0, rest: true },
  { t: 3.5, at: ['welcome', REST.x, REST.y - 10], w: REST.w, rz: 0 },
  { t: 8, at: ['vp', 0.7, 0.3], w: 600, rz: -9 },
  { t: 11.5, at: ['vp', 0.64, 0.42], w: 420, rz: 6 },
  { t: 14.2, at: ['desk', ON_DESK.x - 30, ON_DESK.y - 150], w: ON_DESK.w * D.scale * 1.1, rz: -5 },
];
// then they drop onto the desk (gravity), touch at LAND_T and settle with a small bounce
const SPOT = { at: ['desk', ON_DESK.x, ON_DESK.y], w: ON_DESK.w * D.scale, rz: 0 };

export class Glasses {
  constructor(stage, layer) {
    this.stage = stage;
    this.el = document.createElement('div');
    this.el.className = 'glasses-fly';
    this.el.innerHTML = '<img src="assets/scene/glasses.png" alt="משקפי שמש כחולים">';
    layer.appendChild(this.el);
    this.drop = { y: 0, op: 1, rot: 0 }; // opening drop, tweened by main.js
  }

  /** keyframe -> [screen x, screen y, screen width, rotation] */
  point(k) {
    const st = this.stage;
    let x; let y; let s;
    const [kind, a, b] = k.at;
    if (kind === 'vp') { x = a * st.vw; y = b * st.vh; s = st.scale('welcome'); }
    else if (kind === 'desk') { [x, y] = st.toScreen('process', D.x + a * D.scale, D.y + (b - D.refY0) * D.scale, 'desk'); s = st.scale('process') * st.groupScale('process', 'desk'); }
    else { [x, y] = st.toScreen(kind, a, b, 'shades'); s = st.scale(kind) * st.groupScale(kind, 'shades'); }
    return [x, y, k.w * s, k.rz];
  }

  /**
   * Time-knotted cubic Hermite through all keyframes: speed is continuous,
   * so the flight is one gesture instead of hops; rests get a zero tangent.
   */
  sample(t) {
    const last = PATH[PATH.length - 1];
    if (t >= last.t) return this.landing(t, last);
    const P = PATH;
    const pts = P.map((k) => this.point(k));
    let i = 0;
    while (i < P.length - 2 && t > P[i + 1].t) i++;
    const t0 = P[i].t; const t1 = P[i + 1].t; const dt = t1 - t0;
    const u = Math.min(Math.max((t - t0) / dt, 0), 1);
    const tan = (j) => {
      if (P[j].rest) return [0, 0, 0, 0];
      const a = Math.max(j - 1, 0); const b = Math.min(j + 1, P.length - 1);
      return pts[b].map((v, c) => (v - pts[a][c]) / (P[b].t - P[a].t));
    };
    const m0 = tan(i); const m1 = tan(i + 1);
    const u2 = u * u; const u3 = u2 * u;
    const h00 = 2 * u3 - 3 * u2 + 1; const h10 = u3 - 2 * u2 + u; const h01 = -2 * u3 + 3 * u2; const h11 = u3 - u2;
    const v = pts[i].map((p0, c) => h00 * p0 + h10 * dt * m0[c] + h01 * pts[i + 1][c] + h11 * dt * m1[c]);
    // height above the page: 0 at the rests, 1 in the middle of the flight
    const air = Math.min(1, Math.sin(Math.min(Math.max((t - P[1].t) / (LAND_T - P[1].t), 0), 1) * Math.PI) * 1.3);
    return { x: v[0], y: v[1], w: v[2], rz: v[3], air };
  }

  /** the last part: fall onto the spot, then a small damped bounce and wobble */
  landing(t, from) {
    const a = this.point(from); const b = this.point(SPOT);
    // keep the speed the flight had (no stop above the desk)
    const prev = PATH[PATH.length - 2]; const pa = this.point(prev);
    const dur = LAND_T - from.t;
    if (t < LAND_T) {
      const u = (t - from.t) / dur;
      // cubic Hermite per axis: leaves with the flight's speed; sideways it
      // slows to a stop, downwards it speeds up like a fall
      const hm = (p0, p1, m0, m1) => { const u2 = u * u; const u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * p0 + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * p1 + (u3 - u2) * m1; };
      const k = dur / (from.t - prev.t);
      const x = hm(a[0], b[0], (a[0] - pa[0]) * k, 0);
      const y = hm(a[1], b[1], (a[1] - pa[1]) * k, 2 * (b[1] - a[1]));
      const w = hm(a[2], b[2], (a[2] - pa[2]) * k, 0);
      const rz = a[3] + (b[3] - a[3]) * (1 - (1 - u) ** 2) + Math.sin(u * Math.PI) * 3;
      return { x, y, w, rz, air: 0.6 * (1 - u * u) };
    }
    // settle: two small hops that die out, with a tiny tilt
    const u = Math.min(1, (t - LAND_T) / (SETTLED - LAND_T));
    const hop = Math.abs(Math.sin(u * Math.PI * 2)) * (1 - u) ** 2;
    const s = this.stage.scale('process');
    return { x: b[0], y: b[1] - hop * 26 * s, w: b[2], rz: Math.sin(u * Math.PI * 3) * 3 * (1 - u) ** 2, air: hop * 0.4 };
  }

  render(t, now, pointer) {
    const visible = t < SETTLED;
    this.el.style.visibility = visible ? 'visible' : 'hidden';
    if (!visible) return;
    const { x, y, w, rz, air } = this.sample(t);
    const s0 = this.stage.scale('welcome');
    const calm = Math.max(0, 1 - t / 3);
    const bob = Math.sin(now * 1.4) * 5 * s0 * calm;
    const px = pointer.sx * 26 * s0 * calm; const py = pointer.sy * 16 * s0 * calm;
    const h = w * (356 / 824);
    this.el.style.width = `${w}px`;
    this.el.style.height = `${h}px`;
    this.el.style.opacity = this.drop.op;
    this.el.style.transform = `translate3d(${x - w / 2 + px}px, ${y - h / 2 + bob + py + this.drop.y * s0}px, 0) rotate(${rz + this.drop.rot - pointer.sx * 3 * calm}deg) scale(${1 + air * 0.06})`;
    const inAir = air + (this.drop.y < -5 ? 1 : 0);
    this.el.style.setProperty('--sh', `${8 + inAir * 22}px`);
    this.el.style.setProperty('--sy', `${12 + inAir * 46}px`);
    this.el.style.setProperty('--so', `${0.22 - inAir * 0.08}`);
  }
}
