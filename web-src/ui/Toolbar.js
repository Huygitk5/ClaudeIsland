// Thanh công cụ nổi của món đang chọn hoặc món sắp đặt.
import { METRICS } from '../data/Metrics.js';
import { ITEMS } from '../items/ItemCatalog.js';
import { clamp } from '../Util.js';
import { $, metricOptions } from './Dom.js';
import { I } from './Icons.js';

const SHAPE = [
  ['rl', 'rotl', 'Xoay trái (R)'],
  ['rr', 'rot', 'Xoay phải (E)'],
  ['small', 'zoomOut', 'Nhỏ lại (-)'],
  ['big', 'zoomIn', 'To lên (+)'],
];
const HEIGHT = [
  ['up', 'up', 'Nâng cao (PageUp)'],
  ['dn', 'down', 'Hạ thấp (PageDown)'],
];
const look = item => (item.v > 1 ? [['look', 'palette', 'Đổi kiểu (V)']] : []);
const COPY = ['dup', 'copy', 'Nhân bản (D)'];
const REMOVE = ['del', 'trash', 'Xóa (Delete)'];
const STOP = ['x', 'x', 'Thôi đặt (Esc)'];
const buttons = L =>
  L.map(([a, icon, t]) => `<button data-a="${a}" title="${t}" aria-label="${t}">${I[icon]}</button>`).join('');

export class Toolbar {
  constructor(dock) {
    this.dock = dock;
    this.isle = dock.api.isle;
    this.reset();
  }
  // món đang có thanh công cụ: selected là món trên đảo, tool là mã món đang cầm
  reset() {
    this.selected = null;
    this.tool = null;
  }
  hide() {
    $('#selb').hidden = true;
  }

  showSelected(item) {
    const bar = $('#selb');
    if (this.isle.tool) return;
    bar.hidden = !item || !this.dock.on;
    if (!item) {
      this.selected = null;
      return;
    }
    this.dock.mark();
    if (this.selected === item) return;
    this.selected = item;
    const D = ITEMS[item.k];
    bar.innerHTML = `
<b>${D.n}</b>${buttons([...SHAPE, ...HEIGHT, ...look(D), COPY, REMOVE])}
<label class="mt" title="Hiện số liệu Claude trên món này">
  ${I.gauge}<select aria-label="Số liệu hiện trên món này">${metricOptions(item.m)}</select>
</label>`;
    bar.onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      this.isle.act(b.dataset.a);
      b.blur();
    };
    $('select', bar).onchange = e => {
      const m = e.target.value;
      e.target.blur();
      this.isle.edit(item, { m: m || undefined });
      this.dock.toast(
        m ? `${METRICS[m]} sẽ hiện trên ${D.n.toLowerCase()} khi bấm Xong` : 'Đã bỏ số liệu khỏi món này',
      );
    };
  }

  showTool() {
    const { isle, dock } = this;
    const { tool } = isle;
    const bar = $('#selb');
    if (!dock.on) return;
    if (!tool) {
      if (this.tool) {
        this.reset();
        bar.hidden = !isle.sel;
      }
      return;
    }
    if (this.tool === tool) return;
    this.tool = tool;
    this.selected = null;
    const D = ITEMS[tool];
    bar.hidden = false;
    bar.innerHTML = `<b>${D.n}</b>${buttons([...SHAPE, ...look(D), STOP])}`;
    bar.onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      b.blur();
      if (b.dataset.a === 'x') {
        isle.pick(null);
        dock.mark();
        return;
      }
      isle.tune(b.dataset.a);
      if (b.dataset.a === 'look') dock.toast(`Kiểu ${(isle.next % D.v) + 1}/${D.v}`);
    };
  }

  // món đang chọn: thanh nằm ngay dưới món; món sắp đặt: nằm giữa cạnh dưới
  place(selected, rem, W, H) {
    const { tool } = this.isle;
    if (!selected && !tool) return;
    const bar = $('#selb');
    const panel = $('#dockp');
    const w = bar.offsetWidth;
    const left = panel.offsetLeft + panel.offsetWidth + rem * 0.8;
    const low = H - bar.offsetHeight - rem * 1.2;
    const [x, y] = tool ? [(left + W) / 2, 0] : selected;
    const tx = clamp(x - w / 2, left, Math.max(left, W - w - rem));
    const ty = tool ? low : clamp(y + rem * 1.6, 1.2 * rem, low);
    bar.style.transform = `translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px)`;
  }
}
