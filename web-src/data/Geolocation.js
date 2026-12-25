// Vị trí hiện tại: định vị của Windows trước, không được thì ước lượng theo mạng (IP).
// - Địa chỉ chi tiết: Nominatim/OpenStreetMap, chỉ hỏi khi đã dời hơn 80 m so với lần trước (theo chính sách sử dụng của họ).
// - Thời tiết chỉ nhận tọa độ làm tròn khoảng 1 km (xem Weather.js).
const OSM = 'https://nominatim.openstreetmap.org/',
  BDC = 'https://api.bigdatacloud.net/data/reverse-geocode-client?';
const ask = () =>
  new Promise(res => {
    if (!navigator.geolocation) return res(null);
    const t = setTimeout(() => res(null), 21000),
      end = v => {
        clearTimeout(t);
        res(v);
      };
    navigator.geolocation.getCurrentPosition(
      p => end(p.coords),
      () => end(null),
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 12e4 },
    );
  });
async function json(u) {
  const c = new AbortController(),
    t = setTimeout(() => c.abort(), 12000);
  try {
    const r = await fetch(u, { signal: c.signal });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return await r.json();
  } finally {
    clearTimeout(t);
  }
}
const uniq = l => l.filter((x, i) => x && l.findIndex(y => y && y.toLowerCase() === x.toLowerCase()) === i);
// địa chỉ OSM -> {name: tên ngắn cho ô thời tiết, addr: đầy đủ}. Sai số lớn thì bớt chi tiết để không bịa ra số nhà
export function address(a, acc = 0) {
  const street = acc < 400 && a.road ? (acc < 45 && a.house_number ? a.house_number + ' ' : '') + a.road : null,
    spot = acc < 1500 ? a.neighbourhood || a.hamlet || null : null,
    ward = a.quarter || a.suburb || a.village || a.town || a.city_district || a.municipality || null,
    dist = a.city_district || a.district || a.county || null,
    city = a.city || a.state || a.province || a.region || null;
  const all = uniq([street, spot, ward, dist, a.town, city]);
  return {
    name: uniq([street, ward || spot, city]).join(', ') || a.country || 'Vị trí hiện tại',
    addr: all.join(', '),
  };
}
const dist = (a, b) =>
  Math.hypot((a.lat - b.lat) * 111000, (a.lon - b.lon) * 111000 * Math.cos((a.lat * Math.PI) / 180));
export async function locate(prev) {
  const p = await ask();
  if (p) {
    const c = {
      lat: +p.latitude.toFixed(5),
      lon: +p.longitude.toFixed(5),
      acc: Math.round(p.accuracy || 0),
      src: 'gps',
      at: Date.now(),
    };
    if (prev && prev.src === 'gps' && prev.addr && dist(prev, c) < 80)
      return { ...prev, at: c.at, acc: Math.min(prev.acc || 1e9, c.acc) };
    try {
      const j = await json(
        OSM +
          'reverse?' +
          new URLSearchParams({
            format: 'jsonv2',
            lat: c.lat,
            lon: c.lon,
            zoom: 18,
            addressdetails: 1,
            'accept-language': 'vi',
          }),
      );
      if (j && j.address) return { ...c, ...address(j.address, c.acc) };
    } catch {
      /* thử nguồn thứ hai */
    }
    try {
      const j = await json(
          BDC +
            new URLSearchParams({ latitude: c.lat.toFixed(2), longitude: c.lon.toFixed(2), localityLanguage: 'vi' }),
        ),
        n = uniq([j.locality, j.city || j.principalSubdivision]).join(', ');
      return { ...c, name: n || 'Vị trí hiện tại', addr: '' };
    } catch {
      return { ...c, name: 'Vị trí hiện tại', addr: '' };
    }
  }
  const j = await json(BDC + new URLSearchParams({ localityLanguage: 'vi' }));
  if (typeof j.latitude !== 'number') throw new Error('no location');
  return {
    lat: +j.latitude.toFixed(2),
    lon: +j.longitude.toFixed(2),
    src: 'ip',
    at: Date.now(),
    acc: 0,
    addr: '',
    name: j.city || j.principalSubdivision || j.locality || 'Vị trí hiện tại',
  };
}
// tìm địa chỉ khi người dùng bấm tìm (không tự gợi ý theo từng chữ)
export async function searchPlace(q) {
  const l = await json(
    OSM +
      'search?' +
      new URLSearchParams({ format: 'jsonv2', q, limit: 6, addressdetails: 1, 'accept-language': 'vi' }),
  );
  return l.map(x => {
    const a = address(x.address || {}),
      n = x.name && !a.name.includes(x.name) ? x.name + ', ' + a.name : a.name;
    return { name: n, addr: x.display_name, sub: x.display_name, lat: +x.lat, lon: +x.lon };
  });
}
