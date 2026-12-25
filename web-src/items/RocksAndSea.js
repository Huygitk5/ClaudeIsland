// Đá và biển
import * as T from 'three';
import { rng } from '../Util.js';
import { def } from './DefineItem.js';
import { HP, PI, V, W1, W2, W3, bx, cone, curve, pick, poly, rk, sph } from './ModelKit.js';

def('nature', 'rock', 'Tảng đá', 0.45, (b, v) => {
  rk(b, v * 7 + 3, 0, 0.15, 0, [0.55, 0.48, 0.5]);
  rk(b, v + 30, 0.5, 0.05, 0.15, [0.24, 0.2, 0.22]);
});

def('nature', 'boulder', 'Đá lớn', 0.9, (b, v) => {
  rk(b, v * 5 + 8, 0, 0.35, 0, [1.1, 0.95, 0.95], '#b09f92');
  rk(b, v + 40, -0.85, 0.1, 0.4, [0.5, 0.42, 0.45], '#9b8f8c');
  rk(b, v + 50, 0.8, 0.05, 0.45, [0.38, 0.33, 0.35]);
});

def('nature', 'cliff', 'Vách đá', 1, (b, v) => {
  rk(b, v * 3 + 21, 0, 0.7, 0, [0.95, 1.6, 0.8], '#a8998f');
  rk(b, v + 60, 0.8, 0.3, 0.1, [0.6, 1.1, 0.6], '#b8a596');
  rk(b, v + 70, -0.75, 0.2, 0.15, [0.65, 0.85, 0.6], '#9b8f8c');
});

def(
  'nature',
  'arch',
  'Vòm đá',
  1.3,
  (b, v) => {
    V(9, i => {
      const a = (i / 8) * PI;
      rk(
        b,
        i + v * 9 + 80,
        Math.cos(a) * 1.15,
        Math.sin(a) * 1.55 - 0.1,
        0,
        [0.5, 0.46, 0.5],
        i % 2 ? '#b09f92' : '#a08f88',
        i > 2 && i < 6 ? '#7dac48' : null,
      );
    });
  },
  { water: true, oval: [1.5, 0.5] },
);

def('nature', 'crystal', 'Pha lê', 0.5, (b, v) => {
  const c = [
    ['#7a5fe8', '#d0c0ff'],
    ['#2fa8e0', '#c0f0ff'],
    ['#e85fa8', '#ffd0ea'],
    ['#3fc88a', '#c8ffe0'],
  ][v];
  V(7, (i, a) => {
    const h = i ? 0.5 + ((i * 5) % 4) * 0.13 : 1.25,
      x = i ? Math.cos(a) * 0.26 : 0,
      z = i ? Math.sin(a) * 0.26 : 0;
    b.push([x, 0, z], [Math.sin(a) * 0.35 * (i ? 1 : 0), 0, -Math.cos(a) * 0.35 * (i ? 1 : 0)]);
    b.add(new T.CylinderGeometry(0.11, 0.13, h, 6), c[0], { p: [0, h / 2 - 0.1, 0], top: c[1], glow: 1.3, flat: true });
    b.add(cone(0.11, 0.2, 6), c[1], { p: [0, h, 0], glow: 1.5, flat: true });
    b.pop();
  });
  rk(b, 91, 0.1, 0, 0.15, [0.4, 0.16, 0.35], '#8b7f8c', null);
});

def(
  'nature',
  'driftwood',
  'Khúc gỗ',
  0.5,
  (b, v) => {
    b.add(new T.CylinderGeometry(0.16, 0.2, 1.3, 12), '#8a6a4c', { p: [0, 0.16, 0], r: [0, 0, PI / 2], var: 0.05 });
    for (const s of [-1, 1])
      b.add(new T.CylinderGeometry(s > 0 ? 0.13 : 0.17, s > 0 ? 0.13 : 0.17, 0.02, 12), '#e0c094', {
        p: [s * 0.655, 0.16, 0],
        r: [0, 0, PI / 2],
      });
    b.bar([0.2, 0.25, 0], [0.35, 0.6, 0.1], 0.05, '#8a6a4c');
    b.add(sph(0.12, 8, 6), '#7dac48', { p: [-0.2, 0.33, 0], s: [1.8, 0.4, 1] });
  },
  { oval: [0.7, 0.25] },
);

def('nature', 'star', 'Sao biển và vỏ ốc', 0.3, (b, v) => {
  b.push([-0.12, 0.05, 0], [0, v, 0], 0.9);
  V(5, (k, a) => {
    b.push([0, 0, 0], [0, a, 0]);
    b.add(cone(0.09, 0.36, 6), ['#ef5b4a', '#ff9a3c', '#c96fd8', '#ffcf4a'][v], {
      p: [0, 0, 0.16],
      r: [PI / 2, 0, 0],
      s: [1, 1, 0.5],
    });
    b.pop();
  });
  b.ball(0.1, ['#ff7f66', '#ffb45c', '#dc92e8', '#ffe07a'][v], { s: [1, 0.5, 1], det: 1 });
  b.pop();
  b.push([0.3, 0.06, 0.12], [0, 1, 0]);
  V(5, i => b.add(sph(0.1 - i * 0.017, 10, 8), '#ffe6cc', { p: [0, i * 0.01, i * 0.075], top: '#ffc9a8' }));
  b.pop();
});

def(
  'nature',
  'coral',
  'San hô',
  0.45,
  (b, v) => {
    const c = ['#ff6f7f', '#ff9a4d', '#c96fd8', '#ffd34f'][v],
      r = rng(v + 1);
    V(7, (i, a) => {
      const h = 0.5 + r() * 0.5,
        x = Math.cos(a) * 0.18,
        z = Math.sin(a) * 0.18;
      curve(
        b,
        [
          [x, -0.3, z],
          [x * 1.6, h * 0.4, z * 1.6],
          [x * 1.9 + 0.06, h, z * 1.9],
        ],
        0.075,
        0.05,
        c,
      );
      b.ball(0.065, c, { p: [x * 1.9 + 0.06, h, z * 1.9], det: 1 });
    });
  },
  { water: true },
);

def(
  'nature',
  'boat',
  'Thuyền gỗ',
  0.9,
  (b, v) => {
    const c = ['#c23a2b', '#3f7fb5', '#4f9070', '#e8963a'][v];
    for (let i = 0; i < 12; i++) {
      const t = (i + 0.5) / 12,
        w = Math.sin(0.35 + t * 2.44) * 0.42,
        x = t * 2.2 - 1.1,
        y = 0.1 + Math.pow(Math.abs(t - 0.5) * 2, 3) * 0.28;
      for (const s of [-1, 1]) {
        b.box(0.2, 0.3, 0.06, c, { p: [x, y + 0.08, s * w], r: [s * 0.35, -s * Math.cos(0.35 + t * 2.44) * 0.55, 0] });
        b.box(0.2, 0.05, 0.09, '#f6efe4', {
          p: [x, y + 0.25, s * (w + 0.05)],
          r: [0, -s * Math.cos(0.35 + t * 2.44) * 0.55, 0],
        });
      }
      b.box(0.2, 0.06, w * 2, W2, { p: [x, y - 0.06, 0] });
    }
    for (const x of [-0.4, 0.35]) bx(b, 0.2, 0.05, 0.82, W3, [x, 0.26, 0]);
    for (const s of [-1, 1]) b.bar([0.1, 0.3, s * 0.3], [-0.5, 0.42, s * 1.0], 0.025, W3);
  },
  { water: true, bob: true, oval: [1.2, 0.5] },
);

def(
  'nature',
  'sail',
  'Thuyền buồm',
  1.1,
  (b, v) => {
    const c = ['#c23a2b', '#3f7fb5', '#4f9070', '#e8963a'][v];
    for (let i = 0; i < 14; i++) {
      const t = (i + 0.5) / 14,
        w = Math.sin(0.25 + t * 2.3) * 0.46,
        x = t * 2.6 - 1.3,
        y = 0.16 + Math.pow(Math.max(0, t - 0.5) * 2, 3) * 0.25;
      bx(b, 0.2, 0.5, w * 2, c, [x, y, 0], { q: 0.06 });
      b.box(0.2, 0.06, w * 2 + 0.06, '#f6efe4', { p: [x, y + 0.26, 0] });
    }
    b.cyl(0.04, 0.05, 2.6, W1, { p: [0.1, 1.6, 0], seg: 8 });
    const s1 = new T.Shape();
    s1.moveTo(0, 0);
    s1.lineTo(-1.15, 0.05);
    s1.lineTo(0, 2.1);
    b.add(new T.ExtrudeGeometry(s1, { depth: 0.03, bevelEnabled: false }), '#fff8ee', {
      p: [0.05, 0.65, 0],
      top: '#ffffff',
    });
    const s2 = new T.Shape();
    s2.moveTo(0, 0);
    s2.lineTo(0.95, 0);
    s2.lineTo(0, 1.8);
    b.add(new T.ExtrudeGeometry(s2, { depth: 0.03, bevelEnabled: false }), c, { p: [0.17, 0.65, 0], top: '#fff0dc' });
  },
  { water: true, bob: true, land: false, oval: [1.4, 0.5] },
);

def(
  'nature',
  'buoy',
  'Phao tiêu',
  0.35,
  (b, v) => {
    b.cyl(0.3, 0.22, 0.35, '#e2463a', { p: [0, 0.08, 0], seg: 16 });
    b.add(cone(0.24, 0.7, 14), '#fff6ea', { p: [0, 0.6, 0] });
    b.cyl(0.13, 0.17, 0.2, '#e2463a', { p: [0, 0.62, 0], seg: 14 });
    b.ball(0.09, '#ffd24d', { p: [0, 1.0, 0], det: 2, glow: 6 });
  },
  { water: true, bob: true, land: false, v: 1 },
);

def(
  'nature',
  'iceberg',
  'Tảng băng',
  1,
  (b, v) => {
    rk(b, v * 5 + 4, 0, 0.25, 0, [1.0, 1.0, 0.8], '#cfe8f8', '#ffffff');
    rk(b, v + 33, 0.75, 0, 0.3, [0.45, 0.5, 0.4], '#bfe0f5', '#ffffff');
    rk(b, v + 44, -0.7, 0.05, -0.1, [0.5, 0.7, 0.45], '#d8eefa', '#ffffff');
  },
  { water: true, bob: true },
);

def(
  'nature',
  'volcano',
  'Núi lửa nhỏ',
  1.6,
  (b, v) => {
    const r = rng(4),
      g = new T.LatheGeometry(
        [
          [1.75, -0.4],
          [1.35, 0.3],
          [0.85, 1.3],
          [0.5, 2.1],
          [0.4, 2.15],
          [0.3, 1.9],
        ].map(p => new T.Vector2(...p)),
        16,
      ),
      P = g.attributes.position;
    for (let i = 0; i < P.count; i++) {
      const k = 0.92 + (((i * 7919) % 17) / 17) * 0.16;
      P.setX(i, P.getX(i) * k);
      P.setZ(i, P.getZ(i) * k);
    }
    g.computeVertexNormals();
    b.add(g, '#5a4a4c', { top: '#7a5f58' });
    b.cyl(0.4, 0.4, 0.05, '#ff6a1f', { p: [0, 2.0, 0], seg: 16, glow: 5 });
    V(5, (i, a) => {
      let q = [Math.cos(a) * 0.45, 2.12, Math.sin(a) * 0.45];
      for (let k = 1; k < 5; k++) {
        const R = 0.45 + k * 0.2,
          p = [Math.cos(a + (r() - 0.5) * 0.3) * R, 2.12 - k * 0.42, Math.sin(a + (r() - 0.5) * 0.3) * R];
        b.bar(q, p, 0.09 - k * 0.012, '#ff7a1f', { glow: 4 });
        q = p;
      }
    });
  },
  { v: 1, water: true, smoke: [0, 2.3, 0], light: [0, 2.8, 0] },
);

def(
  'nature',
  'geyser',
  'Suối nước nóng',
  0.8,
  (b, v) => {
    V(11, (i, a) =>
      rk(b, i + 3, Math.cos(a) * 0.65, 0.02, Math.sin(a) * 0.65, [0.22, 0.2, 0.2], i % 2 ? '#b8a596' : '#a08f88', null),
    );
    b.cyl(0.6, 0.6, 0.06, '#6fd8d0', { p: [0, 0.06, 0], seg: 22, glow: 0.5 });
    b.cyl(0.3, 0.3, 0.062, '#a8f0e8', { p: [0, 0.062, 0], seg: 18, glow: 0.5 });
  },
  { v: 1, spray: [0, 0.15, 0], smoke: [0, 0.3, 0] },
);

def(
  'nature',
  'cave',
  'Hang đá',
  1.4,
  (b, v) => {
    V(9, i => {
      const a = (i / 8) * PI;
      rk(
        b,
        i + 21,
        Math.cos(a) * 0.95,
        Math.sin(a) * 1.15 - 0.05,
        0.3,
        [0.5, 0.46, 0.5],
        i % 2 ? '#a08f88' : '#8f7f7a',
        i > 2 && i < 6 ? '#7dac48' : null,
      );
    });
    rk(b, 41, 0, 0.6, -0.5, [1.35, 1.2, 0.8], '#8f7f7a');
    b.add(new T.CircleGeometry(0.85, 22), '#1a1620', { p: [0, 0.35, 0.32] });
    b.ball(0.05, '#ffd24d', { p: [-0.2, 0.5, 0.36], det: 1, glow: 5 });
    b.ball(0.05, '#ffd24d', { p: [0.02, 0.5, 0.36], det: 1, glow: 5 });
  },
  { v: 1 },
);

def(
  'nature',
  'stones',
  'Vòng đá cổ',
  1.4,
  (b, v) => {
    V(8, (i, a) => {
      b.push([Math.cos(a) * 1.15, 0, Math.sin(a) * 1.15], [0, -a, 0]);
      bx(b, 0.28, 1.7, 0.48, i % 2 ? '#a89c98' : '#978c8c', [0, 0.6, 0], { var: 0.06 });
      b.pop();
      if (i % 2 === 0) {
        const c = a + PI / 8;
        b.push([Math.cos(c) * 1.08, 1.52, Math.sin(c) * 1.08], [0, -c, 0]);
        bx(b, 0.32, 0.22, 1.25, '#b8aca6', [0, 0, 0]);
        b.pop();
      }
    });
  },
  { v: 1 },
);

def(
  'nature',
  'totem',
  'Tượng đảo Phục Sinh',
  0.5,
  (b, v) => {
    bx(b, 0.6, 1.9, 0.5, '#8f8789', [0, 0.7, 0], { q: 0.12, top: '#b0a8a4' });
    bx(b, 0.66, 0.16, 0.3, '#9a9290', [0, 1.35, 0.2]);
    bx(b, 0.16, 0.5, 0.22, '#a39b98', [0, 1.1, 0.32]);
    bx(b, 0.34, 0.08, 0.12, '#7a7274', [0, 0.72, 0.26]);
    for (const s of [-1, 1]) {
      bx(b, 0.1, 0.5, 0.2, '#9a9290', [s * 0.33, 1.1, 0]);
      b.box(0.14, 0.08, 0.04, '#4a4448', { p: [s * 0.17, 1.24, 0.25] });
    }
  },
  { v: 1 },
);

def(
  'nature',
  'fossil',
  'Xương khủng long',
  0.9,
  (b, v) => {
    const c = '#f0e6d0';
    curve(
      b,
      [
        [-1.1, 0.15, 0],
        [-0.6, 0.4, 0],
        [0, 0.62, 0],
        [0.5, 0.55, 0],
        [0.85, 0.8, 0],
      ],
      0.045,
      0.06,
      c,
    );
    V(6, i => {
      const x = i * 0.17 - 0.4;
      for (const s of [-1, 1])
        curve(
          b,
          [
            [x, 0.58, 0],
            [x, 0.5, s * 0.28],
            [x, 0.12, s * 0.3],
          ],
          0.028,
          0.018,
          c,
        );
    });
    b.add(sph(0.2), c, { p: [1.0, 0.88, 0], s: [1.4, 0.8, 0.8] });
    b.ball(0.055, '#3a3038', { p: [0.98, 0.94, 0.14], det: 1 });
    V(5, i => b.add(cone(0.02, 0.07, 4), '#ffffff', { p: [1.02 + i * 0.05, 0.73, 0.1], r: [PI, 0, 0] }));
  },
  { v: 1, oval: [1.15, 0.4] },
);

def(
  'nature',
  'seaweed',
  'Rong biển',
  0.4,
  (b, v) => {
    V(9, (i, a) => {
      const h = 0.6 + (i % 3) * 0.25,
        x = Math.cos(a) * 0.22,
        z = Math.sin(a) * 0.22,
        c = pick(v, '#3f9a5a', '#a8503f');
      curve(
        b,
        [
          [x, -0.5, z],
          [x + 0.08, h * 0.3 - 0.3, z],
          [x - 0.08, h * 0.65 - 0.2, z],
          [x + 0.05, h, z],
        ],
        0.045,
        0.015,
        c,
        { sw: 0.14 },
      );
    });
  },
  { v: 2, water: true, land: false },
);

def(
  'nature',
  'lily',
  'Lá súng',
  0.5,
  (b, v) => {
    const r = rng(v + 3);
    V(8, (i, a) => {
      const d = i ? 0.28 + r() * 0.25 : 0;
      b.add(new T.CylinderGeometry(0.17, 0.16, 0.02, 16, 1, false, 0.3, 5.7), '#4fa85a', {
        p: [Math.cos(a) * d, 0.03 + i * 0.004, Math.sin(a) * d],
        r: [0, a * 2, 0],
        top: '#7fcc6a',
      });
      if (i % 4 === 1)
        V(6, (k, q) =>
          b.add(sph(0.05, 6, 4), pick(v, '#ffffff', '#ffb3d0', '#d5b8ff', '#ffe08a'), {
            p: [Math.cos(a) * d + Math.cos(q) * 0.05, 0.08, Math.sin(a) * d + Math.sin(q) * 0.05],
            s: [1, 0.8, 1],
          }),
        );
    });
  },
  { water: true, land: false },
);

def(
  'nature',
  'bottle',
  'Thư trong chai',
  0.3,
  (b, v) => {
    b.push([0, 0.09, 0], [0, 0.5, HP - 0.15]);
    b.cyl(0.09, 0.09, 0.3, '#8fd0b0', { seg: 14 });
    b.cyl(0.035, 0.08, 0.1, '#8fd0b0', { p: [0, 0.2, 0], seg: 12 });
    b.cyl(0.04, 0.035, 0.09, '#c98f5a', { p: [0, 0.28, 0], seg: 9 });
    b.cyl(0.05, 0.05, 0.24, '#fff3d0', { p: [0, 0, 0.045], seg: 9 });
    b.pop();
  },
  { v: 1, water: true, bob: true },
);

def(
  'nature',
  'wreck',
  'Xác tàu đắm',
  1.4,
  (b, v) => {
    b.push([0, 0.1, 0], [0.25, 0, 0.16]);
    for (let i = 0; i < 9; i++) {
      const t = i / 8,
        x = t * 2.6 - 1.3,
        w = Math.sin(0.3 + t * 2.3) * 0.55;
      for (const s of [-1, 1])
        curve(
          b,
          [
            [x, -0.3, 0],
            [x, 0.05, s * w],
            [x, 0.65 + (i % 3) * 0.1, s * w * 1.1],
          ],
          0.05,
          0.035,
          i % 2 ? '#6b4c34' : '#5b3f2a',
        );
      if (i < 8 && i !== 4)
        for (const s of [-1, 1])
          for (const y of [0.1, 0.35])
            if ((i + (y > 0.2 ? 1 : 0)) % 3)
              b.box(0.34, 0.2, 0.05, '#7a5838', { p: [x + 0.16, y, s * (w * 1.02 + 0.02)], var: 0.1 });
    }
    b.bar([-1.4, -0.3, 0], [1.4, -0.25, 0], 0.07, '#5b3f2a');
    b.bar([0.1, 0, 0], [0.35, 1.9, 0.1], 0.06, '#6b4c34');
    b.bar([0.0, 1.4, -0.4], [0.55, 1.35, 0.5], 0.035, '#6b4c34');
    b.add(
      poly(
        [
          [0, 0],
          [0.7, -0.1],
          [0.5, -0.7],
          [0.1, -0.5],
        ],
        0.02,
      ),
      '#d8ccb4',
      { p: [0.0, 1.4, 0.1], sway0: 0.04 },
    );
    b.pop();
  },
  { v: 1, water: true, oval: [1.5, 0.7] },
);
