import * as T from 'three';

export const DOW = ['CN', 'Th 2', 'Th 3', 'Th 4', 'Th 5', 'Th 6', 'Th 7'];
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => {
  x = clamp((x - a) / (b - a));
  return x * x * (3 - 2 * x);
};

export function rng(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function h2(x, y) {
  let n = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) | 0;
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}
export function noise(x, y) {
  const xi = Math.floor(x),
    yi = Math.floor(y);
  const u = smooth(0, 1, x - xi),
    v = smooth(0, 1, y - yi);
  return mix(mix(h2(xi, yi), h2(xi + 1, yi), u), mix(h2(xi, yi + 1), h2(xi + 1, yi + 1), u), v);
}
export const fbm = (x, y) =>
  noise(x, y) * 0.55 + noise(x * 2.1 + 5, y * 2.1 + 9) * 0.3 + noise(x * 4.3 + 1, y * 4.3 + 3) * 0.15;

// Uniform dùng chung cho mọi vật liệu trong cảnh
export const U = {
  uTime: { value: 0 },
  uNight: { value: 0 },
  uWind: { value: 0.3 },
  uSnow: { value: 0 },
};

const _m = new T.Matrix4(),
  _n = new T.Matrix3(),
  _v = new T.Vector3(),
  _e = new T.Euler(),
  _q = new T.Quaternion(),
  _p = new T.Vector3(),
  _s = new T.Vector3(),
  _c = new T.Color(),
  _c2 = new T.Color();

// Gom nhiều khối nhỏ thành một lưới duy nhất (ít draw call), màu nằm ở từng đỉnh
export class Builder {
  constructor(seed = 1) {
    this.pos = [];
    this.nor = [];
    this.col = [];
    this.glow = [];
    this.sway = [];
    this.idx = [];
    this.stack = [new T.Matrix4()];
    this.r = rng(seed);
  }
  push(p = [0, 0, 0], r = [0, 0, 0], s = 1) {
    const k = Array.isArray(s) ? s : [s, s, s];
    const m = new T.Matrix4().compose(
      new T.Vector3(...p),
      new T.Quaternion().setFromEuler(new T.Euler(...r)),
      new T.Vector3(...k),
    );
    this.stack.push(this.stack[this.stack.length - 1].clone().multiply(m));
    return this;
  }
  pop() {
    this.stack.pop();
    return this;
  }
  add(geo, color, o = {}) {
    let g = o.flat ? (geo.index ? geo.toNonIndexed() : geo.clone()) : geo;
    if (o.flat) g.computeVertexNormals();
    const s = o.s === undefined ? 1 : o.s,
      k = Array.isArray(s) ? s : [s, s, s];
    _m.compose(_p.set(...(o.p || [0, 0, 0])), _q.setFromEuler(_e.set(...(o.r || [0, 0, 0]))), _s.set(...k)).premultiply(
      this.stack[this.stack.length - 1],
    );
    _n.getNormalMatrix(_m);
    const P = g.attributes.position,
      N = g.attributes.normal,
      base = this.pos.length / 3;
    g.computeBoundingBox();
    const y0 = g.boundingBox.min.y,
      yh = Math.max(1e-4, g.boundingBox.max.y - y0);
    const v = 1 + (this.r() - 0.5) * 2 * (o.var || 0);
    for (let i = 0; i < P.count; i++) {
      const ly = P.getY(i);
      _v.fromBufferAttribute(P, i).applyMatrix4(_m);
      this.pos.push(_v.x, _v.y, _v.z);
      _v.fromBufferAttribute(N, i).applyMatrix3(_n).normalize();
      this.nor.push(_v.x, _v.y, _v.z);
      _c.set(color);
      if (o.top) _c.lerp(_c2.set(o.top), (ly - y0) / yh);
      if (o.moss && _v.y > 0.62) _c.lerp(_c2.set(o.moss), smooth(0.62, 0.85, _v.y));
      this.col.push(_c.r * v, _c.g * v, _c.b * v);
      this.glow.push(o.glow || 0);
      this.sway.push(o.sway ? (o.sway * (ly - y0)) / yh + (o.sway0 || 0) : o.sway0 || 0);
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) this.idx.push(base + g.index.getX(i));
    else for (let i = 0; i < P.count; i++) this.idx.push(base + i);
    return this;
  }
  box(w, h, d, c, o) {
    return this.add(new T.BoxGeometry(w, h, d), c, o);
  }
  cyl(r1, r2, h, c, o = {}) {
    return this.add(new T.CylinderGeometry(r1, r2, h, o.seg || 14, 1, !!o.open), c, o);
  }
  ball(r, c, o = {}) {
    return this.add(new T.IcosahedronGeometry(r, o.det ?? 3), c, o);
  }
  // thanh nối hai điểm
  bar(a, b, r, c, o = {}) {
    const A = new T.Vector3(...a),
      B = new T.Vector3(...b),
      d = B.clone().sub(A),
      L = d.length();
    const e = new T.Euler().setFromQuaternion(
      new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize()),
    );
    const m = A.add(B).multiplyScalar(0.5);
    return this.add(o.square ? new T.BoxGeometry(r * 2, L, r * 2) : new T.CylinderGeometry(r, r, L, o.seg || 7), c, {
      ...o,
      p: [m.x, m.y, m.z],
      r: [e.x, e.y, e.z],
    });
  }
  geometry() {
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new T.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(this.col, 3));
    g.setAttribute('aGlow', new T.Float32BufferAttribute(this.glow, 1));
    g.setAttribute('aSway', new T.Float32BufferAttribute(this.sway, 1));
    g.setIndex(this.idx);
    return g;
  }
  mesh(mat = toy()) {
    const m = new T.Mesh(this.geometry(), mat);
    m.castShadow = m.receiveShadow = true;
    return m;
  }
}

// Vật liệu "đồ chơi": màu đỉnh, cửa sổ sáng về đêm, cây đung đưa, tuyết đọng mặt trên
let _toy;
export function toy(o) {
  if (!o && _toy) return _toy;
  const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0, ...(o || {}) });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        attribute float aGlow, aSway;
        varying float vGlow, vWY;
        varying vec3 vWN;
        uniform float uTime, uWind;`,
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        mat4 mI = modelMatrix;
        #ifdef USE_INSTANCING
          mI = modelMatrix * instanceMatrix;
        #endif
        vec4 w0 = mI * vec4(position, 1.);
        float sw = sin(uTime*1.6 + w0.x*.55 + w0.z*.45)*.5 + sin(uTime*2.9 + w0.x*1.2)*.22 + .25;
        transformed.x -= aSway*uWind*sw; transformed.z += aSway*uWind*sw*.3;
        vGlow = aGlow; vWN = normalize(mat3(mI)*normal); vWY = w0.y;`,
      );
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying float vGlow, vWY;
        varying vec3 vWN;
        uniform float uNight, uSnow;`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.88,.93,1.), smoothstep(.35,.75,vWN.y)*uSnow*step(vGlow,.01)*smoothstep(.1,.5,vWY));`,
      )
      .replace(
        '#include <emissivemap_fragment>',
        '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vColor.rgb*vGlow*uNight;',
      );
  };
  if (!o) _toy = m;
  return m;
}
