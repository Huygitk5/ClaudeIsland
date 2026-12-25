import { I, pic, wicon } from './icons.js';
import { CATS, ITEMS } from '../items/index.js';
import { PAINTS } from '../world/terrain.js';
import { searchPlace } from '../data/locate.js';
import { CITIES, kind, searchCity, wname } from '../data/weather.js';
import { clamp } from '../util.js';
import { brush } from './icons.js';
import { METRICS, PLACES, PRESETS, read } from '../data/metrics.js';
import { TEMPLATES } from '../editor/templates.js';
import { chart, hover, say } from '../data/usage.js';

const $ = (s, r = document) => r.querySelector(s),
  esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const two = n => String(n).padStart(2, '0'),
  DOW = ['CN', 'Th 2', 'Th 3', 'Th 4', 'Th 5', 'Th 6', 'Th 7'];
const plain = s =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
const opts = v =>
  [['', 'Không hiện'], ...Object.entries(METRICS)]
    .map(([k, n]) => `<option value="${k}" ${k === (v || '') ? 'selected' : ''}>${n}</option>`)
    .join('');

// một dòng trong cột danh mục bên trái, dùng chung cho bảng xây dựng và bảng cài đặt
const item = (d, k, ic, n, on = '') =>
  `<button role="tab" data-${d}="${k}" title="${n}" ${on}>${I[ic]}<span>${n}</span></button>`;
// các mục của bảng cài đặt; mục có app = 1 chỉ có khi chạy trong app Windows
const TABS = [
  ['view', 'screen', 'Hiển thị'],
  ['use', 'chart', 'Mức dùng', 1],
  ['data', 'gauge', 'Chỗ hiện số liệu'],
  ['city', 'nav', 'Địa điểm'],
  ['src', 'db', 'Dữ liệu Claude', 1],
  ['sys', 'power', 'Hệ thống', 1],
];

export class Hud {
  constructor(a) {
    this.a = a;
    this.el = $('#hud');
    this.off = false;
    this.menu = 'home';
    this.pops = {};
    this.bubs = new Map();
    this.el.innerHTML = `
<div id="bubs"></div>
<div id="drag" title=""></div>
<button id="wx" class="glass" aria-expanded="false" aria-controls="fc"><span id="wxi"></span><span class="col"><b id="clk"></b><span id="date"></span></span><i class="sep"></i><span class="th"><svg viewBox="0 0 20 44" aria-hidden="true"><path d="M10 2a5 5 0 0 0-5 5v19.500a8.500 8.500 0 1 0 10 0V7a5 5 0 0 0-5-5Z" fill="none" stroke="#e8f0ff" stroke-width="2.200"/><circle cx="10" cy="33" r="5" fill="#ff6b57"/><rect id="merc" x="8.300" y="14" width="3.400" height="18" rx="1.700" fill="#ff6b57"/></svg></span><span class="col"><b id="tmp"></b><span id="cond"></span></span><span id="loc"></span></button>
<section id="fc" class="glass panel" hidden aria-label="Dự báo"></section>
<div id="bt" class="glass"></div>
<button id="menu" class="glass">${pic.build}Xây dựng đảo</button>
<section id="dockp" class="glass" hidden aria-label="Xây dựng đảo"></section>
<div id="selb" class="glass" hidden role="toolbar" aria-label="Chỉnh vật đang chọn"></div>
<div id="src" class="glass"></div>
<section id="side" class="glass panel" hidden></section>
<div id="toast" aria-live="polite" aria-atomic="true"></div>`;
    const bt = (id, ic, t, f) => {
      const b = document.createElement('button');
      b.className = 'wb';
      b.innerHTML = I[ic];
      b.title = t;
      b.setAttribute('aria-label', t);
      b.id = id;
      b.onclick = f;
      $('#bt').append(b);
    };
    bt('b-set', 'gear', 'Cài đặt', () => (this.side ? this.close() : this.openSet()));
    if (a.hosted) {
      bt('b-min', 'minus', 'Thu nhỏ', () => a.send('min'));
      bt('b-x', 'x', 'Đóng đảo (app vẫn ở khay hệ thống)', () => a.send('close'));
    }
    $('#wx').onclick = () => {
      if (!$('#fc').hidden) {
        this.fcClose();
        return;
      }
      $('#fc').hidden = false;
      $('#wx').setAttribute('aria-expanded', true);
      this.forecast();
    };
    // Windows giữ chuột trong lúc kéo cửa sổ nên trang không nhận được dblclick: tự đếm hai lần nhấn
    const D = $('#drag');
    let tap = 0;
    D.onpointerdown = e => {
      if (e.button !== 0) return;
      const n = performance.now(),
        dbl = n - tap < 450;
      tap = dbl ? 0 : n;
      a.send(dbl ? 'max' : 'drag');
    };
    if (a.hosted)
      for (const d of ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw']) {
        const e = document.createElement('div');
        e.className = 'rz rz-' + d;
        e.onpointerdown = () => a.send('resize', { dir: d });
        document.body.append(e);
      }
    $('#menu').onclick = () => this.build();
    this.home();
  }
  // ---------------------------------------------------- số liệu
  update() {
    const a = this.a,
      w = a.wx,
      t = a.now(),
      off = w ? w.off * 1000 : -new Date().getTimezoneOffset() * 6e4,
      d = new Date(t + off),
      c = a.wxAt(),
      dy = w && w.days.find(x => t >= x.t && t < x.t + 864e5),
      night = dy ? t < dy.sr || t > dy.ss : d.getUTCHours() < 6 || d.getUTCHours() >= 18;
    $('#clk').textContent = two(d.getUTCHours()) + ':' + two(d.getUTCMinutes());
    $('#date').textContent = `${DOW[d.getUTCDay()]}, ${two(d.getUTCDate())}/${two(d.getUTCMonth() + 1)}`;
    const k = c ? kind(c.code) + night : 'x';
    if (k !== this.wk) {
      this.wk = k;
      $('#wxi').innerHTML = c ? wicon(kind(c.code), night) : wicon('cloud', night);
    }
    $('#tmp').textContent = c ? Math.round(c.temp) + '°C' : '--°C';
    const dm = { clear: 'quang', cloud: 'âm u', rain: 'mưa', storm: 'dông', fog: 'sương', snow: 'tuyết' }[
      a.st.set.demoWx
    ];
    $('#cond').textContent = dm ? 'Xem thử: ' + dm : c ? wname(c.code) : a.wxErr ? 'Mất kết nối' : 'Đang tải';
    if (c) {
      const q = clamp((c.temp + 5) / 45);
      $('#merc').setAttribute('y', 30 - q * 22);
      $('#merc').setAttribute('height', 4 + q * 22);
    }
    $('#wx').title = (a.st.set.city ? a.st.set.city.name + '. ' : '') + 'Bấm để xem dự báo và tua thời gian';
    $('#wx').classList.toggle('shift', a.shift > 0);
    const ct = a.st.set.city,
      ln =
        (ct ? ct.name : a.locBusy ? 'Đang tìm vị trí' : 'Chưa có vị trí') +
        (a.st.set.auto && ct && ct.src === 'ip' ? ' (ước lượng)' : '');
    if (ln !== this.ln) {
      this.ln = ln;
      $('#loc').title = ct ? ct.addr || ct.name : '';
      $('#loc').innerHTML = I.nav + `<span>${esc(ln)}</span>`;
    }
    const u = a.usage,
      now = Date.now();
    for (const e of this.bubs.values()) this.fill(e);
    const old = u && u.okAt && now - u.okAt > 45 * 6e4,
      H = u && u.okAt ? new Date(u.okAt) : null;
    const s = !u
      ? 'Đang nối với app'
      : u.sample
        ? 'Bản xem thử, số liệu Claude là mẫu'
        : H
          ? `${old ? 'Số cũ, lúc' : 'Số liệu lúc'} ${two(H.getHours())}:${two(H.getMinutes())}${u.source ? ' · ' + u.source : ''}`
          : u.error || 'Chưa có số liệu';
    const key = s + ((u && u.note) || '') + (w && w.sample ? 1 : 0);
    if (key !== this.sk) {
      this.sk = key;
      const tx = `${esc(s)}${w && w.sample ? ' · thời tiết mẫu' : ''}`,
        cl = old || (u && u.error) ? 'warn' : '';
      $('#src').innerHTML =
        `${a.hosted ? `<button class="lk ${cl}" title="${esc(u && (u.error || u.note)) || 'Xem mức dùng theo giờ và theo ngày'}"><span>${tx}</span></button>` : `<span class="${cl}">${tx}</span>`}${a.hosted ? `<button class="rf" aria-label="Làm mới số liệu" title="Làm mới số liệu">${I.refresh}</button>` : ''}`;
      const lk = $('#src .lk');
      if (lk) lk.onclick = () => (this.side === 'use' ? this.close() : this.openSet('use'));
      const b = $('#src .rf');
      if (b)
        b.onclick = () => {
          a.send('refresh');
          a.reloadWx();
          this.toast('Đang làm mới');
        };
    }
  }
  // nhãn số liệu: mỗi chỗ được gắn có một nhãn, dựng lại khi đổi loại số liệu
  fill(e) {
    const m = e.dataset.m,
      d = read(this.a.usage, m);
    if (e.kind !== m) {
      e.kind = m;
      e.classList.toggle('talk', m === 'status');
      const ic = { five: pic.bolt, week: pic.drop, fiveReset: pic.ship, weekReset: pic.ship }[m];
      e.innerHTML =
        m === 'status'
          ? '<i class="dot"></i><span></span>'
          : `${ic}<div><b></b><span></span>${m === 'five' || m === 'week' ? `<div class="bar ${m === 'five' ? 'g' : 'b'}"><i></i></div>` : ''}</div>`;
    }
    if (e.mini && d.used !== null) d.text = `đã dùng ${d.used}%`;
    const s = $('span', e),
      b = $('b', e),
      r = $('.bar', e),
      o = $('.dot', e);
    if (s.textContent !== d.text) s.textContent = d.text;
    if (b && b.textContent !== d.title) b.textContent = d.title;
    if (o) o.className = 'dot ' + d.lv;
    if (r) {
      r.className = 'bar ' + (m === 'five' ? 'g ' : 'b ') + d.lv;
      r.firstChild.style.width = (d.used || 0) + '%';
    }
  }
  place(L, sel, idle, W, Hh) {
    document.body.classList.toggle('fcopen', !$('#fc').hidden);
    document.body.classList.toggle('building', this.menu === 'build');
    const hide = this.off || (this.a.st.set.autohide && idle > 8 && !this.busy());
    document.body.classList.toggle('quiet', hide);
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize),
      top = 1.2 * rem,
      tool = this.a.isle.tool;
    if (sel || tool) {
      const e = $('#selb'),
        w = e.offsetWidth,
        h = e.offsetHeight,
        d = $('#dockp'),
        left = d.offsetLeft + d.offsetWidth + rem * 0.8,
        low = Hh - h - rem * 1.2,
        [x, y] = tool ? [(left + W) / 2, 0] : sel;
      e.style.transform = `translate(${clamp(x - w / 2, left, Math.max(left, W - w - rem)).toFixed(1)}px,${(tool ? low : clamp(y + rem * 1.6, top, low)).toFixed(1)}px)`;
    }
    // chấm nháy đổi cùng nhịp với khung hình 3D: hiệu ứng CSS chạy liên tục bắt máy ghép lại cả cửa sổ theo tần số màn hình (tới 240 lần mỗi giây)
    for (const e of this.bubs.values()) {
      const o = e.dataset.m === 'status' && $('.dot', e);
      if (o)
        o.style.opacity = o.classList.contains('on')
          ? (0.65 + 0.35 * Math.cos((performance.now() / 1400) * Math.PI * 2)).toFixed(2)
          : '';
    }
    const seen = new Set(),
      wb = hide ? null : $('#wx').getBoundingClientRect(),
      used = wb ? [[wb.left, wb.top, wb.width, wb.height]] : [];
    for (const { id, m, x, y, ok, side } of L) {
      seen.add(id);
      let e = this.bubs.get(id);
      if (!e) {
        e = document.createElement('div');
        e.className = 'bub no';
        e.dataset.m = m;
        e.mini = id[0] === 'i';
        $('#bubs').append(e);
        this.bubs.set(id, e);
        this.fill(e);
      } else if (e.dataset.m !== m) {
        e.dataset.m = m;
        this.fill(e);
      }
      const show = ok && x > -20 && x < W + 20 && y > -20 && y < Hh && this.menu !== 'build';
      e.classList.toggle('no', !show || (hide && !this.pops[id]));
      if (!show) continue;
      const w = e.offsetWidth,
        h = e.offsetHeight,
        beside = side && x + rem * 1.2 + w < W - rem;
      e.classList.toggle('side', !!beside);
      let lx = clamp(beside ? x + rem * 1.2 : x - w / 2, rem, Math.max(rem, W - w - rem)),
        ly = clamp(beside ? y - h * 0.3 : y - h - rem * 0.7, top, Hh - h - rem);
      for (let g = 0, dn = false; g < 12; g++) {
        const q = used.find(q => lx < q[0] + q[2] && lx + w > q[0] && ly < q[1] + q[3] && ly + h > q[1]);
        if (!q) break;
        dn = dn || q[1] - h - rem * 0.5 < top;
        ly = dn ? q[1] + q[3] + rem * 0.5 : q[1] - h - rem * 0.5;
      }
      used.push([lx, ly, w, h]); // nhãn chồng nhau thì xếp lên trên
      e.style.transform = `translate(${lx.toFixed(1)}px,${ly.toFixed(1)}px)`;
      e.style.setProperty('--tx', clamp(x - lx, 18, w - 18) + 'px');
    }
    for (const [id, e] of this.bubs)
      if (!seen.has(id)) {
        e.remove();
        this.bubs.delete(id);
      }
  }
  busy() {
    return this.side || this.menu !== 'home' || !$('#fc').hidden;
  }
  focus(k) {
    const e = this.bubs.get(k);
    if (!e) {
      this.openData(k);
      return;
    }
    this.pops[k] = 1;
    e.classList.remove('ping');
    void e.offsetWidth;
    e.classList.add('ping');
    clearTimeout(this['t' + k]);
    this['t' + k] = setTimeout(() => {
      delete this.pops[k];
    }, 4500);
  }
  fullState(on) {
    document.body.classList.toggle('full', on);
    const e = $('#s-fs');
    if (e) e.checked = on;
  }
  toggle() {
    this.off = !this.off;
    if (this.off) {
      this.close();
      this.fcClose();
      this.home();
      this.toast('Đã ẩn các bảng. Bấm H để hiện lại');
    }
  }
  wake() {}
  // lùi một bước; trả về false nếu không còn gì để đóng
  esc() {
    const i = this.a.isle;
    if (i.tool) {
      i.pick(null);
      this.mark();
    } else if (i.erase) {
      i.setErase(false);
      this.mark();
    } else if (i.sel) i.select(null);
    else if (this.menu !== 'home') {
      if (this.pane) this.fold();
      else this.home();
    } else if (this.side) this.close();
    else if (!$('#fc').hidden) this.fcClose();
    else return false;
    return true;
  }
  toast(m) {
    const t = $('#toast');
    t.textContent = m;
    t.classList.add('on');
    clearTimeout(this.tt);
    this.tt = setTimeout(() => t.classList.remove('on'), 2600);
  }
  // ---------------------------------------------------- dự báo + tua thời gian
  // đóng dự báo thì đồng hồ và trời về lại hiện tại
  fcClose() {
    if ($('#fc').hidden) return;
    $('#fc').hidden = true;
    $('#wx').setAttribute('aria-expanded', false);
    if (this.a.shift) this.a.setShift(0);
  }
  forecast() {
    const a = this.a,
      w = a.wx,
      f = $('#fc');
    if (!w) {
      f.innerHTML = `<p>${a.wxErr ? 'Không lấy được thời tiết (' + esc(a.wxErr) + '). App sẽ tự thử lại.' : 'Đang tải dự báo'}</p>`;
      return;
    }
    const hr = t => two(new Date(t + w.off * 1000).getUTCHours()) + 'h',
      nt = t => {
        const d = w.days.find(x => t >= x.t && t < x.t + 864e5);
        return d ? t < d.sr || t > d.ss : false;
      },
      H = w.hours
        .filter(h => h.t > Date.now() - 36e5)
        .filter((_, i) => i % 3 === 0)
        .slice(0, 8),
      hm = t => {
        const d = new Date(t + w.off * 1000);
        return two(d.getUTCHours()) + ':' + two(d.getUTCMinutes());
      };
    f.innerHTML = `<h2>${esc(a.st.set.city ? a.st.set.city.name : '')}</h2>${a.st.set.city && a.st.set.city.addr && a.st.set.city.addr !== a.st.set.city.name ? `<p class="ad">${esc(a.st.set.city.addr)}</p>` : ''}<p class="sub">Cảm giác ${Math.round(w.cur.feels)}°C · ẩm ${Math.round(w.cur.hum)}% · gió ${Math.round(w.cur.wind)} km/h<br>Mặt trời mọc ${hm(w.days[0].sr)}, lặn ${hm(w.days[0].ss)}</p>
<div class="hrs">${H.map((h, i) => `<div><span>${i ? hr(h.t) : 'Giờ này'}</span>${wicon(kind(h.code), nt(h.t))}<b>${Math.round(h.temp)}°</b><small>${h.pop ? h.pop + '%' : ''}</small></div>`).join('')}</div>
<div class="dys">${w.days
      .slice(1, 6)
      .map(
        d =>
          `<div><span>${DOW[new Date(d.t + w.off * 1000).getUTCDay()]}</span>${wicon(kind(d.code), false)}<span class="cn">${wname(d.code)}</span><b>${Math.round(d.min)}° / ${Math.round(d.max)}°</b></div>`,
      )
      .join('')}</div>
<label for="sh">Tua thời gian trên đảo: <b id="shv"></b></label><input id="sh" type="range" min="0" max="24" step="0.25" value="${a.shift}"><small class="cr">Thời tiết: Open-Meteo.com (CC BY 4.0). Địa chỉ: © OpenStreetMap contributors, BigDataCloud</small>`;
    const s = $('#sh'),
      v = () => {
        $('#shv').textContent = a.shift
          ? `sau ${String(Math.round(a.shift * 4) / 4).replace('.', ',')} giờ`
          : 'hiện tại';
      };
    v();
    s.oninput = () => {
      a.setShift(+s.value);
      v();
    };
  }
  // ---------------------------------------------------- xây dựng đảo: cột danh mục bên trái, bấm danh mục thì mở cột món bên cạnh
  home() {
    this.menu = 'home';
    const i = this.a.isle;
    if (i && i.on) {
      i.leave();
      this.a.buildView();
      this.tn = this.sn = null;
    }
    $('#dockp').hidden = true;
    $('#selb').hidden = true;
  }
  build(cat) {
    this.menu = 'build';
    this.close();
    this.fcClose();
    if (this.off) this.toggle();
    this.a.isle.enter();
    const d = $('#dockp');
    d.hidden = false;
    this.cat = null;
    d.innerHTML = `<nav class="rail" aria-label="Danh mục"><h2>Xây dựng đảo</h2><div class="cats" role="tablist" aria-orientation="vertical">${item('t', 'tpl', 'map', 'Mẫu đảo')}${item('t', 'land', 'shovel', 'Địa hình')}<hr>${item('t', 'all', 'search', 'Tìm món')}${CATS.map(([k, n]) => item('t', k, k, n)).join('')}</div>
<div class="foot"><div id="ask" hidden><button data-c="clear">Dọn hết đồ, giữ đất</button><button data-c="reset">Về đảo ban đầu</button></div><button data-c="erase" aria-pressed="false" title="Quét chuột qua các món để xóa">${I.eraser}<span>Xóa nhanh</span></button><div class="duo"><button data-c="undo" title="Hoàn tác (Ctrl+Z)" aria-label="Hoàn tác">${I.undo}</button><button data-c="redo" title="Làm lại (Ctrl+Y)" aria-label="Làm lại">${I.redo}</button><button data-c="view" title="Về góc nhìn ban đầu (Home)" aria-label="Về góc nhìn ban đầu">${I.home}</button><button data-c="more" aria-expanded="false" aria-controls="ask" title="Dọn đảo: dọn hết đồ hoặc về đảo ban đầu" aria-label="Dọn đảo">${I.trash}</button></div><button data-c="ok" class="pri">Xong</button></div></nav>
<div class="pane" hidden><header><h2 id="ptt"></h2><button class="cx" data-c="fold" title="Đóng danh mục (H)" aria-label="Đóng danh mục">${I.x}</button></header><form class="find" role="search">${I.search}<input id="fq" type="search" placeholder="Tìm trong ${Object.keys(ITEMS).length} món" autocomplete="off" aria-label="Tìm món"></form><div id="body"></div></div>`;
    d.onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      const { t, c, k, b: br, p, tpl, save, del } = b.dataset,
        i = this.a.isle;
      if (t) {
        if (t === this.cat && !$('#fq').value) this.fold();
        else {
          $('#fq').value = '';
          this.tab(t);
          if (t === 'all') $('#fq').focus();
        }
      } else if (c === 'undo' || c === 'redo') this.undo(c);
      else if (c === 'view') this.a.home();
      else if (c === 'ok') this.home();
      else if (c === 'fold') this.fold();
      else if (c === 'erase') {
        i.setErase(!i.erase);
        if (!i.erase && this.cat === 'land') i.setTerrain(true);
        this.mark();
        if (i.erase) this.toast('Bấm hoặc giữ chuột quét qua các món để xóa. Esc để thôi');
      } else if (c === 'more') {
        const h = !$('#ask').hidden;
        $('#ask').hidden = h;
        b.setAttribute('aria-expanded', !h);
      } else if (c === 'reset' || c === 'clear') {
        c === 'reset' ? i.resetAll() : i.clearItems();
        $('#ask').hidden = true;
        $('[data-c=more]').setAttribute('aria-expanded', false);
        this.toast((c === 'reset' ? 'Đã về đảo ban đầu' : 'Đã dọn hết đồ') + '. Ctrl+Z để hoàn tác');
        if (this.cat === 'land') i.setTerrain(true);
        this.mark();
      } else if (tpl) {
        this.a.template(tpl);
        this.toast('Đã dựng xong, giờ bạn xây tiếp nhé. Ctrl+Z để quay lại đảo cũ');
        this.tab('tpl');
      } else if (c === 'keep') {
        this.toast(this.a.stash() ? 'Đã lưu đảo hiện tại' : 'Đã đủ 8 bản lưu, hãy xóa bớt');
        this.tab('tpl');
      } else if (del) {
        if (!b.classList.contains('sure')) {
          b.classList.add('sure');
          b.textContent = 'Xóa hẳn?';
          setTimeout(() => {
            if (b.isConnected) {
              b.classList.remove('sure');
              b.innerHTML = I.trash;
            }
          }, 3000);
        } else {
          this.a.drop(del);
          this.tab('tpl');
          this.toast('Đã xóa bản lưu');
        }
      } else if (save) {
        this.a.load(save);
        this.toast('Đã mở đảo đã lưu. Ctrl+Z để quay lại');
        this.tab('tpl');
      } else if (k) {
        i.pick(i.tool === k ? null : k);
        if (!i.tool && this.cat === 'land') i.setTerrain(true);
        this.mark();
        if (i.tool)
          this.toast(
            ITEMS[k].line
              ? 'Bấm để đặt, giữ và kéo để đặt thành hàng'
              : 'Bấm lên đảo để đặt. Chuột phải hoặc Esc để thôi',
          );
      } else if (br) {
        if (!i.terrain) i.setTerrain(true);
        i.brush.t = br;
        this.mark();
        const tip = {
          lake: 'Giữ và kéo trên đất để đào hồ',
          river: 'Kéo từ hồ hoặc chỗ cao xuống thấp. Bấm một cái thì nước tự tìm đường chảy',
          mount: 'Bấm lên đất: dựng gò đá có hồ, thác đổ về phía bạn',
          dry: 'Quét lên hồ hoặc suối bạn đã tạo để xóa',
        }[br];
        if (tip) this.toast(tip);
      } else if (p) {
        if (!i.terrain) i.setTerrain(true);
        i.brush.t = +p;
        this.mark();
      }
      if (document.activeElement === b) b.blur(); // để phím tắt không bấm lại nút vừa bấm
    };
    $('.find', d).onsubmit = e => e.preventDefault();
    $('#fq').oninput = e => {
      const q = plain(e.target.value.trim());
      q ? this.find(q) : this.tab(this.cat);
    };
    this.show(false);
    this.hist();
    this.mark();
    if (cat) this.tab(cat);
  }
  get pane() {
    const p = $('#dockp .pane');
    return this.menu === 'build' && !!p && !p.hidden;
  }
  // mở/đóng cột món; món hoặc cọ đang cầm vẫn giữ nguyên để đặt tiếp khi bảng đã gọn
  show(on) {
    $('#dockp .pane').hidden = !on;
    this.a.buildView();
  }
  fold() {
    if (!this.cat) {
      this.tab('tpl');
      return;
    }
    this.show(!this.pane);
    this.mark();
  }
  hist() {
    const i = this.a.isle;
    if (this.menu !== 'build') return;
    $('[data-c=undo]').disabled = !i.undoL.length;
    $('[data-c=redo]').disabled = !i.redoL.length;
  }
  // lưới món: ảnh đại diện chỉ dựng khi cuộn tới
  grid(L, empty) {
    const B = $('#body');
    B.className = 'grid';
    B.innerHTML = L.length
      ? L.map(
          ([k, v]) =>
            `<button data-k="${k}" title="${v.n}"><img alt="" width="84" height="84"><span>${v.n}</span></button>`,
        ).join('')
      : `<p class="none">${empty}</p>`;
    B.scrollTop = 0;
    if (this.io) this.io.disconnect();
    const id = (this.tid = Symbol()),
      Q = [];
    let on = false;
    const go = () => {
      if (this.tid !== id) return;
      const e = performance.now() + 9;
      while (Q.length && performance.now() < e) {
        const m = Q.shift();
        m.src = this.a.thumbs.get(m.parentNode.dataset.k);
      }
      if (Q.length) setTimeout(go, 0);
      else on = false;
    };
    this.io = new IntersectionObserver(
      E => {
        for (const e of E)
          if (e.isIntersecting) {
            this.io.unobserve(e.target);
            Q.push(e.target);
          }
        if (Q.length && !on) {
          on = true;
          go();
        }
      },
      { root: B, rootMargin: '160px' },
    );
    B.querySelectorAll('img').forEach(m => this.io.observe(m));
    this.mark();
  }
  find(q) {
    const i = this.a.isle;
    i.setTerrain(false);
    const w = q.split(/\s+/),
      L = Object.entries(ITEMS).filter(([, v]) => {
        const n = plain(v.n + ' ' + (CATS.find(c => c[0] === v.cat) || ['', ''])[1]);
        return w.every(x => n.includes(x));
      });
    this.head('Kết quả tìm', L.length);
    this.grid(L, 'Không có món nào khớp. Thử từ ngắn hơn, ví dụ: xe, cây, cá');
  }
  head(n, c) {
    $('#ptt').innerHTML = esc(n) + (c === undefined ? '' : `<small>${c} món</small>`);
  }
  tab(t) {
    this.cat = t;
    const i = this.a.isle,
      B = $('#body');
    if (this.io) this.io.disconnect();
    this.tid = null;
    i.pick(null);
    i.setTerrain(t === 'land');
    if (t !== 'land') i.setErase(false);
    this.show(true);
    $('#ask').hidden = true;
    $('[data-c=more]').setAttribute('aria-expanded', false);
    $('.find').hidden = t === 'tpl' || t === 'land';
    if (t === 'tpl') {
      this.head('Mẫu đảo');
      B.className = 'tpls';
      const S = this.a.st.saves,
        day = n => {
          const d = new Date(n);
          return `${two(d.getHours())}:${two(d.getMinutes())} ${two(d.getDate())}/${two(d.getMonth() + 1)}`;
        };
      B.innerHTML = `<h3>Chọn một mẫu rồi xây tiếp. Đảo đang có được tự lưu lại bên dưới.</h3><div class="cardx">${TEMPLATES.map(t => `<button data-tpl="${t.id}"><img alt="" loading="lazy" src="tpl/${t.id}.jpg"><b>${t.n}</b><small>${t.d}</small></button>`).join('')}</div><h3>Đảo của tôi</h3><div class="cardx"><button data-c="keep" class="plus">${I.disk}<b>Lưu đảo hiện tại</b><small>${S.filter(s => !s.auto).length}/8 bản</small></button>${S.map(s => `<div class="sv"><button data-save="${s.id}">${s.img ? `<img alt="" src="${esc(s.img)}">` : ''}<b>${esc(s.n)}</b><small>${day(s.at)}, ${s.items.length} món</small></button><button class="rm" data-del="${s.id}" title="Xóa bản lưu" aria-label="Xóa bản lưu ${esc(s.n)}">${I.trash}</button></div>`).join('')}</div>`;
      B.scrollTop = 0;
    } else if (t === 'land') {
      this.head('Địa hình');
      B.className = 'landp';
      const br = (k, n) => `<button data-b="${k}" title="${n}">${brush[k]}<span>${n}</span></button>`;
      B.innerHTML = `<div class="grp"><h3>Tạo hình</h3><div class="cards">${br('up', 'Nâng đất')}${br('down', 'Hạ, đào biển')}${br('step', 'Tạo bậc cao')}${br('flat', 'Làm phẳng')}${br('smooth', 'Làm mượt')}${br('orig', 'Trả đất cũ')}</div></div><div class="grp"><h3>Nước</h3><div class="cards">${br('lake', 'Hồ nước')}${br('river', 'Suối, thác')}${br('mount', 'Hồ và thác mẫu')}${br('dry', 'Rút nước')}</div></div><div class="grp"><h3>Sơn nền</h3><div class="cards">${PAINTS.map((p, n) => (p ? `<button data-p="${n}"><i class="sw" style="background:${p.c}"></i><span>${p.n}</span></button>` : '')).join('')}</div></div><div class="grp sl"><label>Cỡ cọ<input id="bz" type="range" min=".6" max="6" step=".1" value="${i.brush.r}"></label><label>Độ mạnh<input id="bs" type="range" min="0" max="1" step=".05" value="${i.brush.s}"></label><small>Giữ chuột trái để vẽ, giữ chuột phải và kéo để xoay 360°</small></div>`;
      $('#bz').oninput = e => {
        i.brush.r = +e.target.value;
      };
      $('#bs').oninput = e => {
        i.brush.s = +e.target.value;
      };
    } else {
      const L = Object.entries(ITEMS).filter(([, v]) => t === 'all' || v.cat === t);
      this.head(t === 'all' ? 'Tất cả' : CATS.find(c => c[0] === t)[1], L.length);
      this.grid(L, '');
    }
    this.mark();
  }
  mark() {
    const i = this.a.isle;
    if (this.menu !== 'build') return;
    const q = $('#fq').value.trim();
    $('#dockp')
      .querySelectorAll('[data-t]')
      .forEach(b => b.setAttribute('aria-selected', !q && b.dataset.t === this.cat));
    $('[data-c=erase]').setAttribute('aria-pressed', !!i.erase);
    $('#body')
      .querySelectorAll('[data-k],[data-b],[data-p]')
      .forEach(b => {
        const d = b.dataset;
        b.setAttribute('aria-pressed', d.k ? i.tool === d.k : !!i.terrain && String(i.brush.t) === (d.b || d.p));
      });
  }
  size(f) {
    const i = this.a.isle;
    i.brush.r = clamp(i.brush.r * f, 0.6, 6);
    const b = $('#bz');
    if (b) b.value = i.brush.r;
  }
  btns(L) {
    return L.map(([a, i, t]) => `<button data-a="${a}" title="${t}" aria-label="${t}">${I[i]}</button>`).join('');
  }
  // thanh công cụ của món đang chọn, có cả ô gắn số liệu
  selected(it) {
    const s = $('#selb');
    if (this.a.isle.tool) return;
    s.hidden = !it || this.menu !== 'build';
    if (!it) {
      this.sn = null;
      return;
    }
    this.mark();
    const D = ITEMS[it.k];
    if (this.sn === it) return;
    this.sn = it;
    s.innerHTML =
      `<b>${D.n}</b>` +
      this.btns([
        ['rl', 'rotl', 'Xoay trái (R)'],
        ['rr', 'rot', 'Xoay phải (E)'],
        ['small', 'zoomOut', 'Nhỏ lại (-)'],
        ['big', 'zoomIn', 'To lên (+)'],
        ['up', 'up', 'Nâng cao (PageUp)'],
        ['dn', 'down', 'Hạ thấp (PageDown)'],
        ...(D.v > 1 ? [['look', 'palette', 'Đổi kiểu (V)']] : []),
        ['dup', 'copy', 'Nhân bản (D)'],
        ['del', 'trash', 'Xóa (Delete)'],
      ]) +
      `<label class="mt" title="Hiện số liệu Claude trên món này">${I.gauge}<select aria-label="Số liệu hiện trên món này">${opts(it.m)}</select></label>`;
    s.onclick = e => {
      const b = e.target.closest('button');
      if (b) {
        this.a.isle.act(b.dataset.a);
        b.blur();
      }
    };
    $('select', s).onchange = e => {
      const v = e.target.value;
      e.target.blur();
      this.a.isle.edit(it, { m: v || undefined });
      this.toast(v ? `${METRICS[v]} sẽ hiện trên ${D.n.toLowerCase()} khi bấm Xong` : 'Đã bỏ số liệu khỏi món này');
    };
  }
  // thanh công cụ của món sắp đặt
  tool() {
    const i = this.a.isle,
      s = $('#selb'),
      k = i.tool;
    if (this.menu !== 'build') return;
    if (!k) {
      if (this.tn) {
        this.tn = null;
        this.sn = null;
        s.hidden = !i.sel;
      }
      return;
    }
    if (this.tn === k) return;
    this.tn = k;
    this.sn = null;
    const D = ITEMS[k];
    s.hidden = false;
    s.innerHTML =
      `<b>${D.n}</b>` +
      this.btns([
        ['rl', 'rotl', 'Xoay trái (R)'],
        ['rr', 'rot', 'Xoay phải (E)'],
        ['small', 'zoomOut', 'Nhỏ lại (-)'],
        ['big', 'zoomIn', 'To lên (+)'],
        ...(D.v > 1 ? [['look', 'palette', 'Đổi kiểu (V)']] : []),
        ['x', 'x', 'Thôi đặt (Esc)'],
      ]);
    s.onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      b.blur();
      if (b.dataset.a === 'x') {
        i.pick(null);
        this.mark();
      } else {
        i.tune(b.dataset.a);
        if (b.dataset.a === 'look') this.toast(`Kiểu ${(i.next % D.v) + 1}/${D.v}`);
      }
    };
  }
  undo(c = 'undo') {
    if (this.menu === 'build')
      this.toast(
        this.a.isle[c]()
          ? c === 'undo'
            ? 'Đã hoàn tác'
            : 'Đã làm lại'
          : c === 'undo'
            ? 'Chưa có gì để hoàn tác'
            : 'Chưa có gì để làm lại',
      );
  }
  // ---------------------------------------------------- địa điểm, cài đặt
  close() {
    if (this.side === 'data' && !this.a.st.set.mt) {
      this.a.setMap({});
      this.toast('Chọn lại chỗ hiện số liệu trong Cài đặt ở góc phải trên');
    }
    this.side = null;
    $('#side').hidden = true;
    this.a.view();
    const f = this.after;
    this.after = null;
    if (f) f();
  }
  // ---------------------------------------------------- chọn chỗ hiện số liệu
  openData(hot) {
    const a = this.a,
      mt = a.st.set.mt,
      first = !mt,
      L = a.isle.items.filter(i => i.m);
    const s = this.open(
      'data',
      first ? 'Bạn muốn xem số liệu Claude ở đâu?' : 'Chỗ hiện số liệu',
      `<p class="sub">Mỗi chỗ hiện một loại, chọn trùng nhau cũng được.</p><div class="seg" id="pre" style="--c:3">${PRESETS.map(([n], i) => `<button data-i="${i}">${n}</button>`).join('')}</div><h3>Có sẵn trên đảo</h3>${PLACES.map(([k, n, d]) => `<label class="row ${hot === k ? 'hot' : ''}"><span>${n}<small>${d}</small></span><select data-k="${k}">${opts((mt || {})[k])}</select></label>`).join('')}<h3>Gắn lên món bạn đặt</h3>${L.map((i, n) => `<label class="row"><span>${ITEMS[i.k].n}</span><select data-n="${n}">${opts(i.m)}</select></label>`).join('')}<p class="sub">${L.length ? 'Muốn thêm' : 'Chưa có món nào'}: vào Xây dựng đảo, bấm chọn một món rồi chọn số liệu trên thanh công cụ. Nhóm Bảng số liệu có cột pin, nhiệt kế, đồng hồ cát đầy vơi theo mức thật.</p><button class="wide" id="gob">Mở nhóm Bảng số liệu</button>`,
      first,
    );
    s.querySelectorAll('select').forEach(e => {
      e.onchange = () => {
        if (e.dataset.k) {
          a.setMap({ ...(a.st.set.mt || {}), [e.dataset.k]: e.value });
        } else a.isle.edit(L[+e.dataset.n], { m: e.value || undefined });
        e.blur();
      };
    });
    $('#pre').onclick = e => {
      const b = e.target.closest('button');
      if (b) {
        a.setMap({ ...PRESETS[+b.dataset.i][1] });
        this.openData();
      }
    };
    $('#gob').onclick = () => this.build('gauge');
  }
  // khung chung của bảng cài đặt: mục bên trái, nội dung bên phải; solo = câu hỏi lần đầu mở, không kèm danh sách mục
  open(k, title, html, solo) {
    this.side = k;
    this.off = false;
    this.fcClose();
    if (this.menu !== 'home') this.home();
    const s = $('#side');
    s.hidden = false;
    s.classList.toggle('solo', !!solo);
    s.innerHTML = `${
      solo
        ? ''
        : `<nav class="rail" aria-label="Mục cài đặt"><h2>Cài đặt</h2><div class="cats" role="tablist" aria-orientation="vertical">${TABS.filter(
            t => this.a.hosted || !t[3],
          )
            .map(([id, ic, n]) => item('tab', id, ic, n, `aria-selected="${id === k}"`))
            .join('')}</div><p class="ver">Esc để đóng</p></nav>`
    }<div class="pane"><header><h2>${title}</h2><button class="cx" title="Đóng (Esc)" aria-label="Đóng">${I.x}</button></header><div class="pb">${html}</div></div>`;
    $('.cx', s).onclick = () => this.close();
    s.querySelectorAll('[data-tab]').forEach(b => {
      b.onclick = () => {
        const t = b.dataset.tab;
        t === 'data' ? this.openData() : t === 'city' ? this.openCity() : this.openSet(t);
      };
    });
    this.a.view();
    return s;
  }
  // app báo cài đặt vừa đổi: vẽ lại mục đang xem, giữ chỗ cuộn
  hostChanged() {
    if (!['view', 'src', 'sys'].includes(this.side)) return;
    const t = $('#side .pb').scrollTop;
    this.openSet(this.side);
    $('#side .pb').scrollTop = t;
  }
  histChanged() {
    if (this.side === 'use') {
      const t = $('#side .pb').scrollTop,
        o = $('#side details'),
        was = o && o.open;
      this.openSet('use');
      $('#side .pb').scrollTop = t;
      if (was) $('#side details').open = true;
    }
  }
  openCity(first) {
    if (first && this.side === 'data') {
      this.after = () => this.openCity(true);
      return;
    }
    const c = this.a.st.set.city,
      s = this.open(
        'city',
        first ? 'Chưa lấy được vị trí, đảo của bạn ở đâu?' : 'Địa điểm',
        `<p class="sub">Trời trên đảo sẽ theo thời tiết và giờ của nơi này.</p><button id="here" class="wide" aria-pressed="${!!this.a.st.set.auto}">${I.nav}<span>Vị trí hiện tại<small></small></span></button><form><input id="cq" type="search" placeholder="Tìm đường, phường, thành phố" autocomplete="off" aria-label="Tìm địa điểm"><button aria-label="Tìm">${I.search}</button></form>${this.a.hosted ? `<button id="winl" class="wide" ${c && c.src === 'gps' ? 'hidden' : ''}>Bật định vị Windows để có địa chỉ chính xác</button>` : ''}<div id="cl" class="list"></div>`,
        first,
      ),
      L = $('#cl');
    const show = l => {
      L.innerHTML = l.length
        ? l
            .map(
              (x, i) =>
                `<button data-i="${i}" aria-pressed="${!this.a.st.set.auto && !!c && c.name === x.name}">${esc(x.name)}<small>${esc(x.sub || '')}</small></button>`,
            )
            .join('')
        : '<p>Không tìm thấy, thử tên khác nhé.</p>';
      L.onclick = e => {
        const b = e.target.closest('button');
        if (b) {
          this.a.setCity(l[+b.dataset.i]);
          this.close();
        }
      };
    };
    show(CITIES);
    const at = this.a.st.set.auto;
    $('#here small').textContent = this.a.locBusy
      ? 'Đang tìm'
      : at && this.a.locErr
        ? 'Chưa lấy được, bấm để thử lại'
        : at && c && c.src === 'gps'
          ? `${c.addr || c.name}${c.acc ? ` (sai số khoảng ${c.acc >= 1000 ? (c.acc / 1000).toFixed(1).replace('.', ',') + ' km' : c.acc + ' m'})` : ''}`
          : at && c && c.src === 'ip'
            ? `Đang ước lượng theo mạng: ${c.name}`
            : 'Tự động theo máy của bạn';
    $('#here').onclick = () => {
      this.a.autoOn();
      this.close();
      this.toast('Đang lấy vị trí hiện tại');
    };
    if ($('#winl'))
      $('#winl').onclick = () => {
        this.a.send('locsettings');
        this.toast('Bật Location services và mục cho desktop apps, rồi bấm Vị trí hiện tại');
      };
    $('form', s).onsubmit = async e => {
      e.preventDefault();
      const q = $('#cq').value.trim();
      if (q.length < 2) return;
      L.innerHTML = '<p>Đang tìm</p>';
      try {
        let l = [];
        try {
          l = await searchPlace(q);
        } catch {
          /* thử nguồn dự phòng */
        }
        show(l.length ? l : await searchCity(q));
      } catch {
        L.innerHTML = '<p>Không tìm được lúc này, kiểm tra mạng rồi thử lại.</p>';
      }
    };
  }
  openSet(k = this.last || 'view') {
    this.last = k;
    const a = this.a,
      z = a.st.set,
      h = a.host || {},
      seg = (n, v, o, c = o.length) =>
        `<div class="seg" data-n="${n}" style="--c:${c}">${o.map(([k, l]) => `<button data-v="${k}" aria-pressed="${v === k}">${l}</button>`).join('')}</div>`,
      tg = (id, l, v, sub = '') =>
        `<label class="tg"><span>${l}${sub ? `<small>${sub}</small>` : ''}</span><input type="checkbox" id="${id}" ${v ? 'checked' : ''}><i></i></label>`;
    const P = {
      view: () =>
        `<h3>Đồ họa</h3>${seg('quality', z.quality, [
          ['nhe', 'Nhẹ máy'],
          ['vua', 'Cân bằng'],
          ['cao', 'Đẹp nhất'],
        ])}<div class="tgs">${tg('s-fs', 'Toàn màn hình', a.isFull, 'Phím F11, Esc để thoát')}${tg('s-ah', 'Tự ẩn bảng khi không dùng', z.autohide, 'Chỉ còn hòn đảo sau 8 giây')}${a.hosted ? tg('s-tm', 'Luôn nổi trên cửa sổ khác', a.topmost) : ''}${a.hosted ? tg('s-bt', 'Nhẹ máy khi dùng pin', z.saver, a.low ? 'Đang bật vì máy chạy pin' : 'Cắm sạc là về mức đã chọn') : ''}</div><h3>Xem thử thời tiết</h3>${seg(
          'demoWx',
          z.demoWx,
          [
            ['', 'Thật'],
            ['clear', 'Quang'],
            ['cloud', 'Âm u'],
            ['rain', 'Mưa'],
            ['storm', 'Dông'],
            ['fog', 'Sương'],
            ['snow', 'Tuyết'],
          ],
          4,
        )}<div class="btr"><button class="btn" id="s-hide" title="Chỉ ngắm đảo. Bấm H lần nữa để hiện lại">Ẩn các bảng (H)</button><button class="btn" id="s-home" title="Đưa máy quay về chỗ cũ">Về góc ban đầu (Home)</button></div>`,
      src: () =>
        `<h3>Cập nhật mỗi</h3>${seg('minutes', String(h.minutes), [
          ['5', '5 phút'],
          ['10', '10 phút'],
          ['15', '15 phút'],
          ['30', '30 phút'],
        ])}<h3>Nguồn dữ liệu</h3>${seg('source', h.source, [
          ['auto', 'Tự động'],
          ['claudecode', 'Claude Code'],
          ['web', 'claude.ai'],
        ])}<div class="tgs">${tg('s-tk', 'Tự làm mới đăng nhập Claude Code', h.tokenRefresh, 'Tắt đi thì cần mở Claude Code khi token hết hạn')}</div><div class="kv"><span>sessionKey claude.ai: ${h.hasKey ? 'đã lưu' : 'chưa nhập'}</span>${h.hasKey ? '<button class="btn" data-s="clearkey">Xóa</button>' : ''}<button class="btn" data-s="sessionkey">${h.hasKey ? 'Đổi…' : 'Nhập…'}</button></div>${(h.status || []).length ? `<h3>Tình trạng</h3><ul class="st">${h.status.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}`,
      use: () => {
        const u = a.usage || {},
          now = Date.now(),
          R = a.hist || [],
          card = (w, five) => {
            const used = w ? Math.round(100 - w.left) : null,
              lv = !w ? '' : w.left <= 10 ? 'r' : w.left <= 25 ? 'o' : '';
            return `<div class="uc"><span>${five ? 'Phiên 5 giờ' : 'Quota tuần'}</span><b>${used === null ? '--' : used + '%'}</b><div class="bar ${five ? 'g' : 'b'} ${lv}"><i style="width:${used || 0}%"></i></div><p>${say(R, w, now, five)}</p></div>`;
          };
        return `<div class="ucs">${card(u.five, true)}${card(u.week, false)}</div>${seg('span', this.span || 'day', [
          ['day', '24 giờ'],
          ['week', '7 ngày'],
        ])}<div id="uch"></div>${R.length < 12 ? '<p class="hint">App bắt đầu ghi lịch sử từ bản này, biểu đồ sẽ đầy dần.</p>' : ''}`;
      },
      sys: () =>
        `<div class="tgs">${tg('s-as', 'Khởi động cùng Windows', a.autostart)}${tg('s-nt', 'Báo khi dùng tới 75% và 90%', h.notify)}</div><div class="btr"><button class="btn" data-s="usagepage">Mở trang Usage</button><button class="btn bad" data-s="quit">Thoát Claude Island</button></div><h3>Sao lưu đảo</h3><div class="btr"><button class="btn" id="s-ex">Xuất ra file…</button><button class="btn" data-s="import">Nhập từ file…</button></div><p class="hint">File gồm đảo, các bản bạn đã lưu và chỗ hiện số liệu, không kèm vị trí của bạn.</p><p class="hint">Nút X ở góc cửa sổ chỉ ẩn đảo, app vẫn ở khay hệ thống. Bấm Thoát để tắt hẳn.</p>`,
    };
    const s = this.open(k, TABS.find(t => t[0] === k)[2], P[k]());
    s.querySelectorAll('.seg').forEach(g => {
      g.onclick = e => {
        const b = e.target.closest('button');
        if (!b) return;
        g.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
        if (g.dataset.n === 'quality') a.quality(b.dataset.v);
        else if (g.dataset.n === 'span') {
          this.span = b.dataset.v;
          draw();
        } else if (g.dataset.n === 'demoWx') {
          z.demoWx = b.dataset.v;
          a.save();
        } else a.send(g.dataset.n, { value: b.dataset.v });
      };
    });
    const sw = (id, f) => {
      const e = $('#' + id);
      if (e) e.onchange = () => f(e.checked);
    };
    const draw = () => {
      const n = Date.now(),
        R = a.hist || [],
        m = this.span || 'day';
      $('#uch').innerHTML = chart(R, m, n);
      hover($('#uch'), R, m, n);
    };
    if (k === 'use') draw();
    if (k === 'sys') $('#s-ex').onclick = () => a.exportIsle();
    if (k === 'view') {
      $('#s-hide').onclick = () => this.toggle();
      $('#s-home').onclick = () => a.home();
    }
    sw('s-fs', () => a.full());
    sw('s-bt', v => {
      z.saver = v;
      a.save();
      a.resize();
    });
    sw('s-ah', v => {
      z.autohide = v;
      a.save();
    });
    sw('s-tm', v => {
      a.topmost = v;
      a.send('topmost', { value: v });
    });
    sw('s-as', v => {
      a.autostart = v;
      a.send('autostart', { value: v });
    });
    sw('s-nt', v => {
      h.notify = v;
      a.send('notify', { value: v });
    });
    sw('s-tk', v => {
      h.tokenRefresh = v;
      a.send('tokenrefresh', { value: v });
    });
    s.querySelectorAll('[data-s]').forEach(b => {
      b.onclick = () => {
        if (b.dataset.s === 'quit') a.flush();
        a.send(b.dataset.s);
      };
    });
  }
}
