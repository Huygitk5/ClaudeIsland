// "Đảo của tôi": lưu, mở, xóa các bản; dựng mẫu; xuất và nhập đảo qua file.
import { cleanItems, plainItems } from './Editor.js';
import { build } from './IslandTemplates.js';
import { send } from '../Host.js';

const MAX_MINE = 8; // bản tự lưu bằng tay
const MAX_AUTO = 3; // bản máy giữ hộ trước khi thay đảo
const MAX_BYTES = 4.5e6; // tổng dung lượng mọi bản

const size = x => JSON.stringify(x).length;
const same = s => JSON.stringify([s.items, s.land]);
const newId = n => Date.now().toString(36) + ((Math.random() * n) | 0).toString(36);

// đảo trong file là dữ liệu lạ: chỉ nhận đúng những gì cần, đúng kiểu
const isPoint = p => Array.isArray(p) && p.length > 1 && p.every(Number.isFinite);
const isStream = q => q && Number.isFinite(q.w) && Array.isArray(q.p) && q.p.every(isPoint);
function cleanLand(l) {
  if (!l || typeof l !== 'object') return null;
  return { ...l, s: (Array.isArray(l.s) ? l.s : []).filter(isStream) };
}
const cleanSave = s => ({
  id: newId(1e6),
  n: String(s.n || 'Đảo').slice(0, 40),
  at: Number(s.at) || Date.now(),
  items: cleanItems(s.items),
  land: cleanLand(s.land),
  img: /^data:image\/(jpeg|png);base64,[\w+/=]+$/.test(s.img) ? s.img : '',
});

export function createSaves(app) {
  const { st, keep, flush, isle } = app;
  const { land } = app.world;
  const current = () => same({ items: plainItems(isle.items), land: land.save() });
  const mine = () => st.saves.filter(s => !s.auto);
  let clean = ''; // đảo lúc vừa mở hoặc vừa lưu: chưa sửa gì thì không cần giữ hộ

  function nextName() {
    const used = st.saves.map(s => +(/^Đảo (\d+)$/.exec(s.n) || [])[1] || 0);
    return 'Đảo ' + (1 + Math.max(0, ...used));
  }

  // trả về false nếu hết chỗ
  function stash(auto) {
    const me = current();
    const empty = !isle.items.length && !land.edited;
    if (auto && (empty || me === clean || st.saves.some(s => same(s) === me))) return true;
    if (!auto && mine().length >= MAX_MINE) return false;
    const d = {
      id: newId(1296),
      n: auto ? 'Tự lưu trước khi đổi' : nextName(),
      at: Date.now(),
      items: plainItems(isle.items),
      land: land.save(),
      img: app.view.shot(),
    };
    if (auto) d.auto = 1;
    else clean = current();

    const drop = s => st.saves.splice(st.saves.indexOf(s), 1);
    st.saves.unshift(d);
    st.saves
      .filter(s => s.auto)
      .slice(MAX_AUTO)
      .forEach(drop);
    while (size(st.saves) > MAX_BYTES) {
      const s = [...st.saves].reverse().find(s => s.auto && s !== d);
      if (s) drop(s);
      else if (auto) break;
      else {
        st.saves.shift();
        return false;
      }
    }
    keep();
    return true;
  }

  // thay cả đảo, đảo đang có được giữ hộ
  function replace(make) {
    stash(true);
    isle.replace(make);
    clean = current();
  }

  return {
    stash,
    drop(id) {
      st.saves = st.saves.filter(s => s.id !== id);
      keep();
    },
    load(id) {
      const s = st.saves.find(s => s.id === id);
      if (!s) return;
      replace(l => {
        l.open(s.land);
        return cleanItems(s.items);
      });
    },
    template(id) {
      replace(l => build(l, id));
      app.api.home();
    },
    // file không kèm vị trí của người dùng
    exportIsle() {
      flush();
      const data = {
        app: 'claude-island',
        v: 2,
        at: Date.now(),
        items: plainItems(isle.items),
        land: land.save(),
        mt: st.set.mt,
        saves: mine(),
      };
      send('export', { data: JSON.stringify(data) });
    },
    importIsle(text) {
      let d = null;
      try {
        d = JSON.parse(text);
      } catch {
        /* không phải JSON */
      }
      if (!d || d.app !== 'claude-island' || !Array.isArray(d.items)) {
        app.hud.toast('File này không phải đảo của Claude Island');
        return;
      }
      replace(l => {
        l.open(cleanLand(d.land));
        return d.items;
      });
      if (d.mt) app.api.setMap(d.mt);

      const have = new Set(st.saves.map(same));
      let missed = 0;
      for (const s of Array.isArray(d.saves) ? d.saves : []) {
        if (!s || !Array.isArray(s.items)) continue;
        const n = cleanSave(s);
        if (have.has(same(n))) continue;
        if (mine().length >= MAX_MINE || size(st.saves) + size(n) > MAX_BYTES) missed++;
        else st.saves.push(n);
      }
      app.api.home();
      keep();
      flush();
      app.hud.toast(
        missed
          ? `Đã nhập đảo. ${missed} bản lưu không còn chỗ nên bỏ qua`
          : 'Đã nhập đảo. Đảo cũ nằm trong Xây dựng đảo → Mẫu đảo',
      );
    },
  };
}
