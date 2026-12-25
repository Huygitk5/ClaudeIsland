// Hoa và vườn
import * as T from 'three';
import { rng } from '../Util.js';
import { bed, bushy, garden, rbox } from '../world/Props.js';
import { def } from './DefineItem.js';
import {
  BL,
  BLUE,
  DK,
  GREEN,
  HP,
  PI,
  RED,
  V,
  W1,
  W2,
  base,
  bx,
  caps,
  cone,
  disc,
  door,
  eyes,
  gable,
  pick,
  sph,
  tor,
  wheel,
} from './ModelKit.js';

function stemFlower(b, x, z, h, c, o = {}) {
  b.cyl(0.012, 0.016, h, '#4f8f35', { p: [x, h / 2, z], seg: 4, sway: 0.06 });
  b.ball(o.r || 0.07, c, { p: [x, h, z], s: [1, o.f || 0.6, 1], det: 1, sway0: 0.06 });
}

def('garden', 'flowers', 'Khóm hoa dại', 0.35, (b, v) => {
  const r = rng(v + 1);
  V(16, i => {
    const a = r() * 6.28,
      d = Math.sqrt(r()) * 0.38;
    stemFlower(b, Math.cos(a) * d, Math.sin(a) * d, 0.2 + r() * 0.18, BL[i % 5]);
  });
});

def('garden', 'tulip', 'Hoa tulip', 0.4, (b, v) => {
  const r = rng(v);
  V(14, i => {
    const x = ((i % 5) - 2) * 0.16 + (r() - 0.5) * 0.05,
      z = (Math.floor(i / 5) - 1) * 0.2,
      h = 0.3 + r() * 0.08;
    b.cyl(0.013, 0.016, h, '#4f8f35', { p: [x, h / 2, z], seg: 4, sway: 0.05 });
    b.add(sph(0.06, 8, 6), ['#e8364a', '#ffcf3a', '#ff7fb0', '#a86be0'][(v + (i % 2)) % 4], {
      p: [x, h + 0.04, z],
      s: [0.85, 1.35, 0.85],
      sway0: 0.05,
    });
    b.add(sph(0.09, 5, 4), '#5fa040', { p: [x + 0.04, 0.1, z], s: [0.3, 1.3, 0.7], r: [0, i, 0.3] });
  });
});

def('garden', 'sunflower', 'Hoa hướng dương', 0.45, (b, v) => {
  const r = rng(v + 4);
  V(5, (i, a) => {
    const x = i ? Math.cos(a) * 0.3 : 0,
      z = i ? Math.sin(a) * 0.3 : 0,
      h = 0.95 + r() * 0.4;
    b.cyl(0.025, 0.032, h, '#5a9a38', { p: [x, h / 2, z], seg: 6, sway: 0.08 });
    b.push([x, h, z + 0.04], [-0.25, (r() - 0.5) * 0.5, 0]);
    V(12, (k, q) =>
      b.add(sph(0.075, 6, 4), '#ffc928', {
        p: [Math.cos(q) * 0.16, Math.sin(q) * 0.16, 0],
        r: [0, 0, q],
        s: [1.25, 0.55, 0.3],
        sway0: 0.08,
      }),
    );
    b.add(sph(0.115, 12, 8), '#6b3f1f', { s: [1, 1, 0.45], p: [0, 0, 0.02], sway0: 0.08 });
    b.pop();
    V(2, k =>
      b.add(sph(0.13, 6, 4), '#4f9438', {
        p: [x + (k ? 0.1 : -0.1), h * 0.5 + k * 0.12, z],
        s: [1.1, 0.14, 0.65],
        sway0: 0.04,
      }),
    );
  });
});

def(
  'garden',
  'lavender',
  'Oải hương',
  0.45,
  (b, v) => {
    const r = rng(v + 2);
    V(30, () => {
      const x = (r() - 0.5) * 0.85,
        z = (r() - 0.5) * 0.5,
        h = 0.26 + r() * 0.12;
      b.cyl(0.009, 0.012, h, '#6f9a58', { p: [x, h / 2, z], seg: 4, sway: 0.06 });
      b.add(caps(0.026, 0.13), '#8a63d2', { p: [x, h + 0.06, z], top: '#c3a5f5', sway0: 0.06 });
    });
  },
  { line: 0.85 },
);

def('garden', 'rose', 'Bụi hồng', 0.4, (b, v) => {
  bushy(b, 0.6, '#2f6a30', '#5f9f3c', false, v + 5);
  const r = rng(v + 1),
    c = ['#e8304a', '#ffb3c7', '#fff4e6', '#ffb84a'][v];
  V(14, () => {
    const a = r() * 6.28,
      e = r() * 1.3;
    b.add(new T.DodecahedronGeometry(0.085), c, {
      p: [Math.cos(a) * Math.cos(e) * 0.52, 0.14 + Math.sin(e) * 0.4, Math.sin(a) * Math.cos(e) * 0.52],
      flat: true,
    });
  });
});

def('garden', 'garden', 'Vườn rau', 1.5, (b, v) => garden(b, [null, '#ff7a45', '#e23b4a', '#ffd34f'][v], v + 5), {
  oval: [1.85, 0.85],
});

def(
  'garden',
  'pumpkin',
  'Vườn bí ngô',
  1.1,
  (b, v) => {
    bed(b, 2.3, 1.35);
    const r = rng(v + 3);
    V(7, i => {
      const x = ((i % 4) - 1.5) * 0.55 + (r() - 0.5) * 0.12,
        z = i < 4 ? -0.32 : 0.32,
        s = 0.15 + r() * 0.07;
      V(6, (k, a) =>
        b.add(sph(s, 10, 8), '#ee7a22', {
          p: [x + Math.cos(a) * s * 0.45, 0.15 + s * 0.75, z + Math.sin(a) * s * 0.45],
          s: [0.75, 0.9, 0.75],
          top: '#ff9c3f',
        }),
      );
      b.cyl(0.02, 0.03, 0.1, '#5f8f35', { p: [x, 0.17 + s * 1.6, z], seg: 5 });
      V(3, k =>
        b.add(sph(0.13, 6, 4), '#4f9a3a', {
          p: [x + (r() - 0.5) * 0.5, 0.2, z + (r() - 0.5) * 0.3],
          s: [1, 0.25, 0.8],
        }),
      );
    });
  },
  { oval: [1.35, 0.85] },
);

def(
  'garden',
  'corn',
  'Ruộng ngô',
  1.1,
  (b, v) => {
    bed(b, 2.3, 1.35);
    const r = rng(v + 1);
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < 3; j++) {
        const x = (i - 2.5) * 0.37,
          z = (j - 1) * 0.42,
          h = 0.95 + r() * 0.2;
        b.cyl(0.025, 0.035, h, '#6fa83c', { p: [x, 0.15 + h / 2, z], seg: 5, sway: 0.08 });
        V(4, (k, a) =>
          b.add(sph(0.22, 6, 4), '#5c9c38', {
            p: [x + Math.cos(a + i) * 0.15, 0.4 + k * 0.17, z + Math.sin(a + i) * 0.15],
            r: [0, -a - i, 0.55],
            s: [1, 0.09, 0.22],
            top: '#9ccc54',
            sway0: 0.05,
          }),
        );
        b.add(caps(0.05, 0.13), '#ffd23f', { p: [x + 0.07, 0.75, z + 0.04], r: [0, 0, -0.25], sway0: 0.05 });
      }
  },
  { oval: [1.35, 0.85] },
);

def(
  'garden',
  'rice',
  'Ruộng lúa',
  1.1,
  (b, v) => {
    b.add(rbox(2.5, 0.8, 1.6, 0.06), '#7a5a3a', { p: [0, -0.28, 0], top: '#8f6d46' });
    b.add(rbox(2.25, 0.1, 1.35, 0.03), '#5aa0b8', { p: [0, 0.1, 0], top: '#86c8d8' });
    const g = v % 2 ? ['#d6a82e', '#f4d766'] : ['#5fa83a', '#a8dc5a'];
    for (let i = 0; i < 11; i++)
      for (let j = 0; j < 6; j++)
        V(3, (k, a) =>
          b.add(cone(0.028, 0.42, 4), g[0], {
            p: [(i - 5) * 0.2 + Math.cos(a) * 0.03, 0.3, (j - 2.5) * 0.22 + Math.sin(a) * 0.03],
            r: [Math.sin(a) * 0.22, 0, -Math.cos(a) * 0.22],
            top: g[1],
            sway: 0.07,
          }),
        );
  },
  { oval: [1.45, 1] },
);

def(
  'garden',
  'greenhouse',
  'Nhà kính',
  1.1,
  (b, v) => {
    base(b, 2.1, 1.5, '#b8aca6');
    for (const [x, z, w, d] of [
      [0, 0.7, 2, 0.05],
      [0, -0.7, 2, 0.05],
      [1, 0, 0.05, 1.4],
      [-1, 0, 0.05, 1.4],
    ])
      b.box(w, 0.95, d, '#bfe8ee', { p: [x, 0.6, z], glow: 0.25 });
    for (let i = 0; i <= 5; i++)
      for (const z of [-0.72, 0.72]) b.box(0.045, 1, 0.05, '#f6fbff', { p: [i * 0.4 - 1, 0.62, z] });
    for (const s of [0, PI]) {
      b.push([0, 1.65, 0], [0, s, 0]);
      b.push([0, 0, 0], [0.72, 0, 0]);
      b.box(2.1, 0.03, 1, '#cfeff3', { p: [0, 0, 0.48], glow: 0.25 });
      for (let i = 0; i <= 5; i++) b.box(0.045, 0.06, 1.02, '#f6fbff', { p: [i * 0.4 - 1, 0.01, 0.48] });
      b.pop();
      b.pop();
    }
    door(b, 0, 0.12, 0.74, 0.4, 0.78, '#f6fbff');
  },
  { oval: [1.2, 0.9] },
);

def('garden', 'scarecrow', 'Bù nhìn', 0.35, (b, v) => {
  b.cyl(0.035, 0.04, 1.5, W1, { p: [0, 0.65, 0], seg: 6 });
  b.bar([-0.5, 1.02, 0], [0.5, 1.02, 0], 0.032, W1);
  bx(b, 0.42, 0.5, 0.24, ['#d8453a', '#3f7fb5', '#4f9070', '#b46fd8'][v], [0, 0.92, 0], { q: 0.08 });
  for (const s of [-1, 1]) {
    bx(b, 0.32, 0.16, 0.18, '#d8a04a', [s * 0.34, 1.02, 0]);
    V(4, (k, a) =>
      b.bar([s * 0.5, 1.02, 0], [s * 0.62, 1.02 + Math.cos(a) * 0.06, Math.sin(a) * 0.06], 0.012, '#f0d27a'),
    );
  }
  b.ball(0.17, '#f2d29a', { p: [0, 1.36, 0], det: 2 });
  eyes(b, 0, 1.38, 0.16, 0.06, 0.022);
  b.cyl(0.3, 0.3, 0.03, '#d9a94a', { p: [0, 1.48, 0], seg: 18 });
  b.add(cone(0.17, 0.26, 14), '#e6bb5c', { p: [0, 1.61, 0] });
});

def('garden', 'hay', 'Cuộn rơm', 0.45, (b, v) => {
  b.add(new T.CylinderGeometry(0.4, 0.4, 0.62, 20), '#e0b54c', { p: [0, 0.36, 0], r: [0, 0, PI / 2], var: 0.04 });
  for (const s of [-1, 1])
    V(3, i => b.add(tor(0.1 + i * 0.11, 0.014, 4, 18), '#b98a2f', { p: [s * 0.315, 0.36, 0], r: [0, PI / 2, 0] }));
  for (const x of [-0.17, 0.17]) b.add(tor(0.405, 0.014, 4, 24), '#a57a2a', { p: [x, 0.36, 0], r: [0, PI / 2, 0] });
});

def('garden', 'well', 'Giếng nước', 0.6, (b, v) => {
  b.cyl(0.52, 0.55, 0.95, '#a89a94', { p: [0, 0.12, 0], seg: 18 });
  b.cyl(0.42, 0.42, 0.02, '#3f9fc8', { p: [0, 0.6, 0], seg: 18 });
  b.add(tor(0.47, 0.07, 8, 22), '#c3b6ae', { p: [0, 0.6, 0], r: [PI / 2, 0, 0] });
  for (const s of [-1, 1]) bx(b, 0.09, 1.05, 0.09, W1, [s * 0.46, 1.05, 0]);
  b.bar([-0.46, 1.25, 0], [0.46, 1.25, 0], 0.05, W2);
  b.bar([0, 1.25, 0], [0, 0.85, 0], 0.014, '#d8c08a');
  b.cyl(0.1, 0.08, 0.16, W2, { p: [0, 0.8, 0], seg: 10 });
  gable(b, 1.05, 0.8, 0.38, 1.5, ['#b8402f', '#3f7fb5', '#4f9070', '#d08a3a'][v]);
});

def('garden', 'pots', 'Chậu hoa', 0.35, (b, v) => {
  V(3, (i, a) => {
    const x = Math.cos(a) * 0.22,
      z = Math.sin(a) * 0.2,
      s = 0.8 + i * 0.15;
    b.cyl(0.13 * s, 0.09 * s, 0.22 * s, ['#c9683c', '#e8e0d4', '#5f8fb8'][i], { p: [x, 0.11 * s, z], seg: 14 });
    bushy(b.push([x, 0.2 * s, z]), 0.2 * s, '#3f7a2f', '#7db548', false, i + 1);
    V(6, (k, q) =>
      b.ball(0.04, BL[(i + v) % 5], {
        p: [Math.cos(q) * 0.1 * s, 0.13 * s + (k % 2) * 0.04, Math.sin(q) * 0.1 * s],
        det: 1,
      }),
    );
    b.pop();
  });
});

def('garden', 'arbor', 'Giàn hoa', 0.8, (b, v) => {
  for (const x of [-0.7, 0.7]) for (const z of [-0.4, 0.4]) bx(b, 0.1, 2.4, 0.1, '#f6efe4', [x, 0.7, z]);
  for (const z of [-0.4, 0.4]) bx(b, 1.7, 0.1, 0.08, '#f6efe4', [0, 1.92, z]);
  V(6, i => bx(b, 0.07, 0.07, 1.1, '#f6efe4', [i * 0.3 - 0.75, 2.0, 0]));
  const r = rng(v + 1),
    c = ['#e86fae', '#b48cff', '#ff9a4d', '#ffffff'][v];
  V(46, () => {
    const top = r() < 0.6,
      x = top ? (r() - 0.5) * 1.7 : r() < 0.5 ? -0.7 : 0.7,
      y = top ? 2.05 + r() * 0.12 : 0.4 + r() * 1.6,
      z = (r() - 0.5) * (top ? 1.1 : 0.95);
    b.ball(0.1 + r() * 0.05, r() < 0.45 ? c : '#5f9f3c', { p: [x, y, z], det: 1, sway0: 0.02 });
  });
});

def(
  'garden',
  'lotus',
  'Hoa sen',
  0.5,
  (b, v) => {
    const r = rng(v + 6);
    V(5, (i, a) => {
      const x = Math.cos(a) * 0.4 * r(),
        z = Math.sin(a) * 0.4 * r();
      b.add(new T.CylinderGeometry(0.22, 0.2, 0.025, 18, 1, false, 0.3, 5.7), '#3f9a55', {
        p: [x * 1.5, 0.03 + i * 0.006, z * 1.5],
        r: [0, a, 0],
        top: '#6fc06a',
      });
    });
    for (const [x, z, s] of [
      [0.05, 0.05, 1],
      [-0.35, 0.2, 0.7],
    ])
      for (let q = 0; q < 2; q++)
        V(7, (k, a) =>
          b.add(sph(0.09 * s, 8, 6), '#ff8fbe', {
            p: [
              x + Math.cos(a + q * 0.4) * (0.1 - q * 0.05) * s,
              0.11 + q * 0.04,
              z + Math.sin(a + q * 0.4) * (0.1 - q * 0.05) * s,
            ],
            r: [0, -a - q * 0.4, 0.9 + q * 0.3],
            s: [1.15, 0.3, 0.6],
            top: '#ffe3ef',
          }),
        );
  },
  { water: true, land: false },
);

def('garden', 'ringbed', 'Bồn hoa tròn', 0.8, (b, v) => {
  b.cyl(0.75, 0.78, 0.7, '#c3b8b4', { p: [0, -0.1, 0], seg: 24 });
  b.cyl(0.66, 0.66, 0.04, '#6b4731', { p: [0, 0.25, 0], seg: 24 });
  b.push([0, 0.24, 0]);
  V(3, q =>
    V(6 + q * 6, (i, a) =>
      stemFlower(
        b,
        Math.cos(a) * (0.12 + q * 0.22),
        Math.sin(a) * (0.12 + q * 0.22),
        0.34 - q * 0.08,
        BL[(q + v) % 5],
        { r: 0.065 },
      ),
    ),
  );
  b.pop();
});

def('garden', 'hydrangea', 'Cẩm tú cầu', 0.45, (b, v) => {
  bushy(b, 0.6, '#2f6a30', '#5f9f3c', false, v + 3);
  V(9, (i, a) =>
    b.ball(0.15, pick(v + (i % 2), '#7f9cf5', '#b48cff', '#ff9fc8', '#8fd0ff', '#d0a8ff'), {
      p: [i ? Math.cos(a) * 0.36 : 0, 0.3 + (i ? (i % 3) * 0.1 : 0.28), i ? Math.sin(a) * 0.36 : 0],
      det: 1,
      var: 0.06,
    }),
  );
});

def('garden', 'flowerarch', 'Cổng hoa', 0.8, (b, v) => {
  const c = pick(v, '#ff7fa0', '#ffffff', '#b48cff', '#ffb84a'),
    r = rng(v + 1);
  b.add(tor(0.72, 0.05, 6, 24, PI), '#f6efe4', { p: [0, 1.25, 0] });
  for (const s of [-1, 1]) b.cyl(0.05, 0.05, 1.5, '#f6efe4', { p: [s * 0.72, 0.5, 0], seg: 7 });
  V(54, i => {
    const t = i / 53;
    let x, y;
    if (t < 0.28) {
      x = -0.72;
      y = (t / 0.28) * 1.25;
    } else if (t > 0.72) {
      x = 0.72;
      y = ((1 - t) / 0.28) * 1.25;
    } else {
      const a = PI * (1 - (t - 0.28) / 0.44);
      x = Math.cos(a) * 0.72;
      y = 1.25 + Math.sin(a) * 0.72;
    }
    b.ball(0.09 + r() * 0.05, i % 3 ? c : '#5f9f3c', {
      p: [x + (r() - 0.5) * 0.12, y + (r() - 0.5) * 0.1, (r() - 0.5) * 0.22],
      det: 1,
    });
  });
});

def(
  'garden',
  'beehive',
  'Tổ ong',
  0.4,
  (b, v) => {
    bx(b, 0.6, 0.08, 0.6, W1, [0, 0.3, 0]);
    for (const x of [-0.22, 0.22]) for (const z of [-0.22, 0.22]) bx(b, 0.06, 0.5, 0.06, W1, [x, 0.05, z]);
    V(5, i =>
      b.add(tor(0.24 - Math.abs(i - 1.4) * 0.045, 0.075, 8, 18), i % 2 ? '#e8b03a' : '#f0c455', {
        p: [0, 0.42 + i * 0.11, 0],
        r: [HP, 0, 0],
      }),
    );
    b.cyl(0.2, 0.22, 0.5, '#d89a2a', { p: [0, 0.6, 0], seg: 16 });
    b.ball(0.06, '#4a2f18', { p: [0, 0.5, 0.27], det: 1 });
    V(4, (i, a) =>
      b.ball(0.03, '#ffd23f', { p: [Math.cos(a + 1) * 0.42, 0.65 + i * 0.12, Math.sin(a + 1) * 0.42], det: 1 }),
    );
  },
  { v: 1 },
);

def(
  'garden',
  'grape',
  'Giàn nho',
  0.9,
  (b, v) => {
    const r = rng(v + 3),
      c = v % 2 ? '#a8c84a' : '#6b3f98';
    for (const x of [-0.75, 0, 0.75]) bx(b, 0.08, 1.7, 0.08, W1, [x, 0.5, 0]);
    for (const y of [0.7, 1.2]) b.bar([-0.8, y, 0], [0.8, y, 0], 0.015, '#8a8f9c');
    V(34, () =>
      b.add(sph(0.15, 7, 5), '#5a9a3a', {
        p: [(r() - 0.5) * 1.6, 0.6 + r() * 0.75, (r() - 0.5) * 0.3],
        s: [1, 0.8, 0.35],
        r: [r(), r() * 3, 0],
        top: '#9ccc54',
      }),
    );
    V(8, i => {
      const x = (i - 3.5) * 0.2,
        y = 0.62 + (i % 2) * 0.4;
      V(6, k => b.ball(0.045, c, { p: [x + ((k % 3) - 1) * 0.05, y - Math.floor(k / 3) * 0.07, 0.17], det: 1 }));
    });
  },
  { v: 2, line: 1.6 },
);

def(
  'garden',
  'cabbage',
  'Luống bắp cải',
  1,
  (b, v) => {
    bed(b, 2.1, 1.3);
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 3; j++) {
        const x = (i - 2) * 0.4,
          z = (j - 1) * 0.4,
          c = v % 2 ? '#8a4f98' : '#8cc860';
        b.ball(0.12, c, { p: [x, 0.25, z], det: 2, top: v % 2 ? '#c48ad0' : '#d5f0a0' });
        V(5, (k, a) =>
          b.add(sph(0.12, 7, 5), v % 2 ? '#6f8f7a' : '#5fa848', {
            p: [x + Math.cos(a) * 0.1, 0.2, z + Math.sin(a) * 0.1],
            r: [Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6],
            s: [1, 0.25, 1],
          }),
        );
      }
  },
  { v: 2, oval: [1.25, 0.85] },
);

def(
  'garden',
  'melon',
  'Ruộng dưa hấu',
  1,
  (b, v) => {
    bed(b, 2.1, 1.3);
    const r = rng(v + 8);
    V(7, i => {
      const x = ((i % 4) - 1.5) * 0.48,
        z = i < 4 ? -0.3 : 0.3;
      b.add(sph(0.17), '#3f8a3a', { p: [x, 0.3, z], s: [1.25, 0.95, 1] });
      V(4, (k, a) => b.add(tor(0.172, 0.014, 4, 18), '#a8d870', { p: [x, 0.3, z], r: [a / 2, 0, 0], s: [1.25, 1, 1] }));
      V(3, () =>
        b.add(sph(0.12, 6, 4), '#5fa848', {
          p: [x + (r() - 0.5) * 0.5, 0.2, z + (r() - 0.5) * 0.35],
          s: [1, 0.25, 0.8],
        }),
      );
    });
    b.push([0.85, 0.2, 0.38], [0, 0, 0.3]);
    b.add(new T.CylinderGeometry(0.17, 0.17, 0.06, 16, 1, false, 0, PI), '#ff5a5f', { r: [HP, 0, 0] });
    b.add(new T.CylinderGeometry(0.19, 0.19, 0.055, 16, 1, false, 0, PI), '#3f8a3a', {
      r: [HP, 0, 0],
      p: [0, 0, -0.004],
    });
    b.pop();
  },
  { v: 1, oval: [1.25, 0.85] },
);

def(
  'garden',
  'wheat',
  'Ruộng lúa mì',
  1.1,
  (b, v) => {
    b.add(rbox(2.3, 0.7, 1.5, 0.05), '#8a6238', { p: [0, -0.25, 0] });
    const r = rng(v + 4);
    for (let i = 0; i < 15; i++)
      for (let j = 0; j < 9; j++) {
        const h = 0.5 + r() * 0.12,
          x = (i - 7) * 0.15,
          z = (j - 4) * 0.16;
        b.cyl(0.01, 0.014, h, '#d8b048', { p: [x, 0.1 + h / 2, z], seg: 4, sway: 0.1 });
        b.add(caps(0.028, 0.1), '#f2d060', { p: [x, 0.1 + h, z], sway0: 0.1 });
      }
  },
  { v: 1, oval: [1.35, 0.9] },
);

def('garden', 'barrow', 'Xe cút kít', 0.5, (b, v) => {
  b.add(new T.CylinderGeometry(0.42, 0.26, 0.3, 4, 1), pick(v, GREEN, RED, BLUE, '#e8963a'), {
    p: [0, 0.42, 0],
    r: [0, PI / 4, 0],
    s: [1.2, 1, 0.85],
  });
  wheel(b, 0.5, 0.16, 0, 0.16, 0.08);
  for (const z of [-0.2, 0.2]) {
    b.bar([0.5, 0.18, z * 0.4], [-0.75, 0.5, z], 0.025, W2);
    b.bar([-0.25, 0.38, z], [-0.32, 0, z], 0.022, W2);
  }
  V(9, (i, a) =>
    b.ball(0.1, i % 3 ? '#6b4731' : '#7db548', { p: [Math.cos(a) * 0.2, 0.58, Math.sin(a) * 0.15], det: 1 }),
  );
});

def('garden', 'gnome', 'Chú lùn vườn', 0.25, (b, v) => {
  b.add(caps(0.15, 0.14), pick(v, BLUE, RED, GREEN, '#8a63d2'), { p: [0, 0.22, 0] });
  b.ball(0.12, '#f5cba7', { p: [0, 0.48, 0.02], det: 2 });
  b.add(cone(0.13, 0.26, 12), '#ffffff', { p: [0, 0.36, 0.08], r: [PI, 0, 0] });
  b.add(cone(0.15, 0.42, 14), pick(v, RED, GREEN, '#8a63d2', '#ffb42e'), { p: [0, 0.74, 0], r: [-0.08, 0, 0] });
  b.ball(0.03, '#f0a888', { p: [0, 0.47, 0.14], det: 1 });
  eyes(b, 0, 0.51, 0.125, 0.045, 0.014);
  for (const s of [-1, 1]) b.add(sph(0.07, 8, 5), DK, { p: [s * 0.08, 0.03, 0.06], s: [1, 0.6, 1.4] });
});

def('garden', 'birdhouse', 'Nhà chim', 0.25, (b, v) => {
  b.cyl(0.035, 0.045, 1.5, W1, { p: [0, 0.6, 0], seg: 7 });
  bx(b, 0.34, 0.36, 0.3, pick(v, '#fff0dc', '#9fd0e8', '#ffc4c9', '#d5e6a8'), [0, 1.45, 0]);
  for (const s of [-1, 1])
    bx(b, 0.32, 0.04, 0.42, pick(v, RED, BLUE, '#d05a78', GREEN), [s * 0.11, 1.71, 0], { r: [0, 0, -s * 0.7] });
  disc(b, 0.07, 0.02, '#3a2a20', [0, 1.48, 0.15]);
  b.bar([0, 1.36, 0.15], [0, 1.36, 0.26], 0.014, W1);
});

def(
  'garden',
  'trellis',
  'Giàn bầu',
  0.9,
  (b, v) => {
    for (const x of [-0.7, 0.7])
      for (const z of [-0.4, 0.4]) b.cyl(0.04, 0.05, 1.7, '#b99a5a', { p: [x, 0.6, z], seg: 6 });
    for (let i = 0; i < 6; i++) b.bar([i * 0.28 - 0.7, 1.42, -0.5], [i * 0.28 - 0.7, 1.42, 0.5], 0.02, '#c9aa6a');
    const r = rng(v);
    V(30, () =>
      b.add(sph(0.16, 7, 5), '#4f9a3a', {
        p: [(r() - 0.5) * 1.6, 1.48 + r() * 0.06, (r() - 0.5) * 1.05],
        s: [1, 0.3, 1],
        top: '#9ccc54',
      }),
    );
    V(6, i => {
      const x = ((i % 3) - 1) * 0.45,
        z = i < 3 ? -0.22 : 0.22,
        l = 0.24 + r() * 0.14;
      b.add(caps(0.07, l), v % 2 ? '#d8a03a' : '#a8d878', { p: [x, 1.3 - l / 2, z] });
    });
  },
  { v: 2 },
);

def(
  'garden',
  'strawberry',
  'Chậu dâu tây',
  0.5,
  (b, v) => {
    bx(b, 0.95, 0.3, 0.42, W2, [0, 0.12, 0]);
    const r = rng(v + 5);
    V(14, () =>
      b.add(sph(0.1, 7, 5), '#4f9a3a', {
        p: [(r() - 0.5) * 0.85, 0.32 + r() * 0.06, (r() - 0.5) * 0.35],
        s: [1, 0.4, 1],
        r: [r(), 0, r()],
        top: '#8fcc55',
      }),
    );
    V(11, () =>
      b.add(cone(0.05, 0.1, 8), '#e8303a', {
        p: [(r() - 0.5) * 0.85, 0.27 + r() * 0.06, 0.2 + r() * 0.06],
        r: [PI, 0, 0],
      }),
    );
    V(4, () => b.ball(0.03, '#ffffff', { p: [(r() - 0.5) * 0.8, 0.42, (r() - 0.5) * 0.3], det: 1 }));
  },
  { v: 1, line: 1 },
);
