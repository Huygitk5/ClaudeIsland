// Lần đầu mở app khi chưa có gì được lưu và mạng hỏng; sau đó là địa điểm, bản lưu, nhãn và phím tắt.
// Chỉ nhìn qua giao diện, không gọi thẳng vào mã, để đổi cấu trúc bên trong thì bài này vẫn dùng được.
import { check } from '../Check.mjs';

export const state = { v: 2, set: { auto: true }, items: [] };
export const before = `
window.__found = null;
window.fetch = async url => {
  if (window.__found && /photon|nominatim|geocoding/.test(url)) return { ok: true, json: async () => window.__found(url) };
  throw new Error('mất mạng');
};
Object.defineProperty(navigator, 'geolocation', { value: { getCurrentPosition: (_, no) => no({ code: 2 }) } });`;

export default async page => {
  const { ev, run, key, sleep, W, H } = page;
  const { ok, done } = check();
  const q = s => ev('return ' + s);
  const click = s => ev(`document.querySelector(${JSON.stringify(s)}).click()`);
  const title = () =>
    q(`document.querySelector('#side').hidden ? '' : document.querySelector('#side .pane h2').textContent`);
  const toast = () => q(`document.querySelector('#toast').textContent`);
  const last = cmd => q(`JSON.stringify(window.__sent.filter(m => m.cmd === '${cmd}').at(-1) || null)`);
  const saved = async () => {
    await sleep(700);
    return JSON.parse(JSON.parse(await last('save')).data);
  };

  ok('hỏi chỗ hiện số liệu trước', (await title()) === 'Bạn muốn xem số liệu Claude ở đâu?', await title());
  ok('câu hỏi lần đầu không kèm danh sách mục', await q(`!document.querySelector('#side .rail')`));
  await sleep(500);
  await key('Escape');
  ok('đóng thì hỏi tiếp địa điểm', /đảo của bạn ở đâu/.test(await title()), await title());
  await click('#cl button:nth-child(2)');
  const city = (await saved()).set.city;
  ok('chọn thành phố thì lưu lại và đóng', city && city.lat && (await title()) === '', city && city.name);
  ok('ô thời tiết ghi tên nơi vừa chọn', (await q(`document.querySelector('#loc').textContent`)).includes(city.name));

  await click('#b-set');
  await click('[data-tab=city]');
  await ev(`document.querySelector('#cq').value='zzzz';document.querySelector('#side form').requestSubmit()`);
  await sleep(300);
  ok('tìm lúc mất mạng: báo lỗi', /kiểm tra mạng/.test(await q(`document.querySelector('#cl').textContent`)));
  await click('#here');
  await sleep(300);
  ok('vị trí hiện tại: báo đang tìm', /Đang lấy vị trí/.test(await toast()));
  await key('Escape');

  await click('#menu');
  await click('[data-t=tpl]');
  await click('[data-c=keep]');
  ok('lưu đảo hiện tại', /Đã lưu/.test(await toast()) && (await saved()).saves.length === 1);
  await click('[data-tpl=JapaneseGarden]');
  await run(2);
  const after = await saved();
  ok('dựng mẫu', /Đã dựng xong/.test(await toast()) && after.items.length > 20, after.items.length + ' món');
  await click('[data-save]');
  await run(2);
  ok('mở lại bản đã lưu', /Đã mở đảo/.test(await toast()) && (await saved()).items.length !== after.items.length);
  const n = (await saved()).saves.length;
  await click('[data-del]');
  ok('xóa bản lưu: hỏi lại trước', (await q(`document.querySelector('[data-del]').textContent`)) === 'Xóa hẳn?');
  await click('[data-del]');
  ok('bấm lần nữa mới xóa', (await saved()).saves.length === n - 1);
  await key('b');
  ok('B thoát chế độ xây', await q(`document.querySelector('#dockp').hidden`));

  await click('#b-set');
  await click('[data-tab=data]');
  await click('#pre [data-i="0"]');
  await key('Escape');
  await run(3);
  ok('có nhãn số liệu trên đảo', await q(`document.querySelectorAll('.bub:not(.no)').length >= 3`));
  // bấm thẳng vào robot trên đảo
  await ev(`const s=document.querySelector('.talk').getBoundingClientRect();window.__at=[s.x+s.width/2,s.bottom+30]`);
  const [x, y] = await q('window.__at');
  await page.click(x, y);
  ok('bấm robot thì nhãn nảy lên', await q(`document.querySelector('.talk').classList.contains('ping')`));

  // phím tắt trên món đang chọn
  await key('b');
  const count = async () => (await saved()).items.length;
  await click('[data-t=tree]');
  await click('#body [data-k]');
  await run(60); // chờ khung nhìn dời xong, không thì chỗ bấm trôi đi
  const n0 = await count();
  let put = false;
  for (const [fx, fy] of [
    [0.55, 0.72],
    [0.6, 0.62],
    [0.5, 0.66],
    [0.65, 0.7],
    [0.45, 0.75],
  ]) {
    await page.click(W * fx, H * fy);
    await run(2);
    if ((await count()) > n0) {
      put = true;
      await key('Escape');
      await page.click(W * fx, H * fy);
      await run(2);
      break;
    }
  }
  ok(
    'đặt món rồi bấm chọn lại',
    put && (await q(`!document.querySelector('#selb').hidden && !!document.querySelector('#selb select')`)),
  );
  const item = async () => (await saved()).items.at(-1);
  const a = await item();
  await key('e');
  await key('+');
  await key('ArrowRight');
  await key('v');
  const b = await item();
  ok(
    'xoay, to lên, dịch, đổi kiểu bằng phím',
    a.r !== b.r && b.c > a.c && (a.x !== b.x || a.z !== b.z) && a.v !== b.v,
    JSON.stringify([a, b]),
  );
  await ev(`const s=document.querySelector('#selb select');s.value='week';s.onchange({target:s})`);
  ok('gắn số liệu lên món', (await item()).m === 'week' && /sẽ hiện trên/.test(await toast()));
  await key('Delete');
  ok('Delete xóa món', (await count()) === n0);
  await ev(`dispatchEvent(new KeyboardEvent('keydown',{key:'z',ctrlKey:true,bubbles:true}))`);
  ok('Ctrl+Z trả lại', (await count()) === n0 + 1);
  await click('[data-t=land]');
  const r0 = await q(`+document.querySelector('#bz').value`);
  await key(']');
  ok('] tăng cỡ cọ', (await q(`+document.querySelector('#bz').value`)) > r0);
  await click('[data-b=river]');
  ok('chọn cọ suối: có chỉ dẫn', /Kéo từ hồ/.test(await toast()));
  await key('F11');
  ok('F11 gửi lệnh toàn màn hình', (await last('full')) !== 'null');
  done();
};
