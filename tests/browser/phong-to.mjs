import { check } from '../check.mjs';
export default async u => {
  const { ev, cdp, run, W, H } = u;
  const { ok, done } = check();
  const build = process.env.BUILD;
  if (build) {
    await ev(`window.__isle.hud.dock.open('house')`);
    await run(60);
  }
  const wheel = async (x, y, d, n) => {
    for (let i = 0; i < n; i++) {
      await cdp('Input.dispatchMouseEvent', { type: 'mouseWheel', x, y, deltaX: 0, deltaY: d });
      await ev('window.__isle.frame(.03);window.__isle.frame(.03)');
    }
    await ev('for(let i=0;i<25;i++)window.__isle.frame(.03)');
  };
  // điểm 3D của mặt đất dưới con trỏ, rồi xem sau khi phóng nó nằm đâu trên màn hình
  const at = (x, y) =>
      ev(
        `const i=window.__isle,v=i.cam.position.clone().set(${x}/innerWidth*2-1,1-${y}/innerHeight*2,0);const h=i.isle.at(i.cam,{x:v.x,y:v.y});return h?[h.x,h.y,h.z]:null`,
      ),
    scr = p =>
      ev(
        `const v=window.__isle.cam.position.clone().set(${p}).project(window.__isle.cam);return [(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]`,
      ),
    dist = () => ev(`const i=window.__isle;return i.cam.position.distanceTo(i.ctl.target)`);
  let k = 0;
  for (const [fx, fy, n] of build
    ? [
        [0.47, 0.72, 'cạnh bảng'],
        [0.8, 0.6, 'phải'],
      ]
    : [
        [0.2, 0.72, 'trái'],
        [0.62, 0.62, 'phải'],
        [0.42, 0.8, 'gần'],
      ]) {
    await ev('window.__isle.api.home()');
    await run(3);
    const x = Math.round(W * fx),
      y = Math.round(H * fy),
      p = await at(x, y),
      d0 = await dist();
    await wheel(x, y, -100, 14);
    const q = p && (await scr(p)),
      d1 = await dist();
    await u.shot((build ? 'b' : 'z') + ++k);
    ok(
      'phóng vào điểm ' + n,
      p && Math.hypot(q[0] - x, q[1] - y) < 25 && d1 < d0 * 0.5,
      p
        ? `lệch ${Math.hypot(q[0] - x, q[1] - y).toFixed(1)}px, cách ${d0.toFixed(1)} -> ${d1.toFixed(1)}`
        : 'không trúng đất',
    );
  }
  await wheel(W * 0.9, H * 0.3, -100, 60);
  ok('không vượt giới hạn gần', (await dist()) >= 4.99, (await dist()).toFixed(2));
  await wheel(W * 0.5, H * 0.5, 100, 70);
  const t = await ev('const t=window.__isle.ctl.target;return [t.x,t.y,t.z]');
  ok(
    'thu hết cỡ thì đảo về giữa',
    (await dist()) > 61 && Math.hypot(t[0] - 3.4, t[1] - 5.5, t[2]) < 2,
    JSON.stringify(t.map(v => +v.toFixed(1))),
  );
  await u.shot((build ? 'b' : 'z') + 'out');
  await ev('window.__isle.api.home()');
  await run(3);
  await wheel(W * 0.8, H * 0.08, -100, 14);
  ok(
    'trỏ lên trời vẫn ổn',
    await ev('return [...window.__isle.cam.position,...window.__isle.ctl.target].every(isFinite)'),
  );
  console.log(
    await ev(
      `const c=document.querySelector('canvas');let a=[];for(let i=0;i<8;i++){const t=performance.now();window.__isle.api.home();c.dispatchEvent(new WheelEvent('wheel',{clientX:300+i*40,clientY:400,deltaY:-100,bubbles:true,cancelable:true}));a.push(+(performance.now()-t).toFixed(1))}return 'ms mỗi lần tìm điểm: '+a.join(' ')`,
    ),
  );
  done();
};
