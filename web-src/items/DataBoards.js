// Bảng số liệu: phần đầy vơi theo mức được gắn (xem Editor.level)
import * as T from 'three';
import { def } from './DefineItem.js';
import {
  CREAM,
  GOLD,
  HP,
  IRON,
  PI,
  ROOF,
  ST,
  V,
  W1,
  W2,
  bx,
  cone,
  disc,
  gable,
  pick,
  poly,
  sph,
  tor,
} from './ModelKit.js';

const FILL = '#e8f0ec';

def(
  'gauge',
  'battery',
  'Cột pin',
  0.5,
  (b, v) => {
    b.cyl(0.48, 0.52, 0.5, '#8a909c', { p: [0, -0.05, 0], seg: 24 });
    b.cyl(0.46, 0.46, 0.1, IRON, { p: [0, 0.25, 0], seg: 24 });
    b.cyl(0.46, 0.46, 0.1, IRON, { p: [0, 1.95, 0], seg: 24 });
    b.cyl(0.18, 0.18, 0.14, '#c8ced8', { p: [0, 2.06, 0], seg: 16 });
    V(6, (i, a) => b.cyl(0.03, 0.03, 1.6, '#d5dae6', { p: [Math.cos(a) * 0.43, 1.1, Math.sin(a) * 0.43], seg: 6 }));
    V(3, i => b.add(tor(0.43, 0.016, 5, 26), '#d5dae6', { p: [0, 0.7 + i * 0.4, 0], r: [HP, 0, 0] }));
  },
  {
    v: 1,
    gauge: 'y',
    part: {
      off: [0, 0.3, 0],
      f: b => b.add(new T.CylinderGeometry(0.36, 0.36, 1.6, 24), FILL, { p: [0, 0.8, 0], glow: 1.6 }),
    },
  },
);

def(
  'gauge',
  'thermo',
  'Cột nhiệt kế',
  0.45,
  (b, v) => {
    bx(b, 0.8, 0.5, 0.5, '#a89c98', [0, -0.05, 0]);
    bx(b, 0.62, 2.5, 0.14, CREAM, [0, 1.4, 0], { q: 0.06 });
    V(9, i => b.box(i % 4 === 0 ? 0.16 : 0.1, 0.02, 0.02, '#5a6072', { p: [0.2, 0.75 + i * 0.2, 0.08] }));
    b.cyl(0.075, 0.075, 1.8, '#d5dae6', { p: [-0.03, 1.55, 0.06], seg: 14 });
    b.ball(0.17, '#ff5a4a', { p: [-0.03, 0.5, 0.1], det: 2, glow: 1.5 });
  },
  {
    v: 1,
    gauge: 'y',
    inv: true,
    part: {
      off: [-0.03, 0.62, 0.1],
      f: b => b.add(new T.CylinderGeometry(0.07, 0.07, 1.8, 14), FILL, { p: [0, 0.9, 0], glow: 1.6 }),
    },
  },
);

def(
  'gauge',
  'board',
  'Bảng gỗ có thanh',
  0.7,
  (b, v) => {
    for (const x of [-0.6, 0.6]) bx(b, 0.12, 1.9, 0.12, W1, [x, 0.7, 0]);
    bx(b, 1.6, 0.8, 0.1, W2, [0, 1.3, 0.04]);
    bx(b, 1.5, 0.7, 0.1, pick(v, '#fff0d8', '#2f4a3f', '#24305a'), [0, 1.3, 0.06]);
    b.box(1.24, 0.22, 0.03, '#2a3044', { p: [0, 1.2, 0.115] });
    disc(b, 0.09, 0.03, GOLD, [-0.52, 1.5, 0.115], { glow: 1 });
    for (const y of [1.54, 1.46])
      b.box(0.7, 0.035, 0.02, pick(v, '#8a6a4a', '#e8f0e0', '#d5e0ff'), { p: [0.05, y, 0.115] });
    gable(b, 1.7, 0.4, 0.22, 1.7, ROOF[0][0], 0.06);
  },
  {
    v: 3,
    gauge: 'x',
    oval: [0.8, 0.25],
    part: { off: [-0.6, 1.2, 0.13], f: b => b.box(1.2, 0.17, 0.03, FILL, { p: [0.6, 0, 0], glow: 1.6 }) },
  },
);

def(
  'gauge',
  'hourglass',
  'Đồng hồ cát',
  0.5,
  (b, v) => {
    for (const y of [0.12, 1.72]) b.cyl(0.5, 0.5, 0.14, W1, { p: [0, y, 0], seg: 22 });
    V(4, (i, a) => b.cyl(0.04, 0.04, 1.55, W2, { p: [Math.cos(a) * 0.42, 0.92, Math.sin(a) * 0.42], seg: 7 }));
    b.add(tor(0.09, 0.04, 6, 14), GOLD, { p: [0, 0.92, 0], r: [HP, 0, 0] });
    for (const s of [0, PI])
      V(8, (i, a) =>
        b.bar(
          [Math.cos(a) * 0.34, s ? 0.2 : 1.64, Math.sin(a) * 0.34],
          [Math.cos(a) * 0.07, 0.92, Math.sin(a) * 0.07],
          0.008,
          '#d8eef5',
          { seg: 4 },
        ),
      );
    b.add(cone(0.3, 0.3, 18), '#f0c868', { p: [0, 0.35, 0] });
  },
  {
    v: 1,
    gauge: 'y',
    part: {
      off: [0, 0.94, 0],
      f: b => b.add(new T.CylinderGeometry(0.33, 0.05, 0.62, 18), FILL, { p: [0, 0.31, 0], glow: 0.8 }),
    },
  },
);

def(
  'gauge',
  'flagpole',
  'Cờ báo mức',
  0.35,
  (b, v) => {
    b.cyl(0.2, 0.26, 0.4, ST, { p: [0, 0, 0], seg: 14 });
    b.cyl(0.035, 0.045, 3.1, '#f6efe4', { p: [0, 1.55, 0], seg: 8 });
    b.ball(0.08, GOLD, { p: [0, 3.14, 0], det: 1 });
    V(4, i => b.box(0.14, 0.02, 0.03, '#8a909c', { p: [0, 0.7 + i * 0.6, 0] }));
  },
  {
    v: 1,
    gauge: 'up',
    travel: 2,
    part: {
      off: [0.05, 0.75, 0],
      f: b =>
        b.add(
          poly(
            [
              [0, -0.25],
              [0.85, -0.12],
              [0.65, 0],
              [0.85, 0.16],
              [0, 0.28],
            ],
            0.03,
          ),
          FILL,
          { p: [0, 0, -0.015], glow: 0.8, sway0: 0 },
        ),
    },
  },
);

def(
  'gauge',
  'beacon',
  'Tháp đèn màu',
  0.5,
  (b, v) => {
    b.cyl(0.4, 0.48, 0.5, '#8a909c', { p: [0, 0, 0], seg: 20 });
    b.cyl(0.13, 0.2, 1.5, IRON, { p: [0, 0.95, 0], seg: 14 });
    b.cyl(0.36, 0.28, 0.1, IRON, { p: [0, 1.7, 0], seg: 20 });
    V(6, (i, a) => b.cyl(0.02, 0.02, 0.55, IRON, { p: [Math.cos(a) * 0.31, 2.0, Math.sin(a) * 0.31], seg: 5 }));
    b.add(cone(0.42, 0.34, 20), IRON, { p: [0, 2.45, 0] });
  },
  {
    v: 1,
    gauge: 'c',
    light: [0, 2.0, 0.4],
    part: { off: [0, 2.0, 0], f: b => b.add(sph(0.26, 20, 14), FILL, { glow: 5 }) },
  },
);
