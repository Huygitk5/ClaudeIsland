import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { Builder, mix, rng, toy } from './util.js';
import { H, LAKE, LIGHT, rockGeo } from './terrain.js';

export const WIN = '#ffbe55',
  WOOD = '#8a5a34',
  WOOD2 = '#a8713f',
  DARK = '#5b3a24';
const rbox = (w, h, d, r = 0.06) => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01));

// ------------------------------------------------ cây cối
function pineLayer(r, h, seed) {
  const g = new T.ConeGeometry(r, h, 14, 2, false),
    P = g.attributes.position,
    R = rng(seed);
  const j = [...Array(15)].map((_, i) => (i % 2 ? 0.8 : 1.06) + (R() - 0.5) * 0.16);
  j[14] = j[0];
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i),
      y = P.getY(i),
      z = P.getZ(i),
      q = (h / 2 - y) / h;
    if (q < 0.1) continue;
    const a = Math.round(((Math.atan2(x, z) / (2 * Math.PI) + 1) % 1) * 14) % 14,
      k = mix(1, j[a], q);
    P.setXYZ(i, x * k, y - (j[a] - 0.9) * 0.5 * h * (q > 0.9 ? 1 : 0), z * k);
  }
  g.computeVertexNormals();
  return g;
}
const PINE = [...Array(4)].map((_, k) => [
  pineLayer(1, 1, k * 5 + 1),
  pineLayer(1, 1, k * 5 + 2),
  pineLayer(1, 1, k * 5 + 3),
  pineLayer(1, 1, k * 5 + 4),
]);
export function pine(b, s = 1, v = 0) {
  const dk = ['#1f5a34', '#256238', '#2d6a35', '#1c5238'][v % 4],
    lt = ['#5fa04a', '#6fae4c', '#7bb552', '#569a4e'][v % 4];
  b.cyl(0.075 * s, 0.12 * s, 0.7 * s, DARK, { p: [0, 0.3 * s, 0], seg: 8 });
  const L = [
    [0.92, 1.0, 0.95],
    [0.76, 0.95, 1.5],
    [0.58, 0.85, 2.02],
    [0.38, 0.75, 2.5],
  ];
  L.forEach(([r, h, y], i) =>
    b.add(PINE[v % 4][i], dk, {
      p: [0, y * s, 0],
      r: [0, i * 1.1 + v, 0],
      s: [r * s, h * s, r * s],
      top: lt,
      sway: 0.035 * s,
      sway0: 0.03 * s * i,
      var: 0.06,
    }),
  );
  return b;
}
function lobe(seed) {
  const g = new T.IcosahedronGeometry(1, 3),
    P = g.attributes.position,
    r = rng(seed),
    v = new T.Vector3(),
    a = r() * 9,
    c = r() * 9;
  for (let i = 0; i < P.count; i++) {
    v.fromBufferAttribute(P, i);
    const k =
      1 +
      Math.sin(v.x * 5 + a) * Math.sin(v.y * 5 + c) * Math.sin(v.z * 5) * 0.13 +
      Math.sin(v.x * 11 + c) * Math.sin(v.z * 11 + a) * 0.05;
    P.setXYZ(i, v.x * k, v.y * k, v.z * k);
  }
  g.computeVertexNormals();
  return g;
}
const LOBE = [lobe(1), lobe(2), lobe(3)];
export function bushy(b, s = 1, dk = '#3d7a2e', lt = '#8cc04a', trunk = true, seed = 1) {
  const r = rng(seed * 7 + 1),
    y = trunk ? 1.05 * s : 0.12 * s;
  if (trunk) {
    b.cyl(0.08 * s, 0.14 * s, 1.0 * s, DARK, { p: [0, 0.45 * s, 0], seg: 8 });
    b.bar([0, 0.7 * s, 0], [0.3 * s, 1.1 * s, 0.1 * s], 0.045 * s, DARK);
  }
  const n = trunk ? 6 : 4;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.28 + r(),
      d = i === 0 ? 0 : 0.38 * s;
    const q = (0.42 + r() * 0.16) * s * (i === 0 ? 1.2 : 1);
    b.add(LOBE[i % 3], dk, {
      p: [Math.cos(a) * d, y + (i === 0 ? 0.32 * s : r() * 0.2 * s), Math.sin(a) * d],
      r: [r(), r() * 6, 0],
      s: [q, q * 0.86, q],
      top: lt,
      sway0: 0.05 * s,
      var: 0.07,
    });
  }
  return b;
}
export function blossom(b, s = 1, kind = 'pink', seed = 2) {
  const c = { pink: ['#d9779b', '#ffd0df'], mai: ['#d99a1c', '#ffe25e'] }[kind];
  bushy(b, s, c[0], c[1], true, seed);
  const r = rng(seed);
  for (let i = 0; i < 26; i++) {
    const a = r() * 6.28,
      e = r() * 1.4 - 0.2,
      R = 0.74 * s;
    b.add(new T.OctahedronGeometry(0.045 * s), kind === 'mai' ? '#fff3a0' : '#fff0f5', {
      p: [Math.cos(a) * Math.cos(e) * R, 1.25 * s + Math.sin(e) * R * 0.8, Math.sin(a) * Math.cos(e) * R],
      sway0: 0.05 * s,
    });
  }
}

// ------------------------------------------------ nhà
export function windowBox(b, w, h, glow = 2.6) {
  b.add(rbox(w + 0.12, h + 0.12, 0.09, 0.02), WOOD2, { p: [0, 0, 0] });
  b.box(w, h, 0.1, WIN, { p: [0, 0, 0.012], glow, top: '#ffd98a' });
  b.box(0.035, h, 0.12, WOOD, { p: [0, 0, 0.014] });
  b.box(w, 0.035, 0.12, WOOD, { p: [0, 0, 0.014] });
  b.add(rbox(w + 0.2, 0.06, 0.16, 0.02), WOOD, { p: [0, -h / 2 - 0.08, 0.03] });
}
export function tiles(b, len, run, c, seed) {
  // một mái dốc: tâm ở nóc, chạy theo +z xuống
  const r = rng(seed),
    rows = Math.max(4, Math.round(run / 0.24)),
    n = Math.round(len / 0.26);
  b.box(len, 0.07, run, '#7a2c22', { p: [0, -0.05, run / 2] });
  for (let i = 0; i < rows; i++)
    for (let j = 0; j < n; j++)
      b.add(new T.BoxGeometry((len / n) * 0.95, 0.055, (run / rows) * 1.25), c[(r() * c.length) | 0], {
        p: [((j + 0.5) / n) * len - len / 2 + ((i % 2) - 0.5) * 0.03, 0.015 + r() * 0.012, ((i + 0.5) / rows) * run],
        r: [0.09, 0, 0],
        var: 0.07,
      });
}
export function house(b, o = {}) {
  const {
    w = 3,
    h = 1.45,
    d = 2.2,
    roof = ['#b8402f', '#c94b35', '#a8382c', '#d35a3e'],
    wall = '#fbeedd',
    dorm = true,
    chimney = true,
    seed = 1,
  } = o;
  const rh = d * 0.56,
    run = Math.hypot(d / 2 + 0.28, (rh * (d / 2 + 0.28)) / (d / 2)),
    ang = Math.atan2(rh, d / 2);
  b.add(rbox(w + 0.24, 1.3, d + 0.24, 0.06), '#94888c', { p: [0, -0.38, 0], var: 0.05 });
  b.add(rbox(w, h, d, 0.05), wall, { p: [0, 0.25 + h / 2, 0], top: '#fff8ee' });
  const y1 = 0.25 + h;
  for (const s of [-1, 1]) {
    const sh = new T.Shape();
    sh.moveTo(-d / 2, 0);
    sh.lineTo(d / 2, 0);
    sh.lineTo(0, rh);
    const eg = new T.ExtrudeGeometry(sh, { depth: 0.06, bevelEnabled: false });
    b.add(eg, wall, { p: [s * (w / 2 - 0.03) - 0.03, y1 - 0.01, 0], r: [0, Math.PI / 2, 0] });
  }
  for (const x of [-w / 2, w / 2])
    for (const z of [-d / 2, d / 2]) b.add(rbox(0.15, h, 0.15, 0.03), WOOD2, { p: [x, 0.25 + h / 2, z] });
  for (const z of [-d / 2, d / 2]) {
    b.box(w, 0.12, 0.12, WOOD, { p: [0, y1 - 0.05, z] });
    b.box(w, 0.1, 0.1, WOOD2, { p: [0, 0.3, z] });
  }
  b.push([0, y1 + rh + 0.02, 0]);
  b.push([0, 0, 0], [ang, 0, 0]);
  tiles(b, w + 0.5, run, roof, seed);
  b.pop();
  b.push([0, 0, 0], [0, Math.PI, 0]);
  b.push([0, 0, 0], [ang, 0, 0]);
  tiles(b, w + 0.5, run, roof, seed + 1);
  b.pop();
  b.pop();
  b.add(rbox(w + 0.56, 0.13, 0.17, 0.05), '#8f3026', { p: [0, 0.06, 0] });
  b.pop();
  for (const s of [-1, 1])
    for (const q of [-1, 1])
      b.bar(
        [s * (w / 2 + 0.26), y1 + rh - 0.03, 0],
        [s * (w / 2 + 0.26), y1 - ((rh * 0.56) / (d / 2)) * 0.5, q * (d / 2 + 0.28)],
        0.05,
        WOOD2,
        { square: true },
      );
  // cửa và cửa sổ mặt trước
  const dx = w > 2.4 ? -w * 0.12 : 0;
  b.push([dx, 0.25, d / 2]);
  b.add(rbox(0.62, 1.0, 0.1, 0.04), WOOD, { p: [0, 0.5, 0.01] });
  b.add(rbox(0.46, 0.88, 0.12, 0.03), '#a3602f', { p: [0, 0.45, 0.02], top: '#bd7a42' });
  b.box(0.2, 0.2, 0.14, WIN, { p: [0, 0.66, 0.02], glow: 2.6 });
  b.ball(0.035, '#ffd56b', { p: [0.16, 0.44, 0.1], det: 1 });
  b.add(rbox(0.86, 0.14, 0.36, 0.04), '#a89a98', { p: [0, -0.16, 0.2] });
  b.pop();
  const wx = w > 2.4 ? [-w * 0.37, w * 0.14, w * 0.36] : [-w * 0.33, w * 0.33];
  for (const x of wx) {
    b.push([x, 0.25 + h * 0.55, d / 2 + 0.01]);
    windowBox(b, w > 2.4 ? 0.42 : 0.34, 0.5);
    b.pop();
    const r = rng(x * 99 + 5);
    for (let i = 0; i < 6; i++)
      b.ball(0.06, ['#ff7f8f', '#ffd34f', '#ffffff', '#6fae3c'][(r() * 4) | 0], {
        p: [x + (i / 5 - 0.5) * 0.46, 0.25 + h * 0.55 - 0.33, d / 2 + 0.13],
        det: 1,
      });
  }
  for (const s of [-1, 1]) {
    b.push([s * (w / 2 + 0.01), 0.25 + h * 0.55, 0], [0, (s * Math.PI) / 2, 0]);
    windowBox(b, 0.5, 0.5);
    b.pop();
    b.push([s * (w / 2 + 0.01), y1 + rh * 0.4, 0], [0, (s * Math.PI) / 2, 0]);
    windowBox(b, 0.24, 0.28);
    b.pop();
  }
  if (dorm) {
    b.push([w * 0.2, y1 + rh * 0.48, d * 0.27]);
    b.box(0.72, 0.62, 0.8, wall, { p: [0, 0, 0] });
    b.push([0, 0, 0.41]);
    windowBox(b, 0.36, 0.36);
    b.pop();
    for (const s of [-1, 1]) {
      b.push([0, 0.62, 0], [0, 0, -s * 0.72]);
      for (let i = 0; i < 4; i++)
        b.box(0.62, 0.06, 0.27, roof[(i + 1) % roof.length], { p: [s * 0.3, 0, -0.36 + i * 0.27], var: 0.06 });
      b.pop();
    }
    b.pop();
  }
  if (chimney) {
    b.add(rbox(0.36, 1.0, 0.36, 0.04), '#b06a55', { p: [-w * 0.3, y1 + rh * 0.85, -d * 0.14], var: 0.05 });
    b.add(rbox(0.46, 0.12, 0.46, 0.03), '#7d4a3e', { p: [-w * 0.3, y1 + rh * 0.85 + 0.52, -d * 0.14] });
  }
  return b;
}

// ------------------------------------------------ đèn, hàng rào, đồ lặt vặt
export function lantern(b, h = 1.5) {
  b.add(rbox(0.24, 0.14, 0.24, 0.04), '#7d757a', { p: [0, 0.05, 0] });
  b.add(rbox(0.1, h, 0.1, 0.03), WOOD, { p: [0, h / 2, 0] });
  b.add(rbox(0.32, 0.05, 0.32, 0.02), DARK, { p: [0, h, 0] });
  b.box(0.22, 0.3, 0.22, '#ffb743', { p: [0, h + 0.18, 0], glow: 5, top: '#ffe08a' });
  for (const x of [-0.12, 0.12]) for (const z of [-0.12, 0.12]) b.box(0.03, 0.32, 0.03, DARK, { p: [x, h + 0.18, z] });
  b.add(new T.ConeGeometry(0.27, 0.2, 4), '#6b3a26', { p: [0, h + 0.43, 0], r: [0, Math.PI / 4, 0] });
}
export function bunting(b, A, B, sag, n, night) {
  const c = ['#e8543f', '#ffc94d', '#4fb3c9', '#fff2dd', '#7cc05a'];
  let q = null;
  for (let i = 0; i <= n; i++) {
    const t = i / n,
      p = [mix(A[0], B[0], t), mix(A[1], B[1], t) - Math.sin(t * Math.PI) * sag, mix(A[2], B[2], t)];
    if (q) b.bar(q, p, 0.014, '#6d4a34', { seg: 4 });
    if (i && i < n) {
      if (night)
        b.ball(0.055, ['#ff5a4d', '#ffd24d', '#5fe08a', '#5fb8ff'][i % 4], {
          p: [p[0], p[1] - 0.06, p[2]],
          det: 1,
          glow: 5,
        });
      else {
        const s = new T.Shape();
        s.moveTo(-0.12, 0);
        s.lineTo(0.12, 0);
        s.lineTo(0, -0.28);
        b.add(new T.ExtrudeGeometry(s, { depth: 0.015, bevelEnabled: false }), c[i % 5], {
          p,
          r: [0, Math.atan2(-(B[2] - A[2]), B[0] - A[0]), 0],
        });
      }
    }
    q = p;
  }
}
export function crate(b, s = 0.5) {
  b.add(rbox(s, s, s, 0.03), WOOD2, { p: [0, s / 2, 0], var: 0.08 });
  for (const y of [0.08, s - 0.08]) b.box(s * 1.05, 0.08, s * 1.05, WOOD, { p: [0, y, 0] });
}
function fenceRing(b) {
  const n = 30;
  let q = null;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2,
      x = LAKE.x + Math.cos(a) * (LAKE.rx + 0.28),
      z = LAKE.z + Math.sin(a) * (LAKE.rz + 0.28);
    if (Math.abs(x - 8.6) < 0.85 && z > LAKE.z) {
      q = null;
      continue;
    }
    const y = Math.max(H(x, z), LAKE.y - 0.1);
    if (i < n) b.add(rbox(0.13, 0.62, 0.13, 0.03), WOOD, { p: [x, y + 0.26, z], r: [0, a, 0], var: 0.08 });
    if (q) for (const k of [0.24, 0.45]) b.bar([q[0], q[1] + k, q[2]], [x, y + k, z], 0.035, WOOD2, { square: true });
    q = [x, y, z];
  }
}
export function bed(b, w, d, soil = '#6e4a33') {
  b.add(rbox(w, 0.9, d, 0.05), '#5b3b2a', { p: [0, -0.3, 0], top: soil });
  for (const s of [-1, 1]) {
    b.add(rbox(w + 0.2, 0.95, 0.13, 0.03), WOOD2, { p: [0, -0.27, s * (d / 2 + 0.04)], var: 0.06 });
    b.add(rbox(0.13, 0.95, d + 0.1, 0.03), WOOD2, { p: [s * (w / 2 + 0.04), -0.27, 0], var: 0.06 });
  }
}
export function garden(b, kind, seed) {
  const w = 3.3,
    d = 1.35,
    r = rng(seed);
  bed(b, w, d);
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 9; j++) {
      const px = ((j + 0.5) / 9) * w - w / 2 + (r() - 0.5) * 0.08,
        pz = ((i + 0.5) / 4) * d - d / 2;
      for (let k = 0; k < 5; k++) {
        const a = k * 1.256 + r();
        b.add(new T.SphereGeometry(0.1, 6, 4), '#3f8a36', {
          p: [px + Math.cos(a) * 0.07, 0.2 + r() * 0.05, pz + Math.sin(a) * 0.07],
          r: [Math.sin(a) * 0.7, a, 0],
          s: [0.55, 1.35, 0.3],
          top: '#8fcc55',
          sway: 0.02,
        });
      }
      if (kind && r() < 0.5) b.ball(0.055, kind, { p: [px + 0.06, 0.27, pz + 0.06], det: 1 });
    }
}

// ------------------------------------------------ hải đăng, cối xay
function lighthouse(b) {
  const { x, z } = LIGHT,
    y = H(x, z) - 0.1;
  b.push([x, y, z]);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * 6.28;
    b.add(rockGeo(i + 60), ['#9a8d92', '#aa9a94', '#87798a'][i % 3], {
      p: [Math.cos(a) * 1.35, 0.1, Math.sin(a) * 1.35],
      r: [0, a, 0],
      s: [0.42, 0.34, 0.36],
      var: 0.08,
    });
  }
  b.cyl(1.38, 1.5, 0.42, '#a59a9c', { p: [0, 0.2, 0], seg: 28 });
  b.cyl(1.24, 1.3, 0.16, '#c3b8b4', { p: [0, 0.46, 0], seg: 28 });
  const Y = [0.5, 1.5, 2.45, 3.35, 4.2, 4.95],
    R = t => 1.0 - 0.34 * t;
  for (let i = 0; i < 5; i++) {
    const t0 = i / 5,
      t1 = (i + 1) / 5;
    b.cyl(R(t1), R(t0), Y[i + 1] - Y[i], i % 2 ? '#d8382f' : '#fbf6ef', {
      p: [0, (Y[i] + Y[i + 1]) / 2, 0],
      seg: 36,
      top: i % 2 ? '#e84a3c' : '#ffffff',
    });
  }
  b.push([0, 0.5, 1.0]);
  b.add(rbox(0.66, 1.0, 0.16, 0.05), '#a7999a', { p: [0, 0.48, 0] });
  b.add(rbox(0.46, 0.84, 0.2, 0.04), '#99592d', { p: [0, 0.42, 0.02] });
  b.box(0.18, 0.18, 0.22, WIN, { p: [0, 0.62, 0.02], glow: 2.8 });
  b.add(rbox(0.95, 0.13, 0.4, 0.04), '#b4a8a6', { p: [0, -0.02, 0.24] });
  b.pop();
  for (const [a, h] of [
    [0, 2.9],
    [0.55, 3.9],
    [-0.6, 2.0],
  ]) {
    const k = R((h - 0.5) / 4.4);
    b.push([Math.sin(a) * k, h, Math.cos(a) * k], [0, a, 0]);
    windowBox(b, 0.2, 0.32);
    b.pop();
  }
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * 6.28;
    b.add(rbox(0.09, 0.22, 0.36, 0.02), DARK, { p: [Math.sin(a) * 0.74, 4.9, Math.cos(a) * 0.74], r: [0, a, 0] });
  }
  b.cyl(1.04, 0.96, 0.16, '#8b4a34', { p: [0, 5.05, 0], seg: 36 });
  b.cyl(1.0, 1.0, 0.05, '#c98a5a', { p: [0, 5.15, 0], seg: 36 });
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * 6.28;
    b.cyl(0.022, 0.022, 0.42, '#6b3d2c', { p: [Math.sin(a) * 0.97, 5.36, Math.cos(a) * 0.97], seg: 5 });
  }
  for (const h of [5.36, 5.57])
    b.add(new T.TorusGeometry(0.97, 0.028, 6, 40), '#7c4632', { p: [0, h, 0], r: [Math.PI / 2, 0, 0] });
  b.cyl(0.58, 0.62, 0.18, '#d8382f', { p: [0, 5.24, 0], seg: 24 });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * 6.28 + 0.2;
    b.cyl(0.03, 0.03, 0.85, '#7c4632', { p: [Math.sin(a) * 0.56, 5.74, Math.cos(a) * 0.56], seg: 6 });
  }
  b.add(new T.TorusGeometry(0.56, 0.03, 6, 32), '#7c4632', { p: [0, 5.74, 0], r: [Math.PI / 2, 0, 0] });
  b.cyl(0.76, 0.78, 0.1, '#a92d26', { p: [0, 6.2, 0], seg: 32 });
  b.add(new T.SphereGeometry(0.72, 28, 12, 0, 6.283, 0, Math.PI / 2), '#cf3a2f', {
    p: [0, 6.24, 0],
    s: [1, 0.92, 1],
    top: '#f0604a',
  });
  b.cyl(0.09, 0.14, 0.2, '#a92d26', { p: [0, 6.95, 0] });
  b.cyl(0.028, 0.032, 1.5, '#7c4632', { p: [0, 7.7, 0], seg: 6 });
  b.ball(0.07, '#ffcf5c', { p: [0, 8.46, 0], det: 2 });
  b.pop();
  return new T.Vector3(x, y, z);
}
export function windmill(b) {
  b.cyl(1.28, 1.3, 1.2, '#8a7f85', { p: [0, -0.55, 0], seg: 20 });
  b.cyl(1.16, 1.28, 0.4, '#93878d', { p: [0, 0.15, 0], seg: 20 });
  b.cyl(0.74, 1.08, 3.5, '#f1e4d3', { p: [0, 2.05, 0], seg: 20, top: '#fff7ea' });
  const r = rng(4);
  for (let i = 0; i < 24; i++) {
    const a = r() * 6.28,
      t = r();
    const k = mix(1.07, 0.76, t);
    b.add(rbox(0.26, 0.12, 0.06, 0.02), '#cbb9a8', {
      p: [Math.sin(a) * k, 0.35 + t * 3.2, Math.cos(a) * k],
      r: [0, a, 0],
      var: 0.1,
    });
  }
  b.push([0.2, 0.32, 1.03]);
  b.add(rbox(0.56, 0.95, 0.14, 0.05), WOOD, { p: [0, 0.45, 0] });
  b.add(rbox(0.42, 0.8, 0.18, 0.04), '#a3602f', { p: [0, 0.4, 0.02] });
  b.pop();
  for (const [a, h, k] of [
    [0.35, 2.1, 0.93],
    [-0.45, 1.5, 0.98],
    [0.1, 3.0, 0.85],
  ]) {
    b.push([Math.sin(a) * k, h, Math.cos(a) * k], [0, a, 0]);
    windowBox(b, 0.26, 0.34);
    b.pop();
  }
  b.cyl(0.92, 0.92, 0.1, WOOD, { p: [0, 3.82, 0], seg: 20 });
  b.add(new T.ConeGeometry(0.98, 0.95, 20), '#8d4a33', { p: [0, 4.32, 0], top: '#b8664a' });
  b.ball(0.08, '#ffcf5c', { p: [0, 4.84, 0], det: 2 });
  b.bar([0, 4.02, 0.3], [0, 4.1, 1.24], 0.1, DARK);
}
export function windmillBlades(w) {
  w.add(new T.CylinderGeometry(0.2, 0.2, 0.22, 14), DARK, { r: [Math.PI / 2, 0, 0] });
  w.ball(0.13, '#c98a5a', { p: [0, 0, 0.12], det: 2 });
  for (let i = 0; i < 4; i++) {
    w.push([0, 0, 0], [0, 0, (i * Math.PI) / 2 + 0.5]);
    w.add(rbox(0.1, 2.45, 0.08, 0.02), WOOD, { p: [0, 1.22, 0] });
    w.push([0.26, 1.5, 0], [0, 0.16, 0]);
    w.box(0.56, 1.75, 0.025, '#d9b78c', { top: '#ecd2a8' });
    for (let j = 0; j <= 6; j++) w.box(0.62, 0.05, 0.06, WOOD2, { p: [0, -0.87 + j * 0.29, 0.01] });
    for (const s of [-0.3, 0, 0.3]) w.box(0.045, 1.8, 0.06, WOOD2, { p: [s, 0, 0.01] });
    w.pop();
    w.pop();
  }
}

// ------------------------------------------------ bến tàu
function dock(b) {
  const Y = 0.78,
    r = rng(12);
  const deck = (x0, x1, z0, z1, across) => {
    const L = across ? x1 - x0 : z1 - z0,
      n = Math.round(L / 0.3);
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      const c = ['#a9744a', '#b98253', '#99683f', '#c08c5c'][(r() * 4) | 0];
      if (across)
        b.add(rbox((L / n) * 0.93, 0.11, z1 - z0 + (r() - 0.5) * 0.1, 0.02), c, {
          p: [mix(x0, x1, t), Y + (r() - 0.5) * 0.02, (z0 + z1) / 2],
          var: 0.07,
        });
      else
        b.add(rbox(x1 - x0 + (r() - 0.5) * 0.1, 0.11, (L / n) * 0.93, 0.02), c, {
          p: [(x0 + x1) / 2, Y + (r() - 0.5) * 0.02, mix(z0, z1, t)],
          var: 0.07,
        });
    }
    for (const z of across ? [z0 + 0.16, z1 - 0.16] : [])
      b.box(x1 - x0, 0.14, 0.13, DARK, { p: [(x0 + x1) / 2, Y - 0.12, z] });
    for (const x of across ? [] : [x0 + 0.16, x1 - 0.16])
      b.box(0.13, 0.14, z1 - z0, DARK, { p: [x, Y - 0.12, (z0 + z1) / 2] });
  };
  const post = (x, z, h = 0.55) => {
    b.cyl(0.16, 0.18, h + 2.6, '#7c5033', { p: [x, Y + h - (h + 2.6) / 2, z], seg: 10, top: '#9c6a42' });
    b.cyl(0.19, 0.19, 0.09, DARK, { p: [x, Y + h + 0.02, z], seg: 10 });
  };
  deck(3.0, 7.2, 7.1, 9.5, true);
  deck(7.2, 14.1, 6.9, 8.2, true);
  deck(5.5, 6.9, 5.6, 7.1, false);
  for (const [x, z, h] of [
    [3.0, 9.5, 0.42],
    [5.1, 9.5, 0.3],
    [7.2, 9.5, 0.62],
    [3.0, 7.3, 0.5],
    [7.2, 6.9, 0.55],
    [9.4, 8.2, 0.5],
    [11.7, 8.2, 0.5],
    [14.1, 8.2, 0.7],
    [9.4, 6.9, 0.5],
    [11.7, 6.9, 0.5],
    [14.1, 6.9, 0.7],
    [5.5, 5.8, 0.5],
    [6.9, 5.8, 0.5],
  ])
    post(x, z, h);
  for (const [a, c] of [
    [
      [7.2, 6.9],
      [9.4, 6.9],
    ],
    [
      [9.4, 6.9],
      [11.7, 6.9],
    ],
    [
      [11.7, 6.9],
      [14.1, 6.9],
    ],
  ]) {
    const n = 8;
    let q = null;
    for (let i = 0; i <= n; i++) {
      const t = i / n,
        p = [mix(a[0], c[0], t), Y + 0.46 - Math.sin(t * Math.PI) * 0.18, a[1]];
      if (q) b.bar(q, p, 0.028, '#d8b98a', { seg: 5 });
      q = p;
    }
  }
  b.push([6.75, Y + 0.05, 7.45]);
  lantern(b, 1.15);
  b.pop();
  b.push([13.7, Y + 0.05, 7.2]);
  lantern(b, 1.05);
  b.pop();
  b.push([12.5, Y + 0.05, 7.3], [0, 0.3, 0]);
  crate(b, 0.52);
  b.pop();
  b.push([11.95, Y + 0.05, 7.22], [0, -0.2, 0]);
  crate(b, 0.42);
  b.pop();
  b.push([12.45, Y + 0.57, 7.3], [0, 0.8, 0]);
  crate(b, 0.36);
  b.pop();
  // phao cứu sinh trên cọc
  b.push([4.1, Y - 0.12, 9.66], [0, 0, 0.3]);
  for (let i = 0; i < 8; i++)
    b.add(new T.TorusGeometry(0.3, 0.095, 8, 7, Math.PI / 4), i % 2 ? '#fdf6ee' : '#ee5a37', {
      r: [0, 0, (i * Math.PI) / 4],
    });
  b.pop();
}

// các mốc cố định gắn với số liệu: hải đăng, hàng rào hồ, bến tàu, dây cờ
export function makeLandmarks(theme) {
  const b = new Builder(3),
    info = { light: lighthouse(b) },
    r = rng(55);
  fenceRing(b);
  dock(b);
  for (let k = 0; k < 7; k++) {
    const z = mix(0.55, -1.7, k / 6);
    if (Math.abs(H(0.12, z) - H(0.12, z - 0.4)) < 0.02) continue;
    b.add(rbox(0.95, 0.2, 0.42, 0.06), '#bdaea6', {
      p: [0.12, Math.max(H(0.12, z), H(0.12, z - 0.2)) - 0.02, z],
      r: [0, (r() - 0.5) * 0.1, 0],
      var: 0.06,
    });
  }
  const lit = theme === 'noel' || theme === 'newyear' || theme === 'tet';
  for (const [x, z, h, sag, n] of [
    [-3.1, -0.6, 1.7, 0.4, 11],
    [3.7, -1.2, 1.5, 0.35, 11],
  ]) {
    const y = H(x, z);
    if (y < 0.3) continue;
    b.cyl(0.05, 0.07, h + 0.8, WOOD2, { p: [x, y + h / 2 - 0.4, z], seg: 8 });
    b.ball(0.08, '#ffcf5c', { p: [x, y + h + 0.03, z], det: 1 });
    bunting(b, [x, y + h - 0.05, z], [Math.sign(x) * 0.85, info.light.y + 2.6, info.light.z + 0.6], sag, n, lit);
  }
  const m = b.mesh();
  m.name = 'landmarks';
  info.mesh = m;
  return info;
}

// cây thông Noel trước nhà (theo lễ)
export function xmasTree(b) {
  pine(b, 1.15, 0);
  const r = rng(6);
  for (let i = 0; i < 34; i++) {
    const t = i / 34,
      a = i * 2.4,
      R = mix(0.98, 0.1, t) * 1.05,
      y = mix(0.75, 3.15, t);
    b.ball(0.065, ['#ff4d42', '#ffd24d', '#5fc4ff', '#ff9ad0'][i % 4], {
      p: [Math.cos(a) * R, y, Math.sin(a) * R],
      det: 1,
      glow: 4.5,
    });
  }
  const s = new T.Shape();
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5 + Math.PI / 2,
      q = i % 2 ? 0.1 : 0.24;
    s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q);
  }
  b.add(new T.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: false }), '#ffd23f', { p: [0, 3.5, -0.03], glow: 5 });
}
export { rbox };
