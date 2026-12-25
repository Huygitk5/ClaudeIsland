// Các số liệu Claude có thể gắn lên bất cứ chỗ nào trên đảo. Không chỗ nào được gắn sẵn: người dùng tự chọn.
import { clamp } from '../Util.js';
const two = n => String(n).padStart(2, '0');
export const left = ms => {
  if (ms <= 0) return 'đang đặt lại';
  const m = Math.ceil(ms / 6e4),
    d = Math.floor(m / 1440),
    h = Math.floor((m % 1440) / 60),
    p = m % 60;
  return d ? `${d} ngày ${h} giờ` : h ? `${h} giờ ${two(p)} phút` : `${p} phút`;
};
const short = ms => {
  const m = Math.max(0, Math.ceil(ms / 6e4));
  return m >= 1440
    ? `${Math.floor(m / 1440)} ngày ${Math.floor((m % 1440) / 60)}h`
    : m >= 60
      ? `${Math.floor(m / 60)}h ${two(m % 60)}m`
      : m + 'm';
};

export const METRICS = {
  five: 'Phiên 5 giờ',
  week: 'Quota tuần',
  fiveReset: 'Giờ đặt lại phiên',
  weekReset: 'Giờ đặt lại tuần',
  status: 'Claude đang làm gì',
};
export const PLACES = [
  ['light', 'Hải đăng', 'đèn sáng tối theo mức còn lại'],
  ['lake', 'Hồ nước', 'nước đầy vơi theo mức còn lại'],
  ['ship', 'Con tàu', 'càng gần bến là càng sắp hết'],
  ['robot', 'Robot', 'nói số liệu bằng lời'],
];
export const PRESETS = [
  ['Kiểu quen thuộc', { light: 'five', lake: 'week', ship: 'weekReset', robot: 'status' }],
  ['Gọn: robot và tàu', { robot: 'five', ship: 'week' }],
  ['Không hiện gì', {}],
];
export const validMap = o =>
  o && typeof o === 'object'
    ? Object.fromEntries(PLACES.map(([k]) => [k, Object.hasOwn(METRICS, o[k]) ? o[k] : '']))
    : null;

const HUE = { ok: '#41dc9c', wk: '#47a8ff', o: '#ffb13d', r: '#ff6352', off: '#93a4c4' };
// {title, text, used (0..100 hoặc null), left (0..1), lv, hue, ok}
export function read(u, m, now = Date.now()) {
  const F = u && u.five,
    W = u && u.week,
    wait = u && u.error ? 'chưa có số liệu' : 'đang chờ số liệu',
    none = { title: METRICS[m] || '', text: wait, used: null, left: 0.7, lv: '', hue: HUE.off, ok: false };
  if (m === 'five' || m === 'week') {
    const x = m === 'five' ? F : W;
    if (!x) return none;
    const lv = x.left <= 10 ? 'r' : x.left <= 25 ? 'o' : '',
      used = Math.round(100 - x.left);
    return {
      title: METRICS[m],
      text: `đã dùng ${used}%${x.resetAt && m === 'five' ? ' · đặt lại sau ' + short(x.resetAt - now) : ''}`,
      used,
      left: clamp(x.left / 100),
      lv,
      hue: lv ? HUE[lv] : m === 'five' ? HUE.ok : HUE.wk,
      ok: true,
    };
  }
  if (m === 'fiveReset' || m === 'weekReset') {
    const x = m === 'fiveReset' ? F : W,
      span = m === 'fiveReset' ? 5 : 168;
    if (!x || !x.resetAt) return none;
    return {
      title: m === 'fiveReset' ? 'Đặt lại phiên' : 'Đặt lại tuần',
      text: x.resetAt <= now ? 'đang đặt lại' : 'sau ' + left(x.resetAt - now),
      used: null,
      left: clamp((x.resetAt - now) / 36e5 / span),
      lv: '',
      hue: '#c9b2ff',
      ok: true,
    };
  }
  if (m === 'status') {
    const out = F && F.left <= 2,
      run = u && u.running;
    return {
      title: '',
      text: out ? 'Hết quota phiên, nghỉ chút' : run ? 'Claude đang làm việc…' : 'Claude đang rảnh',
      used: null,
      left: out ? 0 : run ? 1 : 0.3,
      lv: out ? 'r' : run ? 'on' : '',
      hue: out ? HUE.r : run ? HUE.ok : HUE.off,
      ok: true,
    };
  }
  return none;
}
