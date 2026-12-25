import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { U, clamp, mix, smooth } from './util.js';
import { LAKE, Land } from './world/terrain.js';
import {
  E,
  makeClouds,
  makeFalls,
  makeMountains,
  makePuffs,
  makeRain,
  makeSea,
  makeSky,
  makeSnow,
  makeWaters,
  palette,
} from './world/env.js';
import { makeLandmarks } from './world/props.js';
import { makeRobot, makeShip } from './world/actors.js';
import { Editor, Thumbs, cleanItems, readItems } from './editor/editor.js';
import { read, validMap } from './data/metrics.js';
import { TEMPLATES, build as buildTpl } from './editor/templates.js';
import { ITEMS } from './items/index.js';
import { CITIES, fetchWeather, fx, sample } from './data/weather.js';
import { locate } from './data/locate.js';
import { boot, hosted, on, save, send } from './host.js';
import { Hud } from './ui/hud.js';

const DEF = { saver: true, city: null, auto: true, quality: 'vua', autohide: false, clock24: true, demoWx: '' };
const start = async () => {
  const b0 = await boot();
  const old = b0.state || {},
    st = {
      v: 2,
      items: [],
      land: null,
      set: { ...DEF, ...(old.set || {}) },
      saves: (Array.isArray(old.saves) ? old.saves : []).filter(s => s && s.id && Array.isArray(s.items)).slice(0, 12),
    };
  st.set.mt = validMap(st.set.mt);
  st.set.demoWx = ''; // thời tiết xem thử chỉ có tác dụng tới khi ẩn đảo
  const theme =
    window.__manual === 'plain' ? '' : b0.theme ? (b0.theme === 'none' ? '' : b0.theme) : autoTheme(new Date());

  // ---------------------------------------------------------------- khung hình
  const canvas = document.getElementById('c');
  const R = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  R.toneMapping = T.NeutralToneMapping;
  R.toneMappingExposure = 1.02;
  R.shadowMap.enabled = true;
  R.shadowMap.type = T.PCFShadowMap;
  R.shadowMap.autoUpdate = false;
  const S = new T.Scene(),
    cam = new T.PerspectiveCamera(37, 16 / 9, 0.5, 900);
  const HOME = [
    [5.2, 11.4, 33],
    [3.4, 5.5, 0],
  ];
  cam.position.set(...HOME[0]);
  const ctl = new OrbitControls(cam, canvas);
  ctl.target.set(...HOME[1]);
  ctl.enableDamping = true;
  ctl.dampingFactor = 0.06;
  ctl.enablePan = true;
  ctl.screenSpacePanning = false;
  ctl.minDistance = 5;
  ctl.maxDistance = 62;
  ctl.minPolarAngle = 0.12;
  ctl.maxPolarAngle = 1.5;
  ctl.rotateSpeed = 0.6;
  ctl.update();

  const sky = makeSky(),
    mts = makeMountains(),
    clouds = makeClouds();
  S.add(sky, mts, clouds);
  const land = new Land(old.land);
  S.add(land.group);
  let P = makeLandmarks(theme);
  S.add(P.mesh);
  const falls = makeFalls(LAKE),
    waters = makeWaters(land, falls.userData.lu.uAmb);
  S.add(falls, waters.G);
  const robot = makeRobot(theme);
  robot.position.set(4.25, 0.86, 9.0);
  robot.rotation.y = 0.12;
  robot.scale.setScalar(1.12);
  S.add(robot);
  const ship = makeShip();
  S.add(ship);

  // ánh sáng
  const key = new T.DirectionalLight('#fff', 3);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -22, right: 22, top: 17, bottom: -14, near: 1, far: 90 });
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.05;
  key.shadow.radius = 3;
  key.target.position.set(1, 1, 0);
  const hemi = new T.HemisphereLight('#fff', '#888', 1.2);
  const fill = new T.DirectionalLight('#dfe8ff', 0);
  S.add(key, key.target, hemi, fill);
  const LT = P.light.clone().add(new T.Vector3(0, 5.72, 0));
  const pts = [];
  const pt = (p, c, i, d) => {
    const l = new T.PointLight(c, 0, d, 1.7);
    l.position.copy(p);
    l.userData.i = i;
    S.add(l);
    pts.push(l);
    return l;
  };
  const lh = pt(LT.clone().add(new T.Vector3(0, 0.1, 0)), '#ffc873', 38, 20);
  const pool = [...Array(6)].map(() => pt(new T.Vector3(0, -9, 0), '#ffb95e', 0, 8)),
    dockLamp = pt(new T.Vector3(6.7, 2.6, 7.4), '#ffb95e', 9, 9);
  const shipL = pt(new T.Vector3(), '#ffc06a', 9, 9);
  const WARM = new T.Color('#ff9a3c');
  const lamps = [
    { p: LT, c: WARM.clone().multiplyScalar(1.5) },
    { p: new T.Vector3(-5.6, 2.6, 1.4), c: WARM.clone().multiplyScalar(0.8) },
    { p: new T.Vector3(6.75, 2.2, 7.45), c: WARM.clone().multiplyScalar(0.9) },
    { p: new T.Vector3(13.7, 2.1, 7.2), c: WARM.clone().multiplyScalar(0.8) },
    { p: new T.Vector3(), c: WARM.clone().multiplyScalar(1.1) },
  ];
  const sea = makeSea(lamps, land);
  S.add(sea);

  // đèn hải đăng + hai chùm sáng quay
  const core = new T.Mesh(new T.CylinderGeometry(0.46, 0.46, 0.8, 20), new T.MeshBasicMaterial({ color: '#ffd27a' }));
  core.position.copy(LT);
  S.add(core);
  const beam = new T.Group();
  beam.position.copy(LT);
  const bu = { uA: { value: 0 } };
  for (const s of [1, -1]) {
    const g = new T.CylinderGeometry(2.7, 0.3, 19, 28, 12, true);
    g.translate(0, 9.5, 0);
    g.rotateZ((-s * Math.PI) / 2);
    beam.add(
      new T.Mesh(
        g,
        new T.ShaderMaterial({
          uniforms: bu,
          transparent: true,
          depthWrite: false,
          side: T.DoubleSide,
          blending: T.AdditiveBlending,
          vertexShader:
            'varying float vT; varying vec3 vN,vV; void main(){vT=clamp(abs(position.x)/19.,0.,1.);vec4 v=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-v.xyz);gl_Position=projectionMatrix*v;}',
          fragmentShader:
            'varying float vT; varying vec3 vN,vV; uniform float uA; void main(){float f=pow(abs(dot(normalize(vN),normalize(vV))),1.6);float a=f*pow(max(1.-vT,0.),1.7)*uA;gl_FragColor=vec4(vec3(1.,.80,.46)*a,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
        }),
      ),
    );
  }
  beam.children.forEach(m => {
    m.renderOrder = 6;
    m.frustumCulled = false;
  });
  S.add(beam);

  // cờ trên hải đăng (biểu tượng riêng: mặt trời mọc trên sóng)
  const fc = document.createElement('canvas');
  fc.width = 192;
  fc.height = 128;
  const x = fc.getContext('2d');
  x.fillStyle = '#fff4e4';
  x.fillRect(0, 0, 192, 128);
  x.fillStyle = '#f0653f';
  x.beginPath();
  x.arc(96, 72, 26, Math.PI, 0);
  x.fill();
  x.strokeStyle = '#f0653f';
  x.lineWidth = 7;
  x.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    const a = Math.PI * (1 + (i + 0.5) / 5);
    x.beginPath();
    x.moveTo(96 + Math.cos(a) * 36, 72 + Math.sin(a) * 36);
    x.lineTo(96 + Math.cos(a) * 49, 72 + Math.sin(a) * 49);
    x.stroke();
  }
  x.strokeStyle = '#3a86c0';
  for (const y of [86, 102]) {
    x.beginPath();
    for (let i = 0; i <= 40; i++) x.lineTo(52 + i * 2.2, y + Math.sin(i * 0.47) * 5);
    x.stroke();
  }
  const ft = new T.CanvasTexture(fc);
  ft.colorSpace = T.SRGBColorSpace;
  const fg = new T.PlaneGeometry(1.25, 0.82, 14, 4);
  fg.translate(0.625, 0, 0);
  const flag = new T.Mesh(
    fg,
    new T.MeshStandardMaterial({
      map: ft,
      side: T.DoubleSide,
      roughness: 0.9,
      emissive: '#fff',
      emissiveMap: ft,
      emissiveIntensity: 0.35,
    }),
  );
  flag.position.copy(P.light).add(new T.Vector3(0.03, 7.98, 0));
  flag.castShadow = true;
  S.add(flag);

  const puffs = makePuffs(420),
    rain = makeRain(),
    snow = makeSnow();
  S.add(puffs, rain, snow);
  const rt = new T.WebGLRenderTarget(4, 4, {
      format: T.RGBFormat,
      type: T.UnsignedInt101111Type,
      samples: 4,
      resolveDepthBuffer: false,
    }),
    comp = new EffectComposer(R, rt);
  comp.addPass(new RenderPass(S, cam));
  const bloom = new UnrealBloomPass(new T.Vector2(4, 4), 0.42, 0.55, 0.92);
  comp.addPass(bloom);
  // vẽ thẳng ra màn hình nên không cần đổi bộ đệm; để mặc định thì three.js cấp phát thêm một bộ đệm khử răng cưa y hệt, tốn gấp đôi bộ nhớ
  const out = new OutputPass();
  out.needsSwap = false;
  comp.addPass(out);
  // đảo đang ẩn: trả bộ đệm khung hình lại cho máy, three.js tự cấp phát lại ở khung hình kế tiếp
  const slim = () => {
    for (const t of [
      comp.renderTarget1,
      comp.renderTarget2,
      bloom.renderTargetBright,
      ...bloom.renderTargetsHorizontal,
      ...bloom.renderTargetsVertical,
    ])
      t.dispose();
    if (key.shadow.map) {
      key.shadow.map.dispose();
      key.shadow.map = null;
    }
    R.shadowMap.needsUpdate = true;
    R.setRenderTarget(null);
    R.clear();
    R.getContext().finish();
  };

  // ---------------------------------------------------------------- dữ liệu
  let wx = null,
    wxErr = null,
    usage = hosted ? null : demoUsage(),
    shift = 0,
    vis = true,
    focus = true;
  // chia 6 đèn thật cho các nguồn sáng rải đều trên đảo (nhiều đèn hơn thì phần còn lại chỉ phát sáng, không hắt sáng)
  function spread() {
    const L = isle.lights || [],
      got = [];
    if (L.length) {
      got.push(L.reduce((a, b) => (b.k > a.k ? b : a)));
      while (got.length < Math.min(6, L.length)) {
        let best = null,
          bd = -1;
        for (const l of L) {
          const d = Math.min(...got.map(g => g.p.distanceToSquared(l.p))) * l.k;
          if (d > bd) {
            bd = d;
            best = l;
          }
        }
        got.push(best);
      }
    }
    pool.forEach((l, i) => {
      const g = got[i];
      l.userData.i = g ? 6 * g.k : 0;
      if (g) l.position.copy(g.p);
    });
    if (got[0]) lamps[1].p.copy(got[0].p);
  }
  let hud = null,
    saveT = 0;
  const flush = () => {
      if (!saveT) return;
      clearTimeout(saveT);
      saveT = 0;
      st.items = isle.items.map(({ pop, ...i }) => i);
      st.land = land.save();
      save(st);
    },
    keep = () => {
      clearTimeout(saveT);
      saveT = setTimeout(flush, 500);
    };
  addEventListener('pagehide', flush);
  // ảnh nhỏ của đảo nhìn từ góc ban đầu, cho các bản đã lưu
  function shot(w = 264, h = 165, q = 0.72) {
    const p = cam.position.clone(),
      g = ctl.target.clone(),
      v = [isle.mark.visible, isle.ring.visible, isle.ghost && isle.ghost.visible],
      a = cam.aspect,
      f = cam.fov,
      c = document.createElement('canvas');
    isle.mark.visible = isle.ring.visible = false;
    if (isle.ghost) isle.ghost.visible = false;
    cam.clearViewOffset();
    cam.position.set(-1.5, 20, 32.5);
    cam.lookAt(-3, 1, 3);
    cam.fov = 40;
    cam.zoom = 1;
    cam.updateProjectionMatrix();
    R.shadowMap.needsUpdate = true;
    if (Q() === 'nhe') R.render(S, cam);
    else comp.render(0);
    c.width = w;
    c.height = h;
    const k = Math.max(w / canvas.width, h / canvas.height),
      W = canvas.width * k,
      Hh = canvas.height * k;
    c.getContext('2d').drawImage(canvas, (w - W) / 2, (h - Hh) / 2, W, Hh);
    isle.mark.visible = v[0];
    isle.ring.visible = v[1];
    if (isle.ghost) isle.ghost.visible = v[2];
    cam.fov = f;
    cam.aspect = a;
    cam.position.copy(p);
    ctl.target.copy(g);
    cam.lookAt(g);
    lens();
    return c.toDataURL('image/jpeg', q);
  }
  // "Đảo của tôi": tối đa 8 bản tự lưu bằng tay và 3 bản máy giữ hộ trước khi thay đảo
  const sig = () => JSON.stringify([isle.items.map(({ pop, ...i }) => i), land.save()]);
  let clean = '';
  function stash(auto) {
    const me = sig();
    if (
      auto &&
      ((!isle.items.length && !land.edited) ||
        me === clean ||
        st.saves.some(s => JSON.stringify([s.items, s.land]) === me))
    )
      return true;
    if (!auto && st.saves.filter(s => !s.auto).length >= 8) return false;
    const d = {
      id: Date.now().toString(36) + ((Math.random() * 1296) | 0).toString(36),
      n: auto
        ? 'Tự lưu trước khi đổi'
        : 'Đảo ' + (1 + Math.max(0, ...st.saves.map(s => +(/^Đảo (\d+)$/.exec(s.n) || [])[1] || 0))),
      at: Date.now(),
      items: isle.items.map(({ pop, ...i }) => i),
      land: land.save(),
      img: shot(),
    };
    if (auto) d.auto = 1;
    else clean = sig();
    st.saves.unshift(d);
    const A = st.saves.filter(s => s.auto);
    for (const s of A.slice(3)) st.saves.splice(st.saves.indexOf(s), 1);
    while (JSON.stringify(st.saves).length > 4.5e6) {
      const s = [...st.saves].reverse().find(s => s.auto && s !== d);
      if (!s) {
        if (!auto) {
          st.saves.shift();
          return false;
        }
        break;
      }
      st.saves.splice(st.saves.indexOf(s), 1);
    }
    keep();
    return true;
  }
  let ready = false;
  const isle = new Editor(S, land, readItems(old), {
    save: keep,
    tool: () => hud && hud.tool(),
    hist: () => hud && hud.hist(),
    level: m => read(usage, m),
    say: m => hud && hud.toast(m),
    selected: i => hud && hud.selected(i),
    lights: () => ready && spread(),
    water() {
      if (land.watery || waters.G.children.some(m => m.visible)) waters.refresh();
    },
    ground() {
      this.water();
      S.remove(P.mesh);
      P.mesh.geometry.dispose();
      P = makeLandmarks(theme);
      S.add(P.mesh);
    },
  });
  ready = true;
  st.items = isle.items;
  spread();
  isle.dress();
  const thumbs = new Thumbs(R);
  const now = () => Date.now() + shift * 36e5;
  const wxAt = () => {
    if (!wx) return null;
    if (shift < 0.25) return wx.cur;
    const t = now();
    return wx.hours.reduce((a, h) => (Math.abs(h.t - t) < Math.abs(a.t - t) ? h : a));
  };
  let wxBusy = 0;
  async function loadWx() {
    const id = ++wxBusy,
      c = st.set.city;
    if (!c) return;
    try {
      const w = await fetchWeather(c);
      if (id === wxBusy) {
        wx = w;
        wxErr = null;
      }
    } catch (e) {
      if (id !== wxBusy) return;
      wxErr = String(e.message || e);
      if (!wx && !hosted) wx = sample();
    }
    hud.update();
  }
  // vị trí tự động: lúc mở, khi đảo hiện lại sau hơn 10 phút, và mỗi 30 phút
  let locAt = 0,
    locBusy = false,
    locErr = false;
  async function autoLoc() {
    if (!st.set.auto || locBusy) return;
    locBusy = true;
    locAt = Date.now();
    hud.update();
    try {
      const o = st.set.city,
        c = await locate(o);
      locErr = false;
      if (!st.set.auto) return; // vừa chọn tay trong lúc chờ
      if (c.src === 'ip' && o && o.src === 'gps' && Date.now() - o.at < 432e5) return; // số ước lượng không đè vị trí chính xác còn mới
      const far = !o || Math.hypot(o.lat - c.lat, o.lon - c.lon) > 0.03;
      st.set.city = c;
      keep();
      if (far || !wx || wx.sample) {
        if (!o || Math.hypot(o.lat - c.lat, o.lon - c.lon) > 0.5) wx = null;
        loadWx();
      }
    } catch {
      locErr = true;
      if (!st.set.city) {
        if (hosted) hud.openCity(true);
        else {
          st.set.city = { ...CITIES[0] };
          loadWx();
        }
      }
    } finally {
      locBusy = false;
      hud.update();
    }
  }
  // đang chạy pin thì dùng mức nhẹ, cắm sạc là về mức đã chọn
  const low = () => !!(api.host && api.host.battery && st.set.saver),
    Q = () => (low() ? 'nhe' : st.set.quality);
  // đảo trong file là dữ liệu lạ: chỉ nhận đúng những gì cần, đúng kiểu
  const okLand = l =>
      l && typeof l === 'object'
        ? {
            ...l,
            s: (Array.isArray(l.s) ? l.s : []).filter(
              q =>
                q &&
                Number.isFinite(q.w) &&
                Array.isArray(q.p) &&
                q.p.every(p => Array.isArray(p) && p.length > 1 && p.every(Number.isFinite)),
            ),
          }
        : null,
    mine = () => st.saves.filter(s => !s.auto);
  function bring(txt) {
    let d = null;
    try {
      d = JSON.parse(txt);
    } catch {
      /* không phải JSON */
    }
    if (!d || d.app !== 'claude-island' || !Array.isArray(d.items)) {
      hud.toast('File này không phải đảo của Claude Island');
      return;
    }
    stash(true);
    isle.replace(l => {
      l.open(okLand(d.land));
      return d.items;
    });
    if (d.mt) api.setMap(d.mt);
    clean = sig();
    const has = new Set(st.saves.map(s => JSON.stringify([s.items, s.land])));
    let miss = 0;
    for (const s of Array.isArray(d.saves) ? d.saves : []) {
      if (!s || !Array.isArray(s.items)) continue;
      const n = {
        id: Date.now().toString(36) + ((Math.random() * 1e6) | 0).toString(36),
        n: String(s.n || 'Đảo').slice(0, 40),
        at: Number(s.at) || Date.now(),
        items: cleanItems(s.items),
        land: okLand(s.land),
        img: /^data:image\/(jpeg|png);base64,[\w+/=]+$/.test(s.img) ? s.img : '',
      };
      if (has.has(JSON.stringify([n.items, n.land]))) continue;
      if (mine().length >= 8 || JSON.stringify(st.saves).length + JSON.stringify(n).length > 4.5e6) {
        miss++;
        continue;
      }
      st.saves.push(n);
    }
    api.home();
    keep();
    flush();
    hud.toast(
      miss
        ? `Đã nhập đảo. ${miss} bản lưu không còn chỗ nên bỏ qua`
        : 'Đã nhập đảo. Đảo cũ nằm trong Xây dựng đảo → Mẫu đảo',
    );
  }
  const api = {
    get low() {
      return low();
    },
    resize: () => resize(),
    exportIsle() {
      flush();
      send('export', {
        data: JSON.stringify({
          app: 'claude-island',
          v: 2,
          at: Date.now(),
          items: isle.items.map(({ pop, ...i }) => i),
          land: land.save(),
          mt: st.set.mt,
          saves: mine(),
        }),
      });
    },
    autoOn() {
      st.set.auto = true;
      keep();
      autoLoc();
    },
    get locBusy() {
      return locBusy;
    },
    get locErr() {
      return locErr;
    },
    st,
    theme,
    hosted,
    send,
    get wx() {
      return wx;
    },
    get wxErr() {
      return wxErr;
    },
    get usage() {
      return usage;
    },
    wxAt,
    now,
    isle,
    topmost: !!b0.topmost,
    autostart: !!b0.autostart,
    setCity(c) {
      st.set.auto = false;
      st.set.city = { name: c.name, lat: c.lat, lon: c.lon, addr: c.addr || '' };
      wx = null;
      keep();
      hud.update();
      loadWx();
    },
    setShift(h) {
      shift = h;
      hud.update();
    },
    get shift() {
      return shift;
    },
    save: () => keep(),
    quality: q => {
      st.set.quality = q;
      keep();
      resize();
    },
    reloadWx() {
      if (st.set.auto) autoLoc();
      loadWx();
    },
    flush,
    stash,
    drop(id) {
      st.saves = st.saves.filter(s => s.id !== id);
      keep();
    },
    setMap(m) {
      st.set.mt = validMap(m);
      keep();
      hud.update();
    },
    template(id) {
      stash(true);
      isle.replace(l => buildTpl(l, id));
      clean = sig();
      api.home();
    },
    load(id) {
      const s = st.saves.find(s => s.id === id);
      if (!s) return;
      stash(true);
      isle.replace(l => {
        l.open(s.land);
        return cleanItems(s.items);
      });
      clean = sig();
    },
    full() {
      if (hosted) send('full');
      else if (document.fullscreenElement) document.exitFullscreen();
      else
        document.documentElement.requestFullscreen().catch(() => hud.toast('Trình duyệt không cho mở toàn màn hình'));
    },
    get isFull() {
      return hosted ? full : !!document.fullscreenElement;
    },
    home() {
      zLeft = 0;
      ctl.target.set(...HOME[1]);
      cam.position.set(...HOME[0]);
      ctl.update();
    },
    thumbs,
    buildView() {
      api.view();
      mouse();
    },
    // dời khung nhìn để đảo nằm giữa phần không bị bảng che: bảng xây dựng ở bên trái, bảng cài đặt ở bên phải
    view() {
      const d = document.getElementById('dockp'),
        s = document.getElementById('side'),
        x = d.hidden ? 0 : d.offsetLeft + d.offsetWidth,
        r = s.hidden ? 0 : (innerWidth - s.offsetLeft) / innerWidth;
      document.documentElement.style.setProperty('--dl', x + 'px');
      bv = x ? Math.min(0.3, (x / innerWidth) * 0.5) : r < 0.7 ? -Math.min(0.16, r * 0.5) : 0;
    },
  };
  let full = false,
    bv = 0,
    bvT = 0,
    zLeft = 0;
  // bvT: phần bề ngang đang dời; khi bảng xây dựng chiếm chỗ thì lùi ra một chút để vẫn thấy trọn đảo
  const lens = () => {
    cam.zoom = bvT > 0 ? 1 - bvT * 1.15 : 1;
    if (bvT) cam.setViewOffset(innerWidth, innerHeight, -innerWidth * bvT, 0, innerWidth, innerHeight);
    else cam.clearViewOffset();
    cam.updateProjectionMatrix();
  };
  hud = new Hud(api);
  on('full', m => {
    full = !!m.value;
    hud.fullState(full);
  });
  document.addEventListener('fullscreenchange', () => hud.fullState(!!document.fullscreenElement));
  on('usage', m => {
    const was = usage;
    usage = m;
    if (was && was.five && m.five && m.five.left > was.five.left + 15) party();
    hud.update();
  });
  on('history', m => {
    api.hist = m.rows || [];
    hud.histChanged();
  });
  on('import', m => bring(m.data));
  on('toast', m => hud.toast(m.text));
  on('host', m => {
    const was = low();
    api.host = m;
    if (low() !== was) resize();
    api.topmost = !!m.topmost;
    api.autostart = !!m.autostart;
    hud.hostChanged();
  });
  on('open', m => {
    if (m.what === 'set') hud.openSet();
  });
  on('visible', m => {
    vis = m.value;
    if (!vis) {
      if (st.set.demoWx) {
        st.set.demoWx = '';
        keep();
        hud.update();
        hud.hostChanged();
      }
      flush();
      slim();
    }
    if (vis && Date.now() - locAt > 6e5) autoLoc();
  });
  on('focus', m => {
    focus = m.value;
  });
  function party() {
    for (let k = 0; k < 6; k++) setTimeout(() => boom(-6 + Math.random() * 18, 12 + Math.random() * 5, -8), k * 450);
  }
  function boom(X, Y, Z) {
    const c = [
      [2.2, 0.7, 0.5],
      [2, 1.6, 0.5],
      [0.6, 1.8, 2.2],
      [2, 0.8, 1.8],
      [0.8, 2.1, 0.9],
    ][(Math.random() * 5) | 0];
    for (let i = 0; i < 46; i++) {
      const a = i * 2.4,
        e = Math.acos(1 - (2 * (i + 0.5)) / 46),
        v = 4 + Math.random();
      puffs.userData.spawn({
        x: X,
        y: Y,
        z: Z,
        vx: Math.sin(e) * Math.cos(a) * v,
        vy: Math.cos(e) * v,
        vz: Math.sin(e) * Math.sin(a) * v,
        g: 1.8,
        life: 1.5 + Math.random() * 0.5,
        s0: 0.16,
        s1: 0.05,
        a: 1,
        c,
      });
    }
  }
  if (st.set.city) loadWx();
  if (st.set.auto) autoLoc();
  else if (!st.set.city) hud.openCity(true);
  if (!st.set.mt) hud.openData();
  setInterval(() => vis && loadWx(), 15 * 6e4);
  setInterval(() => vis && autoLoc(), 30 * 6e4);
  setInterval(() => hud.update(), 1000);

  // ---------------------------------------------------------------- bầu trời, ánh sáng theo giờ và thời tiết
  const env = { cloud: 0.4, rain: 0, snow: 0, fog: 0, wind: 0.25, night: 0, el: 30, first: true };
  let flash = 0,
    nextBolt = 4;
  const G1 = new T.Color(),
    day = t => {
      const d = wx && wx.days.find(d => t >= d.t && t < d.t + 864e5);
      if (d) return d;
      const off = wx ? wx.off * 1000 : -new Date().getTimezoneOffset() * 6e4,
        z = Math.floor((t + off) / 864e5) * 864e5 - off;
      return { t: z, sr: z + 6 * 36e5, ss: z + 18 * 36e5 };
    };
  const grey = (c, k, m = 1) => {
    const l = c.r * 0.3 + c.g * 0.55 + c.b * 0.15;
    return c.lerp(G1.setRGB(l * 0.86 * m, l * 0.95 * m, l * 1.08 * m), k);
  };
  function applyEnv(dt) {
    const t = now(),
      d = day(t),
      w = wxAt(),
      f = st.set.demoWx
        ? fx(
            ...{
              rain: [65, 95, 26],
              storm: [97, 100, 40],
              snow: [75, 90, 12],
              fog: [45, 70, 4],
              clear: [0, 0, 8],
              cloud: [3, 95, 14],
            }[st.set.demoWx],
          )
        : w
          ? fx(w.code, w.cloud, w.wind)
          : fx(1, 25, 8);
    const k = env.first ? 1 : 1 - Math.exp(-dt * 1.2);
    env.first = false;
    for (const n of ['cloud', 'rain', 'snow', 'fog', 'wind']) env[n] = mix(env[n], f[n], k);
    const q = (t - d.sr) / (d.ss - d.sr);
    let el, az;
    if (q >= 0 && q <= 1) {
      el = Math.sin(q * Math.PI) * 58;
      az = mix(0.44, -0.44, q);
    } else {
      const h = q < 0 ? (d.sr - t) / 36e5 : (t - d.ss) / 36e5;
      el = -Math.min(35, h * 13);
      az = q < 0 ? 0.44 : -0.44;
    }
    env.el = el;
    const p = palette(el),
      c = env.cloud,
      ov = smooth(0.55, 1, c) * (1 - env.snow * 0.3),
      dark = 1 - 0.38 * env.rain - (f.thunder ? 0.16 : 0);
    const e = (el * Math.PI) / 180;
    E.uSun.value.set(Math.sin(az) * Math.cos(e), Math.sin(e), -Math.cos(az) * Math.cos(e)).normalize();
    const nt = (q < 0 ? (t - d.sr) / 36e5 + 11 : (t - d.ss) / 36e5) / 12.5;
    E.uMoon.value
      .set(Math.sin(mix(0.2, 0.35, clamp(nt))), 0.105 + Math.sin(clamp(nt) * Math.PI) * 0.035, -0.92)
      .normalize();
    env.night = smooth(5, -4, el);
    const lit = Math.max(env.night, ov * env.rain * 0.55, env.fog * 0.3);
    U.uNight.value = lit;
    bloom.threshold = mix(1.5, 0.92, smooth(0, 0.5, lit));
    U.uWind.value = 0.15 + env.wind * 2.2;
    U.uSnow.value = mix(U.uSnow.value, f.snow ? 1 : 0, k * 0.3 + (k === 1 ? 0.7 : 0));
    const zen = grey(p[1].clone(), ov * 0.82, dark),
      hor = grey(p[2].clone(), ov * 0.74, dark);
    if (env.fog > 0.02) {
      zen.lerp(hor, env.fog * 0.7);
    }
    E.uZen.value.copy(zen);
    E.uHor.value.copy(hor);
    E.uGlow.value.copy(p[3]);
    E.uGlowK.value = p[4] * (1 - ov * 0.85) * (1 - env.fog * 0.6);
    E.uSunC.value.copy(p[5]).multiplyScalar((1 - ov * 0.96) * smooth(-7, -1, el));
    E.uMoonC.value.set('#e6ecff').multiplyScalar((1 - ov * 0.8) * Math.max(0.001, smooth(1, -7, el)));
    E.uLit.value.copy(grey(p[10].clone(), ov * 0.7, dark * mix(1, 0.84, ov)));
    E.uShade.value.copy(grey(p[11].clone(), ov * 0.6, dark));
    E.uFog.value = env.fog * 0.85;
    E.uFlash.value = flash;
    const kx = el > -4 ? mix(-0.95, 0.95, clamp((az + 0.44) / 0.88)) : 0.8,
      ky = mix(0.62, 1.5, smooth(0, 45, el));
    E.uKey.value.set(kx, ky, 0.8).normalize();
    key.position.copy(key.target.position).addScaledVector(E.uKey.value, 42);
    key.color.copy(p[5]);
    key.intensity = p[6] * (1 - ov * 0.72) * (1 - env.fog * 0.5) + flash * 5;
    hemi.color.copy(grey(p[7].clone(), ov * 0.5));
    hemi.groundColor.copy(p[8]);
    {
      const c0 = cam.position,
        back = smooth(0.35, -0.6, Math.cos(Math.atan2(c0.x - ctl.target.x, c0.z - ctl.target.z)));
      fill.position.set(c0.x, 26, c0.z);
      fill.color.copy(p[5]);
      fill.intensity = key.intensity * 0.5 * back;
    }
    hemi.intensity = p[9] * (1.05 + ov * 0.28) * dark * (isle.on ? 1 + 0.7 * env.night : 1); // đang xây ban đêm thì sáng hơn cho dễ nhìn
    const amb = p[12].clone().multiplyScalar(mix(1, 0.8, env.night) * mix(1, 0.8, ov) * dark);
    grey(amb, ov * 0.4);
    amb.addScalar(flash * 0.4);
    sea.userData.u.uAmb.value.copy(amb);
    falls.userData.lu.uAmb.value.copy(amb).multiplyScalar(1.05);
    puffs.userData.u.uAmb.value.copy(amb).lerp(G1.set('#fff'), 0.25);
    rain.userData.u.uAmb.value.copy(amb);
    sky.userData.u.uStar.value = smooth(-2, -9, el) * (1 - smooth(0.35, 0.9, c)) * (1 - env.fog);
    sky.userData.u.uPhase.value = ((t / 864e5 - 10962.76) / 29.530588) % 1;
    clouds.userData.u.uCover.value = 0.06 + c * 0.98;
    sea.userData.u.uWave.value = env.wind;
    rain.userData.u.uAmt.value = env.rain;
    rain.visible = env.rain > 0.02;
    snow.userData.u.uAmt.value = env.snow;
    snow.visible = env.snow > 0.02;
    // mức dùng Claude: chỉ chỗ nào được gắn số liệu mới đổi theo, còn lại giữ dáng đẹp nhất
    const F = usage && usage.five,
      mt = st.set.mt || {},
      lv0 = (k, d) => {
        const r = mt[k] ? read(usage, mt[k]) : null;
        return r && r.ok ? r : { left: d, lv: '' };
      },
      dL = lv0('light', 1),
      dW = lv0('lake', 1),
      a5 = dL.left,
      aw = dW.left;
    env.a5 = mix(env.a5 ?? a5, a5, k);
    env.aw = mix(env.aw ?? aw, aw, k);
    const blink = dL.lv === 'r' ? (Math.sin(U.uTime.value * 7) > -0.2 ? 1 : 0.15) : 1,
      pow = (0.2 + 0.8 * env.a5) * blink;
    core.material.color.set('#ffc561').multiplyScalar(mix(0.9, 1.0 + 3.2 * pow, Math.max(lit, 0.12)));
    bu.uA.value = pow * mix(0.1, 0.85, lit);
    lh.userData.k = pow;
    lamps[0].c.set('#ff9a3c').multiplyScalar(1.5 * pow);
    pts.forEach(l => {
      l.intensity = l.userData.i * lit * (l.userData.k ?? 1);
    });
    const lv = mix(0.42, 1, Math.sqrt(env.aw)),
      lk = falls.userData.lk;
    lk.position.y = LAKE.y - (1 - env.aw) * 0.5;
    lk.scale.set(LAKE.rx * 0.97 * lv, 1, LAKE.rz * 0.97 * lv);
    falls.userData.wu.uFlow.value = env.aw < 0.04 ? 0 : 0.15 + env.aw * 0.85;
    env.sh = mix(env.sh ?? lv0('ship', 0.16).left, lv0('ship', 0.16).left, k);
    const s = Math.pow(env.sh, 0.9);
    ship.position.set(mix(16.9, 27, s), Math.sin(U.uTime.value * 0.9) * 0.06, mix(4.9, -48, s));
    ship.rotation.set(
      Math.sin(U.uTime.value * 0.8) * 0.018,
      Math.PI + mix(0.32, 0.75, s),
      Math.sin(U.uTime.value * 0.63) * 0.014,
    );
    sea.userData.u.uShip.value.set(ship.position.x, ship.position.z, ship.rotation.y);
    shipL.position.set(ship.position.x - 1, 3.2, ship.position.z + 2.4);
    lamps[4].p.set(ship.position.x, 2.8, ship.position.z + 1);
    robot.userData.set(F && F.left <= 2 ? 'sleep' : usage && usage.running ? 'work' : 'fish');
  }

  // ---------------------------------------------------------------- tương tác
  const tv = new T.Vector3(),
    scr = v => {
      tv.copy(v).project(cam);
      return [((tv.x + 1) / 2) * innerWidth, ((1 - tv.y) / 2) * innerHeight, tv.z < 1];
    };
  const mouse = () => {
    const paint = isle.on && isle.terrain;
    ctl.mouseButtons.LEFT = paint ? null : T.MOUSE.ROTATE;
    ctl.mouseButtons.RIGHT = isle.on ? null : T.MOUSE.PAN;
    ctl.mouseButtons.MIDDLE = isle.on ? T.MOUSE.PAN : T.MOUSE.DOLLY;
  };
  mouse();
  const nd = new T.Vector2(),
    ptr = e => {
      const r = canvas.getBoundingClientRect();
      return nd.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2);
    };
  let dn = null,
    idle = 0;
  const RC = new T.Raycaster(),
    spots = [
      ['robot', robot],
      ['ship', ship],
    ];
  const marks = () =>
      isle.marks().map(({ i, m, p }) => ({ id: 'i' + (ids.get(i) || (ids.set(i, ++idn), idn)), i, m, p })),
    ids = new WeakMap();
  let idn = 0;
  const probe = e => {
    RC.setFromCamera(ptr(e), cam);
    for (const q of marks()) {
      const r = ITEMS[q.i.k].r * (q.i.c || 1);
      for (let y = isle.y(q.i) + r * 0.5; y < q.p.y; y += r * 0.7)
        if (RC.ray.distanceSqToPoint(tv.set(q.i.x, y, q.i.z)) < r * r * 0.5) return q.id;
    }
    for (const [n, o] of spots) if (RC.intersectObject(o, true).length) return n;
    const h = RC.intersectObjects([P.mesh, falls.userData.lk])[0];
    if (!h) return null;
    if (h.object === falls.userData.lk) return 'lake';
    if (Math.hypot(h.point.x - P.light.x, h.point.z - P.light.z) < 1.3 && h.point.y > P.light.y) return 'light';
    return null;
  };
  // chạy trước OrbitControls (capture) để giữ camera đứng yên khi đang vẽ hoặc kéo vật
  // Đang xây: giữ chuột phải để xoay đảo. Kéo 60% bề ngang cửa sổ là đủ một vòng 360°, bám sát tay, dùng được cả khi đang giữ chuột trái để vẽ.
  let spin = null;
  const V0 = new T.Vector3(),
    SP = new T.Spherical();
  const spinBy = (dx, dy) => {
    SP.setFromVector3(V0.copy(cam.position).sub(ctl.target));
    SP.theta -= (dx * Math.PI * 2) / clamp(innerWidth * 0.6, 360, 900);
    SP.phi = clamp(SP.phi - (dy * Math.PI) / Math.max(500, innerHeight), ctl.minPolarAngle, ctl.maxPolarAngle);
    cam.position.copy(ctl.target).add(V0.setFromSpherical(SP));
    cam.lookAt(ctl.target);
  };
  const spinning = e => {
    if (!isle.on || !(e.buttons & 2)) {
      if (spin) {
        spin = null;
        isle.hold = false;
      }
      return false;
    }
    if (!spin) {
      spin = [e.clientX, e.clientY];
      isle.hold = true;
      isle.ring.visible = false;
      if (isle.ghost) isle.ghost.visible = false;
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        /* chuột đã nhả */
      }
    }
    spinBy(e.clientX - spin[0], e.clientY - spin[1]);
    spin = [e.clientX, e.clientY];
    canvas.style.cursor = 'grabbing';
    return true;
  };
  const finish = () => {
    if (busy) {
      busy = false;
      isle.up();
      ctl.enabled = true;
    }
  };
  let busy = false;
  canvas.addEventListener(
    'pointerdown',
    e => {
      isle.force = e.shiftKey;
      if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
      spinning(e);
      dn = [e.clientX, e.clientY];
      if (isle.on && e.button === 0 && isle.down(cam, ptr(e))) {
        busy = true;
        ctl.enabled = false;
        canvas.setPointerCapture(e.pointerId);
      }
    },
    true,
  );
  canvas.addEventListener('pointermove', e => {
    idle = 0;
    if (busy && !(e.buttons & 1)) finish();
    if (spinning(e)) return;
    if (isle.on) {
      isle.force = e.shiftKey;
      isle.move(cam, ptr(e), busy);
      canvas.style.cursor =
        isle.erase || isle.terrain ? 'crosshair' : isle.tool ? 'copy' : busy ? 'grabbing' : 'default';
    } else if (!e.buttons) canvas.style.cursor = probe(e) ? 'pointer' : 'grab';
  });
  const release = e => {
    const was = busy;
    isle.force = e.shiftKey;
    spin = null;
    isle.hold = false;
    finish();
    if (!dn || e.type === 'pointercancel' || Math.hypot(e.clientX - dn[0], e.clientY - dn[1]) > 5) return;
    if (e.button === 2 && isle.on && (isle.tool || isle.erase || isle.sel)) {
      hud.esc();
      return;
    }
    if (e.button) return;
    if (isle.on) {
      if (!was) isle.click(cam, ptr(e));
      return;
    }
    const p = probe(e);
    if (p) hud.focus(p);
  };
  canvas.addEventListener('pointerleave', () => {
    if (!busy) {
      isle.ring.visible = false;
      if (isle.ghost) isle.ghost.visible = false;
    }
  });
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  // Lăn chuột: phóng vào đúng chỗ con trỏ đang chỉ. Thu phóng cả máy quay lẫn tâm xoay quanh điểm đó nên nó đứng yên dưới con trỏ, và xoay sau đó cũng xoay quanh chỗ vừa phóng tới.
  const ZP = new T.Vector3(),
    ZD = new T.Vector3(),
    ZH = new T.Vector3(...HOME[1]);
  let zAt = null;
  const aimAt = e => {
    RC.setFromCamera(ptr(e), cam);
    const o = RC.ray.origin,
      r = cam.position.distanceTo(ctl.target),
      L = [P.mesh, robot, ship];
    for (const G of isle.groups.values()) if (G.list.length) L.push(G.mesh);
    const h = RC.intersectObjects(L, true)[0],
      g = land.hit(RC.ray);
    let d = Math.min(h ? h.distance : 1e9, g ? g.distanceTo(o) : 1e9);
    if (d > 1e8 && RC.ray.direction.y < -0.01) d = -o.y / RC.ray.direction.y; // biển
    RC.ray.at(Math.min(d, r * 1.5), ZP); // trời, núi xa: lấy một điểm vừa tầm trên hướng nhìn
  };
  const zoomBy = f => {
    const r = cam.position.distanceTo(ctl.target),
      n = clamp(r * f, ctl.minDistance, ctl.maxDistance),
      k = n / r;
    if (Math.abs(k - 1) < 1e-5) {
      zLeft = 0;
      return;
    }
    cam.position.sub(ZP).multiplyScalar(k).add(ZP);
    ctl.target.sub(ZP).multiplyScalar(k).add(ZP);
    const t = ctl.target;
    ZD.copy(t);
    if (k > 1) t.lerp(ZH, 1 - Math.pow(1 - clamp((n - r) / (ctl.maxDistance - r)), 2)); // thu nhỏ dần thì đưa đảo về giữa
    t.set(clamp(t.x, -20, 22), clamp(t.y, 1, 9), clamp(t.z, -17, 17));
    cam.position.add(ZD.subVectors(t, ZD));
  };
  const wheel = e => {
    e.preventDefault();
    e.stopImmediatePropagation();
    idle = 0;
    if (!zAt || Math.hypot(e.clientX - zAt[0], e.clientY - zAt[1]) > 3 || !zLeft) {
      aimAt(e);
      zAt = [e.clientX, e.clientY];
    }
    zLeft = clamp(
      zLeft +
        clamp(e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 100 : 1) * (e.ctrlKey ? 10 : 1), -400, 400) *
          0.0008,
      -1.2,
      1.2,
    );
  };
  for (const o of [canvas, document.getElementById('drag')])
    o.addEventListener('wheel', wheel, { capture: true, passive: false }); // cả dải kéo cửa sổ ở mép trên
  // phím mũi tên: dịch món đang chọn, hoặc dời góc nhìn; tính theo hướng đang nhìn
  const arrow = (dx, dz, fast) => {
    const a = Math.atan2(cam.position.x - ctl.target.x, cam.position.z - ctl.target.z),
      k = isle.on && isle.sel ? (fast ? 0.5 : 0.1) : fast ? 2.4 : 0.9,
      x = (dx * Math.cos(a) + dz * Math.sin(a)) * k,
      z = (dz * Math.cos(a) - dx * Math.sin(a)) * k;
    if (isle.on && isle.sel) isle.nudge(x, z);
    else {
      ctl.target.x += x;
      ctl.target.z += z;
      cam.position.x += x;
      cam.position.z += z;
    }
  };
  addEventListener('keydown', e => {
    const k = e.key.toLowerCase(),
      typing =
        e.target.tagName === 'TEXTAREA' ||
        e.target.tagName === 'SELECT' ||
        (e.target.tagName === 'INPUT' && !/checkbox|range|button/.test(e.target.type));
    idle = 0;
    if (k === 'f11') {
      e.preventDefault();
      if (!e.repeat) api.full();
      return;
    }
    if (k === 'escape') {
      if (typing) {
        e.target.blur();
        return;
      }
      if (!hud.esc() && api.isFull && hosted) api.full();
      return;
    }
    if (typing) return;
    const go = { arrowleft: [-1, 0], arrowright: [1, 0], arrowup: [0, -1], arrowdown: [0, 1] }[k];
    if ((e.ctrlKey || e.metaKey) && (k === 'z' || k === 'y')) {
      e.preventDefault();
      if (isle.on) hud.undo(k === 'y' || e.shiftKey ? 'redo' : 'undo');
    } else if (e.ctrlKey || e.metaKey || e.altKey) return;
    else if (go && e.target.type !== 'range') {
      e.preventDefault();
      arrow(...go, e.shiftKey);
    } else if (isle.on && (isle.sel || isle.tool) && KEYS[k]) {
      e.preventDefault();
      if (isle.sel) isle.act(KEYS[k]);
      else isle.tune(KEYS[k]);
    } else if (isle.on && isle.terrain && (k === '[' || k === ']')) hud.size(k === ']' ? 1.2 : 1 / 1.2);
    else if (k === 'home') {
      e.preventDefault();
      api.home();
    } else if (k === 'h') isle.on ? hud.fold() : hud.toggle();
    else if (k === 'b') isle.on ? hud.home() : hud.build();
  });
  const KEYS = {
    r: 'rl',
    q: 'rl',
    e: 'rr',
    delete: 'del',
    backspace: 'del',
    '+': 'big',
    '=': 'big',
    '-': 'small',
    d: 'dup',
    v: 'look',
    pageup: 'up',
    pagedown: 'dn',
  };
  addEventListener('pointermove', () => {
    idle = 0;
    hud.wake();
  });

  // đang dùng app khác và không rê chuột qua đảo thì vẽ thưa lại, đỡ tốn card đồ họa
  const fps = (q, hot) => (!hot ? 12 : q === 'cao' ? 62 : q === 'vua' ? 42 : 25);
  function resize() {
    const w = innerWidth,
      h = innerHeight,
      q = Q(),
      pr = Math.min(devicePixelRatio || 1, q === 'cao' ? 2 : q === 'vua' ? 1.5 : 1);
    if (!w || !h) return;
    R.setPixelRatio(pr);
    R.setSize(w, h, false);
    comp.setPixelRatio(pr);
    comp.setSize(w, h);
    bloom.enabled = q !== 'nhe';
    if (land.grass) land.grass.visible = q !== 'nhe';
    snow.userData.u.uPx.value = (pr * h) / 720;
    api.view();
    cam.aspect = w / h;
    const base = 37;
    cam.fov =
      cam.aspect >= 1.7
        ? base
        : clamp((2 * Math.atan((Math.tan((base * Math.PI) / 360) * 1.7) / cam.aspect) * 180) / Math.PI, base, 62);
    lens();
    R.shadowMap.needsUpdate = true;
  }
  addEventListener('resize', resize);
  resize();

  const anchors = {
    light: LT.clone().add(new T.Vector3(0.7, 1.7, 0)),
    lake: new T.Vector3(LAKE.x, LAKE.y + 1.1, LAKE.z - 1.6),
    robot: new T.Vector3(4.25, 3.35, 9.0),
    ship: new T.Vector3(),
  };
  const UPV = new T.Vector3(0, 1, 0);
  let fr = 0,
    foam = 0,
    foam2 = 0,
    smk = 0,
    fw = 2,
    fw2 = 1;
  function frame(dt) {
    const t = (U.uTime.value += dt);
    fr++;
    idle += dt;
    if ((env.rain > 0.7 && (wxAt() || {}).code >= 95) || st.set.demoWx === 'storm') {
      nextBolt -= dt;
      if (nextBolt < 0) {
        flash = 1;
        nextBolt = 3 + Math.random() * 7;
      }
    }
    flash = flash > 0.02 ? flash * Math.exp(-dt * 7) : 0;
    applyEnv(dt);
    clouds.userData.u.uDrift.value += dt * (0.25 + env.wind * 2.2);
    beam.rotation.y += dt * 0.42;
    const fp = fg.attributes.position;
    for (let i = 0; i < fp.count; i++) {
      const u = fp.getX(i) / 1.25;
      fp.setZ(i, Math.sin(u * 5.5 - t * (3.5 + env.wind * 6)) * 0.13 * u);
    }
    fp.needsUpdate = true;
    fg.computeVertexNormals();
    robot.userData.step(t, U.uWind.value);
    isle.step(dt, env.wind);
    foam -= dt;
    if (foam < 0 && env.aw > 0.04) {
      foam = 0.035;
      const s = (Math.random() - 0.5) * 1.7;
      puffs.userData.spawn({
        x: 8.6 + s,
        y: 0.06,
        z: 1.25 + Math.random() * 0.4,
        vx: s * 0.5,
        vy: 0.5 + Math.random() * 0.6,
        vz: 0.5 + Math.random() * 0.5,
        g: 1.1,
        life: 0.9 + Math.random() * 0.5,
        s0: 0.1,
        s1: 0.36,
        a: 0.5,
        c: [0.95, 1, 1.05],
      });
    }
    // bọt nước ở chân các thác người dùng tạo
    if (waters.foam.length) {
      foam2 += dt * Math.min(70, waters.foam.length * 16);
      while (foam2 > 1) {
        foam2--;
        const f = waters.foam[(Math.random() * waters.foam.length) | 0],
          s = (Math.random() - 0.5) * 2 * f.w,
          k = Math.min(1.3, 0.55 + f.h * 0.18);
        puffs.userData.spawn({
          x: f.x - f.dz * s,
          y: f.y + 0.04,
          z: f.z + f.dx * s,
          vx: f.dx * 0.5 - f.dz * s * 0.4,
          vy: (0.4 + Math.random() * 0.6) * k,
          vz: f.dz * 0.5 + f.dx * s * 0.4,
          g: 1.1,
          life: 0.8 + Math.random() * 0.5,
          s0: 0.09,
          s1: 0.32 * k,
          a: 0.5,
          c: [0.95, 1, 1.05],
        });
      }
    }
    smk -= dt;
    if (smk < 0) {
      smk = 0.3;
      const wx0 = -0.35 - env.wind * 2.4;
      for (const p of isle.smokes.slice(0, 8))
        puffs.userData.spawn({
          x: p.x,
          y: p.y,
          z: p.z,
          vx: wx0,
          vy: 0.75,
          life: 3.4,
          s0: 0.13,
          s1: 0.62,
          a: 0.38,
          c: [0.9, 0.9, 0.95],
        });
      const f = ship.userData.funnel.clone().applyMatrix4(ship.matrixWorld);
      puffs.userData.spawn({
        x: f.x,
        y: f.y,
        z: f.z,
        vx: wx0 * 1.2 + 0.5,
        vy: 0.95,
        life: 3.6,
        s0: 0.2,
        s1: 0.85,
        a: 0.6,
        c: [1, 1, 1],
      });
    }
    for (const p of isle.sprays.slice(0, 4))
      if (Math.random() < dt * 26) {
        const a = Math.random() * 6.28;
        puffs.userData.spawn({
          x: p.x,
          y: p.y,
          z: p.z,
          vx: Math.cos(a) * 0.5,
          vy: 1.1,
          vz: Math.sin(a) * 0.5,
          g: 3,
          life: 0.75,
          s0: 0.05,
          s1: 0.1,
          a: 0.8,
          c: [0.9, 1, 1.1],
        });
      }
    if ((theme === 'tet' || theme === 'newyear') && env.night > 0.8 && env.rain < 0.1) {
      fw -= dt;
      if (fw < 0) {
        fw = 1.2 + Math.random() * 3;
        boom(-12 + Math.random() * 28, 11 + Math.random() * 6, -14);
      }
    }
    if (isle.sparks.length && env.night > 0.5 && env.rain < 0.2 && !isle.on) {
      fw2 -= dt;
      if (fw2 < 0) {
        fw2 = 2.5 + Math.random() * 4;
        const p = isle.sparks[(Math.random() * isle.sparks.length) | 0];
        boom(p.x + Math.random() * 2 - 1, p.y + 7 + Math.random() * 2, p.z);
      }
    }
    puffs.userData.step(dt);
    // để yên thì cảnh đung đưa nhẹ quanh chỗ đang nhìn; phóng gần thì đứng yên để ngắm
    if (idle > 6 && !isle.on) {
      const w = Math.sin(t * 0.11) * 0.0147 * dt * clamp((cam.position.distanceTo(ctl.target) - 10) / 18);
      cam.position.sub(ctl.target).applyAxisAngle(UPV, w).add(ctl.target);
    }
    if (zLeft) {
      const d = Math.abs(zLeft) < 0.002 ? zLeft : zLeft * (1 - Math.exp(-dt * 14));
      zLeft -= d;
      zoomBy(Math.exp(d));
    }
    {
      const t0 = ctl.target;
      t0.x = clamp(t0.x, -20, 22);
      t0.z = clamp(t0.z, -17, 17);
      t0.y = clamp(t0.y, 1, 9);
    }
    if (Math.abs(bv - bvT) > 0.002) {
      bvT += (bv - bvT) * Math.min(1, dt * 6);
      if (Math.abs(bv - bvT) <= 0.002) bvT = bv;
      lens();
    }
    ctl.update();
    if (fr % 4 === 1) R.shadowMap.needsUpdate = true;
    if (Q() === 'nhe') R.render(S, cam);
    else comp.render(dt);
    anchors.ship.copy(ship.position).y += 5.3;
    const mt = st.set.mt || {},
      L = [];
    for (const k in anchors)
      if (mt[k]) {
        const [x, y, ok] = scr(anchors[k]);
        L.push({ id: k, m: mt[k], x, y, ok, side: k === 'light' });
      }
    for (const q of marks()) {
      const [x, y, ok] = scr(q.p);
      L.push({ id: q.id, m: q.m, x, y, ok });
    }
    hud.place(
      L,
      isle.sel ? scr(tv.set(isle.sel.x, isle.y(isle.sel), isle.sel.z).clone()) : null,
      idle,
      innerWidth,
      innerHeight,
    );
  }
  hud.update();
  document.body.classList.add('ready');
  if (window.__manual) {
    window.__isle = {
      bring,
      fps,
      Q,
      api,
      env,
      frame,
      cam,
      ctl,
      st,
      resize,
      isle,
      hud,
      land,
      ITEMS,
      TEMPLATES,
      shot,
      setUsage: u => {
        usage = u;
        hud.update();
      },
      setWx: w => {
        wx = w;
        hud.update();
      },
      R,
    };
    return;
  }
  // ngủ tới sát khung hình kế tiếp rồi mới xin vẽ, thay vì bị đánh thức theo tần số màn hình
  const later = ms => (ms > 3 ? setTimeout(() => requestAnimationFrame(tick), ms) : requestAnimationFrame(tick));
  let last = performance.now();
  const tick = n => {
    const el = (n - last) / 1000,
      q = Q(),
      hot = focus || idle < 4,
      cap = 1 / fps(q, hot);
    if (!vis || document.hidden) {
      last = n;
      later(250);
      return;
    }
    if (el < cap * 0.92) {
      later((cap * 0.92 - el) * 1000 - 5);
      return;
    }
    last = n;
    frame(Math.min(el, 0.1));
    later(cap * 920 - 5 - (performance.now() - n));
  };
  requestAnimationFrame(tick);
};
function demoUsage() {
  const t = Date.now();
  return {
    five: { left: 62, resetAt: t + 157 * 6e4 },
    week: { left: 68, resetAt: t + 51 * 36e5 },
    running: false,
    okAt: t,
    source: 'Số liệu mẫu',
    sample: true,
  };
}
function autoTheme(d) {
  const m = d.getMonth() + 1,
    n = d.getDate();
  if (m === 12 && n >= 20 && n <= 26) return 'noel';
  if ((m === 12 && n === 31) || (m === 1 && n <= 2)) return 'newyear';
  return '';
}
start().catch(e => {
  console.error(e);
  const m = document.getElementById('err');
  m.hidden = false;
  m.textContent =
    'Không dựng được đảo: ' + (e.message || e) + '. Hãy cập nhật driver đồ họa hoặc bật tăng tốc phần cứng.';
});
