import * as T from 'three';
import { Builder, clamp, fbm, mix, noise, rng, smooth, toy } from './util.js';

export const LAKE = { x: 7.8, z: -3.3, rx: 3.7, rz: 2.15, y: 3.15 },
  LIGHT = { x: 0, z: -3.4 };
const channelX = z => 8.6 + Math.sin(z * 0.55) * 0.35;

// ------------------------------------------------ dáng đảo ban đầu
const inside = (x, z) => Math.hypot(x / 14.6, z / (z < 0 ? 8.6 : 8.2)) + (fbm(x * 0.32 + 7, z * 0.32) - 0.5) * 0.17;
const beachMask = (x, z) => smooth(-9.5, -6.5, x) * (1 - smooth(0.6, 2.6, x)) * smooth(2.6, 4.6, z);
function base(x, z) {
  const d = inside(x, z),
    b = beachMask(x, z);
  let h = mix(1.25, -1.5, smooth(mix(0.93, 0.66, b), 1.06 + b * 0.03, d));
  h += (fbm(x * 0.5, z * 0.5 + 3) - 0.5) * 0.35 * (1 - smooth(0.8, 1, d));
  h += smooth(4, -7, z) * 0.55 * (1 - smooth(0.78, 0.98, d));
  h -= smooth(1.06, 1.35, d) * 0.7;
  const n = fbm(x * 0.7 + 31, z * 0.7 + 11) - 0.5;
  const a = 1 - smooth(0.84, 1.0, Math.hypot((x + 0.2) / 4.7, (z + 3.5) / 3.3) + n * 0.22);
  const c = 1 - smooth(0.86, 1.0, Math.hypot((x - 7.6) / 5.5, (z + 3) / 3.55) + n * 0.16);
  h += Math.max(a * 2.5, c * 1.75);
  const dl = Math.hypot((x - LAKE.x) / LAKE.rx, (z - LAKE.z) / LAKE.rz);
  h = mix(h, LAKE.y - 1.0 + dl * dl * 0.55, 1 - smooth(0.92, 1.12, dl));
  if (z > -1.6 && z < 0.7) h = Math.min(h, mix(h, LAKE.y - 0.32, 1 - smooth(0.45, 0.75, Math.abs(x - 8.6))));
  if (z > 0.45) {
    const w = mix(1.15, 1.7, smooth(0.5, 7, z));
    h = mix(h, Math.min(h, -0.5), (1 - smooth(w * 0.62, w, Math.abs(x - channelX(z)))) * smooth(0.45, 0.8, z));
  }
  return h;
}
const PATHS = [
  [
    [-4.6, 2.0],
    [-3, 2.7],
    [-1, 2.6],
    [1, 2.3],
    [3, 2.1],
    [5, 3.2],
    [6.4, 5.2],
    [6.2, 7],
  ],
  [
    [1, 2.3],
    [0.4, 1.1],
    [0.1, 0],
  ],
  [
    [-3, 2.7],
    [-3.4, 4.5],
    [-3.4, 6.5],
  ],
  [
    [-4.6, 2],
    [-7, 0.6],
    [-9, -1.6],
  ],
  [
    [0.4, -1.4],
    [2.4, -2.2],
    [4.2, -3.5],
  ],
];
function pathDist(x, z) {
  let m = 9;
  for (const P of PATHS)
    for (let i = 0; i < P.length - 1; i++) {
      const [ax, az] = P[i],
        [bx, bz] = P[i + 1],
        dx = bx - ax,
        dz = bz - az,
        t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz));
      m = Math.min(m, Math.hypot(x - ax - dx * t, z - az - dz * t));
    }
  return m;
}

// ------------------------------------------------ lưới độ cao: mọi thứ trên đảo đều hỏi độ cao ở đây
const S = 0.2,
  X0 = -27,
  Z0 = -21,
  NX = 271,
  NZ = 211,
  N = NX * NZ,
  FLOOR = -2.2,
  TOP = 9;
const HB = new Float32Array(N),
  HG = new Float32Array(N),
  PG = new Uint8Array(N),
  PD = new Float32Array(N),
  BM = new Float32Array(N),
  N1 = new Float32Array(N),
  N2 = new Float32Array(N),
  FREE = new Float32Array(N);
// nước do người dùng tạo: WG = mực nước của hồ tại từng ô (DRY = không có), NG = lòng suối
const DRY = -99,
  WG = new Float32Array(N).fill(DRY),
  NG = new Uint8Array(N);
// vùng gắn với số liệu (hải đăng, hồ, thác, bến tàu) không cho vẽ lên
export function fixedAt(x, z) {
  let f = smooth(1.75, 2.35, Math.hypot(x - LIGHT.x, z - LIGHT.z));
  f = Math.min(f, smooth(1.12, 1.3, Math.hypot((x - LAKE.x) / LAKE.rx, (z - LAKE.z) / LAKE.rz)));
  if (z > -1.8 && z < 7.6) f = Math.min(f, smooth(1.7, 2.3, Math.abs(x - channelX(Math.max(z, 0.4)))));
  const bx = Math.max(2.7 - x, x - 14.4, 0),
    bz = Math.max(6.7 - z, z - 9.9, 0);
  f = Math.min(f, smooth(0.05, 0.8, Math.hypot(bx, bz)));
  return f;
}
for (let j = 0; j < NZ; j++)
  for (let i = 0; i < NX; i++) {
    const k = j * NX + i,
      x = X0 + i * S,
      z = Z0 + j * S;
    HB[k] = HG[k] = Math.max(FLOOR, base(x, z));
    PD[k] = pathDist(x, z);
    BM[k] = beachMask(x, z);
    N1[k] = fbm(x * 0.8 + 50, z * 0.8 + 50);
    N2[k] = noise(x * 3.3 + 90, z * 3.3 + 90);
    FREE[k] = fixedAt(x, z);
  }
export function H(x, z) {
  const u = (x - X0) / S,
    v = (z - Z0) / S;
  if (u < 0 || v < 0 || u >= NX - 1 || v >= NZ - 1) return FLOOR;
  const i = u | 0,
    j = v | 0,
    a = u - i,
    b = v - j,
    k = j * NX + i;
  return (HG[k] * (1 - a) + HG[k + 1] * a) * (1 - b) + (HG[k + NX] * (1 - a) + HG[k + NX + 1] * a) * b;
}
const at = (A, x, z) => {
  const i = Math.round((x - X0) / S),
    j = Math.round((z - Z0) / S);
  return i < 0 || j < 0 || i >= NX || j >= NZ ? 0 : A[j * NX + i];
};
export const lakeAt = (x, z) => {
  const i = Math.round((x - X0) / S),
    j = Math.round((z - Z0) / S);
  if (i < 0 || j < 0 || i >= NX || j >= NZ) return null;
  const w = WG[j * NX + i];
  return w > DRY && w > H(x, z) - 0.03 ? w : null;
};
// mực nước tại một điểm: hồ, biển, hoặc null nếu là đất khô
export const wet = (x, z) => {
  const w = lakeAt(x, z);
  return w !== null ? w : H(x, z) < 0 ? 0 : null;
};
export const slope = (x, z, e = 0.15) => Math.hypot(H(x + e, z) - H(x - e, z), H(x, z + e) - H(x, z - e)) / (2 * e);

// ------------------------------------------------ các loại nền sơn được
export const PAINTS = [
  null,
  { n: 'Cỏ', c: '#7db043' },
  { n: 'Cát', c: '#f0cf98' },
  { n: 'Đá', c: '#a8978c' },
  { n: 'Đường đất', c: '#d6b083' },
  { n: 'Tuyết', c: '#cfdbee' },
  { n: 'Đất ruộng', c: '#6b4731' },
  { n: 'Lát đá', c: '#b9b2ae' },
  { n: 'Cỏ vàng', c: '#d9b545' },
  { n: 'Đồng hoa', c: '#c98bd0' },
];
const COL = Object.fromEntries(
  Object.entries({
    G1: '#5f9e34',
    G2: '#8dbb45',
    G3: '#4a8434',
    SA: '#f3d3a0',
    SW: '#c99f6c',
    RK: '#a08f88',
    R2: '#c4aa94',
    PA: '#dcb98a',
    SB: '#3fa7a3',
    SN: '#f3f7ff',
    SO: '#5e3d2a',
    S2: '#7a5238',
    CB: '#c2bab5',
    C2: '#8f8782',
    Y1: '#cda63a',
    Y2: '#ecd062',
  }).map(([k, v]) => [k, new T.Color(v)]),
);

export class Land {
  constructor(saved) {
    Object.assign(this, { S, X0, Z0, NX, NZ, HG, WG, DRY, streams: [] });
    this.edited = false;
    this.load(saved);
    const pos = new Float32Array(N * 3),
      idx = [];
    this.col = new Float32Array(N * 3);
    this.nor = new Float32Array(N * 3);
    this.pos = pos;
    for (let j = 0; j < NZ; j++)
      for (let i = 0; i < NX; i++) {
        const k = j * NX + i;
        pos[k * 3] = X0 + i * S;
        pos[k * 3 + 1] = HG[k];
        pos[k * 3 + 2] = Z0 + j * S;
        if (i < NX - 1 && j < NZ - 1) idx.push(k, k + NX, k + 1, k + 1, k + NX, k + NX + 1);
      }
    const g = (this.g = new T.BufferGeometry()),
      z = new Float32Array(N);
    g.setAttribute('position', new T.BufferAttribute(pos, 3));
    g.setAttribute('normal', new T.BufferAttribute(this.nor, 3));
    g.setAttribute('color', new T.BufferAttribute(this.col, 3));
    g.setAttribute('aGlow', new T.BufferAttribute(z, 1));
    g.setAttribute('aSway', new T.BufferAttribute(z, 1));
    g.setIndex(idx);
    this.mesh = new T.Mesh(g, toy());
    this.mesh.receiveShadow = this.mesh.castShadow = true;
    this.mesh.frustumCulled = false;
    this.paintRect(0, 0, NX - 1, NZ - 1);
    this.group = new T.Group();
    this.group.add(this.mesh);
  }
  // tính lại màu và pháp tuyến cho một ô chữ nhật
  paintRect(i0, j0, i1, j1) {
    const c = new T.Color(),
      t = new T.Color(),
      { col, nor, pos } = this,
      L = (a, b, k) => t.copy(a).lerp(b, k);
    i0 = Math.max(0, i0 - 1);
    j0 = Math.max(0, j0 - 1);
    i1 = Math.min(NX - 1, i1 + 1);
    j1 = Math.min(NZ - 1, j1 + 1);
    for (let j = j0; j <= j1; j++)
      for (let i = i0; i <= i1; i++) {
        const k = j * NX + i,
          h = HG[k],
          n = N1[k],
          n2 = N2[k];
        const dx = (HG[j * NX + Math.min(NX - 1, i + 1)] - HG[j * NX + Math.max(0, i - 1)]) / (2 * S),
          dz = (HG[Math.min(NZ - 1, j + 1) * NX + i] - HG[Math.max(0, j - 1) * NX + i]) / (2 * S),
          s = Math.hypot(dx, dz),
          q = 1 / Math.hypot(dx, 1, dz);
        nor[k * 3] = -dx * q;
        nor[k * 3 + 1] = q;
        nor[k * 3 + 2] = -dz * q;
        pos[k * 3 + 1] = h;
        const grass = () =>
            c
              .copy(COL.G1)
              .lerp(COL.G2, smooth(0.35, 0.7, n))
              .lerp(COL.G3, smooth(0.6, 0.95, n2) * 0.45),
          p = PG[k];
        let cliff = smooth(0.9, 1.5, s),
          sand = 0;
        if (p === 0) {
          grass();
          c.lerp(COL.PA, (1 - smooth(0.3, 0.5, PD[k] + (n2 - 0.5) * 0.28)) * 0.92);
          sand = Math.max(BM[k] * smooth(1.35, 1.0, h + (n - 0.5) * 0.5), smooth(0.42, 0.2, h));
        } else if (p === 1) grass();
        else if (p === 2) sand = 1;
        else if (p === 3) c.copy(COL.RK).lerp(COL.R2, n2);
        else if (p === 4) c.copy(COL.PA).multiplyScalar(0.93 + n * 0.14);
        else if (p === 5) {
          c.copy(COL.SN).multiplyScalar(0.95 + n * 0.08);
          cliff *= 0.55;
        } else if (p === 6) c.copy(COL.SO).lerp(COL.S2, (Math.floor(j / 2) % 2) * 0.8);
        else if (p === 7)
          c.copy(COL.CB).lerp(COL.C2, i % 3 === 0 || (j + (Math.floor(i / 3) % 2)) % 3 === 0 ? 0.55 : n2 * 0.25);
        else if (p === 8) c.copy(COL.Y1).lerp(COL.Y2, n2);
        else if (p === 9) {
          grass();
          c.lerp(t.set(n2 > 0.5 ? '#d58fd6' : '#f3a9bf'), smooth(0.45, 0.8, n2) * 0.55);
        }
        if (sand) c.lerp(L(COL.SA, COL.SW, smooth(0.22, -0.02, h)), sand);
        if (p !== 3) c.lerp(L(COL.RK, COL.R2, n2), cliff * (1 - sand * 0.8));
        if (p && p !== 2 && h < 0.2) c.lerp(COL.SW, smooth(0.2, -0.1, h));
        c.lerp(COL.SB, smooth(-0.15, -1.2, h) * 0.8);
        const m = 0.93 + n2 * 0.14;
        col[k * 3] = c.r * m;
        col[k * 3 + 1] = c.g * m;
        col[k * 3 + 2] = c.b * m;
      }
    for (const a of ['position', 'normal', 'color']) this.g.attributes[a].needsUpdate = true;
    if (this.tex) this.tex.needsUpdate = true;
  }
  // một nhịp cọ. Trả về true nếu có chạm vùng cố định
  brush(tool, x, z, r, str, dt, ref) {
    if (tool === 'lake') return this.lake(x, z, r, str, ref);
    if (tool === 'dry') return this.dry(x, z, r);
    const i0 = Math.max(0, Math.floor((x - r - X0) / S)),
      i1 = Math.min(NX - 1, Math.ceil((x + r - X0) / S)),
      j0 = Math.max(0, Math.floor((z - r - Z0) / S)),
      j1 = Math.min(NZ - 1, Math.ceil((z + r - Z0) / S));
    let hitFixed = false;
    if (i1 < i0 || j1 < j0) return false;
    const src = tool === 'smooth' ? HG.slice() : HG,
      rate = clamp(dt * (1.2 + str * 5));
    for (let j = j0; j <= j1; j++)
      for (let i = i0; i <= i1; i++) {
        const k = j * NX + i,
          d = Math.hypot(X0 + i * S - x, Z0 + j * S - z) / r;
        if (d > 1) continue;
        const fr = FREE[k];
        if (fr < 0.5) hitFixed = true;
        if (typeof tool === 'number') {
          if (d + (N2[k] - 0.5) * 0.22 < 0.93) PG[k] = tool;
          continue;
        }
        const f = (1 - smooth(0.15, 1, d)) * fr;
        let h = HG[k];
        if (tool === 'up') h += f * dt * (1.2 + str * 5);
        else if (tool === 'down') h -= f * dt * (1.2 + str * 5);
        else if (tool === 'flat') h = mix(h, ref, (1 - smooth(0.7, 1, d)) * fr * rate);
        else if (tool === 'step')
          h = mix(h, ref + 0.5 + str * 2.2, (1 - smooth(0.84, 1, d + (N1[k] - 0.5) * 0.12)) * fr * clamp(rate * 1.6));
        else if (tool === 'smooth') {
          let a = 0,
            n = 0;
          for (let q = -2; q <= 2; q++)
            for (let w = -2; w <= 2; w++) {
              const m = clamp(j + q, 0, NZ - 1) * NX + clamp(i + w, 0, NX - 1);
              a += src[m];
              n++;
            }
          h = mix(h, a / n, (1 - smooth(0.5, 1, d)) * fr * rate);
        } else if (tool === 'orig') {
          h = mix(h, HB[k], (1 - smooth(0.6, 1, d)) * rate);
          if (d < 0.9) PG[k] = 0;
        }
        HG[k] = clamp(h, FLOOR, TOP);
      }
    this.edited = true;
    if (typeof tool !== 'number') this.guard(i0, j0, i1, j1);
    this.paintRect(i0, j0, i1, j1);
    return hitFixed;
  }
  // giữ nước không treo lơ lửng: ô khô sát hồ luôn cao hơn mặt nước, trừ cửa suối; đất trồi lên thì chỗ đó hết là hồ
  guard(i0, j0, i1, j1) {
    for (let j = Math.max(1, j0 - 2); j <= Math.min(NZ - 2, j1 + 2); j++)
      for (let i = Math.max(1, i0 - 2); i <= Math.min(NX - 2, i1 + 2); i++) {
        const k = j * NX + i;
        if (WG[k] > DRY) {
          if (HG[k] > WG[k] + 0.02) WG[k] = DRY;
          else continue;
        }
        if (NG[k]) continue;
        let w = DRY;
        for (let q = -1; q <= 1; q++) for (let e = -1; e <= 1; e++) w = Math.max(w, WG[k + q * NX + e]);
        if (w > DRY && HG[k] < w + 0.06) HG[k] = w + 0.06;
      }
  }
  box(x, z, r) {
    return [
      Math.max(1, Math.floor((x - r - X0) / S)),
      Math.max(1, Math.floor((z - r - Z0) / S)),
      Math.min(NX - 2, Math.ceil((x + r - X0) / S)),
      Math.min(NZ - 2, Math.ceil((z + r - Z0) / S)),
    ];
  }
  // đào lòng hồ, đổ nước tới mực ref, đắp bờ xung quanh nên đặt trên sườn dốc vẫn giữ được nước
  lake(x, z, r, str, ref) {
    const [i0, j0, i1, j1] = this.box(x, z, r * 1.6 + 0.6),
      deep = 0.45 + str * 0.9;
    let bad = false;
    for (let j = j0; j <= j1; j++)
      for (let i = i0; i <= i1; i++) {
        const k = j * NX + i,
          m = Math.hypot(X0 + i * S - x, Z0 + j * S - z),
          d = m / r + (N1[k] - 0.5) * 0.22;
        if (d > 1.6) continue;
        if (FREE[k] < 0.75) {
          if (d < 1) bad = true;
          continue;
        }
        if (d < 0.92) {
          const bed = ref - 0.16 - deep * Math.pow(Math.max(0, 1 - d / 0.92), 0.55);
          HG[k] = clamp(Math.max(Math.min(HG[k], bed), ref - deep - 0.3), FLOOR, TOP);
          WG[k] = ref;
          if (PG[k] === 0 || PG[k] === 1) PG[k] = 2;
        } else if (WG[k] === DRY && !NG[k]) {
          const o = (d - 0.92) * r;
          HG[k] = Math.min(
            Math.max(HG[k], ref + 0.1 - Math.max(0, o - 0.35) * 1.5),
            Math.max(ref + 0.12 + o * 1.5, HB[k] > HG[k] ? HG[k] : 0),
          );
        }
      }
    this.edited = true;
    this.guard(i0, j0, i1, j1);
    this.paintRect(i0, j0, i1, j1);
    return bad;
  }
  // rút nước: lấp lòng hồ tới mực nước cũ, bỏ suối chạm cọ
  dry(x, z, r) {
    const [i0, j0, i1, j1] = this.box(x, z, r);
    for (let j = j0; j <= j1; j++)
      for (let i = i0; i <= i1; i++) {
        const k = j * NX + i;
        if (Math.hypot(X0 + i * S - x, Z0 + j * S - z) > r || WG[k] === DRY) continue;
        HG[k] = Math.max(HG[k], WG[k] + 0.03);
        WG[k] = DRY;
        if (PG[k] === 2) PG[k] = 0;
      }
    const n = this.streams.length;
    this.streams = this.streams.filter(s => !s.p.some(p => Math.hypot(p[0] - x, p[1] - z) < r));
    if (this.streams.length !== n) this.mask();
    this.edited = true;
    this.paintRect(i0, j0, i1, j1);
    return false;
  }
  at(x, z) {
    return H(x, z);
  }
  waterAt(x, z) {
    return wet(x, z);
  }
  get watery() {
    return this.streams.length > 0 || WG.some(w => w > DRY);
  }
  mask() {
    NG.fill(0);
    for (const s of this.streams)
      for (const [x, z] of s.p) {
        const [a, b, c, d] = this.box(x, z, s.w * 1.15);
        for (let j = b; j <= d; j++)
          for (let i = a; i <= c; i++) if (Math.hypot(X0 + i * S - x, Z0 + j * S - z) < s.w * 1.15) NG[j * NX + i] = 1;
      }
  }
  // đường nước tự chảy theo dốc từ một điểm
  descend(x, z, dx = 0, dz = 0, n = 170) {
    const P = [[x, z]];
    let flat = 0;
    const at0 = lakeAt(x, z);
    if (at0 !== null && !dx && !dz) {
      let best = 1e9;
      for (let q = 0; q < 48; q++) {
        const a = (q / 48) * 6.283,
          c = Math.cos(a),
          s = Math.sin(a);
        let t = 0;
        while (t < 14 && lakeAt(x + c * t, z + s * t) !== null) t += 0.2;
        const h = H(x + c * (t + 1.3), z + s * (t + 1.3)) + t * 0.06;
        if (h < best && fixedAt(x + c * (t + 1), z + s * (t + 1)) > 0.8) {
          best = h;
          dx = c;
          dz = s;
        }
      }
    }
    let left = at0;
    for (let i = 0; i < n; i++) {
      const w = lakeAt(x, z);
      if (left !== null && w === null) {
        left = null;
        for (let q = 0; q < 3; q++) {
          x += dx * 0.25;
          z += dz * 0.25;
          P.push([x, z]);
        }
      }
      if (left === null) {
        const e = 0.45,
          gx = (H(x + e, z) - H(x - e, z)) / (2 * e),
          gz = (H(x, z + e) - H(x, z - e)) / (2 * e),
          g = Math.hypot(gx, gz);
        if (g < 0.035) {
          if (++flat > 14) break;
        } else {
          flat = 0;
          const m = clamp(g * 1.6, 0.18, 0.7);
          dx = dx * (1 - m) - (gx / g) * m;
          dz = dz * (1 - m) - (gz / g) * m;
        }
        const l = Math.hypot(dx, dz) || 1;
        dx /= l;
        dz /= l;
      }
      x += dx * 0.25;
      z += dz * 0.25;
      if (fixedAt(x, z) < 0.75) break;
      P.push([x, z]);
      if (H(x, z) < -0.25 || (left === null && lakeAt(x, z) !== null && i > 8)) {
        x += dx * 0.4;
        z += dz * 0.4;
        P.push([x, z]);
        break;
      }
    }
    return P;
  }
  // suối/thác theo đường người dùng kéo. Trả về lý do nếu không làm được
  stream(raw, w) {
    const P = [];
    let L = null;
    for (const p of raw) {
      if (!L) {
        P.push([...p]);
        L = [...p];
        continue;
      }
      let d;
      while ((d = Math.hypot(p[0] - L[0], p[1] - L[1])) >= 0.22) {
        L = [L[0] + ((p[0] - L[0]) / d) * 0.22, L[1] + ((p[1] - L[1]) / d) * 0.22];
        P.push(L);
      }
    }
    for (let q = 0; q < 3; q++)
      for (let i = 1; i < P.length - 1; i++)
        P[i] = [(P[i - 1][0] + P[i][0] * 2 + P[i + 1][0]) / 4, (P[i - 1][1] + P[i][1] * 2 + P[i + 1][1]) / 4];
    if (P.length < 6) return 'Kéo dài thêm một chút, từ chỗ cao xuống chỗ thấp';
    const l0 = lakeAt(...P[0]);
    if (l0 === null && H(...P[0]) < 0.25) return 'Hãy bắt đầu từ hồ hoặc chỗ đất cao';
    const Y = [],
      Q = [];
    let y = l0 !== null ? l0 : H(...P[0]) - 0.1,
      out = l0 === null,
      end = '',
      src = l0 === null;
    for (const p of P) {
      if (fixedAt(...p) < 0.75) {
        end = 'fixed';
        break;
      }
      const k = lakeAt(...p),
        h = H(...p);
      if (!out) {
        if (k !== null && Math.abs(k - l0) < 0.05) {
          Q.push(p);
          Y.push(l0);
          continue;
        }
        out = true;
      }
      if (k !== null && k < y + 0.05) {
        Q.push(p);
        Y.push(Math.min(y, k));
        end = 'lake';
        if (Q.length > 4) break;
      }
      if (h < -0.25) {
        Q.push(p);
        Y.push(Math.min(y, 0));
        end = 'sea';
        break;
      }
      if (h > y + 1.1) {
        end = 'up';
        break;
      }
      y = Math.min(y - 0.003, h - 0.1);
      if (h < 0.12) y = Math.min(y, Math.max(h, 0));
      Q.push(p);
      Y.push(y);
    }
    if (Q.length < 6)
      return end === 'up' ? 'Nước chỉ chảy từ cao xuống thấp' : 'Đoạn này quá ngắn hoặc chạm vùng cố định';
    let a = [1e9, 1e9, -1e9, -1e9];
    for (const [x, z] of Q) a = [Math.min(a[0], x), Math.min(a[1], z), Math.max(a[2], x), Math.max(a[3], z)];
    const m = w * 1.8 + 0.3,
      [i0, j0] = this.box(a[0] - m, a[1] - m, 0),
      [, , i1, j1] = this.box(a[2] + m, a[3] + m, 0);
    for (let j = j0; j <= j1; j++)
      for (let i = i0; i <= i1; i++) {
        const k = j * NX + i,
          x = X0 + i * S,
          z = Z0 + j * S;
        let b = 1e9,
          n = 0;
        for (let q = 0; q < Q.length; q++) {
          const d = (Q[q][0] - x) ** 2 + (Q[q][1] - z) ** 2;
          if (d < b) {
            b = d;
            n = q;
          }
        }
        b = Math.sqrt(b);
        if (b > w * 1.8 + 0.2 || FREE[k] < 0.7) continue;
        if (WG[k] > DRY) continue;
        const bed = Y[n] - 0.24;
        if (b < w * 1.05) HG[k] = Math.min(HG[k], bed + smooth(w * 0.55, w * 1.05, b) * 0.3);
        else {
          HG[k] = Math.min(HG[k], Math.max(Y[n] + 0.1 + (b - w) * 1.7, bed));
          if (HG[k] < Y[n] + 0.05 && HG[k] > Y[n] - 0.45) HG[k] = Y[n] + 0.05;
        }
        if (b < w * 0.9 && PG[k] === 0) PG[k] = 3;
      }
    this.streams.push({ w: +w.toFixed(2), p: Q.map(p => p.map(v => +v.toFixed(2))) });
    this.mask();
    this.edited = true;
    if (src) this.lake(Q[0][0], Q[0][1], w * 1.35 + 0.25, 0.2, Y[0] + 0.02);
    if (end !== 'sea' && end !== 'lake') {
      const e = Q[Q.length - 1];
      if (H(...e) > 0.2) this.lake(e[0], e[1], w * 1.6 + 0.45, 0.3, Y[Y.length - 1]);
    }
    this.guard(i0, j0, i1, j1);
    this.paintRect(i0, j0, i1, j1);
    return null;
  }
  // mẫu dựng sẵn: gò đá, hồ trên đỉnh và thác đổ về phía người xem
  mount(x, z, r, str, dx, dz) {
    const R = Math.max(1.7, r),
      O = R * 1.6;
    for (let a = 0; a < 24; a++)
      for (const f of [0.5, 1])
        if (fixedAt(x + Math.cos((a / 24) * 6.283) * O * f, z + Math.sin((a / 24) * 6.283) * O * f) < 0.75)
          return 'Chọn chỗ cách xa hải đăng, hồ chính và bến tàu hơn một chút';
    const g = Math.max(H(x, z), 0.5),
      top = Math.min(TOP - 0.6, g + 1.5 + str * 2.4),
      [i0, j0, i1, j1] = this.box(x, z, O * 1.3);
    for (let j = j0; j <= j1; j++)
      for (let i = i0; i <= i1; i++) {
        const k = j * NX + i,
          d = Math.hypot(X0 + i * S - x, Z0 + j * S - z) / O + (N1[k] - 0.5) * 0.3;
        if (WG[k] > DRY && d < 1.05) WG[k] = DRY;
        HG[k] = Math.max(
          HG[k],
          mix(top, HG[k], smooth(0.86, 1.04, d)),
          g * 0.8 * (1 - smooth(1, 1.3, d)) + HG[k] * smooth(1, 1.3, d),
        );
        if (d < 1 && PG[k] !== 5) PG[k] = 0;
      }
    this.edited = true;
    const l = Math.hypot(dx, dz) || 1;
    dx /= l;
    dz /= l;
    this.lake(x - dx * R * 0.12, z - dz * R * 0.12, R * 0.98, 0.5, top - 0.14);
    const P = [];
    for (let t = 0; t < O * 1.18; t += 0.22) P.push([x + dx * t, z + dz * t]);
    const q = P[P.length - 1],
      e = this.stream([...P, ...this.descend(q[0], q[1], dx, dz)], clamp(R * 0.3, 0.42, 1.1));
    this.guard(i0, j0, i1, j1);
    this.paintRect(i0, j0, i1, j1);
    return e;
  }
  // mở một bản đất đã lưu (null = đất ban đầu)
  open(s) {
    this.load(s);
    if (!s) this.edited = false;
    this.mask();
    this.paintRect(0, 0, NX - 1, NZ - 1);
  }
  snap() {
    return { h: HG.slice(), p: PG.slice(), w: WG.slice(), s: this.streams.slice(), e: this.edited };
  }
  restore(s) {
    HG.set(s.h);
    PG.set(s.p);
    WG.set(s.w);
    this.streams = s.s.slice();
    this.mask();
    this.edited = s.e;
    this.paintRect(0, 0, NX - 1, NZ - 1);
  }
  reset() {
    HG.set(HB);
    PG.fill(0);
    WG.fill(DRY);
    NG.fill(0);
    this.streams = [];
    this.edited = false;
    this.paintRect(0, 0, NX - 1, NZ - 1);
  }
  // bắn tia xuống mặt đất (hoặc mặt biển nếu sea)
  hit(ray, sea = true) {
    const o = ray.origin,
      d = ray.direction,
      p = new T.Vector3();
    let t = d.y < 0 && o.y > TOP + 0.2 ? (TOP + 0.2 - o.y) / d.y : 0,
      last = t;
    const fl = sea ? 0 : FLOOR;
    for (let i = 0; i < 900 && t < 150; i++) {
      p.copy(o).addScaledVector(d, t);
      const g = Math.max(H(p.x, p.z), fl, sea ? (lakeAt(p.x, p.z) ?? fl) : fl),
        q = p.y - g;
      if (q <= 0) {
        let a = last,
          b = t;
        for (let n = 0; n < 12; n++) {
          const m = (a + b) / 2;
          p.copy(o).addScaledVector(d, m);
          if (p.y > Math.max(H(p.x, p.z), fl, sea ? (lakeAt(p.x, p.z) ?? fl) : fl)) a = m;
          else b = m;
        }
        p.y = Math.max(H(p.x, p.z), fl, sea ? (lakeAt(p.x, p.z) ?? fl) : fl);
        return p;
      }
      last = t;
      t += Math.max(0.06, q * 0.3);
    }
    return null;
  }
  // ---- lưu: chỉ những ô 16x16 có thay đổi
  save() {
    if (!this.edited) return null;
    const out = { h: {}, p: {}, w: {}, s: this.streams },
      b64 = u => {
        let s = '';
        for (let i = 0; i < u.length; i++) s += String.fromCharCode(u[i]);
        return btoa(s);
      };
    for (let v = 0; v * 16 < NZ; v++)
      for (let u = 0; u * 16 < NX; u++) {
        const a = new Int16Array(256),
          b = new Uint8Array(256),
          c = new Int16Array(256);
        let da = 0,
          db = 0,
          dc = 0;
        for (let y = 0; y < 16; y++)
          for (let x = 0; x < 16; x++) {
            const i = u * 16 + x,
              j = v * 16 + y;
            if (i >= NX || j >= NZ) continue;
            const k = j * NX + i;
            da |= a[y * 16 + x] = Math.round((HG[k] - HB[k]) * 200);
            db |= b[y * 16 + x] = PG[k];
            if (WG[k] > DRY) dc |= c[y * 16 + x] = Math.max(1, Math.round(WG[k] * 200));
          }
        const id = u + '_' + v;
        if (da) out.h[id] = b64(new Uint8Array(a.buffer));
        if (db) out.p[id] = b64(b);
        if (dc) out.w[id] = b64(new Uint8Array(c.buffer));
      }
    return out;
  }
  load(s) {
    HG.set(HB);
    PG.fill(0);
    WG.fill(DRY);
    this.streams = [];
    if (!s) return;
    const un = t => {
      const b = atob(t),
        u = new Uint8Array(b.length);
      for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
      return u;
    };
    const each = (o, f) => {
      for (const id in o || {})
        try {
          const [u, v] = id.split('_').map(Number),
            d = un(o[id]);
          for (let y = 0; y < 16; y++)
            for (let x = 0; x < 16; x++) {
              const i = u * 16 + x,
                j = v * 16 + y;
              if (i < NX && j < NZ) f(j * NX + i, d, y * 16 + x);
            }
        } catch {
          /* ô hỏng: bỏ qua */
        }
    };
    each(s.h, (k, d, n) => {
      const a = d[n * 2] | (d[n * 2 + 1] << 8);
      HG[k] = clamp(HB[k] + (a > 32767 ? a - 65536 : a) / 200, FLOOR, TOP);
    });
    each(s.p, (k, d, n) => {
      PG[k] = d[n] < PAINTS.length ? d[n] : 0;
    });
    each(s.w, (k, d, n) => {
      const a = d[n * 2] | (d[n * 2 + 1] << 8);
      WG[k] = a ? a / 200 : DRY;
    });
    this.streams = (Array.isArray(s.s) ? s.s : []).filter(q => q && q.w > 0 && Array.isArray(q.p) && q.p.length > 3);
    this.mask();
    this.edited = true;
  }

  // ------------------------------------------------ đá vách và cỏ tự mọc theo địa hình
  dress(footprints, grassMax = 6500) {
    if (!this.rocks) {
      this.rocks = [];
      this.dressG = new T.Group();
      this.group.add(this.dressG);
      for (let i = 0; i < 12; i++) {
        const b = new Builder(i);
        b.add(rockGeo(i * 13 + 3), '#ffffff', { moss: i < 6 ? '#9fd45a' : null });
        const m = new T.InstancedMesh(b.geometry(), toy(), 260);
        m.castShadow = m.receiveShadow = true;
        m.frustumCulled = false;
        this.rocks.push(m);
        this.dressG.add(m);
      }
      const g = new Builder(2);
      for (let i = 0; i < 4; i++) {
        const a = i * 1.7;
        g.add(new T.ConeGeometry(0.034, 0.2 + (i % 2) * 0.07, 3, 1, true), '#ffffff', {
          p: [Math.cos(a) * 0.05, 0.1, Math.sin(a) * 0.05],
          r: [Math.sin(a) * 0.35, a, -Math.cos(a) * 0.35],
          sway: 0.1,
        });
      }
      this.grass = new T.InstancedMesh(g.geometry(), toy(), grassMax);
      this.grass.receiveShadow = true;
      this.grass.frustumCulled = false;
      this.dressG.add(this.grass);
    }
    const o = new T.Object3D(),
      c = new T.Color(),
      cnt = new Array(12).fill(0),
      RC = ['#a8998f', '#b8a596', '#c9b19a', '#9b8f8c', '#b09f92'],
      big = [],
      cell = new Map(),
      key = (x, z) => Math.round(x / 1.1) + '_' + Math.round(z / 1.1);
    const cov = (x, z, pad) => {
      if (at(NG, x, z) || lakeAt(x, z) !== null) return true;
      for (const f of footprints) if (Math.hypot(f.x - x, f.z - z) < f.r + pad) return true;
      return false;
    };
    for (let j = 0; j < 92; j++)
      for (let i = 0; i < 118; i++) {
        const r = rng(i * 7919 + j * 104729 + 17),
          x = X0 + 0.6 + (i + r()) * 0.45,
          z = Z0 + 0.4 + (j + r()) * 0.45,
          h = H(x, z);
        if (h < -0.5) continue;
        const s = slope(x, z),
          sel = r(),
          p = at(PG, x, z);
        let k = 0,
          y = 0,
          moss = true;
        const ch = z > 0.2 && z < 7.5 ? Math.abs(x - channelX(z)) : 9;
        if (Math.abs(x - 8.6) < 1.0 && z > -1.8 && z < 1.4) continue;
        if (ch < 1.05) continue;
        if (Math.hypot(x - LIGHT.x, z - LIGHT.z) < 1.55) continue;
        if (x > 2.6 && x < 14.4 && z > 6.6 && z < 9.9) continue;
        if (s > 1.3 && h > 1.0 && sel < 0.62) {
          k = 0.42 + r() * 0.42;
          y = h - 0.14;
        } else if (h > -0.45 && h < 0.75 && s > 0.3 && sel < 0.3 && at(BM, x, z) < 0.35 && p !== 2) {
          k = 0.32 + r() * 0.6;
          y = h - 0.08;
          moss = h > 0.3;
        } else if (p === 3 && s < 1.3 && sel < 0.1) {
          k = 0.2 + r() * 0.3;
          y = h - 0.05;
          moss = false;
        }
        if (!k || cov(x, z, -0.1)) continue;
        const kc = key(x, z);
        let bad = false;
        for (let u = -1; u <= 1 && !bad; u++)
          for (let v = -1; v <= 1 && !bad; v++)
            for (const q of cell.get(Math.round(x / 1.1) + u + '_' + (Math.round(z / 1.1) + v)) || [])
              if (Math.hypot(q[0] - x, q[1] - z) < (q[2] + k) * 0.47) {
                bad = true;
                break;
              }
        if (bad) continue;
        if (!cell.has(kc)) cell.set(kc, []);
        cell.get(kc).push([x, z, k]);
        const m = (moss && p !== 5 ? 0 : 6) + ((r() * 6) | 0);
        if (cnt[m] >= 260) continue;
        o.position.set(x, y, z);
        o.rotation.set((r() - 0.5) * 0.5, r() * 6, (r() - 0.5) * 0.5);
        o.scale.set(k * (0.9 + r() * 0.4), k * (0.8 + r() * 0.5), k * (0.85 + r() * 0.3));
        o.updateMatrix();
        this.rocks[m].setMatrixAt(cnt[m], o.matrix);
        c.set(RC[(r() * 5) | 0]);
        if (p === 5) c.lerp(new T.Color('#fff'), 0.5);
        c.multiplyScalar(0.92 + r() * 0.16);
        this.rocks[m].setColorAt(cnt[m]++, c);
      }
    this.rocks.forEach((m, i) => {
      m.count = cnt[i];
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
    });
    const A = [],
      W = 262,
      Q = 202;
    for (let j = 0; j < Q; j++)
      for (let i = 0; i < W; i++) {
        const r = rng(i * 6151 + j * 49157 + 5),
          x = X0 + (i + r()) * 0.206,
          z = Z0 + (j + r()) * 0.207,
          h = H(x, z),
          p = at(PG, x, z);
        if (h < 0.6 || !(p === 0 || p === 1 || p >= 8)) continue;
        if (p === 0 && (at(PD, x, z) < 0.5 || at(BM, x, z) * smooth(1.25, 0.9, h) > 0.5)) continue;
        if (
          r() > 0.2 + fbm(x * 0.9 + 40, z * 0.9 + 40) * (p ? 1.25 : 1.05) ||
          slope(x, z) > 0.75 ||
          cov(x, z, 0.05) ||
          Math.hypot((x - LAKE.x) / (LAKE.rx + 0.3), (z - LAKE.z) / (LAKE.rz + 0.3)) < 1 ||
          Math.hypot(x - LIGHT.x, z - LIGHT.z) < 1.6
        )
          continue;
        A.push([x, z, h, r(), r(), r(), r(), p]);
      }
    const st = Math.max(1, A.length / grassMax);
    let n = 0;
    for (let q = 0; q < A.length && n < grassMax; q += st) {
      const [x, z, h, a, b, d, e, p] = A[q | 0];
      o.position.set(x, h - 0.02, z);
      o.rotation.set(0, a * 6, 0);
      o.scale.setScalar(0.75 + b * 0.9);
      o.updateMatrix();
      this.grass.setMatrixAt(n, o.matrix);
      const fl = d < (p === 9 ? 0.45 : 0.02);
      c.set(
        fl
          ? ['#ffffff', '#ffd84a', '#ff9fc0', '#c79bff'][(e * 4) | 0]
          : p === 8
            ? ['#e0bb45', '#c99f33', '#f0d56a'][(e * 3) | 0]
            : ['#79ad3d', '#94c24b', '#5f9a37', '#a9cf5a'][(e * 4) | 0],
      );
      this.grass.setColorAt(n++, c);
    }
    this.grass.count = n;
    this.grass.instanceMatrix.needsUpdate = true;
    if (this.grass.instanceColor) this.grass.instanceColor.needsUpdate = true;
  }
}

// tảng đá: khối 20 mặt bẻ méo
export function rockGeo(seed, det = 1) {
  const g = new T.IcosahedronGeometry(1, det),
    P = g.attributes.position,
    r = rng(seed),
    ax = [...Array(7)].map(() => [new T.Vector3(r() - 0.5, r() * 0.9 - 0.35, r() - 0.5).normalize(), 0.62 + r() * 0.3]),
    v = new T.Vector3();
  for (let i = 0; i < P.count; i++) {
    v.fromBufferAttribute(P, i);
    for (const [n, k] of ax) {
      const d = v.dot(n);
      if (d > k) v.addScaledVector(n, k - d);
    }
    P.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}
