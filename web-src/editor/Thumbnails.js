// Ảnh đại diện trong lưới món: chụp chính mô hình 3D của từng món.
import * as T from 'three';
import { ITEMS, geometry } from '../items/ItemCatalog.js';
import { toy } from '../Util.js';

export class Thumbnails {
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
    // giấu phần móng chìm dưới đất
    for (let i = 0; i < P.count; i++) if (P.getY(i) < lo) P.setY(i, lo);
    this.m.geometry = g;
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
