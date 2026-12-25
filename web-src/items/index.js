// Kho món. Thứ tự import cũng là thứ tự hiện trong mục Tìm món.
import { Builder } from '../util.js';
import { ITEMS } from './define.js';
import './cay.js';
import './vuon.js';
import './nha.js';
import './pho.js';
import './duong.js';
import './trang-tri.js';
import './vui-choi.js';
import './le-hoi.js';
import './da-bien.js';
import './con-vat.js';
import './nhan-vat.js';
import './so-lieu.js';

export { ITEMS };
export const CATS = [
  ['tree', 'Cây'],
  ['garden', 'Hoa và vườn'],
  ['house', 'Nhà'],
  ['city', 'Phố và xe'],
  ['road', 'Đường và rào'],
  ['deco', 'Trang trí'],
  ['fun', 'Vui chơi'],
  ['fest', 'Lễ hội'],
  ['nature', 'Đá và biển'],
  ['animal', 'Con vật'],
  ['folk', 'Nhân vật'],
  ['gauge', 'Bảng số liệu'],
];

const cache = new Map();
export function geometry(k, v, part) {
  const id = k + '|' + v + (part ? 'p' : '');
  if (!cache.has(id)) {
    const b = new Builder(v * 31 + 7);
    part ? ITEMS[k].part.f(b) : ITEMS[k].f(b, v);
    cache.set(id, b.geometry());
  }
  return cache.get(id);
}

// chiều cao của món, để đặt nhãn số liệu ngay trên đầu
const tops = {};
export function topOf(k) {
  if (!(k in tops)) {
    const g = geometry(k, 0);
    g.computeBoundingBox();
    let y = g.boundingBox.max.y;
    const p = ITEMS[k].part;
    if (p) {
      const q = geometry(k, 0, true);
      q.computeBoundingBox();
      y = Math.max(y, p.off[1] + q.boundingBox.max.y);
    }
    tops[k] = y + (ITEMS[k].lift || 0) + (ITEMS[k].float ? 0.35 : 0);
  }
  return tops[k];
}
