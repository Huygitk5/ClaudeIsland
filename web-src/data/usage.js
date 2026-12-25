// Lịch sử mức dùng: dự đoán lúc hết quota, số dùng mỗi ngày. Biểu đồ nằm ở ui/usage-chart.js.
// Mỗi dòng: [lúc ghi (ms), % phiên đã dùng, % tuần đã dùng, giờ đặt lại phiên (ms), giờ đặt lại tuần (ms)]; -1 = không có số.
export const HOUR = 36e5;
export const DAY = 24 * HOUR;
export const WEEKDAYS = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
const GAP = 75 * 6e4; // app ghi ít nhất 30 phút một lần: trống quá 75 phút là app không chạy
const SAME = 10 * 6e4; // giờ đặt lại lệch dưới chừng này thì vẫn là một phiên

const two = n => String(n).padStart(2, '0');
export const clock = t => {
  const d = new Date(t);
  return two(d.getHours()) + ':' + two(d.getMinutes());
};
export const decimal = n => (n < 9.95 ? n.toFixed(1).replace(/\.0$/, '') : String(Math.round(n))).replace('.', ',');
const day0 = t => {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  return +d;
};
const next = t => {
  const d = new Date(t);
  d.setDate(d.getDate() + 1);
  return +d;
};
const when = (t, now) =>
  day0(t) === day0(now)
    ? clock(t)
    : day0(t) === next(day0(now))
      ? clock(t) + ' ngày mai'
      : `${clock(t)} ${WEEKDAYS[new Date(t).getDay()].toLowerCase()}`;

// Tốc độ: phiên nhìn lại 90 phút, tuần nhìn lại 2 ngày; chưa đủ số thì tính trung bình từ đầu chu kỳ.
export function pace(rows, win, now, five) {
  if (!win || !win.resetAt || win.resetAt <= now) return null;
  const used = 100 - win.left,
    v = five ? 1 : 2,
    r = five ? 3 : 4,
    start = win.resetAt - (five ? 5 : 168) * HOUR,
    min = five ? 20 * 6e4 : 12 * HOUR,
    from = now - (five ? 1.5 : 48) * HOUR;
  if (used >= 99.5) return { used, out: true };
  const p = rows.find(q => q[0] >= from && q[v] >= 0 && Math.abs(q[r] - win.resetAt) < SAME),
    t0 = p && now - p[0] >= min ? p[0] : now - start >= min ? start : 0;
  if (!t0) return { used, soon: true };
  const rate = Math.max(0, used - (t0 === start ? 0 : p[v])) / (now - t0),
    end = rate ? now + (100 - used) / rate : Infinity;
  return {
    used,
    still: !rate,
    at: end < win.resetAt ? end : null,
    final: Math.min(100, used + rate * (win.resetAt - now)),
  };
}
export function say(rows, win, now, five) {
  const p = pace(rows, win, now, five);
  if (!p) return 'Chưa có số liệu để dự đoán.';
  const rs = when(win.resetAt, now);
  if (p.out) return `Đã hết, đặt lại lúc ${rs}.`;
  if (p.soon) return `Mới bắt đầu, chưa đủ số để dự đoán. Đặt lại lúc ${rs}.`;
  if (p.still) return `${five ? '90 phút' : '2 ngày'} qua không dùng thêm. Đặt lại lúc ${rs}.`;
  return p.at
    ? `Với tốc độ này sẽ hết khoảng ${when(p.at, now)}, trước khi đặt lại lúc ${rs}.`
    : `Đủ dùng. Tới lúc đặt lại (${rs}) vào khoảng ${Math.round(p.final)}%.`;
}
// các đoạn liền nhau của phiên: tách ra khi sang phiên mới hoặc khi app không chạy
export function segs(rows, from) {
  const S = [];
  let last = null;
  for (const q of rows) {
    if (q[0] < from || q[1] < 0) {
      last = null;
      continue;
    }
    if (!last || q[0] - last[0] > GAP || Math.abs(q[3] - last[3]) > SAME || q[1] < last[1] - 1) S.push([]);
    S[S.length - 1].push(q);
    last = q;
  }
  return S;
}
// mỗi ngày dùng thêm bao nhiêu phần trăm quota tuần; khoảng app không chạy thì chia đều theo thời gian và đánh dấu ước tính
export function days(rows, now, n = 7) {
  const L = [];
  let t = day0(now);
  for (let i = 0; i < n; i++) {
    L.unshift({ t, v: 0, has: false, est: false });
    t = day0(t - HOUR);
  }
  let a = null;
  for (const b of rows) {
    if (b[2] < 0) continue;
    const d = L.find(x => day0(b[0]) === x.t);
    if (d) d.has = true;
    if (a) {
      const add = Math.abs(b[4] - a[4]) > SAME || b[2] < a[2] - 1 ? b[2] : Math.max(0, b[2] - a[2]),
        len = b[0] - a[0],
        far = len > GAP;
      if (add > 0)
        for (const x of L) {
          const o = Math.min(b[0], next(x.t)) - Math.max(a[0], x.t);
          if (o > 0) {
            x.v += (add * o) / len;
            x.has = true;
            if (far && o < len) x.est = true;
          }
        }
    }
    a = b;
  }
  return L;
}
