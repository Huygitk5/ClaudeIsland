// Đồ nghề nhỏ dùng chung cho các bảng.
import { METRICS } from '../data/metrics.js';
import { I } from './icons.js';

const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
export const DOW = ['CN', 'Th 2', 'Th 3', 'Th 4', 'Th 5', 'Th 6', 'Th 7'];

export const $ = (s, root = document) => root.querySelector(s);
// mọi chữ lấy từ mạng hoặc từ file đều phải qua đây trước khi ghép vào HTML
export const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ENTITIES[c]);
export const two = n => String(n).padStart(2, '0');

// một dòng trong cột danh mục bên trái, dùng chung cho bảng xây dựng và bảng cài đặt
export const railItem = (data, key, icon, name, attrs = '') =>
  `<button role="tab" data-${data}="${key}" title="${name}" ${attrs}>${I[icon]}<span>${name}</span></button>`;

// các lựa chọn số liệu trong ô chọn
export const metricOptions = value =>
  [['', 'Không hiện'], ...Object.entries(METRICS)]
    .map(([k, n]) => `<option value="${k}" ${k === (value || '') ? 'selected' : ''}>${n}</option>`)
    .join('');
