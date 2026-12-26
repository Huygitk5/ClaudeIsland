// Bảng tổng kết duy nhất trên nền desktop: giờ, thời tiết, mức dùng phiên và tuần, Claude đang làm gì.
// Bấm vào một ô thì phần chi tiết của ô đó mở ra ngay bên dưới, trong cùng bảng.
// Chuột tới đây qua input/DesktopPointer.js, vì cửa sổ nền nằm dưới lớp icon nên không tự nhận được chuột.
import { read } from '../data/Metrics.js';
import { say } from '../data/Usage.js';
import { $, esc } from './Dom.js';
import { forecastParts } from './Forecast.js';
import { I, pic } from './Icons.js';
import { skyNow, sourceNow } from './Readings.js';
import { chart, hover } from './UsageChart.js';

const usageCell = (id, name, picture, color) => `
<button data-d="${id}" aria-expanded="false">
  ${picture}
  <span class="col"><span>${name}</span><b data-f="${id}"></b></span>
  <span class="dk-u"><i class="bar ${color}" data-f="${id}Bar"><i></i></i><span data-f="${id}Reset"></span></span>
</button>`;

const SHELL = `
<div class="dk-row">
  <button data-d="wx" aria-expanded="false">
    <span data-f="icon"></span>
    <span class="col"><b data-f="clock"></b><span data-f="date"></span></span>
    <span class="col"><b data-f="temp"></b><span data-f="cond"></span></span>
  </button>
  ${usageCell('five', 'Phiên 5 giờ', pic.bolt, 'g')}
  ${usageCell('week', 'Quota tuần', pic.drop, 'b')}
  <div class="dk-end">
    <span class="dk-st"><i class="dot" data-f="dot"></i><span data-f="status"></span></span>
    <span data-f="source"></span>
  </div>
  <div class="dk-bt">
    <button data-do="refresh" aria-label="Làm mới số liệu">${I.refresh}</button>
    <button data-do="open" aria-label="Mở đảo">${I.grow}</button>
  </div>
</div>
<div class="dk-more" hidden></div>`;

export class DesktopPanel {
  constructor(api) {
    this.api = api;
    this.el = document.createElement('section');
    this.el.id = 'desk';
    this.el.className = 'glass';
    this.el.setAttribute('aria-label', 'Tổng kết');
    this.el.innerHTML = SHELL;
    this.more = $('.dk-more', this.el);
    this.shown = ''; // ô đang mở chi tiết
    this.busyUntil = 0; // vừa bấm làm mới
    this.el.onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.d) this.open(b.dataset.d === this.shown ? '' : b.dataset.d);
      else if (b.dataset.do === 'open') api.send('open');
      else {
        api.send('refresh');
        api.reloadWx();
        this.busyUntil = Date.now() + 2000;
        this.update();
      }
    };
    $('#hud').append(this.el);
  }

  text(name, value) {
    const e = $(`[data-f="${name}"]`, this.el);
    if (e.textContent !== value) e.textContent = value;
    return e;
  }

  update() {
    const { usage } = this.api;
    const sky = skyNow(this.api);
    for (const k of ['clock', 'date', 'temp', 'cond']) this.text(k, sky[k]);
    if (sky.look !== this.look) {
      this.look = sky.look;
      $('[data-f="icon"]', this.el).innerHTML = sky.icon();
    }
    for (const [id, color] of [
      ['five', 'g'],
      ['week', 'b'],
    ]) {
      const now = read(usage, id);
      const reset = read(usage, id + 'Reset');
      this.text(id, now.ok ? now.used + '%' : '--');
      this.text(id + 'Reset', reset.ok ? 'đặt lại ' + reset.text : now.ok ? 'chưa có giờ đặt lại' : now.text);
      const bar = $(`[data-f="${id}Bar"]`, this.el);
      bar.className = `bar ${color} ${now.lv}`;
      bar.firstChild.style.width = (now.used || 0) + '%';
    }
    const status = read(usage, 'status');
    this.text('status', status.text);
    $('[data-f="dot"]', this.el).className = 'dot ' + status.lv;
    const source = sourceNow(this.api);
    this.text('source', Date.now() < this.busyUntil ? 'Đang làm mới' : (usage && usage.note) || source.text).className =
      source.warn ? 'warn' : '';
    this.detail();
  }

  open(id) {
    this.shown = id;
    for (const b of this.el.querySelectorAll('[data-d]')) b.setAttribute('aria-expanded', b.dataset.d === id);
    this.more.hidden = !id;
    this.key = '';
    this.detail();
  }

  // chỉ dựng lại khi có số mới hoặc sang phút khác, để không mất chỗ đang rê chuột
  detail() {
    const { shown: id, api } = this;
    if (!id) return;
    const { usage, wx, wxErr } = api;
    const rows = api.hist || [];
    const key = [id, Math.floor(Date.now() / 6e4), usage && usage.okAt, wx && wx.at, wxErr, rows.length].join();
    if (key === this.key) return;
    this.key = key;
    if (id === 'wx') {
      const { city } = api.st.set;
      const f = wx && forecastParts(wx);
      this.more.innerHTML = f
        ? `<p class="sub"><b>${esc(city ? city.name : '')}</b> ${f.now}<br>${f.sun}</p>
<div class="hrs">${f.hours}</div><div class="dys">${f.days}</div>`
        : `<p>${wxErr ? `Không lấy được thời tiết (${esc(wxErr)}). App sẽ tự thử lại.` : 'Đang tải dự báo'}</p>`;
      return;
    }
    const now = Date.now();
    const span = id === 'five' ? 'day' : 'week';
    this.more.innerHTML = `<p class="sub">${say(rows, usage && usage[id], now, id === 'five')}</p>${chart(rows, span, now)}`;
    hover(this.more, rows, span, now);
  }
}
