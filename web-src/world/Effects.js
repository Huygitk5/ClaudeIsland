// Khói, bọt nước, tia nước và pháo hoa: các hạt nhỏ phun ra mỗi khung hình.
const rand = (a = 1) => Math.random() * a;
const oneOf = L => L[(Math.random() * L.length) | 0];
const FIREWORKS = [
  [2.2, 0.7, 0.5],
  [2, 1.6, 0.5],
  [0.6, 1.8, 2.2],
  [2, 0.8, 1.8],
  [0.8, 2.1, 0.9],
];
const FOAM = [0.95, 1, 1.05];

export function createEffects(app) {
  const { theme, world, isle } = app;
  const { env } = app.daylight;
  const { waters, ship } = world;
  const { spawn, step } = world.puffs.userData;
  const holiday = theme === 'tet' || theme === 'newyear';
  // giây còn lại tới lần phun kế tiếp
  const wait = { lake: 0, smoke: 0, holiday: 2, sparks: 1 };
  let falls = 0;

  function boom(x, y, z) {
    const c = FIREWORKS[(Math.random() * 5) | 0];
    for (let i = 0; i < 46; i++) {
      const a = i * 2.4;
      const e = Math.acos(1 - (2 * (i + 0.5)) / 46);
      const v = 4 + Math.random();
      spawn({
        x,
        y,
        z,
        vx: Math.sin(e) * Math.cos(a) * v,
        vy: Math.cos(e) * v,
        vz: Math.sin(e) * Math.sin(a) * v,
        g: 1.8,
        life: 1.5 + rand(0.5),
        s0: 0.16,
        s1: 0.05,
        a: 1,
        c,
      });
    }
  }

  // chân thác của hồ có sẵn
  function lakeFoam(dt) {
    wait.lake -= dt;
    if (wait.lake >= 0 || app.gauges.now.lake <= 0.04) return;
    wait.lake = 0.035;
    const s = (Math.random() - 0.5) * 1.7;
    spawn({
      x: 8.6 + s,
      y: 0.06,
      z: 1.25 + rand(0.4),
      vx: s * 0.5,
      vy: 0.5 + rand(0.6),
      vz: 0.5 + rand(0.5),
      g: 1.1,
      life: 0.9 + rand(0.5),
      s0: 0.1,
      s1: 0.36,
      a: 0.5,
      c: FOAM,
    });
  }

  // chân các thác người dùng tạo
  function fallsFoam(dt) {
    if (!waters.foam.length) return;
    falls += dt * Math.min(70, waters.foam.length * 16);
    while (falls > 1) {
      falls--;
      const f = oneOf(waters.foam);
      const s = (Math.random() - 0.5) * 2 * f.w;
      const k = Math.min(1.3, 0.55 + f.h * 0.18);
      spawn({
        x: f.x - f.dz * s,
        y: f.y + 0.04,
        z: f.z + f.dx * s,
        vx: f.dx * 0.5 - f.dz * s * 0.4,
        vy: (0.4 + rand(0.6)) * k,
        vz: f.dz * 0.5 + f.dx * s * 0.4,
        g: 1.1,
        life: 0.8 + rand(0.5),
        s0: 0.09,
        s1: 0.32 * k,
        a: 0.5,
        c: FOAM,
      });
    }
  }

  function smoke(dt) {
    wait.smoke -= dt;
    if (wait.smoke >= 0) return;
    wait.smoke = 0.3;
    const vx = -0.35 - env.wind * 2.4;
    for (const { x, y, z } of isle.smokes.slice(0, 8)) {
      spawn({ x, y, z, vx, vy: 0.75, life: 3.4, s0: 0.13, s1: 0.62, a: 0.38, c: [0.9, 0.9, 0.95] });
    }
    const { x, y, z } = ship.userData.funnel.clone().applyMatrix4(ship.matrixWorld);
    spawn({ x, y, z, vx: vx * 1.2 + 0.5, vy: 0.95, life: 3.6, s0: 0.2, s1: 0.85, a: 0.6, c: [1, 1, 1] });
  }

  function fountains(dt) {
    for (const { x, y, z } of isle.sprays.slice(0, 4)) {
      if (Math.random() >= dt * 26) continue;
      const a = rand(6.28);
      spawn({
        x,
        y,
        z,
        vx: Math.cos(a) * 0.5,
        vy: 1.1,
        vz: Math.sin(a) * 0.5,
        g: 3,
        life: 0.75,
        s0: 0.05,
        s1: 0.1,
        a: 0.8,
        c: [0.9, 1, 1.1],
      });
    }
  }

  function fireworks(dt) {
    if (holiday && env.night > 0.8 && env.rain < 0.1) {
      wait.holiday -= dt;
      if (wait.holiday < 0) {
        wait.holiday = 1.2 + rand(3);
        boom(-12 + rand(28), 11 + rand(6), -14);
      }
    }
    // dàn pháo hoa người dùng đặt trên đảo
    if (isle.sparks.length && env.night > 0.5 && env.rain < 0.2 && !isle.on) {
      wait.sparks -= dt;
      if (wait.sparks < 0) {
        wait.sparks = 2.5 + rand(4);
        const p = oneOf(isle.sparks);
        boom(p.x + rand(2) - 1, p.y + 7 + rand(2), p.z);
      }
    }
  }

  return {
    // bắn mừng khi phiên 5 giờ vừa được đặt lại
    party() {
      for (let k = 0; k < 6; k++) setTimeout(() => boom(-6 + rand(18), 12 + rand(5), -8), k * 450);
    },
    step(dt) {
      lakeFoam(dt);
      fallsFoam(dt);
      smoke(dt);
      fountains(dt);
      fireworks(dt);
      step(dt);
    },
  };
}
