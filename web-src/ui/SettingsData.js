// Mục Chỗ hiện số liệu: chọn số liệu Claude nào hiện ở đâu trên đảo. Cũng là câu hỏi đầu tiên khi mới cài.
import { PLACES, PRESETS } from '../data/Metrics.js';
import { ITEMS } from '../items/ItemCatalog.js';
import { $, metricOptions } from './Dom.js';

export function openData(settings, k, hot) {
  const { api, hud } = settings;
  const map = api.st.set.mt;
  const marked = api.isle.items.filter(i => i.m);
  const presets = PRESETS.map(([n], i) => `<button data-i="${i}">${n}</button>`);
  const places = PLACES.map(
    ([id, name, note]) => `
<label class="row ${hot === id ? 'hot' : ''}">
  <span>${name}<small>${note}</small></span><select data-k="${id}">${metricOptions((map || {})[id])}</select>
</label>`,
  );
  const items = marked.map(
    (i, n) => `
<label class="row"><span>${ITEMS[i.k].n}</span><select data-n="${n}">${metricOptions(i.m)}</select></label>`,
  );
  const el = settings.frame(
    k,
    `
<p class="sub">Mỗi chỗ hiện một loại, chọn trùng nhau cũng được.</p>
<div class="seg" id="pre" style="--c:3">${presets.join('')}</div>
<h3>Có sẵn trên đảo</h3>
${places.join('')}
<h3>Gắn lên món bạn đặt</h3>
${items.join('')}
<p class="sub">${marked.length ? 'Muốn thêm' : 'Chưa có món nào'}: vào Xây dựng đảo, bấm chọn một món rồi chọn số liệu trên thanh công cụ.
Nhóm Bảng số liệu có cột pin, nhiệt kế, đồng hồ cát đầy vơi theo mức thật.</p>
<button class="wide" id="gob">Mở nhóm Bảng số liệu</button>`,
    map ? {} : { title: 'Bạn muốn xem số liệu Claude ở đâu?', solo: true },
  );

  for (const e of el.querySelectorAll('select')) {
    e.onchange = () => {
      const { k: place, n } = e.dataset;
      if (place) api.setMap({ ...(api.st.set.mt || {}), [place]: e.value });
      else api.isle.edit(marked[+n], { m: e.value || undefined });
      e.blur();
    };
  }
  $('#pre').onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    api.setMap({ ...PRESETS[+b.dataset.i][1] });
    settings.openData();
  };
  $('#gob').onclick = () => hud.dock.open('gauge');
}
