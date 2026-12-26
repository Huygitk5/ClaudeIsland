// Những việc các bảng được phép đọc và gọi. Bảng không đụng thẳng vào cảnh 3D.
import { Thumbnails } from '../editor/Thumbnails.js';
import { hosted, send } from '../Host.js';
import { validMap } from '../data/Metrics.js';

export function createApi(app, boot) {
  const { st, keep, flush, view, place, saves, isle } = app;
  return {
    st,
    theme: app.theme,
    desktop: app.desktop,
    hosted,
    send,
    isle,
    thumbs: new Thumbnails(view.R),
    save: keep,
    flush,

    // app Windows báo về
    host: null,
    hist: null,
    topmost: !!boot.topmost,
    autostart: !!boot.autostart,
    get usage() {
      return app.usage;
    },

    // vị trí, giờ, thời tiết
    get wx() {
      return place.wx;
    },
    get wxErr() {
      return place.error;
    },
    get shift() {
      return place.shift;
    },
    get locBusy() {
      return place.locating;
    },
    get locErr() {
      return place.locateFailed;
    },
    wxAt: place.at,
    now: place.now,
    setCity: place.choose,
    autoOn() {
      st.set.auto = true;
      keep();
      place.locate();
    },
    setShift(h) {
      place.shift = h;
      app.hud.update();
    },
    reloadWx() {
      if (st.set.auto && !app.desktop) place.locate(); // nền desktop không tự đổi vị trí
      place.loadWeather();
    },

    // đảo và các bản lưu
    stash: saves.stash,
    drop: saves.drop,
    load: saves.load,
    template: saves.template,
    exportIsle: saves.exportIsle,
    setMap(m) {
      st.set.mt = validMap(m);
      keep();
      app.hud.update();
    },

    // khung hình
    get low() {
      return app.low();
    },
    quality(q) {
      st.set.quality = q;
      keep();
      view.resize();
    },
    resize: view.resize,
    home: view.goHome,
    view: view.fit,
    buildView() {
      view.fit();
      app.pointer.setButtons();
    },
    get isFull() {
      return hosted ? app.full : !!document.fullscreenElement;
    },
    full() {
      if (hosted) send('full');
      else if (document.fullscreenElement) document.exitFullscreen();
      else {
        document.documentElement
          .requestFullscreen()
          .catch(() => app.hud.toast('Trình duyệt không cho mở toàn màn hình'));
      }
    },
  };
}
