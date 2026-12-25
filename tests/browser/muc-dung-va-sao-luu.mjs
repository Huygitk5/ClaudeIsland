import { check } from '../check.mjs';
export default async u => {
  const { ev, run } = u,
    T = 'window.__isle';
  const { ok, done } = check(),
    q = s => ev('return ' + s),
    c = s => ev(`document.querySelector('${s}').click()`),
    host = o => ev(`window.__post({...window.__host,...${JSON.stringify(o)}})`);
  const small = u.W < 800;
  const day = `const now=Date.now(),H=36e5,R=[];let w=8,f=0,fr=now-191*H;for(let t=now-190*H;t<=now;t+=10*6e4){const h=new Date(t).getHours();if(t>fr){f=0;fr=t+5*H}const on=h>8&&h<23&&Math.sin(t/9e6)>-.3;if(on){f=Math.min(96,f+1.7);w+=.09}if(h===3&&new Date(t).getMinutes()<30)continue;if(t>now-60*H&&t<now-52*H)continue;R.push([t,Math.round(f),Math.round(w*10)/10,fr,now+70*H])}`;
  await ev(
    day +
      `const l=R[R.length-1];window.__post({type:'usage',five:{left:100-l[1],resetAt:l[3]},week:{left:100-l[2],resetAt:l[4]},running:true,okAt:now,source:'Claude Code'});window.__post({type:'history',rows:R})`,
  );
  await c('#b-set');
  if (small) await c('[data-tab=use]');
  else {
    await ev(`${T}.hud.settings.close()`);
    await run(1);
    await c('#src .lk');
  }
  ok(
    'mở bảng mức dùng',
    await q(`!!document.querySelector('#uch svg .ln')&&document.querySelectorAll('.uc').length===2`),
  );
  await run(2);
  await u.shot('day');
  const r = await q(
    `(()=>{const b=document.querySelector('#uch svg').getBoundingClientRect();return [b.left+b.width*.7,b.top+b.height*.5]})()`,
  );
  await u.cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', x: r[0], y: r[1] });
  await u.sleep(100);
  ok(
    'rê chuột hiện số',
    await q(`/đã dùng/.test(document.querySelector('.tip').textContent)&&!document.querySelector('.tip').hidden`),
    await q(`document.querySelector('.tip').textContent`),
  );
  await u.shot('tip');
  await c('[data-n=span] [data-v=week]');
  ok('7 cột ngày', await q(`document.querySelectorAll('#uch .hit').length===7`));
  await u.shot('week');
  await c('#uch summary');
  ok('bảng số 7 dòng', await q(`document.querySelectorAll('#uch tr').length===8`));
  await ev(day + `window.__post({type:'history',rows:R})`);
  ok(
    'có số mới: giữ 7 ngày và bảng đang mở',
    await q(`document.querySelectorAll('#uch .hit').length===7&&document.querySelector('#uch details').open`),
  );
  ok(
    'không tràn ngang',
    await q(`(()=>{const e=document.querySelector('#side .pb');return e.scrollWidth<=e.clientWidth+1})()`),
  );
  await ev(`window.__post({type:'history',rows:[]})`);
  ok('chưa có lịch sử: có lời nhắn', await q(`/đầy dần/.test(document.querySelector('#side').textContent)`));
  await u.shot('empty');
  // pin
  await ev(`${T}.st.set.quality='vua';${T}.api.resize()`);
  await host({ battery: true });
  ok('rút sạc: mức nhẹ', await q(`${T}.Q()==='nhe'&&!${T}.land.grass.visible&&${T}.st.set.quality==='vua'`));
  await run(2);
  await host({ battery: false });
  ok('cắm sạc: về như cũ', await q(`${T}.Q()==='vua'&&${T}.land.grass.visible`));
  await c('[data-tab=view]');
  await host({ battery: true });
  await u.shot('view');
  await ev(`{const e=document.querySelector('#s-bt');e.checked=false;e.onchange()}`);
  ok('tắt tùy chọn thì vẫn đẹp khi dùng pin', await q(`${T}.Q()==='vua'`));
  await ev(`{const e=document.querySelector('#s-bt');e.checked=true;e.onchange()}`);
  await host({ battery: false });
  ok(
    'số khung hình',
    await q(
      `JSON.stringify([${T}.fps('vua',true),${T}.fps('vua',false),${T}.fps('cao',true),${T}.fps('cao',false)])==='[42,12,62,12]'`,
    ),
  );
  // xuất, nhập
  await ev(
    `${T}.api.template(${T}.TEMPLATES[3].id);${T}.st.saves.length=0;${T}.st.set.city={name:'BIMAT',lat:12.3456,lon:98.7654,addr:'BIMAT'};${T}.api.stash()`,
  );
  await run(1);
  await c('[data-tab=sys]');
  await u.shot('sys');
  await c('#s-ex');
  const F = await q(`window.__sent.filter(m=>m.cmd==='export').at(-1).data`),
    d = JSON.parse(F);
  ok(
    'file xuất đủ, không có vị trí',
    d.app === 'claude-island' && d.items.length > 0 && d.saves.length === 1 && !/BIMAT|12\.3456|98\.7654/.test(F),
    `${d.items.length} món, ${Math.round(F.length / 1024)} KB`,
  );
  const n0 = d.items.length;
  await ev(`${T}.isle.clearItems();${T}.isle.items.push({k:'pine',x:-6,z:4,r:0,v:0});${T}.st.saves=[]`);
  await ev(`window.__post({type:'import',data:${JSON.stringify(F)}})`);
  await run(2);
  ok(
    'nhập lại y nguyên',
    (await q(`JSON.stringify(${T}.isle.items.map(({pop,...i})=>i))`)) === JSON.stringify(d.items) &&
      (await q(`JSON.stringify(${T}.land.save())`)) === JSON.stringify(d.land),
  );
  ok(
    'giữ đảo cũ và nhận bản lưu',
    await q(
      `${T}.st.saves.length===2&&${T}.st.saves.some(s=>s.auto&&s.items.length===1)&&${T}.st.saves.some(s=>!s.auto)`,
    ),
  );
  await ev(`window.__post({type:'import',data:${JSON.stringify(F)}})`);
  ok('nhập hai lần không nhân đôi bản lưu', await q(`${T}.st.saves.filter(s=>!s.auto).length===1`));
  for (const x of ['', 'abc', '[]', '{"items":[]}', 'null'])
    await ev(`window.__post({type:'import',data:${JSON.stringify(x)}})`);
  ok(
    'file sai: không đổi gì',
    await q(`${T}.isle.items.length===${n0}&&/không phải đảo/.test(document.querySelector('#toast').textContent)`),
  );
  const evil = {
    app: 'claude-island',
    items: [
      { k: '__proto__', x: 1, z: 1 },
      { k: 'pine', x: 'a', z: 1 },
      { k: 'pine', x: -6, z: 4 },
    ],
    land: {
      h: 5,
      p: { '0_0': 'x' },
      s: [
        { w: 1, p: [1, 2, 3, 4] },
        {
          w: 1,
          p: [
            ['a', 1],
            [1, 2],
            [2, 3],
            [3, 4],
          ],
        },
      ],
    },
    mt: { light: 'zzz' },
    saves: [
      {
        id: '"><img src=x onerror=window.__x=1>',
        n: '<img src=x onerror=window.__x=1>',
        at: 'x',
        items: [],
        img: 'https://example.com/a.png',
      },
    ],
  };
  await ev(`window.__post({type:'import',data:${JSON.stringify(JSON.stringify(evil))}})`);
  await run(2);
  await ev(`${T}.hud.dock.open('tpl')`);
  await u.sleep(300);
  ok(
    'file phá hoại: chỉ nhận món hợp lệ, không chạy mã',
    await q(
      `${T}.isle.items.length===1&&!window.__x&&!document.querySelector('#body img[src^=http]')&&!document.querySelector('#body img[onerror]')`,
    ),
    await q(`${T}.isle.items.length`),
  );
  done();
};
