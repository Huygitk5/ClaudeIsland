import * as T from 'three';
import { clamp, toy } from '../util.js';
import { H, fixedAt, lakeAt, slope, wet } from '../world/terrain.js';
import { ITEMS, geometry, topOf } from '../items/index.js';
import { starter } from '../items/starter.js';
import { METRICS } from '../data/metrics.js';

const MAX = 900,
  UP = new T.Vector3(0, 1, 0),
  CYCLE = { tree: 1, garden: 1, nature: 1, animal: 1 };
export const free = (x, z) => fixedAt(x, z) > 0.9 && slope(x, z) < 0.75 && H(x, z) > 0.75;
// bản sao để lưu: bỏ trường pop chỉ dùng cho hiệu ứng lúc đặt món
export const plainItems = L => L.map(({ pop, ...i }) => i);

const okItem = i => i && Object.hasOwn(ITEMS, i.k) && isFinite(i.x) && isFinite(i.z);
export const cleanItems = L =>
  (Array.isArray(L) ? L : []).filter(okItem).map(i => ({
    ...i,
    r: +i.r || 0,
    v: (((i.v | 0) % ITEMS[i.k].v) + ITEMS[i.k].v) % ITEMS[i.k].v,
    m: Object.hasOwn(METRICS, i.m) ? i.m : undefined,
  }));
// đọc dữ liệu đã lưu, kể cả định dạng cũ (0.1.x) chỉ có các vật người dùng đặt thêm
export function readItems(st) {
  if (st.v === 2) return cleanItems(st.items);
  return [
    ...starter(H, free),
    ...(st.items || [])
      .filter(okItem)
      .map(i => ({ k: i.k, x: i.x, z: i.z, r: i.r || 0, v: (i.s || 0) % ITEMS[i.k].v, c: 1 })),
  ];
}

export class Editor {
  constructor(scene, land, items, cb) {
    this.land = land;
    this.items = items;
    this.cb = cb;
    this.g = new T.Group();
    scene.add(this.g);
    this.groups = new Map();
    this.anim = [];
    this.lights = [];
    this.smokes = [];
    this.sprays = [];
    this.sparks = [];
    this.tool = null;
    this.sel = null;
    this.undoL = [];
    this.redoL = [];
    this.brush = { t: 'up', r: 2, s: 0.5 };
    this.on = false;
    this.ray = new T.Raycaster();
    this.rot = 0;
    this.next = 0;
    this.size = 1;
    this.t = 0;
    this.force = false;
    this.gm = new T.MeshStandardMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      emissive: '#2fbf6a',
      emissiveIntensity: 0.25,
    });
    // vòng cọ bám theo mặt đất và vòng chọn vật
    this.ring = new T.LineLoop(
      new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(new Float32Array(72 * 3), 3)),
      new T.LineBasicMaterial({ color: '#ffffff', depthTest: false, transparent: true }),
    );
    this.ring.renderOrder = 20;
    this.ring.frustumCulled = false;
    this.ring.visible = false;
    scene.add(this.ring);
    const rg = new T.RingGeometry(0.93, 1, 48);
    rg.rotateX(-Math.PI / 2);
    this.mark = new T.Mesh(
      rg,
      new T.MeshBasicMaterial({ color: '#ffd24d', depthTest: false, transparent: true, opacity: 0.95 }),
    );
    this.mark.renderOrder = 20;
    this.mark.visible = false;
    scene.add(this.mark);
    this.rebuild();
  }
  // ------------------------------------------------ hiển thị: gộp vật cùng loại thành một lần vẽ
  key(i) {
    return i.k + '|' + ((i.v || 0) % ITEMS[i.k].v);
  }
  rebuild() {
    for (const k of this.groups.keys()) this.dirty(k);
    for (const i of this.items) this.dirty(this.key(i));
    this.flush();
  }
  dirty(k) {
    (this.dq ||= new Set()).add(k);
  }
  flush() {
    if (!this.dq) return;
    const by = new Map();
    for (const i of this.items) {
      const k = this.key(i);
      if (this.dq.has(k)) by.has(k) ? by.get(k).push(i) : by.set(k, [i]);
    }
    for (const k of this.dq) {
      const L = by.get(k) || [],
        [n, v] = k.split('|'),
        D = ITEMS[n];
      let G = this.groups.get(k);
      if (!L.length && !G) continue;
      if (!G || G.cap < L.length) {
        if (G) this.kill(G);
        const cap = Math.max(8, Math.ceil(L.length * 1.6));
        G = { cap, D, mesh: this.inst(geometry(n, +v), cap) };
        if (D.part) G.part = this.inst(geometry(n, 0, true), cap);
        this.groups.set(k, G);
      }
      G.list = G.mesh.userData.list = L;
      G.mesh.count = L.length;
      G.mesh.visible = L.length > 0;
      if (G.part) {
        G.part.count = L.length;
        G.part.userData.list = L;
        G.part.visible = L.length > 0;
      }
      L.forEach((i, q) => this.put(G, i, q));
      this.done(G);
    }
    this.dq = null;
    this.anim = [...this.groups.values()].filter(
      G => G.list.length && (G.D.part || G.D.animal || G.D.bob || G.D.float),
    );
    this.emit();
  }
  inst(geo, cap) {
    const m = new T.InstancedMesh(geo, toy(), cap);
    m.castShadow = m.receiveShadow = true;
    m.frustumCulled = false;
    this.g.add(m);
    return m;
  }
  kill(G) {
    for (const m of [G.mesh, G.part])
      if (m) {
        this.g.remove(m);
        m.dispose();
      }
  }
  done(G) {
    for (const m of [G.mesh, G.part])
      if (m) {
        m.instanceMatrix.needsUpdate = true;
        m.boundingSphere = null;
        if (m.instanceColor) m.instanceColor.needsUpdate = true;
      }
  }
  y(i) {
    const h = H(i.x, i.z),
      D = ITEMS[i.k],
      w = D.water ? wet(i.x, i.z) : null;
    return (w !== null ? w + (D.over ? 0.12 : -0.02) : h - 0.04) + (i.y || 0);
  }
  put(G, i, q) {
    const D = G.D,
      t = this.t,
      ph = i.x * 3.1 + i.z * 1.7,
      m = PM,
      e = PE.set(0, i.r, 0),
      p = PP.set(i.x, this.y(i), i.z);
    let s = i.c || 1;
    const s0 = s;
    if (i.pop !== undefined) s *= 1 + Math.pow(2, -9 * i.pop) * Math.sin((i.pop * 9 - 0.75) * 2.1);
    if (D.float) {
      p.y += (D.lift || 0) * s0 + 0.35 + Math.sin(t * 0.7 + ph) * D.float;
      e.y += Math.sin(t * 0.2 + ph) * 0.3;
    }
    if (D.bob && wet(i.x, i.z) !== null) {
      p.y += Math.sin(t * 1.1 + ph) * 0.05;
      e.x = Math.sin(t * 0.9 + ph) * 0.05;
      e.z = Math.sin(t * 0.75 + ph * 1.3) * 0.06;
    }
    if (D.animal) {
      const c = ((t * 0.16 + ph) % 1) + (t * 0.16 + ph < 0 ? 1 : 0),
        hop = c > 0.82 ? Math.abs(Math.sin(((c - 0.82) / 0.18) * Math.PI * 3)) : 0;
      if (!D.bob || wet(i.x, i.z) === null) p.y += hop * 0.07 * s0;
      e.y += Math.sin(t * 0.35 + ph) * (D.cat === 'folk' ? 0.18 : 0.45);
    }
    PQ.setFromEuler(e);
    m.compose(p, PQ, PS.setScalar(s));
    G.mesh.setMatrixAt(q, m);
    if (!G.part) return;
    const o = D.part;
    if (D.gauge) {
      const L = this.cb.level ? this.cb.level(i.m) : { left: 0.7, hue: '#93a4c4' },
        v = clamp(D.inv ? 1 - L.left : L.left);
      PM2.makeScale(D.gauge === 'x' ? Math.max(0.012, v) : 1, D.gauge === 'y' ? Math.max(0.012, v) : 1, 1).setPosition(
        o.off[0],
        o.off[1] + (D.gauge === 'up' ? v * D.travel : 0),
        o.off[2],
      );
      G.part.setColorAt(q, PC.set(L.hue));
    } else {
      const a = -(o.sp ? t * o.sp : this.spin || 0) - ph;
      PM2.makeRotationFromEuler(PE.set(o.tilt || 0, 0, 0));
      o.ax === 'y' ? PM3.makeRotationY(a) : o.ax === 'x' ? PM3.makeRotationX(a) : PM3.makeRotationZ(a);
      PM2.multiply(PM3).setPosition(...o.off);
    }
    m.multiply(PM2);
    G.part.setMatrixAt(q, m);
  }
  step(dt, wind) {
    this.t += dt;
    this.spin = (this.spin || 0) + dt * (0.25 + wind * 3.2);
    let pop = null;
    for (const i of this.items)
      if (i.pop !== undefined) {
        i.pop += dt * 2.4;
        if (i.pop >= 1) delete i.pop;
        (pop ||= new Set()).add(this.key(i));
      }
    for (const G of new Set([...this.anim, ...(pop ? [...pop].map(k => this.groups.get(k)) : [])])) {
      if (!G) continue;
      G.list.forEach((i, q) => this.put(G, i, q));
      this.done(G);
    }
    if (this.painting && !this.hold) this.stroke(dt);
    if (this.dressAt && this.t > this.dressAt) {
      this.dressAt = 0;
      this.dress();
    }
  }
  foot() {
    return this.items
      .filter(i => {
        const D = ITEMS[i.k];
        return !D.lift && ((D.r > 0.55 && D.cat !== 'tree') || D.oval || D.flat);
      })
      .flatMap(i => {
        const D = ITEMS[i.k],
          c = i.c || 1;
        if (!D.oval) return [{ x: i.x, z: i.z, r: D.r * (D.flat ? 1.15 : 0.85) * c }];
        const [a, b] = D.oval,
          n = Math.max(1, Math.round(a / b)),
          L = [];
        for (let q = 0; q < n; q++) {
          const t = n === 1 ? 0 : ((q / (n - 1)) * 2 - 1) * (a - b);
          L.push({ x: i.x + Math.cos(i.r) * t * c, z: i.z - Math.sin(i.r) * t * c, r: b * c * (n === 1 ? a / b : 1) });
        }
        return L;
      });
  }
  dress() {
    this.land.dress(this.foot());
  }
  soon() {
    this.dressAt = this.t + 0.18;
  }
  // đèn, ống khói, vòi nước, pháo hoa cho phần ánh sáng và hạt của cảnh
  emit() {
    const w = (i, o) =>
      new T.Vector3(...o)
        .multiplyScalar(i.c || 1)
        .applyAxisAngle(UP, i.r)
        .add(new T.Vector3(i.x, this.y(i) + (ITEMS[i.k].lift || 0) * (i.c || 1), i.z));
    this.lights = [];
    this.smokes = [];
    this.sprays = [];
    this.sparks = [];
    for (const i of this.items) {
      const D = ITEMS[i.k];
      if (D.light)
        this.lights.push({
          p: w(i, D.light),
          k: D.cat === 'house' ? 1.2 : i.k === 'fire' || i.k === 'volcano' ? 1.3 : 1,
        });
      if (D.smoke) this.smokes.push(w(i, D.smoke));
      if (D.spray) this.sprays.push(w(i, D.spray));
      if (D.spark) this.sparks.push(w(i, [0, 0.7, 0]));
    }
    this.cb.lights && this.cb.lights();
  }
  // các vật có gắn số liệu, kèm vị trí đặt nhãn
  marks() {
    const L = [];
    for (const i of this.items)
      if (i.m) L.push({ i, m: i.m, p: new T.Vector3(i.x, this.y(i) + topOf(i.k) * (i.c || 1), i.z) });
    return L;
  }

  // ------------------------------------------------ hoàn tác và làm lại: chụp lại cả đảo trước mỗi thao tác
  before(ground) {
    return { it: plainItems(this.items), land: ground ? this.land.snap() : null };
  }
  // tag: gộp nhiều lần bấm liên tiếp cùng kiểu (xoay, đổi cỡ, dịch) thành một bước hoàn tác
  commit(b, tag) {
    const n = performance.now();
    if (!(tag && tag === this.tag && n - this.tagAt < 900)) {
      this.undoL.push(b);
      if (this.undoL.length > 40) this.undoL.shift();
    }
    this.tag = tag;
    this.tagAt = n;
    this.redoL.length = 0;
    this.soon();
    this.cb.save();
    this.cb.hist && this.cb.hist();
  }
  swap(from, to) {
    const b = from.pop();
    if (!b) return false;
    to.push(this.before(!!b.land));
    this.tag = null;
    this.select(null);
    this.items.splice(0, this.items.length, ...plainItems(b.it));
    if (b.land) {
      this.land.restore(b.land);
      this.cb.ground();
    }
    this.rebuild();
    this.soon();
    this.cb.save();
    this.cb.hist && this.cb.hist();
    return true;
  }
  undo() {
    return this.swap(this.undoL, this.redoL);
  }
  redo() {
    return this.swap(this.redoL, this.undoL);
  }

  enter() {
    this.on = true;
  }
  leave() {
    this.on = false;
    this.pick(null);
    this.select(null);
    this.setTerrain(false);
    this.setErase(false);
  }
  setTerrain(v) {
    this.terrain = v;
    this.ring.visible = false;
    if (v) {
      this.pick(null);
      this.select(null);
      this.erase = false;
    }
  }
  setErase(v) {
    this.erase = v;
    if (v) {
      this.pick(null);
      this.select(null);
      this.terrain = false;
      this.ring.visible = false;
    }
  }
  ghostGeo() {
    this.ghost.geometry = geometry(this.tool, this.next % ITEMS[this.tool].v);
    this.ghost.scale.setScalar(this.size);
    this.cb.tool && this.cb.tool();
  }
  pick(k) {
    if (this.ghost) {
      this.g.remove(this.ghost);
      this.ghost = null;
    }
    this.tool = k;
    if (k) {
      this.select(null);
      this.terrain = this.erase = false;
      this.ring.visible = false;
      this.size = 1;
      this.cycle = !!CYCLE[ITEMS[k].cat];
      if (!this.cycle) this.next = 0;
      this.ghost = new T.Mesh(geometry(k, this.next % ITEMS[k].v), this.gm);
      this.ghost.visible = false;
      this.ghost.rotation.y = this.rot;
      this.g.add(this.ghost);
    }
    this.cb.tool && this.cb.tool();
  }
  // chỉnh món sắp đặt: xoay, đổi kiểu, đổi cỡ
  tune(a) {
    if (!this.tool) return;
    if (a === 'rl' || a === 'rr') {
      this.rot += ((a === 'rl' ? 1 : -1) * Math.PI) / 12;
      this.ghost.rotation.y = this.rot;
    } else if (a === 'look') {
      this.next++;
      this.cycle = false;
    } else if (a === 'big') this.size = +clamp(this.size * 1.12, 0.4, 3).toFixed(2);
    else if (a === 'small') this.size = +clamp(this.size / 1.12, 0.4, 3).toFixed(2);
    this.ghostGeo();
  }
  why(k, x, z, me) {
    const D = ITEMS[k],
      h = H(x, z),
      w = wet(x, z);
    if (w !== null && !D.water) return 'Món này cần đặt trên đất';
    if (w === null && h >= 0.15 && D.land === false) return 'Món này đặt trên mặt nước';
    if (Math.hypot(x, z) > 40) return 'Xa quá, đặt gần đảo hơn nhé';
    if (D.lift) return null;
    if (fixedAt(x, z) < 0.35 && !(D.water && h < 0) && !D.over) return 'Chỗ này dành cho hải đăng, hồ và bến tàu';
    if (fixedAt(x, z) < 0.5 && x > 2.4 && x < 14.6 && z > 6.4) return 'Chỗ này dành cho bến tàu';
    if (
      !this.force &&
      !D.line &&
      !D.flat &&
      this.items.some(i => {
        const E = ITEMS[i.k];
        return i !== me && !E.line && !E.flat && !E.lift && Math.hypot(i.x - x, i.z - z) < (E.r + D.r) * 0.36;
      })
    )
      return 'Chỗ này đã có đồ. Giữ Shift để đặt chồng lên';
    return null;
  }
  at(cam, nd) {
    this.ray.setFromCamera(nd, cam);
    return this.land.hit(this.ray.ray);
  }
  itemAt(cam, nd, near) {
    this.ray.setFromCamera(nd, cam);
    const L = [];
    for (const G of this.groups.values())
      if (G.list.length) {
        L.push(G.mesh);
        if (G.part) L.push(G.part);
      }
    const h = this.ray.intersectObjects(L, false)[0],
      g = this.land.hit(this.ray.ray, false);
    if (h && !(g && g.distanceTo(this.ray.ray.origin) < h.distance - 0.25)) return h.object.userData.list[h.instanceId];
    // bấm hụt một món nhỏ: lấy món gần nhất quanh chỗ bấm
    if (near && g) {
      let b = null,
        bd = 0.45;
      for (const i of this.items) {
        const d = Math.hypot(i.x - g.x, i.z - g.z);
        if (d < bd) {
          bd = d;
          b = i;
        }
      }
      return b;
    }
    return null;
  }
  add(k, x, z, r, v, c = 1, quiet) {
    if (this.items.length >= MAX) {
      this.cb.say('Đảo đã có ' + MAX + ' món, hãy xóa bớt');
      return null;
    }
    const b = quiet ? null : this.before(),
      i = { k, x: +x.toFixed(2), z: +z.toFixed(2), r: +r.toFixed(2), v: v % ITEMS[k].v, c, pop: 0 };
    this.items.push(i);
    this.dirty(this.key(i));
    this.flush();
    if (b) this.commit(b);
    return i;
  }
  remove(i, quiet) {
    const q = this.items.indexOf(i);
    if (q < 0) return;
    const b = quiet ? null : this.before();
    if (this.sel === i) this.select(null);
    this.items.splice(q, 1);
    this.dirty(this.key(i));
    this.flush();
    if (b) this.commit(b);
  }
  edit(i, o, tag) {
    const b = this.before();
    this.dirty(this.key(i));
    Object.assign(i, o);
    i.r = +i.r.toFixed(2);
    this.dirty(this.key(i));
    this.flush();
    this.place();
    this.commit(b, tag);
  }
  select(i) {
    this.sel = i;
    this.mark.visible = !!i;
    this.mark.material.color.set('#ffd24d');
    this.place();
    this.cb.selected(i);
  }
  place() {
    const i = this.sel;
    if (!i) return;
    const D = ITEMS[i.k];
    this.mark.position.set(i.x, Math.max(this.y(i), 0) + 0.1, i.z);
    this.mark.rotation.y = i.r;
    const c = i.c || 1,
      [a, b] = D.oval || [D.r, D.r];
    this.mark.scale.set((a + 0.15) * c, 1, (b + 0.15) * c);
  }
  act(a) {
    const i = this.sel;
    if (!i) return;
    const c = i.c || 1;
    if (a === 'rl') this.edit(i, { r: i.r + Math.PI / 12 }, 'r');
    else if (a === 'rr') this.edit(i, { r: i.r - Math.PI / 12 }, 'r');
    else if (a === 'big') this.edit(i, { c: +clamp(c * 1.12, 0.4, 3).toFixed(2) }, 'c');
    else if (a === 'small') this.edit(i, { c: +clamp(c / 1.12, 0.4, 3).toFixed(2) }, 'c');
    else if (a === 'up') this.edit(i, { y: +clamp((i.y || 0) + 0.15, -2, 6).toFixed(2) }, 'y');
    else if (a === 'dn') this.edit(i, { y: +clamp((i.y || 0) - 0.15, -2, 6).toFixed(2) }, 'y');
    else if (a === 'look') this.edit(i, { v: ((i.v || 0) + 1) % ITEMS[i.k].v }, 'v');
    else if (a === 'del') this.remove(i);
    else if (a === 'dup') {
      for (let q = 0; q < 24; q++) {
        const w = q * 1.05,
          d = ITEMS[i.k].r * (1.5 + q * 0.1) * c,
          x = i.x + Math.cos(w) * d,
          z = i.z + Math.sin(w) * d;
        if (!this.why(i.k, x, z)) {
          const n = this.add(i.k, x, z, i.r, i.v || 0, c);
          if (n) {
            if (i.y) n.y = i.y;
            this.dirty(this.key(n));
            this.flush();
            this.select(n);
          }
          return;
        }
      }
      this.cb.say('Không còn chỗ trống bên cạnh');
    }
  }
  // dịch từng chút bằng phím mũi tên, theo hướng nhìn
  nudge(dx, dz) {
    const i = this.sel;
    if (!i) return;
    const x = +(i.x + dx).toFixed(2),
      z = +(i.z + dz).toFixed(2),
      f = this.force;
    this.force = true;
    const w = this.why(i.k, x, z, i);
    this.force = f;
    if (w) this.cb.say(w);
    else this.edit(i, { x, z }, 'n');
  }
  // thay cả đảo (mẫu dựng sẵn, đảo đã lưu, dọn đồ), hoàn tác được như mọi thao tác khác
  replace(f, ground = true) {
    const b = this.before(ground);
    this.select(null);
    this.pick(null);
    const L = f(this.land);
    this.items.splice(0, this.items.length, ...cleanItems(L));
    if (ground) this.cb.ground();
    this.rebuild();
    this.commit(b);
  }
  resetAll() {
    this.replace(l => {
      l.reset();
      return starter(H, free);
    });
  }
  clearItems() {
    this.replace(() => [], false);
  }

  // ------------------------------------------------ chuột. Trả về true nếu đã dùng cú nhấn (camera không xoay)
  down(cam, nd) {
    if (this.terrain) {
      const p = this.at(cam, nd);
      if (!p) return false;
      const t = this.brush.t,
        sea = H(p.x, p.z) < 0.2 && lakeAt(p.x, p.z) === null;
      if ((t === 'lake' || t === 'river') && sea) {
        this.cb.say('Chỗ này là biển, hãy bắt đầu trên đất');
        return true;
      }
      this.snap = this.before(true);
      if (t === 'river') {
        this.route = [[p.x, p.z]];
        this.trace();
        return true;
      }
      if (t === 'mount') {
        const e = this.land.mount(p.x, p.z, this.brush.r, this.brush.s, cam.position.x - p.x, cam.position.z - p.z);
        if (e) {
          this.land.restore(this.snap.land);
          this.cb.water();
          this.cb.say(e);
        } else {
          this.finish(this.snap);
          this.cb.say('Đã dựng hồ trên núi và thác. Ctrl+Z để bỏ');
        }
        return true;
      }
      this.painting = p;
      this.ref = t === 'lake' ? (lakeAt(p.x, p.z) ?? H(p.x, p.z) - 0.1) : H(p.x, p.z);
      this.fixedHit = false;
      this.stroke(0.03);
      return true;
    }
    if (this.erase) {
      this.wiped = { b: this.before(), n: 0 };
      this.wipe(cam, nd);
      return true;
    }
    if (this.tool) {
      const p = this.at(cam, nd);
      if (!p) return false;
      const D = ITEMS[this.tool];
      if (!D.line) return false;
      const b = this.before();
      if (!this.placeAt(p, true)) return true;
      this.line = { x: p.x, z: p.z, n: 1, b };
      return true;
    }
    const i = this.itemAt(cam, nd);
    if (!i) return false;
    this.select(i);
    // nhớ khoảng lệch trên màn hình giữa con trỏ và chân vật, để vật không nhảy khi nắm vào mái hay ngọn
    const f = PP.set(i.x, this.y(i), i.z).project(cam);
    this.drag = {
      i,
      x: i.x,
      z: i.z,
      ok: [i.x, i.z],
      ox: f.x - nd.x,
      oy: f.y - nd.y,
      sx: nd.x,
      sy: nd.y,
      moved: false,
      b: this.before(),
    };
    return true;
  }
  wipe(cam, nd) {
    const i = this.itemAt(cam, nd);
    if (i) {
      this.remove(i, true);
      this.wiped.n++;
    }
  }
  move(cam, nd, held) {
    if (this.terrain) {
      const p = this.at(cam, nd);
      this.ringAt(p);
      if (this.painting && p) this.painting = p;
      if (this.route && p && held) {
        const q = this.route[this.route.length - 1];
        if (Math.hypot(q[0] - p.x, q[1] - p.z) > 0.3) {
          this.route.push([p.x, p.z]);
          this.trace();
        }
      }
      return;
    }
    if (this.erase) {
      if (this.wiped && held) this.wipe(cam, nd);
      return;
    }
    if (this.tool) {
      const p = this.at(cam, nd);
      this.ghost.visible = !!p;
      if (!p) return;
      if (this.line && held) {
        this.lineTo(p);
      }
      const w = this.why(this.tool, p.x, p.z),
        D = ITEMS[this.tool];
      this.ghost.position.set(
        p.x,
        this.y({ k: this.tool, x: p.x, z: p.z }) + (D.float ? (D.lift || 0) * this.size + 0.35 : 0),
        p.z,
      );
      this.ghost.rotation.y = this.rot;
      this.gm.emissive.set(w ? '#e8412f' : '#2fbf6a');
      this.gm.emissiveIntensity = w ? 0.8 : 0.22;
      return;
    }
    if (this.drag && held) {
      const d = this.drag,
        i = d.i;
      if (!d.moved && Math.hypot((nd.x - d.sx) * cam.aspect, nd.y - d.sy) < 0.012) return;
      const p = this.at(cam, PN.set(nd.x + d.ox, nd.y + d.oy));
      if (!p || Math.hypot(p.x, p.z) > 40) return;
      d.moved = true;
      i.x = +p.x.toFixed(2);
      i.z = +p.z.toFixed(2);
      d.bad = this.why(i.k, i.x, i.z, i);
      if (!d.bad) d.ok = [i.x, i.z];
      this.mark.material.color.set(d.bad ? '#ff5a45' : '#ffd24d');
      this.dirty(this.key(i));
      this.flush();
      this.place();
    }
  }
  finish(b) {
    this.rebuild();
    this.place();
    this.cb.ground();
    this.commit(b);
  }
  // đường đang kéo cho suối
  trace() {
    if (!this.wire) {
      this.wire = new T.Line(
        new T.BufferGeometry(),
        new T.LineBasicMaterial({ color: '#7fe3ff', depthTest: false, transparent: true }),
      );
      this.wire.renderOrder = 20;
      this.wire.frustumCulled = false;
      this.ring.parent.add(this.wire);
    }
    this.wire.visible = !!this.route;
    if (this.route)
      (this.wire.geometry.setFromPoints(this.route.map(([x, z]) => new T.Vector3(x, Math.max(H(x, z), 0) + 0.15, z))),
        (this.wire.geometry.attributes.position.needsUpdate = true));
  }
  up() {
    if (this.route) {
      const R = this.route,
        s = this.snap;
      this.route = null;
      this.wire.geometry.dispose();
      this.wire.geometry = new T.BufferGeometry();
      this.trace();
      let l = 0;
      for (let i = 1; i < R.length; i++) l += Math.hypot(R[i][0] - R[i - 1][0], R[i][1] - R[i - 1][1]);
      const e = this.land.stream(
        l < 0.9 ? this.land.descend(R[0][0], R[0][1]) : R,
        clamp(this.brush.r * 0.3, 0.3, 1.5),
      );
      if (e) {
        this.land.restore(s.land);
        this.cb.water();
        this.cb.say(e);
      } else this.finish(s);
      return;
    }
    if (this.painting) {
      this.painting = null;
      this.finish(this.snap);
      if (this.fixedHit) this.cb.say('Đất quanh hải đăng, hồ và bến tàu được giữ nguyên');
    }
    if (this.wiped) {
      const w = this.wiped;
      this.wiped = null;
      if (w.n) {
        this.commit(w.b);
        this.cb.say(`Đã xóa ${w.n} món. Ctrl+Z để lấy lại`);
      }
    }
    if (this.drag) {
      const d = this.drag,
        i = d.i;
      this.drag = null;
      if (d.moved) {
        if (d.bad) {
          [i.x, i.z] = d.ok;
          this.cb.say(d.bad);
          this.dirty(this.key(i));
          this.flush();
        }
        this.mark.material.color.set('#ffd24d');
        this.place();
        if (i.x !== d.x || i.z !== d.z) this.commit(d.b);
      }
    }
    if (this.line) {
      const b = this.line.b;
      this.line = null;
      this.commit(b);
    }
  }
  click(cam, nd) {
    if (this.tool && !ITEMS[this.tool].line) {
      const p = this.at(cam, nd);
      if (p) this.placeAt(p);
    } else if (!this.tool && !this.terrain && !this.erase) this.select(this.itemAt(cam, nd, true));
  }
  placeAt(p, line) {
    const w = this.why(this.tool, p.x, p.z);
    if (w) {
      this.cb.say(w);
      return false;
    }
    if (!this.add(this.tool, p.x, p.z, this.rot, this.next, this.size, line)) return false;
    if (!line && this.cycle) {
      this.next++;
      this.ghostGeo();
    }
    return true;
  }
  lineTo(p) {
    const L = ITEMS[this.tool].line * this.size,
      q = this.line;
    for (let g = 0; g < 40; g++) {
      const dx = p.x - q.x,
        dz = p.z - q.z,
        d = Math.hypot(dx, dz);
      if (d < L) return;
      const a = Math.atan2(-dz, dx),
        last = this.items[this.items.length - 1];
      if (q.n === 1 && last && last.k === this.tool) {
        last.r = +a.toFixed(2);
        last.x = +(q.x + ((dx / d) * L) / 2).toFixed(2);
        last.z = +(q.z + ((dz / d) * L) / 2).toFixed(2);
        this.rot = a;
        q.x += (dx / d) * L;
        q.z += (dz / d) * L;
        q.n = 2;
        this.dirty(this.key(last));
        this.flush();
        continue;
      }
      const x = q.x + ((dx / d) * L) / 2,
        z = q.z + ((dz / d) * L) / 2;
      q.x += (dx / d) * L;
      q.z += (dz / d) * L;
      this.rot = a;
      if (!this.why(this.tool, x, z)) this.add(this.tool, x, z, a, this.next, this.size, true);
    }
  }
  ringAt(p) {
    this.ring.visible = !!p;
    if (!p) return;
    const P = this.ring.geometry.attributes.position,
      r = this.brush.r;
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2,
        x = p.x + Math.cos(a) * r,
        z = p.z + Math.sin(a) * r;
      P.setXYZ(i, x, Math.max(H(x, z), 0) + 0.06, z);
    }
    P.needsUpdate = true;
  }
  stroke(dt) {
    const p = this.painting,
      b = this.brush;
    if (this.land.brush(b.t, p.x, p.z, b.r, b.s, dt, this.ref)) this.fixedHit = true;
    this.cb.water();
    this.ringAt(p);
    let n = 0;
    for (const i of this.items)
      if (Math.hypot(i.x - p.x, i.z - p.z) < b.r * 1.6 + 0.6) {
        this.dirty(this.key(i));
        n++;
      }
    if (n) this.flush();
  }
}
const PM = new T.Matrix4(),
  PM2 = new T.Matrix4(),
  PM3 = new T.Matrix4(),
  PE = new T.Euler(),
  PP = new T.Vector3(),
  PQ = new T.Quaternion(),
  PS = new T.Vector3(),
  PC = new T.Color(),
  PN = new T.Vector2();

// ---------------------------------------------------------------- hình đại diện: chụp chính mô hình 3D của từng món
export class Thumbs {
  constructor(R) {
    this.R = R;
    this.c = new Map();
    this.S = new T.Scene();
    this.cam = new T.PerspectiveCamera(24, 1, 0.1, 100);
    const k = new T.DirectionalLight('#fff4e0', 3.1);
    k.position.set(-2.5, 4, 4);
    const f = new T.DirectionalLight('#bcd4ff', 1);
    f.position.set(4, 1, -1);
    this.S.add(k, f, new T.HemisphereLight('#dfeaff', '#8d8a70', 1.5));
    this.m = new T.Mesh(new T.BufferGeometry(), toy());
    this.p = new T.Mesh(new T.BufferGeometry(), toy());
    this.S.add(this.m, this.p);
    this.rt = new T.WebGLRenderTarget(168, 168, { samples: 4 });
  }
  get(k, v = 0) {
    const id = k + v;
    if (this.c.has(id)) return this.c.get(id);
    const D = ITEMS[k],
      N = 168,
      R = this.R,
      lo = D.float ? -99 : D.water ? -0.35 : -0.05,
      g = geometry(k, v).clone(),
      P = g.attributes.position;
    for (let i = 0; i < P.count; i++) if (P.getY(i) < lo) P.setY(i, lo);
    /* giấu phần móng chìm dưới đất */ this.m.geometry = g;
    g.computeBoundingBox();
    const b = g.boundingBox.clone();
    this.p.visible = !!D.part;
    if (D.part) {
      this.p.geometry = geometry(k, 0, true);
      this.p.position.set(...D.part.off);
      this.p.geometry.computeBoundingBox();
      b.union(this.p.geometry.boundingBox.clone().translate(this.p.position));
    }
    if (!D.float) b.min.y = Math.max(b.min.y, -0.12);
    const c = b.getCenter(new T.Vector3()),
      s = b.getSize(new T.Vector3()),
      r = Math.max(s.y * 0.56, Math.hypot(s.x, s.z) * 0.46, 0.18),
      d = r / Math.sin((12 * Math.PI) / 180);
    this.cam.position.set(c.x + d * 0.5, c.y + d * 0.36, c.z + d * 0.8);
    this.cam.lookAt(c);
    const buf = new Uint8Array(N * N * 4),
      old = R.getRenderTarget(),
      ca = R.getClearAlpha(),
      cc = R.getClearColor(new T.Color());
    R.setClearColor(0, 0);
    R.setRenderTarget(this.rt);
    R.clear();
    R.render(this.S, this.cam);
    R.readRenderTargetPixels(this.rt, 0, 0, N, N, buf);
    R.setRenderTarget(old);
    R.setClearColor(cc, ca);
    const cv = document.createElement('canvas');
    cv.width = cv.height = N;
    const x = cv.getContext('2d'),
      im = x.createImageData(N, N);
    for (let j = 0; j < N; j++)
      for (let i = 0; i < N; i++) {
        const a = ((N - 1 - j) * N + i) * 4,
          q = (j * N + i) * 4,
          al = buf[a + 3];
        for (let e = 0; e < 3; e++) im.data[q + e] = al ? 255 * Math.pow(Math.min(1, buf[a + e] / al), 1 / 2.2) : 0;
        im.data[q + 3] = al;
      }
    x.putImageData(im, 0, 0);
    g.dispose();
    const u = cv.toDataURL('image/png');
    this.c.set(id, u);
    return u;
  }
}
