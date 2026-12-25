// Lăn chuột: phóng vào đúng chỗ con trỏ đang chỉ. Thu phóng cả máy quay lẫn tâm xoay quanh điểm đó
// nên nó đứng yên dưới con trỏ, và xoay sau đó cũng xoay quanh chỗ vừa phóng tới.
import * as T from 'three';
import { clamp } from '../Util.js';

export function createZoom(app) {
  const { view, world, isle } = app;
  const { canvas, cam, ctl } = view;
  const ray = new T.Raycaster();
  const anchor = new T.Vector3(); // điểm đứng yên khi phóng
  const before = new T.Vector3();
  let aimed = null; // chỗ con trỏ lúc tìm điểm đó
  let left = 0; // phần còn phải phóng, chia ra nhiều khung hình cho mượt

  function aim(e) {
    ray.setFromCamera(view.pointer(e), cam);
    const { origin, direction } = ray.ray;
    const solid = [world.landmarks.mesh, world.robot, world.ship];
    for (const g of isle.groups.values()) if (g.list.length) solid.push(g.mesh);
    const h = ray.intersectObjects(solid, true)[0];
    const ground = world.land.hit(ray.ray);
    let d = Math.min(h ? h.distance : 1e9, ground ? ground.distanceTo(origin) : 1e9);
    if (d > 1e8 && direction.y < -0.01) d = -origin.y / direction.y; // biển
    // trời, núi xa: lấy một điểm vừa tầm trên hướng nhìn
    ray.ray.at(Math.min(d, cam.position.distanceTo(ctl.target) * 1.5), anchor);
  }

  function zoomBy(f) {
    const t = ctl.target;
    const r = cam.position.distanceTo(t);
    const n = clamp(r * f, ctl.minDistance, ctl.maxDistance);
    const k = n / r;
    if (Math.abs(k - 1) < 1e-5) {
      left = 0;
      return;
    }
    cam.position.sub(anchor).multiplyScalar(k).add(anchor);
    t.sub(anchor).multiplyScalar(k).add(anchor);
    before.copy(t);
    // thu nhỏ dần thì đưa đảo về giữa
    if (k > 1) t.lerp(view.home, 1 - Math.pow(1 - clamp((n - r) / (ctl.maxDistance - r)), 2));
    t.set(clamp(t.x, -20, 22), clamp(t.y, 1, 9), clamp(t.z, -17, 17));
    cam.position.add(before.subVectors(t, before));
  }

  function wheel(e) {
    e.preventDefault();
    e.stopImmediatePropagation();
    app.idle = 0;
    if (!aimed || Math.hypot(e.clientX - aimed[0], e.clientY - aimed[1]) > 3 || !left) {
      aim(e);
      aimed = [e.clientX, e.clientY];
    }
    const unit = e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 100 : 1; // theo dòng, theo trang, theo điểm ảnh
    const d = clamp(e.deltaY * unit * (e.ctrlKey ? 10 : 1), -400, 400);
    left = clamp(left + d * 0.0008, -1.2, 1.2);
  }
  // cả dải kéo cửa sổ ở mép trên
  for (const el of [canvas, document.getElementById('drag')]) {
    el.addEventListener('wheel', wheel, { capture: true, passive: false });
  }

  return {
    stop() {
      left = 0;
    },
    step(dt) {
      if (!left) return;
      const d = Math.abs(left) < 0.002 ? left : left * (1 - Math.exp(-dt * 14));
      left -= d;
      zoomBy(Math.exp(d));
    },
  };
}
