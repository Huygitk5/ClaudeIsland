// Mức dùng Claude hiện trên đảo: đèn hải đăng, nước hồ, con tàu, robot.
// Chỉ chỗ nào được gắn số liệu mới đổi theo, còn lại giữ dáng đẹp nhất.
import { read } from '../data/Metrics.js';
import { U, mix } from '../Util.js';
import { LAKE } from './Terrain.js';

export function createGauges(app) {
  const { st, world } = app;
  const { falls, lake, ship, sea, robot, lights, lighthouse } = world;
  const now = {}; // mức đang hiện, đuổi dần theo mức thật

  function level(place, whenFree) {
    const map = st.set.mt || {};
    const r = map[place] ? read(app.usage, map[place]) : null;
    return r && r.ok ? r : { left: whenFree, lv: '' };
  }
  const ease = (name, to, k) => (now[name] = mix(now[name] ?? to, to, k));

  return {
    now,
    step({ lit, blend }) {
      const t = U.uTime.value;
      const lamp = level('light', 1);
      const light = ease('light', lamp.left, blend);
      const water = ease('lake', level('lake', 1).left, blend);

      const blink = lamp.lv === 'r' ? (Math.sin(t * 7) > -0.2 ? 1 : 0.15) : 1;
      const power = (0.2 + 0.8 * light) * blink;
      lighthouse.shine(mix(0.9, 1.0 + 3.2 * power, Math.max(lit, 0.12)), power * mix(0.1, 0.85, lit));
      lights.tower.userData.k = power;
      lights.lamps[0].c.set('#ff9a3c').multiplyScalar(1.5 * power);
      lights.glow(lit);

      const size = mix(0.42, 1, Math.sqrt(water));
      lake.position.y = LAKE.y - (1 - water) * 0.5;
      lake.scale.set(LAKE.rx * 0.97 * size, 1, LAKE.rz * 0.97 * size);
      falls.userData.wu.uFlow.value = water < 0.04 ? 0 : 0.15 + water * 0.85;

      // tàu càng xa thì còn càng nhiều
      const s = Math.pow(ease('ship', level('ship', 0.16).left, blend), 0.9);
      ship.position.set(mix(16.9, 27, s), Math.sin(t * 0.9) * 0.06, mix(4.9, -48, s));
      ship.rotation.set(Math.sin(t * 0.8) * 0.018, Math.PI + mix(0.32, 0.75, s), Math.sin(t * 0.63) * 0.014);
      sea.userData.u.uShip.value.set(ship.position.x, ship.position.z, ship.rotation.y);
      lights.ship.position.set(ship.position.x - 1, 3.2, ship.position.z + 2.4);
      lights.lamps[4].p.set(ship.position.x, 2.8, ship.position.z + 1);

      const { usage } = app;
      const five = usage && usage.five;
      robot.userData.set(five && five.left <= 2 ? 'sleep' : usage && usage.running ? 'work' : 'fish');
    },
  };
}
