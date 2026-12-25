// Đường và rào
import * as T from 'three';
import { rng } from '../Util.js';
import { WIN } from '../world/Props.js';
import { def } from './DefineItem.js';
import { BL, BLUE, DK, GOLD, PI, RED, V, W1, W2, W3, bx, cone, pick, star, tor } from './ModelKit.js';

def(
  'road',
  'fence',
  'Rào gỗ',
  0.4,
  (b, v) => {
    for (const x of [-0.5, 0.5]) bx(b, 0.12, 1.3, 0.12, W1, [x, 0.15, 0]);
    for (const y of [0.32, 0.58]) b.bar([-0.5, y, 0], [0.5, y, 0], 0.04, W2, { square: true });
  },
  { line: 1, v: 1 },
);

def(
  'road',
  'picket',
  'Rào trắng',
  0.4,
  (b, v) => {
    V(5, i => {
      const x = i * 0.2 - 0.4;
      bx(b, 0.12, 1.15, 0.05, '#fdf8ef', [x, 0.02, 0], { q: 0.02 });
      b.add(cone(0.085, 0.1, 4), '#fdf8ef', { p: [x, 0.64, 0], r: [0, PI / 4, 0], s: [1, 1, 0.5] });
    });
    for (const y of [0.2, 0.44]) b.box(1, 0.06, 0.04, '#efe6d8', { p: [0, y, -0.04] });
  },
  { line: 1, v: 1 },
);

def(
  'road',
  'wall',
  'Tường đá',
  0.45,
  (b, v) => {
    const r = rng(v + 1);
    b.box(1, 1.2, 0.26, '#867c7e', { p: [0, 0, 0] });
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < 4; i++)
        bx(
          b,
          0.25,
          0.2,
          0.36,
          ['#a89c98', '#b8aca6', '#978c8c'][(r() * 3) | 0],
          [(i + 0.5) * 0.25 - 0.5 + (j % 2 ? 0.06 : -0.02), 0.12 + j * 0.21, 0],
          { q: 0.05, var: 0.1 },
        );
    bx(b, 1.04, 0.1, 0.42, '#c3b8b4', [0, 0.72, 0]);
  },
  { line: 1 },
);

def('road', 'gate', 'Cổng vòm', 0.7, (b, v) => {
  for (const s of [-1, 1]) {
    bx(b, 0.3, 2.4, 0.32, '#b8aca6', [s * 0.7, 0.6, 0]);
    bx(b, 0.4, 0.12, 0.42, '#d8cec8', [s * 0.7, 1.8, 0]);
    b.box(0.18, 0.22, 0.18, '#ffb743', { p: [s * 0.7, 1.98, 0], glow: 5 });
  }
  b.add(tor(0.62, 0.1, 8, 20, PI), '#c3b8b4', { p: [0, 1.5, 0] });
  for (const s of [-1, 1]) bx(b, 0.5, 1.15, 0.07, W2, [s * 0.28, 0.62, 0.02]);
});

def(
  'road',
  'torii',
  'Cổng gỗ đỏ',
  0.9,
  (b, v) => {
    for (const s of [-1, 1]) b.cyl(0.1, 0.12, 2.7, '#d2402e', { p: [s * 0.75, 0.9, 0], seg: 12 });
    bx(b, 2.3, 0.14, 0.22, '#b8321f', [0, 2.2, 0]);
    bx(b, 2.55, 0.12, 0.3, '#3a2f36', [0, 2.33, 0]);
    bx(b, 1.8, 0.12, 0.14, '#d2402e', [0, 1.75, 0]);
    bx(b, 0.2, 0.32, 0.1, '#3a2f36', [0, 1.98, 0]);
  },
  { v: 1, water: true },
);

def(
  'road',
  'bridge',
  'Cầu vòm gỗ',
  1.3,
  (b, v) => {
    const n = 15,
      y = t => Math.sin(t * PI) * 0.75 + 0.22;
    V(n, i => {
      const t = (i + 0.5) / n;
      bx(b, (3.2 / n) * 1.04, 0.09, 1.05, i % 2 ? W3 : W2, [t * 3.2 - 1.6, y(t), 0], {
        r: [0, 0, Math.cos(t * PI) * 0.62],
      });
    });
    for (const z of [-0.5, 0.5]) {
      for (let i = 0; i <= 6; i++) {
        const t = i / 6;
        bx(b, 0.08, 0.62, 0.08, ['#d2402e', W1, '#f6efe4', '#3f7fb5'][v], [t * 3.2 - 1.6, y(t) + 0.3, z]);
        if (i) {
          const p = (i - 1) / 6;
          b.bar(
            [p * 3.2 - 1.6, y(p) + 0.56, z],
            [t * 3.2 - 1.6, y(t) + 0.56, z],
            0.04,
            ['#d2402e', W1, '#f6efe4', '#3f7fb5'][v],
          );
        }
      }
    }
  },
  { water: true, over: true, oval: [1.6, 0.6] },
);

def(
  'road',
  'plank',
  'Cầu ván',
  0.6,
  (b, v) => {
    V(5, i => bx(b, 0.19, 0.09, 1.0, i % 2 ? W3 : W2, [i * 0.2 - 0.4, 0.45, 0]));
    for (const z of [-0.42, 0.42]) {
      b.box(1, 0.1, 0.1, DK, { p: [0, 0.37, z] });
      b.cyl(0.07, 0.08, 2.6, W1, { p: [0, -0.75, z], seg: 8 });
    }
  },
  { water: true, over: true, line: 1, v: 1 },
);

def(
  'road',
  'steps',
  'Đá lót đường',
  0.3,
  (b, v) => {
    const r = rng(v + 2);
    V(3, i =>
      b.add(new T.CylinderGeometry(0.17 + r() * 0.05, 0.2, 0.5, 7), '#c3b8b4', {
        p: [i * 0.3 - 0.3 + (r() - 0.5) * 0.06, -0.19, (r() - 0.5) * 0.2],
        r: [0, r() * 3, 0],
        var: 0.08,
      }),
    );
  },
  { line: 0.9 },
);

def(
  'road',
  'stairs',
  'Bậc thang đá',
  0.6,
  (b, v) => V(6, i => bx(b, 1.05, 0.8, 0.34, '#bdb0a8', [0, i * 0.22 - 0.25, 0.85 - i * 0.3], { var: 0.06 })),
  { v: 1 },
);

def('road', 'sign', 'Biển chỉ đường', 0.3, (b, v) => {
  b.cyl(0.045, 0.055, 1.7, W1, { p: [0, 0.6, 0], seg: 8 });
  for (const [y, s, c] of [
    [1.25, 1, '#d8a45c'],
    [0.98, -1, '#c98f4a'],
  ]) {
    const h = new T.Shape();
    h.moveTo(-0.32, -0.1);
    h.lineTo(0.28, -0.1);
    h.lineTo(0.42, 0);
    h.lineTo(0.28, 0.1);
    h.lineTo(-0.32, 0.1);
    b.add(new T.ExtrudeGeometry(h, { depth: 0.05, bevelEnabled: false }), c, {
      p: [0, y, s > 0 ? 0.03 : 0.08],
      r: [0, s > 0 ? 0.15 : PI - 0.2, 0],
    });
  }
});

def(
  'road',
  'post',
  'Đèn đường',
  0.3,
  (b, v) => {
    b.cyl(0.13, 0.16, 0.5, '#3a4258', { p: [0, 0, 0], seg: 12 });
    b.cyl(0.04, 0.055, 2.1, '#3a4258', { p: [0, 1.15, 0], seg: 8 });
    b.bar([0, 2.15, 0], [0.35, 2.25, 0], 0.03, '#3a4258');
    b.add(cone(0.2, 0.14, 12), '#2a3044', { p: [0.35, 2.2, 0] });
    b.ball(0.12, '#ffdd8a', { p: [0.35, 2.08, 0], det: 2, glow: 6 });
  },
  { v: 1, light: [0.35, 1.9, 0.3] },
);

def(
  'road',
  'plaza',
  'Sân lát gạch',
  0.7,
  (b, v) => {
    const c = pick(v, ['#d8cabb', '#c9b8a6'], ['#c98a6a', '#b8765a'], ['#c8cdd6', '#b4bac6'], ['#e8dcc0', '#8fa8a0']);
    b.add(new T.BoxGeometry(1.52, 0.5, 1.52), c[1], { p: [0, -0.19, 0] });
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++)
        b.box(0.355, 0.06, 0.355, c[(i + j) % 2], { p: [(i - 1.5) * 0.38, 0.05, (j - 1.5) * 0.38], var: 0.05 });
  },
  { line: 1.5, flat: true },
);

def(
  'road',
  'brickpath',
  'Lối đi gạch',
  0.5,
  (b, v) => {
    const c = pick(v, '#c9785a', '#d8cabb', '#a8b0bc');
    b.add(new T.BoxGeometry(1.02, 0.4, 0.86), '#8f7a6a', { p: [0, -0.15, 0] });
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++)
        b.box(0.23, 0.06, 0.19, c, {
          p: [(i + 0.5) * 0.255 - 0.51 + (j % 2 ? 0.06 : -0.06), 0.05, (j - 1.5) * 0.21],
          var: 0.1,
        });
  },
  { v: 3, line: 1, flat: true },
);

def(
  'road',
  'boardwalk',
  'Lối đi ván gỗ',
  0.5,
  (b, v) => {
    V(5, i => bx(b, 0.185, 0.08, 1.0, i % 2 ? W3 : W2, [i * 0.2 - 0.4, 0.08, 0]));
    for (const z of [-0.4, 0.4]) b.box(1.02, 0.3, 0.09, DK, { p: [0, -0.08, z] });
  },
  { v: 1, line: 1, flat: true, water: true, over: true },
);

def(
  'road',
  'ironfence',
  'Rào sắt',
  0.4,
  (b, v) => {
    const c = pick(v, '#2f3a4e', '#f4f1ec', '#3f7a5a');
    for (const y of [0.2, 0.78]) b.box(1.02, 0.035, 0.035, c, { p: [0, y, 0] });
    V(7, i => {
      b.cyl(0.014, 0.014, 0.95, c, { p: [i * 0.145 - 0.435, 0.42, 0], seg: 5 });
      b.add(cone(0.03, 0.09, 5), GOLD, { p: [i * 0.145 - 0.435, 0.94, 0] });
    });
    b.cyl(0.035, 0.035, 1.4, c, { p: [-0.5, 0.35, 0], seg: 8 });
    b.ball(0.055, GOLD, { p: [-0.5, 1.08, 0], det: 1 });
  },
  { v: 3, line: 1 },
);

def(
  'road',
  'bamboofence',
  'Rào tre',
  0.4,
  (b, v) => {
    V(8, i =>
      b.cyl(0.045, 0.05, 1.2 + (i % 3) * 0.08, i % 2 ? '#b8b85a' : '#a8a84a', {
        p: [i * 0.125 - 0.4375, 0.32, 0],
        seg: 7,
      }),
    );
    for (const y of [0.35, 0.7]) b.bar([-0.51, y, 0.05], [0.51, y, 0.05], 0.025, '#8f8a3a');
  },
  { v: 1, line: 1 },
);

def(
  'road',
  'ropefence',
  'Cọc dây thừng',
  0.4,
  (b, v) => {
    b.cyl(0.06, 0.07, 1.2, W1, { p: [-0.5, 0.2, 0], seg: 9 });
    b.cyl(0.06, 0.07, 1.2, W1, { p: [0.5, 0.2, 0], seg: 9 });
    V(6, i => {
      const f = t => 0.68 - Math.sin(t * PI) * 0.16;
      b.bar([i / 6 - 0.5, f(i / 6), 0], [(i + 1) / 6 - 0.5, f((i + 1) / 6), 0], 0.022, '#d8c08a', { seg: 5 });
    });
  },
  { v: 1, line: 1 },
);

def(
  'road',
  'rampart',
  'Tường thành',
  0.55,
  (b, v) => {
    const c = pick(v, '#b8aca6', '#d0b890'),
      r = rng(v + 2);
    b.box(1.02, 2.2, 0.5, c, { p: [0, 0.5, 0] });
    for (let j = 0; j < 6; j++)
      for (let i = 0; i < 3; i++)
        for (const s of [-1, 1])
          if (r() < 0.5)
            bx(b, 0.3, 0.2, 0.05, r() < 0.5 ? '#c9beb8' : '#a89c98', [(i - 1) * 0.33, 0.15 + j * 0.25, s * 0.25], {
              var: 0.08,
            });
    bx(b, 1.04, 0.1, 0.66, '#c9beb8', [0, 1.62, 0]);
    for (const x of [-0.32, 0.18]) bx(b, 0.28, 0.26, 0.16, c, [x, 1.8, 0.24]);
  },
  { v: 2, line: 1 },
);

def(
  'road',
  'rampgate',
  'Cổng thành',
  1,
  (b, v) => {
    const c = pick(v, '#b8aca6', '#d0b890');
    for (const s of [-1, 1]) {
      b.cyl(0.38, 0.44, 2.9, c, { p: [s * 0.85, 0.95, 0], seg: 16 });
      b.cyl(0.46, 0.4, 0.14, '#c9beb8', { p: [s * 0.85, 2.45, 0], seg: 16 });
      V(6, (i, a) =>
        bx(b, 0.16, 0.2, 0.14, c, [s * 0.85 + Math.cos(a) * 0.38, 2.6, Math.sin(a) * 0.38], { r: [0, -a, 0] }),
      );
      b.box(0.08, 0.3, 0.04, WIN, { p: [s * 0.85, 1.6, 0.4], glow: 2.4 });
    }
    bx(b, 1.1, 0.7, 0.55, c, [0, 1.85, 0]);
    V(3, i => bx(b, 0.2, 0.2, 0.14, c, [i * 0.36 - 0.36, 2.28, 0.2]));
    for (const s of [-1, 1]) bx(b, 0.44, 1.5, 0.1, W1, [s * 0.5, 0.72, 0.2], { r: [0, s * 0.8, 0] });
    b.box(0.3, 0.55, 0.02, pick(v, RED, BLUE), { p: [0, 1.75, 0.29] });
    b.add(star(0.1, 0.045, 5, 0.01), GOLD, { p: [0, 1.8, 0.3] });
  },
  { v: 2, light: [0, 1.4, 0.8] },
);

def(
  'road',
  'stonebridge',
  'Cầu đá',
  1.5,
  (b, v) => {
    const n = 13,
      y = t => Math.sin(t * PI) * 0.7 + 0.15;
    V(n, i => {
      const t = (i + 0.5) / n;
      bx(b, (3.4 / n) * 1.06, 0.34, 1.15, i % 2 ? '#b8aca6' : '#a89c98', [t * 3.4 - 1.7, y(t), 0], {
        r: [0, 0, Math.cos(t * PI) * 0.56],
        var: 0.06,
      });
      for (const z of [-0.52, 0.52])
        bx(b, (3.4 / n) * 1.08, 0.32, 0.14, '#c9beb8', [t * 3.4 - 1.7, y(t) + 0.3, z], {
          r: [0, 0, Math.cos(t * PI) * 0.56],
        });
    });
    for (const s of [-1, 1])
      for (const z of [-0.52, 0.52]) {
        bx(b, 0.24, 0.8, 0.24, '#a89c98', [s * 1.62, 0.35, z]);
        b.ball(0.12, '#c9beb8', { p: [s * 1.62, 0.85, z], det: 2 });
      }
  },
  { v: 1, water: true, over: true, oval: [1.7, 0.65] },
);

def('road', 'hedgearch', 'Cổng cây xanh', 0.7, (b, v) => {
  for (const s of [-1, 1]) bx(b, 0.36, 1.9, 0.42, '#3f7a30', [s * 0.62, 0.8, 0], { top: '#7db548', q: 0.12 });
  b.add(tor(0.62, 0.2, 9, 20, PI), '#4a8a36', { p: [0, 1.6, 0], top: '#9ccc54' });
  const r = rng(v);
  V(18, () => {
    const a = r() * PI;
    b.ball(0.055, BL[(r() * 5) | 0], {
      p: [Math.cos(a) * 0.62, 1.6 + Math.sin(a) * 0.66, 0.2 * (r() < 0.5 ? -1 : 1)],
      det: 1,
    });
  });
});

def(
  'road',
  'pillar',
  'Trụ đá',
  0.3,
  (b, v) => {
    bx(b, 0.5, 0.9, 0.5, '#a89c98', [0, -0.1, 0]);
    if (v % 2) {
      b.cyl(0.15, 0.18, 0.7, '#d8cec8', { p: [0, 0.68, 0], seg: 14 });
      b.cyl(0.17, 0.15, 0.16, '#c9beb8', { p: [0.02, 1.06, 0], r: [0, 0, 0.2], seg: 9 });
    } else {
      b.cyl(0.16, 0.19, 1.5, '#d8cec8', { p: [0, 1.08, 0], seg: 14 });
      bx(b, 0.46, 0.12, 0.46, '#c9beb8', [0, 1.88, 0]);
    }
  },
  { v: 2 },
);
