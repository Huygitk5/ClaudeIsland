// Bảng cài đặt: mục bên trái, nội dung bên phải. Nội dung từng mục nằm trong các file settings-*.js.
import { $, railItem } from './dom.js';
import { I } from './icons.js';
import { openCity } from './settings-city.js';
import { openData } from './settings-data.js';
import { openOptions } from './settings-options.js';
import { openUsage } from './settings-usage.js';

// hosted: mục chỉ có khi chạy trong app Windows
const TABS = {
  view: { icon: 'screen', name: 'Hiển thị', open: openOptions },
  use: { icon: 'chart', name: 'Mức dùng', open: openUsage, hosted: true },
  data: { icon: 'gauge', name: 'Chỗ hiện số liệu', open: openData },
  city: { icon: 'nav', name: 'Địa điểm', open: openCity },
  src: { icon: 'db', name: 'Dữ liệu Claude', open: openOptions, hosted: true },
  sys: { icon: 'power', name: 'Hệ thống', open: openOptions, hosted: true },
};

export class Settings {
  constructor(hud) {
    this.hud = hud;
    this.api = hud.api;
    this.side = null; // mục đang mở
    this.last = 'view'; // mục mở lại lần sau
    this.span = 'day'; // biểu đồ mức dùng: 24 giờ hay 7 ngày
    this.after = null; // câu hỏi kế tiếp, khi lần đầu mở app
  }

  open(k = this.last) {
    if (k !== 'data' && k !== 'city') this.last = k;
    TABS[k].open(this, k);
  }
  openData(hot) {
    openData(this, 'data', hot);
  }
  // first: câu hỏi lần đầu mở app, chờ trả lời xong câu trước mới hỏi
  openCity(first) {
    if (first && this.side === 'data') this.after = () => this.openCity(true);
    else openCity(this, 'city', first);
  }

  close() {
    if (this.side === 'data' && !this.api.st.set.mt) {
      this.api.setMap({});
      this.hud.toast('Chọn lại chỗ hiện số liệu trong Cài đặt ở góc phải trên');
    }
    this.side = null;
    $('#side').hidden = true;
    this.api.view();
    const next = this.after;
    this.after = null;
    if (next) next();
  }

  // khung chung; solo = câu hỏi lần đầu mở, không kèm danh sách mục
  frame(k, html, { title = TABS[k].name, solo = false } = {}) {
    const { hud } = this;
    this.side = k;
    hud.off = false;
    hud.forecast.close();
    if (hud.dock.on) hud.dock.close();
    const tabs = Object.entries(TABS)
      .filter(([, t]) => this.api.hosted || !t.hosted)
      .map(([id, t]) => railItem('tab', id, t.icon, t.name, `aria-selected="${id === k}"`));
    const rail = `
<nav class="rail" aria-label="Mục cài đặt">
  <h2>Cài đặt</h2>
  <div class="cats" role="tablist" aria-orientation="vertical">${tabs.join('')}</div>
  <p class="ver">Esc để đóng</p>
</nav>`;
    const el = $('#side');
    el.hidden = false;
    el.classList.toggle('solo', solo);
    el.innerHTML = `
${solo ? '' : rail}
<div class="pane">
  <header><h2>${title}</h2><button class="cx" title="Đóng (Esc)" aria-label="Đóng">${I.x}</button></header>
  <div class="pb">${html}</div>
</div>`;
    $('.cx', el).onclick = () => this.close();
    for (const b of el.querySelectorAll('[data-tab]')) b.onclick = () => this.open(b.dataset.tab);
    this.api.view();
    return el;
  }

  // ---------------------------------------------------- có số mới: vẽ lại mục đang xem, giữ chỗ cuộn
  redraw() {
    const top = $('#side .pb').scrollTop;
    this.open(this.side);
    $('#side .pb').scrollTop = top;
  }
  hostChanged() {
    if (['view', 'src', 'sys'].includes(this.side)) this.redraw();
  }
  historyChanged() {
    if (this.side !== 'use') return;
    const table = $('#side details');
    const wasOpen = table && table.open;
    this.redraw();
    if (wasOpen) $('#side details').open = true;
  }
}
