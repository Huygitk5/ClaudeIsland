// Mục Mức dùng: hai ô phiên và tuần kèm dự đoán, biểu đồ 24 giờ và 7 ngày.
import { say } from '../data/usage.js';
import { onSegment, segment } from './controls.js';
import { $ } from './dom.js';
import { chart, hover } from './usage-chart.js';

const SPANS = [
  ['day', '24 giờ'],
  ['week', '7 ngày'],
];

function card(rows, limit, five) {
  const used = limit ? Math.round(100 - limit.left) : null;
  let level = '';
  if (limit && limit.left <= 10) level = 'r';
  else if (limit && limit.left <= 25) level = 'o';
  return `
<div class="uc">
  <span>${five ? 'Phiên 5 giờ' : 'Quota tuần'}</span><b>${used === null ? '--' : used + '%'}</b>
  <div class="bar ${five ? 'g' : 'b'} ${level}"><i style="width:${used || 0}%"></i></div>
  <p>${say(rows, limit, Date.now(), five)}</p>
</div>`;
}

export function openUsage(settings, k) {
  const { api } = settings;
  const usage = api.usage || {};
  const rows = api.hist || [];
  const few = rows.length < 12;
  const el = settings.frame(
    k,
    `
<div class="ucs">${card(rows, usage.five, true)}${card(rows, usage.week, false)}</div>
${segment('span', settings.span, SPANS)}
<div id="uch"></div>
${few ? '<p class="hint">App bắt đầu ghi lịch sử từ bản này, biểu đồ sẽ đầy dần.</p>' : ''}`,
  );
  const draw = () => {
    const now = Date.now();
    $('#uch').innerHTML = chart(rows, settings.span, now);
    hover($('#uch'), rows, settings.span, now);
  };
  onSegment(el, (_, value) => {
    settings.span = value;
    draw();
  });
  draw();
}
