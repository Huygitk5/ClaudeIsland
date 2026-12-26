// Ba mục toàn công tắc: Hiển thị, Dữ liệu Claude, Hệ thống.
import { onSegment, onToggle, segment, toggle } from './Controls.js';
import { $, esc } from './Dom.js';

const QUALITY = [
  ['nhe', 'Nhẹ máy'],
  ['vua', 'Cân bằng'],
  ['cao', 'Đẹp nhất'],
];
const WEATHER = [
  ['', 'Thật'],
  ['clear', 'Quang'],
  ['cloud', 'Âm u'],
  ['rain', 'Mưa'],
  ['storm', 'Dông'],
  ['fog', 'Sương'],
  ['snow', 'Tuyết'],
];
const MINUTES = ['5', '10', '15', '30'].map(m => [m, m + ' phút']);
const SOURCES = [
  ['auto', 'Tự động'],
  ['claudecode', 'Claude Code'],
  ['web', 'claude.ai'],
];

function view(api) {
  const { set } = api.st;
  const battery = api.low ? 'Đang bật vì máy chạy pin' : 'Cắm sạc là về mức đã chọn';
  return `
<h3>Đồ họa</h3>
${segment('quality', set.quality, QUALITY)}
<div class="tgs">
  ${toggle('s-fs', 'Toàn màn hình', api.isFull, 'Phím F11, Esc để thoát')}
  ${toggle('s-ah', 'Tự ẩn bảng khi không dùng', set.autohide, 'Chỉ còn hòn đảo sau 8 giây')}
  ${api.hosted ? toggle('s-tm', 'Luôn nổi trên cửa sổ khác', api.topmost) : ''}
  ${api.hosted ? toggle('s-bt', 'Nhẹ máy khi dùng pin', set.saver, battery) : ''}
</div>
${
  api.hosted
    ? `<h3>Nền desktop</h3>
<div class="tgs">
  ${toggle('s-dk', 'Làm nền desktop', (api.host || {}).desktop, 'Đảo nằm sau các icon trên màn hình chính')}
  ${toggle('s-ds', 'Vẽ nền đủ nét', set.deskSharp, 'Tốn thêm bộ nhớ trên màn hình lớn')}
</div>`
    : ''
}
<h3>Xem thử thời tiết</h3>
${segment('demoWx', set.demoWx, WEATHER, 4)}
<div class="btr">
  <button class="btn" id="s-hide" title="Chỉ ngắm đảo. Bấm H lần nữa để hiện lại">Ẩn các bảng (H)</button>
  <button class="btn" id="s-home" title="Đưa máy quay về chỗ cũ">Về góc ban đầu (Home)</button>
</div>`;
}

function src(api) {
  const h = api.host || {};
  const status = (h.status || []).map(x => `<li>${esc(x)}</li>`).join('');
  return `
<h3>Cập nhật mỗi</h3>
${segment('minutes', String(h.minutes), MINUTES)}
<h3>Nguồn dữ liệu</h3>
${segment('source', h.source, SOURCES)}
<div class="tgs">
  ${toggle('s-tk', 'Tự làm mới đăng nhập Claude Code', h.tokenRefresh, 'Tắt đi thì cần mở Claude Code khi token hết hạn')}
</div>
<div class="kv">
  <span>sessionKey claude.ai: ${h.hasKey ? 'đã lưu' : 'chưa nhập'}</span>
  ${h.hasKey ? '<button class="btn" data-s="clearkey">Xóa</button>' : ''}
  <button class="btn" data-s="sessionkey">${h.hasKey ? 'Đổi…' : 'Nhập…'}</button>
</div>
${status ? `<h3>Tình trạng</h3><ul class="st">${status}</ul>` : ''}`;
}

function sys(api) {
  const h = api.host || {};
  return `
<div class="tgs">
  ${toggle('s-as', 'Khởi động cùng Windows', api.autostart)}
  ${toggle('s-nt', 'Báo khi dùng tới 75% và 90%', h.notify)}
</div>
<div class="btr">
  <button class="btn" data-s="usagepage">Mở trang Usage</button>
  <button class="btn bad" data-s="quit">Thoát Claude Island</button>
</div>
<h3>Sao lưu đảo</h3>
<div class="btr">
  <button class="btn" id="s-ex">Xuất ra file…</button>
  <button class="btn" data-s="import">Nhập từ file…</button>
</div>
<p class="hint">File gồm đảo, các bản bạn đã lưu và chỗ hiện số liệu, không kèm vị trí của bạn.</p>
<p class="hint">Nút X ở góc cửa sổ chỉ ẩn đảo, app vẫn ở khay hệ thống. Bấm Thoát để tắt hẳn.</p>`;
}

const PAGES = { view, src, sys };

export function openOptions(settings, k) {
  const { api, hud } = settings;
  const { set } = api.st;
  const host = api.host || {};
  const el = settings.frame(k, PAGES[k](api));

  onSegment(el, (name, value) => {
    if (name === 'quality') api.quality(value);
    else if (name === 'demoWx') {
      set.demoWx = value;
      api.save();
    } else api.send(name, { value });
  });
  onToggle('s-fs', () => api.full());
  onToggle('s-ah', v => {
    set.autohide = v;
    api.save();
  });
  onToggle('s-bt', v => {
    set.saver = v;
    api.save();
    api.resize();
  });
  onToggle('s-ds', v => {
    set.deskSharp = v;
    api.save();
  });
  // công tắc do app Windows giữ: đổi tại chỗ cho khớp, rồi báo app
  const hostToggle = (id, owner, field, cmd) =>
    onToggle(id, value => {
      owner[field] = value;
      api.send(cmd, { value });
    });
  hostToggle('s-tm', api, 'topmost', 'topmost');
  hostToggle('s-as', api, 'autostart', 'autostart');
  hostToggle('s-nt', host, 'notify', 'notify');
  hostToggle('s-dk', host, 'desktop', 'desktop');
  hostToggle('s-tk', host, 'tokenRefresh', 'tokenrefresh');

  if (k === 'view') {
    $('#s-hide').onclick = () => hud.toggle();
    $('#s-home').onclick = () => api.home();
  }
  if (k === 'sys') $('#s-ex').onclick = () => api.exportIsle();
  for (const b of el.querySelectorAll('[data-s]')) {
    b.onclick = () => {
      if (b.dataset.s === 'quit') api.flush();
      api.send(b.dataset.s);
    };
  }
}
