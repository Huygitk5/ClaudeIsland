// Bảng dự báo thời tiết và thanh tua thời gian.
import { kind, wname } from '../data/Weather.js';
import { DOW } from '../Util.js';
import { $, esc, two } from './Dom.js';
import { wicon } from './Icons.js';

// các phần của bảng dự báo, dùng chung với bảng tổng kết trên nền desktop
export function forecastParts(wx) {
  const local = t => new Date(t + wx.off * 1000);
  const hour = t => two(local(t).getUTCHours()) + 'h';
  const clock = t => two(local(t).getUTCHours()) + ':' + two(local(t).getUTCMinutes());
  const isNight = t => {
    const d = wx.days.find(x => t >= x.t && t < x.t + 864e5);
    return d ? t < d.sr || t > d.ss : false;
  };
  const { cur } = wx;
  const today = wx.days[0];
  const hours = wx.hours
    .filter(h => h.t > Date.now() - 36e5)
    .filter((_, i) => i % 3 === 0)
    .slice(0, 8)
    .map(
      (h, i) => `
<div>
<span>${i ? hour(h.t) : 'Giờ này'}</span>${wicon(kind(h.code), isNight(h.t))}
<b>${Math.round(h.temp)}°</b><small>${h.pop ? h.pop + '%' : ''}</small>
</div>`,
    );
  const days = wx.days.slice(1, 6).map(
    d => `
<div>
<span>${DOW[local(d.t).getUTCDay()]}</span>${wicon(kind(d.code), false)}
<span class="cn">${wname(d.code)}</span><b>${Math.round(d.min)}° / ${Math.round(d.max)}°</b>
</div>`,
  );
  const now = `Cảm giác ${Math.round(cur.feels)}°C · ẩm ${Math.round(cur.hum)}% · gió ${Math.round(cur.wind)} km/h`;
  return {
    now,
    sun: `Mặt trời mọc ${clock(today.sr)}, lặn ${clock(today.ss)}`,
    hours: hours.join(''),
    days: days.join(''),
  };
}

export class Forecast {
  constructor(api) {
    this.api = api;
  }
  get isOpen() {
    return !$('#fc').hidden;
  }
  toggle() {
    if (this.isOpen) {
      this.close();
      return;
    }
    $('#fc').hidden = false;
    $('#wx').setAttribute('aria-expanded', true);
    this.draw();
  }
  // đóng dự báo thì đồng hồ và trời về lại hiện tại
  close() {
    if (!this.isOpen) return;
    $('#fc').hidden = true;
    $('#wx').setAttribute('aria-expanded', false);
    if (this.api.shift) this.api.setShift(0);
  }

  draw() {
    const { api } = this;
    const { wx } = api;
    const { city } = api.st.set;
    if (!wx) {
      const why = `Không lấy được thời tiết (${esc(api.wxErr)}). App sẽ tự thử lại.`;
      $('#fc').innerHTML = `<p>${api.wxErr ? why : 'Đang tải dự báo'}</p>`;
      return;
    }
    const f = forecastParts(wx);
    $('#fc').innerHTML = `
<h2>${esc(city ? city.name : '')}</h2>
${city && city.addr && city.addr !== city.name ? `<p class="ad">${esc(city.addr)}</p>` : ''}
<p class="sub">${f.now}<br>${f.sun}</p>
<div class="hrs">${f.hours}</div>
<div class="dys">${f.days}</div>
<label for="sh">Tua thời gian trên đảo: <b id="shv"></b></label>
<input id="sh" type="range" min="0" max="24" step="0.25" value="${api.shift}">
<small class="cr">Thời tiết: Open-Meteo.com (CC BY 4.0). Địa chỉ: © OpenStreetMap contributors, BigDataCloud</small>`;

    const slider = $('#sh');
    const show = () => {
      const h = String(Math.round(api.shift * 4) / 4).replace('.', ',');
      $('#shv').textContent = api.shift ? `sau ${h} giờ` : 'hiện tại';
    };
    show();
    slider.oninput = () => {
      api.setShift(+slider.value);
      show();
    };
  }
}
