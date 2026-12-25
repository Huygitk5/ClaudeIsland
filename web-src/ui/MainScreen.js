// Lớp giao diện phủ lên đảo: ô giờ và thời tiết, thanh nút, dòng nguồn số liệu, và khung chứa các bảng.
import { kind, wname } from '../data/Weather.js';
import { DOW, clamp } from '../Util.js';
import { BuildPanel } from './BuildPanel.js';
import { $, esc, two } from './Dom.js';
import { Forecast } from './Forecast.js';
import { I, pic, wicon } from './Icons.js';
import { Labels } from './Labels.js';
import { Settings } from './Settings.js';

const DEMO_NAMES = { clear: 'quang', cloud: 'âm u', rain: 'mưa', storm: 'dông', fog: 'sương', snow: 'tuyết' };
const STALE = 45 * 6e4; // số liệu cũ hơn chừng này thì báo

const THERMOMETER = `
<svg viewBox="0 0 20 44" aria-hidden="true">
  <path d="M10 2a5 5 0 0 0-5 5v19.500a8.500 8.500 0 1 0 10 0V7a5 5 0 0 0-5-5Z" fill="none" stroke="#e8f0ff" stroke-width="2.200"/>
  <circle cx="10" cy="33" r="5" fill="#ff6b57"/>
  <rect id="merc" x="8.300" y="14" width="3.400" height="18" rx="1.700" fill="#ff6b57"/>
</svg>`;

const SHELL = `
<div id="bubs"></div>
<div id="drag" title=""></div>
<button id="wx" class="glass" aria-expanded="false" aria-controls="fc">
  <span id="wxi"></span>
  <span class="col"><b id="clk"></b><span id="date"></span></span>
  <i class="sep"></i>
  <span class="th">${THERMOMETER}</span>
  <span class="col"><b id="tmp"></b><span id="cond"></span></span>
  <span id="loc"></span>
</button>
<section id="fc" class="glass panel" hidden aria-label="Dự báo"></section>
<div id="bt" class="glass"></div>
<button id="menu" class="glass">${pic.build}Xây dựng đảo</button>
<section id="dockp" class="glass" hidden aria-label="Xây dựng đảo"></section>
<div id="selb" class="glass" hidden role="toolbar" aria-label="Chỉnh vật đang chọn"></div>
<div id="src" class="glass"></div>
<section id="side" class="glass panel" hidden></section>
<div id="toast" aria-live="polite" aria-atomic="true"></div>`;

export class MainScreen {
  constructor(api) {
    this.api = api;
    this.off = false; // đang ẩn các bảng
    $('#hud').innerHTML = SHELL;
    this.labels = new Labels(api);
    this.forecast = new Forecast(api);
    this.dock = new BuildPanel(this);
    this.settings = new Settings(this);

    this.addButton('b-set', 'gear', 'Cài đặt', () =>
      this.settings.side ? this.settings.close() : this.settings.open(),
    );
    if (api.hosted) {
      this.addButton('b-min', 'minus', 'Thu nhỏ', () => api.send('min'));
      this.addButton('b-x', 'x', 'Đóng đảo (app vẫn ở khay hệ thống)', () => api.send('close'));
      this.addResizeEdges();
    }
    $('#wx').onclick = () => this.forecast.toggle();
    $('#menu').onclick = () => this.dock.open();
    this.watchTitleBar();
  }

  addButton(id, icon, title, onclick) {
    const b = document.createElement('button');
    b.className = 'wb';
    b.innerHTML = I[icon];
    b.title = title;
    b.setAttribute('aria-label', title);
    b.id = id;
    b.onclick = onclick;
    $('#bt').append(b);
  }
  addResizeEdges() {
    for (const dir of ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw']) {
      const e = document.createElement('div');
      e.className = 'rz rz-' + dir;
      e.onpointerdown = () => this.api.send('resize', { dir });
      document.body.append(e);
    }
  }
  // Windows giữ chuột trong lúc kéo cửa sổ nên trang không nhận được dblclick: tự đếm hai lần nhấn
  watchTitleBar() {
    let last = 0;
    $('#drag').onpointerdown = e => {
      if (e.button !== 0) return;
      const now = performance.now();
      const double = now - last < 450;
      last = double ? 0 : now;
      this.api.send(double ? 'max' : 'drag');
    };
  }

  // ---------------------------------------------------- mỗi giây một lần, và khi có số mới
  update() {
    this.updateClock();
    this.updatePlace();
    this.labels.refresh();
    this.updateSource();
  }

  updateClock() {
    const { api } = this;
    const { wx } = api;
    const t = api.now();
    const off = wx ? wx.off * 1000 : -new Date().getTimezoneOffset() * 6e4;
    const d = new Date(t + off);
    const cur = api.wxAt();
    const day = wx && wx.days.find(x => t >= x.t && t < x.t + 864e5);
    const night = day ? t < day.sr || t > day.ss : d.getUTCHours() < 6 || d.getUTCHours() >= 18;

    $('#clk').textContent = two(d.getUTCHours()) + ':' + two(d.getUTCMinutes());
    $('#date').textContent = `${DOW[d.getUTCDay()]}, ${two(d.getUTCDate())}/${two(d.getUTCMonth() + 1)}`;
    const icon = cur ? kind(cur.code) + night : 'x';
    if (icon !== this.icon) {
      this.icon = icon;
      $('#wxi').innerHTML = wicon(cur ? kind(cur.code) : 'cloud', night);
    }

    $('#tmp').textContent = cur ? Math.round(cur.temp) + '°C' : '--°C';
    const demo = DEMO_NAMES[api.st.set.demoWx];
    if (demo) $('#cond').textContent = 'Xem thử: ' + demo;
    else $('#cond').textContent = cur ? wname(cur.code) : api.wxErr ? 'Mất kết nối' : 'Đang tải';
    if (cur) {
      const level = clamp((cur.temp + 5) / 45);
      $('#merc').setAttribute('y', 30 - level * 22);
      $('#merc').setAttribute('height', 4 + level * 22);
    }
    $('#wx').classList.toggle('shift', api.shift > 0);
  }

  updatePlace() {
    const { api } = this;
    const { city, auto } = api.st.set;
    $('#wx').title = (city ? city.name + '. ' : '') + 'Bấm để xem dự báo và tua thời gian';
    let name = city ? city.name : api.locBusy ? 'Đang tìm vị trí' : 'Chưa có vị trí';
    if (auto && city && city.src === 'ip') name += ' (ước lượng)';
    if (name === this.placeName) return;
    this.placeName = name;
    $('#loc').title = city ? city.addr || city.name : '';
    $('#loc').innerHTML = I.nav + `<span>${esc(name)}</span>`;
  }

  // dòng "Số liệu lúc…" ở góc phải dưới
  updateSource() {
    const { api } = this;
    const { usage: u, wx } = api;
    const old = u && u.okAt && Date.now() - u.okAt > STALE;
    let text = 'Đang nối với app';
    if (u && u.sample) text = 'Bản xem thử, số liệu Claude là mẫu';
    else if (u && u.okAt) {
      const at = new Date(u.okAt);
      text = `${old ? 'Số cũ, lúc' : 'Số liệu lúc'} ${two(at.getHours())}:${two(at.getMinutes())}`;
      if (u.source) text += ' · ' + u.source;
    } else if (u) text = u.error || 'Chưa có số liệu';

    const sample = wx && wx.sample;
    const key = text + ((u && u.note) || '') + (sample ? 1 : 0);
    if (key === this.sourceKey) return;
    this.sourceKey = key;
    const shown = esc(text) + (sample ? ' · thời tiết mẫu' : '');
    const cls = old || (u && u.error) ? 'warn' : '';
    if (!api.hosted) {
      $('#src').innerHTML = `<span class="${cls}">${shown}</span>`;
      return;
    }
    const title = esc(u && (u.error || u.note)) || 'Xem mức dùng theo giờ và theo ngày';
    $('#src').innerHTML = `
<button class="lk ${cls}" title="${title}"><span>${shown}</span></button>
<button class="rf" aria-label="Làm mới số liệu" title="Làm mới số liệu">${I.refresh}</button>`;
    $('#src .lk').onclick = () => (this.settings.side === 'use' ? this.settings.close() : this.settings.open('use'));
    $('#src .rf').onclick = () => {
      api.send('refresh');
      api.reloadWx();
      this.toast('Đang làm mới');
    };
  }

  // ---------------------------------------------------- mỗi khung hình
  // labels: các nhãn cần hiện, selected: chỗ của món đang chọn, idle: số giây không động tới chuột phím
  place(labels, selected, idle, W, H) {
    const { classList } = document.body;
    classList.toggle('fcopen', this.forecast.isOpen);
    classList.toggle('building', this.dock.on);
    const hide = this.off || (this.api.st.set.autohide && idle > 8 && !this.busy());
    classList.toggle('quiet', hide);
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    this.dock.toolbar.place(selected, rem, W, H);
    this.labels.place(labels, { hide, building: this.dock.on, rem, W, H });
  }
  busy() {
    return this.settings.side || this.dock.on || this.forecast.isOpen;
  }

  // bấm vào một chỗ hiện số liệu trên đảo
  focus(id) {
    if (!this.labels.ping(id)) this.settings.openData(id);
  }
  fullState(on) {
    document.body.classList.toggle('full', on);
    const e = $('#s-fs');
    if (e) e.checked = on;
  }
  toggle() {
    this.off = !this.off;
    if (!this.off) return;
    this.settings.close();
    this.forecast.close();
    this.dock.close();
    this.toast('Đã ẩn các bảng. Bấm H để hiện lại');
  }
  // lùi một bước; trả về false nếu không còn gì để đóng
  esc() {
    if (this.dock.back()) return true;
    if (this.settings.side) this.settings.close();
    else if (this.forecast.isOpen) this.forecast.close();
    else return false;
    return true;
  }
  toast(text) {
    const t = $('#toast');
    t.textContent = text;
    t.classList.add('on');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => t.classList.remove('on'), 2600);
  }
}
