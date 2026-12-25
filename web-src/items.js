import * as T from 'three';
import { Builder, mix, rng } from './util.js';
import {
  WIN,
  bed,
  blossom,
  bunting,
  bushy,
  crate,
  garden,
  house,
  lantern,
  pine,
  rbox,
  tiles,
  windmill,
  windmillBlades,
  windowBox,
  xmasTree,
} from './props.js';
import { rockGeo } from './terrain.js';

export const W1 = '#8a5a34',
  W2 = '#a8713f',
  W3 = '#c08c5c',
  DK = '#5b3a24',
  ST = '#a89c98',
  S2 = '#c3b8b4';
export const PI = Math.PI,
  V = (n, f) => {
    for (let i = 0; i < n; i++) f(i, (i / n) * PI * 2);
  };
export const cone = (r, h, n = 14) => new T.ConeGeometry(r, h, n),
  caps = (r, h) => new T.CapsuleGeometry(r, h, 5, 12),
  sph = (r, a = 16, c = 10) => new T.SphereGeometry(r, a, c),
  tor = (r, t, a = 8, c = 24, arc = PI * 2) => new T.TorusGeometry(r, t, a, c, arc);
export const bx = (b, w, h, d, c, p, o = {}) => b.add(rbox(w, h, d, o.q ?? 0.04), c, { p, var: 0.05, ...o });
// thân tre / cành cong
export function curve(b, pts, r0, r1, c, o = {}) {
  pts.forEach(
    (p, i) =>
      i &&
      b.bar(pts[i - 1], p, mix(r0, r1, i / pts.length), c, { seg: 7, ...o, sway0: ((o.sw || 0) * i) / pts.length }),
  );
}
export function eyes(b, x, y, z, d, r = 0.035) {
  for (const s of [-1, 1]) b.ball(r, '#1d2230', { p: [x + s * d, y, z], det: 1 });
}
export function gable(b, w, d, h, y, c, o = 0.16) {
  const a = Math.atan2(h, d / 2),
    run = Math.hypot(d / 2 + o, (h * (d / 2 + o)) / (d / 2));
  for (const s of [0, PI]) {
    b.push([0, y + h, 0], [0, s, 0]);
    b.push([0, 0, 0], [a, 0, 0]);
    b.add(rbox(w + o * 2, 0.1, run, 0.03), c, { p: [0, 0.02, run / 2], var: 0.04 });
    b.pop();
    b.pop();
  }
  const sh = new T.Shape();
  sh.moveTo(-d / 2, 0);
  sh.lineTo(d / 2, 0);
  sh.lineTo(0, h);
  return new T.ExtrudeGeometry(sh, { depth: w, bevelEnabled: false });
}
export const attic = (b, g, w, y, c) => b.add(g, c, { p: [-w / 2, y, 0], r: [0, PI / 2, 0] });
export function door(b, x, y, z, w = 0.42, h = 0.8, c = '#99592d') {
  bx(b, w + 0.12, h + 0.08, 0.1, W1, [x, y + h / 2, z]);
  bx(b, w, h, 0.13, c, [x, y + h / 2 - 0.02, z + 0.01]);
  b.ball(0.03, '#ffd56b', { p: [x + w * 0.33, y + h * 0.45, z + 0.09], det: 1 });
}
export function win(b, x, y, z, w = 0.34, h = 0.4, ry = 0) {
  b.push([x, y, z], [0, ry, 0]);
  windowBox(b, w, h);
  b.pop();
}
export function base(b, w, d, c = '#94888c') {
  b.add(rbox(w, 1.2, d, 0.05), c, { p: [0, -0.45, 0], var: 0.05 });
}
export function roundBase(b, r, c = '#94888c') {
  b.cyl(r, r * 1.03, 1.2, c, { p: [0, -0.45, 0], seg: 24 });
}
export const ROOF = [
  ['#b8402f', '#c94b35', '#a8382c', '#d35a3e'],
  ['#3f7fb5', '#4a8dc4', '#356fa0'],
  ['#4f9070', '#5ca07e', '#437f62'],
  ['#d08a3a', '#dc9a4a', '#bf7b2f'],
];
export const BL = ['#ff7fa0', '#ffd34f', '#ffffff', '#b48cff', '#ff9a4d'];
export function stemFlower(b, x, z, h, c, o = {}) {
  b.cyl(0.012, 0.016, h, '#4f8f35', { p: [x, h / 2, z], seg: 4, sway: 0.06 });
  b.ball(o.r || 0.07, c, { p: [x, h, z], s: [1, o.f || 0.6, 1], det: 1, sway0: 0.06 });
}
export function quad(b, body, o) {
  // thú bốn chân
  const { l = 0.5, r = 0.2, y = 0.34, leg = body, lr = 0.05, belly } = o;
  b.add(caps(r, l), body, { p: [0, y, 0], r: [PI / 2, 0, 0], top: o.top });
  if (belly) b.add(caps(r * 0.85, l * 0.8), belly, { p: [0, y - r * 0.25, 0], r: [PI / 2, 0, 0] });
  for (const s of [-1, 1])
    for (const q of [-1, 1])
      b.cyl(lr, lr * 0.9, y - r * 0.4, leg, { p: [s * r * 0.6, (y - r * 0.4) / 2, q * l * 0.48], seg: 8 });
}

const C = {};
export const def = (cat, k, n, r, f, o = {}) => {
  C[k] = { cat, n, r, f, v: 4, ...o };
};

// ================================================================= CÂY
def('tree', 'pine', 'Cây thông', 0.7, (b, v) => pine(b, 1, v));
def('tree', 'tree', 'Cây tán tròn', 0.7, (b, v) => bushy(b, 1, '#437f2c', '#a3c94c', true, v + 1));
def('tree', 'apple', 'Cây táo', 0.7, (b, v) => {
  bushy(b, 1.05, '#3c7a2e', '#8cc04a', true, v + 3);
  const r = rng(v + 9);
  V(13, i => {
    const a = r() * 6.28,
      e = r() * 1.3 - 0.3;
    b.ball(0.075, '#e23b30', {
      p: [Math.cos(a) * Math.cos(e) * 0.76, 1.3 + Math.sin(e) * 0.6, Math.sin(a) * Math.cos(e) * 0.76],
      det: 2,
      sway0: 0.05,
    });
  });
});
def('tree', 'orange', 'Cây quất', 0.55, (b, v) => {
  bx(b, 0.55, 0.4, 0.55, '#3f7fb5', [0, 0.18, 0]);
  b.push([0, 0.2, 0]);
  bushy(b, 0.72, '#2f7030', '#6fae3c', true, v + 5);
  const r = rng(v + 2);
  V(20, i => {
    const a = r() * 6.28,
      e = r() * 1.5 - 0.4;
    b.ball(0.055, '#ff9a1f', {
      p: [Math.cos(a) * Math.cos(e) * 0.55, 0.93 + Math.sin(e) * 0.45, Math.sin(a) * Math.cos(e) * 0.55],
      det: 1,
      sway0: 0.04,
    });
  });
  b.pop();
});
def('tree', 'blossom', 'Hoa anh đào', 0.7, (b, v) => blossom(b, 1, 'pink', v + 2));
def('tree', 'mai', 'Cây mai vàng', 0.7, (b, v) => blossom(b, 0.95, 'mai', v + 4));
def('tree', 'maple', 'Cây phong', 0.7, (b, v) =>
  bushy(
    b,
    1.08,
    ['#b8371d', '#c8641c', '#a82a1f', '#c98a1c'][v],
    ['#ff9a3c', '#ffc34a', '#f0603a', '#ffe06a'][v],
    true,
    v + 7,
  ),
);
def('tree', 'birch', 'Cây bạch dương', 0.55, (b, v) => {
  b.cyl(0.06, 0.1, 2.2, '#f1efe8', { p: [0, 1, 0], seg: 8 });
  V(6, i => b.box(0.14, 0.035, 0.03, '#3a3a40', { p: [0, 0.35 + i * 0.26, 0.08 - i * 0.004] }));
  const r = rng(v);
  V(6, (i, a) =>
    b.add(new T.IcosahedronGeometry(1, 2), '#7fae3a', {
      p: [Math.cos(a) * 0.24, 1.75 + i * 0.16, Math.sin(a) * 0.24],
      s: [0.42 - i * 0.03, 0.36, 0.42 - i * 0.03],
      top: '#d3e06a',
      sway0: 0.07,
    }),
  );
});
def('tree', 'cypress', 'Cây bách', 0.4, (b, v) => {
  b.cyl(0.06, 0.08, 0.4, DK, { p: [0, 0.15, 0], seg: 7 });
  V(6, i =>
    b.add(new T.IcosahedronGeometry(1, 2), '#245c36', {
      p: [0, 0.55 + i * 0.42, 0],
      r: [0, i, 0],
      s: [0.36 - Math.abs(i - 1.6) * 0.055, 0.42, 0.36 - Math.abs(i - 1.6) * 0.055],
      top: '#4f8f45',
      sway0: 0.02 * i,
    }),
  );
});
def('tree', 'palm', 'Cây dừa', 0.5, (b, v) => {
  let q = [0, -0.1, 0];
  for (let i = 1; i <= 8; i++) {
    const p = [Math.pow(i / 8, 1.8) * 0.75, i * 0.36, 0];
    b.bar(q, p, 0.115 - i * 0.006, i % 2 ? '#a87b4d' : '#946a40', { seg: 8, sway0: i * 0.008 });
    q = p;
  }
  V(10, (i, a) => {
    let c = q;
    for (let j = 1; j <= 6; j++) {
      const t = j / 6,
        u = [
          q[0] + Math.cos(a) * t * 1.3,
          q[1] + Math.sin(t * 2.6) * 0.36 - t * t * 0.42,
          q[2] + Math.sin(a) * t * 1.3,
        ],
        m = u.map((e, k) => (e + c[k]) / 2);
      b.box(0.25, 0.025, 0.34 * (1.12 - t * 0.8), j % 2 ? '#4f9a3a' : '#74b84a', {
        p: m,
        r: [0, -a, Math.atan2(u[1] - c[1], 0.217)],
        sway0: 0.06 + t * 0.1,
      });
      c = u;
    }
  });
  V(3, (i, a) =>
    b.ball(0.11, '#7a4f2c', { p: [q[0] + Math.cos(a) * 0.14, q[1] - 0.1, Math.sin(a) * 0.14], det: 2, sway0: 0.06 }),
  );
});
def('tree', 'banana', 'Cây chuối', 0.5, (b, v) => {
  b.cyl(0.09, 0.14, 1.2, '#8fb35a', { p: [0, 0.55, 0], seg: 10, top: '#b9cf7a' });
  V(8, (i, a) => {
    let c = [0, 1.1, 0];
    for (let j = 1; j <= 5; j++) {
      const t = j / 5,
        u = [Math.cos(a) * t * 0.95, 1.1 + Math.sin(t * 2.3) * 0.62 - t * 0.1, Math.sin(a) * t * 0.95];
      b.box(0.21, 0.022, 0.36 * Math.sin(0.5 + t * 2.4), j % 2 ? '#4c9a3c' : '#62ae48', {
        p: u.map((e, k) => (e + c[k]) / 2),
        r: [0, -a, Math.atan2(u[1] - c[1], 0.19)],
        sway0: 0.05 + t * 0.08,
      });
      c = u;
    }
  });
  V(3, i => b.add(tor(0.13, 0.035, 6, 8, 1.8), '#ffd83f', { p: [0.18, 0.92 - i * 0.09, 0.05], r: [0, i, 1.2] }));
});
def('tree', 'bamboo', 'Bụi tre', 0.55, (b, v) => {
  const r = rng(v + 1);
  V(9, (i, a) => {
    const x = Math.cos(a) * 0.32 * r(),
      z = Math.sin(a) * 0.32 * r(),
      h = 2 + r() * 1.1,
      lx = Math.cos(a) * 0.4,
      lz = Math.sin(a) * 0.4;
    for (let j = 0; j < 7; j++) {
      const t = j / 7,
        u = (j + 1) / 7;
      b.bar(
        [x + lx * t * t, h * t, z + lz * t * t],
        [x + lx * u * u, h * u, z + lz * u * u],
        0.042,
        j % 2 ? '#7fae3f' : '#94c04c',
        { seg: 7, sway0: t * 0.1 },
      );
      if (j > 2)
        V(3, (k, w) =>
          b.add(sph(0.2, 6, 4), '#5f9f36', {
            p: [x + lx * u * u + Math.cos(w + i) * 0.2, h * u, z + lz * u * u + Math.sin(w + i) * 0.2],
            r: [0, -w - i, -0.4],
            s: [1.1, 0.1, 0.28],
            top: '#a5d05c',
            sway0: u * 0.13,
          }),
        );
    }
  });
});
def('tree', 'willow', 'Cây liễu', 0.8, (b, v) => {
  b.cyl(0.1, 0.19, 1.7, DK, { p: [0, 0.75, 0], seg: 9 });
  b.add(new T.IcosahedronGeometry(1, 3), '#5f9a3a', {
    p: [0, 1.95, 0],
    s: [0.8, 0.5, 0.8],
    top: '#a8d05a',
    sway0: 0.03,
  });
  V(26, (i, a) => {
    const R = 0.55 + (i % 3) * 0.14,
      L = 1.0 + ((i * 7) % 5) * 0.13;
    b.add(new T.CylinderGeometry(0.055, 0.015, L, 5), '#79b045', {
      p: [Math.cos(a) * R, 1.95 - L / 2, Math.sin(a) * R],
      top: '#a8d05a',
      sway0: 0.13,
    });
  });
});
def('tree', 'cactus', 'Xương rồng', 0.4, (b, v) => {
  b.add(caps(0.2, 0.95), '#4f9a4a', { p: [0, 0.6, 0], top: '#7cc05f' });
  for (const [s, y, h] of [
    [-1, 0.65, 0.35],
    [1, 0.9, 0.3],
  ]) {
    b.add(caps(0.1, 0.2), '#4f9a4a', { p: [s * 0.27, y, 0], r: [0, 0, PI / 2] });
    b.add(caps(0.1, h), '#5aa552', { p: [s * 0.42, y + h / 2 + 0.05, 0], top: '#7cc05f' });
  }
  b.ball(0.09, '#ff6f9c', { p: [0, 1.32, 0], det: 1 });
});
def('tree', 'bonsai', 'Bonsai', 0.4, (b, v) => {
  bx(b, 0.75, 0.22, 0.5, '#7a4a3a', [0, 0.1, 0]);
  curve(
    b,
    [
      [0, 0.2, 0],
      [0.13, 0.45, 0],
      [-0.05, 0.7, 0.03],
      [0.15, 0.95, 0],
    ],
    0.08,
    0.04,
    DK,
  );
  for (const [x, y, s] of [
    [0.2, 1.0, 0.34],
    [-0.24, 0.78, 0.27],
    [0.34, 0.68, 0.22],
  ])
    b.add(new T.IcosahedronGeometry(1, 2), '#2f7038', { p: [x, y, 0], s: [s, s * 0.5, s * 0.85], top: '#7cb84c' });
});
def('tree', 'dead', 'Cây khô', 0.45, (b, v) => {
  const r = rng(v + 3);
  curve(
    b,
    [
      [0, -0.1, 0],
      [0.05, 0.6, 0],
      [-0.04, 1.1, 0.03],
      [0.06, 1.7, 0],
    ],
    0.13,
    0.05,
    '#7d6a5c',
  );
  V(6, (i, a) =>
    curve(
      b,
      [
        [0, 0.7 + i * 0.16, 0],
        [Math.cos(a) * 0.32, 0.95 + i * 0.17, Math.sin(a) * 0.32],
        [Math.cos(a + 0.4) * 0.5, 1.3 + i * 0.16, Math.sin(a + 0.4) * 0.5],
      ],
      0.045,
      0.015,
      '#8a7668',
    ),
  );
});
def('tree', 'stump', 'Gốc cây', 0.35, (b, v) => {
  b.cyl(0.3, 0.38, 0.45, '#7a5434', { p: [0, 0.16, 0], seg: 12 });
  b.cyl(0.28, 0.28, 0.03, '#e0bb88', { p: [0, 0.4, 0], seg: 12 });
  b.add(tor(0.15, 0.012, 4, 16), '#b98a5a', { p: [0, 0.42, 0], r: [PI / 2, 0, 0] });
  V(3, (i, a) => {
    b.cyl(0.025, 0.03, 0.12, '#fff0dc', { p: [0.3 + i * 0.04, 0.2 + i * 0.1, 0.12 - i * 0.13], seg: 6 });
    b.add(sph(0.07, 10, 6), '#e2563f', { p: [0.3 + i * 0.04, 0.28 + i * 0.1, 0.12 - i * 0.13], s: [1, 0.6, 1] });
  });
});
def('tree', 'mush', 'Nấm khổng lồ', 0.55, (b, v) => {
  const c = ['#e2463a', '#5f8fe0', '#b46fd8', '#f0a03c'][v];
  b.cyl(0.17, 0.26, 1.0, '#fff3e0', { p: [0, 0.45, 0], seg: 14 });
  b.add(new T.SphereGeometry(0.78, 24, 12, 0, PI * 2, 0, PI / 2), c, { p: [0, 0.88, 0], s: [1, 0.8, 1] });
  b.cyl(0.76, 0.5, 0.1, '#ffe6cc', { p: [0, 0.86, 0], seg: 24 });
  V(9, (i, a) => {
    const e = (i % 3) * 0.35 + 0.3,
      y = Math.sin(e),
      q = Math.cos(e);
    b.ball(0.1, '#fffdf5', {
      p: [Math.cos(a) * q * 0.77, 0.88 + y * 0.61, Math.sin(a) * q * 0.77],
      s: [1, 0.6, 1],
      det: 1,
    });
  });
});
def('tree', 'bush', 'Bụi cây', 0.4, (b, v) => bushy(b, 0.62, '#3f7a2f', '#93c44c', false, v + 1));
def('tree', 'berry', 'Bụi quả mọng', 0.4, (b, v) => {
  bushy(b, 0.66, '#36702e', '#7db548', false, v + 2);
  const r = rng(v),
    c = ['#e23b4a', '#5a62d8', '#ff8a3c', '#c23bd0'][v];
  V(16, () => {
    const a = r() * 6.28,
      e = r() * 1.2;
    b.ball(0.05, c, {
      p: [Math.cos(a) * Math.cos(e) * 0.55, 0.15 + Math.sin(e) * 0.4, Math.sin(a) * Math.cos(e) * 0.55],
      det: 1,
    });
  });
});
def(
  'tree',
  'hedge',
  'Hàng rào cây',
  0.45,
  (b, v) => {
    bx(b, 1.02, 0.8, 0.42, '#3f7a30', [0, 0.3, 0], { top: '#8cc04a', q: 0.14 });
    const r = rng(v);
    V(16, () =>
      b.ball(0.1, '#6fa83e', {
        p: [(r() - 0.5) * 0.9, 0.2 + r() * 0.5, (r() < 0.5 ? -1 : 1) * 0.2],
        det: 1,
        s: [1, 0.8, 0.5],
      }),
    );
  },
  { line: 1 },
);

// ================================================================= HOA & VƯỜN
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
    const r = rng(v),
      g = v % 2 ? ['#d6a82e', '#f4d766'] : ['#5fa83a', '#a8dc5a'];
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

// ================================================================= NHÀ & CÔNG TRÌNH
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

// ================================================================= ĐƯỜNG, RÀO, CẦU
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

// ================================================================= TRANG TRÍ
def('deco', 'lantern', 'Đèn lồng gỗ', 0.35, (b, v) => lantern(b, [1.25, 1.45, 1.1, 1.6][v]), { light: [0, 1.6, 0] });
def(
  'deco',
  'redlan',
  'Đèn lồng đỏ',
  0.35,
  (b, v) => {
    b.cyl(0.045, 0.055, 2.1, W1, { p: [0, 0.85, 0], seg: 8 });
    b.bar([0, 1.85, 0], [0.42, 1.85, 0], 0.03, W1);
    b.ball(0.2, ['#e2382c', '#ffb42e', '#e2382c', '#ff7f9c'][v], { p: [0.38, 1.5, 0], s: [1, 0.85, 1], glow: 3.4 });
    for (const y of [1.68, 1.32]) b.cyl(0.08, 0.08, 0.05, '#ffcf5c', { p: [0.38, y, 0] });
    b.cyl(0.015, 0.05, 0.2, '#ffcf5c', { p: [0.38, 1.2, 0] });
  },
  { light: [0.38, 1.4, 0.2] },
);
def(
  'deco',
  'fire',
  'Lửa trại',
  0.55,
  (b, v) => {
    V(9, (i, a) =>
      b.add(new T.DodecahedronGeometry(0.12), '#8b8088', {
        p: [Math.cos(a) * 0.4, 0.05, Math.sin(a) * 0.4],
        r: [a, a, 0],
        flat: true,
        var: 0.1,
      }),
    );
    V(4, (i, a) => b.bar([Math.cos(a) * 0.3, 0.05, Math.sin(a) * 0.3], [0, 0.34, 0], 0.055, '#6b4428'));
    b.add(cone(0.17, 0.5, 7), '#ff7a1f', { p: [0, 0.36, 0], top: '#ffd24d', glow: 4, flat: true });
    b.add(cone(0.1, 0.32, 6), '#ffd24d', { p: [0.09, 0.28, 0.05], top: '#fff2a8', glow: 4, flat: true });
  },
  { v: 1, light: [0, 0.9, 0], smoke: [0, 0.8, 0] },
);
def(
  'deco',
  'bench',
  'Ghế dài',
  0.5,
  (b, v) => {
    V(3, i => bx(b, 1.15, 0.06, 0.13, W3, [0, 0.4, i * 0.15 - 0.12]));
    V(2, i => bx(b, 1.15, 0.12, 0.05, W3, [0, 0.6 + i * 0.17, -0.24], { r: [-0.15, 0, 0] }));
    for (const x of [-0.45, 0.45]) {
      bx(b, 0.07, 0.5, 0.4, '#3a4258', [x, 0.16, 0.02]);
      bx(b, 0.06, 0.5, 0.06, '#3a4258', [x, 0.6, -0.26]);
    }
  },
  { v: 1 },
);
def(
  'deco',
  'picnic',
  'Bàn picnic',
  0.7,
  (b, v) => {
    V(4, i => bx(b, 1.3, 0.07, 0.17, W3, [0, 0.66, i * 0.19 - 0.285]));
    for (const s of [-1, 1]) {
      bx(b, 1.3, 0.07, 0.24, W2, [0, 0.38, s * 0.68]);
      for (const x of [-0.45, 0.45]) b.bar([x, -0.05, s * 0.6], [x, 0.62, s * 0.15], 0.05, W1, { square: true });
    }
    bx(b, 0.3, 0.16, 0.22, '#d8a45c', [0.25, 0.77, 0]);
    b.ball(0.07, '#e23b30', { p: [-0.2, 0.76, 0.05], det: 1 });
    b.ball(0.07, '#ffb42e', { p: [-0.33, 0.76, -0.05], det: 1 });
  },
  { v: 1 },
);
def('deco', 'umbrella', 'Dù và ghế biển', 0.8, (b, v) => {
  const c = ['#e2463a', '#3f8fc4', '#ffb42e', '#4fb08a'][v];
  b.cyl(0.03, 0.035, 2, '#f6efe4', { p: [-0.35, 0.85, -0.1], seg: 7 });
  V(8, (i, a) =>
    b.add(new T.ConeGeometry(0.95, 0.42, 3, 1, false, a, PI / 4), i % 2 ? '#fff8ee' : c, { p: [-0.35, 1.85, -0.1] }),
  );
  bx(b, 0.52, 0.07, 1.0, '#f6efe4', [0.35, 0.25, 0.12]);
  bx(b, 0.52, 0.07, 0.55, c, [0.35, 0.42, -0.55], { r: [0.75, 0, 0] });
  for (const x of [0.13, 0.57]) for (const z of [-0.25, 0.5]) bx(b, 0.05, 0.3, 0.05, W2, [x, 0.1, z]);
});
def(
  'deco',
  'hammock',
  'Võng',
  0.9,
  (b, v) => {
    for (const s of [-1, 1]) {
      b.cyl(0.07, 0.09, 1.6, W1, { p: [s * 1.0, 0.6, 0], seg: 8 });
    }
    const c = ['#e2463a', '#3f8fc4', '#ffb42e', '#4fb08a'][v];
    V(12, i => {
      const t = i / 11,
        x = t * 1.5 - 0.75,
        y = 0.95 - Math.sin(t * PI) * 0.45;
      b.box(0.145, 0.03, 0.55 * Math.sin(0.35 + t * 2.44), i % 2 ? '#fff6ea' : c, {
        p: [x, y, 0],
        r: [0, 0, -Math.cos(t * PI) * 0.75],
      });
    });
    for (const s of [-1, 1]) b.bar([s * 1.0, 1.2, 0], [s * 0.75, 0.95, 0], 0.015, '#d8c08a');
  },
  { oval: [1.05, 0.4] },
);
def('deco', 'swing', 'Xích đu', 0.7, (b, v) => {
  for (const s of [-1, 1]) for (const z of [-0.45, 0.45]) b.bar([s * 0.65, 1.75, 0], [s * 0.75, -0.05, z], 0.05, W1);
  b.bar([-0.7, 1.75, 0], [0.7, 1.75, 0], 0.055, W2);
  for (const x of [-0.28, 0.28]) b.bar([x, 1.75, 0], [x, 0.5, 0.12], 0.014, '#e8dcc0');
  bx(b, 0.7, 0.06, 0.26, ['#e2463a', '#3f8fc4', '#ffb42e', '#4fb08a'][v], [0, 0.48, 0.12]);
});
def(
  'deco',
  'fountain',
  'Đài phun nước',
  0.9,
  (b, v) => {
    roundBase(b, 0.95, '#b8aca6');
    b.add(tor(0.82, 0.12, 10, 32), '#d8cec8', { p: [0, 0.28, 0], r: [PI / 2, 0, 0] });
    b.cyl(0.76, 0.76, 0.04, '#4fb4dc', { p: [0, 0.26, 0], seg: 28 });
    b.cyl(0.12, 0.2, 0.8, '#c9beb8', { p: [0, 0.55, 0], seg: 14 });
    b.cyl(0.46, 0.16, 0.16, '#d8cec8', { p: [0, 0.92, 0], seg: 22 });
    b.cyl(0.4, 0.4, 0.03, '#6fc8e8', { p: [0, 0.99, 0], seg: 22 });
    b.cyl(0.06, 0.09, 0.35, '#c9beb8', { p: [0, 1.15, 0], seg: 10 });
    V(12, (i, a) => {
      for (let k = 0; k < 4; k++) {
        const t = k / 4;
        b.ball(0.045, '#d6f2ff', {
          p: [
            Math.cos(a) * (0.05 + t * 0.42),
            1.36 + Math.sin(t * 2.6) * 0.16 - t * t * 0.4,
            Math.sin(a) * (0.05 + t * 0.42),
          ],
          det: 1,
        });
      }
    });
  },
  { v: 1, spray: [0, 1.4, 0] },
);
def(
  'deco',
  'statue',
  'Tượng đá',
  0.45,
  (b, v) => {
    bx(b, 0.75, 1, 0.75, '#b0a5a2', [0, -0.15, 0]);
    bx(b, 0.62, 0.2, 0.62, '#c9beb8', [0, 0.44, 0]);
    b.add(caps(0.17, 0.4), '#ddd5cf', { p: [0, 0.92, 0] });
    b.ball(0.16, '#e6dfd9', { p: [0, 1.4, 0], det: 2 });
    b.add(caps(0.055, 0.4), '#ddd5cf', { p: [0.24, 1.3, 0.06], r: [0.2, 0, -0.5] });
    b.add(caps(0.055, 0.35), '#ddd5cf', { p: [-0.2, 0.95, 0.08], r: [0.2, 0, -0.2] });
    b.ball(0.1, '#ffcf5c', { p: [0.36, 1.62, 0.1], det: 2, glow: 1.2 });
  },
  { v: 1 },
);
def('deco', 'crates', 'Thùng gỗ', 0.4, (b, v) => {
  crate(b, 0.5);
  b.push([0.45, 0, 0.12], [0, 0.4, 0]);
  crate(b, 0.36);
  b.pop();
  if (v % 2) {
    b.push([0.05, 0.5, 0], [0, 0.5, 0]);
    crate(b, 0.34);
    b.pop();
  }
});
def(
  'deco',
  'barrel',
  'Thùng rượu',
  0.3,
  (b, v) => {
    const g = new T.LatheGeometry(
      [
        [0, 0],
        [0.22, 0],
        [0.29, 0.18],
        [0.3, 0.3],
        [0.29, 0.42],
        [0.22, 0.6],
        [0, 0.6],
      ].map(p => new T.Vector2(...p)),
      18,
    );
    b.add(g, W2, { var: 0.06 });
    for (const y of [0.12, 0.48]) b.add(tor(0.265, 0.02, 5, 20), '#4a4f63', { p: [0, y, 0], r: [PI / 2, 0, 0] });
  },
  { v: 1 },
);
def('deco', 'cart', 'Xe đẩy', 0.7, (b, v) => {
  bx(b, 1.2, 0.1, 0.7, W3, [0, 0.48, 0]);
  for (const z of [-0.36, 0.36]) {
    bx(b, 1.2, 0.26, 0.06, W2, [0, 0.62, z]);
    b.add(tor(0.3, 0.045, 7, 20), W1, { p: [-0.1, 0.3, z * 1.2] });
    for (let k = 0; k < 4; k++)
      b.bar(
        [-0.1 + Math.cos(k * 0.785) * 0.29, 0.3 + Math.sin(k * 0.785) * 0.29, z * 1.2],
        [-0.1 - Math.cos(k * 0.785) * 0.29, 0.3 - Math.sin(k * 0.785) * 0.29, z * 1.2],
        0.02,
        W1,
      );
    b.bar([0.55, 0.5, z * 0.8], [1.15, 0.62, z * 0.8], 0.03, W1);
  }
  const r = rng(v);
  V(14, i =>
    b.ball(
      0.11,
      [
        ['#e23b30', '#ff9a1f'],
        ['#8cc04a', '#ffd34f'],
        ['#ff7fa0', '#ffffff'],
        ['#ee7a22', '#ffb45c'],
      ][v][i % 2],
      { p: [(r() - 0.5) * 0.95, 0.7 + r() * 0.1, (r() - 0.5) * 0.5], det: 1 },
    ),
  );
});
def('deco', 'flag', 'Cột cờ', 0.3, (b, v) => {
  b.cyl(0.14, 0.18, 0.4, ST, { p: [0, 0, 0], seg: 12 });
  b.cyl(0.03, 0.04, 3, '#f6efe4', { p: [0, 1.5, 0], seg: 8 });
  b.ball(0.07, '#ffcf5c', { p: [0, 3.02, 0], det: 1 });
  V(8, i =>
    b.box(0.115, 0.55, 0.02, ['#e2463a', '#3f8fc4', '#ffb42e', '#4fb08a'][v], {
      p: [0.08 + i * 0.11, 2.65, Math.sin(i * 0.9) * 0.06],
      r: [0, -Math.cos(i * 0.9) * 0.45, 0],
      sway0: 0.02 * i,
    }),
  );
});
def(
  'deco',
  'bunt',
  'Dây cờ',
  0.8,
  (b, v) => {
    for (const s of [-1, 1]) b.cyl(0.045, 0.055, 2, W1, { p: [s * 1.4, 0.75, 0], seg: 8 });
    bunting(b, [-1.4, 1.7, 0], [1.4, 1.7, 0], 0.32, 11, v % 2 === 1);
  },
  { v: 2, oval: [1.45, 0.25] },
);
def('deco', 'xmas', 'Cây thông Noel', 0.8, (b, v) => xmasTree(b), { v: 1, light: [0, 1.6, 1] });
def('deco', 'gifts', 'Hộp quà', 0.4, (b, v) => {
  const r = rng(v + 1);
  for (const [x, z, c, d, s] of [
    [0, 0, '#d8382f', '#ffe08a', 0.38],
    [0.36, 0.16, '#3c8f5a', '#ffffff', 0.28],
    [-0.3, 0.22, '#4f8fd6', '#ffd24d', 0.3],
  ]) {
    b.push([x, 0, z], [0, r(), 0]);
    bx(b, s, s, s, c, [0, s / 2, 0]);
    b.box(s * 1.03, s * 1.03, 0.06, d, { p: [0, s / 2, 0] });
    b.box(0.06, s * 1.03, s * 1.03, d, { p: [0, s / 2, 0] });
    for (const q of [-1, 1]) b.add(tor(0.06, 0.018, 5, 10), d, { p: [q * 0.06, s + 0.05, 0], r: [0, 0.5 * q, 0] });
    b.pop();
  }
});
def('deco', 'snowman', 'Người tuyết', 0.45, (b, v) => {
  b.ball(0.42, '#e8f0fc', { p: [0, 0.32, 0], top: '#fff' });
  b.ball(0.3, '#eef4ff', { p: [0, 0.87, 0], top: '#fff' });
  b.ball(0.22, '#f4f8ff', { p: [0, 1.28, 0], top: '#fff' });
  eyes(b, 0, 1.33, 0.2, 0.07, 0.024);
  b.add(cone(0.04, 0.24, 8), '#ff8a2a', { p: [0, 1.27, 0.3], r: [PI / 2, 0, 0] });
  b.cyl(0.24, 0.24, 0.03, '#2a2f45', { p: [0, 1.46, 0] });
  b.cyl(0.15, 0.15, 0.24, '#2a2f45', { p: [0, 1.58, 0] });
  b.add(tor(0.22, 0.05, 7, 18), ['#e2463a', '#3f8fc4', '#4fb08a', '#ffb42e'][v], { p: [0, 1.1, 0], r: [PI / 2, 0, 0] });
  for (const s of [-1, 1]) b.bar([s * 0.26, 0.95, 0], [s * 0.62, 1.15, 0.05], 0.022, DK);
});
def(
  'deco',
  'balloon',
  'Khinh khí cầu',
  0.8,
  (b, v) => {
    const c = [
      ['#e2463a', '#fff6ea'],
      ['#3f8fc4', '#ffd34f'],
      ['#8a63d2', '#ffb3c7'],
      ['#4fb08a', '#fff6ea'],
    ][v];
    V(10, (i, a) =>
      b.add(new T.SphereGeometry(1, 4, 16, a, PI / 5 + 0.01, 0, 2.55), c[i % 2], {
        p: [0, 3.4, 0],
        s: [1, 1.15, 1],
        glow: 0.5,
      }),
    );
    b.cyl(0.55, 0.3, 0.12, W2, { p: [0, 2.42, 0], seg: 14, open: true });
    V(4, (i, a) =>
      b.bar(
        [Math.cos(a) * 0.5, 2.42, Math.sin(a) * 0.5],
        [Math.cos(a) * 0.24, 1.75, Math.sin(a) * 0.24],
        0.012,
        '#e8dcc0',
        { seg: 4 },
      ),
    );
    bx(b, 0.55, 0.42, 0.55, '#b98253', [0, 1.55, 0], { q: 0.08 });
    bx(b, 0.62, 0.07, 0.62, W1, [0, 1.76, 0]);
  },
  { float: 0.22, water: true },
);
def(
  'deco',
  'telescope',
  'Kính thiên văn',
  0.4,
  (b, v) => {
    V(3, (i, a) => b.bar([0, 0.95, 0], [Math.cos(a) * 0.4, -0.03, Math.sin(a) * 0.4], 0.03, W1));
    b.push([0, 1.05, 0], [0, 0, 0]);
    b.add(new T.CylinderGeometry(0.12, 0.09, 0.95, 16), '#3f5f9a', { p: [0, 0.14, 0.1], r: [0.95, 0, 0] });
    b.add(new T.CylinderGeometry(0.14, 0.14, 0.12, 16), '#ffcf5c', { p: [0, 0.4, 0.46], r: [0.95, 0, 0] });
    b.pop();
  },
  { v: 1 },
);
def('deco', 'mail', 'Hộp thư', 0.25, (b, v) => {
  bx(b, 0.09, 1.1, 0.09, W1, [0, 0.4, 0]);
  b.add(
    new T.CylinderGeometry(0.15, 0.15, 0.45, 16, 1, false, -PI / 2, PI),
    ['#e2463a', '#3f8fc4', '#4fb08a', '#ffb42e'][v],
    { p: [0, 1.08, 0], r: [PI / 2, 0, 0] },
  );
  bx(b, 0.3, 0.16, 0.45, ['#c93a30', '#357fb0', '#419a78', '#e59f22'][v], [0, 1.0, 0]);
  b.box(0.02, 0.18, 0.05, '#ffcf5c', { p: [0.17, 1.2, 0.08] });
});

// ================================================================= ĐÁ & BIỂN
export const rk = (b, s, x, y, z, k, c = '#a8998f', m = '#7dac48') =>
  b.add(rockGeo(s), c, { p: [x, y, z], r: [0, s, 0], s: k, moss: m, var: 0.06 });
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

// ================================================================= CON VẬT
export const A = { animal: true };
def(
  'animal',
  'cat',
  'Mèo',
  0.3,
  (b, v) => {
    const c = ['#f0a04a', '#8b8f9c', '#fff2e2', '#3a3a44'][v];
    quad(b, c, { l: 0.3, r: 0.13, y: 0.22, lr: 0.035 });
    b.add(sph(0.15), c, { p: [0, 0.42, 0.24], s: [1.05, 0.92, 0.95] });
    for (const s of [-1, 1]) b.add(cone(0.055, 0.12, 4), c, { p: [s * 0.09, 0.55, 0.23], r: [0, PI / 4, 0] });
    eyes(b, 0, 0.43, 0.375, 0.055, 0.02);
    b.ball(0.018, '#ff8f9c', { p: [0, 0.4, 0.39], det: 1 });
    curve(
      b,
      [
        [0, 0.28, -0.24],
        [0, 0.4, -0.38],
        [0.05, 0.56, -0.36],
      ],
      0.035,
      0.025,
      c,
    );
  },
  A,
);
def(
  'animal',
  'dog',
  'Chó',
  0.35,
  (b, v) => {
    const c = ['#d9995a', '#f6efe4', '#6b4a34', '#2f3240'][v];
    quad(b, c, { l: 0.38, r: 0.155, y: 0.28, lr: 0.045, belly: '#fff2e2' });
    b.add(sph(0.17), c, { p: [0, 0.54, 0.3] });
    b.add(sph(0.085), '#fff2e2', { p: [0, 0.49, 0.44], s: [1, 0.8, 1] });
    b.ball(0.03, '#22242e', { p: [0, 0.52, 0.525], det: 1 });
    eyes(b, 0, 0.59, 0.44, 0.065, 0.022);
    for (const s of [-1, 1])
      b.add(sph(0.075), v === 1 ? '#c98f5a' : '#5b3a24', { p: [s * 0.16, 0.53, 0.28], s: [0.5, 1.35, 0.8] });
    curve(
      b,
      [
        [0, 0.36, -0.32],
        [0, 0.52, -0.45],
      ],
      0.035,
      0.03,
      c,
    );
    b.add(tor(0.12, 0.02, 5, 16), '#e2463a', { p: [0, 0.42, 0.24], r: [1.1, 0, 0] });
  },
  A,
);
def(
  'animal',
  'cow',
  'Bò sữa',
  0.6,
  (b, v) => {
    quad(b, '#fdf8f0', { l: 0.62, r: 0.28, y: 0.56, lr: 0.075, leg: '#3a3a44' });
    const r = rng(v + 1);
    V(5, () => {
      const a = r() * 2.4 - 1.2;
      b.add(sph(0.15, 10, 8), v % 2 ? '#8a5a3a' : '#33343f', {
        p: [Math.sin(a) * 0.235, 0.56 + Math.cos(a) * 0.235, (r() - 0.5) * 0.75],
        s: [1, 0.8, 1.2],
      });
    });
    bx(b, 0.27, 0.27, 0.32, '#fdf8f0', [0, 0.8, 0.56], { q: 0.1 });
    bx(b, 0.23, 0.14, 0.12, '#ffb7b7', [0, 0.72, 0.72], { q: 0.05 });
    eyes(b, 0, 0.85, 0.71, 0.1, 0.026);
    for (const s of [-1, 1]) {
      b.add(cone(0.03, 0.12, 6), '#e8dcc0', { p: [s * 0.1, 0.98, 0.52] });
      b.add(sph(0.07, 8, 6), '#33343f', { p: [s * 0.2, 0.86, 0.5], s: [1.2, 0.5, 0.7] });
    }
  },
  A,
);
def(
  'animal',
  'sheep',
  'Cừu',
  0.45,
  (b, v) => {
    const r = rng(v + 2),
      w = ['#fffaf2', '#f3e6d4', '#fffaf2', '#5a5560'][v];
    for (const s of [-1, 1])
      for (const q of [-1, 1]) b.cyl(0.04, 0.04, 0.28, '#3a3a44', { p: [s * 0.13, 0.13, q * 0.18], seg: 7 });
    V(22, () => {
      const a = r() * 6.28,
        e = r() * PI - PI / 2;
      b.ball(0.13, w, {
        p: [Math.cos(a) * Math.cos(e) * 0.17, 0.42 + Math.sin(e) * 0.13, Math.sin(a) * Math.cos(e) * 0.27],
        det: 1,
      });
    });
    b.add(sph(0.12), '#3a3a44', { p: [0, 0.52, 0.38], s: [0.85, 1.1, 0.95] });
    b.ball(0.1, w, { p: [0, 0.63, 0.33], det: 1 });
    for (const s of [-1, 1]) {
      b.ball(0.022, '#ffffff', { p: [s * 0.05, 0.55, 0.485], det: 1 });
      b.add(sph(0.05, 8, 5), '#3a3a44', { p: [s * 0.13, 0.55, 0.34], s: [1.3, 0.5, 0.7] });
    }
  },
  A,
);
def(
  'animal',
  'pig',
  'Heo',
  0.4,
  (b, v) => {
    quad(b, '#f7a8b0', { l: 0.34, r: 0.2, y: 0.3, lr: 0.05, top: '#ffc4c9' });
    b.add(sph(0.17), '#f7a8b0', { p: [0, 0.4, 0.32] });
    b.add(new T.CylinderGeometry(0.075, 0.075, 0.07, 14), '#f28a96', { p: [0, 0.38, 0.48], r: [PI / 2, 0, 0] });
    eyes(b, 0, 0.46, 0.455, 0.075, 0.02);
    for (const s of [-1, 1]) b.add(cone(0.055, 0.1, 4), '#f28a96', { p: [s * 0.1, 0.56, 0.28], r: [0.4, 0, 0] });
    b.add(tor(0.045, 0.015, 5, 12, 5), '#f28a96', { p: [0, 0.36, -0.38], r: [0, PI / 2, 0] });
  },
  { ...A, v: 1 },
);
def(
  'animal',
  'rabbit',
  'Thỏ',
  0.25,
  (b, v) => {
    const c = ['#fffaf2', '#c9a27a', '#9a96a4', '#f3d6c0'][v];
    b.add(sph(0.15), c, { p: [0, 0.16, -0.03], s: [0.9, 1, 1.2] });
    b.add(sph(0.11), c, { p: [0, 0.33, 0.11] });
    for (const s of [-1, 1]) {
      b.add(caps(0.032, 0.17), c, { p: [s * 0.05, 0.51, 0.07], r: [-0.15, 0, -s * 0.14] });
      b.add(caps(0.016, 0.13), '#ffb7b7', { p: [s * 0.05, 0.51, 0.1], r: [-0.15, 0, -s * 0.14] });
      b.add(sph(0.06), c, { p: [s * 0.08, 0.05, 0.12], s: [0.8, 0.6, 1.4] });
    }
    eyes(b, 0, 0.35, 0.205, 0.045, 0.018);
    b.ball(0.055, '#ffffff', { p: [0, 0.17, -0.21], det: 1 });
  },
  A,
);
def(
  'animal',
  'duck',
  'Vịt',
  0.3,
  (b, v) => {
    const c = ['#ffd83f', '#fffaf2', '#b98a5a', '#ffd83f'][v];
    b.add(sph(0.17), c, { p: [0, 0.14, 0], s: [0.9, 0.8, 1.3] });
    b.add(cone(0.07, 0.14, 6), c, { p: [0, 0.22, -0.23], r: [-1, 0, 0] });
    b.add(sph(0.105), v === 2 ? '#2f7a55' : c, { p: [0, 0.35, 0.14] });
    b.add(sph(0.05, 10, 6), '#ff8a2a', { p: [0, 0.33, 0.26], s: [1, 0.4, 1.3] });
    eyes(b, 0, 0.38, 0.22, 0.055, 0.016);
    for (const s of [-1, 1])
      b.add(sph(0.1, 10, 6), c, { p: [s * 0.14, 0.16, -0.02], s: [0.35, 0.7, 1.25], top: '#fff2b0' });
  },
  { ...A, water: true, bob: true },
);
def(
  'animal',
  'chicken',
  'Gà',
  0.28,
  (b, v) => {
    const c = ['#fffaf2', '#c9683c', '#fffaf2', '#3a3a44'][v];
    b.add(sph(0.16), c, { p: [0, 0.25, 0], s: [0.85, 0.95, 1.1] });
    b.add(sph(0.09), c, { p: [0, 0.43, 0.12] });
    V(3, i => b.ball(0.032, '#e2382c', { p: [0, 0.53 - i * 0.012, 0.15 - i * 0.05], det: 1 }));
    b.add(cone(0.03, 0.08, 5), '#ffb42e', { p: [0, 0.42, 0.23], r: [PI / 2, 0, 0] });
    b.ball(0.025, '#e2382c', { p: [0, 0.37, 0.2], det: 1 });
    eyes(b, 0, 0.455, 0.185, 0.045, 0.014);
    V(4, i =>
      b.add(sph(0.07, 6, 4), v === 1 ? '#2f5a4a' : c, {
        p: [0, 0.32 + i * 0.045, -0.17 - i * 0.012],
        r: [-0.6 - i * 0.2, 0, 0],
        s: [0.3, 1.5, 0.5],
      }),
    );
    for (const s of [-1, 1]) b.cyl(0.014, 0.014, 0.14, '#ffb42e', { p: [s * 0.06, 0.06, 0.02], seg: 5 });
  },
  A,
);
def(
  'animal',
  'fox',
  'Cáo',
  0.35,
  (b, v) => {
    quad(b, '#e8762a', { l: 0.36, r: 0.13, y: 0.26, lr: 0.035, leg: '#4a2f24', belly: '#fff2e2' });
    b.add(sph(0.15), '#e8762a', { p: [0, 0.46, 0.3], s: [1.1, 0.9, 0.95] });
    b.add(cone(0.075, 0.18, 10), '#fff2e2', { p: [0, 0.42, 0.46], r: [PI / 2, 0, 0] });
    b.ball(0.025, '#22242e', { p: [0, 0.42, 0.55], det: 1 });
    eyes(b, 0, 0.49, 0.425, 0.06, 0.019);
    for (const s of [-1, 1])
      b.add(cone(0.06, 0.15, 4), '#e8762a', { p: [s * 0.1, 0.62, 0.27], r: [0, PI / 4, 0], top: '#4a2f24' });
    b.add(caps(0.085, 0.25), '#e8762a', { p: [0, 0.34, -0.42], r: [1.1, 0, 0] });
    b.ball(0.085, '#fff2e2', { p: [0, 0.42, -0.6], det: 2 });
  },
  { ...A, v: 1 },
);
def(
  'animal',
  'panda',
  'Gấu trúc',
  0.4,
  (b, v) => {
    b.add(sph(0.27), '#fffaf2', { p: [0, 0.28, 0], s: [1, 1.05, 0.95] });
    b.add(sph(0.21), '#fffaf2', { p: [0, 0.68, 0.04], s: [1.1, 0.95, 1] });
    const k = '#2a2c38';
    for (const s of [-1, 1]) {
      b.ball(0.075, k, { p: [s * 0.17, 0.86, 0.02], det: 2 });
      b.add(sph(0.06), k, { p: [s * 0.085, 0.7, 0.21], s: [0.85, 1.1, 0.5] });
      b.ball(0.018, '#ffffff', { p: [s * 0.08, 0.715, 0.245], det: 1 });
      b.add(caps(0.08, 0.15), k, { p: [s * 0.25, 0.42, 0.1], r: [0.6, 0, s * 0.5] });
      b.add(caps(0.09, 0.12), k, { p: [s * 0.16, 0.09, 0.23], r: [1.4, 0, 0] });
    }
    b.ball(0.028, k, { p: [0, 0.645, 0.245], det: 1 });
    b.bar([-0.05, 0.35, 0.3], [0.2, 0.62, 0.3], 0.022, '#7fae3f');
  },
  { ...A, v: 1 },
);
def(
  'animal',
  'penguin',
  'Cánh cụt',
  0.3,
  (b, v) => {
    b.add(sph(0.2), '#2a3048', { p: [0, 0.3, 0], s: [1, 1.45, 0.95] });
    b.add(sph(0.17), '#fffaf2', { p: [0, 0.26, 0.06], s: [0.95, 1.35, 0.9] });
    eyes(b, 0, 0.48, 0.165, 0.06, 0.02);
    b.add(cone(0.035, 0.1, 6), '#ff9a2a', { p: [0, 0.42, 0.22], r: [PI / 2, 0, 0] });
    for (const s of [-1, 1]) {
      b.add(sph(0.1, 10, 8), '#2a3048', { p: [s * 0.2, 0.29, 0], r: [0, 0, s * 0.35], s: [0.3, 1.5, 0.8] });
      b.add(sph(0.07, 8, 5), '#ff9a2a', { p: [s * 0.08, 0.02, 0.1], s: [1, 0.4, 1.4] });
    }
  },
  { ...A, v: 1 },
);
def(
  'animal',
  'crab',
  'Cua',
  0.3,
  (b, v) => {
    b.add(sph(0.19), '#e8472f', { p: [0, 0.16, 0], s: [1.25, 0.6, 0.9], top: '#ff7a55' });
    for (const s of [-1, 1]) {
      V(3, i =>
        curve(
          b,
          [
            [s * 0.18, 0.14, i * 0.1 - 0.1],
            [s * 0.34, 0.2, i * 0.14 - 0.14],
            [s * 0.4, 0, i * 0.16 - 0.16],
          ],
          0.025,
          0.018,
          '#d23f2a',
        ),
      );
      b.bar([s * 0.18, 0.17, 0.1], [s * 0.3, 0.22, 0.24], 0.03, '#d23f2a');
      b.add(sph(0.085, 10, 8), '#ff6a45', { p: [s * 0.3, 0.26, 0.3], s: [0.8, 0.7, 1.2] });
      b.bar([s * 0.06, 0.22, 0.12], [s * 0.06, 0.33, 0.15], 0.012, '#d23f2a');
      b.ball(0.03, '#1d2230', { p: [s * 0.06, 0.34, 0.155], det: 1 });
    }
  },
  { ...A, v: 1 },
);

export const ITEMS = C;
export const CATS = [
  ['tree', 'Cây'],
  ['garden', 'Hoa và vườn'],
  ['house', 'Nhà'],
  ['city', 'Phố và xe'],
  ['road', 'Đường và rào'],
  ['deco', 'Trang trí'],
  ['fun', 'Vui chơi'],
  ['fest', 'Lễ hội'],
  ['nature', 'Đá và biển'],
  ['animal', 'Con vật'],
  ['folk', 'Nhân vật'],
  ['gauge', 'Bảng số liệu'],
];
const cache = new Map();
// chiều cao của món, để đặt nhãn số liệu ngay trên đầu
const tops = {};
export function topOf(k) {
  if (!(k in tops)) {
    const g = geometry(k, 0);
    g.computeBoundingBox();
    let y = g.boundingBox.max.y;
    const p = C[k].part;
    if (p) {
      const q = geometry(k, 0, true);
      q.computeBoundingBox();
      y = Math.max(y, p.off[1] + q.boundingBox.max.y);
    }
    tops[k] = y + (C[k].lift || 0) + (C[k].float ? 0.35 : 0);
  }
  return tops[k];
}
export function geometry(k, v, part) {
  const id = k + '|' + v + (part ? 'p' : '');
  if (!cache.has(id)) {
    const b = new Builder(v * 31 + 7);
    part ? C[k].part.f(b) : C[k].f(b, v);
    cache.set(id, b.geometry());
  }
  return cache.get(id);
}

// ---------------------------------------------------------------- đảo ban đầu: mọi thứ (trừ mốc số liệu) đều là vật có thể dời, xóa
export function starter(H, free) {
  const L = [],
    r = rng(55),
    add = (k, x, z, o = {}) => L.push({ k, x, z, r: o.r || 0, v: o.v || 0, c: o.c || 1 });
  add('cottage', -5.7, 0.1, { r: 0.1 });
  add('house', 4.3, -4.9, { r: -0.15, v: 3 });
  add('windmill', -9.3, -4);
  add('garden', -5.6, 4.3, { v: 1 });
  add('garden', 1.5, 4.5);
  for (const [x, z, v] of [
    [-2.9, 1.7, 1],
    [12.6, -0.8, 2],
    [3.9, 0.3, 2],
    [6.0, 4.1, 0],
    [11.2, 3.6, 2],
    [-7.7, 2.3, 0],
  ])
    add('lantern', x, z, { v });
  let i = 0;
  for (const [x, z, s] of [
    [-8.2, -2.6, 1.15],
    [-7.0, -3.0, 1.35],
    [-6.0, -3.6, 1.1],
    [-10.9, -2.8, 1],
    [-11.4, -1.2, 1.1],
    [-10.6, 0.4, 1.2],
    [-9.2, 0.9, 1],
    [-10.1, 2.4, 1.05],
    [-8.9, 3.4, 0.8],
    [-2.7, -3.0, 1.05],
    [-3.2, -4.2, 1.15],
    [-1.9, -5.4, 1.2],
    [1.8, -5.4, 1],
    [2.5, -3.6, 0.85],
    [5.9, -6.2, 1],
    [7.3, -6.4, 1.1],
    [2.9, -6.2, 1.15],
    [9.2, -6.3, 0.95],
    [11.6, -5.4, 1.1],
    [12.7, -3.7, 1],
    [13, -2.1, 0.85],
    [12.3, 1.4, 0.95],
    [13, 2.7, 0.85],
    [-3.9, -1.4, 0.9],
    [-7.9, -1.3, 0.95],
    [-4.8, -3.9, 1],
    [11.6, 2.4, 0.7],
  ])
    if (H(x, z) > 0.5) add('pine', x, z, { r: r() * 6, v: i++ % 4, c: s });
  for (const [x, z, s] of [
    [-2.3, 0.9, 0.95],
    [5.4, 0.2, 0.8],
    [11, 4.6, 0.8],
    [-9.6, -1.7, 0.8],
  ])
    add('tree', x, z, { c: s, v: i++ % 4 });
  for (let k = 0, n = 0; k < 900 && n < 38; k++) {
    const x = -13.5 + r() * 27,
      z = -7.5 + r() * 15;
    if (H(x, z) < 0.85 || !free(x, z) || L.some(p => Math.hypot(p.x - x, p.z - z) < C[p.k].r + 0.3)) continue;
    n++;
    add('bush', x, z, { v: k % 4, c: +(0.6 + r() * 0.65).toFixed(2), r: r() * 6 });
  }
  add('crates', -8.3, 1.9, { r: 0.3 });
  add('crates', 0.9, 5.9, { r: 0.5, v: 1 });
  add('star', -2.4, 7.1);
  add('cat', -3.6, 3.4, { r: 0.6 });
  add('duck', 8.5, 4.4, { r: 0.4 });
  return L.map(p => ({ ...p, r: +p.r.toFixed(2) }));
}
