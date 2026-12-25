// Mọi món và mọi mẫu đảo phải dựng được: hình khối không rỗng, không có số hỏng, thông tin khai báo đủ.
import { CATS, ITEMS, geometry, topOf } from '../../web-src/items/ItemCatalog.js';
import { TEMPLATES, build } from '../../web-src/editor/IslandTemplates.js';
import { Land } from '../../web-src/world/Terrain.js';
import { check } from '../Check.mjs';

const { ok, done } = check();
const cats = new Set(CATS.map(([k]) => k));
const bad = [];
for (const [k, d] of Object.entries(ITEMS)) {
  if (!cats.has(d.cat) || !d.n || !(d.r > 0) || !(d.v >= 1)) bad.push(k + ': khai báo');
  if (!Number.isFinite(topOf(k))) bad.push(k + ': chiều cao');
  for (let v = 0; v < d.v; v++) {
    for (const part of d.part ? [false, true] : [false]) {
      const p = geometry(k, v, part).attributes.position;
      if (!p.count || !p.array.every(Number.isFinite)) bad.push(`${k} kiểu ${v}: hình khối`);
    }
  }
}
ok(`${Object.keys(ITEMS).length} món đều dựng được`, !bad.length, bad.join('; '));
ok(
  'danh mục nào cũng có món',
  [...cats].every(c => Object.values(ITEMS).some(d => d.cat === c)),
);
const names = Object.values(ITEMS).map(d => d.cat + d.n);
ok(
  'không trùng tên trong một danh mục',
  new Set(names).size === names.length,
  names.filter((n, i) => names.indexOf(n) !== i).join(),
);

const land = new Land(null);
for (const t of TEMPLATES) {
  const list = build(land, t.id);
  ok(
    `mẫu "${t.n}"`,
    (list.length > 0 || t.id === 'EmptyMeadow') &&
      list.every(i => Object.hasOwn(ITEMS, i.k) && Number.isFinite(i.x) && Number.isFinite(i.z)),
    list.length + ' món',
  );
}
done();
