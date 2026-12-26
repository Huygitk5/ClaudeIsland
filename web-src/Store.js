// Trạng thái được lưu lại giữa các lần mở: đảo, các bản đã lưu, cài đặt.
import { plainItems } from './editor/Editor.js';
import { save } from './Host.js';
import { validMap } from './data/Metrics.js';

const DEFAULTS = {
  saver: true,
  city: null,
  auto: true,
  quality: 'vua',
  autohide: false,
  clock24: true,
  demoWx: '',
  deskSharp: false,
};

export function createStore(app, old) {
  const saves = Array.isArray(old.saves) ? old.saves : [];
  const st = {
    v: 2,
    items: [],
    land: null,
    set: { ...DEFAULTS, ...(old.set || {}) },
    saves: saves.filter(s => s && s.id && Array.isArray(s.items)).slice(0, 12),
  };
  st.set.mt = validMap(st.set.mt);
  st.set.demoWx = ''; // thời tiết xem thử chỉ có tác dụng tới khi ẩn đảo

  let timer = 0;
  function flush() {
    if (!timer) return;
    clearTimeout(timer);
    timer = 0;
    st.items = plainItems(app.isle.items);
    st.land = app.world.land.save();
    save(st);
  }
  // có thay đổi: gom lại, nửa giây sau mới ghi
  function keep() {
    if (app.desktop) return; // nền desktop chỉ xem, không bao giờ ghi đè đảo
    clearTimeout(timer);
    timer = setTimeout(flush, 500);
  }
  addEventListener('pagehide', flush);
  return { st, keep, flush };
}
