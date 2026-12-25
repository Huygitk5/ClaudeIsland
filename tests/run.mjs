// Chạy mọi bài kiểm tra:  cd web-src && npm test
// Thêm chữ để chỉ chạy vài bài:  npm test -- phong-to
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const JOBS = [
  ['dự đoán mức dùng', ['unit/du-doan.mjs']],
  ['kho món và mẫu đảo', ['unit/mon.mjs']],
  ['giao diện 1190x670', ['chrome.mjs', 'giao-dien', '1190x670']],
  ['giao diện 1627x933', ['chrome.mjs', 'giao-dien', '1627x933']],
  ['thanh nút', ['chrome.mjs', 'thanh-nut', '1190x670']],
  ['phóng to theo con trỏ', ['chrome.mjs', 'phong-to', '1280x720']],
  ['phóng to khi đang xây', ['chrome.mjs', 'phong-to', '1280x720'], { BUILD: '1' }],
  ['lần đầu mở, địa điểm, bản lưu, phím tắt', ['chrome.mjs', 'lan-dau', '1280x720']],
  ['tua thời gian, xem thử thời tiết', ['chrome.mjs', 'thoi-gian', '1190x670']],
  ['mức dùng, sao lưu 1647x953', ['chrome.mjs', 'muc-dung-va-sao-luu', '1647x953']],
  ['mức dùng, sao lưu 700x450', ['chrome.mjs', 'muc-dung-va-sao-luu', '700x450']],
];
const want = process.argv.slice(2);
const queue = JOBS.map((job, i) => [...job.slice(0, 2), job[2] || {}, 9700 + i * 10]).filter(
  ([name, args]) => !want.length || want.some(w => (name + args.join(' ')).includes(w)),
);

let failed = 0;
const runOne = ([name, [file, ...args], env, port]) =>
  new Promise(resolve => {
    const t0 = Date.now();
    let out = '';
    const p = spawn(process.execPath, [path.join(here, file), ...args, String(port)], {
      env: { ...process.env, ...env },
    });
    for (const s of [p.stdout, p.stderr]) s.on('data', d => (out += d));
    p.on('close', code => {
      const good = !code && out.includes('TẤT CẢ ĐẠT');
      if (!good) failed++;
      console.log(
        good ? 'đạt ' : 'HỎNG',
        name,
        `(${(out.match(/^ok /gm) || []).length} mục, ${((Date.now() - t0) / 1000).toFixed(0)} giây)`,
      );
      if (!good)
        console.log(
          out
            .split('\n')
            .filter(l => l && !l.startsWith('ok '))
            .map(l => '     ' + l)
            .join('\n'),
        );
      resolve();
    });
  });
// bốn bài cùng lúc là vừa sức card đồ họa liền
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (queue.length) await runOne(queue.shift());
  }),
);
console.log(failed ? `\n${failed} bài hỏng` : '\nTẤT CẢ ĐẠT');
process.exit(failed ? 1 : 0);
