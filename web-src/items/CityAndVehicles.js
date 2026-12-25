// Phố và xe
import * as T from 'three';
import { WIN } from '../world/Props.js';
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
  RUB,
  S2,
  V,
  W1,
  W2,
  W3,
  awning,
  bx,
  caps,
  cone,
  disc,
  dome,
  pick,
  poly,
  sph,
  tor,
  wheel,
} from './ModelKit.js';

const lights = (b, x, y, z) => {
  for (const s of [-1, 1]) {
    b.ball(0.055, '#fff0b8', { p: [x, y, s * z], det: 1, glow: 5 });
    b.ball(0.05, '#ff4a3a', { p: [-x, y, s * z], det: 1, glow: 3 });
  }
};
function car(b, c, o = {}) {
  const { l = 1.5, w = 0.74, cab = 0.82, cx = -0.08, ch = 0.3 } = o;
  bx(b, l, 0.28, w, c, [0, 0.34, 0], { q: 0.11 });
  bx(b, cab, ch, w * 0.86, GLASS, [cx, 0.34 + 0.14 + ch / 2, 0], { q: 0.1 });
  bx(b, cab * 0.82, 0.07, w * 0.8, c, [cx, 0.5 + ch, 0], { q: 0.03 });
  for (const x of [-l * 0.31, l * 0.31]) for (const s of [-1, 1]) wheel(b, x, 0.18, s * w * 0.48);
  lights(b, l / 2 - 0.01, 0.36, w * 0.32);
}
// đường nhựa ghép ô 1x1, kéo để đặt thành hàng
const tarmac = (b, w = 1) => {
  b.add(new T.BoxGeometry(1.02, 0.5, w * 1.7), '#565b6a', { p: [0, -0.17, 0], top: '#656b7b' });
};

def('city', 'car', 'Ô tô', 0.7, (b, v) => car(b, pick(v, '#e2463a', '#3f8fc4', '#ffd23f', '#f4f1ec')), {
  oval: [0.8, 0.4],
});

def(
  'city',
  'taxi',
  'Taxi',
  0.7,
  (b, v) => {
    car(b, pick(v, '#ffce2e', '#2fa86a'));
    bx(b, 0.26, 0.1, 0.16, '#fff6c8', [-0.08, 0.92, 0], { glow: 4 });
    V(8, i => b.box(0.08, 0.06, 0.76, i % 2 ? '#22242e' : '#ffffff', { p: [i * 0.08 - 0.28, 0.36, 0] }));
  },
  { v: 2, oval: [0.8, 0.4] },
);

def(
  'city',
  'police',
  'Xe cảnh sát',
  0.7,
  (b, v) => {
    car(b, '#f4f6fa');
    b.box(0.7, 0.16, 0.76, '#2f5fb0', { p: [0, 0.34, 0] });
    b.box(0.12, 0.09, 0.22, '#ff3a3a', { p: [-0.08, 0.92, 0.13], glow: 6 });
    b.box(0.12, 0.09, 0.22, '#3a7aff', { p: [-0.08, 0.92, -0.13], glow: 6 });
  },
  { v: 1, oval: [0.8, 0.4] },
);

def(
  'city',
  'truck',
  'Xe tải',
  0.9,
  (b, v) => {
    bx(b, 2.1, 0.16, 0.72, IRON, [0, 0.28, 0]);
    bx(b, 1.35, 0.85, 0.82, pick(v, CREAM, '#8fc0d8', '#e8b87a', '#a8cc8a'), [-0.35, 0.78, 0]);
    bx(b, 0.55, 0.66, 0.78, pick(v, BLUE, RED, GREEN, '#e8963a'), [0.72, 0.64, 0], { q: 0.1 });
    b.box(0.05, 0.28, 0.62, GLASS, { p: [0.99, 0.78, 0] });
    for (const x of [-0.75, -0.4, 0.7]) for (const s of [-1, 1]) wheel(b, x, 0.19, s * 0.36, 0.18);
    lights(b, 1.0, 0.42, 0.28);
  },
  { oval: [1.1, 0.45] },
);

def(
  'city',
  'bus',
  'Xe buýt',
  1,
  (b, v) => {
    const c = pick(v, '#ffb42e', RED, BLUE, GREEN);
    bx(b, 2.5, 0.95, 0.82, c, [0, 0.72, 0], { q: 0.1 });
    for (const s of [-1, 1])
      V(5, i => b.box(0.36, 0.34, 0.03, '#ffe2a0', { p: [i * 0.44 - 0.88, 0.88, s * 0.41], glow: 1.8 }));
    b.box(0.03, 0.42, 0.66, GLASS, { p: [1.25, 0.85, 0] });
    b.box(2.42, 0.06, 0.84, CREAM, { p: [0, 0.56, 0] });
    for (const x of [-0.8, 0.8]) for (const s of [-1, 1]) wheel(b, x, 0.2, s * 0.38, 0.2);
    lights(b, 1.24, 0.42, 0.3);
  },
  { oval: [1.3, 0.5] },
);

def(
  'city',
  'firetruck',
  'Xe cứu hỏa',
  1,
  (b, v) => {
    bx(b, 2.3, 0.6, 0.8, '#d8322c', [0, 0.58, 0], { q: 0.07 });
    bx(b, 0.6, 0.45, 0.78, '#d8322c', [0.8, 0.98, 0], { q: 0.08 });
    b.box(0.05, 0.26, 0.62, GLASS, { p: [1.1, 1.0, 0] });
    b.box(2.32, 0.08, 0.82, '#ffffff', { p: [0, 0.5, 0] });
    b.push([-0.3, 1.05, 0], [0, 0, 0.1]);
    for (const z of [-0.13, 0.13]) b.bar([-0.95, 0, z], [0.95, 0, z], 0.025, '#e8ecf2');
    V(9, i => b.bar([i * 0.21 - 0.84, 0, -0.13], [i * 0.21 - 0.84, 0, 0.13], 0.016, '#e8ecf2'));
    b.pop();
    b.box(0.12, 0.1, 0.5, '#3a7aff', { p: [0.75, 1.25, 0], glow: 6 });
    for (const x of [-0.7, -0.3, 0.75]) for (const s of [-1, 1]) wheel(b, x, 0.2, s * 0.37, 0.2);
    lights(b, 1.13, 0.44, 0.3);
  },
  { v: 1, oval: [1.2, 0.5] },
);

def(
  'city',
  'moto',
  'Xe máy',
  0.45,
  (b, v) => {
    const c = pick(v, RED, BLUE, '#ffb42e', '#2f3a4a');
    for (const x of [-0.36, 0.36]) wheel(b, x, 0.17, 0, 0.17, 0.08);
    bx(b, 0.5, 0.16, 0.18, c, [-0.12, 0.36, 0], { q: 0.07 });
    bx(b, 0.46, 0.07, 0.18, '#2a2f3d', [-0.18, 0.48, 0], { q: 0.03 });
    b.bar([0.36, 0.2, 0], [0.24, 0.68, 0], 0.03, c);
    b.bar([0.24, 0.68, -0.17], [0.24, 0.68, 0.17], 0.02, '#2a2f3d');
    bx(b, 0.1, 0.3, 0.22, c, [0.24, 0.42, 0], { q: 0.04 });
    b.ball(0.06, '#fff0b8', { p: [0.31, 0.6, 0], det: 1, glow: 5 });
    b.box(0.2, 0.04, 0.18, '#2a2f3d', { p: [0.08, 0.22, 0] });
  },
  { oval: [0.55, 0.2] },
);

def(
  'city',
  'bike',
  'Xe đạp',
  0.45,
  (b, v) => {
    const c = pick(v, '#2f8a6a', RED, BLUE, '#d05a98');
    for (const x of [-0.34, 0.34]) {
      b.add(tor(0.2, 0.022, 6, 22), RUB, { p: [x, 0.22, 0] });
      V(6, (i, a) =>
        b.bar([x, 0.22, 0], [x + Math.cos(a) * 0.19, 0.22 + Math.sin(a) * 0.19, 0], 0.005, '#c8ced8', { seg: 4 }),
      );
    }
    for (const [p, q] of [
      [
        [-0.34, 0.22, 0],
        [-0.12, 0.5, 0],
      ],
      [
        [-0.12, 0.5, 0],
        [0.2, 0.48, 0],
      ],
      [
        [0.2, 0.48, 0],
        [0, 0.2, 0],
      ],
      [
        [0, 0.2, 0],
        [-0.12, 0.5, 0],
      ],
      [
        [0, 0.2, 0],
        [-0.34, 0.22, 0],
      ],
      [
        [0.34, 0.22, 0],
        [0.18, 0.62, 0],
      ],
    ])
      b.bar(p, q, 0.018, c);
    b.bar([0.18, 0.62, -0.13], [0.18, 0.62, 0.13], 0.014, IRON);
    bx(b, 0.18, 0.05, 0.1, '#3a2a20', [-0.13, 0.55, 0]);
    bx(b, 0.18, 0.13, 0.2, '#c98f4a', [0.34, 0.55, 0]);
    V(4, i => b.ball(0.045, BL[(i + v) % 5], { p: [0.3 + (i % 2) * 0.08, 0.64, i < 2 ? -0.05 : 0.05], det: 1 }));
  },
  { oval: [0.55, 0.2] },
);

def(
  'city',
  'cyclo',
  'Xích lô',
  0.6,
  (b, v) => {
    const c = pick(v, '#c23a2b', '#2f6fa0', '#2f7a4a', '#d8962a');
    for (const z of [-0.3, 0.3]) wheel(b, 0.35, 0.22, z, 0.22, 0.05);
    wheel(b, -0.6, 0.22, 0, 0.22, 0.05);
    bx(b, 0.5, 0.1, 0.55, c, [0.3, 0.4, 0]);
    bx(b, 0.1, 0.45, 0.55, c, [0.05, 0.62, 0], { q: 0.04 });
    b.box(0.45, 0.05, 0.5, '#ffd98a', { p: [0.32, 0.47, 0] });
    V(6, i => {
      const a = PI * 0.98 - i * 0.34;
      b.box(0.17, 0.035, 0.58, i % 2 ? CREAM : c, {
        p: [0.38 + Math.cos(a) * 0.38, 0.84 + Math.sin(a) * 0.34, 0],
        r: [0, 0, a + HP],
      });
    });
    b.bar([0.05, 0.35, 0], [-0.6, 0.24, 0], 0.025, IRON);
    b.bar([-0.4, 0.28, 0], [-0.42, 0.72, 0], 0.022, IRON);
    bx(b, 0.18, 0.05, 0.12, '#3a2a20', [-0.42, 0.75, 0]);
  },
  { oval: [0.7, 0.35] },
);

def(
  'city',
  'tractor',
  'Máy cày',
  0.8,
  (b, v) => {
    const c = pick(v, '#d8382f', '#3f8a3a', BLUE, '#e8a02e');
    bx(b, 0.85, 0.34, 0.42, c, [0.32, 0.55, 0], { q: 0.08 });
    bx(b, 0.5, 0.3, 0.5, c, [-0.32, 0.5, 0]);
    for (const x of [-0.52, -0.1])
      for (const z of [-0.22, 0.22]) b.cyl(0.02, 0.02, 0.6, IRON, { p: [x, 0.92, z], seg: 5 });
    bx(b, 0.62, 0.06, 0.62, c, [-0.3, 1.24, 0]);
    for (const s of [-1, 1]) {
      wheel(b, -0.35, 0.36, s * 0.38, 0.36, 0.18);
      wheel(b, 0.52, 0.2, s * 0.28, 0.2, 0.12);
    }
    b.cyl(0.03, 0.03, 0.4, IRON, { p: [0.5, 0.9, 0.1], seg: 7 });
    lights(b, 0.74, 0.55, 0.14);
  },
  { oval: [0.85, 0.5], smoke: [0.5, 1.2, 0.1] },
);

def(
  'city',
  'train',
  'Đầu tàu hỏa',
  0.9,
  (b, v) => {
    const c = pick(v, '#2f3a52', '#a82f2a', '#2f6a4a', '#3a5f9a');
    bx(b, 1.8, 0.16, 0.62, IRON, [0, 0.3, 0]);
    b.add(new T.CylinderGeometry(0.3, 0.3, 1.1, 20), c, { p: [0.3, 0.68, 0], r: [0, 0, HP] });
    for (const x of [0, 0.4, 0.8]) b.add(tor(0.305, 0.02, 5, 22), GOLD, { p: [x, 0.68, 0], r: [0, HP, 0] });
    bx(b, 0.62, 0.85, 0.7, c, [-0.55, 0.82, 0]);
    bx(b, 0.75, 0.08, 0.82, '#22283a', [-0.55, 1.28, 0]);
    for (const s of [-1, 1]) {
      b.box(0.3, 0.28, 0.03, WIN, { p: [-0.55, 0.98, s * 0.35], glow: 2.6 });
      for (const x of [-0.6, -0.15, 0.3, 0.68])
        disc(b, x < 0 ? 0.2 : 0.16, 0.06, '#c23a2b', [x, x < 0 ? 0.22 : 0.18, s * 0.32]);
    }
    b.cyl(0.13, 0.09, 0.36, '#22283a', { p: [0.65, 1.12, 0], seg: 14 });
    b.ball(0.1, GOLD, { p: [0.2, 1.0, 0], det: 2 });
    b.add(cone(0.3, 0.35, 4), RED, { p: [1.0, 0.2, 0], r: [0, 0, -HP], s: [0.6, 1, 1] });
    b.ball(0.09, '#fff0b8', { p: [0.88, 0.8, 0], det: 1, glow: 6 });
  },
  { oval: [1.05, 0.45], smoke: [0.65, 1.4, 0] },
);

def(
  'city',
  'wagon',
  'Toa tàu',
  0.9,
  (b, v) => {
    const c = pick(v, '#c94b35', '#3f7fb5', '#4f9070', '#e8a83a');
    bx(b, 1.7, 0.14, 0.6, IRON, [0, 0.3, 0]);
    bx(b, 1.6, 0.72, 0.72, c, [0, 0.74, 0], { q: 0.06 });
    bx(b, 1.7, 0.09, 0.8, CREAM, [0, 1.13, 0]);
    for (const s of [-1, 1]) {
      V(4, i => b.box(0.26, 0.28, 0.03, WIN, { p: [i * 0.37 - 0.55, 0.85, s * 0.36], glow: 2.4 }));
      for (const x of [-0.55, -0.2, 0.2, 0.55]) disc(b, 0.15, 0.06, '#6a7284', [x, 0.17, s * 0.3]);
    }
    b.bar([0.85, 0.3, 0], [1.05, 0.3, 0], 0.035, IRON);
  },
  { oval: [0.95, 0.42] },
);

def(
  'city',
  'foodtruck',
  'Xe đồ ăn',
  0.8,
  (b, v) => {
    const c = pick(v, '#ff9f4a', '#7fc4b8', '#ff9fb8', '#ffd23f');
    bx(b, 1.8, 0.95, 0.82, c, [0, 0.78, 0], { q: 0.1 });
    b.box(1.0, 0.42, 0.04, WIN, { p: [-0.2, 0.95, 0.41], glow: 2.4 });
    bx(b, 1.1, 0.05, 0.24, W3, [-0.2, 0.72, 0.52]);
    awning(b, 1.1, 1.2, 0.38, RED, 7);
    b.box(0.04, 0.36, 0.62, GLASS, { p: [0.9, 0.9, 0] });
    for (const x of [-0.55, 0.55]) for (const s of [-1, 1]) wheel(b, x, 0.2, s * 0.37, 0.2);
    b.push([-0.1, 1.42, 0], [0, 0, 0.2]);
    b.add(caps(0.1, 0.4), '#d8964a', { r: [0, 0, HP] });
    b.add(caps(0.07, 0.5), '#c23a2b', { p: [0, 0.06, 0], r: [0, 0, HP] });
    b.pop();
  },
  { oval: [0.95, 0.45], light: [-0.2, 0.9, 1] },
);

def(
  'city',
  'heli',
  'Trực thăng',
  0.9,
  (b, v) => {
    const c = pick(v, RED, BLUE, '#ffb42e', '#3f7a4a');
    b.add(sph(0.42), c, { p: [0.1, 0.62, 0], s: [1.35, 1, 1] });
    b.add(sph(0.36), GLASS, { p: [0.36, 0.68, 0], s: [1, 0.85, 0.95] });
    b.bar([-0.3, 0.7, 0], [-1.25, 0.85, 0], 0.08, c);
    bx(b, 0.2, 0.34, 0.04, c, [-1.25, 0.98, 0]);
    for (const s of [-1, 1]) {
      b.bar([-0.4, 0.08, s * 0.34], [0.65, 0.08, s * 0.34], 0.03, IRON);
      for (const x of [-0.15, 0.35]) b.bar([x, 0.1, s * 0.34], [x, 0.4, s * 0.2], 0.022, IRON);
    }
    b.cyl(0.04, 0.05, 0.22, IRON, { p: [0.05, 1.12, 0], seg: 8 });
  },
  {
    oval: [1.1, 0.5],
    part: {
      off: [0.05, 1.22, 0],
      ax: 'y',
      sp: 9,
      f: b => {
        for (const q of [0, 1]) {
          b.push([0, 0, 0], [0, q * HP, 0]);
          b.box(2.3, 0.025, 0.12, '#4a5368');
          b.pop();
        }
        b.cyl(0.07, 0.07, 0.07, IRON, {});
      },
    },
  },
);

def(
  'city',
  'plane',
  'Máy bay cánh quạt',
  1,
  (b, v) => {
    const c = pick(v, '#e2463a', '#ffb42e', BLUE, '#4fb08a');
    b.add(caps(0.24, 1.2), c, { r: [0, 0, HP], s: [1, 1, 1] });
    bx(b, 0.46, 0.05, 2.5, CREAM, [0.15, 0.28, 0]);
    bx(b, 0.46, 0.05, 2.3, CREAM, [0.15, -0.18, 0]);
    for (const z of [-0.9, -0.4, 0.4, 0.9]) b.cyl(0.015, 0.015, 0.46, W1, { p: [0.15, 0.05, z], seg: 5 });
    bx(b, 0.28, 0.04, 0.8, CREAM, [-0.78, 0.08, 0]);
    bx(b, 0.28, 0.36, 0.04, c, [-0.8, 0.28, 0]);
    b.ball(0.13, '#4a3a2c', { p: [-0.15, 0.3, 0], det: 2 });
    for (const s of [-1, 1]) wheel(b, 0.3, -0.42, s * 0.26, 0.1, 0.06);
  },
  {
    float: 0.2,
    lift: 2.4,
    water: true,
    oval: [1, 1],
    part: {
      off: [0.92, 0, 0],
      ax: 'x',
      sp: 12,
      f: b => {
        b.box(0.03, 0.95, 0.1, W1);
        b.ball(0.07, GOLD, { det: 1 });
      },
    },
  },
);

def(
  'city',
  'kayak',
  'Thuyền kayak',
  0.7,
  (b, v) => {
    const c = pick(v, '#ff8a2a', RED, '#2fa8c0', '#8cc04a');
    b.add(sph(1, 20, 10), c, { p: [0, 0.08, 0], s: [1.05, 0.16, 0.24] });
    b.add(sph(0.2, 12, 8), '#2a2f3d', { p: [0, 0.2, 0], s: [1.3, 0.4, 0.7] });
    b.bar([-0.1, 0.4, -0.6], [0.1, 0.4, 0.6], 0.018, W3);
    for (const s of [-1, 1]) b.add(sph(0.1, 8, 6), c, { p: [s * 0.11, 0.4, s * 0.66], s: [0.6, 0.15, 1.3] });
  },
  { water: true, bob: true, oval: [1.05, 0.35] },
);

def(
  'city',
  'basket',
  'Thuyền thúng',
  0.55,
  (b, v) => {
    b.add(new T.SphereGeometry(0.5, 22, 10, 0, PI * 2, HP, HP), '#9a6f3a', {
      p: [0, 0.32, 0],
      s: [1, 0.75, 1],
      top: '#c9984f',
    });
    b.add(tor(0.5, 0.045, 7, 26), '#d8a85c', { p: [0, 0.32, 0], r: [HP, 0, 0] });
    b.cyl(0.46, 0.4, 0.02, '#7a5428', { p: [0, 0.16, 0], seg: 20 });
    b.bar([0.1, 0.25, 0], [0.75, 0.55, 0.1], 0.022, W2);
    b.add(sph(0.09, 8, 6), W2, { p: [0.8, 0.57, 0.11], s: [1.2, 0.2, 0.7] });
  },
  { v: 1, water: true, bob: true },
);

def(
  'city',
  'yacht',
  'Du thuyền',
  1.4,
  (b, v) => {
    const c = pick(v, '#ffffff', '#2f4a7a');
    const hull = (k, d) => {
      const s = new T.Shape();
      s.moveTo(-1.5, -0.5 * k);
      s.lineTo(0.35, -0.52 * k);
      s.quadraticCurveTo(1.15, -0.42 * k, 1.6 * k, 0);
      s.quadraticCurveTo(1.15, 0.42 * k, 0.35, 0.52 * k);
      s.lineTo(-1.5, 0.5 * k);
      return new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 10 });
    };
    b.add(hull(0.9, 0.45), c, { p: [0, -0.12, 0], r: [-HP, 0, 0] });
    b.add(hull(1, 0.2), c, { p: [0, 0.3, 0], r: [-HP, 0, 0] });
    b.add(hull(0.95, 0.03), W3, { p: [0, 0.49, 0], r: [-HP, 0, 0] });
    b.add(hull(1.008, 0.05), v ? GOLD : '#3f8fc4', { p: [0, 0.36, 0], r: [-HP, 0, 0] });
    bx(b, 1.3, 0.42, 0.72, '#fdfdfd', [-0.35, 0.8, 0], { q: 0.1 });
    b.box(1.0, 0.18, 0.74, '#3a5a7a', { p: [-0.3, 0.84, 0], glow: 0.6 });
    bx(b, 0.8, 0.06, 0.7, '#fdfdfd', [-0.5, 1.24, 0]);
    for (const x of [-0.8, -0.2])
      for (const z of [-0.28, 0.28]) b.cyl(0.018, 0.018, 0.28, S2, { p: [x, 1.1, z], seg: 5 });
    b.box(0.3, 0.2, 0.015, RED, { p: [-1.5, 0.95, 0] });
    b.cyl(0.012, 0.012, 0.6, S2, { p: [-1.36, 0.8, 0], seg: 5 });
  },
  { v: 2, water: true, land: false, bob: true, oval: [1.6, 0.55] },
);

def(
  'city',
  'raft',
  'Bè gỗ',
  0.7,
  (b, v) => {
    V(6, i =>
      b.add(new T.CylinderGeometry(0.11, 0.11, 1.5, 9), i % 2 ? '#a8713f' : '#8f5c33', {
        p: [0, 0.08, i * 0.2 - 0.5],
        r: [0, 0, HP],
      }),
    );
    for (const x of [-0.5, 0.5]) b.bar([x, 0.2, -0.6], [x, 0.2, 0.6], 0.035, '#d8c08a');
    b.cyl(0.03, 0.035, 1.5, W1, { p: [0, 0.9, 0], seg: 7 });
    b.add(
      poly(
        [
          [0, 0],
          [0.75, 0.1],
          [0, 1.05],
        ],
        0.02,
      ),
      CREAM,
      { p: [0.03, 0.5, 0] },
    );
  },
  { v: 1, water: true, bob: true, oval: [0.8, 0.6] },
);

def(
  'city',
  'sub',
  'Tàu ngầm',
  0.9,
  (b, v) => {
    const c = pick(v, '#ffc72e', '#e2563f', '#4a8ab0');
    b.add(caps(0.38, 1.1), c, { p: [0, 0.12, 0], r: [0, 0, HP] });
    bx(b, 0.5, 0.4, 0.36, c, [0.05, 0.62, 0], { q: 0.12 });
    for (const x of [-0.45, 0, 0.45])
      for (const s of [-1, 1]) {
        disc(b, 0.13, 0.05, '#d5dae6', [x, 0.18, s * 0.36]);
        disc(b, 0.09, 0.07, '#ffe2a0', [x, 0.18, s * 0.36], { glow: 3 });
      }
    b.bar([0.1, 0.8, 0], [0.1, 1.15, 0], 0.035, IRON);
    b.bar([0.1, 1.15, 0], [0.27, 1.15, 0], 0.035, IRON);
    for (const q of [0, 1]) {
      b.push([-1.0, 0.12, 0], [q * HP, 0, 0]);
      b.box(0.05, 0.6, 0.12, IRON, {});
      b.pop();
    }
  },
  { v: 3, water: true, land: false, bob: true, oval: [1.1, 0.5] },
);

def('city', 'rocket', 'Tên lửa', 0.7, (b, v) => {
  const c = pick(v, RED, BLUE, '#e8963a', '#8a63d2');
  b.add(
    new T.LatheGeometry(
      [
        [0, 0.35],
        [0.3, 0.38],
        [0.4, 0.9],
        [0.4, 1.6],
        [0.28, 2.2],
        [0, 2.8],
      ].map(p => new T.Vector2(...p)),
      22,
    ),
    '#f4f6fa',
  );
  b.add(cone(0.29, 0.65, 22), c, { p: [0, 2.5, 0] });
  disc(b, 0.17, 0.06, '#c8ced8', [0, 1.6, 0.38]);
  disc(b, 0.12, 0.08, '#8fd8ff', [0, 1.6, 0.38], { glow: 2 });
  V(3, (i, a) => {
    b.push([0, 0, 0], [0, a, 0]);
    b.add(
      poly(
        [
          [0.3, 0.35],
          [0.75, -0.05],
          [0.75, 0.4],
          [0.38, 1.05],
        ],
        0.06,
      ),
      c,
      { p: [0, 0, -0.03] },
    );
    b.pop();
  });
  b.cyl(0.2, 0.28, 0.25, IRON, { p: [0, 0.25, 0], seg: 16 });
  b.cyl(0.75, 0.8, 0.25, '#8a909c', { p: [0, -0.05, 0], seg: 20 });
});

def(
  'city',
  'ufo',
  'Đĩa bay',
  0.8,
  (b, v) => {
    const c = pick(v, '#b8c2d2', '#8a9ad0');
    b.add(sph(0.85, 28, 10), c, { s: [1, 0.22, 1], top: '#eef2fa' });
    b.add(dome(0.4), '#a8f0d8', { p: [0, 0.1, 0], glow: 1.2 });
    b.ball(0.16, '#7fd05a', { p: [0, 0.22, 0], det: 2 });
    V(8, (i, a) =>
      b.ball(0.065, ['#ff6a5a', '#ffd24d', '#5fe08a', '#5fb8ff'][i % 4], {
        p: [Math.cos(a) * 0.68, -0.07, Math.sin(a) * 0.68],
        det: 1,
        glow: 6,
      }),
    );
    b.add(new T.CylinderGeometry(0.24, 0.6, 1.5, 18, 1, true), '#c8fff0', { p: [0, -0.95, 0], glow: 0.15 });
  },
  { v: 2, float: 0.16, lift: 1.5, water: true },
);

def(
  'city',
  'asphalt',
  'Đường nhựa',
  0.5,
  (b, v) => {
    tarmac(b);
    b.box(0.5, 0.02, 0.07, '#ffe08a', { p: [0, 0.085, 0] });
    for (const s of [-1, 1]) b.add(new T.BoxGeometry(1.02, 0.56, 0.14), '#c3b8b4', { p: [0, -0.16, s * 0.85] });
  },
  { v: 1, line: 1, flat: true },
);

def(
  'city',
  'cross',
  'Vạch sang đường',
  0.5,
  (b, v) => {
    tarmac(b);
    V(6, i => b.box(0.7, 0.02, 0.14, '#ffffff', { p: [0, 0.085, i * 0.27 - 0.675] }));
  },
  { v: 1, line: 1, flat: true },
);

def(
  'city',
  'junction',
  'Ngã tư',
  0.85,
  (b, v) => {
    b.add(new T.BoxGeometry(1.72, 0.5, 1.72), '#565b6a', { p: [0, -0.168, 0], top: '#656b7b' });
    for (let q = 0; q < 4; q++) {
      b.push([0, 0, 0], [0, q * HP, 0]);
      b.box(0.9, 0.02, 0.06, '#ffffff', { p: [0, 0.088, 0.76] });
      b.pop();
    }
  },
  { v: 1, flat: true },
);

def(
  'city',
  'rail',
  'Đường ray',
  0.5,
  (b, v) => {
    V(4, i => bx(b, 0.12, 0.14, 0.85, W1, [i * 0.25 - 0.375, 0, 0]));
    for (const z of [-0.28, 0.28]) b.box(1.02, 0.08, 0.06, '#a8b0c0', { p: [0, 0.1, z] });
  },
  { v: 1, line: 1, flat: true },
);

def(
  'city',
  'signal',
  'Đèn giao thông',
  0.3,
  (b, v) => {
    b.cyl(0.04, 0.05, 2, IRON, { p: [0, 0.85, 0], seg: 8 });
    bx(b, 0.24, 0.64, 0.2, '#22283a', [0, 2, 0.02]);
    V(3, i =>
      b.ball(0.075, ['#ff4a3a', '#ffc93c', '#4fe08a'][i], {
        p: [0, 2.2 - i * 0.2, 0.12],
        det: 2,
        glow: i === v ? 7 : 0.4,
      }),
    );
  },
  { v: 3 },
);

def(
  'city',
  'lamp2',
  'Đèn đường đôi',
  0.3,
  (b, v) => {
    b.cyl(0.12, 0.16, 0.4, IRON, { p: [0, 0, 0], seg: 12 });
    b.cyl(0.04, 0.055, 2.4, IRON, { p: [0, 1.2, 0], seg: 8 });
    for (const s of [-1, 1]) {
      b.bar([0, 2.3, 0], [s * 0.45, 2.45, 0], 0.03, IRON);
      b.ball(0.15, '#fff0c0', { p: [s * 0.45, 2.3, 0], det: 2, glow: 5 });
    }
  },
  { v: 1, light: [0, 2.1, 0.3] },
);

def(
  'city',
  'busstop',
  'Trạm xe buýt',
  0.8,
  (b, v) => {
    bx(b, 1.6, 0.5, 0.75, '#b8b4b8', [0, -0.18, 0]);
    for (const x of [-0.7, 0.7]) b.cyl(0.035, 0.035, 1.5, IRON, { p: [x, 0.8, -0.25], seg: 7 });
    b.box(1.4, 1.0, 0.03, GLASS, { p: [0, 0.85, -0.27] });
    bx(b, 1.65, 0.07, 0.8, pick(v, BLUE, GREEN, '#e8963a', RED), [0, 1.56, 0]);
    bx(b, 1.0, 0.05, 0.25, W3, [-0.1, 0.42, -0.08]);
    b.cyl(0.025, 0.025, 1.7, IRON, { p: [0.72, 0.85, 0.3], seg: 6 });
    disc(b, 0.17, 0.03, pick(v, BLUE, GREEN, '#e8963a', RED), [0.72, 1.75, 0.3]);
  },
  { oval: [0.85, 0.45] },
);

def(
  'city',
  'phone',
  'Bốt điện thoại',
  0.4,
  (b, v) => {
    const c = pick(v, '#d8322c', '#2f6fa0', '#2f8a5a');
    bx(b, 0.62, 1.6, 0.62, c, [0, 0.82, 0]);
    for (let q = 0; q < 4; q++) {
      b.push([0, 0, 0], [0, q * HP, 0]);
      for (let i = 0; i < 2; i++)
        for (let j = 0; j < 4; j++)
          b.box(0.19, 0.24, 0.02, '#ffeab8', { p: [i * 0.23 - 0.115, 0.45 + j * 0.28, 0.31], glow: 1.8 });
      b.pop();
    }
    bx(b, 0.72, 0.14, 0.72, c, [0, 1.68, 0]);
    b.add(dome(0.3), c, { p: [0, 1.74, 0], s: [1, 0.5, 1] });
  },
  { v: 3 },
);

def(
  'city',
  'vending',
  'Máy bán nước',
  0.4,
  (b, v) => {
    const c = pick(v, RED, BLUE, GREEN);
    bx(b, 0.7, 1.4, 0.5, c, [0, 0.7, 0]);
    b.box(0.5, 0.75, 0.02, '#eaf6ff', { p: [-0.06, 0.9, 0.255], glow: 2 });
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 3; j++)
        b.cyl(0.04, 0.04, 0.15, BL[(i + j) % 5], { p: [i * 0.12 - 0.24, 0.66 + j * 0.24, 0.27], seg: 8, glow: 0.8 });
    b.box(0.4, 0.12, 0.02, '#22283a', { p: [-0.06, 0.28, 0.26] });
  },
  { v: 3 },
);

def('city', 'bin', 'Thùng rác', 0.25, (b, v) => {
  const c = pick(v, GREEN, BLUE, '#e8963a', '#6a7284');
  b.cyl(0.2, 0.16, 0.5, c, { p: [0, 0.26, 0], seg: 14 });
  b.cyl(0.23, 0.23, 0.06, c, { p: [0, 0.54, 0], seg: 14 });
  b.add(dome(0.21), c, { p: [0, 0.56, 0], s: [1, 0.5, 1] });
  b.box(0.2, 0.1, 0.02, '#ffffff', { p: [0, 0.3, 0.185] });
});

def('city', 'billboard', 'Biển quảng cáo', 0.9, (b, v) => {
  for (const x of [-0.6, 0.6]) b.cyl(0.05, 0.06, 1.6, IRON, { p: [x, 0.6, 0], seg: 8 });
  bx(b, 1.9, 1.05, 0.12, '#f4f1ec', [0, 1.85, 0]);
  const c = pick(v, ['#ff9a4d', '#ffd98a'], ['#3f8fc4', '#bfe4f2'], ['#4fb08a', '#d5f0c0'], ['#d05a98', '#ffc8e0']);
  b.box(1.76, 0.92, 0.03, c[0], { p: [0, 1.85, 0.06], glow: 0.9 });
  b.add(new T.CircleGeometry(0.26, 20), '#fff3c0', { p: [-0.42, 1.98, 0.085], glow: 2 });
  b.add(
    poly(
      [
        [-0.85, -0.45],
        [0.85, -0.45],
        [0.5, 0.1],
        [0.2, -0.15],
        [-0.1, 0.02],
      ],
      0.01,
    ),
    c[1],
    { p: [0, 1.85, 0.08], glow: 0.8 },
  );
  V(3, i => b.ball(0.05, '#fff0b8', { p: [i * 0.6 - 0.6, 2.48, 0.2], det: 1, glow: 5 }));
});

def(
  'city',
  'solar',
  'Pin mặt trời',
  0.7,
  (b, v) => {
    b.cyl(0.05, 0.07, 0.8, '#8a909c', { p: [0, 0.3, 0], seg: 8 });
    b.push([0, 0.78, 0], [0.6, 0, 0]);
    bx(b, 1.4, 0.06, 0.9, '#d5dae6', [0, 0, 0]);
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 3; j++)
        b.box(0.25, 0.02, 0.27, '#24407a', { p: [i * 0.27 - 0.54, 0.035, j * 0.29 - 0.29], top: '#3f6fc0' });
    b.pop();
  },
  { v: 1, line: 1.45 },
);

def(
  'city',
  'turbine',
  'Tua bin gió',
  0.7,
  (b, v) => {
    b.cyl(0.3, 0.35, 0.4, '#b8b4b8', { p: [0, 0, 0], seg: 16 });
    b.cyl(0.06, 0.14, 4.2, '#f6f8fc', { p: [0, 2.1, 0], seg: 16 });
    b.add(caps(0.13, 0.34), '#f6f8fc', { p: [0, 4.25, 0.04], r: [HP, 0, 0] });
  },
  {
    v: 1,
    part: {
      off: [0, 4.25, 0.36],
      tilt: 0,
      f: b => {
        b.ball(0.13, '#e8edf6', { det: 2 });
        V(3, (i, a) => {
          b.push([0, 0, 0], [0, 0, a]);
          b.add(
            poly(
              [
                [-0.06, 0],
                [0.09, 0.25],
                [0.05, 1.75],
                [-0.02, 1.8],
              ],
              0.03,
            ),
            '#ffffff',
            {},
          );
          b.pop();
        });
      },
    },
  },
);

def(
  'city',
  'dish',
  'Chảo ăng ten',
  0.5,
  (b, v) => {
    b.cyl(0.1, 0.22, 0.6, '#8a909c', { p: [0, 0.25, 0], seg: 12 });
    b.push([0, 0.75, 0], [-0.7, 0, 0]);
    b.add(new T.SphereGeometry(0.75, 24, 8, 0, PI * 2, 0, 0.85), '#eef2f8', { p: [0, 0.62, 0], r: [PI, 0, 0] });
    b.add(new T.SphereGeometry(0.73, 24, 8, 0, PI * 2, 0, 0.85), '#d5dce8', {
      p: [0, 0.65, 0],
      r: [PI, 0, 0],
      s: [-1, 1, 1],
    });
    b.bar([0, 0, 0], [0, 0.62, 0], 0.02, IRON);
    b.ball(0.06, RED, { p: [0, 0.64, 0], det: 1, glow: 3 });
    b.pop();
  },
  { v: 1 },
);

def(
  'city',
  'cone',
  'Cọc tiêu',
  0.2,
  (b, v) => {
    bx(b, 0.32, 0.05, 0.32, '#e8662a', [0, 0.02, 0]);
    b.add(cone(0.13, 0.46, 14), '#ff7a2e', { p: [0, 0.26, 0] });
    b.cyl(0.065, 0.09, 0.1, '#ffffff', { p: [0, 0.26, 0], seg: 14 });
  },
  { v: 1, line: 0.7 },
);
