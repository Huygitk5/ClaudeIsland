import { clamp } from '../util.js';

export const CITIES = [
  { name: 'Hà Nội', lat: 21.0245, lon: 105.8412 },
  { name: 'Đà Nẵng', lat: 16.0678, lon: 108.2208 },
  { name: 'TP. Hồ Chí Minh', lat: 10.823, lon: 106.6296 },
  { name: 'Hải Phòng', lat: 20.8648, lon: 106.6835 },
  { name: 'Đà Lạt', lat: 11.9465, lon: 108.4419 },
  { name: 'Cần Thơ', lat: 10.0371, lon: 105.7883 },
];
const NAMES = {
  0: 'Trời quang',
  1: 'Ít mây',
  2: 'Có mây',
  3: 'Nhiều mây',
  45: 'Sương mù',
  48: 'Sương mù đóng băng',
  51: 'Mưa phùn nhẹ',
  53: 'Mưa phùn',
  55: 'Mưa phùn dày',
  56: 'Mưa phùn lạnh',
  57: 'Mưa phùn lạnh',
  61: 'Mưa nhẹ',
  63: 'Mưa vừa',
  65: 'Mưa to',
  66: 'Mưa băng',
  67: 'Mưa băng to',
  71: 'Tuyết nhẹ',
  73: 'Tuyết rơi',
  75: 'Tuyết dày',
  77: 'Hạt tuyết',
  80: 'Mưa rào nhẹ',
  81: 'Mưa rào',
  82: 'Mưa rào rất to',
  85: 'Mưa tuyết nhẹ',
  86: 'Mưa tuyết',
  95: 'Dông',
  96: 'Dông kèm mưa đá',
  97: 'Dông mạnh',
  99: 'Dông mạnh, mưa đá',
};
export const wname = c => NAMES[c] || 'Không rõ';
export function fx(code, cloud = 50, wind = 8) {
  const rain =
    {
      51: 0.18,
      53: 0.28,
      55: 0.4,
      56: 0.25,
      57: 0.4,
      61: 0.35,
      63: 0.6,
      65: 1,
      66: 0.4,
      67: 0.8,
      80: 0.45,
      81: 0.7,
      82: 1,
      95: 0.85,
      96: 0.95,
      97: 1,
      99: 1,
    }[code] || 0;
  const snow = { 71: 0.35, 73: 0.65, 75: 1, 77: 0.4, 85: 0.45, 86: 0.9 }[code] || 0;
  const fog = code === 45 || code === 48 ? 1 : rain > 0.5 ? 0.3 : snow ? 0.3 : 0;
  let c = clamp(cloud / 100);
  if (rain || snow) c = Math.max(c, 0.8);
  if (code === 0) c = Math.min(c, 0.15);
  return { cloud: c, rain, snow, fog, thunder: code >= 95, wind: clamp(wind / 45) };
}
export const kind = c =>
  c <= 1
    ? 'clear'
    : c === 2
      ? 'part'
      : c === 3
        ? 'cloud'
        : c <= 48
          ? 'fog'
          : c >= 95
            ? 'storm'
            : (c >= 71 && c <= 77) || c === 85 || c === 86
              ? 'snow'
              : 'rain';

const ts = (iso, off) => Date.parse(iso + (iso.length === 16 ? ':00Z' : 'T00:00:00Z')) - off * 1000;
export function parse(j) {
  const off = j.utc_offset_seconds || 0,
    h = j.hourly,
    d = j.daily,
    c = j.current;
  return {
    off,
    at: Date.now(),
    cur: {
      temp: c.temperature_2m,
      feels: c.apparent_temperature,
      hum: c.relative_humidity_2m,
      code: c.weather_code,
      cloud: c.cloud_cover,
      wind: c.wind_speed_10m,
    },
    hours: h.time.map((t, i) => ({
      t: ts(t, off),
      temp: h.temperature_2m[i],
      code: h.weather_code[i],
      cloud: h.cloud_cover[i],
      wind: h.wind_speed_10m[i],
      pop: h.precipitation_probability ? h.precipitation_probability[i] : null,
    })),
    days: d.time.map((t, i) => ({
      t: ts(t, off),
      code: d.weather_code[i],
      max: d.temperature_2m_max[i],
      min: d.temperature_2m_min[i],
      sr: ts(d.sunrise[i], off),
      ss: ts(d.sunset[i], off),
    })),
  };
}
export async function fetchWeather(c) {
  const q = new URLSearchParams({
    latitude: (+c.lat).toFixed(2),
    longitude: (+c.lon).toFixed(2),
    timezone: 'auto',
    forecast_days: 6,
    wind_speed_unit: 'kmh',
    current: 'temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,cloud_cover,wind_speed_10m',
    hourly: 'temperature_2m,weather_code,cloud_cover,wind_speed_10m,precipitation_probability',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset',
  });
  const r = await fetch('https://api.open-meteo.com/v1/forecast?' + q);
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return parse(await r.json());
}
export async function searchCity(name) {
  const r = await fetch(
    'https://geocoding-api.open-meteo.com/v1/search?' +
      new URLSearchParams({ name, count: 6, language: 'vi', format: 'json' }),
  );
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return ((await r.json()).results || []).map(x => ({
    name: x.name,
    sub: [x.admin1, x.country].filter(Boolean).join(', '),
    lat: x.latitude,
    lon: x.longitude,
  }));
}
// thời tiết mẫu khi không có mạng (chỉ dùng ở bản xem thử)
export function sample() {
  const off = 25200,
    day0 = Math.floor((Date.now() + off * 1000) / 864e5) * 864e5 - off * 1000,
    codes = [2, 3, 61, 1, 80, 2];
  const hours = [...Array(144)].map((_, i) => {
    const h = i % 24,
      k = codes[(i / 24) | 0];
    return {
      t: day0 + i * 36e5,
      temp: 21 + 5 * Math.sin(((h - 9) / 24) * 6.283) + ((i / 24) | 0) * 0.3,
      code: k,
      cloud: { 1: 20, 2: 45, 3: 85, 61: 95, 80: 85 }[k],
      wind: 9 + (h % 6),
      pop: k > 50 ? 70 : 10,
    };
  });
  const n = hours[Math.floor((Date.now() - day0) / 36e5)];
  return {
    off,
    at: Date.now(),
    sample: true,
    cur: { temp: n.temp, feels: n.temp, hum: 74, code: 2, cloud: 45, wind: 11 },
    hours,
    days: codes.map((c, i) => ({
      t: day0 + i * 864e5,
      code: c,
      max: 26,
      min: 18,
      sr: day0 + i * 864e5 + 6.5 * 36e5,
      ss: day0 + i * 864e5 + 17.35 * 36e5,
    })),
  };
}
