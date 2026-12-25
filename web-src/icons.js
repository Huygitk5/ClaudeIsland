import nav from 'lucide-static/icons/map-pin.svg';
import gear from 'lucide-static/icons/settings.svg';
import x from 'lucide-static/icons/x.svg';
import minus from 'lucide-static/icons/minus.svg';
import refresh from 'lucide-static/icons/refresh-cw.svg';
import undo from 'lucide-static/icons/undo-2.svg';
import trash from 'lucide-static/icons/trash-2.svg';
import rot from 'lucide-static/icons/rotate-cw.svg';
import compass from 'lucide-static/icons/compass.svg';
import chev from 'lucide-static/icons/chevron-right.svg';
import eye from 'lucide-static/icons/eye.svg';
import eyeOff from 'lucide-static/icons/eye-off.svg';
import search from 'lucide-static/icons/search.svg';
import pin from 'lucide-static/icons/pin.svg';
import home from 'lucide-static/icons/locate-fixed.svg';
import rotl from 'lucide-static/icons/rotate-ccw.svg';
import zoomIn from 'lucide-static/icons/zoom-in.svg';
import zoomOut from 'lucide-static/icons/zoom-out.svg';
import up from 'lucide-static/icons/arrow-up-from-line.svg';
import down from 'lucide-static/icons/arrow-down-to-line.svg';
import palette from 'lucide-static/icons/palette.svg';
import copy from 'lucide-static/icons/copy.svg';
import grow from 'lucide-static/icons/maximize.svg';
import shrink from 'lucide-static/icons/minimize.svg';
import gauge from 'lucide-static/icons/gauge.svg';
import eraser from 'lucide-static/icons/eraser.svg';
import redo from 'lucide-static/icons/redo-2.svg';
import chevD from 'lucide-static/icons/chevron-down.svg';
import chevU from 'lucide-static/icons/chevron-up.svg';
import disk from 'lucide-static/icons/save.svg';
import chart from 'lucide-static/icons/chart-column.svg';
import back from 'lucide-static/icons/arrow-left.svg';
import screen from 'lucide-static/icons/monitor.svg';
import db from 'lucide-static/icons/database.svg';
import power from 'lucide-static/icons/power.svg';
import map from 'lucide-static/icons/map.svg';
import shovel from 'lucide-static/icons/shovel.svg';
import tree from 'lucide-static/icons/tree-pine.svg';
import garden from 'lucide-static/icons/flower-2.svg';
import house from 'lucide-static/icons/house.svg';
import city from 'lucide-static/icons/building-2.svg';
import road from 'lucide-static/icons/fence.svg';
import deco from 'lucide-static/icons/lamp.svg';
import fun from 'lucide-static/icons/ferris-wheel.svg';
import fest from 'lucide-static/icons/party-popper.svg';
import nature from 'lucide-static/icons/mountain.svg';
import animal from 'lucide-static/icons/paw-print.svg';
import folk from 'lucide-static/icons/users.svg';
export const I = {
  chart,
  back,
  screen,
  db,
  power,
  map,
  shovel,
  tree,
  garden,
  house,
  city,
  road,
  deco,
  fun,
  fest,
  nature,
  animal,
  folk,
  grow,
  shrink,
  gauge,
  eraser,
  redo,
  chevD,
  chevU,
  disk,
  home,
  rotl,
  zoomIn,
  zoomOut,
  up,
  down,
  palette,
  copy,
  nav,
  gear,
  x,
  minus,
  refresh,
  undo,
  trash,
  rot,
  compass,
  chev,
  eye,
  eyeOff,
  search,
  pin,
};
for (const k in I) I[k] = I[k].slice(I[k].indexOf('<svg')).replace('<svg', '<svg aria-hidden="true"');

const cl = (x, y, s, c = '#fff', d = '#dbe6f7') =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M14 40h34a11 11 0 0 0 2-21.800A16 16 0 0 0 19.500 16 12.200 12.200 0 0 0 14 40Z" fill="${c}"/><path d="M14 40h34a11 11 0 0 0 10.500-14.300C55 33 47 34 38 33.500 26 33 12 35 5 33a12 12 0 0 0 9 7Z" fill="${d}"/></g>`;
const sun = (x, y, r) =>
  `<g stroke="#ffc53a" stroke-width="3" stroke-linecap="round">${[...Array(8)]
    .map((_, i) => {
      const a = (i * Math.PI) / 4,
        c = Math.cos(a),
        s = Math.sin(a);
      return `<path d="M${(x + c * (r + 4)).toFixed(1)} ${(y + s * (r + 4)).toFixed(1)}L${(x + c * (r + 8.5)).toFixed(1)} ${(y + s * (r + 8.5)).toFixed(1)}"/>`;
    })
    .join(
      '',
    )}</g><circle cx="${x}" cy="${y}" r="${r}" fill="#ffc021"/><circle cx="${x - r * 0.25}" cy="${y - r * 0.28}" r="${r * 0.6}" fill="#ffd75e"/>`;
const moon = (x, y, r) =>
  `<path transform="translate(${x} ${y}) scale(${r / 14})" d="M5-13A14 14 0 1 0 13 6 11.500 11.500 0 0 1 5-13Z" fill="#ffe9ad"/>`;
const drops = (n, c = '#5fb8ff') =>
  [...Array(n)]
    .map((_, i) => `<path d="M${22 + i * 10} 48l-3.500 8" stroke="${c}" stroke-width="3.400" stroke-linecap="round"/>`)
    .join('');
export function wicon(kind, night) {
  const b = night ? moon : sun;
  let s;
  if (kind === 'clear') s = b(32, 32, night ? 19 : 14);
  else if (kind === 'part') s = b(night ? 40 : 24, 22, night ? 14 : 12) + cl(6, 18, 0.92);
  else if (kind === 'cloud') s = cl(18, 8, 0.7, '#dfe8f5', '#b9c8de') + cl(3, 17, 0.95);
  else if (kind === 'fog')
    s =
      cl(6, 4, 0.92) +
      `<g stroke="#dbe6f7" stroke-width="3.400" stroke-linecap="round"><path d="M12 48h40M18 56h28"/></g>`;
  else if (kind === 'rain') s = cl(5, 4, 0.95, '#e6eefa', '#b9c8de') + drops(4);
  else if (kind === 'snow')
    s =
      cl(5, 4, 0.95) +
      [22, 33, 44].map((x, i) => `<circle cx="${x}" cy="${50 + (i % 2) * 6}" r="2.800" fill="#fff"/>`).join('');
  else
    s =
      cl(5, 3, 0.95, '#cfd9ea', '#94a6c4') + '<path d="M35 40l-9 12h7l-3 10 11-14h-7l4-8z" fill="#ffc93c"/>' + drops(1);
  return `<svg viewBox="0 0 64 64" aria-hidden="true">${s}</svg>`;
}
export const pic = {
  bolt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.500 1.500 4 14h6.500L8.500 22.500 20 9.500h-7z" fill="#ffc93c"/></svg>',
  drop: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.800C16 7 19.500 10.800 19.500 15a7.500 7.500 0 0 1-15 0C4.500 10.800 8 7 12 1.800Z" fill="#53bdff"/><path d="M8 14.500c0 2.500 1.500 4 3.500 4.500" stroke="#d6f0ff" stroke-width="1.800" fill="none" stroke-linecap="round"/></svg>',
  ship: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#fff"/><path d="M12 6v6.300l4 2.300" stroke="#35518e" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  build:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 17.500C5 14.500 19 14.500 22 17.500 20 21 4 21 2 17.500Z" fill="#6fb347"/><path d="M4 19c4 2 12 2 16 0-2 3-14 3-16 0Z" fill="#b98253"/><path d="M8.300 9.500v7h7.400v-7L12 6.300z" fill="#fff0dc"/><path d="M6.500 10.300 12 5l5.500 5.300-1.300 1.300L12 7.600l-4.200 4z" fill="#e2563f"/><path d="M10.900 12.700h2.300v3.800h-2.300z" fill="#a3602f"/><path d="M18.300 13.300h1.200v3h-1.200z" fill="#8a5a34"/><path d="M18.900 7l2.300 6.600h-4.600z" fill="#4f9a3a"/></svg>',
};
// hình minh họa cho cọ địa hình: mặt cắt đất
const land = (d, ar, x = '') =>
  `<svg viewBox="0 0 64 48" aria-hidden="true"><path d="M0 36h64v12H0z" fill="#3f9fd0"/><path d="${d}" fill="#b98a5c"/><path d="${d}" fill="none" stroke="#7dbb45" stroke-width="4.500" stroke-linejoin="round" clip-path="inset(0 0 13px 0)"/>${x}${ar ? `<path d="${ar}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` : ''}</svg>`;
export const brush = {
  up: land('M2 48V34C16 33 20 20 32 20s16 13 30 14v14Z', 'M32 15V4m-5 5 5-5 5 5'),
  down: land('M2 48V24h16c6 0 6 15 14 15s8-15 14-15h16v24Z', 'M32 8v17m-5-5 5 5 5-5'),
  step: land('M2 48V36h16V15h28v21h16v12Z', 'M32 11V3m-4 4 4-4 4 4'),
  flat: land('M2 48V26h60v22Z', 'M14 15h36m-5-5 5 5-5 5M19 10l-5 5 5 5'),
  smooth: land('M2 48V32c10 0 12-12 22-10s14 10 38 4v22Z', 'M8 14c8-8 14 6 24 0s16-6 24 0'),
  lake: land(
    'M2 48V22h12c6 0 6 14 18 14s12-14 18-14h12v26Z',
    '',
    '<path d="M13.500 24h37c-5 2-6 11.500-18.500 11.500S18.500 26 13.500 24Z" fill="#58c4ea"/><path d="M22 28h9M34 30h7" stroke="#e8fbff" stroke-width="2" stroke-linecap="round"/>',
  ),
  river: land(
    'M2 48V12h24v18h12v8h24v10Z',
    '',
    '<path d="M4 11h24q4 0 4 5v12h8q3 0 3 4v5h19" fill="none" stroke="#58c4ea" stroke-width="6" stroke-linejoin="round"/><path d="M32 17v9M43 33v3" stroke="#fff" stroke-width="2" stroke-linecap="round"/>',
  ),
  mount: land(
    'M6 48V34l8-22h34l8 22v14Z',
    '',
    '<ellipse cx="31" cy="12.500" rx="14" ry="4.500" fill="#58c4ea"/><path d="M27 15h8l2 23H25Z" fill="#8fdcf6"/><path d="M29 18v14M33 20v14" stroke="#fff" stroke-width="1.800" stroke-linecap="round"/><ellipse cx="31" cy="38" rx="9" ry="2.600" fill="#fff"/>',
  ),
  dry: land('M2 48V22h12c6 0 6 14 18 14s12-14 18-14h12v26Z', 'M23 10l18 18M41 10 23 28'),
  orig: land('M2 48V30c14-2 18-6 30-6s18 4 30 6v18Z', 'M24 14a8.500 8.500 0 1 1 3 5M24 7v7h7'),
};
