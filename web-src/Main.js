// Khởi động đảo: dựng các phần, nối chúng lại qua đối tượng app, rồi chạy vòng vẽ.
import { ITEMS } from './items/ItemCatalog.js';
import { read } from './data/Metrics.js';
import { createPlace } from './data/Place.js';
import { Editor, readItems } from './editor/Editor.js';
import { createSaves } from './editor/SavedIslands.js';
import { TEMPLATES } from './editor/IslandTemplates.js';
import { boot, hosted, on, send } from './Host.js';
import { createDesktopPointer } from './input/DesktopPointer.js';
import { createKeys } from './input/Keyboard.js';
import { createPointer } from './input/Pointer.js';
import { createZoom } from './input/Zoom.js';
import { createStore } from './Store.js';
import { createApi } from './ui/UiApi.js';
import { MainScreen } from './ui/MainScreen.js';
import { U } from './Util.js';
import { createDaylight } from './world/Daylight.js';
import { createEffects } from './world/Effects.js';
import { createGauges } from './world/Gauges.js';
import { createSpots } from './world/Spots.js';
import { createView } from './world/View.js';
import { createWorld } from './world/World.js';

const MINUTE = 6e4;
const DESKTOP = new URLSearchParams(location.search).has('desktop'); // làm nền desktop: chỉ có cảnh và một bảng tổng kết

function autoTheme(d) {
  const m = d.getMonth() + 1;
  const n = d.getDate();
  if (m === 12 && n >= 20 && n <= 26) return 'noel';
  if ((m === 12 && n === 31) || (m === 1 && n <= 2)) return 'newyear';
  return '';
}
function pickTheme(wanted) {
  if (window.__manual === 'plain' || wanted === 'none') return '';
  return wanted || autoTheme(new Date());
}

// mở bằng trình duyệt thường, không có app Windows
function demoUsage() {
  const t = Date.now();
  return {
    five: { left: 62, resetAt: t + 157 * MINUTE },
    week: { left: 68, resetAt: t + 51 * 60 * MINUTE },
    running: false,
    okAt: t,
    source: 'Số liệu mẫu',
    sample: true,
  };
}

// các việc món trên đảo cần báo ra ngoài; bảng có thể chưa dựng xong lúc đảo mới mở
function createIsle(app, old) {
  const { land, lights } = app.world;
  const dock = () => app.hud && app.hud.dock;
  return new Editor(app.view.scene, land, readItems(old), {
    save: app.keep,
    level: m => read(app.usage, m),
    say: m => app.hud && app.hud.toast(m),
    tool: () => dock() && dock().toolbar.showTool(),
    selected: i => dock() && dock().toolbar.showSelected(i),
    hist: () => dock() && dock().updateHistory(),
    lights: () => app.isle && lights.spread(app.isle.lights),
    water: () => app.world.refreshWater(),
    ground: () => app.world.refreshGround(),
  });
}

// tin từ app Windows
function listen(app) {
  const { api, hud, view, place, st } = app;
  on('usage', m => {
    const was = app.usage;
    app.usage = m;
    if (was && was.five && m.five && m.five.left > was.five.left + 15) app.effects.party();
    hud.update();
  });
  on('history', m => {
    api.hist = m.rows || [];
    hud.settings.historyChanged();
  });
  on('host', m => {
    const was = app.low();
    api.host = m;
    if (app.low() !== was) view.resize();
    api.topmost = !!m.topmost;
    api.autostart = !!m.autostart;
    hud.settings.hostChanged();
  });
  on('visible', m => {
    app.visible = m.value;
    if (app.visible) {
      if (app.desktop) {
        place.loadWeather();
        announce(app);
      } else if (Date.now() - place.locatedAt > 10 * MINUTE) place.locate();
      return;
    }
    if (st.set.demoWx) {
      st.set.demoWx = '';
      app.keep();
      hud.update();
      hud.settings.hostChanged();
    }
    app.flush();
    view.slim();
  });
  on('focus', m => {
    app.focus = m.value;
  });
  on('full', m => {
    app.full = !!m.value;
    hud.fullState(app.full);
  });
  on('import', m => app.saves.importIsle(m.data));
  on('toast', m => hud.toast(m.text));
  on('open', m => {
    if (m.what === 'set') hud.settings.open();
  });
  document.addEventListener('fullscreenchange', () => hud.fullState(!!document.fullscreenElement));
}

function createFrame(app) {
  const { view, world, isle, daylight, gauges } = app;
  const { env } = daylight;
  const { cam, ctl } = view;
  // để yên thì cảnh đung đưa nhẹ quanh chỗ đang nhìn; phóng gần thì đứng yên để ngắm
  function sway(t, dt) {
    if (app.idle <= 6 || isle.on) return;
    const far = Math.min(1, Math.max(0, (cam.position.distanceTo(ctl.target) - 10) / 18));
    const angle = Math.sin(t * 0.11) * 0.0147 * dt * far;
    cam.position.sub(ctl.target).applyAxisAngle(cam.up, angle).add(ctl.target);
  }
  return dt => {
    const t = (U.uTime.value += dt);
    app.idle += dt;
    daylight.step(dt);
    gauges.step(env);
    world.lighthouse.step(dt, t, env.wind);
    world.robot.userData.step(t, U.uWind.value);
    isle.step(dt, env.wind);
    app.effects.step(dt);
    sway(t, dt);
    app.zoom.step(dt);
    view.step(dt);
    view.render(dt);
    app.hud.place(
      app.touch ? app.touch.labels() : app.spots.labels(),
      app.spots.selected(),
      app.idle,
      innerWidth,
      innerHeight,
    );
    if (app.desktop) painted(app);
  };
}

// đang dùng app khác và không rê chuột qua đảo thì vẽ thưa lại, đỡ tốn card đồ họa
const fps = (quality, hot) => (!hot ? 12 : { cao: 62, vua: 42 }[quality] || 25);

// nền desktop: báo app Windows khi cảnh đã vẽ xong để cất ảnh tĩnh đi. Đợi có thời tiết rồi mới báo
const WEATHER_WAIT = 8000;
function announce(app) {
  app.drawn = 0;
  app.askedAt = performance.now();
}
function painted(app) {
  if (app.drawn < 0) return;
  const { wx, error } = app.place;
  if (app.st.set.city && !wx && !error && performance.now() - app.askedAt < WEATHER_WAIT) return;
  if (++app.drawn < 4) return; // đếm từ lúc có thời tiết, để trời đã đúng màu rồi mới hiện
  app.drawn = -1;
  send('painted');
}

function run(app, frame) {
  // ngủ tới sát khung hình kế tiếp rồi mới xin vẽ, thay vì bị đánh thức theo tần số màn hình
  const later = ms => (ms > 3 ? setTimeout(() => requestAnimationFrame(tick), ms) : requestAnimationFrame(tick));
  let last = performance.now();
  function tick(now) {
    const passed = (now - last) / 1000;
    const hot = app.focus || app.idle < 4;
    const gap = 1 / (app.desktop ? (hot ? 30 : 20) : fps(app.quality(), hot));
    if (!app.visible || document.hidden) {
      last = now;
      later(250);
      return;
    }
    if (passed < gap * 0.92) {
      later((gap * 0.92 - passed) * 1000 - 5);
      return;
    }
    last = now;
    frame(Math.min(passed, 0.1));
    later(gap * 920 - 5 - (performance.now() - now));
  }
  requestAnimationFrame(tick);
}

async function start() {
  const first = await boot();
  const old = first.state || {};
  const app = {
    theme: pickTheme(first.theme),
    usage: hosted ? null : demoUsage(),
    desktop: DESKTOP,
    visible: true,
    focus: true,
    full: false,
    idle: 0, // số giây không động tới chuột phím
    // đang chạy pin thì dùng mức nhẹ, cắm sạc là về mức đã chọn
    low: () => !!(app.api.host && app.api.host.battery && app.st.set.saver),
    quality: () => (app.low() ? 'nhe' : app.st.set.quality),
  };
  // mỗi phần dùng được những phần dựng trước nó; phần dựng sau chỉ được gọi khi đảo đã chạy
  Object.assign(app, createStore(app, old));
  app.view = createView(app);
  app.world = createWorld(app.view.scene, app.theme, old.land);
  app.isle = createIsle(app, old);
  app.st.items = app.isle.items;
  app.world.lights.spread(app.isle.lights);
  app.isle.dress();
  app.place = createPlace(app);
  app.saves = createSaves(app);
  app.daylight = createDaylight(app);
  app.gauges = createGauges(app);
  app.effects = createEffects(app);
  app.spots = createSpots(app);
  app.api = createApi(app, first);
  app.hud = new MainScreen(app.api);
  app.pointer = createPointer(app);
  app.zoom = createZoom(app);
  if (DESKTOP) app.touch = createDesktopPointer(app);
  createKeys(app);
  listen(app);

  const { api, hud, place, st, view } = app;
  const { set } = st;
  if (set.city) place.loadWeather();
  if (DESKTOP) {
    document.body.classList.add('desktop');
    announce(app);
    setInterval(() => app.visible && place.error && place.loadWeather(), MINUTE); // vừa bật máy có thể chưa có mạng
  } else {
    if (set.auto) place.locate();
    else if (!set.city) hud.settings.openCity(true);
    if (!set.mt) hud.settings.openData();
    setInterval(() => app.visible && place.locate(), 30 * MINUTE);
  }
  setInterval(() => app.visible && place.loadWeather(), 15 * MINUTE);
  setInterval(() => hud.update(), 1000);
  addEventListener('resize', view.resize);
  view.resize();

  const frame = createFrame(app);
  hud.update();
  document.body.classList.add('ready');
  if (!window.__manual) {
    run(app, frame);
    return;
  }
  // bài kiểm tra tự đẩy từng khung hình (xem tests/Chrome.mjs)
  window.__isle = {
    api,
    hud,
    st,
    frame,
    fps,
    ITEMS,
    TEMPLATES,
    isle: app.isle,
    land: app.world.land,
    cam: view.cam,
    ctl: view.ctl,
    R: view.R,
    Q: app.quality,
    env: app.daylight.env,
    robot: app.world.robot.userData,
    setWx(w) {
      place.wx = w;
      hud.update();
    },
  };
}

start().catch(e => {
  console.error(e);
  const m = document.getElementById('err');
  m.hidden = false;
  m.textContent = `Không dựng được đảo: ${e.message || e}. Hãy cập nhật driver đồ họa hoặc bật tăng tốc phần cứng.`;
});
