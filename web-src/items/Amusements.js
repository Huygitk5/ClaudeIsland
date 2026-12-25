// Vui chơi
import * as T from 'three';
import { rbox } from '../world/Props.js';
import { def } from './DefineItem.js';
import {
  BLUE,
  CREAM,
  GOLD,
  HP,
  IRON,
  PI,
  RED,
  S2,
  V,
  W1,
  W2,
  W3,
  base,
  bx,
  caps,
  cone,
  disc,
  pick,
  poly,
  quad,
  roundBase,
  sph,
  tor,
} from './ModelKit.js';

def(
  'fun',
  'ferris',
  'Vòng quay mặt trời',
  1.7,
  (b, v) => {
    base(b, 2.4, 1.3, '#b8b4b8');
    for (const z of [-0.45, 0.45])
      for (const s of [-1, 1]) b.bar([0, 2.7, z], [s * 1.0, 0.1, z], 0.08, pick(v, '#e8ecf4', '#ffd34f'));
    b.bar([0, 2.7, -0.55], [0, 2.7, 0.55], 0.1, IRON);
    bx(b, 0.7, 0.5, 0.5, RED, [0.75, 0.4, 0.75]);
  },
  {
    v: 2,
    oval: [1.5, 0.8],
    light: [0, 2.7, 1],
    part: {
      off: [0, 2.7, 0],
      sp: 0.35,
      f: b => {
        for (const z of [-0.28, 0.28]) {
          for (const r of [2, 1.2]) b.add(tor(r, 0.035, 6, 40), r > 1.5 ? '#ff7a8a' : '#ffffff', { p: [0, 0, z] });
          V(10, (i, a) => b.bar([0, 0, z], [Math.cos(a) * 2, Math.sin(a) * 2, z], 0.02, '#ffffff', { seg: 5 }));
          V(20, (i, a) =>
            b.ball(0.045, ['#ffd24d', '#7fe0ff', '#ff9fc0'][i % 3], {
              p: [Math.cos(a) * 2, Math.sin(a) * 2, z + Math.sign(z) * 0.05],
              det: 1,
              glow: 6,
            }),
          );
        }
        V(10, (i, a) =>
          b.add(sph(0.25, 14, 10), ['#ff6a5a', '#ffd24d', '#5fc88a', '#5fa8ff', '#c98aff'][i % 5], {
            p: [Math.cos(a) * 2, Math.sin(a) * 2, 0],
          }),
        );
        b.ball(0.22, GOLD, { det: 2, s: [1, 1, 1.6] });
      },
    },
  },
);

def(
  'fun',
  'carousel',
  'Vòng ngựa gỗ',
  1.4,
  (b, v) => {
    roundBase(b, 1.4, '#d8cec8');
    b.cyl(1.3, 1.3, 0.1, '#ffd9a0', { p: [0, 0.18, 0], seg: 30 });
    b.cyl(0.28, 0.28, 1.8, CREAM, { p: [0, 1.0, 0], seg: 16 });
    V(12, (i, a) =>
      b.add(
        new T.ConeGeometry(1.45, 0.75, 3, 1, false, a, PI / 6),
        i % 2 ? CREAM : pick(v, RED, BLUE, '#d05a98', '#4fb08a'),
        { p: [0, 2.25, 0] },
      ),
    );
    V(12, (i, a) => b.ball(0.05, '#ffe08a', { p: [Math.cos(a) * 1.4, 1.86, Math.sin(a) * 1.4], det: 1, glow: 6 }));
    b.ball(0.12, GOLD, { p: [0, 2.68, 0], det: 2 });
  },
  {
    light: [0, 1.4, 1.3],
    part: {
      off: [0, 0.22, 0],
      ax: 'y',
      sp: 0.7,
      f: b =>
        V(6, (i, a) => {
          b.push([Math.cos(a) * 0.92, (i % 2) * 0.16, Math.sin(a) * 0.92], [0, -a, 0]);
          b.cyl(0.02, 0.02, 1.65, GOLD, { p: [0, 0.8 - (i % 2) * 0.16, 0], seg: 6 });
          const c = ['#ffffff', '#ffc4c9', '#c8e0ff'][i % 3];
          b.push([0, 0.1, 0], [0, 0, 0], 0.9);
          quad(b, c, { l: 0.3, r: 0.1, y: 0.42, lr: 0.025 });
          b.add(caps(0.06, 0.16), c, { p: [0, 0.58, 0.24], r: [0.5, 0, 0] });
          b.add(caps(0.055, 0.1), c, { p: [0, 0.68, 0.35], r: [1.3, 0, 0] });
          b.box(0.16, 0.06, 0.2, ['#e2463a', '#8a63d2', '#ffb42e'][i % 3], { p: [0, 0.55, 0] });
          b.pop();
          b.pop();
        }),
    },
  },
);

def(
  'fun',
  'slide',
  'Cầu trượt',
  0.9,
  (b, v) => {
    const c = pick(v, RED, BLUE, '#ffb42e', '#4fb08a');
    for (const x of [-0.75, -0.25])
      for (const z of [-0.25, 0.25]) b.cyl(0.04, 0.04, 1.4, '#f4f1ec', { p: [x, 0.6, z], seg: 7 });
    bx(b, 0.6, 0.07, 0.6, W3, [-0.5, 1.1, 0]);
    let q = [-0.22, 1.13];
    V(8, i => {
      const t = (i + 1) / 8,
        p = [-0.22 + t * 1.3, 1.13 - Math.sin(Math.min(1, t * 1.12) * HP) * 1.0];
      const m = [(q[0] + p[0]) / 2, (q[1] + p[1]) / 2],
        l = Math.hypot(p[0] - q[0], p[1] - q[1]);
      b.box(l * 1.1, 0.04, 0.46, c, { p: [...m, 0], r: [0, 0, Math.atan2(p[1] - q[1], p[0] - q[0])] });
      for (const s of [-1, 1])
        b.box(l * 1.1, 0.14, 0.04, c, {
          p: [m[0], m[1] + 0.06, s * 0.24],
          r: [0, 0, Math.atan2(p[1] - q[1], p[0] - q[0])],
        });
      q = p;
    });
    V(5, i =>
      b.bar(
        [-0.85 - (4 - i) * 0.04, 0.2 + i * 0.2, -0.2],
        [-0.85 - (4 - i) * 0.04, 0.2 + i * 0.2, 0.2],
        0.02,
        '#ffd34f',
      ),
    );
    for (const z of [-0.2, 0.2]) b.bar([-1.05, 0, z], [-0.8, 1.45, z], 0.025, '#ffd34f');
  },
  { oval: [1.05, 0.4] },
);

def(
  'fun',
  'seesaw',
  'Bập bênh',
  0.8,
  (b, v) => {
    b.add(cone(0.24, 0.42, 4), IRON, { p: [0, 0.18, 0], r: [0, PI / 4, 0] });
    b.push([0, 0.42, 0], [0, 0, 0.16]);
    bx(b, 1.9, 0.07, 0.24, pick(v, '#ffb42e', '#4fb08a', '#ff8f9c', BLUE), [0, 0, 0]);
    for (const s of [-1, 1]) {
      b.bar([s * 0.62, 0.02, -0.12], [s * 0.62, 0.24, -0.12], 0.02, IRON);
      b.bar([s * 0.62, 0.02, 0.12], [s * 0.62, 0.24, 0.12], 0.02, IRON);
      b.bar([s * 0.62, 0.24, -0.14], [s * 0.62, 0.24, 0.14], 0.024, RED);
    }
    b.pop();
  },
  { oval: [1, 0.25] },
);

def(
  'fun',
  'sandbox',
  'Hố cát',
  0.8,
  (b, v) => {
    b.cyl(0.74, 0.74, 0.5, '#f0d49a', { p: [0, -0.13, 0], seg: 6 });
    V(6, (i, a) => {
      const c = a + PI / 3;
      b.bar(
        [Math.sin(a) * 0.78, 0.1, Math.cos(a) * 0.78],
        [Math.sin(c) * 0.78, 0.1, Math.cos(c) * 0.78],
        0.07,
        ['#e2463a', '#ffb42e', '#4fb08a', '#3f8fc4', '#ff9fc0', '#8a63d2'][i],
        { square: true },
      );
    });
    b.cyl(0.09, 0.13, 0.2, '#e8c888', { p: [-0.25, 0.2, 0], seg: 12 });
    b.cyl(0.06, 0.09, 0.16, '#e8c888', { p: [-0.25, 0.38, 0], seg: 12 });
    b.cyl(0.09, 0.13, 0.2, '#e8c888', { p: [0, 0.2, -0.2], seg: 12 });
    b.cyl(0.1, 0.08, 0.15, RED, { p: [0.3, 0.2, 0.15], seg: 12 });
    b.add(sph(0.07, 8, 5), BLUE, { p: [0.1, 0.14, 0.35], s: [0.8, 0.3, 1.2] });
    b.bar([0.1, 0.16, 0.28], [0.02, 0.3, 0.1], 0.014, BLUE);
  },
  { v: 1 },
);

def(
  'fun',
  'trampoline',
  'Bạt nhún',
  0.7,
  (b, v) => {
    V(6, (i, a) => b.cyl(0.025, 0.025, 0.4, IRON, { p: [Math.cos(a) * 0.62, 0.18, Math.sin(a) * 0.62], seg: 6 }));
    b.add(tor(0.66, 0.06, 8, 28), pick(v, BLUE, RED, '#4fb08a'), { p: [0, 0.38, 0], r: [HP, 0, 0] });
    b.cyl(0.62, 0.62, 0.02, '#2a3044', { p: [0, 0.38, 0], seg: 28 });
  },
  { v: 3 },
);

def(
  'fun',
  'goal',
  'Khung thành',
  0.8,
  (b, v) => {
    for (const s of [-1, 1]) {
      b.cyl(0.035, 0.035, 1, '#ffffff', { p: [s * 0.8, 0.45, 0.25], seg: 7 });
      b.bar([s * 0.8, 0.93, 0.25], [s * 0.8, 0, -0.35], 0.02, '#ffffff');
    }
    b.bar([-0.8, 0.95, 0.25], [0.8, 0.95, 0.25], 0.035, '#ffffff');
    V(9, i => b.bar([i * 0.2 - 0.8, 0.93, 0.24], [i * 0.2 - 0.8, 0, -0.34], 0.006, '#e8ecf4', { seg: 4 }));
    V(5, i => {
      const t = i / 5;
      b.bar([-0.8, 0.93 * (1 - t), 0.25 - t * 0.6], [0.8, 0.93 * (1 - t), 0.25 - t * 0.6], 0.006, '#e8ecf4', {
        seg: 4,
      });
    });
    b.ball(0.13, '#ffffff', { p: [0.25, 0.12, 0.6], det: 2 });
    V(5, (i, a) => b.ball(0.04, '#22242e', { p: [0.25 + Math.cos(a) * 0.1, 0.14 + Math.sin(a) * 0.08, 0.68], det: 1 }));
  },
  { v: 1, oval: [0.9, 0.45] },
);

def(
  'fun',
  'hoop',
  'Cột bóng rổ',
  0.4,
  (b, v) => {
    bx(b, 0.5, 0.16, 0.5, IRON, [0, 0.04, -0.3]);
    b.cyl(0.045, 0.055, 1.9, IRON, { p: [0, 0.95, -0.3], seg: 8 });
    b.bar([0, 1.8, -0.3], [0, 1.95, 0], 0.035, IRON);
    bx(b, 0.95, 0.62, 0.05, '#ffffff', [0, 2.05, 0.02]);
    b.box(0.38, 0.28, 0.01, RED, { p: [0, 1.98, 0.05] });
    b.box(0.31, 0.21, 0.012, '#ffffff', { p: [0, 1.98, 0.052] });
    b.add(tor(0.17, 0.018, 6, 18), '#ff7a2e', { p: [0, 1.82, 0.24], r: [HP, 0, 0] });
    V(8, (i, a) =>
      b.bar(
        [Math.cos(a) * 0.17, 1.82, 0.24 + Math.sin(a) * 0.17],
        [Math.cos(a) * 0.1, 1.6, 0.24 + Math.sin(a) * 0.1],
        0.006,
        '#ffffff',
        { seg: 4 },
      ),
    );
    b.ball(0.12, '#e8762a', { p: [0.42, 0.11, 0.3], det: 2 });
  },
  { v: 1 },
);

def(
  'fun',
  'circus',
  'Rạp xiếc',
  1.7,
  (b, v) => {
    const c = pick(v, RED, BLUE, '#8a63d2', '#4fb08a');
    roundBase(b, 1.55, '#b8a888');
    V(16, (i, a) => {
      b.add(new T.CylinderGeometry(1.5, 1.5, 1.0, 2, 1, true, a, PI / 8), i % 2 ? CREAM : c, { p: [0, 0.62, 0] });
      b.add(new T.CylinderGeometry(0.12, 1.65, 1.25, 2, 1, true, a, PI / 8), i % 2 ? CREAM : c, { p: [0, 1.72, 0] });
    });
    b.add(cone(0.16, 0.3, 12), GOLD, { p: [0, 2.45, 0] });
    b.cyl(0.015, 0.015, 0.7, IRON, { p: [0, 2.7, 0], seg: 5 });
    b.box(0.4, 0.22, 0.015, GOLD, { p: [0.2, 2.95, 0] });
    b.add(
      poly(
        [
          [-0.4, 0],
          [0.4, 0],
          [0, 0.9],
        ],
        0.06,
      ),
      '#3a1f28',
      { p: [0, 0.12, 1.48] },
    );
    V(16, (i, a) => b.ball(0.05, '#ffe08a', { p: [Math.sin(a) * 1.62, 1.08, Math.cos(a) * 1.62], det: 1, glow: 6 }));
  },
  { light: [0, 1, 2.1] },
);

def(
  'fun',
  'stage',
  'Sân khấu',
  1.4,
  (b, v) => {
    bx(b, 2.6, 0.9, 1.6, '#3a3044', [0, -0.05, 0]);
    b.box(2.5, 0.04, 1.5, W3, { p: [0, 0.41, 0] });
    for (const s of [-1, 1]) {
      bx(b, 0.1, 2, 0.1, IRON, [s * 1.2, 1.35, -0.6]);
      bx(b, 0.35, 0.75, 0.32, '#22242e', [s * 1.0, 0.8, 0.45]);
      disc(b, 0.12, 0.02, '#5a6072', [s * 1.0, 0.95, 0.62]);
      disc(b, 0.09, 0.02, '#5a6072', [s * 1.0, 0.65, 0.62]);
    }
    bx(b, 2.6, 0.12, 0.14, IRON, [0, 2.35, -0.6]);
    b.box(2.3, 1.7, 0.04, pick(v, '#8a2f4a', '#2f3f8a', '#2f6a5a'), { p: [0, 1.4, -0.68] });
    V(5, i =>
      b.ball(0.085, ['#ff5a8a', '#5fd0ff', '#ffd24d', '#8aff9a', '#c98aff'][i], {
        p: [i * 0.5 - 1, 2.22, -0.5],
        det: 2,
        glow: 7,
      }),
    );
    b.cyl(0.012, 0.012, 0.7, '#c8ced8', { p: [0, 0.77, 0.3], seg: 5 });
    b.ball(0.045, '#22242e', { p: [0, 1.14, 0.31], det: 1 });
  },
  { v: 3, oval: [1.45, 0.95], light: [0, 1.6, 0.5] },
);

def(
  'fun',
  'pool',
  'Hồ bơi',
  1.5,
  (b, v) => {
    b.add(rbox(2.9, 0.6, 1.8, 0.05), '#e8dcc8', { p: [0, -0.2, 0], top: '#f6eee0' });
    b.box(2.4, 0.02, 1.3, '#3fc0dc', { p: [0, 0.105, 0], glow: 0.5 });
    for (const z of [-0.32, 0.32]) b.box(2.3, 0.01, 0.035, '#c8f4ff', { p: [0, 0.12, z], glow: 0.4 });
    for (const z of [-0.12, 0.12]) b.add(tor(0.14, 0.02, 6, 14, PI), '#d5dae6', { p: [1.22, 0.12, z] });
    b.push([-0.5, 0.16, 0.2]);
    V(8, i =>
      b.add(
        new T.TorusGeometry(0.2, 0.065, 8, 6, PI / 4),
        i % 2 ? '#ffffff' : pick(v, '#ff5a6a', '#ffb42e', '#5fb8ff'),
        { r: [HP, 0, (i * PI) / 4] },
      ),
    );
    b.pop();
    bx(b, 0.7, 0.06, 0.3, '#8fc0d8', [-1.3, 0.4, 0]);
    bx(b, 0.1, 0.35, 0.25, S2, [-1.4, 0.22, 0]);
  },
  { v: 3, oval: [1.5, 0.95] },
);

def(
  'fun',
  'chess',
  'Bàn cờ',
  0.55,
  (b, v) => {
    b.cyl(0.12, 0.2, 0.5, '#b8aca6', { p: [0, 0.22, 0], seg: 12 });
    bx(b, 0.8, 0.07, 0.8, W1, [0, 0.5, 0]);
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 8; j++)
        b.box(0.085, 0.015, 0.085, (i + j) % 2 ? '#5b3a24' : '#f4e4c4', {
          p: [i * 0.085 - 0.2975, 0.54, j * 0.085 - 0.2975],
        });
    for (const [x, z, c] of [
      [-2, -3, 0],
      [1, -3, 0],
      [2, -2, 0],
      [-1, 2, 1],
      [0, 3, 1],
      [3, 3, 1],
    ]) {
      b.cyl(0.018, 0.032, 0.1, c ? '#fffaf0' : '#2a2530', { p: [x * 0.085 + 0.04, 0.6, z * 0.085 + 0.04], seg: 8 });
      b.ball(0.025, c ? '#fffaf0' : '#2a2530', { p: [x * 0.085 + 0.04, 0.66, z * 0.085 + 0.04], det: 1 });
    }
    for (const s of [-1, 1]) b.cyl(0.17, 0.15, 0.32, '#c3b8b4', { p: [0, 0.15, s * 0.68], seg: 12 });
  },
  { v: 1 },
);

def(
  'fun',
  'target',
  'Bia bắn cung',
  0.4,
  (b, v) => {
    for (const x of [-0.3, 0.3]) b.bar([0, 1.3, -0.08], [x, 0, 0.1], 0.03, W1);
    b.bar([0, 1.3, -0.08], [0, 0, -0.45], 0.03, W1);
    b.push([0, 0.85, 0.1], [-0.12, 0, 0]);
    [
      ['#f4f1ec', 0.42],
      ['#2a2f3d', 0.34],
      ['#3f8fc4', 0.26],
      ['#e2463a', 0.18],
      ['#ffd23f', 0.09],
    ].forEach(([c, r], i) => disc(b, r, 0.06 + i * 0.012, c, [0, 0, 0]));
    b.bar([0.08, 0.05, 0.05], [0.14, 0.1, 0.5], 0.01, W2, { seg: 4 });
    b.box(0.05, 0.05, 0.1, RED, { p: [0.145, 0.105, 0.5] });
    b.pop();
  },
  { v: 1 },
);

def(
  'fun',
  'bouncy',
  'Nhà hơi',
  1.2,
  (b, v) => {
    const c = pick(v, ['#ff6a7a', '#ffd34f', '#5fb8ff'], ['#8a63d2', '#ff9fc0', '#8fe0b0']);
    bx(b, 1.9, 0.4, 1.6, c[0], [0, 0.14, 0], { q: 0.18 });
    for (const x of [-0.8, 0.8])
      for (const z of [-0.65, 0.65]) {
        b.add(caps(0.17, 1.1), c[1], { p: [x, 0.85, z] });
        b.add(cone(0.24, 0.4, 12), c[2], { p: [x, 1.7, z] });
      }
    for (const x of [-0.8, 0.8]) b.add(caps(0.12, 1.0), c[2], { p: [x, 0.55, 0], r: [HP, 0, 0] });
    b.add(caps(0.12, 1.3), c[2], { p: [0, 0.55, -0.65], r: [0, 0, HP] });
    b.add(caps(0.14, 1.3), c[0], { p: [0, 1.4, 0.65], r: [0, 0, HP] });
  },
  { v: 2 },
);

def(
  'fun',
  'golf',
  'Lỗ golf mini',
  0.7,
  (b, v) => {
    b.add(rbox(1.6, 0.4, 0.8, 0.15), W2, { p: [0, -0.1, 0] });
    b.add(rbox(1.48, 0.03, 0.68, 0.01), '#5fc06a', { p: [0, 0.1, 0] });
    b.cyl(0.06, 0.06, 0.02, '#1d2230', { p: [0.5, 0.115, 0], seg: 12 });
    b.cyl(0.012, 0.012, 0.8, '#ffffff', { p: [0.5, 0.5, 0], seg: 5 });
    b.add(
      poly(
        [
          [0, 0],
          [0.3, 0.1],
          [0, 0.2],
        ],
        0.01,
      ),
      RED,
      { p: [0.5, 0.7, 0] },
    );
    b.ball(0.04, '#ffffff', { p: [-0.4, 0.15, 0.1], det: 1 });
    b.add(new T.CylinderGeometry(0.16, 0.16, 0.1, 14, 1, false, 0, PI), '#ffb42e', {
      p: [0.05, 0.12, 0],
      r: [0, 0, 0],
      s: [1, 1, 1],
    });
  },
  { v: 1, oval: [0.85, 0.45] },
);

def(
  'fun',
  'ball',
  'Bóng bãi biển',
  0.25,
  (b, v) => {
    V(6, (i, a) =>
      b.add(
        new T.SphereGeometry(0.24, 5, 12, a, PI / 3 + 0.01),
        i % 2 ? '#ffffff' : [RED, '#ffd34f', BLUE][(i / 2 + v) % 3],
        { p: [0, 0.23, 0], r: [0.4, 0, 0.3] },
      ),
    );
  },
  { v: 3, water: true, bob: true },
);
