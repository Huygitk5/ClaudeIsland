// Nhân vật
import * as T from 'three';
import { def } from './DefineItem.js';
import {
  A,
  BL,
  BLUE,
  GOLD,
  GREEN,
  HP,
  PI,
  RED,
  V,
  W1,
  W2,
  bx,
  caps,
  cone,
  disc,
  dome,
  eyes,
  pick,
  poly,
  sph,
  star,
  tor,
} from './ModelKit.js';

const SK = ['#f5cba7', '#e0a878', '#b87a50', '#ffdcc0'];
function man(b, o = {}) {
  // người đứng nhìn về +z, cao khoảng 0,9
  const {
    shirt = BLUE,
    pants = '#3a4a6a',
    skin = SK[0],
    hair = '#3a2a20',
    dress,
    armL = 0.25,
    armR = -0.25,
    fwdL = 0,
    fwdR = 0,
    long,
  } = o;
  if (dress) b.add(cone(0.23, 0.46, 16), dress, { p: [0, 0.25, 0] });
  else
    for (const s of [-1, 1]) {
      b.add(caps(0.06, 0.18), pants, { p: [s * 0.08, 0.16, 0] });
      b.add(sph(0.07, 8, 5), '#3a3038', { p: [s * 0.08, 0.03, 0.03], s: [0.9, 0.6, 1.3] });
    }
  b.add(caps(0.13, 0.17), shirt, { p: [0, 0.46, 0] });
  for (const [s, a, f] of [
    [-1, armL, fwdL],
    [1, armR, fwdR],
  ]) {
    b.push([s * 0.15, 0.55, 0], [-f, 0, -a]);
    b.add(caps(0.042, 0.16), shirt, { p: [0, -0.09, 0] });
    b.ball(0.045, skin, { p: [0, -0.22, 0], det: 1 });
    b.pop();
  }
  b.ball(0.15, skin, { p: [0, 0.76, 0.01], det: 2 });
  eyes(b, 0, 0.77, 0.145, 0.055, 0.017);
  for (const s of [-1, 1]) b.ball(0.022, '#ff9f9a', { p: [s * 0.09, 0.725, 0.12], det: 1 });
  if (hair) {
    b.add(dome(0.163, 16, 10), hair, { p: [0, 0.77, -0.015], r: [-0.25, 0, 0] });
    if (long) b.add(caps(0.1, 0.16), hair, { p: [0, 0.66, -0.09] });
  }
}
const cone_hat = b => b.add(cone(0.29, 0.18, 20), '#f0d898', { p: [0, 0.93, 0], top: '#fff0c4' });
const F = { ...A };

def(
  'folk',
  'farmer',
  'Bác nông dân',
  0.28,
  (b, v) => {
    man(b, { shirt: pick(v, '#6b4a34', '#3f5f8a', '#7a7f5a', '#8a3f4a'), skin: SK[1], armR: -0.5, fwdR: 0.5 });
    cone_hat(b);
    b.bar([0.26, 0, 0.16], [0.24, 1.05, 0.1], 0.018, W2);
    b.box(0.16, 0.04, 0.1, '#8a909c', { p: [0.26, 0.03, 0.2] });
  },
  F,
);

def(
  'folk',
  'aodai',
  'Cô gái áo dài',
  0.28,
  (b, v) => {
    const c = pick(v, '#ffffff', '#ff8fb0', '#8fc8e8', '#ffd34f');
    man(b, { shirt: c, pants: '#ffffff', skin: SK[3], long: true });
    b.add(new T.CylinderGeometry(0.13, 0.2, 0.42, 14, 1, true), c, { p: [0, 0.27, 0] });
    cone_hat(b);
  },
  F,
);

def(
  'folk',
  'fisher',
  'Người câu cá',
  0.3,
  (b, v) => {
    man(b, { shirt: pick(v, '#ffc02e', BLUE, RED, GREEN), pants: '#4a5a4a', fwdL: 1.1, fwdR: 1.1 });
    b.cyl(0.21, 0.21, 0.025, '#c9a868', { p: [0, 0.86, 0], seg: 16 });
    b.cyl(0.13, 0.14, 0.1, '#d8b878', { p: [0, 0.9, 0], seg: 14 });
    b.bar([0.1, 0.48, 0.2], [0.2, 1.3, 1.0], 0.014, '#8a5a34');
    b.bar([0.2, 1.3, 1.0], [0.2, 0.05, 1.1], 0.004, '#ffffff', { seg: 3 });
    b.cyl(0.08, 0.07, 0.14, BLUE, { p: [-0.3, 0.07, 0.05], seg: 10 });
  },
  { ...F, water: false },
);

def(
  'folk',
  'kid',
  'Em bé thả bóng',
  0.28,
  (b, v) => {
    b.push([0, 0, 0], [0, 0, 0], 0.8);
    man(b, {
      shirt: pick(v, '#ffd34f', '#ff8fb0', '#7fd0a0', '#8fc8ff'),
      pants: pick(v, BLUE, '#8a63d2', RED, '#e8963a'),
      skin: SK[v % 4],
      armR: -2.5,
      long: v % 2 === 1,
    });
    b.pop();
    b.bar([0.24, 0.62, 0], [0.34, 1.4, 0], 0.005, '#ffffff', { seg: 3 });
    V(3, i =>
      b.add(sph(0.14, 14, 10), BL[(i + v) % 5] === '#ffffff' ? '#5fb8ff' : BL[(i + v) % 5], {
        p: [0.34 + (i - 1) * 0.16, 1.5 + (i === 1 ? 0.14 : 0), 0],
        s: [1, 1.2, 1],
        glow: 0.3,
        sway0: 0.05,
      }),
    );
  },
  F,
);

def(
  'folk',
  'chef',
  'Đầu bếp',
  0.28,
  (b, v) => {
    man(b, { shirt: '#ffffff', pants: '#3a3f52', skin: SK[v % 4], fwdR: 1.2, hair: null });
    b.cyl(0.14, 0.13, 0.14, '#ffffff', { p: [0, 0.92, 0], seg: 14 });
    V(5, (i, a) => b.ball(0.09, '#ffffff', { p: [Math.cos(a) * 0.08, 1.03, Math.sin(a) * 0.08], det: 1 }));
    b.box(0.1, 0.05, 0.02, RED, { p: [0, 0.62, 0.11] });
    b.cyl(0.14, 0.1, 0.03, '#4a5060', { p: [0.17, 0.5, 0.3], seg: 14 });
    b.add(sph(0.05, 8, 5), '#ffd23f', { p: [0.17, 0.53, 0.3], s: [1.2, 0.4, 1.2] });
  },
  F,
);

def(
  'folk',
  'knight',
  'Hiệp sĩ',
  0.3,
  (b, v) => {
    const c = pick(v, RED, BLUE, '#8a63d2', '#e8a02e');
    man(b, { shirt: '#b8c0ce', pants: '#8a94a6', armR: -0.6, hair: null });
    b.ball(0.17, '#c8d0dc', { p: [0, 0.77, 0], det: 2 });
    b.box(0.22, 0.035, 0.06, '#22283a', { p: [0, 0.78, 0.145] });
    b.add(caps(0.03, 0.14), c, { p: [0, 1.0, -0.04], r: [0.6, 0, 0] });
    b.add(
      poly(
        [
          [-0.14, 0.17],
          [0.14, 0.17],
          [0.14, -0.05],
          [0, -0.2],
          [-0.14, -0.05],
        ],
        0.03,
      ),
      c,
      { p: [-0.24, 0.42, 0.12] },
    );
    b.add(star(0.07, 0.03, 5, 0.01), GOLD, { p: [-0.24, 0.45, 0.15] });
    b.box(0.035, 0.62, 0.015, '#e8eef6', { p: [0.32, 0.68, 0.08] });
    b.box(0.16, 0.03, 0.03, GOLD, { p: [0.32, 0.38, 0.08] });
  },
  F,
);

def(
  'folk',
  'santa',
  'Ông già Noel',
  0.35,
  (b, v) => {
    man(b, { shirt: '#d8322c', pants: '#d8322c', hair: null, armR: -2.2 });
    b.add(sph(0.2), '#d8322c', { p: [0, 0.44, 0.02], s: [1, 0.95, 0.95] });
    b.add(tor(0.195, 0.025, 6, 20), '#2a2024', { p: [0, 0.42, 0.02], r: [HP, 0, 0] });
    b.box(0.07, 0.06, 0.02, GOLD, { p: [0, 0.42, 0.22] });
    b.add(sph(0.13), '#ffffff', { p: [0, 0.66, 0.1], s: [1, 1.1, 0.6] });
    b.ball(0.025, '#ff8f8a', { p: [0, 0.755, 0.165], det: 1 });
    b.add(tor(0.14, 0.04, 7, 18), '#ffffff', { p: [0, 0.86, 0], r: [HP, 0, 0] });
    b.add(cone(0.14, 0.3, 12), '#d8322c', { p: [0.03, 1.0, -0.02], r: [0, 0, -0.3] });
    b.ball(0.05, '#ffffff', { p: [0.09, 1.15, -0.02], det: 1 });
    b.ball(0.2, '#8a5a34', { p: [-0.3, 0.3, -0.12], det: 2 });
  },
  { ...F, v: 1 },
);

def(
  'folk',
  'astro',
  'Phi hành gia',
  0.3,
  (b, v) => {
    man(b, { shirt: '#f4f6fa', pants: '#f4f6fa', hair: null, armR: -2.4 });
    bx(b, 0.28, 0.34, 0.14, '#c8d0dc', [0, 0.48, -0.17]);
    b.ball(0.2, '#f4f6fa', { p: [0, 0.78, 0], det: 3 });
    b.add(sph(0.16, 16, 10), pick(v, '#ffb84a', '#3a5a9a'), { p: [0, 0.78, 0.07], s: [1, 0.8, 0.9], glow: 0.4 });
    b.box(0.12, 0.08, 0.03, RED, { p: [0, 0.5, 0.13] });
  },
  { ...F, v: 2 },
);

def(
  'folk',
  'pirate',
  'Cướp biển',
  0.3,
  (b, v) => {
    man(b, { shirt: pick(v, '#8a2f3a', '#2f4a7a'), pants: '#3a3038', skin: SK[1], armR: -0.9 });
    b.box(0.3, 0.07, 0.24, GOLD, { p: [0, 0.36, 0] });
    b.add(sph(0.17, 14, 8), '#22242e', { p: [0, 0.9, 0], s: [1, 0.62, 0.9] });
    b.add(
      poly(
        [
          [-0.3, 0.02],
          [-0.16, -0.05],
          [0.16, -0.05],
          [0.3, 0.02],
          [0.13, 0.17],
          [0, 0.2],
          [-0.13, 0.17],
        ],
        0.04,
      ),
      '#22242e',
      { p: [0, 0.9, 0.11], r: [-0.12, 0, 0] },
    );
    b.ball(0.04, '#ffffff', { p: [0, 0.97, 0.15], det: 1 });
    b.add(sph(0.04, 8, 6), '#22242e', { p: [0.055, 0.775, 0.14], s: [1, 1, 0.5] });
    b.add(tor(0.24, 0.018, 5, 14, 1.7), '#d5dce8', { p: [0.28, 0.62, 0.05], r: [0, 0, -0.4] });
  },
  { ...F, v: 2 },
);

def(
  'folk',
  'wizardman',
  'Pháp sư',
  0.3,
  (b, v) => {
    const c = pick(v, '#5a3fa0', '#2f5f9a', '#2f7a5a');
    man(b, { shirt: c, dress: c, hair: null, armR: -0.5 });
    b.add(cone(0.11, 0.34, 12), '#f0f0f4', { p: [0, 0.56, 0.1], r: [PI, 0, 0] });
    b.cyl(0.24, 0.24, 0.025, c, { p: [0, 0.87, 0], seg: 18 });
    b.add(cone(0.15, 0.42, 14), c, { p: [0, 1.08, 0], r: [-0.12, 0, 0.1] });
    b.add(star(0.05, 0.02, 5, 0.01), GOLD, { p: [0, 1.0, 0.13] });
    b.bar([0.27, 0, 0.06], [0.27, 1.05, 0.06], 0.02, W1);
    b.ball(0.07, '#8ff0ff', { p: [0.27, 1.1, 0.06], det: 2, glow: 6 });
  },
  { ...F, v: 3, light: [0.27, 1.1, 0.2] },
);

def(
  'folk',
  'princess',
  'Công chúa',
  0.3,
  (b, v) => {
    const c = pick(v, '#ff9fc8', '#8fc8ff', '#ffe08a', '#c8a8ff');
    man(b, { shirt: c, dress: c, skin: SK[3], hair: pick(v, '#f0c050', '#5a3424', '#2a2024', '#c8602c'), long: true });
    V(5, (i, a) => b.add(cone(0.025, 0.08, 5), GOLD, { p: [Math.cos(a) * 0.08, 0.95, Math.sin(a) * 0.08] }));
    b.add(tor(0.08, 0.015, 5, 16), GOLD, { p: [0, 0.91, 0], r: [HP, 0, 0] });
  },
  F,
);

def(
  'folk',
  'guitar',
  'Người chơi đàn',
  0.35,
  (b, v) => {
    man(b, {
      shirt: pick(v, '#4a5a6a', '#c9683c', '#4f9070'),
      skin: SK[v % 4],
      fwdL: 1.0,
      fwdR: 0.9,
      armL: -0.3,
      armR: 0.2,
    });
    b.push([0, 0.42, 0.2], [0, 0, 0.45]);
    b.add(sph(0.12, 14, 8), '#c98a3a', { p: [-0.08, 0, 0], s: [1.1, 1, 0.4] });
    b.add(sph(0.09, 12, 8), '#c98a3a', { p: [0.06, 0, 0], s: [1, 1, 0.5] });
    disc(b, 0.035, 0.01, '#3a2418', [0, 0, 0.045]);
    b.box(0.42, 0.035, 0.025, '#5b3a24', { p: [0.3, 0, 0.02] });
    b.box(0.09, 0.06, 0.03, '#3a2418', { p: [0.53, 0, 0.02] });
    b.pop();
  },
  { ...F, v: 3 },
);

def(
  'folk',
  'minibot',
  'Robot nhỏ',
  0.3,
  (b, v) => {
    const c = pick(v, '#8fd0e8', '#ffb06a', '#b8e08a', '#ffa8c0');
    bx(b, 0.32, 0.32, 0.26, c, [0, 0.32, 0], { q: 0.07 });
    bx(b, 0.36, 0.28, 0.28, '#f4f6fa', [0, 0.64, 0], { q: 0.1 });
    b.box(0.28, 0.17, 0.02, '#1a2338', { p: [0, 0.64, 0.14] });
    for (const s of [-1, 1]) {
      b.ball(0.03, '#8ff3ff', { p: [s * 0.065, 0.65, 0.15], det: 1, glow: 4 });
      b.cyl(0.05, 0.06, 0.16, '#59627c', { p: [s * 0.09, 0.08, 0], seg: 9 });
      b.add(caps(0.035, 0.13), '#59627c', { p: [s * 0.21, 0.33, 0.03], r: [0.3, 0, s * 0.3] });
    }
    b.cyl(0.01, 0.01, 0.13, '#59627c', { p: [0, 0.83, 0], seg: 5 });
    b.ball(0.035, '#ff6a5a', { p: [0, 0.91, 0], det: 1, glow: 5 });
  },
  F,
);
