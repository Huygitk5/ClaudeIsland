// Nhà
import * as T from 'three';
import { rng } from '../Util.js';
import { WIN, house, rbox, tiles, windmill, windmillBlades } from '../world/Props.js';
import { def } from './DefineItem.js';
import {
  BL,
  BLUE,
  CREAM,
  GLASS,
  GOLD,
  GREEN,
  HP,
  IRON,
  PI,
  RED,
  ROOF,
  S2,
  ST,
  V,
  W1,
  W2,
  W3,
  attic,
  awning,
  base,
  bx,
  caps,
  cone,
  disc,
  dome,
  door,
  gable,
  pick,
  poly,
  roundBase,
  star,
  tor,
  win,
} from './ModelKit.js';

// lưới cửa sổ sáng đèn cho nhà phố
const panes = (b, w, d, y0, n, m, o = {}) => {
  for (let q = 0; q < 4; q++) {
    const W = q % 2 ? d : w,
      D = q % 2 ? w : d,
      k = q % 2 ? Math.max(1, Math.round((m * d) / w)) : m;
    b.push([0, 0, 0], [0, q * HP, 0]);
    for (let j = 0; j < n; j++)
      for (let i = 0; i < k; i++)
        b.box(o.w || 0.24, o.h || 0.3, 0.04, (i * 7 + j * 3 + q) % 4 ? WIN : '#9fc9e0', {
          p: [((i + 0.5) / k) * W * 0.88 - W * 0.44, y0 + j * (o.s || 0.52), D / 2 + 0.01],
          glow: (i * 7 + j * 3 + q) % 4 ? 1.2 : 0.2,
        });
    b.pop();
  }
};
const flat = (b, w, d, h, c, y = 0.1) => {
  base(b, w + 0.2, d + 0.2, '#9a94a0');
  bx(b, w, h, d, c, [0, y + h / 2, 0]);
};

def(
  'house',
  'cottage',
  'Nhà mái ngói',
  2,
  (b, v) => house(b, { w: 3.5, h: 1.45, d: 2.4, roof: ROOF[v], seed: v + 1 }),
  { oval: [2.15, 1.6], light: [0.1, 1.6, 2.4], smoke: [-1.05, 3.95, -0.34] },
);

def(
  'house',
  'house',
  'Nhà nhỏ',
  1.2,
  (b, v) => {
    b.push([0, 0, 0], [0, 0, 0], 0.72);
    house(b, { w: 2.2, h: 1.25, d: 1.9, dorm: false, roof: ROOF[v], seed: v + 4 });
    b.pop();
  },
  { oval: [1.1, 1], light: [0, 1.1, 1.5], smoke: [-0.48, 2.55, -0.2] },
);

def(
  'house',
  'tall',
  'Nhà hai tầng',
  1.4,
  (b, v) => {
    base(b, 2.1, 1.9);
    bx(b, 1.9, 1.3, 1.7, ['#f6e3c8', '#f3d3cf', '#d5e6ee', '#e5ecd2'][v], [0, 0.75, 0]);
    bx(b, 2.15, 1.15, 1.9, '#fff6ea', [0, 1.95, 0]);
    for (const x of [-1.02, -0.35, 0.35, 1.02]) bx(b, 0.1, 1.15, 0.08, W1, [x, 1.95, 0.95]);
    for (const y of [1.42, 2.5]) bx(b, 2.2, 0.1, 0.08, W1, [0, y, 0.96]);
    b.push([0, 2.5, 0]);
    const g = gable(b, 2.15, 1.9, 0.95, 0, ROOF[v][0], 0.25);
    attic(b, g, 2.15, 0, '#fff6ea');
    b.pop();
    door(b, -0.45, 0.15, 0.86, 0.46, 0.86);
    win(b, 0.4, 0.85, 0.87, 0.5, 0.46);
    for (const x of [-0.68, 0, 0.68]) win(b, x, 1.98, 0.97, 0.34, 0.5);
    for (const s of [-1, 1]) {
      win(b, s * 1.09, 1.98, 0, 0.4, 0.5, (s * PI) / 2);
      win(b, s * 0.97, 0.85, 0, 0.4, 0.46, (s * PI) / 2);
    }
    bx(b, 0.3, 0.9, 0.3, '#b06a55', [0.6, 3.25, -0.3]);
    bx(b, 0.38, 0.1, 0.38, '#7d4a3e', [0.6, 3.7, -0.3]);
  },
  { light: [0, 1.4, 2], smoke: [0.6, 3.8, -0.3] },
);

def(
  'house',
  'cabin',
  'Nhà gỗ',
  1.35,
  (b, v) => {
    base(b, 2.4, 1.9);
    for (let i = 0; i < 7; i++) {
      for (const z of [-0.8, 0.8])
        b.add(caps(0.1, 2.15), i % 2 ? '#a06a3c' : '#8f5c33', { p: [0, 0.26 + i * 0.18, z], r: [0, 0, PI / 2] });
      for (const x of [-1, 1])
        b.add(caps(0.1, 1.75), i % 2 ? '#8f5c33' : '#a06a3c', { p: [x, 0.26 + i * 0.18, 0], r: [PI / 2, 0, 0] });
    }
    bx(b, 1.9, 1.2, 1.5, '#7a4d2b', [0, 0.8, 0]);
    const g = gable(b, 2.2, 1.8, 0.85, 1.45, ['#5f7a4a', '#7a4a3a', '#4f6a80', '#8a6a3a'][v], 0.3);
    attic(b, g, 2.0, 1.45, '#8f5c33');
    door(b, -0.35, 0.16, 0.88, 0.46, 0.84, '#6b4226');
    win(b, 0.5, 0.85, 0.91, 0.46, 0.42);
    for (const s of [-1, 1]) win(b, s * 1.11, 0.85, 0, 0.42, 0.42, (s * PI) / 2);
    bx(b, 0.36, 1.5, 0.36, ST, [0.75, 1.9, -0.4]);
  },
  { oval: [1.35, 1.1], light: [0, 1.1, 1.8], smoke: [0.75, 2.8, -0.4] },
);

def(
  'house',
  'viet',
  'Nhà ngói ba gian',
  1.9,
  (b, v) => {
    base(b, 3.6, 2.0, '#b5a59a');
    bx(b, 3.2, 1.05, 1.5, '#f3e2bd', [0, 0.66, -0.1]);
    for (let i = 0; i < 5; i++) b.cyl(0.07, 0.08, 1.1, '#7a4a2a', { p: [i * 0.8 - 1.6, 0.7, 0.85], seg: 10 });
    for (const x of [-1.15, 0, 1.15]) {
      for (let k = 0; k < 4; k++)
        bx(b, 0.19, 0.85, 0.07, k % 2 ? '#8f5430' : '#a3632f', [x + (k - 1.5) * 0.2, 0.58, 0.67]);
    }
    b.box(0.3, 0.3, 0.06, WIN, { p: [-0.57, 0.85, 0.66], glow: 2.6 });
    b.box(0.3, 0.3, 0.06, WIN, { p: [0.57, 0.85, 0.66], glow: 2.6 });
    b.push([0, 2.05, 0]);
    for (const s of [0, PI]) {
      b.push([0, 0, 0], [0, s, 0]);
      b.push([0, 0, 0], [0.6, 0, 0]);
      tiles(b, 3.7, 1.42, ['#a8452f', '#b9532f', '#96392a', '#c2633a'], v + 3 + s);
      b.pop();
      b.pop();
    }
    bx(b, 3.8, 0.13, 0.16, '#8a3526', [0, 0.06, 0]);
    for (const s of [-1, 1])
      b.add(tor(0.13, 0.045, 6, 10, 3.6), '#8a3526', { p: [s * 1.88, 0.15, 0], r: [0, 0, s > 0 ? -0.6 : 0.6] });
    b.pop();
    const sh = new T.Shape();
    sh.moveTo(-0.95, 0);
    sh.lineTo(0.95, 0);
    sh.lineTo(0, 0.72);
    attic(b, new T.ExtrudeGeometry(sh, { depth: 3.2, bevelEnabled: false }), 3.2, 1.18, '#ecd9b0');
    V(3, i => bx(b, 0.9 - i * 0.1, 0.12, 0.3, '#cbbcb0', [0, 0.06 - i * 0.1, 1.05 + i * 0.24]));
  },
  { oval: [2, 1.3], light: [0, 1.1, 1.8] },
);

def(
  'house',
  'stilt',
  'Nhà sàn',
  1.4,
  (b, v) => {
    for (const x of [-0.95, 0, 0.95])
      for (const z of [-0.7, 0.7]) b.cyl(0.07, 0.08, 2.2, W1, { p: [x, -0.05, z], seg: 8 });
    bx(b, 2.5, 0.12, 2.0, W3, [0, 1.02, 0.1]);
    bx(b, 1.9, 0.95, 1.3, '#c99a5c', [0, 1.55, -0.1]);
    V(8, i => b.box(0.03, 0.95, 0.02, W1, { p: [i * 0.25 - 0.87, 1.55, 0.56] }));
    const g = gable(b, 2.1, 1.6, 1.0, 2.0, ['#b8934a', '#a88040', '#c4a055', '#9a7a3c'][v], 0.32);
    attic(b, g, 1.9, 2.0, '#b88a4c');
    door(b, -0.3, 1.08, 0.56, 0.4, 0.74);
    win(b, 0.45, 1.6, 0.57, 0.36, 0.36);
    for (const x of [-1.2, 1.2]) bx(b, 0.05, 0.4, 0.05, W1, [x, 1.25, 1.05]);
    b.bar([-0.7, 1.42, 1.05], [1.2, 1.42, 1.05], 0.025, W2);
    V(6, i => bx(b, 0.5, 0.06, 0.16, W2, [-0.95, 0.95 - i * 0.17, 1.16 + i * 0.14]));
  },
  { light: [0, 1.8, 1.7] },
);

def('house', 'windmill', 'Cối xay gió', 1.4, (b, v) => windmill(b), {
  v: 1,
  part: { f: windmillBlades, off: [0, 4.2, 1.36], tilt: -0.08 },
});

def(
  'house',
  'barn',
  'Nhà kho',
  1.6,
  (b, v) => {
    base(b, 2.5, 2.1);
    const c = ['#b83a2e', '#3f6f9a', '#4f7a4a', '#8a5a34'][v];
    bx(b, 2.3, 1.4, 1.9, c, [0, 0.85, 0]);
    V(12, i => b.box(0.025, 1.4, 0.02, '#3a2424', { p: [i * 0.19 - 1.05, 0.85, 0.955] }));
    const g = gable(b, 2.3, 1.9, 0.95, 1.5, '#5a5058', 0.2);
    attic(b, g, 2.3, 1.5, c);
    for (const s of [-1, 1]) {
      bx(b, 0.55, 1.1, 0.08, '#f6efe4', [s * 0.29, 0.7, 0.97]);
      bx(b, 0.43, 0.98, 0.1, c, [s * 0.29, 0.7, 0.98]);
      b.bar([s * 0.5, 0.22, 1.04], [s * 0.08, 1.18, 1.04], 0.03, '#f6efe4', { square: true });
    }
    win(b, 0, 1.75, 0.97, 0.34, 0.34);
  },
  { light: [0, 1.4, 2] },
);

def(
  'house',
  'tent',
  'Lều trại',
  0.9,
  (b, v) => {
    const c = [
      ['#ee8a3c', '#ffb05c'],
      ['#3f8fc4', '#7fc0e8'],
      ['#4f9a5a', '#8fcf7f'],
      ['#c95a8a', '#f0a0c0'],
    ][v];
    const sh = new T.Shape();
    sh.moveTo(-0.85, 0);
    sh.lineTo(0.85, 0);
    sh.lineTo(0, 1.2);
    b.add(new T.ExtrudeGeometry(sh, { depth: 1.7, bevelEnabled: false }), c[0], { p: [0, -0.02, -0.85], top: c[1] });
    const s2 = new T.Shape();
    s2.moveTo(-0.34, 0);
    s2.lineTo(0.34, 0);
    s2.lineTo(0, 0.92);
    b.add(new T.ExtrudeGeometry(s2, { depth: 0.03, bevelEnabled: false }), '#ffd98a', { p: [0, 0, 0.84], glow: 1.6 });
    for (const z of [-0.9, 0.9]) b.bar([0, 1.28, z], [0, 0.9, z], 0.03, W1);
    for (const s of [-1, 1])
      for (const z of [-1, 1]) b.bar([s * 0.45, 0.6, z * 0.85], [s * 1.05, 0, z * 1.15], 0.01, '#efe6d4', { seg: 4 });
  },
  { light: [0, 0.8, 1.5] },
);

def(
  'house',
  'igloo',
  'Nhà tuyết',
  1,
  (b, v) => {
    b.add(new T.SphereGeometry(1, 24, 12, 0, PI * 2, 0, PI / 2), '#e4eefb', { p: [0, -0.05, 0], top: '#ffffff' });
    for (let j = 1; j < 4; j++)
      b.add(tor(Math.cos(j * 0.38) * 1.005, 0.012, 4, 36), '#b7cbe6', {
        p: [0, Math.sin(j * 0.38) - 0.05, 0],
        r: [PI / 2, 0, 0],
      });
    b.add(new T.CylinderGeometry(0.42, 0.42, 0.6, 18, 1, false, 0, PI), '#dbe8f8', {
      p: [0, 0, 1.1],
      r: [PI / 2, PI / 2, 0],
      top: '#fff',
    });
    b.add(new T.CircleGeometry(0.3, 16, 0, PI), '#ffcf7a', { p: [0, 0.02, 1.42], glow: 2 });
  },
  { light: [0, 0.8, 1.9] },
);

def(
  'house',
  'castle',
  'Lâu đài nhỏ',
  1.8,
  (b, v) => {
    base(b, 2.6, 2.2, '#8f868a');
    bx(b, 2.2, 1.5, 1.8, '#c9c0bd', [0, 0.85, 0]);
    const bat = (x, y, z, w, d) => {
      const n = Math.round(w / 0.28);
      for (let i = 0; i < n; i++)
        if (i % 2 === 0)
          for (const s of [-1, 1])
            bx(b, w / n, 0.18, 0.12, '#d8d0cc', [x + ((i + 0.5) * w) / n - w / 2, y, z + (s * d) / 2]);
    };
    bat(0, 1.68, 0, 2.2, 1.7);
    for (const x of [-1.15, 1.15])
      for (const z of [-0.95, 0.95]) {
        b.cyl(0.38, 0.42, 3.4, '#bdb3b0', { p: [x, 0.85, z], seg: 18, top: '#d8d0cc' });
        b.cyl(0.46, 0.42, 0.16, '#d8d0cc', { p: [x, 2.55, z], seg: 18 });
        b.add(cone(0.5, 0.95, 18), ROOF[v][0], { p: [x, 3.1, z], top: ROOF[v][1] });
        b.bar([x, 3.5, z], [x, 3.95, z], 0.015, W1);
        b.box(0.26, 0.16, 0.015, '#ffcf5c', { p: [x + 0.14, 3.85, z] });
        b.box(0.1, 0.3, 0.05, WIN, { p: [x, 1.9, z + Math.sign(z) * 0.39], glow: 2.6 });
      }
    bx(b, 0.8, 1.1, 0.1, '#7a6f70', [0, 0.6, 0.92]);
    bx(b, 0.62, 0.95, 0.14, '#6b4226', [0, 0.55, 0.93]);
    for (const x of [-0.7, 0.7]) b.box(0.14, 0.4, 0.06, WIN, { p: [x, 1.05, 0.91], glow: 2.6 });
  },
  { light: [0, 1.4, 2.2] },
);

def(
  'house',
  'pagoda',
  'Chùa tháp',
  1.4,
  (b, v) => {
    base(b, 2.3, 2.3, '#a89c98');
    for (let i = 0; i < 3; i++) {
      const w = 1.5 - i * 0.34,
        y = 0.15 + i * 1.02;
      bx(b, w, 0.72, w, '#e6c48a', [0, y + 0.36, 0]);
      for (const x of [-1, 1])
        for (const z of [-1, 1])
          b.cyl(0.05, 0.05, 0.74, '#b0382c', { p: [(x * w) / 2, y + 0.37, (z * w) / 2], seg: 8 });
      for (let q = 0; q < 4; q++) {
        b.push([0, 0, 0], [0, (q * PI) / 2, 0]);
        b.box(0.26, 0.34, 0.05, WIN, { p: [0, y + 0.36, w / 2 + 0.01], glow: 2.6 });
        b.pop();
      }
      b.add(new T.CylinderGeometry(w * 0.5, w * 1.02, 0.3, 4), ['#a8382c', '#3f7a5a', '#4a5f8f', '#8a4a2a'][v], {
        p: [0, y + 0.87, 0],
        r: [0, PI / 4, 0],
        top: '#d8663f',
      });
      for (let q = 0; q < 4; q++) {
        const a = (q * PI) / 2 + PI / 4;
        b.ball(0.06, '#ffcf5c', { p: [Math.cos(a) * w * 1.02, y + 0.78, Math.sin(a) * w * 1.02], det: 1 });
      }
    }
    b.cyl(0.03, 0.06, 0.7, '#ffcf5c', { p: [0, 3.45, 0], seg: 8 });
    b.ball(0.09, '#ffcf5c', { p: [0, 3.6, 0], det: 1 });
  },
  { light: [0, 1.2, 1.9] },
);

def(
  'house',
  'gazebo',
  'Chòi nghỉ',
  1.1,
  (b, v) => {
    roundBase(b, 1.05, '#b9ada6');
    V(6, (i, a) => {
      b.cyl(0.055, 0.06, 1.35, '#f3ebdf', { p: [Math.cos(a) * 0.88, 0.8, Math.sin(a) * 0.88], seg: 8 });
      if (i !== 1) {
        const c = ((i + 1) / 6) * PI * 2,
          P = [Math.cos(a) * 0.88, 0, Math.sin(a) * 0.88],
          Q = [Math.cos(c) * 0.88, 0, Math.sin(c) * 0.88];
        for (const y of [0.35, 0.55]) b.bar([P[0], y, P[2]], [Q[0], y, Q[2]], 0.03, '#f3ebdf');
      }
    });
    b.add(cone(1.25, 0.75, 6), ROOF[v][0], { p: [0, 1.83, 0], r: [0, PI / 6, 0], top: ROOF[v][1] });
    b.ball(0.09, '#ffcf5c', { p: [0, 2.24, 0], det: 1 });
    b.box(0.16, 0.2, 0.16, '#ffb743', { p: [0, 1.32, 0], glow: 5 });
  },
  { light: [0, 1.4, 0.2] },
);

def(
  'house',
  'treehouse',
  'Nhà trên cây',
  1.1,
  (b, v) => {
    b.cyl(0.24, 0.36, 2.0, '#7a5434', { p: [0, 0.8, 0], seg: 12 });
    bx(b, 1.7, 0.1, 1.5, W3, [0, 1.62, 0.1]);
    bx(b, 1.05, 0.85, 0.95, '#b98253', [0, 2.08, 0]);
    gable(b, 1.15, 1.05, 0.5, 2.5, ROOF[v][0], 0.2);
    door(b, -0.2, 1.68, 0.49, 0.32, 0.58);
    win(b, 0.3, 2.12, 0.5, 0.24, 0.28);
    for (const [x, y, z, s] of [
      [-0.75, 2.75, -0.35, 0.55],
      [0.8, 2.6, -0.3, 0.5],
      [0, 3.15, -0.5, 0.6],
    ])
      b.add(new T.IcosahedronGeometry(1, 2), '#4a8a34', {
        p: [x, y, z],
        s: [s, s * 0.8, s],
        top: '#a3c94c',
        sway0: 0.02,
      });
    for (const x of [-0.65, -0.42]) b.bar([x, 1.62, 0.85], [x, -0.05, 1.15], 0.025, W1);
    V(8, i => b.bar([-0.65, 1.45 - i * 0.19, 0.88 + i * 0.033], [-0.42, 1.45 - i * 0.19, 0.88 + i * 0.033], 0.02, W2));
  },
  { light: [0, 2.1, 1.3] },
);

def('house', 'stall', 'Quầy hàng', 0.8, (b, v) => {
  bx(b, 1.4, 0.6, 0.6, W2, [0, 0.28, 0]);
  bx(b, 1.5, 0.07, 0.72, W3, [0, 0.62, 0]);
  for (const x of [-0.7, 0.7]) for (const z of [-0.32, 0.32]) b.cyl(0.035, 0.035, 1.6, W1, { p: [x, 0.75, z], seg: 6 });
  const c = ['#e2463a', '#3f8fc4', '#4f9a5a', '#e8963a'][v];
  V(8, i => {
    b.box(0.2, 0.04, 0.95, i % 2 ? '#fff6ea' : c, { p: [i * 0.2 - 0.7, 1.6, 0.05], r: [0.25, 0, 0] });
    b.add(new T.CylinderGeometry(0.1, 0.1, 0.04, 10, 1, false, 0, PI), i % 2 ? '#fff6ea' : c, {
      p: [i * 0.2 - 0.7, 1.48, 0.51],
      r: [PI / 2, PI / 2, 0],
    });
  });
  const r = rng(v);
  V(3, i => {
    bx(b, 0.38, 0.1, 0.4, '#8a5a34', [i * 0.45 - 0.45, 0.7, 0]);
    V(8, () =>
      b.ball(0.06, ['#e23b30', '#ff9a1f', '#8cc04a'][i], {
        p: [i * 0.45 - 0.45 + (r() - 0.5) * 0.28, 0.78, (r() - 0.5) * 0.28],
        det: 1,
      }),
    );
  });
});

def(
  'house',
  'tower',
  'Tháp đồng hồ',
  0.9,
  (b, v) => {
    base(b, 1.35, 1.35);
    bx(b, 1.1, 3.1, 1.1, '#d8b08a', [0, 1.6, 0], { top: '#ecc9a4' });
    for (const y of [0.35, 2.0, 3.1]) bx(b, 1.22, 0.12, 1.22, '#f6efe4', [0, y, 0]);
    for (let q = 0; q < 4; q++) {
      b.push([0, 2.55, 0], [0, (q * PI) / 2, 0]);
      b.add(new T.CylinderGeometry(0.38, 0.38, 0.06, 24), '#fffaf0', { p: [0, 0, 0.56], r: [PI / 2, 0, 0], glow: 1.1 });
      b.add(tor(0.38, 0.035, 6, 26), '#8a5a34', { p: [0, 0, 0.59] });
      b.box(0.03, 0.26, 0.02, '#2a2f45', { p: [0, 0.1, 0.61] });
      b.box(0.2, 0.03, 0.02, '#2a2f45', { p: [0.08, 0, 0.61] });
      b.pop();
    }
    b.add(cone(0.95, 1.1, 4), ROOF[v][0], { p: [0, 3.7, 0], r: [0, PI / 4, 0], top: ROOF[v][1] });
    b.ball(0.08, '#ffcf5c', { p: [0, 4.3, 0], det: 1 });
    door(b, 0, 0.1, 0.56, 0.42, 0.8);
  },
  { light: [0, 1.4, 1.5] },
);

def(
  'house',
  'tubehouse',
  'Nhà ống phố',
  1,
  (b, v) => {
    flat(b, 1.15, 1.8, 3.2, pick(v, '#f5d98a', '#a8d5c8', '#f0b8a0', '#c8d0ee'));
    bx(b, 0.9, 0.72, 0.06, '#6b7a8a', [0, 0.5, 0.92]);
    V(5, i => b.box(0.86, 0.02, 0.02, '#94a4b4', { p: [0, 0.24 + i * 0.13, 0.96] }));
    awning(b, 1.15, 0.98, 0.9, pick(v, RED, BLUE, GREEN, '#e8963a'), 6);
    for (const y of [1.7, 2.6]) {
      win(b, -0.22, y, 0.91, 0.28, 0.5);
      win(b, 0.25, y, 0.91, 0.28, 0.5);
      bx(b, 1.1, 0.06, 0.32, CREAM, [0, y - 0.42, 1.02]);
      V(7, i => b.cyl(0.012, 0.012, 0.24, IRON, { p: [i * 0.17 - 0.51, y - 0.28, 1.15], seg: 4 }));
      b.box(1.06, 0.02, 0.02, IRON, { p: [0, y - 0.16, 1.15] });
    }
    bx(b, 1.25, 0.1, 1.9, CREAM, [0, 3.32, 0]);
    bx(b, 0.6, 0.5, 0.6, '#e8e0d4', [0, 3.6, -0.45]);
    b.cyl(0.2, 0.2, 0.4, '#c8d2de', { p: [0.3, 3.62, 0.2], r: [0, 0, HP], seg: 14 });
  },
  { light: [0, 1, 1.6] },
);

def(
  'house',
  'shop',
  'Tiệm tạp hóa',
  1.2,
  (b, v) => {
    flat(b, 2, 1.5, 1.35, pick(v, CREAM, '#ffe2b8', '#e2eef5', '#f5dfe4'));
    for (const x of [-0.55, 0.55]) b.box(0.7, 0.7, 0.05, WIN, { p: [x, 0.62, 0.76], glow: 1.8 });
    door(b, 0, 0.12, 0.76, 0.36, 0.82, W1);
    awning(b, 2.1, 1.22, 0.74, pick(v, RED, GREEN, BLUE, '#d05a98'), 10);
    bx(b, 1.5, 0.38, 0.12, pick(v, '#b8321f', '#2f7a4a', '#2f6fa0', '#a8407a'), [0, 1.66, 0.7]);
    V(5, i => b.box(0.16, 0.16, 0.03, '#fff3c8', { p: [i * 0.26 - 0.52, 1.66, 0.77], glow: 2 }));
    bx(b, 2.1, 0.08, 1.6, '#c9beb8', [0, 1.5, 0]);
    const r = rng(v);
    V(10, i =>
      b.ball(0.06, BL[i % 5], { p: [((i % 5) - 2) * 0.1 - 0.6, 0.24 + r() * 0.04, 0.98 + (i > 4 ? 0.1 : 0)], det: 1 }),
    );
    bx(b, 0.6, 0.16, 0.3, W2, [-0.6, 0.12, 1.02]);
  },
  { light: [0, 0.9, 1.5] },
);

def(
  'house',
  'cafe',
  'Quán cà phê',
  1.3,
  (b, v) => {
    flat(b, 1.9, 1.5, 1.4, pick(v, '#6b4a3a', '#3f5a4a', '#8a5a6a', '#4a5a7a'));
    b.box(1.0, 0.72, 0.05, WIN, { p: [0.3, 0.72, 0.76], glow: 2 });
    door(b, -0.55, 0.12, 0.76, 0.4, 0.86, CREAM);
    awning(b, 1.9, 1.28, 0.74, pick(v, '#c98a4a', '#e8c06a', '#ff9fb8', '#9fd0e8'), 9);
    bx(b, 2.05, 0.1, 1.65, '#e8dccb', [0, 1.55, 0]);
    b.push([0.45, 1.95, 0.3]);
    b.cyl(0.24, 0.17, 0.4, '#ffffff', { p: [0, 0, 0], seg: 18 });
    b.cyl(0.2, 0.2, 0.02, '#5b3a24', { p: [0, 0.2, 0], seg: 18 });
    b.add(tor(0.12, 0.035, 6, 14), '#ffffff', { p: [0.27, 0, 0] });
    b.pop();
    for (const x of [0.1, 0.75]) {
      b.cyl(0.2, 0.2, 0.03, W3, { p: [x, 0.42, 1.25], seg: 14 });
      b.cyl(0.025, 0.025, 0.45, IRON, { p: [x, 0.2, 1.25], seg: 6 });
      b.cyl(0.04, 0.035, 0.07, '#ffffff', { p: [x, 0.47, 1.25], seg: 8 });
    }
  },
  { light: [0.2, 0.9, 1.4], smoke: [0.45, 2.25, 0.3] },
);

def(
  'house',
  'school',
  'Trường học',
  2,
  (b, v) => {
    flat(b, 3.6, 1.5, 1.7, pick(v, '#f5d078', '#f2e0c0', '#e8b8a0', '#c5dce8'));
    for (const x of [-1.45, -1, -0.55, 0.55, 1, 1.45]) for (const y of [0.55, 1.35]) win(b, x, y, 0.76, 0.26, 0.38);
    bx(b, 0.9, 2.3, 0.4, CREAM, [0, 1.25, 0.68]);
    door(b, 0, 0.12, 0.89, 0.5, 0.8, '#8a3526');
    disc(b, 0.22, 0.04, '#fffdf5', [0, 1.95, 0.89], { glow: 1 });
    b.box(0.02, 0.15, 0.02, '#2a2f45', { p: [0, 2.01, 0.92] });
    b.box(0.11, 0.02, 0.02, '#2a2f45', { p: [0.04, 1.95, 0.92] });
    b.add(new T.CylinderGeometry(0.35, 0.7, 0.35, 4), ROOF[v][0], {
      p: [0, 2.55, 0.68],
      r: [0, PI / 4, 0],
      s: [1, 1, 0.7],
    });
    bx(b, 3.75, 0.12, 1.65, ROOF[v][1], [0, 1.86, 0]);
    b.cyl(0.02, 0.025, 1.1, S2, { p: [0, 3.1, 0.68], seg: 6 });
    b.box(0.36, 0.24, 0.02, '#e2382c', { p: [0.19, 3.5, 0.68] });
    b.add(star(0.075, 0.03, 5, 0.01), '#ffde4a', { p: [0.19, 3.5, 0.69] });
  },
  { oval: [2, 0.95], light: [0, 1, 1.8] },
);

def(
  'house',
  'clinic',
  'Trạm y tế',
  1.4,
  (b, v) => {
    flat(b, 2.3, 1.5, 1.5, '#f6fafc');
    bx(b, 2.4, 0.1, 1.6, '#7fc4d8', [0, 1.64, 0]);
    for (const x of [-0.8, 0.8]) for (const y of [0.55, 1.2]) win(b, x, y, 0.76, 0.34, 0.3);
    b.box(0.7, 0.85, 0.05, GLASS, { p: [0, 0.55, 0.76], glow: 1 });
    bx(b, 1, 0.08, 0.5, '#7fc4d8', [0, 1.06, 0.95]);
    bx(b, 0.56, 0.56, 0.1, '#ffffff', [0, 1.98, 0.55]);
    b.box(0.4, 0.13, 0.03, '#e2382c', { p: [0, 1.98, 0.62], glow: 1.5 });
    b.box(0.13, 0.4, 0.03, '#e2382c', { p: [0, 1.98, 0.62], glow: 1.5 });
  },
  { v: 1, light: [0, 0.9, 1.4] },
);

def(
  'house',
  'church',
  'Nhà thờ',
  1.5,
  (b, v) => {
    base(b, 1.9, 2.6);
    const c = pick(v, '#fbf4ea', '#e8c8a0', '#d8d5dc', '#f5dfe0');
    bx(b, 1.6, 1.5, 2.2, c, [0, 0.85, -0.1]);
    b.push([0, 0, -0.1], [0, HP, 0]);
    const g = gable(b, 2.2, 1.6, 0.95, 1.6, ROOF[v][0], 0.14);
    attic(b, g, 2.2, 1.6, c);
    b.pop();
    bx(b, 0.8, 3, 0.7, c, [0, 1.6, 1.0]);
    b.add(cone(0.62, 1.35, 4), ROOF[v][0], { p: [0, 3.75, 1.0], r: [0, PI / 4, 0], top: ROOF[v][1] });
    b.box(0.05, 0.42, 0.05, GOLD, { p: [0, 4.6, 1.0] });
    b.box(0.24, 0.05, 0.05, GOLD, { p: [0, 4.66, 1.0] });
    door(b, 0, 0.12, 1.36, 0.44, 0.8);
    disc(b, 0.2, 0.04, '#ff9fc0', [0, 1.75, 1.36], { glow: 2 });
    disc(b, 0.1, 0.05, '#8fd0ff', [0, 1.75, 1.36], { glow: 2 });
    b.box(0.34, 0.5, 0.05, '#4a3a34', { p: [0, 2.6, 1.34] });
    b.ball(0.12, GOLD, { p: [0, 2.55, 1.36], det: 2 });
    for (const s of [-1, 1])
      for (const z of [-0.85, -0.3, 0.25])
        b.box(0.04, 0.6, 0.24, pick(Math.round(z * 9 + 9), '#8fd0ff', '#ffc86a', '#ff9fc0'), {
          p: [s * 0.81, 0.95, z],
          glow: 2,
        });
  },
  { oval: [1.45, 1.1], light: [0, 1.1, 2.1] },
);

def(
  'house',
  'onepillar',
  'Chùa Một Cột',
  1.1,
  (b, v) => {
    b.cyl(0.24, 0.28, 1.5, '#b0a59c', { p: [0, 0.5, 0], seg: 14 });
    for (const q of [0, 1, 2, 3]) {
      b.push([0, 0, 0], [0, q * HP + PI / 4, 0]);
      b.bar([0.2, 0.7, 0], [0.85, 1.25, 0], 0.05, W1);
      b.pop();
    }
    bx(b, 1.5, 0.1, 1.5, W2, [0, 1.3, 0]);
    bx(b, 0.95, 0.7, 0.95, '#a8432c', [0, 1.7, 0]);
    for (const x of [-0.6, 0.6])
      for (const z of [-0.6, 0.6]) b.cyl(0.04, 0.04, 0.75, '#7a2f1f', { p: [x, 1.7, z], seg: 7 });
    for (let q = 0; q < 4; q++) {
      b.push([0, 0, 0], [0, q * HP, 0]);
      b.box(0.3, 0.4, 0.04, WIN, { p: [0, 1.7, 0.48], glow: 2.4 });
      b.bar([-0.68, 1.52, 0.68], [0.68, 1.52, 0.68], 0.022, W1);
      b.pop();
    }
    b.add(new T.CylinderGeometry(0.2, 1.3, 0.62, 4), '#8a3a26', { p: [0, 2.35, 0], r: [0, PI / 4, 0], top: '#c2633a' });
    for (let q = 0; q < 4; q++) {
      const a = q * HP + PI / 4;
      b.add(cone(0.07, 0.3, 6), '#c2633a', { p: [Math.cos(a) * 1.3, 2.13, Math.sin(a) * 1.3], r: [0, -a, -0.9] });
    }
    bx(b, 0.5, 0.1, 0.1, GOLD, [0, 2.7, 0]);
    V(7, i => bx(b, 0.5, 0.07, 0.2, '#c3b8b4', [0, 1.18 - i * 0.19, 0.92 + i * 0.19]));
  },
  { v: 1, water: true, light: [0, 1.5, 1.2] },
);

def(
  'house',
  'rong',
  'Nhà rông',
  1.5,
  (b, v) => {
    for (const x of [-0.85, 0, 0.85])
      for (const z of [-0.5, 0.5]) b.cyl(0.07, 0.08, 1.6, W1, { p: [x, 0.2, z], seg: 8 });
    bx(b, 2.3, 0.1, 1.5, W3, [0, 0.95, 0.05]);
    bx(b, 1.8, 0.6, 1.05, '#b98a52', [0, 1.3, -0.05]);
    door(b, 0, 1, 0.48, 0.36, 0.5);
    const s = poly(
      [
        [-1.15, 0],
        [1.15, 0],
        [0.95, 2.5],
        [-0.95, 2.5],
      ],
      0.06,
    );
    for (const q of [-1, 1])
      b.add(s, pick(v, '#b8934a', '#a07a3a'), { p: [0, 1.5, q * 0.85 - 0.03], r: [-q * 0.32, 0, 0], top: '#dcc07a' });
    for (const x of [-1, 1])
      b.add(
        poly(
          [
            [-0.8, 0],
            [0.8, 0],
            [0, 2.35],
          ],
          0.05,
        ),
        '#a8803f',
        { p: [x * 0.98 - 0.025, 1.5, 0], r: [0, HP, 0] },
      );
    V(9, i => b.add(cone(0.05, 0.22, 4), '#e2563f', { p: [i * 0.24 - 0.96, 3.98, 0] }));
    V(6, i => bx(b, 0.5, 0.06, 0.15, W2, [0, 0.85 - i * 0.16, 0.9 + i * 0.13]));
  },
  { v: 2, light: [0, 1.2, 1.3] },
);

def(
  'house',
  'hut',
  'Lều tranh',
  0.9,
  (b, v) => {
    base(b, 1.4, 1.3, '#a08a6a');
    bx(b, 1.2, 0.8, 1.1, pick(v, '#d8b478', '#c9a068'), [0, 0.5, 0]);
    V(7, i => b.box(0.02, 0.8, 0.02, '#8a6238', { p: [i * 0.18 - 0.54, 0.5, 0.56] }));
    b.add(cone(1.15, 1.05, 16), '#b08a40', { p: [0, 1.38, 0], top: '#e8cc80', var: 0.05 });
    b.add(cone(1.22, 0.4, 16), '#a07a34', { p: [0, 1.02, 0], top: '#d0ac5a' });
    door(b, 0, 0.1, 0.56, 0.36, 0.66);
  },
  { v: 2, light: [0, 0.8, 1.2] },
);

def(
  'house',
  'villa',
  'Biệt thự hiện đại',
  1.8,
  (b, v) => {
    base(b, 3.1, 2.1, '#b8b4b8');
    bx(b, 2.0, 1.1, 1.7, '#f4f1ec', [-0.45, 0.65, 0]);
    bx(b, 2.3, 1.0, 1.4, pick(v, '#8a5a3c', '#4a5a6a', '#c9beb0', '#6a7a5a'), [0.3, 1.75, -0.1]);
    b.box(1.3, 0.85, 0.05, WIN, { p: [-0.45, 0.62, 0.86], glow: 1.8 });
    b.box(1.5, 0.62, 0.05, WIN, { p: [0.4, 1.78, 0.61], glow: 1.8 });
    for (const x of [-0.05, 0.85]) b.box(0.03, 0.64, 0.07, '#f4f1ec', { p: [x, 1.78, 0.62] });
    bx(b, 2.5, 0.1, 1.65, '#f4f1ec', [0.3, 2.3, -0.05]);
    for (const z of [-0.5, 0.5]) b.cyl(0.04, 0.04, 1.2, '#f4f1ec', { p: [1.3, 0.65, z], seg: 8 });
    bx(b, 1.0, 0.5, 0.2, '#6fae3c', [1.0, 0.3, 0.85], { q: 0.1 });
    V(3, i => b.box(0.6, 0.02, 0.3, '#2f4a7a', { p: [i * 0.65 - 0.35, 2.4, -0.1], r: [-0.25, 0, 0] }));
  },
  { oval: [1.7, 1.1], light: [0, 1, 1.7] },
);

def('house', 'flats', 'Chung cư', 1.4, (b, v) => {
  flat(b, 2, 1.6, 4.4, pick(v, '#f0c8a0', '#b8d5e0', '#f2e4c8', '#d0c8e0'));
  panes(b, 2, 1.6, 0.95, 7, 4);
  for (let j = 0; j < 7; j++) bx(b, 2.06, 0.04, 1.66, '#ffffff', [0, 0.68 + j * 0.52, 0]);
  bx(b, 2.15, 0.12, 1.75, CREAM, [0, 4.54, 0]);
  b.box(0.6, 0.5, 0.06, GLASS, { p: [0, 0.38, 0.81], glow: 1.5 });
  bx(b, 0.9, 0.07, 0.4, pick(v, RED, BLUE, GREEN, '#8a63d2'), [0, 0.68, 0.95]);
  b.cyl(0.24, 0.24, 0.5, '#c8d2de', { p: [-0.5, 4.85, -0.2], seg: 14 });
  b.cyl(0.015, 0.015, 0.8, IRON, { p: [0.6, 5, 0.1], seg: 5 });
});

def('house', 'sky', 'Tòa nhà cao tầng', 1.3, (b, v) => {
  const c = pick(v, '#5f8fb8', '#4a5f8a', '#7a8a9a', '#5aa098');
  base(b, 2, 2, '#9a94a0');
  bx(b, 1.8, 1.2, 1.8, c, [0, 0.7, 0]);
  bx(b, 1.45, 3.4, 1.45, c, [0, 3, 0], { top: '#cfe6f2' });
  bx(b, 1.0, 1.1, 1.0, c, [0, 5.2, 0], { top: '#e8f6ff' });
  panes(b, 1.8, 1.8, 0.5, 2, 5, { w: 0.22, h: 0.3 });
  panes(b, 1.45, 1.45, 1.7, 7, 4, { w: 0.24, h: 0.32, s: 0.44 });
  panes(b, 1, 1, 5.0, 2, 3, { w: 0.2, h: 0.3, s: 0.44 });
  b.cyl(0.02, 0.05, 1.1, '#d5dce8', { p: [0, 6.3, 0], seg: 6 });
  b.ball(0.06, '#ff5a4d', { p: [0, 6.88, 0], det: 1, glow: 6 });
});

def(
  'house',
  'factory',
  'Nhà xưởng',
  1.7,
  (b, v) => {
    flat(b, 2.6, 1.7, 1.3, pick(v, '#b87a5a', '#8a96a4', '#c9b088'));
    V(3, i =>
      b.add(
        poly(
          [
            [-0.43, 0],
            [0.43, 0],
            [-0.43, 0.5],
          ],
          1.7,
        ),
        '#7a6f78',
        { p: [i * 0.86 - 0.86, 1.4, -0.85] },
      ),
    );
    V(4, i => win(b, i * 0.6 - 0.9, 0.8, 0.86, 0.36, 0.36));
    b.box(0.6, 0.6, 0.06, '#6b7a8a', { p: [0.9, 0.4, 0.87] });
    for (const [x, h] of [
      [-1, 2.6],
      [-0.6, 2.2],
    ]) {
      b.cyl(0.13, 0.17, h, '#c9b8b0', { p: [x, h / 2 + 0.3, -0.6], seg: 12 });
      b.cyl(0.14, 0.14, 0.14, RED, { p: [x, h + 0.1, -0.6], seg: 12 });
    }
  },
  { v: 3, oval: [1.5, 1], light: [0, 1, 1.6], smoke: [-1, 3, -0.6] },
);

def(
  'house',
  'silo',
  'Tháp chứa thóc',
  0.7,
  (b, v) => {
    roundBase(b, 0.62);
    b.cyl(0.55, 0.55, 2.3, pick(v, '#c8ced8', '#b8402f'), { p: [0, 1.2, 0], seg: 22, top: '#eef2f6' });
    V(5, i => b.add(tor(0.555, 0.02, 5, 26), '#8a94a4', { p: [0, 0.4 + i * 0.45, 0], r: [HP, 0, 0] }));
    b.add(dome(0.57), pick(v, '#8a94a4', '#f4f1ec'), { p: [0, 2.34, 0], s: [1, 0.8, 1] });
    V(9, i => b.bar([-0.1, 0.25 + i * 0.24, 0.58], [0.1, 0.25 + i * 0.24, 0.58], 0.014, IRON));
  },
  { v: 2 },
);

def(
  'house',
  'watertower',
  'Tháp nước',
  0.8,
  (b, v) => {
    V(4, (i, a) =>
      b.bar(
        [Math.cos(a + 0.785) * 0.62, -0.1, Math.sin(a + 0.785) * 0.62],
        [Math.cos(a + 0.785) * 0.42, 2.1, Math.sin(a + 0.785) * 0.42],
        0.05,
        W1,
      ),
    );
    for (const y of [0.7, 1.4])
      V(4, (i, a) => {
        const k = 0.6 - y * 0.09,
          c = a + 0.785,
          d = c + HP;
        b.bar([Math.cos(c) * k, y, Math.sin(c) * k], [Math.cos(d) * k, y, Math.sin(d) * k], 0.025, W2);
      });
    b.cyl(0.62, 0.62, 0.08, W1, { p: [0, 2.12, 0], seg: 20 });
    b.cyl(0.55, 0.55, 0.95, pick(v, '#b98253', '#8fb8cc'), { p: [0, 2.62, 0], seg: 20 });
    for (const y of [2.35, 2.85]) b.add(tor(0.56, 0.02, 5, 26), IRON, { p: [0, y, 0], r: [HP, 0, 0] });
    b.add(cone(0.68, 0.5, 20), pick(v, '#7d4a3e', BLUE), { p: [0, 3.34, 0] });
  },
  { v: 2 },
);

def(
  'house',
  'observatory',
  'Đài thiên văn',
  1.1,
  (b, v) => {
    roundBase(b, 1.05);
    b.cyl(0.95, 1, 1.1, '#f4f1ec', { p: [0, 0.65, 0], seg: 28 });
    b.add(dome(0.98, 28, 14), pick(v, '#5f7fa8', '#8a9aa8'), { p: [0, 1.2, 0], top: '#d5e2ee' });
    b.push([0, 1.2, 0], [-0.75, 0.3, 0]);
    b.box(0.34, 0.1, 0.95, '#1d2740', { p: [0, 0.72, 0.3], r: [0.35, 0, 0] });
    b.pop();
    b.push([0.22, 1.85, 0.62], [0.85, 0.3, 0]);
    b.add(new T.CylinderGeometry(0.13, 0.16, 0.8, 16), '#ffffff', {});
    b.add(new T.CylinderGeometry(0.15, 0.15, 0.08, 16), GOLD, { p: [0, 0.4, 0] });
    b.pop();
    door(b, 0, 0.12, 0.96, 0.4, 0.72, '#4a6a8a');
  },
  { v: 2, light: [0, 1, 1.5] },
);

def(
  'house',
  'watch',
  'Chòi canh',
  0.8,
  (b, v) => {
    for (const x of [-0.45, 0.45])
      for (const z of [-0.45, 0.45]) b.bar([x * 1.25, -0.1, z * 1.25], [x, 2, z], 0.055, W1);
    for (const s of [-1, 1]) {
      b.bar([-0.52, 0.4, s * 0.52], [0.48, 1.6, s * 0.47], 0.03, W2);
      b.bar([s * 0.52, 0.4, -0.52], [s * 0.47, 1.6, 0.48], 0.03, W2);
    }
    bx(b, 1.25, 0.1, 1.25, W3, [0, 2.03, 0]);
    for (let q = 0; q < 4; q++) {
      b.push([0, 0, 0], [0, q * HP, 0]);
      bx(b, 1.2, 0.36, 0.06, W2, [0, 2.26, 0.58]);
      b.pop();
    }
    for (const x of [-0.55, 0.55]) for (const z of [-0.55, 0.55]) bx(b, 0.07, 1.0, 0.07, W1, [x, 2.55, z]);
    b.add(cone(1.05, 0.6, 4), pick(v, '#b8934a', ROOF[0][0], ROOF[1][0]), { p: [0, 3.33, 0], r: [0, PI / 4, 0] });
    V(9, i => b.bar([-0.16, 0.1 + i * 0.21, 0.72 - i * 0.012], [0.16, 0.1 + i * 0.21, 0.72 - i * 0.012], 0.02, W3));
  },
  { v: 3 },
);

def(
  'house',
  'minilight',
  'Hải đăng nhỏ',
  0.7,
  (b, v) => {
    const c = pick(v, '#d8382f', BLUE, '#2f8a6a', '#e8963a');
    roundBase(b, 0.6, '#a59a9c');
    V(4, i =>
      b.cyl(0.44 - i * 0.05, 0.49 - i * 0.05, 0.58, i % 2 ? '#fbf6ef' : c, { p: [0, 0.44 + i * 0.58, 0], seg: 22 }),
    );
    b.cyl(0.46, 0.4, 0.08, IRON, { p: [0, 2.52, 0], seg: 22 });
    b.cyl(0.19, 0.19, 0.36, '#ffd27a', { p: [0, 2.75, 0], seg: 14, glow: 6 });
    V(6, (i, a) => b.cyl(0.018, 0.018, 0.36, IRON, { p: [Math.cos(a) * 0.24, 2.75, Math.sin(a) * 0.24], seg: 5 }));
    b.add(dome(0.32), c, { p: [0, 2.93, 0] });
    b.ball(0.05, GOLD, { p: [0, 3.28, 0], det: 1 });
    door(b, 0, 0.12, 0.47, 0.28, 0.5);
  },
  { water: true, light: [0, 2.75, 0.4] },
);

def('house', 'doghouse', 'Chuồng chó', 0.45, (b, v) => {
  bx(b, 0.7, 0.5, 0.75, pick(v, '#d8a45c', '#e8e0d4', '#8fb8cc', '#c98a7a'), [0, 0.26, 0]);
  b.push([0, 0, 0], [0, HP, 0]);
  const g = gable(b, 0.75, 0.7, 0.35, 0.5, ROOF[v][0], 0.1);
  attic(b, g, 0.75, 0.5, pick(v, '#d8a45c', '#e8e0d4', '#8fb8cc', '#c98a7a'));
  b.pop();
  b.box(0.3, 0.3, 0.02, '#2a1f1a', { p: [0, 0.2, 0.38] });
  disc(b, 0.15, 0.02, '#2a1f1a', [0, 0.35, 0.38]);
  b.cyl(0.12, 0.1, 0.08, RED, { p: [0.5, 0.04, 0.45], seg: 12 });
});

def(
  'house',
  'coop',
  'Chuồng gà',
  0.8,
  (b, v) => {
    for (const x of [-0.55, 0.55]) for (const z of [-0.35, 0.35]) bx(b, 0.07, 0.6, 0.07, W1, [x, 0.15, z]);
    bx(b, 1.25, 0.62, 0.85, pick(v, '#c9683c', '#8fae5a'), [0, 0.72, 0]);
    const g = gable(b, 1.25, 0.85, 0.42, 1.03, '#6a5a50', 0.14);
    attic(b, g, 1.25, 1.03, pick(v, '#c9683c', '#8fae5a'));
    b.box(0.26, 0.34, 0.03, '#2a1f1a', { p: [-0.3, 0.66, 0.43] });
    win(b, 0.3, 0.76, 0.43, 0.28, 0.24);
    b.box(0.26, 0.03, 0.75, W3, { p: [-0.3, 0.26, 0.74], r: [0.72, 0, 0] });
    V(5, i => b.box(0.26, 0.03, 0.03, W1, { p: [-0.3, 0.42 - i * 0.1, 0.6 + i * 0.1] }));
  },
  { v: 2 },
);

def(
  'house',
  'stable',
  'Chuồng ngựa',
  1.5,
  (b, v) => {
    base(b, 2.6, 1.5);
    bx(b, 2.5, 1.2, 0.1, W2, [0, 0.7, -0.6]);
    for (const x of [-1.2, 0, 1.2]) bx(b, 0.1, 1.2, 1.25, W2, [x, 0.7, 0]);
    for (const x of [-0.6, 0.6]) {
      bx(b, 1.1, 0.55, 0.07, W1, [x, 0.4, 0.58]);
      b.bar([x - 0.5, 0.2, 0.63], [x + 0.5, 0.62, 0.63], 0.03, CREAM, { square: true });
    }
    b.add(rbox(2.9, 0.1, 1.9, 0.03), ROOF[v][0], { p: [0, 1.5, 0.05], r: [0.22, 0, 0] });
    b.add(new T.CylinderGeometry(0.25, 0.25, 0.5, 14), '#e0b54c', { p: [0.6, 0.3, -0.2], r: [0, 0, HP] });
  },
  { oval: [1.5, 0.9] },
);

def(
  'house',
  'yurt',
  'Lều Mông Cổ',
  1.1,
  (b, v) => {
    const c = pick(v, RED, BLUE, GREEN, '#e8963a');
    roundBase(b, 1.02, '#b8a888');
    b.cyl(0.98, 0.98, 0.95, '#fbf4e4', { p: [0, 0.58, 0], seg: 26 });
    for (const y of [0.3, 0.92]) b.add(tor(0.985, 0.03, 5, 32), c, { p: [0, y, 0], r: [HP, 0, 0] });
    b.add(new T.CylinderGeometry(0.2, 1.1, 0.6, 26), '#f0e4cc', { p: [0, 1.34, 0], top: '#fffaf0' });
    b.cyl(0.2, 0.22, 0.12, c, { p: [0, 1.68, 0], seg: 16 });
    door(b, 0, 0.12, 0.96, 0.42, 0.7, c);
  },
  { light: [0, 0.9, 1.5], smoke: [0, 1.9, 0] },
);

def(
  'house',
  'wizard',
  'Tháp phù thủy',
  1,
  (b, v) => {
    roundBase(b, 0.85, '#7a7488');
    b.cyl(0.6, 0.75, 2.6, '#9a92a8', { p: [0, 1.35, 0], seg: 18, var: 0.05 });
    b.cyl(0.85, 0.6, 0.35, '#8a7f98', { p: [0, 2.8, 0], seg: 18 });
    b.cyl(0.85, 0.85, 0.7, '#b0a8bc', { p: [0, 3.3, 0], seg: 18 });
    const c = pick(v, '#5a3fa0', '#2f5f9a', '#8a2f5a', '#2f7a6a');
    b.push([0, 3.6, 0], [0, 0, 0.06]);
    b.add(cone(1.1, 1.7, 18), c, { p: [0, 0.85, 0], top: '#c0a8f0' });
    b.ball(0.1, GOLD, { p: [0, 1.75, 0], det: 2, glow: 4 });
    b.pop();
    V(5, (i, a) =>
      b.box(0.2, 0.34, 0.05, '#c9a0ff', { p: [Math.sin(a) * 0.85, 3.3, Math.cos(a) * 0.85], r: [0, a, 0], glow: 3 }),
    );
    win(b, 0.3, 1.7, 0.62, 0.2, 0.34, 0.4);
    door(b, 0, 0.12, 0.72, 0.4, 0.76, c);
  },
  { light: [0, 3.3, 1.2] },
);

def(
  'house',
  'temple',
  'Đền thờ cổ',
  1.6,
  (b, v) => {
    V(3, i => bx(b, 2.8 - i * 0.2, 0.16, 2 - i * 0.2, '#ddd2c4', [0, 0.02 + i * 0.14, 0]));
    b.add(rbox(2.6, 0.8, 1.8, 0.03), '#c9bdae', { p: [0, -0.3, 0] });
    for (const x of [-1, -0.5, 0, 0.5, 1])
      for (const z of [-0.6, 0.6]) {
        b.cyl(0.1, 0.12, 1.4, '#f4ece0', { p: [x, 1.08, z], seg: 12 });
        bx(b, 0.28, 0.08, 0.28, '#e8dccb', [x, 1.8, z]);
      }
    bx(b, 2.5, 0.18, 1.65, '#ece0d0', [0, 1.92, 0]);
    b.push([0, 0, 0], [0, HP, 0]);
    const g = poly(
      [
        [-1.28, 0],
        [1.28, 0],
        [0, 0.62],
      ],
      1.65,
    );
    b.pop();
    b.add(g, '#ddd0be', { p: [0, 2.0, -0.825], top: '#f8f0e4' });
    bx(b, 1.6, 1.2, 0.8, '#d5c8b8', [0, 1, 0]);
  },
  { v: 1, oval: [1.6, 1.1], light: [0, 1, 1.4] },
);

def(
  'house',
  'container',
  'Nhà container',
  1.2,
  (b, v) => {
    const c = pick(v, '#e8963a', BLUE, GREEN, '#c94b5a'),
      d = pick(v, '#4a8ab0', '#e8b03a', '#e0e0e0', '#5a6a8a');
    base(b, 2.2, 1.1);
    bx(b, 2.1, 0.85, 0.95, c, [0, 0.58, 0]);
    b.push([0.25, 1.46, 0], [0, 0.35, 0]);
    bx(b, 2.1, 0.85, 0.95, d, [0, 0, 0]);
    V(9, i => b.box(0.04, 0.75, 0.02, d, { p: [i * 0.22 - 0.9, 0, 0.485] }));
    b.box(0.8, 0.5, 0.04, WIN, { p: [-0.2, 0, 0.49], glow: 2 });
    b.pop();
    b.box(0.9, 0.5, 0.04, WIN, { p: [0.4, 0.6, 0.49], glow: 2 });
    door(b, -0.6, 0.18, 0.48, 0.36, 0.68, CREAM);
  },
  { light: [0, 0.9, 1.3] },
);

def(
  'house',
  'bungalow',
  'Bungalow trên nước',
  1.3,
  (b, v) => {
    for (const x of [-0.85, 0.85]) for (const z of [-0.8, 0.8]) b.cyl(0.07, 0.08, 2.6, W1, { p: [x, -0.7, z], seg: 8 });
    bx(b, 2.1, 0.1, 2.0, W3, [0, 0.55, 0]);
    bx(b, 1.5, 0.85, 1.2, '#e8cfa0', [0, 1.02, -0.25]);
    b.add(cone(1.35, 0.95, 4), '#b08a40', { p: [0, 1.9, -0.25], r: [0, PI / 4, 0], top: '#e8cc80' });
    door(b, -0.3, 0.6, 0.36, 0.4, 0.7);
    win(b, 0.35, 1.05, 0.36, 0.4, 0.4);
    for (const x of [-1, 1]) b.bar([x, 0.85, 0.95], [x, 0.85, -0.95], 0.025, W2);
    b.bar([-1, 0.85, 0.95], [0.3, 0.85, 0.95], 0.025, W2);
    for (const x of [-1, -0.35, 0.3]) bx(b, 0.06, 0.35, 0.06, W1, [x, 0.72, 0.95]);
    V(4, i => bx(b, 0.5, 0.05, 0.14, W2, [0.65, 0.42 - i * 0.18, 1.08 + i * 0.12]));
  },
  { water: true, v: 1, light: [0, 1, 1.2] },
);
