// Lễ hội
import * as T from 'three';
import { mix, rng } from '../Util.js';
import { def } from './DefineItem.js';
import {
  A,
  BL,
  GOLD,
  HP,
  PI,
  RED,
  V,
  W1,
  attic,
  base,
  bx,
  caps,
  cone,
  curve,
  dome,
  door,
  eyes,
  gable,
  heart,
  pick,
  poly,
  quad,
  sph,
  star,
  tor,
  win,
} from './ModelKit.js';

def('fest', 'lion', 'Đầu lân', 0.5, (b, v) => {
  const c = pick(v, RED, '#ffb42e', '#4fb08a', '#ff7fb0');
  b.add(sph(0.42), c, { p: [0, 0.62, 0], s: [1.1, 0.9, 1] });
  for (const s of [-1, 1]) {
    b.ball(0.13, '#ffffff', { p: [s * 0.2, 0.78, 0.32], det: 2 });
    b.ball(0.07, '#1d2230', { p: [s * 0.2, 0.78, 0.43], det: 1 });
    b.add(cone(0.09, 0.24, 8), GOLD, { p: [s * 0.36, 1.0, -0.05], r: [0, 0, -s * 0.5] });
    b.add(tor(0.15, 0.03, 5, 14), GOLD, { p: [s * 0.2, 0.78, 0.36] });
  }
  b.box(0.62, 0.1, 0.3, '#ffffff', { p: [0, 0.48, 0.34] });
  b.box(0.66, 0.08, 0.34, c, { p: [0, 0.36, 0.36] });
  b.add(cone(0.07, 0.2, 8), GOLD, { p: [0, 1.08, 0.1] });
  V(11, i => b.ball(0.05, '#fff6ea', { p: [i * 0.075 - 0.375, 0.55, 0.5 - Math.abs(i - 5) * 0.025], det: 1 }));
  b.add(caps(0.3, 0.5), GOLD, { p: [0, 0.42, -0.6], r: [HP, 0, 0] });
  V(4, i => b.add(tor(0.31, 0.03, 5, 20), c, { p: [0, 0.42, -0.4 - i * 0.16] }));
  for (const s of [-1, 1])
    for (const z of [-0.75, -0.1]) b.cyl(0.07, 0.08, 0.3, '#ffe08a', { p: [s * 0.17, 0.12, z], seg: 8 });
});

def(
  'fest',
  'neu',
  'Cây nêu ngày Tết',
  0.4,
  (b, v) => {
    curve(
      b,
      [
        [0, -0.1, 0],
        [0.02, 1.4, 0],
        [0.12, 2.7, 0],
        [0.4, 3.6, 0],
        [0.75, 3.9, 0],
      ],
      0.05,
      0.02,
      '#94c04c',
      { sw: 0.1 },
    );
    V(7, i =>
      b.add(sph(0.18, 6, 4), '#5f9f36', {
        p: [0.35 + i * 0.07, 3.55 + (i % 3) * 0.12, ((i % 2) - 0.5) * 0.24],
        s: [1.1, 0.1, 0.3],
        r: [0, i, 0.3],
        sway0: 0.1,
      }),
    );
    b.box(0.2, 0.9, 0.02, '#e2382c', { p: [0.55, 3.2, 0], sway: -0.08, sway0: 0.1 });
    b.ball(0.12, '#e2382c', { p: [0.76, 3.65, 0], det: 2, glow: 3 });
    V(4, (i, a) => b.box(0.1, 0.1, 0.02, GOLD, { p: [Math.cos(a) * 0.12 + 0.1, 2.4 - i * 0.18, 0.06] }));
  },
  { v: 1, light: [0.7, 3.5, 0.1] },
);

def(
  'fest',
  'banhchung',
  'Bánh chưng, dưa hấu',
  0.45,
  (b, v) => {
    bx(b, 1.0, 0.1, 0.7, '#b8321f', [0, 0.26, 0]);
    for (const x of [-0.4, 0.4]) for (const z of [-0.25, 0.25]) bx(b, 0.07, 0.26, 0.07, '#8a2618', [x, 0.1, z]);
    const cake = (x, y, z, r) => {
      b.push([x, y, z], [0, r, 0]);
      bx(b, 0.27, 0.13, 0.27, '#3f7a34', [0, 0, 0]);
      b.box(0.28, 0.135, 0.03, '#e8d8a0');
      b.box(0.03, 0.135, 0.28, '#e8d8a0');
      b.pop();
    };
    cake(-0.28, 0.38, -0.08, 0);
    cake(-0.02, 0.38, -0.1, 0.1);
    cake(-0.15, 0.51, -0.08, 0.3);
    b.ball(0.17, '#3f8a3a', { p: [0.32, 0.47, 0], det: 2 });
    b.box(0.16, 0.16, 0.01, '#e2382c', { p: [0.32, 0.47, 0.17], r: [0, 0, 0.785] });
    for (const s of [-0.3, 0.1]) b.cyl(0.03, 0.04, 0.16, '#e2382c', { p: [s, 0.39, 0.22], seg: 8, glow: 1 });
  },
  { v: 1 },
);

def(
  'fest',
  'fruit',
  'Mâm ngũ quả',
  0.35,
  (b, v) => {
    b.cyl(0.14, 0.22, 0.28, GOLD, { p: [0, 0.12, 0], seg: 16 });
    b.cyl(0.4, 0.3, 0.08, '#c9a24a', { p: [0, 0.28, 0], seg: 22 });
    V(6, (i, a) =>
      b.add(tor(0.18, 0.045, 6, 8, 1.9), '#9ccc3a', {
        p: [Math.cos(a) * 0.1, 0.4, Math.sin(a) * 0.1 - 0.05],
        r: [0, -a, 0.8],
      }),
    );
    V(7, (i, a) =>
      b.ball(0.095, ['#ff9a1f', '#e8364a', '#ffd23f'][i % 3], {
        p: [Math.cos(a) * 0.24, 0.4, Math.sin(a) * 0.24],
        det: 2,
      }),
    );
    b.ball(0.15, '#e8c03a', { p: [0, 0.56, 0], det: 2 });
    b.add(sph(0.1, 10, 8), '#e85a8a', { p: [0.13, 0.56, 0.12], s: [0.8, 1.3, 0.8] });
  },
  { v: 1 },
);

def(
  'fest',
  'cracker',
  'Dây pháo đỏ',
  0.3,
  (b, v) => {
    b.cyl(0.04, 0.05, 1.9, W1, { p: [0, 0.8, 0], seg: 7 });
    b.bar([0, 1.65, 0], [0.42, 1.65, 0], 0.03, W1);
    V(9, i => {
      for (const s of [-1, 1])
        b.add(new T.CylinderGeometry(0.04, 0.04, 0.16, 8), '#e2382c', {
          p: [0.38 + s * 0.07, 1.5 - i * 0.13, 0],
          r: [0, 0, s * 0.7],
        });
    });
    b.cyl(0.05, 0.05, 0.1, GOLD, { p: [0.38, 1.6, 0], seg: 8 });
    b.cyl(0.015, 0.05, 0.2, GOLD, { p: [0.38, 0.28, 0], seg: 8 });
  },
  { v: 1 },
);

def(
  'fest',
  'starlan',
  'Đèn ông sao',
  0.35,
  (b, v) => {
    b.bar([0, -0.1, 0], [0, 1.3, 0], 0.025, '#c9a24a');
    b.add(star(0.46, 0.2, 5, 0.08), pick(v, '#ff4a3a', '#ffb42e', '#4fc0ff', '#8ae05a'), {
      p: [0, 1.55, -0.04],
      glow: 3,
    });
    b.add(tor(0.47, 0.02, 5, 32), GOLD, { p: [0, 1.55, 0] });
    b.add(star(0.2, 0.09, 5, 0.1), '#fff0a0', { p: [0, 1.55, -0.05], glow: 4 });
  },
  { light: [0, 1.5, 0.3] },
);

def(
  'fest',
  'jack',
  'Bí ngô ma quái',
  0.35,
  (b, v) => {
    V(8, (i, a) =>
      b.add(sph(0.24, 12, 10), '#ee7a22', {
        p: [Math.cos(a) * 0.13, 0.27, Math.sin(a) * 0.13],
        s: [0.75, 1, 0.75],
        top: '#ff9c3f',
      }),
    );
    b.cyl(0.03, 0.05, 0.16, '#5f8f35', { p: [0, 0.56, 0], r: [0, 0, 0.2], seg: 6 });
    for (const s of [-1, 1])
      b.add(
        poly(
          [
            [-0.06, 0],
            [0.06, 0],
            [0, 0.1],
          ],
          0.03,
        ),
        '#ffd23f',
        { p: [s * 0.12, 0.32, 0.28], glow: 6 },
      );
    b.add(
      poly(
        [
          [-0.17, 0.05],
          [-0.09, 0.02],
          [-0.05, 0.06],
          [0, 0.01],
          [0.05, 0.06],
          [0.09, 0.02],
          [0.17, 0.05],
          [0.08, -0.07],
          [-0.08, -0.07],
        ],
        0.03,
      ),
      '#ffd23f',
      { p: [0, 0.2, 0.29], glow: 6 },
    );
  },
  { v: 1, light: [0, 0.5, 0.6] },
);

def(
  'fest',
  'ghost',
  'Con ma nhỏ',
  0.3,
  (b, v) => {
    b.add(caps(0.24, 0.3), '#fbfbff', { p: [0, 0.48, 0], glow: 0.6 });
    V(6, (i, a) => b.ball(0.1, '#fbfbff', { p: [Math.cos(a) * 0.15, 0.17, Math.sin(a) * 0.15], det: 2, glow: 0.6 }));
    eyes(b, 0, 0.62, 0.22, 0.08, 0.04);
    b.add(sph(0.045, 8, 6), '#1d2230', { p: [0, 0.49, 0.235], s: [1, 1.3, 0.4] });
    for (const s of [-1, 1]) {
      b.ball(0.03, '#ffb7c5', { p: [s * 0.14, 0.54, 0.19], det: 1 });
      b.add(caps(0.06, 0.1), '#fbfbff', { p: [s * 0.26, 0.48, 0.06], r: [0, 0, s * 1.0], glow: 0.6 });
    }
  },
  { v: 1, float: 0.12, lift: 0.2, water: true },
);

def(
  'fest',
  'ginger',
  'Nhà bánh gừng',
  0.9,
  (b, v) => {
    base(b, 1.6, 1.4, '#fff6f0');
    bx(b, 1.3, 0.85, 1.1, '#b8703a', [0, 0.55, 0]);
    const g = gable(b, 1.3, 1.1, 0.7, 0.97, '#8a4a24', 0.16);
    attic(b, g, 1.3, 0.97, '#b8703a');
    for (const q of [-1, 1])
      V(8, i =>
        b.ball(0.065, ['#ff5a6a', '#ffd34f', '#5fd08a', '#ffffff'][i % 4], {
          p: [i * 0.2 - 0.7, 1.12, q * 0.72],
          det: 1,
        }),
      );
    V(9, i => b.ball(0.06, '#ffffff', { p: [i * 0.2 - 0.8, 1.76, 0], det: 1 }));
    door(b, 0, 0.12, 0.56, 0.34, 0.62, '#e2463a');
    for (const x of [-0.42, 0.42]) {
      win(b, x, 0.62, 0.56, 0.2, 0.22);
      b.add(caps(0.035, 0.7), '#ffffff', { p: [x * 1.75, 0.4, 0.62] });
      V(4, i => b.add(tor(0.036, 0.015, 4, 10), RED, { p: [x * 1.75, 0.12 + i * 0.17, 0.62], r: [HP + 0.5, 0, 0] }));
    }
  },
  { v: 1, light: [0, 0.8, 1.2] },
);

def(
  'fest',
  'candy',
  'Kẹo gậy',
  0.3,
  (b, v) => {
    const c = pick(v, '#e2382c', '#3fa85a', '#ff7fb0'),
      P = [
        [0, -0.1, 0],
        [0, 0.3, 0],
        [0, 0.7, 0],
        [0, 1.1, 0],
      ];
    for (let i = 0; i <= 6; i++) {
      const a = PI - (i / 6) * PI;
      P.push([0.22 + Math.cos(a) * 0.22, 1.15 + Math.sin(a) * 0.24, 0]);
    }
    for (let i = 1; i < P.length; i++) {
      const n = i < 4 ? 4 : 1;
      for (let k = 0; k < n; k++) {
        const f = t => P[i - 1].map((x, q) => mix(x, P[i][q], t));
        b.bar(f(k / n), f((k + 1) / n), 0.075, (k + i) % 2 ? c : '#ffffff', { seg: 10 });
      }
    }
    b.ball(0.074, '#ffffff', { p: P[P.length - 1], det: 2 });
  },
  { v: 3 },
);

def(
  'fest',
  'sleigh',
  'Xe trượt tuyết',
  0.8,
  (b, v) => {
    const c = pick(v, '#c8281f', '#2f7a4a');
    for (const z of [-0.3, 0.3]) {
      b.bar([-0.7, 0.06, z], [0.6, 0.06, z], 0.03, GOLD);
      b.add(tor(0.18, 0.03, 6, 12, 2.2), GOLD, { p: [0.6, 0.24, z], r: [0, 0, -HP] });
      for (const x of [-0.4, 0.25]) b.bar([x, 0.06, z], [x, 0.28, z], 0.025, GOLD);
    }
    b.add(
      poly(
        [
          [-0.75, 0],
          [0.55, 0],
          [0.75, 0.32],
          [0.45, 0.18],
          [-0.2, 0.2],
          [-0.5, 0.75],
          [-0.85, 0.8],
        ],
        0.62,
      ),
      c,
      { p: [0, 0.26, -0.31] },
    );
    b.box(0.4, 0.1, 0.54, '#fff6ea', { p: [-0.3, 0.5, 0] });
    b.ball(0.32, '#a8713f', { p: [-0.62, 0.95, 0], det: 2 });
    for (const [x, y, z, q] of [
      [-0.5, 1.22, 0.1, '#5fb8ff'],
      [-0.75, 1.2, -0.1, '#ffd24d'],
    ])
      bx(b, 0.2, 0.2, 0.2, q, [x, y, z]);
  },
  { v: 2, oval: [0.95, 0.4] },
);

def(
  'fest',
  'reindeer',
  'Tuần lộc',
  0.4,
  (b, v) => {
    quad(b, '#a8713f', { l: 0.42, r: 0.15, y: 0.5, lr: 0.035, belly: '#e8cfa8' });
    b.add(caps(0.075, 0.24), '#a8713f', { p: [0, 0.74, 0.32], r: [0.5, 0, 0] });
    b.add(sph(0.12), '#b98253', { p: [0, 0.94, 0.44], s: [0.9, 0.85, 1.3] });
    b.ball(0.045, '#ff3a3a', { p: [0, 0.93, 0.6], det: 1, glow: 5 });
    eyes(b, 0, 0.99, 0.52, 0.07, 0.018);
    for (const s of [-1, 1]) {
      b.bar([s * 0.06, 1.02, 0.4], [s * 0.2, 1.28, 0.34], 0.018, '#7a5434');
      b.bar([s * 0.14, 1.17, 0.37], [s * 0.26, 1.18, 0.42], 0.014, '#7a5434');
      b.bar([s * 0.2, 1.28, 0.34], [s * 0.16, 1.42, 0.36], 0.014, '#7a5434');
    }
    b.add(tor(0.11, 0.025, 5, 16), '#e2382c', { p: [0, 0.72, 0.3], r: [1.1, 0, 0] });
  },
  { ...A, v: 1 },
);

def(
  'fest',
  'cake',
  'Bánh sinh nhật',
  0.55,
  (b, v) => {
    const c = pick(v, '#ffb3c7', '#fff0dc', '#8a5a3a', '#b8e0f5');
    b.cyl(0.6, 0.6, 0.06, '#ffffff', { p: [0, 0.05, 0], seg: 28 });
    V(3, i => {
      const r = 0.5 - i * 0.14;
      b.cyl(r, r, 0.3, i % 2 ? '#ffffff' : c, { p: [0, 0.22 + i * 0.3, 0], seg: 26 });
      V(Math.round(r * 24), (k, a) =>
        b.ball(0.045, i % 2 ? c : '#ffffff', { p: [Math.cos(a) * r, 0.37 + i * 0.3, Math.sin(a) * r], det: 1 }),
      );
    });
    V(5, (i, a) => {
      b.cyl(0.018, 0.018, 0.18, BL[i], { p: [Math.cos(a) * 0.12, 1.06, Math.sin(a) * 0.12], seg: 6 });
      b.add(cone(0.022, 0.07, 6), '#ffd24d', { p: [Math.cos(a) * 0.12, 1.19, Math.sin(a) * 0.12], glow: 7 });
    });
  },
  { light: [0, 1.4, 0] },
);

def(
  'fest',
  'heartarch',
  'Cổng cưới',
  0.9,
  (b, v) => {
    const r = rng(v + 2),
      c = pick(v, ['#ffc4d5', '#ffffff'], ['#ffffff', '#ffe8b0'], ['#d5b8ff', '#ffffff']);
    for (const s of [-1, 1]) bx(b, 0.08, 2.1, 0.08, '#ffffff', [s * 0.8, 0.85, 0]);
    bx(b, 1.8, 0.08, 0.08, '#ffffff', [0, 1.9, 0]);
    V(44, i => {
      const t = i / 43,
        x = t < 0.3 ? -0.8 : t > 0.7 ? 0.8 : (t - 0.5) * 4,
        y = t < 0.3 ? 0.2 + (t / 0.3) * 1.7 : t > 0.7 ? 0.2 + ((1 - t) / 0.3) * 1.7 : 1.92;
      b.ball(0.09 + r() * 0.06, i % 4 === 0 ? '#7db548' : c[i % 2], {
        p: [x + (r() - 0.5) * 0.14, y + (r() - 0.5) * 0.12, (r() - 0.5) * 0.2],
        det: 1,
      });
    });
    b.add(heart(0.6, 0.06), '#ff5a7a', { p: [0, 1.5, 0], glow: 1.5 });
    for (const s of [-1, 1])
      b.box(0.3, 1.4, 0.02, '#fffafc', { p: [s * 0.62, 1.15, -0.06], r: [0, 0, s * 0.12], sway: -0.05, sway0: 0.05 });
  },
  { v: 3 },
);

def(
  'fest',
  'fwbox',
  'Dàn pháo hoa',
  0.4,
  (b, v) => {
    bx(b, 0.7, 0.3, 0.5, RED, [0, 0.15, 0]);
    b.box(0.72, 0.06, 0.52, GOLD, { p: [0, 0.2, 0] });
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 2; j++) {
        b.cyl(0.06, 0.06, 0.3, BL[(i + j) % 5], { p: [i * 0.16 - 0.24, 0.4, j * 0.2 - 0.1], seg: 9 });
        b.add(cone(0.07, 0.12, 9), ['#ffd34f', '#5fb8ff'][(i + j) % 2], { p: [i * 0.16 - 0.24, 0.6, j * 0.2 - 0.1] });
      }
  },
  { v: 1, spark: true },
);

def(
  'fest',
  'skylan',
  'Đèn trời',
  0.3,
  (b, v) => {
    const c = pick(v, '#ffb84a', '#ff8f5a', '#ffd98a');
    b.cyl(0.24, 0.17, 0.5, c, { p: [0, 0, 0], seg: 16, glow: 3.5, top: '#fff0c8' });
    b.add(dome(0.24), c, { p: [0, 0.25, 0], s: [1, 0.5, 1], glow: 2.5 });
    b.ball(0.05, '#fff2a8', { p: [0, -0.26, 0], det: 1, glow: 8 });
  },
  { v: 3, float: 0.35, lift: 2.8, water: true, light: [0, 0, 0] },
);
