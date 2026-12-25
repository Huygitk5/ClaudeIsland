import { check } from '../check.mjs';
export default async u => {
  const { ev, run, key, click, shot } = u;
  const { ok, done } = check(),
    q = s => ev('return ' + s);
  const c = async s => {
    const p = await ev(
      `const e=document.querySelector('${s}');e.scrollIntoView({block:'nearest'});const r=e.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2,t=document.elementFromPoint(x,y);return [x,y,e===t||e.contains(t)]`,
    );
    if (!p[2]) ok('bấm được ' + s, false);
    await click(p[0], p[1]);
    await run(3);
  };
  ok('còn 3 nút', await q(`document.querySelectorAll('#bt button').length===3`));
  await shot('home');
  await c('#b-set');
  await u.sleep(300);
  await shot('view');
  await c('#s-fs + i');
  ok('gửi full', await q(`window.__sent.at(-1).cmd==='full'`));
  await ev(`window.__post({type:'full',value:true})`);
  ok('công tắc bật theo app', await q(`document.querySelector('#s-fs').checked`));
  await ev(`window.__post({type:'full',value:false})`);
  ok('công tắc tắt theo app', await q(`!document.querySelector('#s-fs').checked`));
  await ev(`window.__isle.cam.position.set(20,20,20)`);
  await c('#s-home');
  ok('về góc ban đầu', await q(`Math.abs(window.__isle.cam.position.x-5.2)<1`));
  await ev(`window.__isle.cam.position.set(20,20,20)`);
  await key('Home');
  ok('phím Home', await q(`Math.abs(window.__isle.cam.position.x-5.2)<1`));
  await c('#s-hide');
  ok('ẩn bảng', await q(`document.body.classList.contains('quiet')&&document.querySelector('#side').hidden`));
  await u.sleep(500);
  await shot('hidden');
  const b = await ev(`const r=document.querySelector('#b-set').getBoundingClientRect();return [r.x+9,r.y+9]`);
  await u.cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', x: b[0], y: b[1] });
  await u.sleep(500);
  ok('rê chuột thì nút hiện lại', await q(`getComputedStyle(document.querySelector('#bt')).opacity>.9`));
  await click(b[0], b[1]);
  await run(3);
  ok(
    'bấm cài đặt thì các bảng hiện lại',
    await q(`!document.body.classList.contains('quiet')&&window.__isle.hud.side==='view'`),
  );
  await key('Escape');
  await key('h');
  await run(2);
  ok('H ẩn', await q(`document.body.classList.contains('quiet')`));
  await key('h');
  await run(2);
  ok('H hiện', await q(`!document.body.classList.contains('quiet')`));
  await c('#menu');
  await ev(`window.__isle.cam.position.set(20,20,20)`);
  await c('[data-c=view]');
  ok(
    'về góc ban đầu khi đang xây',
    await q(`Math.abs(window.__isle.cam.position.x-5.2)<1&&window.__isle.hud.menu==='build'`),
  );
  await c('[data-t=tree]');
  await run(60);
  await u.sleep(1200);
  await c('#body [data-k]');
  await shot('build');
  done();
};
