// Đảo làm nền desktop: thấy trọn đảo, chỉ có một bảng tổng kết, chuột do app báo vào, và không bao giờ ghi gì về app.
import fs from 'node:fs';
import { check } from '../Check.mjs';

export const query = '?desktop=1';
// ISLAND=<file> để xem khung hình với một đảo đã lưu có thật
const saved = process.env.ISLAND && JSON.parse(fs.readFileSync(process.env.ISLAND, 'utf8'));
export const state = {
  v: 2,
  ...saved,
  set: {
    mt: { light: 'five', lake: 'week', robot: 'status' },
    autohide: true,
    ...(saved && saved.set),
    auto: true,
    city: { name: 'Hà Nội', lat: 21.03, lon: 105.85 },
  },
};
export const before = `
window.__asked = 0;
window.fetch = () => new Promise(() => {}); // thời tiết do bài kiểm tra đưa vào
Object.defineProperty(navigator, 'geolocation', { value: { getCurrentPosition() { window.__asked++; } } });`;

const HOUR = 36e5;
const first = Math.floor((Date.now() + 7 * HOUR) / (24 * HOUR)) * 24 * HOUR - 7 * HOUR;
const RAIN = {
  off: 25200,
  at: Date.now(),
  cur: { temp: 27, feels: 30, hum: 88, code: 63, cloud: 100, wind: 14 },
  hours: Array.from({ length: 144 }, (_, i) => ({
    t: first + i * HOUR,
    temp: 27,
    code: 63,
    cloud: 100,
    wind: 14,
    pop: 80,
  })),
  days: Array.from({ length: 6 }, (_, i) => {
    const t = first + i * 24 * HOUR;
    return { t, code: 63, min: 24, max: 31, sr: t + 6 * HOUR, ss: t + 18 * HOUR };
  }),
};

export default async ({ ev, run, shot, sleep, key, W, H }) => {
  const { ok, done } = check();
  const q = s => ev('return ' + s);
  const step = n => ev(`for (let i = 0; i < ${n}; i++) window.__isle.frame(0.05);`);
  // chưa có thời tiết thì chưa báo vẽ xong: ảnh tĩnh còn che, không để lộ cảnh trời đang đổi màu
  // hiện lại từ đầu để đồng hồ chờ thời tiết chạy lại, máy chậm cũng không ảnh hưởng
  await ev(`window.__isle.setWx(null); window.__sent.length = 1; window.__post({ type: 'visible', value: true });`);
  await step(6);
  ok('chưa có thời tiết thì chưa báo vẽ xong', !(await q(`window.__sent.some(m => m.cmd === 'painted')`)));
  await ev(`window.__isle.setWx(${JSON.stringify(RAIN)})`);
  await step(6);
  const sky = await q(
    `[window.__sent.some(m => m.cmd === 'painted'), window.__isle.env.cloud, window.__isle.env.rain]`,
  );
  ok('báo vẽ xong thì trời đã đúng thời tiết', sky[0] && sky[1] > 0.95 && sky[2] > 0.3, sky + '');
  await run(60);
  await shot('nen');
  const shown = await ev(`
    const seen = e => { const r = e.getBoundingClientRect(), c = getComputedStyle(e); return r.width > 0 && c.display !== 'none' && c.opacity > 0.5; };
    return [...document.querySelectorAll('#hud > *')].filter(seen).map(e => e.id).sort().join();`);
  ok('chỉ có một bảng tổng kết', shown === 'bubs,desk', shown);
  const labels = () => q(`[...document.querySelectorAll('.bub:not(.no)')].map(e => e.textContent).join(' | ')`);
  ok('không có nhãn nổi nào khi chưa rê chuột', (await labels()) === '', await labels());
  const all = await q(`document.querySelector('#desk').textContent`);
  ok(
    'bảng có mức dùng phiên, tuần, nhiệt độ',
    /38%/.test(all) && /32%/.test(all) && /27°C/.test(all),
    all.replace(/\s+/g, ' '),
  );
  const fits = await ev(`
    const r = document.querySelector('#desk').getBoundingClientRect();
    const cut = [...document.querySelectorAll('.dk-row > *')].some(e => { const q = e.getBoundingClientRect(); return q.right > r.right || q.bottom > r.bottom || e.scrollWidth > e.clientWidth + 1; });
    return [Math.round(r.left), Math.round(r.right), Math.round(r.bottom), cut];`);
  ok('bảng nằm gọn trong màn hình', fits[0] >= 0 && fits[1] <= W && !fits[3], fits + '');
  ok('không hỏi vị trí', (await q('window.__asked')) === 0);

  // chiếu mọi chỗ đất nổi và đỉnh hải đăng lên màn hình
  const box = await ev(`
    const { land, cam, isle } = window.__isle;
    const v = cam.position.clone();
    const b = [9, -9, 9, -9];
    const add = (x, y, z) => {
      v.set(x, y, z).project(cam);
      b[0] = Math.min(b[0], v.x); b[1] = Math.max(b[1], v.x);
      b[2] = Math.min(b[2], v.y); b[3] = Math.max(b[3], v.y);
    };
    for (let x = -27; x < 27; x += 0.4) for (let z = -21; z < 21; z += 0.4) { const y = land.at(x, z); if (y > 0) add(x, y, z); }
    for (const i of isle.items) add(i.x, isle.y(i) + 1, i.z);
    return b;`);
  const text = box.map(n => n.toFixed(2)).join(' ');
  ok('thấy trọn đảo, không mép nào bị cắt', box[0] > -0.95 && box[1] < 0.95 && box[2] > -0.93 && box[3] < 0.95, text);
  ok('đảo vẫn đủ lớn', box[1] - box[0] > 1.2 || box[3] - box[2] > 1.2, text);

  const size = await q(`[document.querySelector('canvas').width, document.querySelector('canvas').height]`);
  ok('vẽ không quá 1080 dòng khi để mức nhẹ', size[1] <= 1081 && Math.abs(size[0] / size[1] - W / H) < 0.01, size + '');

  // chuột: app báo vị trí theo phần của màn hình
  const at = async (x, y, more = '') => {
    await ev(`window.__post({ type: 'pointer', x: ${x / W}, y: ${y / H}${more} })`);
    await step(3);
  };
  const middle = s =>
    ev(
      `const r = document.querySelector('${s}').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2];`,
    );
  const robot = await ev(`
    const v = window.__isle.cam.position.clone().set(4.25, 2.3, 9.0).project(window.__isle.cam);
    return [((v.x + 1) / 2) * innerWidth, ((1 - v.y) / 2) * innerHeight];`);
  await at(...robot);
  await step(12);
  ok('rê vào robot thì nó nói', /Claude/.test(await labels()), await labels());
  ok('và vẫy tay', (await q('window.__isle.robot.mood().wave')) > 0.8);
  await shot('robot');
  await at(...robot, ', click: true');
  ok('bấm robot thì nói sang số liệu khác', /38%/.test(await labels()), await labels());
  await at(W * 0.02, H * 0.5);
  await sleep(800);
  await step(12);
  ok(
    'rời đi thì nhãn mất, robot thôi vẫy',
    (await labels()) === '' && (await q('window.__isle.robot.mood().wave')) < 0.2,
  );

  const hot = () => q(`document.querySelectorAll('#desk .hot').length`);
  await at(...(await middle('[data-d=wx]')));
  ok('rê vào ô thì ô sáng lên', (await hot()) === 1);
  await at(...(await middle('[data-d=wx]')), ', click: true');
  ok('bấm thời tiết thì mở dự báo', await q(`document.querySelectorAll('.dk-more .hrs > div').length === 8`));
  await shot('thoi-tiet');
  const now = Date.now();
  const rows = Array.from({ length: 40 }, (_, i) => [
    now - (40 - i) * 18e5,
    (i * 2) % 60,
    10 + i / 2,
    now + 9e6,
    now + 2e8,
  ]);
  await ev(`window.__post({ type: 'history', rows: ${JSON.stringify(rows)} })`);
  await at(...(await middle('[data-d=five]')), ', click: true');
  ok('bấm phiên thì mở biểu đồ', await q(`!!document.querySelector('.dk-more .ln')`));
  await at(...(await middle('.dk-more .cv svg')));
  ok(
    'rê trên biểu đồ thì hiện số',
    /đã dùng/.test(await q(`document.querySelector('.dk-more .tip:not([hidden])')?.textContent || ''`)),
  );
  await shot('phien');
  await ev(`window.__post({ type: 'pointer', off: true })`);
  ok(
    'chuột rời nền thì không còn gì sáng',
    (await hot()) === 0 && (await q(`!document.querySelector('.dk-more .tip:not([hidden])')`)),
  );
  await at(...(await middle('[data-d=week]')), ', click: true');
  ok('bấm tuần thì đổi sang tuần', await q(`!!document.querySelector('.dk-more .wk')`));
  await at(...(await middle('[data-d=week]')), ', click: true');
  ok('bấm lại thì đóng', await q(`document.querySelector('.dk-more').hidden`));

  const cmds = () => q(`JSON.stringify([...new Set(window.__sent.map(m => m.cmd))])`);
  await key('b');
  await key('Delete');
  await ev(`window.__post({ type: 'visible', value: false })`);
  await sleep(700);
  ok('không gửi lệnh lưu hay lệnh nào khác', (await cmds()) === '["ready","painted"]', await cmds());
  await ev(`window.__post({ type: 'visible', value: true })`);
  await at(...(await middle('[data-do=refresh]')), ', click: true');
  await at(...(await middle('[data-do=open]')), ', click: true');
  ok('nút làm mới và mở đảo báo app', (await cmds()) === '["ready","painted","refresh","open"]', await cmds());
  ok('vẫn không hỏi vị trí', (await q('window.__asked')) === 0);
  done();
};
