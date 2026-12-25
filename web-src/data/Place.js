// Nơi đặt đảo: vị trí, giờ đang xem và thời tiết ở đó.
import { hosted } from '../Host.js';
import { locate } from './Geolocation.js';
import { CITIES, fetchWeather, sample } from './Weather.js';

const HOUR = 36e5;

export function createPlace(app) {
  const { st, keep } = app;
  const { set } = st;
  let request = 0;

  const place = {
    wx: null,
    error: null,
    shift: 0, // số giờ đang tua tới
    locating: false,
    locateFailed: false,
    locatedAt: 0,

    now: () => Date.now() + place.shift * HOUR,
    // thời tiết tại thời điểm đang xem
    at() {
      const { wx, shift } = place;
      if (!wx) return null;
      if (shift < 0.25) return wx.cur;
      const t = place.now();
      return wx.hours.reduce((a, h) => (Math.abs(h.t - t) < Math.abs(a.t - t) ? h : a));
    },

    async loadWeather() {
      const id = ++request;
      if (!set.city) return;
      try {
        const w = await fetchWeather(set.city);
        if (id === request) {
          place.wx = w;
          place.error = null;
        }
      } catch (e) {
        if (id !== request) return;
        place.error = String(e.message || e);
        if (!place.wx && !hosted) place.wx = sample();
      }
      app.hud.update();
    },

    // vị trí tự động: lúc mở, khi đảo hiện lại sau hơn 10 phút, và mỗi 30 phút
    async locate() {
      if (!set.auto || place.locating) return;
      place.locating = true;
      place.locatedAt = Date.now();
      app.hud.update();
      try {
        const old = set.city;
        const c = await locate(old);
        place.locateFailed = false;
        if (!set.auto) return; // vừa chọn tay trong lúc chờ
        // số ước lượng không đè vị trí chính xác còn mới
        if (c.src === 'ip' && old && old.src === 'gps' && Date.now() - old.at < 12 * HOUR) return;
        const moved = old ? Math.hypot(old.lat - c.lat, old.lon - c.lon) : Infinity;
        set.city = c;
        keep();
        if (moved > 0.03 || !place.wx || place.wx.sample) {
          if (moved > 0.5) place.wx = null;
          place.loadWeather();
        }
      } catch {
        place.locateFailed = true;
        if (!set.city) {
          if (hosted) app.hud.settings.openCity(true);
          else {
            set.city = { ...CITIES[0] };
            place.loadWeather();
          }
        }
      } finally {
        place.locating = false;
        app.hud.update();
      }
    },

    choose(c) {
      set.auto = false;
      set.city = { name: c.name, lat: c.lat, lon: c.lon, addr: c.addr || '' };
      place.wx = null;
      keep();
      app.hud.update();
      place.loadWeather();
    },
  };
  return place;
}
