// Mục Địa điểm: vị trí hiện tại hoặc chọn một nơi khác.
import { searchPlace } from '../data/Geolocation.js';
import { CITIES, searchCity } from '../data/Weather.js';
import { $, esc } from './Dom.js';
import { I } from './Icons.js';

function accuracy(meters) {
  if (!meters) return '';
  const text = meters >= 1000 ? (meters / 1000).toFixed(1).replace('.', ',') + ' km' : meters + ' m';
  return ` (sai số khoảng ${text})`;
}
function describe(api) {
  const { auto, city } = api.st.set;
  if (api.locBusy) return 'Đang tìm';
  if (auto && api.locErr) return 'Chưa lấy được, bấm để thử lại';
  if (auto && city && city.src === 'gps') return (city.addr || city.name) + accuracy(city.acc);
  if (auto && city && city.src === 'ip') return `Đang ước lượng theo mạng: ${city.name}`;
  return 'Tự động theo máy của bạn';
}
// số nhà, tên đường trước; không có thì tìm theo tên thành phố
async function search(q) {
  let found = [];
  try {
    found = await searchPlace(q);
  } catch {
    /* thử nguồn dự phòng */
  }
  return found.length ? found : searchCity(q);
}

export function openCity(settings, k, first) {
  const { api, hud } = settings;
  const { auto, city } = api.st.set;
  const precise = city && city.src === 'gps';
  const windows = `<button id="winl" class="wide" ${precise ? 'hidden' : ''}>Bật định vị Windows để có địa chỉ chính xác</button>`;
  const el = settings.frame(
    k,
    `
<p class="sub">Trời trên đảo sẽ theo thời tiết và giờ của nơi này.</p>
<button id="here" class="wide" aria-pressed="${!!auto}">${I.nav}<span>Vị trí hiện tại<small></small></span></button>
<form>
  <input id="cq" type="search" placeholder="Tìm đường, phường, thành phố" autocomplete="off" aria-label="Tìm địa điểm">
  <button aria-label="Tìm">${I.search}</button>
</form>
${api.hosted ? windows : ''}
<div id="cl" class="list"></div>`,
    first ? { title: 'Chưa lấy được vị trí, đảo của bạn ở đâu?', solo: true } : {},
  );

  const list = $('#cl');
  const show = places => {
    const row = (x, i) => {
      const chosen = !auto && !!city && city.name === x.name;
      return `<button data-i="${i}" aria-pressed="${chosen}">${esc(x.name)}<small>${esc(x.sub || '')}</small></button>`;
    };
    list.innerHTML = places.length ? places.map(row).join('') : '<p>Không tìm thấy, thử tên khác nhé.</p>';
    list.onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      api.setCity(places[+b.dataset.i]);
      settings.close();
    };
  };
  show(CITIES);

  $('#here small').textContent = describe(api);
  $('#here').onclick = () => {
    api.autoOn();
    settings.close();
    hud.toast('Đang lấy vị trí hiện tại');
  };
  if (api.hosted) {
    $('#winl').onclick = () => {
      api.send('locsettings');
      hud.toast('Bật Location services và mục cho desktop apps, rồi bấm Vị trí hiện tại');
    };
  }
  $('form', el).onsubmit = async e => {
    e.preventDefault();
    const q = $('#cq').value.trim();
    if (q.length < 2) return;
    list.innerHTML = '<p>Đang tìm</p>';
    try {
      show(await search(q));
    } catch {
      list.innerHTML = '<p>Không tìm được lúc này, kiểm tra mạng rồi thử lại.</p>';
    }
  };
}
