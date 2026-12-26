// Các chỗ hiện số liệu: bốn chỗ có sẵn trên đảo và những món được gắn số liệu.
import * as T from 'three';
import { ITEMS } from '../items/ItemCatalog.js';
import { LAKE } from './Terrain.js';

export function createSpots(app) {
  const { st, view, world, isle } = app;
  const { robot, ship, lake, lampAt } = world;
  const ray = new T.Raycaster();
  const tmp = new T.Vector3();
  const anchors = {
    light: lampAt.clone().add(new T.Vector3(0.7, 1.7, 0)),
    lake: new T.Vector3(LAKE.x, LAKE.y + 1.1, LAKE.z - 1.6),
    robot: new T.Vector3(4.25, 3.35, 9.0),
    ship: new T.Vector3(),
  };

  const ids = new WeakMap();
  let count = 0;
  const idOf = item => {
    if (!ids.has(item)) ids.set(item, ++count);
    return 'i' + ids.get(item);
  };
  const marks = () => isle.marks().map(({ i, m, p }) => ({ id: idOf(i), i, m, p }));

  // con trỏ có đang chỉ thẳng vào món cao tới nhãn q.p không
  function hits(q) {
    const r = ITEMS[q.i.k].r * (q.i.c || 1);
    for (let y = isle.y(q.i) + r * 0.5; y < q.p.y; y += r * 0.7) {
      if (ray.ray.distanceSqToPoint(tmp.set(q.i.x, y, q.i.z)) < r * r * 0.5) return true;
    }
    return false;
  }

  return {
    robotHead: anchors.robot,
    // chỗ hiện số liệu nằm dưới con trỏ, hoặc null
    pick(e) {
      ray.setFromCamera(view.pointer(e), view.cam);
      const mark = marks().find(hits);
      if (mark) return mark.id;
      if (ray.intersectObject(robot, true).length) return 'robot';
      if (ray.intersectObject(ship, true).length) return 'ship';
      const { mesh, light } = world.landmarks;
      const h = ray.intersectObjects([mesh, lake])[0];
      if (!h) return null;
      if (h.object === lake) return 'lake';
      return Math.hypot(h.point.x - light.x, h.point.z - light.z) < 1.3 && h.point.y > light.y ? 'light' : null;
    },
    // vị trí trên màn hình của mọi nhãn số liệu
    labels() {
      anchors.ship.copy(ship.position).y += 5.3;
      const map = st.set.mt || {};
      const L = [];
      for (const k in anchors) {
        const m = map[k] || (app.desktop && k === 'robot' ? 'status' : ''); // trên nền desktop robot lúc nào cũng nói
        if (!m) continue;
        const [x, y, ok] = view.toScreen(anchors[k]);
        L.push({ id: k, m, x, y, ok, side: k === 'light' });
      }
      for (const q of marks()) {
        const [x, y, ok] = view.toScreen(q.p);
        L.push({ id: q.id, m: q.m, x, y, ok });
      }
      return L;
    },
    // vị trí trên màn hình của món đang chọn, cho thanh công cụ
    selected: () => (isle.sel ? view.toScreen(tmp.set(isle.sel.x, isle.y(isle.sel), isle.sel.z)) : null),
  };
}
