// Kho món bổ sung (0.4.0). Cùng quy ước với items.js: mặt trước nhìn về +z, xe và thuyền hướng về +x.
import * as T from 'three';
import { mix, rng } from './util.js';
import { WIN, bed, bushy, pine, rbox } from './props.js';
import { rockGeo } from './terrain.js';
import {
  A,
  BL,
  DK,
  PI,
  ROOF,
  S2,
  ST,
  V,
  W1,
  W2,
  W3,
  attic,
  base,
  bx,
  caps,
  cone,
  curve,
  def,
  door,
  eyes,
  gable,
  quad,
  rk,
  roundBase,
  sph,
  stemFlower,
  tor,
  win,
} from './items.js';

const pick = (v, ...a) => a[v % a.length],
  ico = (d = 2) => new T.IcosahedronGeometry(1, d),
  HP = PI / 2;
const GOLD = '#ffcf5c',
  CREAM = '#fff6ea',
  IRON = '#3a4258',
  GLASS = '#bfe4f2',
  RUB = '#262a36',
  RED = '#e2463a',
  BLUE = '#3f8fc4',
  GREEN = '#4f9a5a';
const disc = (b, r, h, c, p, o = {}) =>
  b.add(new T.CylinderGeometry(r, r, h, o.seg || 20), c, { p, r: [HP, 0, 0], ...o }); // đĩa quay mặt ra +z
const wheel = (b, x, y, z, r = 0.16, w = 0.1) => {
  disc(b, r, w, RUB, [x, y, z]);
  disc(b, r * 0.5, w * 1.15, '#d5dae6', [x, y, z]);
};
const dome = (r, a = 24, c = 12) => new T.SphereGeometry(r, a, c, 0, PI * 2, 0, HP);
const star = (R, r, n = 5, d = 0.05) => {
  const s = new T.Shape();
  for (let i = 0; i < n * 2; i++) {
    const a = (i * PI) / n + HP,
      q = i % 2 ? r : R;
    s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q);
  }
  return new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false });
};
const heart = (k, d = 0.1) => {
  const s = new T.Shape();
  s.moveTo(0, -0.5 * k);
  s.bezierCurveTo(-0.75 * k, 0, -0.5 * k, 0.55 * k, 0, 0.22 * k);
  s.bezierCurveTo(0.5 * k, 0.55 * k, 0.75 * k, 0, 0, -0.5 * k);
  return new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 10 });
};
const poly = (pts, d) => {
  const s = new T.Shape();
  pts.forEach((p, i) => s[i ? 'lineTo' : 'moveTo'](...p));
  return new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false });
};
const crown = (b, x, y, z, s, c, t, o = {}) =>
  b.add(ico(3), c, { p: [x, y, z], s: Array.isArray(s) ? s : [s, s * 0.85, s], top: t, sway0: 0.04, ...o });
// lưới cửa sổ sáng đèn cho nhà phố
const panes = (b, w, d, y0, n, m, o = {}) => {
  for (let q = 0; q < 4; q++) {
    const W = q % 2 ? d : w,
      D = q % 2 ? w : d,
      k = q % 2 ? Math.max(1, Math.round((m * d) / w)) : m;
    b.push([0, 0, 0], [0, q * HP, 0]);
    for (let j = 0; j < n; j++)
      for (let i = 0; i < k; i++)
        b.box(o.w || 0.24, o.h || 0.3, 0.04, (i * 7 + j * 3 + q) % 4 ? WIN : '#9fc9e0', {
          p: [((i + 0.5) / k) * W * 0.88 - W * 0.44, y0 + j * (o.s || 0.52), D / 2 + 0.01],
          glow: (i * 7 + j * 3 + q) % 4 ? 1.2 : 0.2,
        });
    b.pop();
  }
};
const awning = (b, w, y, z, c, n = 8) =>
  V(n, i =>
    b.box(w / n, 0.04, 0.5, i % 2 ? CREAM : c, { p: [((i + 0.5) / n) * w - w / 2, y, z + 0.22], r: [0.45, 0, 0] }),
  );

// ================================================================= CÂY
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

// ================================================================= HOA & VƯỜN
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

// ================================================================= NHÀ
const flat = (b, w, d, h, c, y = 0.1) => {
  base(b, w + 0.2, d + 0.2, '#9a94a0');
  bx(b, w, h, d, c, [0, y + h / 2, 0]);
};
def(
  'house',
  'tubehouse',
  'Nhà ống phố',
  1,
  (b, v) => {
    flat(b, 1.15, 1.8, 3.2, pick(v, '#f5d98a', '#a8d5c8', '#f0b8a0', '#c8d0ee'));
    bx(b, 0.9, 0.72, 0.06, '#6b7a8a', [0, 0.5, 0.92]);
    V(5, i => b.box(0.86, 0.02, 0.02, '#94a4b4', { p: [0, 0.24 + i * 0.13, 0.96] }));
    awning(b, 1.15, 0.98, 0.9, pick(v, RED, BLUE, GREEN, '#e8963a'), 6);
    for (const y of [1.7, 2.6]) {
      win(b, -0.22, y, 0.91, 0.28, 0.5);
      win(b, 0.25, y, 0.91, 0.28, 0.5);
      bx(b, 1.1, 0.06, 0.32, CREAM, [0, y - 0.42, 1.02]);
      V(7, i => b.cyl(0.012, 0.012, 0.24, IRON, { p: [i * 0.17 - 0.51, y - 0.28, 1.15], seg: 4 }));
      b.box(1.06, 0.02, 0.02, IRON, { p: [0, y - 0.16, 1.15] });
    }
    bx(b, 1.25, 0.1, 1.9, CREAM, [0, 3.32, 0]);
    bx(b, 0.6, 0.5, 0.6, '#e8e0d4', [0, 3.6, -0.45]);
    b.cyl(0.2, 0.2, 0.4, '#c8d2de', { p: [0.3, 3.62, 0.2], r: [0, 0, HP], seg: 14 });
  },
  { light: [0, 1, 1.6] },
);
def(
  'house',
  'shop',
  'Tiệm tạp hóa',
  1.2,
  (b, v) => {
    flat(b, 2, 1.5, 1.35, pick(v, CREAM, '#ffe2b8', '#e2eef5', '#f5dfe4'));
    for (const x of [-0.55, 0.55]) b.box(0.7, 0.7, 0.05, WIN, { p: [x, 0.62, 0.76], glow: 1.8 });
    door(b, 0, 0.12, 0.76, 0.36, 0.82, W1);
    awning(b, 2.1, 1.22, 0.74, pick(v, RED, GREEN, BLUE, '#d05a98'), 10);
    bx(b, 1.5, 0.38, 0.12, pick(v, '#b8321f', '#2f7a4a', '#2f6fa0', '#a8407a'), [0, 1.66, 0.7]);
    V(5, i => b.box(0.16, 0.16, 0.03, '#fff3c8', { p: [i * 0.26 - 0.52, 1.66, 0.77], glow: 2 }));
    bx(b, 2.1, 0.08, 1.6, '#c9beb8', [0, 1.5, 0]);
    const r = rng(v);
    V(10, i =>
      b.ball(0.06, BL[i % 5], { p: [((i % 5) - 2) * 0.1 - 0.6, 0.24 + r() * 0.04, 0.98 + (i > 4 ? 0.1 : 0)], det: 1 }),
    );
    bx(b, 0.6, 0.16, 0.3, W2, [-0.6, 0.12, 1.02]);
  },
  { light: [0, 0.9, 1.5] },
);
def(
  'house',
  'cafe',
  'Quán cà phê',
  1.3,
  (b, v) => {
    flat(b, 1.9, 1.5, 1.4, pick(v, '#6b4a3a', '#3f5a4a', '#8a5a6a', '#4a5a7a'));
    b.box(1.0, 0.72, 0.05, WIN, { p: [0.3, 0.72, 0.76], glow: 2 });
    door(b, -0.55, 0.12, 0.76, 0.4, 0.86, CREAM);
    awning(b, 1.9, 1.28, 0.74, pick(v, '#c98a4a', '#e8c06a', '#ff9fb8', '#9fd0e8'), 9);
    bx(b, 2.05, 0.1, 1.65, '#e8dccb', [0, 1.55, 0]);
    b.push([0.45, 1.95, 0.3]);
    b.cyl(0.24, 0.17, 0.4, '#ffffff', { p: [0, 0, 0], seg: 18 });
    b.cyl(0.2, 0.2, 0.02, '#5b3a24', { p: [0, 0.2, 0], seg: 18 });
    b.add(tor(0.12, 0.035, 6, 14), '#ffffff', { p: [0.27, 0, 0] });
    b.pop();
    for (const x of [0.1, 0.75]) {
      b.cyl(0.2, 0.2, 0.03, W3, { p: [x, 0.42, 1.25], seg: 14 });
      b.cyl(0.025, 0.025, 0.45, IRON, { p: [x, 0.2, 1.25], seg: 6 });
      b.cyl(0.04, 0.035, 0.07, '#ffffff', { p: [x, 0.47, 1.25], seg: 8 });
    }
  },
  { light: [0.2, 0.9, 1.4], smoke: [0.45, 2.25, 0.3] },
);
def(
  'house',
  'school',
  'Trường học',
  2,
  (b, v) => {
    flat(b, 3.6, 1.5, 1.7, pick(v, '#f5d078', '#f2e0c0', '#e8b8a0', '#c5dce8'));
    for (const x of [-1.45, -1, -0.55, 0.55, 1, 1.45]) for (const y of [0.55, 1.35]) win(b, x, y, 0.76, 0.26, 0.38);
    bx(b, 0.9, 2.3, 0.4, CREAM, [0, 1.25, 0.68]);
    door(b, 0, 0.12, 0.89, 0.5, 0.8, '#8a3526');
    disc(b, 0.22, 0.04, '#fffdf5', [0, 1.95, 0.89], { glow: 1 });
    b.box(0.02, 0.15, 0.02, '#2a2f45', { p: [0, 2.01, 0.92] });
    b.box(0.11, 0.02, 0.02, '#2a2f45', { p: [0.04, 1.95, 0.92] });
    b.add(new T.CylinderGeometry(0.35, 0.7, 0.35, 4), ROOF[v][0], {
      p: [0, 2.55, 0.68],
      r: [0, PI / 4, 0],
      s: [1, 1, 0.7],
    });
    bx(b, 3.75, 0.12, 1.65, ROOF[v][1], [0, 1.86, 0]);
    b.cyl(0.02, 0.025, 1.1, S2, { p: [0, 3.1, 0.68], seg: 6 });
    b.box(0.36, 0.24, 0.02, '#e2382c', { p: [0.19, 3.5, 0.68] });
    b.add(star(0.075, 0.03, 5, 0.01), '#ffde4a', { p: [0.19, 3.5, 0.69] });
  },
  { oval: [2, 0.95], light: [0, 1, 1.8] },
);
def(
  'house',
  'clinic',
  'Trạm y tế',
  1.4,
  (b, v) => {
    flat(b, 2.3, 1.5, 1.5, '#f6fafc');
    bx(b, 2.4, 0.1, 1.6, '#7fc4d8', [0, 1.64, 0]);
    for (const x of [-0.8, 0.8]) for (const y of [0.55, 1.2]) win(b, x, y, 0.76, 0.34, 0.3);
    b.box(0.7, 0.85, 0.05, GLASS, { p: [0, 0.55, 0.76], glow: 1 });
    bx(b, 1, 0.08, 0.5, '#7fc4d8', [0, 1.06, 0.95]);
    bx(b, 0.56, 0.56, 0.1, '#ffffff', [0, 1.98, 0.55]);
    b.box(0.4, 0.13, 0.03, '#e2382c', { p: [0, 1.98, 0.62], glow: 1.5 });
    b.box(0.13, 0.4, 0.03, '#e2382c', { p: [0, 1.98, 0.62], glow: 1.5 });
  },
  { v: 1, light: [0, 0.9, 1.4] },
);
def(
  'house',
  'church',
  'Nhà thờ',
  1.5,
  (b, v) => {
    base(b, 1.9, 2.6);
    const c = pick(v, '#fbf4ea', '#e8c8a0', '#d8d5dc', '#f5dfe0');
    bx(b, 1.6, 1.5, 2.2, c, [0, 0.85, -0.1]);
    b.push([0, 0, -0.1], [0, HP, 0]);
    const g = gable(b, 2.2, 1.6, 0.95, 1.6, ROOF[v][0], 0.14);
    attic(b, g, 2.2, 1.6, c);
    b.pop();
    bx(b, 0.8, 3, 0.7, c, [0, 1.6, 1.0]);
    b.add(cone(0.62, 1.35, 4), ROOF[v][0], { p: [0, 3.75, 1.0], r: [0, PI / 4, 0], top: ROOF[v][1] });
    b.box(0.05, 0.42, 0.05, GOLD, { p: [0, 4.6, 1.0] });
    b.box(0.24, 0.05, 0.05, GOLD, { p: [0, 4.66, 1.0] });
    door(b, 0, 0.12, 1.36, 0.44, 0.8);
    disc(b, 0.2, 0.04, '#ff9fc0', [0, 1.75, 1.36], { glow: 2 });
    disc(b, 0.1, 0.05, '#8fd0ff', [0, 1.75, 1.36], { glow: 2 });
    b.box(0.34, 0.5, 0.05, '#4a3a34', { p: [0, 2.6, 1.34] });
    b.ball(0.12, GOLD, { p: [0, 2.55, 1.36], det: 2 });
    for (const s of [-1, 1])
      for (const z of [-0.85, -0.3, 0.25])
        b.box(0.04, 0.6, 0.24, pick(Math.round(z * 9 + 9), '#8fd0ff', '#ffc86a', '#ff9fc0'), {
          p: [s * 0.81, 0.95, z],
          glow: 2,
        });
  },
  { oval: [1.45, 1.1], light: [0, 1.1, 2.1] },
);
def(
  'house',
  'onepillar',
  'Chùa Một Cột',
  1.1,
  (b, v) => {
    b.cyl(0.24, 0.28, 1.5, '#b0a59c', { p: [0, 0.5, 0], seg: 14 });
    for (const q of [0, 1, 2, 3]) {
      b.push([0, 0, 0], [0, q * HP + PI / 4, 0]);
      b.bar([0.2, 0.7, 0], [0.85, 1.25, 0], 0.05, W1);
      b.pop();
    }
    bx(b, 1.5, 0.1, 1.5, W2, [0, 1.3, 0]);
    bx(b, 0.95, 0.7, 0.95, '#a8432c', [0, 1.7, 0]);
    for (const x of [-0.6, 0.6])
      for (const z of [-0.6, 0.6]) b.cyl(0.04, 0.04, 0.75, '#7a2f1f', { p: [x, 1.7, z], seg: 7 });
    for (let q = 0; q < 4; q++) {
      b.push([0, 0, 0], [0, q * HP, 0]);
      b.box(0.3, 0.4, 0.04, WIN, { p: [0, 1.7, 0.48], glow: 2.4 });
      b.bar([-0.68, 1.52, 0.68], [0.68, 1.52, 0.68], 0.022, W1);
      b.pop();
    }
    b.add(new T.CylinderGeometry(0.2, 1.3, 0.62, 4), '#8a3a26', { p: [0, 2.35, 0], r: [0, PI / 4, 0], top: '#c2633a' });
    for (let q = 0; q < 4; q++) {
      const a = q * HP + PI / 4;
      b.add(cone(0.07, 0.3, 6), '#c2633a', { p: [Math.cos(a) * 1.3, 2.13, Math.sin(a) * 1.3], r: [0, -a, -0.9] });
    }
    bx(b, 0.5, 0.1, 0.1, GOLD, [0, 2.7, 0]);
    V(7, i => bx(b, 0.5, 0.07, 0.2, '#c3b8b4', [0, 1.18 - i * 0.19, 0.92 + i * 0.19]));
  },
  { v: 1, water: true, light: [0, 1.5, 1.2] },
);
def(
  'house',
  'rong',
  'Nhà rông',
  1.5,
  (b, v) => {
    for (const x of [-0.85, 0, 0.85])
      for (const z of [-0.5, 0.5]) b.cyl(0.07, 0.08, 1.6, W1, { p: [x, 0.2, z], seg: 8 });
    bx(b, 2.3, 0.1, 1.5, W3, [0, 0.95, 0.05]);
    bx(b, 1.8, 0.6, 1.05, '#b98a52', [0, 1.3, -0.05]);
    door(b, 0, 1, 0.48, 0.36, 0.5);
    const s = poly(
      [
        [-1.15, 0],
        [1.15, 0],
        [0.95, 2.5],
        [-0.95, 2.5],
      ],
      0.06,
    );
    for (const q of [-1, 1])
      b.add(s, pick(v, '#b8934a', '#a07a3a'), { p: [0, 1.5, q * 0.85 - 0.03], r: [-q * 0.32, 0, 0], top: '#dcc07a' });
    for (const x of [-1, 1])
      b.add(
        poly(
          [
            [-0.8, 0],
            [0.8, 0],
            [0, 2.35],
          ],
          0.05,
        ),
        '#a8803f',
        { p: [x * 0.98 - 0.025, 1.5, 0], r: [0, HP, 0] },
      );
    V(9, i => b.add(cone(0.05, 0.22, 4), '#e2563f', { p: [i * 0.24 - 0.96, 3.98, 0] }));
    V(6, i => bx(b, 0.5, 0.06, 0.15, W2, [0, 0.85 - i * 0.16, 0.9 + i * 0.13]));
  },
  { v: 2, light: [0, 1.2, 1.3] },
);
def(
  'house',
  'hut',
  'Lều tranh',
  0.9,
  (b, v) => {
    base(b, 1.4, 1.3, '#a08a6a');
    bx(b, 1.2, 0.8, 1.1, pick(v, '#d8b478', '#c9a068'), [0, 0.5, 0]);
    V(7, i => b.box(0.02, 0.8, 0.02, '#8a6238', { p: [i * 0.18 - 0.54, 0.5, 0.56] }));
    b.add(cone(1.15, 1.05, 16), '#b08a40', { p: [0, 1.38, 0], top: '#e8cc80', var: 0.05 });
    b.add(cone(1.22, 0.4, 16), '#a07a34', { p: [0, 1.02, 0], top: '#d0ac5a' });
    door(b, 0, 0.1, 0.56, 0.36, 0.66);
  },
  { v: 2, light: [0, 0.8, 1.2] },
);
def(
  'house',
  'villa',
  'Biệt thự hiện đại',
  1.8,
  (b, v) => {
    base(b, 3.1, 2.1, '#b8b4b8');
    bx(b, 2.0, 1.1, 1.7, '#f4f1ec', [-0.45, 0.65, 0]);
    bx(b, 2.3, 1.0, 1.4, pick(v, '#8a5a3c', '#4a5a6a', '#c9beb0', '#6a7a5a'), [0.3, 1.75, -0.1]);
    b.box(1.3, 0.85, 0.05, WIN, { p: [-0.45, 0.62, 0.86], glow: 1.8 });
    b.box(1.5, 0.62, 0.05, WIN, { p: [0.4, 1.78, 0.61], glow: 1.8 });
    for (const x of [-0.05, 0.85]) b.box(0.03, 0.64, 0.07, '#f4f1ec', { p: [x, 1.78, 0.62] });
    bx(b, 2.5, 0.1, 1.65, '#f4f1ec', [0.3, 2.3, -0.05]);
    for (const z of [-0.5, 0.5]) b.cyl(0.04, 0.04, 1.2, '#f4f1ec', { p: [1.3, 0.65, z], seg: 8 });
    bx(b, 1.0, 0.5, 0.2, '#6fae3c', [1.0, 0.3, 0.85], { q: 0.1 });
    V(3, i => b.box(0.6, 0.02, 0.3, '#2f4a7a', { p: [i * 0.65 - 0.35, 2.4, -0.1], r: [-0.25, 0, 0] }));
  },
  { oval: [1.7, 1.1], light: [0, 1, 1.7] },
);
def('house', 'flats', 'Chung cư', 1.4, (b, v) => {
  flat(b, 2, 1.6, 4.4, pick(v, '#f0c8a0', '#b8d5e0', '#f2e4c8', '#d0c8e0'));
  panes(b, 2, 1.6, 0.95, 7, 4);
  for (let j = 0; j < 7; j++) bx(b, 2.06, 0.04, 1.66, '#ffffff', [0, 0.68 + j * 0.52, 0]);
  bx(b, 2.15, 0.12, 1.75, CREAM, [0, 4.54, 0]);
  b.box(0.6, 0.5, 0.06, GLASS, { p: [0, 0.38, 0.81], glow: 1.5 });
  bx(b, 0.9, 0.07, 0.4, pick(v, RED, BLUE, GREEN, '#8a63d2'), [0, 0.68, 0.95]);
  b.cyl(0.24, 0.24, 0.5, '#c8d2de', { p: [-0.5, 4.85, -0.2], seg: 14 });
  b.cyl(0.015, 0.015, 0.8, IRON, { p: [0.6, 5, 0.1], seg: 5 });
});
def('house', 'sky', 'Tòa nhà cao tầng', 1.3, (b, v) => {
  const c = pick(v, '#5f8fb8', '#4a5f8a', '#7a8a9a', '#5aa098');
  base(b, 2, 2, '#9a94a0');
  bx(b, 1.8, 1.2, 1.8, c, [0, 0.7, 0]);
  bx(b, 1.45, 3.4, 1.45, c, [0, 3, 0], { top: '#cfe6f2' });
  bx(b, 1.0, 1.1, 1.0, c, [0, 5.2, 0], { top: '#e8f6ff' });
  panes(b, 1.8, 1.8, 0.5, 2, 5, { w: 0.22, h: 0.3 });
  panes(b, 1.45, 1.45, 1.7, 7, 4, { w: 0.24, h: 0.32, s: 0.44 });
  panes(b, 1, 1, 5.0, 2, 3, { w: 0.2, h: 0.3, s: 0.44 });
  b.cyl(0.02, 0.05, 1.1, '#d5dce8', { p: [0, 6.3, 0], seg: 6 });
  b.ball(0.06, '#ff5a4d', { p: [0, 6.88, 0], det: 1, glow: 6 });
});
def(
  'house',
  'factory',
  'Nhà xưởng',
  1.7,
  (b, v) => {
    flat(b, 2.6, 1.7, 1.3, pick(v, '#b87a5a', '#8a96a4', '#c9b088'));
    V(3, i =>
      b.add(
        poly(
          [
            [-0.43, 0],
            [0.43, 0],
            [-0.43, 0.5],
          ],
          1.7,
        ),
        '#7a6f78',
        { p: [i * 0.86 - 0.86, 1.4, -0.85] },
      ),
    );
    V(4, i => win(b, i * 0.6 - 0.9, 0.8, 0.86, 0.36, 0.36));
    b.box(0.6, 0.6, 0.06, '#6b7a8a', { p: [0.9, 0.4, 0.87] });
    for (const [x, h] of [
      [-1, 2.6],
      [-0.6, 2.2],
    ]) {
      b.cyl(0.13, 0.17, h, '#c9b8b0', { p: [x, h / 2 + 0.3, -0.6], seg: 12 });
      b.cyl(0.14, 0.14, 0.14, RED, { p: [x, h + 0.1, -0.6], seg: 12 });
    }
  },
  { v: 3, oval: [1.5, 1], light: [0, 1, 1.6], smoke: [-1, 3, -0.6] },
);
def(
  'house',
  'silo',
  'Tháp chứa thóc',
  0.7,
  (b, v) => {
    roundBase(b, 0.62);
    b.cyl(0.55, 0.55, 2.3, pick(v, '#c8ced8', '#b8402f'), { p: [0, 1.2, 0], seg: 22, top: '#eef2f6' });
    V(5, i => b.add(tor(0.555, 0.02, 5, 26), '#8a94a4', { p: [0, 0.4 + i * 0.45, 0], r: [HP, 0, 0] }));
    b.add(dome(0.57), pick(v, '#8a94a4', '#f4f1ec'), { p: [0, 2.34, 0], s: [1, 0.8, 1] });
    V(9, i => b.bar([-0.1, 0.25 + i * 0.24, 0.58], [0.1, 0.25 + i * 0.24, 0.58], 0.014, IRON));
  },
  { v: 2 },
);
def(
  'house',
  'watertower',
  'Tháp nước',
  0.8,
  (b, v) => {
    V(4, (i, a) =>
      b.bar(
        [Math.cos(a + 0.785) * 0.62, -0.1, Math.sin(a + 0.785) * 0.62],
        [Math.cos(a + 0.785) * 0.42, 2.1, Math.sin(a + 0.785) * 0.42],
        0.05,
        W1,
      ),
    );
    for (const y of [0.7, 1.4])
      V(4, (i, a) => {
        const k = 0.6 - y * 0.09,
          c = a + 0.785,
          d = c + HP;
        b.bar([Math.cos(c) * k, y, Math.sin(c) * k], [Math.cos(d) * k, y, Math.sin(d) * k], 0.025, W2);
      });
    b.cyl(0.62, 0.62, 0.08, W1, { p: [0, 2.12, 0], seg: 20 });
    b.cyl(0.55, 0.55, 0.95, pick(v, '#b98253', '#8fb8cc'), { p: [0, 2.62, 0], seg: 20 });
    for (const y of [2.35, 2.85]) b.add(tor(0.56, 0.02, 5, 26), IRON, { p: [0, y, 0], r: [HP, 0, 0] });
    b.add(cone(0.68, 0.5, 20), pick(v, '#7d4a3e', BLUE), { p: [0, 3.34, 0] });
  },
  { v: 2 },
);
def(
  'house',
  'observatory',
  'Đài thiên văn',
  1.1,
  (b, v) => {
    roundBase(b, 1.05);
    b.cyl(0.95, 1, 1.1, '#f4f1ec', { p: [0, 0.65, 0], seg: 28 });
    b.add(dome(0.98, 28, 14), pick(v, '#5f7fa8', '#8a9aa8'), { p: [0, 1.2, 0], top: '#d5e2ee' });
    b.push([0, 1.2, 0], [-0.75, 0.3, 0]);
    b.box(0.34, 0.1, 0.95, '#1d2740', { p: [0, 0.72, 0.3], r: [0.35, 0, 0] });
    b.pop();
    b.push([0.22, 1.85, 0.62], [0.85, 0.3, 0]);
    b.add(new T.CylinderGeometry(0.13, 0.16, 0.8, 16), '#ffffff', {});
    b.add(new T.CylinderGeometry(0.15, 0.15, 0.08, 16), GOLD, { p: [0, 0.4, 0] });
    b.pop();
    door(b, 0, 0.12, 0.96, 0.4, 0.72, '#4a6a8a');
  },
  { v: 2, light: [0, 1, 1.5] },
);
def(
  'house',
  'watch',
  'Chòi canh',
  0.8,
  (b, v) => {
    for (const x of [-0.45, 0.45])
      for (const z of [-0.45, 0.45]) b.bar([x * 1.25, -0.1, z * 1.25], [x, 2, z], 0.055, W1);
    for (const s of [-1, 1]) {
      b.bar([-0.52, 0.4, s * 0.52], [0.48, 1.6, s * 0.47], 0.03, W2);
      b.bar([s * 0.52, 0.4, -0.52], [s * 0.47, 1.6, 0.48], 0.03, W2);
    }
    bx(b, 1.25, 0.1, 1.25, W3, [0, 2.03, 0]);
    for (let q = 0; q < 4; q++) {
      b.push([0, 0, 0], [0, q * HP, 0]);
      bx(b, 1.2, 0.36, 0.06, W2, [0, 2.26, 0.58]);
      b.pop();
    }
    for (const x of [-0.55, 0.55]) for (const z of [-0.55, 0.55]) bx(b, 0.07, 1.0, 0.07, W1, [x, 2.55, z]);
    b.add(cone(1.05, 0.6, 4), pick(v, '#b8934a', ROOF[0][0], ROOF[1][0]), { p: [0, 3.33, 0], r: [0, PI / 4, 0] });
    V(9, i => b.bar([-0.16, 0.1 + i * 0.21, 0.72 - i * 0.012], [0.16, 0.1 + i * 0.21, 0.72 - i * 0.012], 0.02, W3));
  },
  { v: 3 },
);
def(
  'house',
  'minilight',
  'Hải đăng nhỏ',
  0.7,
  (b, v) => {
    const c = pick(v, '#d8382f', BLUE, '#2f8a6a', '#e8963a');
    roundBase(b, 0.6, '#a59a9c');
    V(4, i =>
      b.cyl(0.44 - i * 0.05, 0.49 - i * 0.05, 0.58, i % 2 ? '#fbf6ef' : c, { p: [0, 0.44 + i * 0.58, 0], seg: 22 }),
    );
    b.cyl(0.46, 0.4, 0.08, IRON, { p: [0, 2.52, 0], seg: 22 });
    b.cyl(0.19, 0.19, 0.36, '#ffd27a', { p: [0, 2.75, 0], seg: 14, glow: 6 });
    V(6, (i, a) => b.cyl(0.018, 0.018, 0.36, IRON, { p: [Math.cos(a) * 0.24, 2.75, Math.sin(a) * 0.24], seg: 5 }));
    b.add(dome(0.32), c, { p: [0, 2.93, 0] });
    b.ball(0.05, GOLD, { p: [0, 3.28, 0], det: 1 });
    door(b, 0, 0.12, 0.47, 0.28, 0.5);
  },
  { water: true, light: [0, 2.75, 0.4] },
);
def('house', 'doghouse', 'Chuồng chó', 0.45, (b, v) => {
  bx(b, 0.7, 0.5, 0.75, pick(v, '#d8a45c', '#e8e0d4', '#8fb8cc', '#c98a7a'), [0, 0.26, 0]);
  b.push([0, 0, 0], [0, HP, 0]);
  const g = gable(b, 0.75, 0.7, 0.35, 0.5, ROOF[v][0], 0.1);
  attic(b, g, 0.75, 0.5, pick(v, '#d8a45c', '#e8e0d4', '#8fb8cc', '#c98a7a'));
  b.pop();
  b.box(0.3, 0.3, 0.02, '#2a1f1a', { p: [0, 0.2, 0.38] });
  disc(b, 0.15, 0.02, '#2a1f1a', [0, 0.35, 0.38]);
  b.cyl(0.12, 0.1, 0.08, RED, { p: [0.5, 0.04, 0.45], seg: 12 });
});
def(
  'house',
  'coop',
  'Chuồng gà',
  0.8,
  (b, v) => {
    for (const x of [-0.55, 0.55]) for (const z of [-0.35, 0.35]) bx(b, 0.07, 0.6, 0.07, W1, [x, 0.15, z]);
    bx(b, 1.25, 0.62, 0.85, pick(v, '#c9683c', '#8fae5a'), [0, 0.72, 0]);
    const g = gable(b, 1.25, 0.85, 0.42, 1.03, '#6a5a50', 0.14);
    attic(b, g, 1.25, 1.03, pick(v, '#c9683c', '#8fae5a'));
    b.box(0.26, 0.34, 0.03, '#2a1f1a', { p: [-0.3, 0.66, 0.43] });
    win(b, 0.3, 0.76, 0.43, 0.28, 0.24);
    b.box(0.26, 0.03, 0.75, W3, { p: [-0.3, 0.26, 0.74], r: [0.72, 0, 0] });
    V(5, i => b.box(0.26, 0.03, 0.03, W1, { p: [-0.3, 0.42 - i * 0.1, 0.6 + i * 0.1] }));
  },
  { v: 2 },
);
def(
  'house',
  'stable',
  'Chuồng ngựa',
  1.5,
  (b, v) => {
    base(b, 2.6, 1.5);
    bx(b, 2.5, 1.2, 0.1, W2, [0, 0.7, -0.6]);
    for (const x of [-1.2, 0, 1.2]) bx(b, 0.1, 1.2, 1.25, W2, [x, 0.7, 0]);
    for (const x of [-0.6, 0.6]) {
      bx(b, 1.1, 0.55, 0.07, W1, [x, 0.4, 0.58]);
      b.bar([x - 0.5, 0.2, 0.63], [x + 0.5, 0.62, 0.63], 0.03, CREAM, { square: true });
    }
    b.add(rbox(2.9, 0.1, 1.9, 0.03), ROOF[v][0], { p: [0, 1.5, 0.05], r: [0.22, 0, 0] });
    b.add(new T.CylinderGeometry(0.25, 0.25, 0.5, 14), '#e0b54c', { p: [0.6, 0.3, -0.2], r: [0, 0, HP] });
  },
  { oval: [1.5, 0.9] },
);
def(
  'house',
  'yurt',
  'Lều Mông Cổ',
  1.1,
  (b, v) => {
    const c = pick(v, RED, BLUE, GREEN, '#e8963a');
    roundBase(b, 1.02, '#b8a888');
    b.cyl(0.98, 0.98, 0.95, '#fbf4e4', { p: [0, 0.58, 0], seg: 26 });
    for (const y of [0.3, 0.92]) b.add(tor(0.985, 0.03, 5, 32), c, { p: [0, y, 0], r: [HP, 0, 0] });
    b.add(new T.CylinderGeometry(0.2, 1.1, 0.6, 26), '#f0e4cc', { p: [0, 1.34, 0], top: '#fffaf0' });
    b.cyl(0.2, 0.22, 0.12, c, { p: [0, 1.68, 0], seg: 16 });
    door(b, 0, 0.12, 0.96, 0.42, 0.7, c);
  },
  { light: [0, 0.9, 1.5], smoke: [0, 1.9, 0] },
);
def(
  'house',
  'wizard',
  'Tháp phù thủy',
  1,
  (b, v) => {
    roundBase(b, 0.85, '#7a7488');
    b.cyl(0.6, 0.75, 2.6, '#9a92a8', { p: [0, 1.35, 0], seg: 18, var: 0.05 });
    b.cyl(0.85, 0.6, 0.35, '#8a7f98', { p: [0, 2.8, 0], seg: 18 });
    b.cyl(0.85, 0.85, 0.7, '#b0a8bc', { p: [0, 3.3, 0], seg: 18 });
    const c = pick(v, '#5a3fa0', '#2f5f9a', '#8a2f5a', '#2f7a6a');
    b.push([0, 3.6, 0], [0, 0, 0.06]);
    b.add(cone(1.1, 1.7, 18), c, { p: [0, 0.85, 0], top: '#c0a8f0' });
    b.ball(0.1, GOLD, { p: [0, 1.75, 0], det: 2, glow: 4 });
    b.pop();
    V(5, (i, a) =>
      b.box(0.2, 0.34, 0.05, '#c9a0ff', { p: [Math.sin(a) * 0.85, 3.3, Math.cos(a) * 0.85], r: [0, a, 0], glow: 3 }),
    );
    win(b, 0.3, 1.7, 0.62, 0.2, 0.34, 0.4);
    door(b, 0, 0.12, 0.72, 0.4, 0.76, c);
  },
  { light: [0, 3.3, 1.2] },
);
def(
  'house',
  'temple',
  'Đền thờ cổ',
  1.6,
  (b, v) => {
    V(3, i => bx(b, 2.8 - i * 0.2, 0.16, 2 - i * 0.2, '#ddd2c4', [0, 0.02 + i * 0.14, 0]));
    b.add(rbox(2.6, 0.8, 1.8, 0.03), '#c9bdae', { p: [0, -0.3, 0] });
    for (const x of [-1, -0.5, 0, 0.5, 1])
      for (const z of [-0.6, 0.6]) {
        b.cyl(0.1, 0.12, 1.4, '#f4ece0', { p: [x, 1.08, z], seg: 12 });
        bx(b, 0.28, 0.08, 0.28, '#e8dccb', [x, 1.8, z]);
      }
    bx(b, 2.5, 0.18, 1.65, '#ece0d0', [0, 1.92, 0]);
    b.push([0, 0, 0], [0, HP, 0]);
    const g = poly(
      [
        [-1.28, 0],
        [1.28, 0],
        [0, 0.62],
      ],
      1.65,
    );
    b.pop();
    b.add(g, '#ddd0be', { p: [0, 2.0, -0.825], top: '#f8f0e4' });
    bx(b, 1.6, 1.2, 0.8, '#d5c8b8', [0, 1, 0]);
  },
  { v: 1, oval: [1.6, 1.1], light: [0, 1, 1.4] },
);
def(
  'house',
  'container',
  'Nhà container',
  1.2,
  (b, v) => {
    const c = pick(v, '#e8963a', BLUE, GREEN, '#c94b5a'),
      d = pick(v, '#4a8ab0', '#e8b03a', '#e0e0e0', '#5a6a8a');
    base(b, 2.2, 1.1);
    bx(b, 2.1, 0.85, 0.95, c, [0, 0.58, 0]);
    b.push([0.25, 1.46, 0], [0, 0.35, 0]);
    bx(b, 2.1, 0.85, 0.95, d, [0, 0, 0]);
    V(9, i => b.box(0.04, 0.75, 0.02, d, { p: [i * 0.22 - 0.9, 0, 0.485] }));
    b.box(0.8, 0.5, 0.04, WIN, { p: [-0.2, 0, 0.49], glow: 2 });
    b.pop();
    b.box(0.9, 0.5, 0.04, WIN, { p: [0.4, 0.6, 0.49], glow: 2 });
    door(b, -0.6, 0.18, 0.48, 0.36, 0.68, CREAM);
  },
  { light: [0, 0.9, 1.3] },
);
def(
  'house',
  'bungalow',
  'Bungalow trên nước',
  1.3,
  (b, v) => {
    for (const x of [-0.85, 0.85]) for (const z of [-0.8, 0.8]) b.cyl(0.07, 0.08, 2.6, W1, { p: [x, -0.7, z], seg: 8 });
    bx(b, 2.1, 0.1, 2.0, W3, [0, 0.55, 0]);
    bx(b, 1.5, 0.85, 1.2, '#e8cfa0', [0, 1.02, -0.25]);
    b.add(cone(1.35, 0.95, 4), '#b08a40', { p: [0, 1.9, -0.25], r: [0, PI / 4, 0], top: '#e8cc80' });
    door(b, -0.3, 0.6, 0.36, 0.4, 0.7);
    win(b, 0.35, 1.05, 0.36, 0.4, 0.4);
    for (const x of [-1, 1]) b.bar([x, 0.85, 0.95], [x, 0.85, -0.95], 0.025, W2);
    b.bar([-1, 0.85, 0.95], [0.3, 0.85, 0.95], 0.025, W2);
    for (const x of [-1, -0.35, 0.3]) bx(b, 0.06, 0.35, 0.06, W1, [x, 0.72, 0.95]);
    V(4, i => bx(b, 0.5, 0.05, 0.14, W2, [0.65, 0.42 - i * 0.18, 1.08 + i * 0.12]));
  },
  { water: true, v: 1, light: [0, 1, 1.2] },
);

// ================================================================= PHỐ & XE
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
// đường nhựa ghép ô 1x1, kéo để đặt thành hàng
const tarmac = (b, w = 1) => {
  b.add(new T.BoxGeometry(1.02, 0.5, w * 1.7), '#565b6a', { p: [0, -0.17, 0], top: '#656b7b' });
};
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

// ================================================================= ĐƯỜNG & RÀO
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
    const c = pick(v, '#c9785a', '#d8cabb', '#a8b0bc'),
      r = rng(v + 1);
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

// ================================================================= TRANG TRÍ
def(
  'deco',
  'chest',
  'Rương báu',
  0.4,
  (b, v) => {
    bx(b, 0.75, 0.36, 0.48, W1, [0, 0.18, 0]);
    b.push([0, 0.36, -0.22], [-0.7, 0, 0]);
    b.add(new T.CylinderGeometry(0.24, 0.24, 0.75, 16, 1, false, 0, PI), W2, { p: [0, 0, 0.24], r: [0, 0, HP] });
    b.pop();
    for (const x of [-0.3, 0.3]) b.box(0.06, 0.38, 0.5, GOLD, { p: [x, 0.18, 0] });
    const r = rng(3);
    V(20, () =>
      b.cyl(0.05, 0.05, 0.018, '#ffd23f', {
        p: [(r() - 0.5) * 0.6, 0.37 + r() * 0.08, (r() - 0.5) * 0.34],
        r: [r() * 2, 0, r()],
        seg: 9,
        glow: 0.5,
      }),
    );
    b.add(new T.OctahedronGeometry(0.07), '#e8364a', { p: [0.12, 0.46, 0.08], glow: 0.8 });
    b.add(new T.OctahedronGeometry(0.06), '#3fd0a0', { p: [-0.15, 0.45, 0.05], glow: 0.8 });
  },
  { v: 1 },
);
def(
  'deco',
  'anchor',
  'Mỏ neo',
  0.5,
  (b, v) => {
    const c = pick(v, '#3a4a64', '#c9a24a');
    b.push([0, 0.1, 0], [0, 0, 0.12]);
    b.bar([0, 0, 0], [0, 1.25, 0], 0.06, c);
    b.add(tor(0.12, 0.035, 7, 16), c, { p: [0, 1.38, 0] });
    b.bar([-0.3, 1.05, 0], [0.3, 1.05, 0], 0.05, c);
    b.add(tor(0.45, 0.06, 8, 20, PI), c, { p: [0, 0.48, 0], r: [PI, 0, 0] });
    for (const s of [-1, 1]) b.add(cone(0.12, 0.24, 4), c, { p: [s * 0.46, 0.55, 0] });
    b.pop();
    rk(b, 12, 0.35, 0.02, 0.1, [0.25, 0.2, 0.22]);
  },
  { v: 2 },
);
def(
  'deco',
  'cannon',
  'Súng thần công',
  0.5,
  (b, v) => {
    b.push([0, 0.42, 0], [0, 0, 0.18]);
    b.add(new T.CylinderGeometry(0.12, 0.19, 1.1, 18), '#2f3646', { p: [0.15, 0, 0], r: [0, 0, -HP] });
    b.add(tor(0.13, 0.035, 6, 18), '#4a5368', { p: [0.7, 0, 0], r: [0, HP, 0] });
    b.ball(0.1, '#2f3646', { p: [-0.45, 0, 0], det: 2 });
    b.pop();
    bx(b, 0.75, 0.16, 0.34, W2, [-0.1, 0.24, 0]);
    for (const x of [-0.32, 0.18]) for (const s of [-1, 1]) disc(b, 0.16, 0.07, W1, [x, 0.16, s * 0.22]);
    V(3, i => b.ball(0.09, '#2f3646', { p: [-0.6 + (i % 2) * 0.19, 0.08, 0.42 + (i > 1 ? 0.16 : 0)], det: 2 }));
  },
  { v: 1 },
);
def(
  'deco',
  'grill',
  'Bếp nướng',
  0.4,
  (b, v) => {
    V(3, (i, a) => b.bar([0, 0.5, 0], [Math.cos(a) * 0.3, 0, Math.sin(a) * 0.3], 0.022, IRON));
    b.add(new T.SphereGeometry(0.32, 20, 10, 0, PI * 2, HP, HP), pick(v, '#2f3646', RED), {
      p: [0, 0.66, 0],
      s: [1, 0.8, 1],
    });
    b.cyl(0.3, 0.3, 0.02, '#ff8a3a', { p: [0, 0.64, 0], seg: 20, glow: 3 });
    V(6, i => b.bar([-0.28, 0.67, i * 0.1 - 0.25], [0.28, 0.67, i * 0.1 - 0.25], 0.008, '#c8ced8', { seg: 4 }));
    for (const [x, z] of [
      [-0.1, 0.05],
      [0.12, -0.08],
    ])
      b.add(caps(0.045, 0.16), '#a8502c', { p: [x, 0.71, z], r: [0, 0.4, HP] });
    b.cyl(0.07, 0.07, 0.035, '#7a3f24', { p: [0.05, 0.7, 0.15], seg: 10 });
  },
  { v: 2, smoke: [0, 0.9, 0], light: [0, 1, 0.3] },
);
def('deco', 'cafeset', 'Bàn cà phê ô', 0.7, (b, v) => {
  const c = pick(v, RED, GREEN, BLUE, '#e8963a');
  b.cyl(0.36, 0.36, 0.04, '#f4f1ec', { p: [0, 0.55, 0], seg: 20 });
  b.cyl(0.03, 0.03, 2, '#e8dccb', { p: [0, 0.95, 0], seg: 7 });
  V(8, (i, a) => b.add(new T.ConeGeometry(0.85, 0.35, 3, 1, false, a, PI / 4), i % 2 ? CREAM : c, { p: [0, 1.85, 0] }));
  V(3, (i, a) => {
    const x = Math.cos(a + 0.4) * 0.62,
      z = Math.sin(a + 0.4) * 0.62;
    b.cyl(0.15, 0.15, 0.05, W3, { p: [x, 0.32, z], seg: 12 });
    b.cyl(0.02, 0.02, 0.35, IRON, { p: [x, 0.15, z], seg: 5 });
  });
  b.cyl(0.04, 0.035, 0.07, '#fff', { p: [0.16, 0.6, 0.1], seg: 8 });
  b.cyl(0.05, 0.03, 0.1, '#d8964a', { p: [-0.15, 0.62, -0.05], seg: 8 });
});
def(
  'deco',
  'laundry',
  'Dây phơi đồ',
  0.8,
  (b, v) => {
    for (const s of [-1, 1]) {
      b.cyl(0.035, 0.045, 1.5, W1, { p: [s * 0.9, 0.6, 0], seg: 7 });
      b.bar([s * 0.9, 1.25, -0.2], [s * 0.9, 1.25, 0.2], 0.025, W1);
    }
    b.bar([-0.9, 1.27, 0], [0.9, 1.27, 0], 0.01, '#e8dcc0', { seg: 4 });
    const c = ['#ff8f9c', '#8fd0ff', '#fff6ea', '#ffd34f', '#a8e0a0'];
    V(5, i => {
      const x = i * 0.33 - 0.66,
        h = 0.34 + (i % 2) * 0.16;
      b.box(0.26, h, 0.02, c[(i + v) % 5], { p: [x, 1.25 - h / 2, 0], r: [0.08, 0, 0], sway: -0.05, sway0: 0.05 });
      if (i % 2 === 0)
        for (const s of [-1, 1])
          b.box(0.1, 0.12, 0.02, c[(i + v) % 5], { p: [x + s * 0.16, 1.17, 0], r: [0, 0, s * 0.5] });
    });
  },
  { oval: [0.95, 0.25] },
);
def(
  'deco',
  'sundial',
  'Đồng hồ mặt trời',
  0.5,
  (b, v) => {
    b.cyl(0.2, 0.32, 0.7, '#c9beb8', { p: [0, 0.3, 0], seg: 14 });
    b.cyl(0.46, 0.4, 0.1, '#ddd2c4', { p: [0, 0.7, 0], seg: 24 });
    V(12, (i, a) =>
      b.box(0.08, 0.012, 0.02, W1, { p: [Math.cos(a) * 0.37, 0.757, Math.sin(a) * 0.37], r: [0, -a, 0] }),
    );
    b.add(
      poly(
        [
          [-0.25, 0],
          [0.25, 0],
          [-0.25, 0.34],
        ],
        0.03,
      ),
      '#c9a24a',
      { p: [0, 0.75, 0], r: [0, HP, 0] },
    );
  },
  { v: 1 },
);
def(
  'deco',
  'stonelamp',
  'Đèn đá',
  0.35,
  (b, v) => {
    bx(b, 0.5, 0.3, 0.5, '#a0989a', [0, 0.02, 0]);
    b.cyl(0.11, 0.15, 0.6, '#b8b0ae', { p: [0, 0.45, 0], seg: 10 });
    bx(b, 0.46, 0.1, 0.46, '#a8a09e', [0, 0.78, 0]);
    b.box(0.26, 0.26, 0.26, '#ffcf7a', { p: [0, 0.96, 0], glow: 4 });
    for (const x of [-0.15, 0.15]) for (const z of [-0.15, 0.15]) bx(b, 0.06, 0.28, 0.06, '#a8a09e', [x, 0.96, z]);
    b.add(new T.CylinderGeometry(0.08, 0.48, 0.24, 4), '#8f8789', {
      p: [0, 1.2, 0],
      r: [0, PI / 4, 0],
      top: '#b8b0ae',
    });
    b.ball(0.08, '#a8a09e', { p: [0, 1.38, 0], det: 1 });
  },
  { v: 1, light: [0, 1, 0.4] },
);
def(
  'deco',
  'zen',
  'Vườn thiền',
  0.9,
  (b, v) => {
    bx(b, 1.8, 0.4, 1.2, W1, [0, -0.1, 0]);
    b.box(1.65, 0.06, 1.05, '#efe4d0', { p: [0, 0.09, 0] });
    V(6, i => b.box(1.6, 0.015, 0.025, '#d8c8ac', { p: [0, 0.125, i * 0.17 - 0.43] }));
    for (const [x, z, s] of [
      [-0.45, 0.12, 0.22],
      [0.35, -0.18, 0.16],
      [0.55, 0.2, 0.1],
    ]) {
      rk(b, 5 + ((x * 9) | 0), x, 0.16, z, [s, s * 0.85, s], '#8f8789', '#7dac48');
      for (const q of [1.35, 1.7]) b.add(tor(s * q, 0.012, 4, 26), '#d8c8ac', { p: [x, 0.125, z], r: [HP, 0, 0] });
    }
  },
  { v: 1, oval: [0.95, 0.65] },
);
def(
  'deco',
  'lionstone',
  'Sư tử đá',
  0.4,
  (b, v) => {
    bx(b, 0.6, 0.8, 0.8, '#a89c98', [0, 0.05, 0]);
    b.add(caps(0.17, 0.3), '#d5ccc4', { p: [0, 0.72, -0.05], r: [0.5, 0, 0] });
    b.ball(0.22, '#d5ccc4', { p: [0, 1.08, 0.1], det: 2 });
    V(9, (i, a) => b.ball(0.09, '#c3b8ae', { p: [Math.cos(a) * 0.2, 1.1 + Math.sin(a) * 0.2, 0.02], det: 1 }));
    eyes(b, 0, 1.12, 0.29, 0.08, 0.024);
    b.add(sph(0.1, 10, 6), '#d5ccc4', { p: [0, 1.02, 0.28], s: [1.1, 0.7, 0.8] });
    for (const s of [-1, 1]) b.cyl(0.06, 0.07, 0.36, '#d5ccc4', { p: [s * 0.12, 0.62, 0.2], seg: 9 });
    b.ball(0.1, GOLD, { p: [0.14, 0.53, 0.32], det: 2 });
  },
  { v: 1 },
);
def(
  'deco',
  'obelisk',
  'Bia đá',
  0.4,
  (b, v) => {
    bx(b, 0.8, 0.6, 0.8, '#a89c98', [0, 0, 0]);
    b.add(new T.CylinderGeometry(0.17, 0.3, 2.2, 4), '#cfc4ba', { p: [0, 1.4, 0], r: [0, PI / 4, 0] });
    b.add(cone(0.17, 0.25, 4), GOLD, { p: [0, 2.62, 0], r: [0, PI / 4, 0] });
  },
  { v: 1 },
);
def('deco', 'heartart', 'Tượng trái tim', 0.5, (b, v) => {
  bx(b, 0.7, 0.4, 0.4, '#c9beb8', [0, 0.05, 0]);
  b.add(heart(1.1, 0.22), pick(v, '#ff4a6a', '#ff9fc0', '#ff7a4a', '#c96fd8'), { p: [0, 0.85, -0.11], glow: 0.8 });
});
def(
  'deco',
  'torch',
  'Đuốc',
  0.25,
  (b, v) => {
    b.cyl(0.04, 0.055, 1.3, W1, { p: [0, 0.5, 0], seg: 7 });
    b.cyl(0.11, 0.06, 0.2, IRON, { p: [0, 1.2, 0], seg: 10 });
    b.add(cone(0.1, 0.36, 7), '#ff7a1f', { p: [0, 1.46, 0], top: '#ffd24d', glow: 5, flat: true });
    b.add(cone(0.06, 0.22, 6), '#ffd24d', { p: [0.03, 1.42, 0.03], top: '#fff2a8', glow: 5, flat: true });
  },
  { v: 1, light: [0, 1.6, 0] },
);
def(
  'deco',
  'fishrack',
  'Giàn phơi cá',
  0.7,
  (b, v) => {
    for (const s of [-1, 1]) for (const z of [-0.25, 0.25]) b.bar([s * 0.7, 1.2, 0], [s * 0.7, 0, z], 0.035, W1);
    b.bar([-0.75, 1.2, 0], [0.75, 1.2, 0], 0.035, W2);
    V(6, i => {
      const x = i * 0.23 - 0.57;
      b.add(sph(0.08, 10, 8), pick(i, '#8fb8cc', '#e8a07a', '#a8b8c8'), { p: [x, 0.92, 0], s: [0.5, 2.1, 0.9] });
      b.add(cone(0.07, 0.12, 4), '#7fa0b8', { p: [x, 0.7, 0], s: [0.5, 1, 1] });
      b.bar([x, 1.08, 0], [x, 1.2, 0], 0.008, '#d8c08a', { seg: 4 });
    });
  },
  { v: 1, oval: [0.8, 0.3] },
);
def(
  'deco',
  'easel',
  'Giá vẽ',
  0.4,
  (b, v) => {
    for (const x of [-0.25, 0.25]) b.bar([x * 0.4, 1.3, 0], [x * 1.4, 0, 0.15], 0.025, W1);
    b.bar([0, 1.25, 0], [0, 0, -0.35], 0.025, W1);
    b.push([0, 0.85, 0.12], [-0.12, 0, 0]);
    bx(b, 0.75, 0.6, 0.04, '#fffdf5', [0, 0, 0]);
    const c = pick(v, ['#8fd0ff', '#6fae3c', '#ffd23f'], ['#ffb08a', '#3a6fa0', '#ff6a4a']);
    b.box(0.67, 0.3, 0.01, c[0], { p: [0, 0.11, 0.025] });
    b.box(0.67, 0.22, 0.01, c[1], { p: [0, -0.15, 0.025] });
    b.add(new T.CircleGeometry(0.08, 14), c[2], { p: [0.16, 0.12, 0.035] });
    b.pop();
  },
  { v: 2 },
);
def(
  'deco',
  'piano',
  'Đàn piano',
  0.6,
  (b, v) => {
    const c = pick(v, '#1f2330', '#f4f1ec', '#6b3a24');
    b.add(
      poly(
        [
          [-0.55, -0.45],
          [0.55, -0.45],
          [0.55, 0.1],
          [0.2, 0.3],
          [-0.1, 0.75],
          [-0.55, 0.75],
        ],
        0.22,
      ),
      c,
      { p: [0, 0.5, 0], r: [-HP, 0, 0] },
    );
    b.push([-0.55, 0.74, -0.1], [0, 0, 0.7]);
    b.add(
      poly(
        [
          [0, -0.45],
          [1.05, -0.45],
          [1.05, 0.1],
          [0.7, 0.3],
          [0.4, 0.7],
          [0, 0.7],
        ],
        0.03,
      ),
      c,
      { r: [-HP, 0, 0] },
    );
    b.pop();
    b.box(1.0, 0.05, 0.18, '#ffffff', { p: [0, 0.6, 0.5] });
    V(7, i => b.box(0.05, 0.04, 0.1, '#1f2330', { p: [i * 0.14 - 0.42, 0.64, 0.46] }));
    for (const [x, z] of [
      [-0.45, 0.35],
      [0.45, 0.35],
      [-0.4, -0.6],
    ])
      b.cyl(0.035, 0.03, 0.5, c, { p: [x, 0.25, z], seg: 8 });
    bx(b, 0.55, 0.08, 0.24, '#3a2a20', [0, 0.34, 0.85]);
    for (const x of [-0.22, 0.22]) b.cyl(0.02, 0.02, 0.32, '#3a2a20', { p: [x, 0.16, 0.85], seg: 5 });
  },
  { v: 3 },
);
def(
  'deco',
  'kite',
  'Diều',
  0.5,
  (b, v) => {
    const c = pick(v, ['#e2463a', '#ffd34f'], ['#3f8fc4', '#ffffff'], ['#8a63d2', '#ff9fc0'], ['#4fb08a', '#ffb42e']);
    b.push([0, 0, 0], [-0.5, 0, 0.15]);
    b.add(
      poly(
        [
          [0, 0.75],
          [0.5, 0.1],
          [0, 0],
        ],
        0.02,
      ),
      c[0],
    );
    b.add(
      poly(
        [
          [0, 0.75],
          [0, 0],
          [-0.5, 0.1],
        ],
        0.02,
      ),
      c[1],
    );
    b.add(
      poly(
        [
          [0, 0.02],
          [0.5, 0.1],
          [0, -0.8],
        ],
        0.02,
      ),
      c[1],
    );
    b.add(
      poly(
        [
          [0, 0.02],
          [0, -0.8],
          [-0.5, 0.1],
        ],
        0.02,
      ),
      c[0],
    );
    V(5, i =>
      b.box(0.16, 0.07, 0.02, c[i % 2], {
        p: [Math.sin(i * 1.3) * 0.1, -0.95 - i * 0.2, 0],
        r: [0, 0, i],
        sway0: 0.08 * i,
      }),
    );
    b.pop();
  },
  { float: 0.3, lift: 3, water: true },
);
def(
  'deco',
  'bookcase',
  'Kệ sách ngoài trời',
  0.4,
  (b, v) => {
    b.cyl(0.06, 0.07, 0.8, W1, { p: [0, 0.3, 0], seg: 8 });
    bx(b, 0.85, 0.75, 0.4, pick(v, '#3f7fb5', '#c94b5a', '#4f9070'), [0, 1.0, 0]);
    b.box(0.72, 0.62, 0.02, '#fff0d0', { p: [0, 1.0, 0.2], glow: 1 });
    for (let j = 0; j < 2; j++)
      V(8, i =>
        b.box(0.07, 0.2 + (i % 3) * 0.03, 0.06, BL[(i + j * 2) % 5], { p: [i * 0.085 - 0.3, 0.82 + j * 0.31, 0.215] }),
      );
    const g = gable(b, 0.95, 0.45, 0.2, 1.38, W2, 0.06);
    attic(b, g, 0.95, 1.38, W3);
  },
  { v: 3 },
);
def(
  'deco',
  'waterwheel',
  'Guồng nước',
  0.9,
  (b, v) => {
    for (const z of [-0.35, 0.35]) for (const s of [-1, 1]) b.bar([0, 1.05, z], [s * 0.5, -0.4, z], 0.055, W1);
    b.bar([0, 1.05, -0.42], [0, 1.05, 0.42], 0.06, DK);
  },
  {
    v: 1,
    water: true,
    part: {
      off: [0, 1.05, 0],
      sp: 0.8,
      f: b => {
        for (const z of [-0.22, 0.22]) {
          b.add(tor(0.85, 0.045, 6, 28), W2, { p: [0, 0, z] });
          V(4, (i, a) =>
            b.bar(
              [Math.cos(a / 2) * 0.85, Math.sin(a / 2) * 0.85, z],
              [-Math.cos(a / 2) * 0.85, -Math.sin(a / 2) * 0.85, z],
              0.03,
              W1,
            ),
          );
        }
        V(12, (i, a) => b.box(0.2, 0.04, 0.46, W3, { p: [Math.cos(a) * 0.88, Math.sin(a) * 0.88, 0], r: [0, 0, a] }));
      },
    },
  },
);
def(
  'deco',
  'lampstring',
  'Dây đèn trang trí',
  0.8,
  (b, v) => {
    for (const s of [-1, 1]) b.cyl(0.035, 0.045, 2.2, W1, { p: [s * 1.2, 0.9, 0], seg: 7 });
    const f = t => 1.95 - Math.sin(t * PI) * 0.35;
    V(12, i => {
      b.bar([(i / 12) * 2.4 - 1.2, f(i / 12), 0], [((i + 1) / 12) * 2.4 - 1.2, f((i + 1) / 12), 0], 0.01, '#4a3a30', {
        seg: 4,
      });
      if (i)
        b.ball(0.065, v % 2 ? ['#ff6a5a', '#ffd24d', '#5fe08a', '#5fb8ff'][i % 4] : '#ffd98a', {
          p: [(i / 12) * 2.4 - 1.2, f(i / 12) - 0.08, 0],
          det: 1,
          glow: 6,
        });
    });
  },
  { v: 2, oval: [1.3, 0.2], light: [0, 1.5, 0.2] },
);

// ================================================================= VUI CHƠI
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

// ================================================================= LỄ HỘI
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

// ================================================================= ĐÁ & BIỂN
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

// ================================================================= CON VẬT
const fishy = { ...A, water: true, land: false, bob: true };
const ears = (b, c, x, y, z, r = 0.06, o = {}) => {
  for (const s of [-1, 1])
    b.add(o.cone ? cone(r, r * 2.4, o.cone) : sph(r, 10, 8), c, {
      p: [s * x, y, z],
      ...(o.r ? { r: [0, 0, -s * o.r] } : {}),
      ...(o.s ? { s: o.s } : {}),
    });
};
def(
  'animal',
  'horse',
  'Ngựa',
  0.5,
  (b, v) => {
    const c = pick(v, '#9a5f34', '#f4efe6', '#3a3038', '#d8a868'),
      m = pick(v, '#3a2418', '#d8d0c8', '#1d1820', '#fff0d8');
    quad(b, c, { l: 0.52, r: 0.19, y: 0.62, lr: 0.045 });
    b.add(caps(0.1, 0.34), c, { p: [0, 0.95, 0.44], r: [0.55, 0, 0] });
    b.add(caps(0.09, 0.2), c, { p: [0, 1.18, 0.66], r: [1.15, 0, 0] });
    V(5, i => b.ball(0.06, m, { p: [0, 1.28 - i * 0.1, 0.46 - i * 0.055], det: 1 }));
    ears(b, c, 0.06, 1.33, 0.56, 0.03, { cone: 5 });
    eyes(b, 0, 1.24, 0.62, 0.09, 0.02);
    curve(
      b,
      [
        [0, 0.72, -0.44],
        [0, 0.6, -0.58],
        [0, 0.32, -0.6],
      ],
      0.055,
      0.03,
      m,
    );
  },
  A,
);
def(
  'animal',
  'buffalo',
  'Trâu',
  0.6,
  (b, v) => {
    const c = pick(v, '#4a4650', '#8a7a78');
    quad(b, c, { l: 0.66, r: 0.28, y: 0.55, lr: 0.07 });
    bx(b, 0.28, 0.3, 0.36, c, [0, 0.72, 0.6], { q: 0.11 });
    b.add(sph(0.1, 10, 8), '#2f2b34', { p: [0, 0.64, 0.8], s: [1.1, 0.8, 0.7] });
    eyes(b, 0, 0.8, 0.74, 0.12, 0.024);
    for (const s of [-1, 1])
      curve(
        b,
        [
          [s * 0.12, 0.88, 0.52],
          [s * 0.36, 0.95, 0.45],
          [s * 0.42, 1.12, 0.32],
        ],
        0.05,
        0.02,
        '#d8d0c0',
      );
    ears(b, c, 0.2, 0.78, 0.5, 0.07, { s: [1.3, 0.5, 0.7] });
  },
  { ...A, v: 2 },
);
def(
  'animal',
  'goat',
  'Dê',
  0.35,
  (b, v) => {
    const c = pick(v, '#f4efe6', '#a87848', '#5a545c');
    quad(b, c, { l: 0.34, r: 0.15, y: 0.38, lr: 0.035 });
    b.add(caps(0.06, 0.12), c, { p: [0, 0.56, 0.26], r: [0.4, 0, 0] });
    b.add(sph(0.1), c, { p: [0, 0.7, 0.36], s: [0.9, 0.95, 1.25] });
    b.add(cone(0.03, 0.12, 6), '#e8e0d4', { p: [0, 0.56, 0.44], r: [PI, 0, 0] });
    for (const s of [-1, 1])
      curve(
        b,
        [
          [s * 0.04, 0.78, 0.32],
          [s * 0.07, 0.9, 0.24],
          [s * 0.09, 0.92, 0.12],
        ],
        0.022,
        0.01,
        '#8a7a68',
      );
    ears(b, c, 0.12, 0.72, 0.32, 0.05, { s: [1.3, 0.4, 0.7] });
    eyes(b, 0, 0.73, 0.43, 0.065, 0.016);
  },
  { ...A, v: 3 },
);
def(
  'animal',
  'deer',
  'Hươu',
  0.4,
  (b, v) => {
    quad(b, '#c98a4a', { l: 0.4, r: 0.15, y: 0.52, lr: 0.032, belly: '#fff0dc' });
    const r = rng(v);
    V(9, () =>
      b.ball(0.025, '#fff6e4', { p: [(r() < 0.5 ? -1 : 1) * 0.11, 0.6 + r() * 0.05, (r() - 0.5) * 0.5], det: 1 }),
    );
    b.add(caps(0.07, 0.22), '#c98a4a', { p: [0, 0.76, 0.3], r: [0.4, 0, 0] });
    b.add(sph(0.11), '#d89a5a', { p: [0, 0.96, 0.4], s: [0.85, 0.85, 1.3] });
    b.ball(0.028, '#2a2024', { p: [0, 0.94, 0.54], det: 1 });
    eyes(b, 0, 1.0, 0.47, 0.07, 0.018);
    if (v % 2 === 0)
      for (const s of [-1, 1]) {
        curve(
          b,
          [
            [s * 0.05, 1.04, 0.36],
            [s * 0.16, 1.26, 0.3],
            [s * 0.12, 1.46, 0.34],
          ],
          0.02,
          0.012,
          '#8a6238',
        );
        b.bar([s * 0.14, 1.22, 0.31], [s * 0.27, 1.34, 0.38], 0.013, '#8a6238');
      }
    ears(b, '#c98a4a', 0.13, 1.04, 0.34, 0.05, { s: [1.4, 0.5, 0.6] });
  },
  { ...A, v: 2 },
);
def(
  'animal',
  'bear',
  'Gấu',
  0.5,
  (b, v) => {
    const c = pick(v, '#7a4f30', '#f4f2ee', '#3a3438'),
      n = pick(v, '#c99a6a', '#e0dcd4', '#8a7460');
    quad(b, c, { l: 0.42, r: 0.28, y: 0.42, lr: 0.09 });
    b.add(sph(0.24), c, { p: [0, 0.74, 0.42] });
    b.add(sph(0.11), n, { p: [0, 0.68, 0.61], s: [1, 0.8, 0.9] });
    b.ball(0.035, '#1d1a20', { p: [0, 0.72, 0.7], det: 1 });
    eyes(b, 0, 0.8, 0.62, 0.1, 0.024);
    ears(b, c, 0.17, 0.93, 0.38, 0.075);
  },
  { ...A, v: 3 },
);
def(
  'animal',
  'lionking',
  'Sư tử',
  0.5,
  (b, v) => {
    quad(b, '#e0a850', { l: 0.46, r: 0.19, y: 0.42, lr: 0.055 });
    V(12, (i, a) =>
      b.ball(0.12, '#9a5524', { p: [Math.cos(a) * 0.2, 0.74 + Math.sin(a) * 0.2, 0.32], det: 1, var: 0.08 }),
    );
    b.add(sph(0.2), '#e8b660', { p: [0, 0.74, 0.4] });
    b.add(sph(0.09), '#fff0d5', { p: [0, 0.67, 0.56], s: [1.2, 0.8, 0.8] });
    b.ball(0.035, '#5a3024', { p: [0, 0.72, 0.63], det: 1 });
    eyes(b, 0, 0.8, 0.57, 0.085, 0.022);
    curve(
      b,
      [
        [0, 0.5, -0.4],
        [0, 0.62, -0.62],
        [0, 0.5, -0.76],
      ],
      0.03,
      0.022,
      '#e0a850',
    );
    b.ball(0.06, '#9a5524', { p: [0, 0.47, -0.78], det: 1 });
  },
  { ...A, v: 1 },
);
def(
  'animal',
  'tiger',
  'Hổ',
  0.5,
  (b, v) => {
    const c = pick(v, '#f09030', '#f4f2ee');
    quad(b, c, { l: 0.48, r: 0.19, y: 0.4, lr: 0.055, belly: '#fff6ea' });
    V(5, i => b.add(tor(0.185, 0.018, 5, 16, PI), '#2a2024', { p: [0, 0.42, i * 0.13 - 0.28], r: [0, 0, 0] }));
    b.add(sph(0.2), c, { p: [0, 0.68, 0.42] });
    b.add(sph(0.09), '#fff6ea', { p: [0, 0.61, 0.58], s: [1.25, 0.8, 0.8] });
    b.ball(0.032, '#e07a7a', { p: [0, 0.66, 0.655], det: 1 });
    eyes(b, 0, 0.74, 0.59, 0.085, 0.022);
    ears(b, c, 0.14, 0.85, 0.38, 0.06);
    for (const x of [-0.06, 0, 0.06]) b.box(0.02, 0.09, 0.02, '#2a2024', { p: [x, 0.85, 0.5], r: [-0.6, 0, 0] });
    curve(
      b,
      [
        [0, 0.46, -0.4],
        [0, 0.56, -0.6],
        [0, 0.76, -0.68],
      ],
      0.035,
      0.03,
      c,
    );
  },
  { ...A, v: 2 },
);
def(
  'animal',
  'elephant',
  'Voi',
  0.75,
  (b, v) => {
    const c = pick(v, '#9aa2b0', '#c8a8b0');
    quad(b, c, { l: 0.55, r: 0.4, y: 0.75, lr: 0.13 });
    b.add(sph(0.3), c, { p: [0, 1.05, 0.68] });
    curve(
      b,
      [
        [0, 0.98, 0.92],
        [0, 0.7, 1.08],
        [0, 0.4, 1.08],
        [0, 0.26, 1.2],
      ],
      0.11,
      0.055,
      c,
    );
    for (const s of [-1, 1]) {
      b.add(sph(0.28, 16, 10), c, { p: [s * 0.36, 1.05, 0.56], s: [0.85, 1.05, 0.22], r: [0, s * 0.5, 0] });
      b.add(cone(0.04, 0.3, 8), '#fff8e8', { p: [s * 0.14, 0.78, 1.0], r: [2.2, 0, 0] });
    }
    eyes(b, 0, 1.12, 0.93, 0.15, 0.028);
    b.bar([0, 0.85, -0.68], [0, 0.5, -0.76], 0.025, c);
    if (v % 2) {
      b.box(0.62, 0.04, 0.5, '#e2463a', { p: [0, 1.15, 0] });
    }
  },
  { ...A, v: 2 },
);
def(
  'animal',
  'giraffe',
  'Hươu cao cổ',
  0.55,
  (b, v) => {
    const c = '#f0c468';
    quad(b, c, { l: 0.42, r: 0.19, y: 0.88, lr: 0.045 });
    b.bar([0, 0.98, 0.3], [0, 2.0, 0.58], 0.09, c);
    b.add(sph(0.13), c, { p: [0, 2.08, 0.68], s: [0.85, 0.8, 1.5] });
    const r = rng(5);
    V(14, i =>
      b.ball(0.06, '#a8602c', {
        p:
          i < 7
            ? [(r() < 0.5 ? -1 : 1) * 0.15, 0.85 + r() * 0.2, (r() - 0.5) * 0.5]
            : [(i % 2 ? 1 : -1) * 0.065, 1.05 + (i - 7) * 0.13, 0.33 + (i - 7) * 0.037],
        det: 1,
        s: [0.6, 1, 1],
      }),
    );
    for (const s of [-1, 1]) {
      b.bar([s * 0.05, 2.16, 0.6], [s * 0.06, 2.32, 0.56], 0.014, c);
      b.ball(0.03, '#6b3f1f', { p: [s * 0.06, 2.33, 0.56], det: 1 });
    }
    eyes(b, 0, 2.13, 0.72, 0.095, 0.02);
    ears(b, c, 0.13, 2.14, 0.58, 0.05, { s: [1.4, 0.4, 0.6] });
  },
  { ...A, v: 1 },
);
def(
  'animal',
  'monkey',
  'Khỉ',
  0.3,
  (b, v) => {
    const c = pick(v, '#8a5a34', '#5a4a48'),
      f = '#f0cca0';
    b.add(sph(0.17), c, { p: [0, 0.22, 0], s: [1, 1.15, 0.9] });
    b.add(sph(0.12), f, { p: [0, 0.22, 0.08], s: [0.9, 1.1, 0.6] });
    b.add(sph(0.16), c, { p: [0, 0.52, 0.03] });
    b.add(sph(0.115), f, { p: [0, 0.49, 0.11], s: [1.05, 0.9, 0.6] });
    ears(b, f, 0.17, 0.53, 0.02, 0.055);
    eyes(b, 0, 0.54, 0.17, 0.05, 0.02);
    for (const s of [-1, 1]) {
      b.add(caps(0.04, 0.18), c, { p: [s * 0.19, 0.26, 0.08], r: [0.6, 0, s * 0.4] });
      b.add(caps(0.045, 0.12), c, { p: [s * 0.12, 0.06, 0.14], r: [1.3, 0, 0] });
    }
    curve(
      b,
      [
        [0, 0.12, -0.15],
        [0.1, 0.14, -0.34],
        [0.2, 0.34, -0.38],
        [0.12, 0.46, -0.34],
      ],
      0.025,
      0.02,
      c,
    );
    b.add(tor(0.09, 0.028, 5, 8, 1.9), '#ffd83f', { p: [0.18, 0.34, 0.2], r: [0, 0, 1] });
  },
  { ...A, v: 2 },
);
def(
  'animal',
  'frog',
  'Ếch',
  0.22,
  (b, v) => {
    const c = pick(v, '#6fc04a', '#e8963a', '#4aa8d8');
    b.add(sph(0.15), c, { p: [0, 0.12, 0], s: [1.1, 0.8, 1.1] });
    b.add(sph(0.12), '#f4f8d8', { p: [0, 0.09, 0.05], s: [1, 0.7, 1] });
    for (const s of [-1, 1]) {
      b.ball(0.05, c, { p: [s * 0.08, 0.23, 0.06], det: 2 });
      b.ball(0.03, '#ffffff', { p: [s * 0.08, 0.24, 0.09], det: 1 });
      b.ball(0.018, '#1d2230', { p: [s * 0.08, 0.245, 0.112], det: 1 });
      b.add(caps(0.04, 0.1), c, { p: [s * 0.15, 0.06, -0.05], r: [HP, 0, s * 0.5] });
      b.add(sph(0.045, 8, 5), c, { p: [s * 0.12, 0.02, 0.13], s: [1, 0.4, 1.4] });
    }
  },
  { ...A, v: 3, water: true, bob: true },
);
def(
  'animal',
  'turtle',
  'Rùa',
  0.35,
  (b, v) => {
    const c = pick(v, '#8aa84a', '#7ab0a0');
    b.add(dome(0.27, 18, 10), pick(v, '#5a7a34', '#8a6a3a'), { p: [0, 0.1, 0], s: [1, 0.75, 1.15], top: '#a8b85a' });
    b.add(tor(0.27, 0.035, 6, 22), '#c9b06a', { p: [0, 0.1, 0], r: [HP, 0, 0], s: [1, 1.15, 1] });
    V(6, (i, a) =>
      b.ball(0.055, '#c8cc7a', { p: [Math.cos(a) * 0.15, 0.25, Math.sin(a) * 0.17], s: [1, 0.5, 1], det: 1 }),
    );
    b.add(sph(0.09), c, { p: [0, 0.17, 0.39], s: [0.9, 0.9, 1.1] });
    eyes(b, 0, 0.2, 0.45, 0.05, 0.016);
    for (const s of [-1, 1])
      for (const q of [-1, 1]) b.add(sph(0.08, 8, 6), c, { p: [s * 0.22, 0.05, q * 0.2], s: [1, 0.6, 1.2] });
  },
  { ...A, v: 2, water: true },
);
def(
  'animal',
  'swan',
  'Thiên nga',
  0.4,
  (b, v) => {
    const c = pick(v, '#ffffff', '#2f2f3a');
    b.add(sph(0.25), c, { p: [0, 0.16, 0], s: [0.85, 0.7, 1.35] });
    curve(
      b,
      [
        [0, 0.22, 0.26],
        [0, 0.45, 0.38],
        [0, 0.66, 0.3],
        [0, 0.78, 0.36],
      ],
      0.06,
      0.045,
      c,
    );
    b.add(sph(0.075), c, { p: [0, 0.8, 0.4], s: [0.9, 0.85, 1.2] });
    b.add(cone(0.035, 0.13, 7), '#ff7a2a', { p: [0, 0.78, 0.52], r: [HP, 0, 0] });
    eyes(b, 0, 0.82, 0.44, 0.05, 0.013);
    for (const s of [-1, 1])
      b.add(sph(0.2, 12, 8), c, { p: [s * 0.16, 0.26, -0.08], s: [0.35, 0.8, 1.35], r: [-0.25, 0, 0] });
  },
  { ...A, v: 2, water: true, bob: true },
);
def(
  'animal',
  'flamingo',
  'Hồng hạc',
  0.3,
  (b, v) => {
    const c = pick(v, '#ff8fae', '#ffb0a0');
    b.cyl(0.014, 0.014, 0.6, '#e8708a', { p: [0.05, 0.28, 0], seg: 5 });
    b.bar([-0.05, 0.55, 0], [-0.05, 0.36, 0.12], 0.014, '#e8708a');
    b.bar([-0.05, 0.36, 0.12], [-0.03, 0.42, -0.04], 0.014, '#e8708a');
    b.add(sph(0.17), c, { p: [0, 0.68, 0], s: [0.8, 0.8, 1.3], top: '#ffd0dc' });
    curve(
      b,
      [
        [0, 0.74, 0.18],
        [0, 0.95, 0.3],
        [0, 1.15, 0.2],
        [0, 1.26, 0.28],
      ],
      0.04,
      0.03,
      c,
    );
    b.add(sph(0.06), c, { p: [0, 1.27, 0.31] });
    b.add(cone(0.028, 0.13, 6), '#2a2024', { p: [0, 1.22, 0.39], r: [2.2, 0, 0] });
    eyes(b, 0, 1.29, 0.345, 0.04, 0.011);
  },
  { ...A, v: 2, water: true },
);
def(
  'animal',
  'owl',
  'Cú mèo',
  0.25,
  (b, v) => {
    const c = pick(v, '#8a6238', '#e8e4dc', '#6a5a70');
    b.cyl(0.04, 0.05, 0.7, DK, { p: [0, 0.25, 0], seg: 7 });
    b.bar([-0.2, 0.6, 0], [0.2, 0.6, 0], 0.03, DK);
    b.add(sph(0.17), c, { p: [0, 0.8, 0], s: [1, 1.2, 0.9] });
    b.add(sph(0.12), '#f4e4c4', { p: [0, 0.75, 0.07], s: [0.9, 1.1, 0.65] });
    for (const s of [-1, 1]) {
      b.ball(0.065, '#ffe08a', { p: [s * 0.07, 0.9, 0.12], det: 2, glow: 2 });
      b.ball(0.032, '#1d1a20', { p: [s * 0.07, 0.9, 0.175], det: 1 });
      b.add(cone(0.04, 0.1, 4), c, { p: [s * 0.1, 1.03, 0.02], r: [0, 0, -s * 0.3] });
      b.add(sph(0.1, 10, 8), c, { p: [s * 0.16, 0.78, -0.01], s: [0.35, 1.3, 0.8] });
    }
    b.add(cone(0.022, 0.07, 5), '#ffa02e', { p: [0, 0.85, 0.18], r: [2.4, 0, 0] });
  },
  { v: 3 },
);
def(
  'animal',
  'parrot',
  'Vẹt',
  0.3,
  (b, v) => {
    const c = pick(
      v,
      ['#e2382c', '#ffd23f', '#3f8fe0'],
      ['#3fae4a', '#ffd23f', '#e2382c'],
      ['#2f7fe0', '#ffc02e', '#ffc02e'],
    );
    b.cyl(0.035, 0.05, 0.9, W1, { p: [0, 0.4, 0], seg: 7 });
    b.bar([-0.22, 0.86, 0], [0.22, 0.86, 0], 0.025, W1);
    b.add(sph(0.12), c[0], { p: [0, 1.02, 0], s: [0.9, 1.35, 0.9] });
    b.ball(0.095, c[0], { p: [0, 1.23, 0.03], det: 2 });
    b.add(cone(0.035, 0.1, 6), '#2a2a34', { p: [0, 1.2, 0.14], r: [2.3, 0, 0] });
    eyes(b, 0, 1.25, 0.1, 0.055, 0.015);
    for (const s of [-1, 1]) b.add(sph(0.09, 10, 8), c[2], { p: [s * 0.1, 1.0, -0.03], s: [0.35, 1.5, 0.8] });
    b.add(caps(0.03, 0.28), c[1], { p: [0, 0.75, -0.1], r: [0.25, 0, 0] });
  },
  { v: 3 },
);
def(
  'animal',
  'butterfly',
  'Đàn bướm',
  0.4,
  (b, v) => {
    V(5, (i, a) => {
      b.push([Math.cos(a) * 0.32, i * 0.14, Math.sin(a) * 0.32], [-0.5, a * 2, 0]);
      const c = pick(i + v, '#ff9a3c', '#5fb8ff', '#ffd34f', '#ff8fc8', '#c98aff');
      for (const s of [-1, 1]) {
        b.add(sph(0.08, 8, 5), c, {
          p: [s * 0.07, 0.03, 0],
          s: [1, 1.1, 0.12],
          r: [0, s * 0.5, s * 0.4],
          glow: 0.5,
          sway0: 0.05,
        });
        b.add(sph(0.055, 8, 5), c, {
          p: [s * 0.055, -0.06, 0],
          s: [1, 1, 0.12],
          r: [0, s * 0.5, 0],
          glow: 0.5,
          sway0: 0.05,
        });
      }
      b.add(caps(0.012, 0.1), '#2a2024');
      b.pop();
    });
  },
  { float: 0.18, lift: 0.6, water: true, v: 3 },
);
def(
  'animal',
  'gull',
  'Hải âu bay',
  0.5,
  (b, v) => {
    V(3, (i, a) => {
      b.push([Math.cos(a) * 0.6, i * 0.3, Math.sin(a) * 0.5], [0, a + 1, 0.1]);
      b.add(caps(0.07, 0.24), '#ffffff', { r: [HP, 0, 0] });
      b.ball(0.07, '#ffffff', { p: [0, 0.03, 0.22], det: 2 });
      b.add(cone(0.02, 0.08, 5), '#ffb02e', { p: [0, 0.02, 0.31], r: [HP, 0, 0] });
      for (const s of [-1, 1]) {
        b.box(0.34, 0.02, 0.15, '#f0f4fa', { p: [s * 0.2, 0.07, 0], r: [0, 0, s * 0.3] });
        b.box(0.28, 0.02, 0.11, '#8a96a8', { p: [s * 0.49, 0.09, -0.03], r: [0, s * 0.2, -s * 0.15] });
      }
      b.pop();
    });
  },
  { v: 1, float: 0.3, lift: 3, water: true },
);
def(
  'animal',
  'eagle',
  'Đại bàng',
  0.5,
  (b, v) => {
    b.add(caps(0.11, 0.32), '#5a3a24', { r: [HP, 0, 0] });
    b.ball(0.11, '#ffffff', { p: [0, 0.06, 0.3], det: 2 });
    b.add(cone(0.035, 0.13, 6), '#ffb02e', { p: [0, 0.04, 0.42], r: [HP + 0.3, 0, 0] });
    eyes(b, 0, 0.1, 0.37, 0.06, 0.015);
    for (const s of [-1, 1]) {
      b.box(0.5, 0.03, 0.28, '#6b4630', { p: [s * 0.32, 0.08, 0.02], r: [0, 0, s * 0.22] });
      b.box(0.42, 0.025, 0.22, '#4a2f1e', { p: [s * 0.74, 0.15, -0.02], r: [0, s * 0.15, s * 0.08] });
    }
    b.box(0.2, 0.02, 0.24, '#ffffff', { p: [0, 0, -0.34] });
  },
  { v: 1, float: 0.3, lift: 3.6, water: true },
);
def(
  'animal',
  'squirrel',
  'Sóc',
  0.22,
  (b, v) => {
    const c = pick(v, '#b8602c', '#7a7480');
    b.add(sph(0.1), c, { p: [0, 0.13, 0], s: [0.9, 1.3, 1] });
    b.add(sph(0.07), '#fff0dc', { p: [0, 0.13, 0.05], s: [0.8, 1.2, 0.7] });
    b.add(sph(0.085), c, { p: [0, 0.32, 0.04] });
    ears(b, c, 0.05, 0.42, 0.02, 0.022, { cone: 6 });
    eyes(b, 0, 0.34, 0.11, 0.04, 0.014);
    curve(
      b,
      [
        [0, 0.06, -0.1],
        [0, 0.22, -0.24],
        [0, 0.42, -0.2],
        [0, 0.5, -0.3],
      ],
      0.07,
      0.08,
      c,
    );
    b.ball(0.08, c, { p: [0, 0.5, -0.28], det: 2 });
    b.ball(0.04, '#8a5a30', { p: [0, 0.2, 0.14], det: 1 });
  },
  { ...A, v: 2 },
);
def(
  'animal',
  'hedgehog',
  'Nhím',
  0.22,
  (b, v) => {
    b.add(sph(0.14), '#e8c8a0', { p: [0, 0.11, 0.04], s: [0.95, 0.8, 1.2] });
    const r = rng(4);
    V(46, () => {
      const a = r() * PI * 2,
        e = r() * HP;
      const x = Math.cos(a) * Math.cos(e),
        y = Math.sin(e),
        z = Math.sin(a) * Math.cos(e);
      if (z > 0.55) return;
      b.add(cone(0.022, 0.12, 4), r() < 0.5 ? '#6b4a34' : '#8a6a4c', {
        p: [x * 0.15, 0.13 + y * 0.12, z * 0.17 - 0.02],
        r: [z * 1.3, 0, -x * 1.3],
      });
    });
    b.ball(0.025, '#1d1a20', { p: [0, 0.12, 0.24], det: 1 });
    eyes(b, 0, 0.16, 0.185, 0.045, 0.013);
  },
  { ...A, v: 1 },
);
def(
  'animal',
  'koala',
  'Gấu koala',
  0.35,
  (b, v) => {
    b.cyl(0.09, 0.12, 1.4, '#8a6a4c', { p: [0, 0.6, -0.1], seg: 9 });
    crown(b, 0, 1.5, -0.1, [0.42, 0.3, 0.42], '#4a8a50', '#9cc870');
    b.add(sph(0.17), '#9aa0ae', { p: [0, 0.62, 0.1], s: [1, 1.15, 0.9] });
    b.add(sph(0.15), '#a8aebc', { p: [0, 0.9, 0.1] });
    ears(b, '#a8aebc', 0.16, 0.99, 0.08, 0.08);
    ears(b, '#ffd0d5', 0.16, 0.99, 0.12, 0.05);
    b.add(sph(0.045, 8, 6), '#2a2a34', { p: [0, 0.89, 0.245], s: [0.8, 1.2, 0.6] });
    eyes(b, 0, 0.94, 0.22, 0.065, 0.018);
    for (const s of [-1, 1]) {
      b.add(caps(0.045, 0.16), '#9aa0ae', { p: [s * 0.13, 0.72, 0], r: [HP, 0, 0] });
      b.add(caps(0.05, 0.14), '#9aa0ae', { p: [s * 0.12, 0.48, 0], r: [HP, 0, 0] });
    }
  },
  { v: 1 },
);
def(
  'animal',
  'camel',
  'Lạc đà',
  0.55,
  (b, v) => {
    const c = '#d8a868';
    quad(b, c, { l: 0.5, r: 0.2, y: 0.72, lr: 0.045 });
    for (const z of [-0.17, 0.17]) b.add(sph(0.15), '#c99858', { p: [0, 0.95, z], s: [0.9, 1.1, 0.9] });
    curve(
      b,
      [
        [0, 0.75, 0.4],
        [0, 0.72, 0.62],
        [0, 1.0, 0.74],
        [0, 1.2, 0.74],
      ],
      0.085,
      0.065,
      c,
    );
    b.add(sph(0.1), c, { p: [0, 1.24, 0.83], s: [0.85, 0.8, 1.5] });
    eyes(b, 0, 1.29, 0.84, 0.075, 0.018);
    ears(b, c, 0.08, 1.34, 0.74, 0.03);
    b.box(0.44, 0.03, 0.16, pick(v, RED, BLUE), { p: [0, 0.93, 0] });
  },
  { ...A, v: 2 },
);
def(
  'animal',
  'dino',
  'Khủng long bạo chúa',
  0.7,
  (b, v) => {
    const c = pick(v, '#6fae4a', '#c9683c', '#5a8ac0'),
      t = '#e8e0a8';
    b.add(caps(0.27, 0.35), c, { p: [0, 0.85, 0], r: [0.9, 0, 0] });
    b.add(caps(0.19, 0.3), t, { p: [0, 0.8, 0.1], r: [0.9, 0, 0] });
    bx(b, 0.36, 0.32, 0.55, c, [0, 1.42, 0.45], { q: 0.12 });
    bx(b, 0.3, 0.08, 0.42, t, [0, 1.24, 0.48]);
    V(5, i => b.add(cone(0.02, 0.07, 4), '#ffffff', { p: [0.15, 1.28, 0.3 + i * 0.1], r: [PI, 0, 0] }));
    V(5, i => b.add(cone(0.02, 0.07, 4), '#ffffff', { p: [-0.15, 1.28, 0.3 + i * 0.1], r: [PI, 0, 0] }));
    eyes(b, 0, 1.53, 0.45, 0.18, 0.035);
    curve(
      b,
      [
        [0, 0.75, -0.25],
        [0, 0.5, -0.6],
        [0, 0.35, -0.95],
        [0, 0.4, -1.2],
      ],
      0.19,
      0.04,
      c,
    );
    for (const s of [-1, 1]) {
      b.add(caps(0.13, 0.25), c, { p: [s * 0.2, 0.5, -0.05] });
      b.add(caps(0.08, 0.24), c, { p: [s * 0.2, 0.22, -0.02] });
      b.add(sph(0.12, 8, 6), c, { p: [s * 0.2, 0.07, 0.06], s: [1, 0.6, 1.5] });
      b.bar([s * 0.22, 1.02, 0.28], [s * 0.24, 0.9, 0.46], 0.035, c);
    }
    V(6, i => b.add(cone(0.06, 0.15, 4), '#ffb42e', { p: [0, 1.32 - i * 0.2, 0.1 - i * 0.13], r: [-0.8, 0, 0] }));
  },
  { ...A, v: 3 },
);
def(
  'animal',
  'longneck',
  'Khủng long cổ dài',
  1,
  (b, v) => {
    const c = pick(v, '#5fa8a0', '#8a9a5a', '#9a7ab8');
    quad(b, c, { l: 0.7, r: 0.4, y: 0.75, lr: 0.13, belly: '#e8ecc8' });
    curve(
      b,
      [
        [0, 0.95, 0.6],
        [0, 1.4, 0.95],
        [0, 2.0, 1.05],
        [0, 2.4, 1.2],
      ],
      0.2,
      0.1,
      c,
    );
    b.add(sph(0.17), c, { p: [0, 2.45, 1.32], s: [0.85, 0.8, 1.35] });
    eyes(b, 0, 2.52, 1.38, 0.13, 0.028);
    curve(
      b,
      [
        [0, 0.8, -0.65],
        [0, 0.6, -1.1],
        [0, 0.4, -1.5],
        [0, 0.45, -1.8],
      ],
      0.2,
      0.04,
      c,
    );
  },
  { ...A, v: 3, oval: [0.6, 1.2] },
);
def(
  'animal',
  'dragon',
  'Rồng nhỏ',
  0.8,
  (b, v) => {
    const c = pick(v, '#d8382f', '#3f9a6a', '#7a5fd8', '#e8a02e'),
      t = pick(v, '#ffd98a', '#e8f0a0', '#ffd0f0', '#fff0c0');
    b.add(caps(0.24, 0.4), c, { p: [0, 0.62, 0], r: [1.0, 0, 0] });
    b.add(caps(0.17, 0.36), t, { p: [0, 0.57, 0.08], r: [1.0, 0, 0] });
    curve(
      b,
      [
        [0, 0.8, 0.28],
        [0, 1.05, 0.4],
        [0, 1.25, 0.42],
      ],
      0.13,
      0.11,
      c,
    );
    b.add(sph(0.2), c, { p: [0, 1.36, 0.48], s: [0.95, 0.85, 1.25] });
    eyes(b, 0, 1.44, 0.62, 0.12, 0.03);
    for (const s of [-1, 1]) {
      b.add(cone(0.045, 0.24, 6), GOLD, { p: [s * 0.1, 1.58, 0.34], r: [-0.5, 0, 0] });
      b.add(
        poly(
          [
            [0, 0],
            [0.95, 0.55],
            [0.85, 0.1],
            [0.6, 0.12],
            [0.5, -0.12],
            [0.28, -0.02],
          ],
          0.03,
        ),
        t,
        { p: [s * 0.16, 0.85, -0.08], r: [0, s > 0 ? 0.3 : PI - 0.3, 0], sway0: 0.02 },
      );
      b.add(caps(0.09, 0.15), c, { p: [s * 0.2, 0.25, 0.02] });
      b.add(sph(0.09, 8, 6), c, { p: [s * 0.2, 0.06, 0.1], s: [1, 0.6, 1.5] });
    }
    curve(
      b,
      [
        [0, 0.5, -0.35],
        [0, 0.3, -0.7],
        [0.1, 0.25, -1.0],
        [0.2, 0.4, -1.2],
      ],
      0.15,
      0.04,
      c,
    );
    b.add(cone(0.1, 0.2, 4), GOLD, { p: [0.22, 0.5, -1.26], r: [-0.4, 0, 0] });
    V(5, i => b.add(cone(0.05, 0.13, 4), GOLD, { p: [0, 1.12 - i * 0.13, 0.2 - i * 0.14], r: [-0.7, 0, 0] }));
  },
  A,
);
const swim = (b, c, belly, l = 0.55, r = 0.2) => {
  b.add(sph(1, 22, 14), c, { p: [0, 0.12, 0], s: [r, r * 0.95, l] });
  b.add(sph(1, 18, 12), belly, { p: [0, 0.06, 0.02], s: [r * 0.88, r * 0.8, l * 0.9] });
};
def(
  'animal',
  'dolphin',
  'Cá heo',
  0.6,
  (b, v) => {
    b.push([0, 0.1, 0], [-0.45, 0, 0]);
    swim(b, '#5a8ab8', '#e8f2fa', 0.6, 0.19);
    b.add(caps(0.05, 0.14), '#5a8ab8', { p: [0, 0.1, 0.64], r: [HP, 0, 0] });
    eyes(b, 0, 0.17, 0.46, 0.13, 0.02);
    b.add(
      poly(
        [
          [-0.14, 0],
          [0.14, 0],
          [-0.12, 0.26],
        ],
        0.03,
      ),
      '#4a7aa8',
      { p: [0.015, 0.27, 0], r: [0, HP, 0] },
    );
    for (const s of [-1, 1]) {
      b.add(sph(0.12, 8, 5), '#4a7aa8', { p: [s * 0.2, 0.02, 0.15], s: [1.2, 0.2, 0.6], r: [0, 0, -s * 0.5] });
      b.add(sph(0.13, 8, 5), '#4a7aa8', { p: [s * 0.11, 0.14, -0.66], s: [1.2, 0.2, 0.7], r: [0, s * 0.5, 0] });
    }
    b.pop();
  },
  { ...fishy, v: 1 },
);
def(
  'animal',
  'whale',
  'Cá voi',
  1.2,
  (b, v) => {
    const c = pick(v, '#3f6fa8', '#5a6a80');
    b.add(sph(1, 26, 16), c, { p: [0, 0.25, 0], s: [0.62, 0.55, 1.15] });
    b.add(sph(1, 22, 12), '#dfeaf4', { p: [0, 0.12, 0.06], s: [0.57, 0.46, 1.05] });
    eyes(b, 0, 0.3, 0.78, 0.44, 0.04);
    curve(
      b,
      [
        [0, 0.25, -0.95],
        [0, 0.45, -1.3],
        [0, 0.85, -1.45],
      ],
      0.24,
      0.1,
      c,
    );
    for (const s of [-1, 1]) {
      b.add(sph(0.28, 10, 6), c, { p: [s * 0.24, 0.95, -1.5], s: [1.3, 0.22, 0.7], r: [0, s * 0.4, s * 0.3] });
      b.add(sph(0.26, 10, 6), c, { p: [s * 0.66, 0.05, 0.2], s: [1.2, 0.2, 0.6], r: [0, 0, -s * 0.4] });
    }
  },
  { ...fishy, v: 2, spray: [0, 0.85, 0.3], oval: [0.8, 1.4] },
);
def(
  'animal',
  'shark',
  'Cá mập',
  0.7,
  (b, v) => {
    b.push([0, -0.06, 0]);
    swim(b, '#6a7a90', '#f0f4f8', 0.75, 0.22);
    b.add(
      poly(
        [
          [-0.2, 0],
          [0.2, 0],
          [-0.2, 0.4],
        ],
        0.04,
      ),
      '#5a6a80',
      { p: [0.02, 0.28, 0], r: [0, HP, 0] },
    );
    b.add(
      poly(
        [
          [-0.14, -0.2],
          [0.1, 0],
          [-0.18, 0.36],
        ],
        0.04,
      ),
      '#5a6a80',
      { p: [0.02, 0.14, -0.78], r: [0, HP, 0] },
    );
    eyes(b, 0, 0.2, 0.55, 0.13, 0.022);
    for (const s of [-1, 1])
      b.add(sph(0.17, 8, 5), '#5a6a80', { p: [s * 0.24, 0.04, 0.15], s: [1.2, 0.18, 0.6], r: [0, 0, -s * 0.3] });
    b.pop();
  },
  { ...fishy, v: 1 },
);
def(
  'animal',
  'koi',
  'Đàn cá koi',
  0.5,
  (b, v) => {
    V(5, (i, a) => {
      b.push([Math.cos(a) * 0.3, 0, Math.sin(a) * 0.3], [0, -a + 0.4, 0], 0.8);
      const c = pick(i + v, '#ff7a2e', '#ffffff', '#e8364a', '#ffc02e', '#ffffff');
      b.add(sph(1, 14, 8), c, { p: [0, 0.02, 0], s: [0.065, 0.06, 0.2] });
      b.ball(0.04, '#ff5a2e', { p: [0, 0.06, 0.05], det: 1, s: [1, 0.5, 1.3] });
      b.add(cone(0.07, 0.14, 4), c, { p: [0, 0.02, -0.24], r: [HP, 0, 0], s: [1, 1, 0.25] });
      b.pop();
    });
  },
  { water: true, land: false, bob: true, v: 3 },
);
def(
  'animal',
  'octopus',
  'Bạch tuộc',
  0.5,
  (b, v) => {
    const c = pick(v, '#e0608a', '#8a63d2', '#ff8a4a');
    b.add(sph(0.28), c, { p: [0, 0.48, 0], s: [1, 1.15, 1], top: '#ffc4d8' });
    eyes(b, 0, 0.44, 0.26, 0.1, 0.045);
    for (const s of [-1, 1]) b.ball(0.018, '#ffffff', { p: [s * 0.1 + 0.015, 0.46, 0.3], det: 1 });
    V(8, (i, a) =>
      curve(
        b,
        [
          [Math.cos(a) * 0.16, 0.22, Math.sin(a) * 0.16],
          [Math.cos(a) * 0.38, 0.06, Math.sin(a) * 0.38],
          [Math.cos(a + 0.3) * 0.55, 0.08, Math.sin(a + 0.3) * 0.55],
          [Math.cos(a + 0.5) * 0.58, 0.24, Math.sin(a + 0.5) * 0.58],
        ],
        0.07,
        0.03,
        c,
      ),
    );
  },
  { ...A, v: 3, water: true, bob: true },
);
def(
  'animal',
  'seal',
  'Hải cẩu',
  0.4,
  (b, v) => {
    const c = pick(v, '#7a8498', '#e8ecf2');
    b.add(sph(1, 20, 12), c, { p: [0, 0.16, -0.08], s: [0.2, 0.17, 0.46] });
    b.add(caps(0.12, 0.16), c, { p: [0, 0.32, 0.24], r: [0.3, 0, 0] });
    b.add(sph(0.13), c, { p: [0, 0.48, 0.3] });
    b.add(sph(0.06), '#f4f6fa', { p: [0, 0.44, 0.41], s: [1.2, 0.8, 0.8] });
    b.ball(0.022, '#1d2230', { p: [0, 0.47, 0.46], det: 1 });
    eyes(b, 0, 0.51, 0.4, 0.06, 0.022);
    for (const s of [-1, 1]) {
      b.add(sph(0.11, 8, 5), c, { p: [s * 0.22, 0.05, 0.15], s: [1.2, 0.3, 0.6] });
      b.add(sph(0.09, 8, 5), c, { p: [s * 0.08, 0.14, -0.56], s: [0.8, 0.3, 1.3], r: [0, s * 0.4, 0] });
    }
    b.ball(0.11, RED, { p: [0, 0.7, 0.36], det: 2 });
  },
  { ...A, v: 2, water: true },
);

// ================================================================= NHÂN VẬT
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

// ================================================================= SỐ LIỆU: phần đầy vơi theo mức được gắn (xem Editor.level)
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
