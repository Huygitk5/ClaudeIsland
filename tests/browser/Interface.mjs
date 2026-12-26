import { check } from '../Check.mjs';
export default async u => {
  const { ev, run, click, key, sleep, W, H } = u;
  const { ok, done } = check();
  const c = async s => {
    const p = await ev(
      `const e=document.querySelector(${JSON.stringify(s)});if(!e)return null;e.scrollIntoView({block:'nearest'});const r=e.getBoundingClientRect();const x=r.x+r.width/2,y=r.y+r.height/2,t=document.elementFromPoint(x,y);return [x,y,!!t&&(e===t||e.contains(t)||t.contains(e))]`,
    );
    if (!p || !p[2]) {
      ok('click target ' + s, false);
      return;
    }
    await click(p[0], p[1]);
    await run(3);
  };
  const pane = () => ev('return window.__isle.hud.dock.pane'),
    n = () => ev('return window.__isle.isle.items.length'),
    menu = () => ev(`return window.__isle.hud.dock.on?'build':'home'`),
    q = s => ev('return ' + s);
  await c('#menu');
  ok('mở xây dựng: chỉ có cột danh mục', !(await pane()) && (await menu()) === 'build');
  const box = await q(
    `(()=>{const r=document.querySelector('#dockp').getBoundingClientRect();return [r.right/innerWidth,r.bottom<=innerHeight]})()`,
  );
  console.log('     bề ngang khi thu', box);
  ok('đủ 15 mục', await q(`document.querySelectorAll('#dockp .cats button').length===15`));
  await c('[data-t=house]');
  ok('bấm Nhà mở cột món', await pane());
  ok('42 món nhà', await q(`document.querySelectorAll('#body [data-k]').length===42`));
  await run(60);
  console.log(
    '     bề ngang khi mở',
    await q(`document.querySelector('#dockp').getBoundingClientRect().right/innerWidth`),
  );
  await c('#body [data-k]');
  ok('chọn món thì cầm món', await q('!!window.__isle.isle.tool'));
  ok(
    'thanh công cụ nằm ngoài bảng',
    await q(
      `document.querySelector('#selb').getBoundingClientRect().left>=document.querySelector('#dockp').getBoundingClientRect().right`,
    ),
  );
  await c('[data-t=house]');
  ok('bấm lại danh mục thì gọn, món vẫn cầm', !(await pane()) && (await q('!!window.__isle.isle.tool')));
  await run(60);
  const n0 = await n();
  let placed = false;
  for (const [fx, fy] of [
    [0.42, 0.72],
    [0.36, 0.7],
    [0.5, 0.68],
    [0.4, 0.78],
    [0.55, 0.74],
    [0.45, 0.65],
  ]) {
    await u.cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', x: W * fx, y: H * fy });
    await run(2);
    await click(W * fx, H * fy);
    await run(2);
    if ((await n()) > n0) {
      placed = true;
      break;
    }
  }
  ok('đặt được món bằng chuột sau khi khung nhìn dịch', placed);
  await key('Escape');
  await c('[data-c=undo]');
  ok('hoàn tác', (await n()) === n0);
  await c('[data-c=redo]');
  ok('làm lại', (await n()) === n0 + 1);
  await key('h');
  ok('H mở lại cột món', await pane());
  await key('h');
  ok('H đóng', !(await pane()));
  await c('[data-t=all]');
  ok(
    'Tìm món: 321 và ô tìm nhận con trỏ',
    await q(`document.querySelectorAll('#body [data-k]').length===321&&document.activeElement.id==='fq'`),
  );
  await u.cdp('Input.insertText', { text: 'coi xay' });
  await run(2);
  ok(
    'tìm không dấu',
    await q(
      `document.querySelectorAll('#body [data-k]').length>0&&document.querySelectorAll('#body [data-k]').length<10`,
    ),
  );
  await ev(`document.activeElement.blur()`);
  await c('[data-t=land]');
  ok('Địa hình bật cọ', await q('window.__isle.isle.terrain===true'));
  ok('ô tìm ẩn ở Địa hình', await q(`document.querySelector('.find').hidden`));
  await c('[data-c=erase]');
  ok('xóa nhanh bật', await q('window.__isle.isle.erase===true'));
  await key('Escape');
  ok('Esc tắt xóa nhanh', await q('!window.__isle.isle.erase'));
  await c('[data-c=more]');
  ok('Dọn đảo hỏi lại', await q(`!document.querySelector('#ask').hidden`));
  await c('[data-t=tree]');
  ok('đổi danh mục thì hộp dọn đảo đóng', await q(`document.querySelector('#ask').hidden`));
  await c('[data-c=more]');
  await c('[data-c=clear]');
  ok('đã dọn', (await n()) === 0);
  await c('[data-c=undo]');
  ok('hoàn tác dọn', (await n()) === n0 + 1);
  await key('Escape');
  ok('Esc đóng cột món trước', !(await pane()) && (await menu()) === 'build');
  await key('Escape');
  ok('Esc lần nữa thì thoát', (await menu()) === 'home');
  await run(60);
  await c('#b-set');
  ok('mở Cài đặt', await q(`document.querySelectorAll('#side [data-tab]').length===6`));
  await c('[data-tab=src]');
  await c('[data-n=minutes] [data-v="30"]');
  ok('gửi minutes', await q(`JSON.stringify(window.__sent.at(-1))==='{"cmd":"minutes","value":"30"}'`));
  await ev(`window.__post({...window.__host,minutes:30})`);
  ok(
    'app trả lời: vẫn ở mục Dữ liệu, 30 phút',
    await q(
      `window.__isle.hud.settings.side==='src'&&document.querySelector('[data-n=minutes] [aria-pressed=true]').dataset.v==='30'`,
    ),
  );
  await c('[data-tab=sys]');
  await c('.tg');
  ok('gửi autostart tắt', await q(`window.__sent.some(m=>m.cmd==='autostart'&&m.value===false)`));
  await c('[data-tab=view]');
  await c('[data-tab=sys]');
  ok('đổi mục rồi quay lại vẫn tắt', await q(`!document.querySelector('#s-as').checked`));
  await c('[data-tab=view]');
  await c('[data-n=demoWx] [data-v=snow]');
  ok('xem thử tuyết', await q(`window.__isle.st.set.demoWx==='snow'`));
  await c('[data-tab=data]');
  await c('#pre [data-i="1"]');
  ok('đổi mẫu số liệu', await q(`window.__isle.hud.settings.side==='data'&&!!window.__isle.st.set.mt`));
  await c('#gob');
  ok(
    'mở thẳng nhóm Bảng số liệu',
    (await pane()) && (await q(`window.__isle.hud.dock.cat==='gauge'&&document.querySelector('#side').hidden`)),
  );
  await key('b');
  ok('B thoát', (await menu()) === 'home');
  await c('#b-set');
  await c('[data-tab=city]');
  await c('#cl button');
  ok('chọn thành phố rồi đóng', await q(`document.querySelector('#side').hidden`));
  await c('#b-set');
  await key('Escape');
  ok('Esc đóng Cài đặt', await q(`document.querySelector('#side').hidden`));
  // nền desktop: công tắc báo app Windows, mức nét thì trang tự nhớ
  await key('Escape');
  await key('Escape');
  await ev(`document.querySelector('#b-set').click()`);
  await ev(`document.querySelector('[data-tab=view]').click()`);
  await ev(`document.querySelector('#s-dk').click()`);
  const sent = await ev(`return JSON.stringify(window.__sent.filter(m => m.cmd === 'desktop'))`);
  ok('bật Làm nền desktop thì báo app', sent === '[{"cmd":"desktop","value":true}]', sent);
  await ev(`document.querySelector('#s-ds').click()`);
  ok('mức nét của nền được nhớ', await ev('return window.__isle.st.set.deskSharp === true'));
  done();
};
