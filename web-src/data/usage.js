// Lịch sử mức dùng: dự đoán lúc hết quota và hai biểu đồ (24 giờ, 7 ngày).
// Mỗi dòng: [lúc ghi (ms), % phiên đã dùng, % tuần đã dùng, giờ đặt lại phiên (ms), giờ đặt lại tuần (ms)]; -1 = không có số.
import { clamp } from '../util.js';
const H = 36e5,
  D = 24 * H,
  GAP = 75 * 6e4,
  SAME = 10 * 6e4; // app ghi ít nhất 30 phút một lần: trống quá 75 phút là app không chạy
const two = n => String(n).padStart(2, '0'),
  hm = t => {
    const d = new Date(t);
    return two(d.getHours()) + ':' + two(d.getMinutes());
  };
const DOW = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'],
  DS = ['CN', 'Th 2', 'Th 3', 'Th 4', 'Th 5', 'Th 6', 'Th 7'];
const day0 = t => {
    const d = new Date(t);
    d.setHours(0, 0, 0, 0);
    return +d;
  },
  next = t => {
    const d = new Date(t);
    d.setDate(d.getDate() + 1);
    return +d;
  },
  dec = n => (n < 9.95 ? n.toFixed(1).replace(/\.0$/, '') : String(Math.round(n))).replace('.', ',');
const when = (t, now) =>
  day0(t) === day0(now)
    ? hm(t)
    : day0(t) === next(day0(now))
      ? hm(t) + ' ngày mai'
      : `${hm(t)} ${DOW[new Date(t).getDay()].toLowerCase()}`;

// Tốc độ: phiên nhìn lại 90 phút, tuần nhìn lại 2 ngày; chưa đủ số thì tính trung bình từ đầu chu kỳ.
export function pace(rows, win, now, five) {
  if (!win || !win.resetAt || win.resetAt <= now) return null;
  const used = 100 - win.left,
    v = five ? 1 : 2,
    r = five ? 3 : 4,
    start = win.resetAt - (five ? 5 : 168) * H,
    min = five ? 20 * 6e4 : 12 * H,
    from = now - (five ? 1.5 : 48) * H;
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
    t = day0(t - H);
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

const W = 540,
  HH = 212,
  X0 = 50,
  X1 = 532,
  Y0 = 20,
  Y1 = 178;
const grid = (max, u = '%') =>
  [0, max / 2, max]
    .map(v => {
      const y = Y1 - (v / max) * (Y1 - Y0);
      return `<line x1="${X0}" x2="${X1}" y1="${y}" y2="${y}" class="gd"/><text x="${X0 - 7}" y="${y + 5.5}" text-anchor="end">${v}${u}</text>`;
    })
    .join('');
const svg = (label, body) =>
  `<div class="cv"><svg viewBox="0 0 ${W} ${HH}" role="img" aria-label="${label}">${body}</svg><div class="tip" hidden></div></div>`;
const table = (h, L) =>
  `<details><summary>Xem bằng bảng số</summary><table><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr>${L.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table></details>`;

export function chart(rows, mode, now) {
  if (mode === 'week') {
    const L = days(rows, now),
      top = Math.max(...L.map(d => d.v)),
      max = [10, 20, 40, 60, 100].find(m => m >= top) || 100,
      bw = (X1 - X0) / 7,
      big = L.reduce((a, b) => (b.v > a.v ? b : a));
    const txt = d => (d.has ? `${dec(d.v)}%${d.est ? ' (ước tính)' : ''}` : 'không có số');
    const B = L.map((d, i) => {
      const x = X0 + bw * i + bw / 2,
        h = (d.v / max) * (Y1 - Y0),
        y = Y1 - h,
        r = Math.min(4, h),
        dt = new Date(d.t),
        on = i === 6;
      return `${h > 0.4 ? `<path d="M${x - 11} ${Y1}V${y + r}q0 ${-r} ${r} ${-r}h${22 - 2 * r}q${r} 0 ${r} ${r}V${Y1}Z" class="wk ${d.est ? 'est' : ''}"/>` : ''}${d.has && d.v > 0 && (on || d === big) ? `<text x="${x}" y="${y - 7}" text-anchor="middle" class="v">${dec(d.v)}%</text>` : ''}<text x="${x}" y="${Y1 + 25}" text-anchor="middle" class="${on ? 'v' : ''}">${on ? 'Hôm nay' : DS[dt.getDay()]}</text><rect class="hit" x="${X0 + bw * i}" y="${Y0 - 12}" width="${bw}" height="${Y1 - Y0 + 34}" data-x="${x}" data-y="${y}" data-t="${DOW[dt.getDay()]} ${dt.getDate()}/${dt.getMonth() + 1}: ${txt(d)}"/>`;
    }).join('');
    return `<h3>Mỗi ngày dùng bao nhiêu phần quota tuần</h3>${svg('Biểu đồ cột phần quota tuần dùng mỗi ngày trong 7 ngày', grid(max) + B)}${L.some(d => d.est) ? '<p class="hint">Cột nhạt là ước tính, vì có lúc app không chạy.</p>' : ''}${table(
      ['Ngày', 'Quota tuần đã dùng'],
      [...L].reverse().map(d => {
        const x = new Date(d.t);
        return [`${DOW[x.getDay()]} ${x.getDate()}/${x.getMonth() + 1}`, txt(d)];
      }),
    )}`;
  }
  const from = now - D,
    S = segs(rows, from),
    x = t => X0 + clamp((t - from) / D) * (X1 - X0),
    y = v => Y1 - (v / 100) * (Y1 - Y0),
    f = n => n.toFixed(1);
  const tick = [];
  for (
    let t =
      Math.ceil((from - new Date(from).getTimezoneOffset() * 6e4) / (6 * H)) * 6 * H +
      new Date(from).getTimezoneOffset() * 6e4;
    t <= now;
    t += 6 * H
  )
    tick.push(`<text x="${clamp(x(t), X0 + 18, X1 - 20)}" y="${Y1 + 25}" text-anchor="middle">${hm(t)}</text>`);
  const P = S.map(s => {
    const l = s.map(q => `${f(x(q[0]))} ${f(y(q[1]))}`).join('L');
    return s.length > 1
      ? `<path d="M${l}L${f(x(s[s.length - 1][0]))} ${Y1}L${f(x(s[0][0]))} ${Y1}Z" class="ar"/><path d="M${l}" class="ln"/>`
      : `<circle cx="${f(x(s[0][0]))}" cy="${f(y(s[0][1]))}" r="2.500" class="dt"/>`;
  }).join('');
  const all = S.flat(),
    e = all[all.length - 1],
    hours = [];
  for (const q of all) {
    const h = Math.floor(q[0] / H) * H,
      k = hours[hours.length - 1];
    if (k && k[0] === h) k[1] = Math.max(k[1], q[1]);
    else hours.push([h, q[1]]);
  }
  return `<h3>Phiên 5 giờ trong 24 giờ qua</h3>${svg('Biểu đồ đường phần trăm phiên 5 giờ đã dùng trong 24 giờ qua', grid(100) + tick.join('') + P + '<line class="cr2" y1="' + Y0 + '" y2="' + Y1 + '" visibility="hidden"/>' + (e ? `<circle cx="${f(x(e[0]))}" cy="${f(y(e[1]))}" r="5" class="en"/>` : ''))}${table(
    ['Giờ', 'Cao nhất'],
    hours.reverse().map(([t, v]) => [`${hm(t)} ${new Date(t).getDate()}/${new Date(t).getMonth() + 1}`, dec(v) + '%']),
  )}`;
}
// rê chuột: cột thì hiện số của cột, đường thì bám vào điểm gần nhất
export function hover(box, rows, mode, now) {
  const c = box.querySelector('.cv'),
    s = c.querySelector('svg'),
    tip = c.querySelector('.tip'),
    cr = c.querySelector('.cr2'),
    P = mode === 'week' ? [] : segs(rows, now - D).flat();
  const show = (x, y, t) => {
    const k = s.clientWidth / W;
    tip.hidden = false;
    tip.textContent = t;
    tip.style.left = clamp(x * k, tip.offsetWidth / 2, s.clientWidth - tip.offsetWidth / 2) + 'px';
    tip.style.top = Math.max(tip.offsetHeight + 4, y * k - 8) + 'px';
  };
  s.onpointermove = e => {
    if (mode === 'week') {
      const d = e.target.dataset;
      if (d && d.t) show(+d.x, +d.y, d.t);
      else tip.hidden = true;
      return;
    }
    if (!P.length) return;
    const r = s.getBoundingClientRect(),
      t = now - D + clamp((((e.clientX - r.left) / r.width) * W - X0) / (X1 - X0)) * D,
      q = P.reduce((a, b) => (Math.abs(b[0] - t) < Math.abs(a[0] - t) ? b : a)),
      x = X0 + ((q[0] - now + D) / D) * (X1 - X0);
    cr.setAttribute('x1', x);
    cr.setAttribute('x2', x);
    cr.setAttribute('visibility', 'visible');
    show(x, Y1 - (q[1] / 100) * (Y1 - Y0), `${hm(q[0])}: đã dùng ${dec(q[1])}%`);
  };
  s.onpointerleave = () => {
    tip.hidden = true;
    if (cr) cr.setAttribute('visibility', 'hidden');
  };
}
