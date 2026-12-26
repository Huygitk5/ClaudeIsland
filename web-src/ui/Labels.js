// Nhãn số liệu nổi trên đảo: mỗi chỗ được gắn số liệu có một nhãn.
import { read } from '../data/Metrics.js';
import { clamp } from '../Util.js';
import { $ } from './Dom.js';
import { pic } from './Icons.js';

const PICTURES = { five: pic.bolt, week: pic.drop, fiveReset: pic.ship, weekReset: pic.ship };
const hasBar = m => m === 'five' || m === 'week';
const barClass = m => (m === 'five' ? 'g' : 'b');

export class Labels {
  constructor(api) {
    this.api = api;
    this.all = new Map(); // id -> phần tử
    this.pinned = {}; // nhãn vừa bấm: vẫn hiện dù đang ẩn các bảng
    this.timers = {};
  }
  refresh() {
    for (const e of this.all.values()) this.fill(e);
  }

  // dựng lại khi đổi loại số liệu, còn không thì chỉ cập nhật chữ
  fill(e) {
    const m = e.dataset.m;
    const d = read(this.api.usage, m);
    if (e.kind !== m) {
      e.kind = m;
      e.classList.toggle('talk', m === 'status');
      const bar = hasBar(m) ? `<div class="bar ${barClass(m)}"><i></i></div>` : '';
      e.innerHTML =
        m === 'status' ? '<i class="dot"></i><span></span>' : `${PICTURES[m]}<div><b></b><span></span>${bar}</div>`;
    }
    if (e.mini && d.used !== null) d.text = `đã dùng ${d.used}%`;
    const text = $('span', e);
    const title = $('b', e);
    const bar = $('.bar', e);
    const dot = $('.dot', e);
    if (text.textContent !== d.text) text.textContent = d.text;
    if (title && title.textContent !== d.title) title.textContent = d.title;
    if (dot) dot.className = 'dot ' + d.lv;
    if (bar) {
      bar.className = `bar ${barClass(m)} ${d.lv}`;
      bar.firstChild.style.width = (d.used || 0) + '%';
    }
  }

  // chấm nháy đổi cùng nhịp với khung hình 3D: hiệu ứng CSS chạy liên tục bắt máy ghép lại cả cửa sổ
  // theo tần số màn hình (tới 240 lần mỗi giây)
  blink() {
    const light = 0.65 + 0.35 * Math.cos((performance.now() / 1400) * Math.PI * 2);
    for (const e of this.all.values()) {
      const dot = e.dataset.m === 'status' && $('.dot', e);
      if (dot) dot.style.opacity = dot.classList.contains('on') ? light.toFixed(2) : '';
    }
  }

  element(id, m) {
    let e = this.all.get(id);
    if (!e) {
      e = document.createElement('div');
      e.className = 'bub no';
      e.dataset.m = m;
      e.mini = id[0] === 'i'; // nhãn trên món người dùng đặt: viết gọn
      $('#bubs').append(e);
      this.all.set(id, e);
      this.fill(e);
    } else if (e.dataset.m !== m) {
      e.dataset.m = m;
      this.fill(e);
    }
    return e;
  }

  place(list, { hide, building, rem, W, H }) {
    this.blink();
    const top = 1.2 * rem;
    const gap = rem * 0.5;
    const seen = new Set();
    const used = []; // các ô đã có chỗ: [trái, trên, rộng, cao]
    if (!hide) {
      const r = $(this.api.desktop ? '#desk' : '#wx').getBoundingClientRect();
      used.push([r.left, r.top, r.width, r.height]);
    }
    for (const { id, m, x, y, ok, side } of list) {
      seen.add(id);
      const e = this.element(id, m);
      const show = ok && x > -20 && x < W + 20 && y > -20 && y < H && !building;
      e.classList.toggle('no', !show || (hide && !this.pinned[id]));
      if (!show) continue;
      const w = e.offsetWidth;
      const h = e.offsetHeight;
      const beside = !!side && x + rem * 1.2 + w < W - rem;
      e.classList.toggle('side', beside);
      const left = clamp(beside ? x + rem * 1.2 : x - w / 2, rem, Math.max(rem, W - w - rem));
      let ly = clamp(beside ? y - h * 0.3 : y - h - rem * 0.7, top, H - h - rem);
      // nhãn chồng nhau thì xếp lên trên, hết chỗ thì xếp xuống dưới
      for (let tries = 0, down = false; tries < 12; tries++) {
        const q = used.find(q => left < q[0] + q[2] && left + w > q[0] && ly < q[1] + q[3] && ly + h > q[1]);
        if (!q) break;
        down = down || q[1] - h - gap < top;
        ly = down ? q[1] + q[3] + gap : q[1] - h - gap;
      }
      used.push([left, ly, w, h]);
      e.style.transform = `translate(${left.toFixed(1)}px,${ly.toFixed(1)}px)`;
      e.style.setProperty('--tx', clamp(x - left, 18, w - 18) + 'px');
    }
    for (const [id, e] of this.all) {
      if (seen.has(id)) continue;
      e.remove();
      this.all.delete(id);
    }
  }

  // làm nhãn nảy lên một cái; trả về false nếu chỗ đó chưa có nhãn
  ping(id) {
    const e = this.all.get(id);
    if (!e) return false;
    this.pinned[id] = 1;
    e.classList.remove('ping');
    void e.offsetWidth;
    e.classList.add('ping');
    clearTimeout(this.timers[id]);
    this.timers[id] = setTimeout(() => {
      delete this.pinned[id];
    }, 4500);
    return true;
  }
}
