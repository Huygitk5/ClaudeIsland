// Các nút chọn và công tắc dùng trong bảng cài đặt.
import { $ } from './dom.js';

// hàng nút chọn một trong nhiều; options: [[giá trị, tên], …]
export const segment = (name, value, options, columns = options.length) => {
  const button = ([v, label]) => `<button data-v="${v}" aria-pressed="${value === v}">${label}</button>`;
  return `<div class="seg" data-n="${name}" style="--c:${columns}">${options.map(button).join('')}</div>`;
};
export const toggle = (id, label, on, note = '') => `
<label class="tg">
  <span>${label}${note ? `<small>${note}</small>` : ''}</span>
  <input type="checkbox" id="${id}" ${on ? 'checked' : ''}><i></i>
</label>`;

export function onSegment(root, f) {
  for (const group of root.querySelectorAll('.seg')) {
    group.onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      for (const x of group.querySelectorAll('button')) x.setAttribute('aria-pressed', x === b);
      f(group.dataset.n, b.dataset.v);
    };
  }
}
export function onToggle(id, f) {
  const e = $('#' + id);
  if (e) e.onchange = () => f(e.checked);
}
