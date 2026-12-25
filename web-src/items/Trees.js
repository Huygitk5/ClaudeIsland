// Cây
import * as T from 'three';
import { rng } from '../Util.js';
import { blossom, bushy, pine } from '../world/Props.js';
import { def } from './DefineItem.js';
import { DK, HP, PI, V, bx, caps, cone, crown, curve, pick, sph, tor } from './ModelKit.js';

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

def('tree', 'phuong', 'Cây phượng', 0.8, (b, v) => {
  b.cyl(0.11, 0.2, 1.4, DK, { p: [0, 0.6, 0], seg: 9 });
  V(3, (i, a) => b.bar([0, 1.1, 0], [Math.cos(a) * 0.6, 1.75, Math.sin(a) * 0.6], 0.06, DK));
  V(7, (i, a) =>
    crown(
      b,
      i ? Math.cos(a) * 0.62 : 0,
      1.85 + (i ? 0 : 0.22),
      i ? Math.sin(a) * 0.62 : 0,
      [0.56, 0.28, 0.56],
      '#4d8a34',
      pick(v, '#f2502c', '#ff7a2e', '#e8364a', '#ffb02e'),
    ),
  );
});

def('tree', 'banglang', 'Cây bằng lăng', 0.7, (b, v) => {
  bushy(
    b,
    1.05,
    pick(v, '#7a4fb0', '#9a5fc0', '#c25a9a', '#5f62c0'),
    pick(v, '#d2a8f5', '#e8b8ff', '#ffb8dc', '#b8c0ff'),
    true,
    v + 11,
  );
});

def('tree', 'banyan', 'Cây đa', 1.2, (b, v) => {
  b.cyl(0.34, 0.55, 1.6, '#6b4c34', { p: [0, 0.7, 0], seg: 12 });
  V(9, (i, a) =>
    b.bar(
      [Math.cos(a) * 0.75, 1.75, Math.sin(a) * 0.75],
      [Math.cos(a) * 0.72, -0.1, Math.sin(a) * 0.72],
      0.035,
      '#7d5f45',
    ),
  );
  V(6, (i, a) => b.bar([0, 1.2, 0], [Math.cos(a) * 0.95, 1.9, Math.sin(a) * 0.95], 0.1, '#6b4c34'));
  V(9, (i, a) =>
    crown(
      b,
      i ? Math.cos(a) * 1.0 : 0,
      2.15 + (i ? (i % 2) * 0.16 : 0.35),
      i ? Math.sin(a) * 1.0 : 0,
      [0.68, 0.5, 0.68],
      '#2f6a2c',
      '#7fb84a',
    ),
  );
});

def(
  'tree',
  'cau',
  'Cây cau',
  0.4,
  (b, v) => {
    b.cyl(0.06, 0.08, 2.9, '#b9ad98', { p: [0, 1.35, 0], seg: 9 });
    V(9, i => b.cyl(0.075, 0.075, 0.025, '#8f8470', { p: [0, 0.3 + i * 0.28, 0], seg: 9 }));
    b.cyl(0.08, 0.06, 0.4, '#7fae4a', { p: [0, 2.95, 0], seg: 9 });
    V(8, (i, a) => {
      let c = [0, 3.1, 0];
      for (let j = 1; j <= 4; j++) {
        const t = j / 4,
          u = [Math.cos(a) * t * 0.75, 3.1 + Math.sin(t * 2.5) * 0.32 - t * t * 0.3, Math.sin(a) * t * 0.75];
        b.box(0.2, 0.02, 0.26 * (1.15 - t * 0.7), j % 2 ? '#4f9a3a' : '#74b84a', {
          p: u.map((e, k) => (e + c[k]) / 2),
          r: [0, -a, Math.atan2(u[1] - c[1], 0.1875)],
          sway0: 0.08 + t * 0.1,
        });
        c = u;
      }
    });
    V(7, (i, a) => b.ball(0.055, '#e8a03a', { p: [Math.cos(a) * 0.12, 2.68, Math.sin(a) * 0.12], det: 1 }));
  },
  { v: 1 },
);

def(
  'tree',
  'baobab',
  'Cây bao báp',
  1,
  (b, v) => {
    b.add(
      new T.LatheGeometry(
        [
          [0.62, -0.1],
          [0.6, 0.3],
          [0.56, 0.9],
          [0.42, 1.6],
          [0.26, 1.95],
          [0, 2],
        ].map(p => new T.Vector2(...p)),
        16,
      ),
      '#a8876a',
      { top: '#c4a484' },
    );
    V(7, (i, a) => {
      const x = Math.cos(a) * 0.75,
        z = Math.sin(a) * 0.75;
      b.bar([0, 1.8, 0], [x, 2.35, z], 0.07, '#a8876a');
      crown(b, x, 2.45, z, [0.36, 0.18, 0.36], '#4f8a34', '#a8cc55');
    });
  },
  { v: 1 },
);

def('tree', 'ginkgo', 'Cây bạch quả', 0.7, (b, v) => bushy(b, 1.1, '#d8a020', '#ffe26a', true, v + 17));

def(
  'tree',
  'snowpine',
  'Thông phủ tuyết',
  0.7,
  (b, v) => {
    b.cyl(0.08, 0.12, 0.6, DK, { p: [0, 0.2, 0], seg: 8 });
    V(4, i => {
      const r = 0.9 - i * 0.2,
        y = 0.75 + i * 0.55;
      b.add(cone(r, 0.85, 14), '#2c6350', { p: [0, y, 0], sway0: 0.02 * i });
      b.add(cone(r * 0.86, 0.62, 14), '#f4f9ff', { p: [0, y + 0.15, 0], sway0: 0.02 * i });
    });
  },
  { v: 1 },
);

def('tree', 'topiary', 'Cây cắt tỉa', 0.4, (b, v) => {
  bx(b, 0.5, 0.36, 0.5, pick(v, '#c9683c', '#e8e0d4', '#5f8fb8', '#7a4a3a'), [0, 0.16, 0]);
  if (v % 2) V(3, i => crown(b, 0, 0.58 + i * 0.42, 0, 0.34 - i * 0.08, '#2f7030', '#7cb84c'));
  else
    V(5, i =>
      b.add(tor(0.3 - i * 0.055, 0.13 - i * 0.015, 8, 16), '#2f7030', {
        p: [0, 0.5 + i * 0.24, 0],
        r: [HP + 0.15, 0, 0],
        top: '#7cb84c',
      }),
    );
});

def(
  'tree',
  'fern',
  'Dương xỉ',
  0.4,
  (b, v) => {
    V(10, (i, a) => {
      let c = [0, 0.05, 0];
      for (let j = 1; j <= 5; j++) {
        const t = j / 5,
          u = [Math.cos(a) * t * 0.55, 0.05 + Math.sin(t * 2.3) * 0.42 - t * 0.12, Math.sin(a) * t * 0.55];
        b.box(0.13, 0.015, 0.22 * (1.1 - t * 0.8), j % 2 ? '#3f8a3a' : '#6fb04a', {
          p: u.map((e, k) => (e + c[k]) / 2),
          r: [0, -a, Math.atan2(u[1] - c[1], 0.11)],
          sway0: t * 0.06,
        });
        c = u;
      }
    });
  },
  { v: 1 },
);

def(
  'tree',
  'reeds',
  'Lau sậy',
  0.45,
  (b, v) => {
    const r = rng(v + 2);
    V(20, () => {
      const a = r() * 6.28,
        d = Math.sqrt(r()) * 0.4,
        h = 0.8 + r() * 0.5,
        x = Math.cos(a) * d,
        z = Math.sin(a) * d;
      b.cyl(0.01, 0.015, h + 0.4, '#7fa04a', { p: [x, h / 2 - 0.2, z], seg: 4, sway: 0.14 });
      b.add(caps(0.035, 0.16), v % 2 ? '#e8d8b4' : '#7a4f2c', { p: [x, h, z], sway0: 0.14 });
    });
  },
  { water: true, v: 2 },
);

def(
  'tree',
  'pampas',
  'Cỏ bông lau',
  0.5,
  (b, v) => {
    const r = rng(v + 5);
    V(26, (i, a) =>
      b.add(cone(0.03, 0.7, 4), '#9fae5a', {
        p: [Math.cos(a) * 0.18, 0.3, Math.sin(a) * 0.18],
        r: [Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5],
        sway: 0.08,
      }),
    );
    V(8, (i, a) => {
      const x = Math.cos(a) * 0.25 * r(),
        z = Math.sin(a) * 0.25 * r(),
        h = 1.05 + r() * 0.4;
      b.cyl(0.012, 0.015, h, '#c9b77a', { p: [x, h / 2, z], seg: 4, sway: 0.12 });
      b.add(sph(0.08, 8, 8), pick(v, '#fff3dc', '#f5c8d2'), { p: [x, h + 0.1, z], s: [1, 2.8, 1], sway0: 0.13 });
    });
  },
  { v: 2 },
);

def(
  'tree',
  'logs',
  'Đống gỗ',
  0.55,
  (b, v) => {
    for (const [n, y] of [
      [4, 0.14],
      [3, 0.37],
      [2, 0.6],
    ])
      for (let i = 0; i < n; i++) {
        const z = (i - (n - 1) / 2) * 0.27;
        b.add(new T.CylinderGeometry(0.135, 0.135, 1.05, 12), '#7a5434', { p: [0, y, z], r: [0, 0, HP], var: 0.08 });
        for (const s of [-1, 1])
          b.add(new T.CylinderGeometry(0.11, 0.11, 0.01, 12), '#e0bb88', { p: [s * 0.528, y, z], r: [0, 0, HP] });
      }
  },
  { v: 1 },
);
