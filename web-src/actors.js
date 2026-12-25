import * as T from 'three';
import { Builder, mix, toy } from './util.js';
import { rbox } from './props.js';

export function makeRobot(theme) {
  const G = new T.Group(), W = '#f3f5fb', W2 = '#ffffff', D = '#1a2338', J = '#59627c';
  const body = new Builder(1);
  body.add(new T.SphereGeometry(.42, 24, 18), W, { p: [0, .5, 0], s: [1, 1.12, .9], top: W2 });
  body.add(new T.TorusGeometry(.3, .05, 8, 24), J, { p: [0, .93, 0], r: [Math.PI / 2, 0, 0] });
  body.add(rbox(.26, .16, .08, .04), '#dfe5f2', { p: [0, .56, .36], r: [-.12, 0, 0] }); body.ball(.045, '#ff9a4d', { p: [-.05, .57, .405], det: 2, glow: 3 }); body.ball(.03, '#6fe0a0', { p: [.06, .57, .405], det: 1, glow: 3 });
  for (const s of [-1, 1]) { body.add(new T.CapsuleGeometry(.13, .34, 6, 12), W, { p: [s * .24, .17, .34], r: [Math.PI / 2 - .1, 0, s * .12] }); body.add(new T.SphereGeometry(.17, 14, 10), J, { p: [s * .28, .14, .66], s: [1, .95, 1.2] }); }
  G.add(body.mesh());
  const head = new T.Group(), h = new Builder(2);
  h.add(rbox(1.16, .92, .94, .4), W, { p: [0, 0, 0], top: W2 });
  h.add(rbox(.92, .6, .2, .24), D, { p: [0, -.02, .41], top: '#2a3658' });
  for (const s of [-1, 1]) { h.add(new T.CylinderGeometry(.21, .21, .14, 22), '#d5dcec', { p: [s * .6, 0, 0], r: [0, 0, Math.PI / 2] }); h.add(new T.CylinderGeometry(.13, .13, .19, 18), '#8fa0c4', { p: [s * .61, 0, 0], r: [0, 0, Math.PI / 2] }); }
  if (theme === 'noel') { h.add(new T.ConeGeometry(.42, .72, 18), '#d8322c', { p: [-.05, .74, -.02], r: [0, 0, .28], top: '#f0524a' }); h.add(new T.TorusGeometry(.4, .1, 10, 26), '#ffffff', { p: [.04, .45, 0], r: [Math.PI / 2, .1, 0] }); h.ball(.12, '#ffffff', { p: [-.2, 1.08, -.02], det: 2 }); }
  else if (theme === 'tet') { h.add(new T.ConeGeometry(.78, .4, 26), '#e6c98a', { p: [0, .6, 0], top: '#f6e4b4' }); }
  head.add(h.mesh());
  const eye = new T.MeshBasicMaterial({ color: new T.Color('#9ff3ff').multiplyScalar(1.5) });
  const mk = g => { const E = new T.Group(); for (const s of [-1, 1]) { const m = new T.Mesh(g, eye); m.position.set(s * .2, 0, .522); E.add(m); } head.add(E); return E; };
  const happy = mk(new T.TorusGeometry(.085, .026, 8, 18, Math.PI)), open = mk(new T.CapsuleGeometry(.055, .07, 6, 12)), shut = mk(new T.CapsuleGeometry(.022, .12, 4, 8));
  shut.children.forEach(m => { m.rotation.z = Math.PI / 2; m.position.y = -.03; });
  const smile = new T.Mesh(new T.TorusGeometry(.05, .017, 6, 14, Math.PI), eye); smile.rotation.z = Math.PI; smile.position.set(0, -.13, .522); head.add(smile);
  head.position.set(0, 1.36, .02); G.add(head);
  const arm = s => { const g = new T.Group(), a = new Builder(3); a.add(new T.CapsuleGeometry(.1, .26, 6, 12), W, { p: [0, -.18, 0] }); a.add(new T.SphereGeometry(.125, 14, 10), J, { p: [0, -.4, 0] }); g.add(a.mesh()); g.position.set(s * .42, .72, .05); G.add(g); return g; };
  const L = arm(-1), R = arm(1);
  // bộ câu cá
  const fish = new T.Group(), f = new Builder(4); const pts = [[.18, .5, .5], [.75, 1.1, .8], [1.4, 1.55, 1.05], [2.05, 1.72, 1.25], [2.5, 1.66, 1.38]];
  pts.forEach((p, i) => i && f.bar(pts[i - 1], p, .036 - i * .005, '#8a5a34', { seg: 6 })); f.add(new T.CylinderGeometry(.09, .09, .1, 12), '#c9ced9', { p: [.42, .72, .66], r: [Math.PI / 2, 0, 0] }); fish.add(f.mesh());
  const line = new T.Line(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(new Float32Array(6), 3)), new T.LineBasicMaterial({ color: '#eef4ff', transparent: true, opacity: .8 })); line.frustumCulled = false; fish.add(line);
  const bb = new Builder(5); bb.add(new T.SphereGeometry(.15, 16, 8, 0, 6.283, 0, Math.PI / 2), '#e8412f'); bb.add(new T.SphereGeometry(.15, 16, 8, 0, 6.283, Math.PI / 2, Math.PI / 2), '#ffffff'); bb.cyl(.025, .025, .16, '#e8412f', { p: [0, .2, 0] }); const bob = bb.mesh(); fish.add(bob); G.add(fish);
  // bàn làm việc: máy tính trên thùng gỗ
  const work = new T.Group(), k = new Builder(6); k.add(rbox(.85, .44, .5, .04), '#b98253', { p: [0, .16, .98] }); k.add(rbox(.72, .04, .46, .015), '#c4cad8', { p: [0, .41, .95] }); k.push([0, .43, 1.17], [.28, 0, 0]); k.add(rbox(.72, .5, .035, .015), '#aeb6c8', { p: [0, .24, 0] }); k.box(.12, .12, .045, '#ff9a4d', { p: [0, .25, 0], glow: 3, r: [0, 0, .785] }); k.pop(); work.add(k.mesh());
  const bits = []; const bm = new T.MeshBasicMaterial({ color: new T.Color('#7fe9ff').multiplyScalar(1.4), transparent: true, opacity: .9 });
  for (let i = 0; i < 7; i++) { const m = new T.Mesh(new T.BoxGeometry(.16 + i % 3 * .07, .035, .01), bm.clone()); work.add(m); bits.push(m); } G.add(work);
  let mode = '';
  G.userData = {
    head,
    set(m) { if (m === mode) return; mode = m; fish.visible = m !== 'work'; work.visible = m === 'work'; happy.visible = m === 'fish'; open.visible = m === 'work'; shut.visible = m === 'sleep'; smile.visible = m !== 'sleep'; },
    step(t, wind) {
      const b = Math.sin(t * 1.7); G.scale.y = 1 + b * .008;
      if (mode === 'work') {
        L.rotation.set(-1.15 + Math.sin(t * 15) * .1, 0, .22); R.rotation.set(-1.15 + Math.sin(t * 15 + 2) * .1, 0, -.22);
        head.rotation.set(.12 + Math.sin(t * 2.3) * .03, Math.sin(t * .9) * .1, 0);
        open.scale.y = (t % 4.1) < .12 ? .15 : 1;
        bits.forEach((m, i) => { const q = (t * .45 + i / 7) % 1; m.position.set(-.3 + (i * .37 % 1) * .6, .75 + q * 1.5, 1.2); m.material.opacity = Math.sin(q * Math.PI) * .9; });
      } else {
        const z = mode === 'sleep'; L.rotation.set(z ? -.5 : -1.0, 0, .42); R.rotation.set((z ? -.5 : -1.05) + b * .03, 0, -.34);
        head.rotation.set(z ? .22 + b * .03 : .04 + b * .02, z ? .1 : .22 + Math.sin(t * .37) * .22, z ? .12 : Math.sin(t * .6) * .03);
        const P = line.geometry.attributes.position, dip = (t % 13) > 12.2 ? -.12 : 0, bx = 3.05 + wind * .1, bz = 2.6, by = -1.02 + Math.sin(t * 1.5) * .05 + dip;
        P.setXYZ(0, 2.5, 1.66, 1.38); P.setXYZ(1, bx, by + .25, bz); P.needsUpdate = true; bob.position.set(bx, by, bz); bob.rotation.z = Math.sin(t * 1.3) * .15;
      }
    },
  };
  G.userData.set('fish'); return G;
}

export function makeShip() {
  const G = new T.Group(), b = new Builder(11), L = 7.2, N = 34, M = 10;
  // thân tàu: mũi ở +x
  const half = t => 1.08 * Math.pow(Math.min(1, t * 5 + .55), .8) * Math.pow(Math.max(0, 1 - Math.pow(Math.max(0, (t - .5) / .5), 2.3)), .75), top = t => 1.32 + Math.pow(Math.max(0, t - .45) / .55, 2) * .62 + Math.pow(Math.max(0, .22 - t) / .22, 2) * .2;
  const pos = [], ix = [], col = [], P = (i, j, s) => { const t = i / N, v = j / M, w = half(t) * Math.pow(Math.sin(Math.min(1, v * .72 + .28) * Math.PI / 2), .7) * (.8 + .2 * v); return [(t - .5) * L + Math.pow(v, 1.4) * Math.max(0, t - .7) * 1.35, mix(-.75, top(t), v), s * w]; };
  const c = new T.Color(); let n = 0;
  for (const s of [1, -1]) for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) {
    const q = [P(i, j, s), P(i + 1, j, s), P(i + 1, j + 1, s), P(i, j + 1, s)], y = (q[0][1] + q[2][1]) / 2, rel = (j + .5) / M;
    c.set(y < .34 ? '#c23a2b' : rel > .9 ? '#f2e8da' : '#24304f'); if (y > .34 && y < .47 && rel < .9) c.set('#f2e8da');
    for (const p of s > 0 ? q : [q[1], q[0], q[3], q[2]]) { pos.push(...p); col.push(c.r, c.g, c.b); } ix.push(n, n + 1, n + 2, n, n + 2, n + 3); n += 4;
  }
  // lái phẳng và mặt boong
  for (let j = 0; j < M; j++) { const q = [P(0, j, -1), P(0, j, 1), P(0, j + 1, 1), P(0, j + 1, -1)]; c.set((q[0][1] + q[2][1]) / 2 < .34 ? '#c23a2b' : '#24304f'); for (const p of q) { pos.push(...p); col.push(c.r, c.g, c.b); } ix.push(n, n + 1, n + 2, n, n + 2, n + 3); n += 4; }
  c.set('#b98556'); for (let i = 0; i < N; i++) { const a = P(i, M, 1), d = P(i, M, -1), e = P(i + 1, M, 1), f = P(i + 1, M, -1); for (const p of [a, e, f, d]) { pos.push(p[0], p[1] - .2, p[2] * .97); col.push(c.r, c.g, c.b); } ix.push(n, n + 1, n + 2, n, n + 2, n + 3); n += 4; }
  const hg = new T.BufferGeometry(); hg.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); hg.setAttribute('color', new T.Float32BufferAttribute(col, 3)); const z0 = new Float32Array(n); hg.setAttribute('aGlow', new T.BufferAttribute(z0, 1)); hg.setAttribute('aSway', new T.BufferAttribute(z0, 1)); hg.setIndex(ix); hg.computeVertexNormals();
  const hull = new T.Mesh(hg, toy({ side: T.DoubleSide })); hull.castShadow = hull.receiveShadow = true; G.add(hull);
  const Wt = '#fbf4ea';
  b.add(rbox(3.3, .85, 1.5, .08), Wt, { p: [-.75, 1.5, 0] }); b.add(rbox(3.55, .08, 1.72, .03), '#c98a5a', { p: [-.75, 1.95, 0] });
  b.add(rbox(2.3, .72, 1.25, .08), Wt, { p: [-.45, 2.32, 0] }); b.add(rbox(2.55, .08, 1.5, .03), '#c98a5a', { p: [-.45, 2.7, 0] });
  b.add(rbox(1.1, .58, 1.05, .08), Wt, { p: [.12, 3.0, 0] }); b.add(rbox(1.3, .08, 1.25, .03), '#a7402f', { p: [.12, 3.32, 0] });
  for (const s of [-1, 1]) {
    for (let i = 0; i < 6; i++) { b.add(new T.CylinderGeometry(.14, .14, .05, 14), '#b98a5e', { p: [-2.0 + i * .5, 1.55, s * .75], r: [Math.PI / 2, 0, 0] }); b.add(new T.CylinderGeometry(.1, .1, .07, 14), '#ffc45c', { p: [-2.0 + i * .5, 1.55, s * .755], r: [Math.PI / 2, 0, 0], glow: 3.2 }); }
    for (let i = 0; i < 4; i++) b.box(.32, .3, .05, '#ffc45c', { p: [-1.25 + i * .52, 2.35, s * .62], glow: 3 });
    for (let i = 0; i < 2; i++) b.box(.36, .24, .05, '#ffd58a', { p: [-.12 + i * .46, 3.03, s * .52], glow: 2.6 });
    for (let i = 0; i < 9; i++) b.cyl(.018, .018, .3, '#e9dcc8', { p: [-2.45 + i * .42, 2.14, s * .82], seg: 5 }); b.bar([-2.45, 2.28, s * .82], [.95, 2.28, s * .82], .02, '#e9dcc8', { seg: 5 });
    b.add(new T.CapsuleGeometry(.15, .5, 4, 10), '#ee6a3c', { p: [-1.75, 2.42, s * .7], r: [0, 0, Math.PI / 2], s: [1, 1, .9] });
    for (let i = 0; i < 6; i++) { const t = .72 + i * .05; const p = P(t * N, M, s); b.cyl(.018, .018, .32, '#e9dcc8', { p: [p[0], p[1] + .1, p[2] * .95], seg: 5 }); }
  }
  b.box(.05, .26, .8, '#ffd58a', { p: [.68, 3.03, 0], glow: 3 });
  b.cyl(.3, .34, 1.2, '#d8452f', { p: [-.95, 3.28, 0], seg: 22 }); b.cyl(.315, .325, .2, '#fbf4ea', { p: [-.95, 3.45, 0], seg: 22 }); b.cyl(.31, .31, .3, '#23293c', { p: [-.95, 3.85, 0], seg: 22 }); b.cyl(.335, .335, .06, '#3a4258', { p: [-.95, 4.0, 0], seg: 22 });
  b.cyl(.04, .055, 2.4, '#8a5a34', { p: [1.75, 2.6, 0], seg: 8 }); b.bar([1.75, 3.3, -.55], [1.75, 3.3, .55], .03, '#8a5a34'); b.bar([1.75, 3.7, 0], [3.55, 2.0, 0], .012, '#5b4636', { seg: 4 }); b.bar([1.75, 3.7, 0], [.5, 3.35, 0], .012, '#5b4636', { seg: 4 });
  b.ball(.13, '#ffd88a', { p: [1.75, 3.05, .1], det: 2, glow: 5 }); b.ball(.1, '#ffd88a', { p: [3.35, 2.05, 0], det: 2, glow: 5 }); b.ball(.1, '#ffd88a', { p: [-3.3, 1.75, 0], det: 2, glow: 5 });
  for (const [x, z, s, q] of [[1.5, .4, .5, '#c08c5c'], [2.1, -.3, .46, '#a9744a'], [2.05, .32, .4, '#5a8fb8']]) b.add(rbox(s, s, s, .04), q, { p: [x, 1.28 + s / 2, z] });
  for (const s of [-1, 1]) { const p = P(.86 * N, M * .62, s); b.add(new T.TorusGeometry(.09, .028, 6, 14), '#c8b48c', { p: [p[0], p[1], p[2] * 1.03] }); }
  G.add(b.mesh()); G.userData.funnel = new T.Vector3(-.95, 4.1, 0); return G;
}
