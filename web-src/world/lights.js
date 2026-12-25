// Đèn của cảnh: mặt trời/mặt trăng, ánh trời, và các đèn vàng ban đêm.
import * as T from 'three';

const POOL = 6;

export function createLights(scene, lampAt) {
  const key = new T.DirectionalLight('#fff', 3);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -22, right: 22, top: 17, bottom: -14, near: 1, far: 90 });
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.05;
  key.shadow.radius = 3;
  key.target.position.set(1, 1, 0);
  const hemi = new T.HemisphereLight('#fff', '#888', 1.2);
  const fill = new T.DirectionalLight('#dfe8ff', 0);
  scene.add(key, key.target, hemi, fill);

  const points = [];
  const point = (p, color, strength, reach) => {
    const l = new T.PointLight(color, 0, reach, 1.7);
    l.position.copy(p);
    l.userData.i = strength;
    scene.add(l);
    points.push(l);
    return l;
  };
  const tower = point(lampAt.clone().add(new T.Vector3(0, 0.1, 0)), '#ffc873', 38, 20);
  const pool = Array.from({ length: POOL }, () => point(new T.Vector3(0, -9, 0), '#ffb95e', 0, 8));
  point(new T.Vector3(6.7, 2.6, 7.4), '#ffb95e', 9, 9); // bến tàu
  const ship = point(new T.Vector3(), '#ffc06a', 9, 9);

  // năm nguồn sáng in bóng xuống mặt biển
  const warm = k => new T.Color('#ff9a3c').multiplyScalar(k);
  const lamps = [
    { p: lampAt, c: warm(1.5) },
    { p: new T.Vector3(-5.6, 2.6, 1.4), c: warm(0.8) },
    { p: new T.Vector3(6.75, 2.2, 7.45), c: warm(0.9) },
    { p: new T.Vector3(13.7, 2.1, 7.2), c: warm(0.8) },
    { p: new T.Vector3(), c: warm(1.1) },
  ];

  return {
    key,
    hemi,
    fill,
    tower,
    ship,
    lamps,
    // sáng dần khi trời tối: lit từ 0 tới 1
    glow(lit) {
      for (const l of points) l.intensity = l.userData.i * lit * (l.userData.k ?? 1);
    },
    // chia 6 đèn thật cho các nguồn sáng rải đều trên đảo (nhiều đèn hơn thì phần còn lại chỉ phát sáng, không hắt sáng)
    spread(sources) {
      const got = [];
      if (sources.length) {
        got.push(sources.reduce((a, b) => (b.k > a.k ? b : a)));
        while (got.length < Math.min(POOL, sources.length)) {
          let best = null;
          let far = -1;
          for (const l of sources) {
            const d = Math.min(...got.map(g => g.p.distanceToSquared(l.p))) * l.k;
            if (d > far) {
              far = d;
              best = l;
            }
          }
          got.push(best);
        }
      }
      pool.forEach((l, i) => {
        const g = got[i];
        l.userData.i = g ? 6 * g.k : 0;
        if (g) l.position.copy(g.p);
      });
      if (got[0]) lamps[1].p.copy(got[0].p);
    },
  };
}
