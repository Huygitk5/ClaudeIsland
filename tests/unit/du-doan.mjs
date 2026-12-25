import { check } from '../check.mjs';
import { days, pace, say, segs } from '../../web-src/data/usage.js';
import { chart } from '../../web-src/ui/usage-chart.js';
const { ok, done } = check(),
  M = 6e4,
  H = 60 * M,
  now = +new Date(2026, 11, 24, 14, 0);
const near = (a, b, e) => Math.abs(a - b) <= e;
{
  const rs = now + 2 * H,
    R = [];
  for (let t = 90; t >= 0; t -= 10) R.push([now - t * M, 60 - t * 0.5, 10, rs, now + 48 * H]); // 0,5%/phút, còn 40% -> 80 phút
  const p = pace(R, { left: 40, resetAt: rs }, now, true);
  ok('hết trước giờ đặt lại, đúng giờ', near(p.at, now + 80 * M, M), new Date(p.at).toTimeString().slice(0, 5));
  ok(
    'câu báo hết',
    /sẽ hết khoảng 15:20, trước khi đặt lại lúc 16:00/.test(say(R, { left: 40, resetAt: rs }, now, true)),
  );
  const q = pace(R, { left: 40, resetAt: now + 1 * H }, now, true);
  ok('đổi giờ đặt lại thì không lấy số phiên khác', near(q.final, 60 + (60 / 240) * 60, 0.5), q.final);
}
{
  const R = [
    [now - 80 * M, 30, 5, now + 3 * H, 0],
    [now, 30, 5, now + 3 * H, 0],
  ];
  ok('không dùng thêm', /không dùng thêm/.test(say(R, { left: 70, resetAt: now + 3 * H }, now, true)));
}
ok('phiên vừa mở: chưa đoán', /chưa đủ số/.test(say([], { left: 99, resetAt: now + 295 * M }, now, true)));
ok('đã hết', /Đã hết/.test(say([], { left: 0, resetAt: now + H }, now, true)));
ok(
  'không có số',
  /Chưa có/.test(say([], null, now, true)) && /Chưa có/.test(say([], { left: 50, resetAt: now - 1 }, now, true)),
);
{
  const w = now + 100 * H;
  ok(
    'tuần: không lịch sử thì lấy trung bình',
    near(pace([], { left: 66, resetAt: w }, now, false).final, (34 * 168) / 68, 0.5),
  );
}
{
  const w = now + 72 * H,
    R = [];
  let v = 10;
  for (let h = 60; h >= 0; h--) {
    v += 0.5;
    R.push([now - h * H, 5, v, now + H, w]);
  } // 0,5%/giờ
  const L = days(R, now);
  ok('ngày hôm nay: 14 giờ x 0,5%', near(L[6].v, 7, 0.3), L[6].v);
  ok('hôm qua: 24 x 0,5%', near(L[5].v, 12, 0.01), L[5].v);
  ok('ngày chưa có số', !L[0].has);
  ok(
    'tổng khớp',
    near(
      L.reduce((a, d) => a + d.v, 0),
      30,
      0.01,
    ),
  );
}
{
  const w0 = now - 5 * H,
    L = days(
      [
        [now - 6 * H, 0, 80, 0, w0],
        [now - 5.5 * H, 0, 82, 0, w0],
        [now - 4.9 * H, 0, 1, 0, w0 + 168 * H],
        [now, 0, 4, 0, w0 + 168 * H],
      ],
      now,
    );
  ok('qua kỳ mới không âm', near(L[6].v, 2 + 1 + 3, 0.01), L[6].v);
}
{
  const L = days(
    [
      [now - 40 * H, 0, 10, 0, now + 90 * H],
      [now, 0, 20, 0, now + 90 * H],
    ],
    now,
  );
  ok(
    'app tắt qua đêm: chia đều, đánh dấu ước tính',
    L[6].est && L[5].est && near(L[6].v + L[5].v + L[4].v, 10, 0.01),
    L.slice(4)
      .map(d => d.v.toFixed(1) + d.est)
      .join(' '),
  );
}
{
  const R = [
    [1, 10, 0, 9e6, 0],
    [20 * M, 20, 0, 9e6, 0],
    [40 * M, 2, 0, 9e6 + 5 * H, 0],
    [200 * M, 5, 0, 9e6 + 5 * H, 0],
  ];
  ok(
    'tách đoạn khi sang phiên hoặc app tắt',
    segs(R, 0)
      .map(s => s.length)
      .join() === '2,1,1',
    segs(R, 0)
      .map(s => s.length)
      .join(),
  );
}
ok('biểu đồ rỗng không lỗi', !/NaN|undefined|Infinity/.test(chart([], 'day', now) + chart([], 'week', now)));
done();
