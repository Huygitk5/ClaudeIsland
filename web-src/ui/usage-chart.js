// Biểu đồ mức dùng: đường 24 giờ và cột 7 ngày, kèm bảng số. Số liệu tính ở data/usage.js.
import { DAY, HOUR, WEEKDAYS, clock, days, decimal, segs } from '../data/usage.js';
import { DOW, clamp } from '../util.js';

// khung vẽ và vùng có dữ liệu bên trong
const WIDTH = 540;
const HEIGHT = 212;
const X0 = 50;
const X1 = 532;
const Y0 = 20;
const Y1 = 178;

const fixed = n => n.toFixed(1);
const dayMonth = d => `${d.getDate()}/${d.getMonth() + 1}`;
const barTop = (v, max) => Y1 - (v / max) * (Y1 - Y0);
const timeX = (t, from) => X0 + clamp((t - from) / DAY) * (X1 - X0);

const grid = max =>
  [0, max / 2, max]
    .map(v => {
      const y = barTop(v, max);
      return `
<line x1="${X0}" x2="${X1}" y1="${y}" y2="${y}" class="gd"/>
<text x="${X0 - 7}" y="${y + 5.5}" text-anchor="end">${v}%</text>`;
    })
    .join('');
const picture = (label, body) => `
<div class="cv">
  <svg viewBox="0 0 ${WIDTH} ${HEIGHT}" role="img" aria-label="${label}">${body}</svg>
  <div class="tip" hidden></div>
</div>`;
const table = (heads, rows) => {
  const line = (cells, tag) => `<tr>${cells.map(x => `<${tag}>${x}</${tag}>`).join('')}</tr>`;
  const body = rows.map(r => line(r, 'td')).join('');
  return `<details><summary>Xem bằng bảng số</summary><table>${line(heads, 'th')}${body}</table></details>`;
};

function weekChart(rows, now) {
  const L = days(rows, now);
  const biggest = L.reduce((a, b) => (b.v > a.v ? b : a));
  const max = [10, 20, 40, 60, 100].find(m => m >= biggest.v) || 100;
  const step = (X1 - X0) / 7;
  const amount = d => (d.has ? `${decimal(d.v)}%${d.est ? ' (ước tính)' : ''}` : 'không có số');
  const fullName = d => `${WEEKDAYS[d.getDay()]} ${dayMonth(d)}`;

  const bars = L.map((d, i) => {
    const x = X0 + step * i + step / 2;
    const h = (d.v / max) * (Y1 - Y0);
    const y = Y1 - h;
    const r = Math.min(4, h); // bo hai góc trên
    const date = new Date(d.t);
    const today = i === 6;
    const bar = `
<path d="M${x - 11} ${Y1}V${y + r}q0 ${-r} ${r} ${-r}h${22 - 2 * r}q${r} 0 ${r} ${r}V${Y1}Z" class="wk ${d.est ? 'est' : ''}"/>`;
    const value = `<text x="${x}" y="${y - 7}" text-anchor="middle" class="v">${decimal(d.v)}%</text>`;
    const name = today ? 'Hôm nay' : DOW[date.getDay()];
    // vùng rê chuột rộng hơn cột
    const area = `x="${X0 + step * i}" y="${Y0 - 12}" width="${step}" height="${Y1 - Y0 + 34}"`;
    return `
${h > 0.4 ? bar : ''}
${d.has && d.v > 0 && (today || d === biggest) ? value : ''}
<text x="${x}" y="${Y1 + 25}" text-anchor="middle" class="${today ? 'v' : ''}">${name}</text>
<rect class="hit" ${area} data-x="${x}" data-y="${y}" data-t="${fullName(date)}: ${amount(d)}"/>`;
  });
  const label = 'Biểu đồ cột phần quota tuần dùng mỗi ngày trong 7 ngày';
  const note = '<p class="hint">Cột nhạt là ước tính, vì có lúc app không chạy.</p>';
  const cells = [...L].reverse().map(d => [fullName(new Date(d.t)), amount(d)]);
  return `
<h3>Mỗi ngày dùng bao nhiêu phần quota tuần</h3>
${picture(label, grid(max) + bars.join(''))}
${L.some(d => d.est) ? note : ''}
${table(['Ngày', 'Quota tuần đã dùng'], cells)}`;
}

// mốc 0, 6, 12, 18 giờ theo giờ máy
function timeTicks(from, now) {
  const off = new Date(from).getTimezoneOffset() * 6e4;
  const gap = 6 * HOUR;
  const ticks = [];
  for (let t = Math.ceil((from - off) / gap) * gap + off; t <= now; t += gap) {
    const x = clamp(timeX(t, from), X0 + 18, X1 - 20);
    ticks.push(`<text x="${x}" y="${Y1 + 25}" text-anchor="middle">${clock(t)}</text>`);
  }
  return ticks.join('');
}

function hourlyPeaks(points) {
  const hours = [];
  for (const [t, v] of points) {
    const h = Math.floor(t / HOUR) * HOUR;
    const same = hours.at(-1);
    if (same && same[0] === h) same[1] = Math.max(same[1], v);
    else hours.push([h, v]);
  }
  return hours;
}

function dayChart(rows, now) {
  const from = now - DAY;
  const parts = segs(rows, from);
  const px = q => fixed(timeX(q[0], from));
  const py = q => fixed(barTop(q[1], 100));
  const lines = parts.map(s => {
    if (s.length === 1) return `<circle cx="${px(s[0])}" cy="${py(s[0])}" r="2.500" class="dt"/>`;
    const path = s.map(q => `${px(q)} ${py(q)}`).join('L');
    return `
<path d="M${path}L${px(s.at(-1))} ${Y1}L${px(s[0])} ${Y1}Z" class="ar"/>
<path d="M${path}" class="ln"/>`;
  });
  const points = parts.flat();
  const end = points.at(-1);
  const cursor = `<line class="cr2" y1="${Y0}" y2="${Y1}" visibility="hidden"/>`;
  const dot = end ? `<circle cx="${px(end)}" cy="${py(end)}" r="5" class="en"/>` : '';
  const label = 'Biểu đồ đường phần trăm phiên 5 giờ đã dùng trong 24 giờ qua';
  const cells = hourlyPeaks(points)
    .reverse()
    .map(([t, v]) => [`${clock(t)} ${dayMonth(new Date(t))}`, decimal(v) + '%']);
  return `
<h3>Phiên 5 giờ trong 24 giờ qua</h3>
${picture(label, grid(100) + timeTicks(from, now) + lines.join('') + cursor + dot)}
${table(['Giờ', 'Cao nhất'], cells)}`;
}

export const chart = (rows, mode, now) => (mode === 'week' ? weekChart(rows, now) : dayChart(rows, now));

// rê chuột: cột thì hiện số của cột, đường thì bám vào điểm gần nhất
export function hover(box, rows, mode, now) {
  const from = now - DAY;
  const svg = box.querySelector('.cv svg');
  const tip = box.querySelector('.cv .tip');
  const cursor = box.querySelector('.cr2');
  const points = mode === 'week' ? [] : segs(rows, from).flat();

  function show(x, y, text) {
    const k = svg.clientWidth / WIDTH;
    tip.hidden = false;
    tip.textContent = text;
    tip.style.left = clamp(x * k, tip.offsetWidth / 2, svg.clientWidth - tip.offsetWidth / 2) + 'px';
    tip.style.top = Math.max(tip.offsetHeight + 4, y * k - 8) + 'px';
  }
  svg.onpointermove = e => {
    if (mode === 'week') {
      const d = e.target.dataset;
      if (d && d.t) show(+d.x, +d.y, d.t);
      else tip.hidden = true;
      return;
    }
    if (!points.length) return;
    const r = svg.getBoundingClientRect();
    const t = from + clamp((((e.clientX - r.left) / r.width) * WIDTH - X0) / (X1 - X0)) * DAY;
    const q = points.reduce((a, b) => (Math.abs(b[0] - t) < Math.abs(a[0] - t) ? b : a));
    const x = X0 + ((q[0] - from) / DAY) * (X1 - X0);
    cursor.setAttribute('x1', x);
    cursor.setAttribute('x2', x);
    cursor.setAttribute('visibility', 'visible');
    show(x, barTop(q[1], 100), `${clock(q[0])}: đã dùng ${decimal(q[1])}%`);
  };
  svg.onpointerleave = () => {
    tip.hidden = true;
    if (cursor) cursor.setAttribute('visibility', 'hidden');
  };
}
