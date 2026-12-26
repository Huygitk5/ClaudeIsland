// Những dòng chữ dùng chung cho ô giờ và thời tiết, dòng nguồn số liệu, và bảng tổng kết trên nền desktop.
import { kind, wname } from '../data/Weather.js';
import { DOW } from '../Util.js';
import { two } from './Dom.js';
import { wicon } from './Icons.js';

const DEMO_NAMES = { clear: 'quang', cloud: 'âm u', rain: 'mưa', storm: 'dông', fog: 'sương', snow: 'tuyết' };
const STALE = 45 * 6e4; // số liệu cũ hơn chừng này thì báo

export function skyNow(api) {
  const { wx } = api;
  const t = api.now();
  const off = wx ? wx.off * 1000 : -new Date().getTimezoneOffset() * 6e4;
  const d = new Date(t + off);
  const cur = api.wxAt();
  const day = wx && wx.days.find(x => t >= x.t && t < x.t + 864e5);
  const night = day ? t < day.sr || t > day.ss : d.getUTCHours() < 6 || d.getUTCHours() >= 18;
  const demo = DEMO_NAMES[api.st.set.demoWx];
  let cond = cur ? wname(cur.code) : api.wxErr ? 'Mất kết nối' : 'Đang tải';
  if (demo) cond = 'Xem thử: ' + demo;
  return {
    cur,
    clock: two(d.getUTCHours()) + ':' + two(d.getUTCMinutes()),
    date: `${DOW[d.getUTCDay()]}, ${two(d.getUTCDate())}/${two(d.getUTCMonth() + 1)}`,
    temp: cur ? Math.round(cur.temp) + '°C' : '--°C',
    cond,
    look: cur ? kind(cur.code) + night : 'x', // đổi thì mới cần vẽ lại hình
    icon: () => wicon(cur ? kind(cur.code) : 'cloud', night),
  };
}

export function sourceNow({ usage: u }) {
  const old = !!(u && u.okAt && Date.now() - u.okAt > STALE);
  let text = 'Đang nối với app';
  if (u && u.sample) text = 'Bản xem thử, số liệu Claude là mẫu';
  else if (u && u.okAt) {
    const at = new Date(u.okAt);
    text = `${old ? 'Số cũ, lúc' : 'Số liệu lúc'} ${two(at.getHours())}:${two(at.getMinutes())}`;
    if (u.source) text += ' · ' + u.source;
  } else if (u) text = u.error || 'Chưa có số liệu';
  return { text, warn: !!(old || (u && u.error)) };
}
