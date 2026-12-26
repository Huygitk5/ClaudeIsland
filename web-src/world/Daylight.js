// Bầu trời và ánh sáng theo giờ, thời tiết.
import * as T from 'three';
import { fx } from '../data/Weather.js';
import { U, clamp, mix, smooth } from '../Util.js';
import { E, palette } from './Environment.js';

const HOUR = 36e5;
const DAY = 864e5;
// xem thử thời tiết: [mã thời tiết, mây %, gió km/h]
const DEMO = {
  rain: [65, 95, 26],
  storm: [97, 100, 40],
  snow: [75, 90, 12],
  fog: [45, 70, 4],
  clear: [0, 0, 8],
  cloud: [3, 95, 14],
};

const tint = new T.Color();
const grey = (c, k, m = 1) => {
  const l = c.r * 0.3 + c.g * 0.55 + c.b * 0.15;
  return c.lerp(tint.setRGB(l * 0.86 * m, l * 0.95 * m, l * 1.08 * m), k);
};

export function createDaylight(app) {
  const { view, world, place, st } = app;
  const { cam, ctl, bloom } = view;
  const { sky, clouds, sea, falls, puffs, rain, snow } = world;
  const { key, hemi, fill } = world.lights;
  const env = { cloud: 0.4, rain: 0, snow: 0, fog: 0, wind: 0.25, night: 0, el: 30, lit: 0, blend: 1 };
  let first = true;
  let flash = 0;
  let nextBolt = 4;

  // ngày đang xem: lúc bắt đầu, mặt trời mọc, mặt trời lặn
  function dayOf(t) {
    const { wx } = place;
    const known = wx && wx.days.find(d => t >= d.t && t < d.t + DAY);
    if (known) return known;
    const off = wx ? wx.off * 1000 : -new Date().getTimezoneOffset() * 6e4;
    const z = Math.floor((t + off) / DAY) * DAY - off;
    return { t: z, sr: z + 6 * HOUR, ss: z + 18 * HOUR };
  }

  function wanted() {
    const demo = DEMO[st.set.demoWx];
    if (demo) return fx(...demo);
    const w = place.at();
    return w ? fx(w.code, w.cloud, w.wind) : fx(1, 25, 8);
  }

  function lightning(dt) {
    if ((env.rain > 0.7 && (place.at() || {}).code >= 95) || st.set.demoWx === 'storm') {
      nextBolt -= dt;
      if (nextBolt < 0) {
        flash = 1;
        nextBolt = 3 + Math.random() * 7;
      }
    }
    flash = flash > 0.02 ? flash * Math.exp(-dt * 7) : 0;
  }

  function apply(dt) {
    const t = place.now();
    const day = dayOf(t);
    const f = wanted();
    // nền desktop chưa hiện ra (ảnh tĩnh còn che): vào thẳng thời tiết thật, không để mây kéo tới từ từ
    const k = first || (app.desktop && app.drawn >= 0) ? 1 : 1 - Math.exp(-dt * 1.2);
    first = false;
    for (const n of ['cloud', 'rain', 'snow', 'fog', 'wind']) env[n] = mix(env[n], f[n], k);

    // độ cao (el, độ) và hướng (az) của mặt trời
    const q = (t - day.sr) / (day.ss - day.sr);
    let el;
    let az;
    if (q >= 0 && q <= 1) {
      el = Math.sin(q * Math.PI) * 58;
      az = mix(0.44, -0.44, q);
    } else {
      const h = q < 0 ? (day.sr - t) / HOUR : (t - day.ss) / HOUR;
      el = -Math.min(35, h * 13);
      az = q < 0 ? 0.44 : -0.44;
    }
    env.el = el;
    const p = palette(el);
    const c = env.cloud;
    const ov = smooth(0.55, 1, c) * (1 - env.snow * 0.3); // trời u ám
    const dark = 1 - 0.38 * env.rain - (f.thunder ? 0.16 : 0);

    const e = (el * Math.PI) / 180;
    E.uSun.value.set(Math.sin(az) * Math.cos(e), Math.sin(e), -Math.cos(az) * Math.cos(e)).normalize();
    const moon = clamp((q < 0 ? (t - day.sr) / HOUR + 11 : (t - day.ss) / HOUR) / 12.5);
    E.uMoon.value.set(Math.sin(mix(0.2, 0.35, moon)), 0.105 + Math.sin(moon * Math.PI) * 0.035, -0.92).normalize();

    env.night = smooth(5, -4, el);
    const lit = Math.max(env.night, ov * env.rain * 0.55, env.fog * 0.3);
    U.uNight.value = lit;
    bloom.threshold = mix(1.5, 0.92, smooth(0, 0.5, lit));
    U.uWind.value = 0.15 + env.wind * 2.2;
    U.uSnow.value = mix(U.uSnow.value, f.snow ? 1 : 0, k * 0.3 + (k === 1 ? 0.7 : 0));

    const zen = grey(p[1].clone(), ov * 0.82, dark);
    const hor = grey(p[2].clone(), ov * 0.74, dark);
    if (env.fog > 0.02) zen.lerp(hor, env.fog * 0.7);
    E.uZen.value.copy(zen);
    E.uHor.value.copy(hor);
    E.uGlow.value.copy(p[3]);
    E.uGlowK.value = p[4] * (1 - ov * 0.85) * (1 - env.fog * 0.6);
    E.uSunC.value.copy(p[5]).multiplyScalar((1 - ov * 0.96) * smooth(-7, -1, el));
    E.uMoonC.value.set('#e6ecff').multiplyScalar((1 - ov * 0.8) * Math.max(0.001, smooth(1, -7, el)));
    E.uLit.value.copy(grey(p[10].clone(), ov * 0.7, dark * mix(1, 0.84, ov)));
    E.uShade.value.copy(grey(p[11].clone(), ov * 0.6, dark));
    E.uFog.value = env.fog * 0.85;
    E.uFlash.value = flash;

    const kx = el > -4 ? mix(-0.95, 0.95, clamp((az + 0.44) / 0.88)) : 0.8;
    const ky = mix(0.62, 1.5, smooth(0, 45, el));
    E.uKey.value.set(kx, ky, 0.8).normalize();
    key.position.copy(key.target.position).addScaledVector(E.uKey.value, 42);
    key.color.copy(p[5]);
    key.intensity = p[6] * (1 - ov * 0.72) * (1 - env.fog * 0.5) + flash * 5;
    hemi.color.copy(grey(p[7].clone(), ov * 0.5));
    hemi.groundColor.copy(p[8]);
    // nhìn từ phía sau đảo thì có thêm đèn phụ theo máy quay, để mặt khuất nắng không bị tối
    const eye = cam.position;
    const back = smooth(0.35, -0.6, Math.cos(Math.atan2(eye.x - ctl.target.x, eye.z - ctl.target.z)));
    fill.position.set(eye.x, 26, eye.z);
    fill.color.copy(p[5]);
    fill.intensity = key.intensity * 0.5 * back;
    // đang xây ban đêm thì sáng hơn cho dễ nhìn
    hemi.intensity = p[9] * (1.05 + ov * 0.28) * dark * (app.isle.on ? 1 + 0.7 * env.night : 1);

    const amb = p[12].clone().multiplyScalar(mix(1, 0.8, env.night) * mix(1, 0.8, ov) * dark);
    grey(amb, ov * 0.4);
    amb.addScalar(flash * 0.4);
    sea.userData.u.uAmb.value.copy(amb);
    falls.userData.lu.uAmb.value.copy(amb).multiplyScalar(1.05);
    puffs.userData.u.uAmb.value.copy(amb).lerp(tint.set('#fff'), 0.25);
    rain.userData.u.uAmb.value.copy(amb);

    sky.userData.u.uStar.value = smooth(-2, -9, el) * (1 - smooth(0.35, 0.9, c)) * (1 - env.fog);
    sky.userData.u.uPhase.value = ((t / DAY - 10962.76) / 29.530588) % 1;
    clouds.userData.u.uCover.value = 0.06 + c * 0.98;
    sea.userData.u.uWave.value = env.wind;
    rain.userData.u.uAmt.value = env.rain;
    rain.visible = env.rain > 0.02;
    snow.userData.u.uAmt.value = env.snow;
    snow.visible = env.snow > 0.02;

    env.lit = lit;
    env.blend = k;
  }

  return {
    env,
    step(dt) {
      lightning(dt);
      apply(dt);
      clouds.userData.u.uDrift.value += dt * (0.25 + env.wind * 2.2);
    },
  };
}
