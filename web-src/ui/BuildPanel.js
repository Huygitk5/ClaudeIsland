// Bảng xây dựng đảo: cột danh mục bên trái, bấm danh mục thì mở cột món bên cạnh.
import { CATS, ITEMS } from '../items/ItemCatalog.js';
import { TEMPLATES } from '../editor/IslandTemplates.js';
import { clamp } from '../Util.js';
import { PAINTS } from '../world/Terrain.js';
import { $, esc, railItem, two } from './Dom.js';
import { I, brush } from './Icons.js';
import { Toolbar } from './Toolbar.js';

const BRUSH_TIPS = {
  lake: 'Giữ và kéo trên đất để đào hồ',
  river: 'Kéo từ hồ hoặc chỗ cao xuống thấp. Bấm một cái thì nước tự tìm đường chảy',
  mount: 'Bấm lên đất: dựng gò đá có hồ, thác đổ về phía bạn',
  dry: 'Quét lên hồ hoặc suối bạn đã tạo để xóa',
};
const SHAPES = [
  ['up', 'Nâng đất'],
  ['down', 'Hạ, đào biển'],
  ['step', 'Tạo bậc cao'],
  ['flat', 'Làm phẳng'],
  ['smooth', 'Làm mượt'],
  ['orig', 'Trả đất cũ'],
];
const WATERS = [
  ['lake', 'Hồ nước'],
  ['river', 'Suối, thác'],
  ['mount', 'Hồ và thác mẫu'],
  ['dry', 'Rút nước'],
];

const catName = c => (CATS.find(([k]) => k === c) || ['', ''])[1];
// bỏ dấu để gõ "coi xay" cũng ra "Cối xay"
const plain = s =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');

const shell = () => `
<nav class="rail" aria-label="Danh mục">
  <h2>Xây dựng đảo</h2>
  <div class="cats" role="tablist" aria-orientation="vertical">
    ${railItem('t', 'tpl', 'map', 'Mẫu đảo')}
    ${railItem('t', 'land', 'shovel', 'Địa hình')}
    <hr>
    ${railItem('t', 'all', 'search', 'Tìm món')}
    ${CATS.map(([k, n]) => railItem('t', k, k, n)).join('')}
  </div>
  <div class="foot">
    <div id="ask" hidden>
      <button data-c="clear">Dọn hết đồ, giữ đất</button>
      <button data-c="reset">Về đảo ban đầu</button>
    </div>
    <button data-c="erase" aria-pressed="false" title="Quét chuột qua các món để xóa">${I.eraser}<span>Xóa nhanh</span></button>
    <div class="duo">
      <button data-c="undo" title="Hoàn tác (Ctrl+Z)" aria-label="Hoàn tác">${I.undo}</button>
      <button data-c="redo" title="Làm lại (Ctrl+Y)" aria-label="Làm lại">${I.redo}</button>
      <button data-c="view" title="Về góc nhìn ban đầu (Home)" aria-label="Về góc nhìn ban đầu">${I.home}</button>
      <button data-c="more" aria-expanded="false" aria-controls="ask" title="Dọn đảo: dọn hết đồ hoặc về đảo ban đầu" aria-label="Dọn đảo">${I.trash}</button>
    </div>
    <button data-c="ok" class="pri">Xong</button>
  </div>
</nav>
<div class="pane" hidden>
  <header>
    <h2 id="ptt"></h2>
    <button class="cx" data-c="fold" title="Đóng danh mục (H)" aria-label="Đóng danh mục">${I.x}</button>
  </header>
  <form class="find" role="search">
    ${I.search}
    <input id="fq" type="search" placeholder="Tìm trong ${Object.keys(ITEMS).length} món" autocomplete="off" aria-label="Tìm món">
  </form>
  <div id="body"></div>
</div>`;

export class BuildPanel {
  constructor(hud) {
    this.hud = hud;
    this.api = hud.api;
    this.on = false; // đang ở chế độ xây
    this.cat = null; // danh mục đang mở
    this.toolbar = new Toolbar(this);
  }
  toast(text) {
    this.hud.toast(text);
  }

  // ---------------------------------------------------- mở, đóng
  open(cat) {
    const { hud } = this;
    this.on = true;
    hud.settings.close();
    hud.forecast.close();
    hud.off = false;
    this.api.isle.enter();
    this.cat = null;
    const el = $('#dockp');
    el.hidden = false;
    el.innerHTML = shell();
    el.onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      this.press(b);
      if (document.activeElement === b) b.blur(); // để phím tắt không bấm lại nút vừa bấm
    };
    $('.find', el).onsubmit = e => e.preventDefault();
    $('#fq').oninput = e => {
      const q = plain(e.target.value.trim());
      if (q) this.find(q);
      else this.tab(this.cat);
    };
    this.show(false);
    this.updateHistory();
    this.mark();
    if (cat) this.tab(cat);
  }
  close() {
    this.on = false;
    const { isle } = this.api;
    if (isle.on) {
      isle.leave();
      this.api.buildView();
      this.toolbar.reset();
    }
    $('#dockp').hidden = true;
    this.toolbar.hide();
  }
  // Esc: lùi một bước; trả về false nếu không còn gì để đóng ở đây
  back() {
    const { isle } = this.api;
    if (isle.tool) {
      isle.pick(null);
      this.mark();
    } else if (isle.erase) {
      isle.setErase(false);
      this.mark();
    } else if (isle.sel) isle.select(null);
    else if (!this.on) return false;
    else if (this.pane) this.fold();
    else this.close();
    return true;
  }

  // cột món đang mở hay không
  get pane() {
    const p = $('#dockp .pane');
    return this.on && !!p && !p.hidden;
  }
  // mở/đóng cột món; món hoặc cọ đang cầm vẫn giữ nguyên để đặt tiếp khi bảng đã gọn
  show(on) {
    $('#dockp .pane').hidden = !on;
    this.api.buildView();
  }
  fold() {
    if (!this.cat) {
      this.tab('tpl');
      return;
    }
    this.show(!this.pane);
    this.mark();
  }
  ask(open) {
    $('#ask').hidden = !open;
    $('[data-c=more]').setAttribute('aria-expanded', open);
  }

  // ---------------------------------------------------- bấm nút
  press(b) {
    const { t, c, k, b: shape, p: paint, tpl, save, del } = b.dataset;
    if (t) this.pressTab(t);
    else if (c) this.command(c);
    else if (tpl) {
      this.api.template(tpl);
      this.toast('Đã dựng xong, giờ bạn xây tiếp nhé. Ctrl+Z để quay lại đảo cũ');
      this.tab('tpl');
    } else if (del) this.pressDelete(b, del);
    else if (save) {
      this.api.load(save);
      this.toast('Đã mở đảo đã lưu. Ctrl+Z để quay lại');
      this.tab('tpl');
    } else if (k) this.pressItem(k);
    else if (shape || paint) this.pressBrush(shape || +paint);
  }
  pressTab(t) {
    if (t === this.cat && !$('#fq').value) {
      this.fold();
      return;
    }
    $('#fq').value = '';
    this.tab(t);
    if (t === 'all') $('#fq').focus();
  }
  // bấm lần đầu thì hỏi lại, bấm lần nữa trong 3 giây mới xóa
  pressDelete(b, id) {
    if (b.classList.contains('sure')) {
      this.api.drop(id);
      this.tab('tpl');
      this.toast('Đã xóa bản lưu');
      return;
    }
    b.classList.add('sure');
    b.textContent = 'Xóa hẳn?';
    setTimeout(() => {
      if (!b.isConnected) return;
      b.classList.remove('sure');
      b.innerHTML = I.trash;
    }, 3000);
  }
  pressItem(k) {
    const { isle } = this.api;
    isle.pick(isle.tool === k ? null : k);
    if (!isle.tool && this.cat === 'land') isle.setTerrain(true);
    this.mark();
    if (!isle.tool) return;
    const line = 'Bấm để đặt, giữ và kéo để đặt thành hàng';
    this.toast(ITEMS[k].line ? line : 'Bấm lên đảo để đặt. Chuột phải hoặc Esc để thôi');
  }
  pressBrush(t) {
    const { isle } = this.api;
    if (!isle.terrain) isle.setTerrain(true);
    isle.brush.t = t;
    this.mark();
    if (BRUSH_TIPS[t]) this.toast(BRUSH_TIPS[t]);
  }
  command(c) {
    const { api } = this;
    const { isle } = api;
    if (c === 'undo' || c === 'redo') this.undo(c);
    else if (c === 'view') api.home();
    else if (c === 'ok') this.close();
    else if (c === 'fold') this.fold();
    else if (c === 'more') this.ask($('#ask').hidden);
    else if (c === 'erase') {
      isle.setErase(!isle.erase);
      if (!isle.erase && this.cat === 'land') isle.setTerrain(true);
      this.mark();
      if (isle.erase) this.toast('Bấm hoặc giữ chuột quét qua các món để xóa. Esc để thôi');
    } else if (c === 'reset' || c === 'clear') {
      if (c === 'reset') isle.resetAll();
      else isle.clearItems();
      this.ask(false);
      this.toast((c === 'reset' ? 'Đã về đảo ban đầu' : 'Đã dọn hết đồ') + '. Ctrl+Z để hoàn tác');
      if (this.cat === 'land') isle.setTerrain(true);
      this.mark();
    } else if (c === 'keep') {
      this.toast(api.stash() ? 'Đã lưu đảo hiện tại' : 'Đã đủ 8 bản lưu, hãy xóa bớt');
      this.tab('tpl');
    }
  }
  undo(c = 'undo') {
    if (!this.on) return;
    const done = this.api.isle[c]();
    if (c === 'undo') this.toast(done ? 'Đã hoàn tác' : 'Chưa có gì để hoàn tác');
    else this.toast(done ? 'Đã làm lại' : 'Chưa có gì để làm lại');
  }
  // cỡ cọ địa hình
  size(f) {
    const { isle } = this.api;
    isle.brush.r = clamp(isle.brush.r * f, 0.6, 6);
    const b = $('#bz');
    if (b) b.value = isle.brush.r;
  }

  // ---------------------------------------------------- cho nút khớp với trạng thái
  updateHistory() {
    if (!this.on) return;
    const { isle } = this.api;
    $('[data-c=undo]').disabled = !isle.undoL.length;
    $('[data-c=redo]').disabled = !isle.redoL.length;
  }
  mark() {
    if (!this.on) return;
    const { isle } = this.api;
    const searching = $('#fq').value.trim();
    for (const b of $('#dockp').querySelectorAll('[data-t]')) {
      b.setAttribute('aria-selected', !searching && b.dataset.t === this.cat);
    }
    $('[data-c=erase]').setAttribute('aria-pressed', !!isle.erase);
    for (const b of $('#body').querySelectorAll('[data-k],[data-b],[data-p]')) {
      const { k, b: shape, p: paint } = b.dataset;
      const held = k ? isle.tool === k : !!isle.terrain && String(isle.brush.t) === (shape || paint);
      b.setAttribute('aria-pressed', held);
    }
  }

  // ---------------------------------------------------- nội dung cột món
  tab(t) {
    const { isle } = this.api;
    this.cat = t;
    this.stopPictures();
    isle.pick(null);
    isle.setTerrain(t === 'land');
    if (t !== 'land') isle.setErase(false);
    this.show(true);
    this.ask(false);
    $('.find').hidden = t === 'tpl' || t === 'land';
    if (t === 'tpl') this.drawTemplates();
    else if (t === 'land') this.drawLand();
    else {
      const L = Object.entries(ITEMS).filter(([, v]) => t === 'all' || v.cat === t);
      this.head(t === 'all' ? 'Tất cả' : catName(t), L.length);
      this.grid(L, '');
    }
    this.mark();
  }
  head(name, count) {
    $('#ptt').innerHTML = esc(name) + (count === undefined ? '' : `<small>${count} món</small>`);
  }
  find(q) {
    this.api.isle.setTerrain(false);
    const words = q.split(/\s+/);
    const L = Object.entries(ITEMS).filter(([, v]) => {
      const name = plain(v.n + ' ' + catName(v.cat));
      return words.every(w => name.includes(w));
    });
    this.head('Kết quả tìm', L.length);
    this.grid(L, 'Không có món nào khớp. Thử từ ngắn hơn, ví dụ: xe, cây, cá');
  }

  grid(L, empty) {
    const body = $('#body');
    const card = ([k, v]) =>
      `<button data-k="${k}" title="${v.n}"><img alt="" width="84" height="84"><span>${v.n}</span></button>`;
    body.className = 'grid';
    body.innerHTML = L.length ? L.map(card).join('') : `<p class="none">${empty}</p>`;
    body.scrollTop = 0;
    this.loadPictures(body);
    this.mark();
  }
  // ảnh đại diện chỉ dựng khi cuộn tới, mỗi lượt không quá 9 ms để đảo không giật
  loadPictures(body) {
    this.stopPictures();
    const id = (this.gridId = Symbol());
    const queue = [];
    let working = false;
    const work = () => {
      if (this.gridId !== id) return;
      const end = performance.now() + 9;
      while (queue.length && performance.now() < end) {
        const img = queue.shift();
        img.src = this.api.thumbs.get(img.parentNode.dataset.k);
      }
      if (queue.length) setTimeout(work, 0);
      else working = false;
    };
    this.watcher = new IntersectionObserver(
      entries => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          this.watcher.unobserve(e.target);
          queue.push(e.target);
        }
        if (queue.length && !working) {
          working = true;
          work();
        }
      },
      { root: body, rootMargin: '160px' },
    );
    for (const img of body.querySelectorAll('img')) this.watcher.observe(img);
  }
  stopPictures() {
    if (this.watcher) this.watcher.disconnect();
    this.gridId = null;
  }

  drawTemplates() {
    const { saves } = this.api.st;
    const when = n => {
      const d = new Date(n);
      return `${two(d.getHours())}:${two(d.getMinutes())} ${two(d.getDate())}/${two(d.getMonth() + 1)}`;
    };
    const template = t => `
<button data-tpl="${t.id}"><img alt="" loading="lazy" src="tpl/${t.id}.jpg"><b>${t.n}</b><small>${t.d}</small></button>`;
    const saved = s => `
<div class="sv">
  <button data-save="${s.id}">
    ${s.img ? `<img alt="" src="${esc(s.img)}">` : ''}<b>${esc(s.n)}</b><small>${when(s.at)}, ${s.items.length} món</small>
  </button>
  <button class="rm" data-del="${s.id}" title="Xóa bản lưu" aria-label="Xóa bản lưu ${esc(s.n)}">${I.trash}</button>
</div>`;
    this.head('Mẫu đảo');
    const body = $('#body');
    body.className = 'tpls';
    body.innerHTML = `
<h3>Chọn một mẫu rồi xây tiếp. Đảo đang có được tự lưu lại bên dưới.</h3>
<div class="cardx">${TEMPLATES.map(template).join('')}</div>
<h3>Đảo của tôi</h3>
<div class="cardx">
  <button data-c="keep" class="plus">${I.disk}<b>Lưu đảo hiện tại</b><small>${saves.filter(s => !s.auto).length}/8 bản</small></button>
  ${saves.map(saved).join('')}
</div>`;
    body.scrollTop = 0;
  }

  drawLand() {
    const { isle } = this.api;
    const shape = ([k, n]) => `<button data-b="${k}" title="${n}">${brush[k]}<span>${n}</span></button>`;
    const paint = (p, n) =>
      p ? `<button data-p="${n}"><i class="sw" style="background:${p.c}"></i><span>${p.n}</span></button>` : '';
    const group = (name, cards) => `<div class="grp"><h3>${name}</h3><div class="cards">${cards.join('')}</div></div>`;
    this.head('Địa hình');
    const body = $('#body');
    body.className = 'landp';
    body.innerHTML = `
${group('Tạo hình', SHAPES.map(shape))}
${group('Nước', WATERS.map(shape))}
${group('Sơn nền', PAINTS.map(paint))}
<div class="grp sl">
  <label>Cỡ cọ<input id="bz" type="range" min=".6" max="6" step=".1" value="${isle.brush.r}"></label>
  <label>Độ mạnh<input id="bs" type="range" min="0" max="1" step=".05" value="${isle.brush.s}"></label>
  <small>Giữ chuột trái để vẽ, giữ chuột phải và kéo để xoay 360°</small>
</div>`;
    $('#bz').oninput = e => {
      isle.brush.r = +e.target.value;
    };
    $('#bs').oninput = e => {
      isle.brush.s = +e.target.value;
    };
  }
}
