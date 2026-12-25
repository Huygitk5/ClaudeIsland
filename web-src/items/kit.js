// Hàm vẽ và màu dùng chung cho các món.
import * as T from 'three';
import { mix } from '../util.js';
import { rbox, windowBox } from '../world/props.js';
import { rockGeo } from '../world/terrain.js';

export const W1 = '#8a5a34',
  W2 = '#a8713f',
  W3 = '#c08c5c',
  DK = '#5b3a24',
  ST = '#a89c98',
  S2 = '#c3b8b4';
export const PI = Math.PI,
  V = (n, f) => {
    for (let i = 0; i < n; i++) f(i, (i / n) * PI * 2);
  };
export const cone = (r, h, n = 14) => new T.ConeGeometry(r, h, n),
  caps = (r, h) => new T.CapsuleGeometry(r, h, 5, 12),
  sph = (r, a = 16, c = 10) => new T.SphereGeometry(r, a, c),
  tor = (r, t, a = 8, c = 24, arc = PI * 2) => new T.TorusGeometry(r, t, a, c, arc);
export const bx = (b, w, h, d, c, p, o = {}) => b.add(rbox(w, h, d, o.q ?? 0.04), c, { p, var: 0.05, ...o });
// thân tre / cành cong
export function curve(b, pts, r0, r1, c, o = {}) {
  pts.forEach(
    (p, i) =>
      i &&
      b.bar(pts[i - 1], p, mix(r0, r1, i / pts.length), c, { seg: 7, ...o, sway0: ((o.sw || 0) * i) / pts.length }),
  );
}
export function eyes(b, x, y, z, d, r = 0.035) {
  for (const s of [-1, 1]) b.ball(r, '#1d2230', { p: [x + s * d, y, z], det: 1 });
}
export function gable(b, w, d, h, y, c, o = 0.16) {
  const a = Math.atan2(h, d / 2),
    run = Math.hypot(d / 2 + o, (h * (d / 2 + o)) / (d / 2));
  for (const s of [0, PI]) {
    b.push([0, y + h, 0], [0, s, 0]);
    b.push([0, 0, 0], [a, 0, 0]);
    b.add(rbox(w + o * 2, 0.1, run, 0.03), c, { p: [0, 0.02, run / 2], var: 0.04 });
    b.pop();
    b.pop();
  }
  const sh = new T.Shape();
  sh.moveTo(-d / 2, 0);
  sh.lineTo(d / 2, 0);
  sh.lineTo(0, h);
  return new T.ExtrudeGeometry(sh, { depth: w, bevelEnabled: false });
}
export const attic = (b, g, w, y, c) => b.add(g, c, { p: [-w / 2, y, 0], r: [0, PI / 2, 0] });
export function door(b, x, y, z, w = 0.42, h = 0.8, c = '#99592d') {
  bx(b, w + 0.12, h + 0.08, 0.1, W1, [x, y + h / 2, z]);
  bx(b, w, h, 0.13, c, [x, y + h / 2 - 0.02, z + 0.01]);
  b.ball(0.03, '#ffd56b', { p: [x + w * 0.33, y + h * 0.45, z + 0.09], det: 1 });
}
export function win(b, x, y, z, w = 0.34, h = 0.4, ry = 0) {
  b.push([x, y, z], [0, ry, 0]);
  windowBox(b, w, h);
  b.pop();
}
export function base(b, w, d, c = '#94888c') {
  b.add(rbox(w, 1.2, d, 0.05), c, { p: [0, -0.45, 0], var: 0.05 });
}
export function roundBase(b, r, c = '#94888c') {
  b.cyl(r, r * 1.03, 1.2, c, { p: [0, -0.45, 0], seg: 24 });
}
export const ROOF = [
  ['#b8402f', '#c94b35', '#a8382c', '#d35a3e'],
  ['#3f7fb5', '#4a8dc4', '#356fa0'],
  ['#4f9070', '#5ca07e', '#437f62'],
  ['#d08a3a', '#dc9a4a', '#bf7b2f'],
];
export const BL = ['#ff7fa0', '#ffd34f', '#ffffff', '#b48cff', '#ff9a4d'];
export function quad(b, body, o) {
  // thú bốn chân
  const { l = 0.5, r = 0.2, y = 0.34, leg = body, lr = 0.05, belly } = o;
  b.add(caps(r, l), body, { p: [0, y, 0], r: [PI / 2, 0, 0], top: o.top });
  if (belly) b.add(caps(r * 0.85, l * 0.8), belly, { p: [0, y - r * 0.25, 0], r: [PI / 2, 0, 0] });
  for (const s of [-1, 1])
    for (const q of [-1, 1])
      b.cyl(lr, lr * 0.9, y - r * 0.4, leg, { p: [s * r * 0.6, (y - r * 0.4) / 2, q * l * 0.48], seg: 8 });
}
export const rk = (b, s, x, y, z, k, c = '#a8998f', m = '#7dac48') =>
  b.add(rockGeo(s), c, { p: [x, y, z], r: [0, s, 0], s: k, moss: m, var: 0.06 });
export const A = { animal: true };
export const pick = (v, ...a) => a[v % a.length],
  ico = (d = 2) => new T.IcosahedronGeometry(1, d),
  HP = PI / 2;
export const GOLD = '#ffcf5c',
  CREAM = '#fff6ea',
  IRON = '#3a4258',
  GLASS = '#bfe4f2',
  RUB = '#262a36',
  RED = '#e2463a',
  BLUE = '#3f8fc4',
  GREEN = '#4f9a5a';
export const disc = (b, r, h, c, p, o = {}) =>
  b.add(new T.CylinderGeometry(r, r, h, o.seg || 20), c, { p, r: [HP, 0, 0], ...o }); // đĩa quay mặt ra +z
export const wheel = (b, x, y, z, r = 0.16, w = 0.1) => {
  disc(b, r, w, RUB, [x, y, z]);
  disc(b, r * 0.5, w * 1.15, '#d5dae6', [x, y, z]);
};
export const dome = (r, a = 24, c = 12) => new T.SphereGeometry(r, a, c, 0, PI * 2, 0, HP);
export const star = (R, r, n = 5, d = 0.05) => {
  const s = new T.Shape();
  for (let i = 0; i < n * 2; i++) {
    const a = (i * PI) / n + HP,
      q = i % 2 ? r : R;
    s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q);
  }
  return new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false });
};
export const heart = (k, d = 0.1) => {
  const s = new T.Shape();
  s.moveTo(0, -0.5 * k);
  s.bezierCurveTo(-0.75 * k, 0, -0.5 * k, 0.55 * k, 0, 0.22 * k);
  s.bezierCurveTo(0.5 * k, 0.55 * k, 0.75 * k, 0, 0, -0.5 * k);
  return new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 10 });
};
export const poly = (pts, d) => {
  const s = new T.Shape();
  pts.forEach((p, i) => s[i ? 'lineTo' : 'moveTo'](...p));
  return new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false });
};
export const crown = (b, x, y, z, s, c, t, o = {}) =>
  b.add(ico(3), c, { p: [x, y, z], s: Array.isArray(s) ? s : [s, s * 0.85, s], top: t, sway0: 0.04, ...o });
export const awning = (b, w, y, z, c, n = 8) =>
  V(n, i =>
    b.box(w / n, 0.04, 0.5, i % 2 ? CREAM : c, { p: [((i + 0.5) / n) * w - w / 2, y, z + 0.22], r: [0.45, 0, 0] }),
  );
