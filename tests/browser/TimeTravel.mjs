import { check } from '../Check.mjs';
export default async u => {
  const { ev, run, key } = u,
    T = 'window.__isle';
  const { ok, done } = check(),
    q = s => ev('return ' + s),
    c = s => ev(`document.querySelector('${s}').click()`);
  ok('mở app: thời tiết xem thử đã lưu bị bỏ', await q(`${T}.st.set.demoWx===''`));
  const tua = async () => {
    await c('#wx');
    await ev(`const s=document.querySelector('#sh');if(s){s.value=6;s.oninput()}else ${T}.api.setShift(6)`);
    return q(`${T}.api.shift===6`);
  };
  for (const [n, f] of [
    ['bấm lại ô thời tiết', () => c('#wx')],
    ['Esc', () => key('Escape')],
    ['mở Cài đặt', () => c('#b-set')],
    ['mở Xây dựng', () => c('#menu')],
    ['H', () => key('h')],
  ]) {
    const a = await tua();
    await f();
    ok('tua rồi đóng bằng ' + n, a && (await q(`${T}.api.shift===0&&document.querySelector('#fc').hidden`)));
    await ev(`${T}.hud.settings.close();${T}.hud.dock.close();${T}.hud.off=false`);
    await run(1);
  }
  await c('#b-set');
  await c('[data-n=demoWx] [data-v=snow]');
  ok('xem thử tuyết', await q(`${T}.st.set.demoWx==='snow'`));
  await ev(`window.__post({type:'visible',value:false})`);
  await u.sleep(200);
  ok(
    'ẩn đảo thì về thật, nút chọn cũng về',
    await q(`${T}.st.set.demoWx===''&&document.querySelector('[data-n=demoWx] [aria-pressed=true]').dataset.v===''`),
  );
  ok('đã lưu', await q(`JSON.parse(window.__sent.filter(m=>m.cmd==='save').at(-1).data).set.demoWx===''`));
  done();
};
