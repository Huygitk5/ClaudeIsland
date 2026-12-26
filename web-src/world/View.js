// Khung hình: bộ vẽ, máy quay, hiệu ứng sau khi vẽ, và việc dời đảo khỏi chỗ bị bảng che.
import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { clamp } from '../Util.js';
import { desktopRatio, frameIsland } from './DesktopView.js';

const HOME = { eye: [5.2, 11.4, 33], look: [3.4, 5.5, 0] };
const FOV = 37;

function makeControls(cam, canvas) {
  const ctl = new OrbitControls(cam, canvas);
  ctl.target.set(...HOME.look);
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
  return ctl;
}

export function createView(app) {
  const canvas = document.getElementById('c');
  const R = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  R.toneMapping = T.NeutralToneMapping;
  R.toneMappingExposure = 1.02;
  R.shadowMap.enabled = true;
  R.shadowMap.type = T.PCFShadowMap;
  R.shadowMap.autoUpdate = false;

  const scene = new T.Scene();
  const cam = new T.PerspectiveCamera(FOV, 16 / 9, 0.5, 900);
  cam.position.set(...HOME.eye);
  const ctl = makeControls(cam, canvas);

  const buffer = new T.WebGLRenderTarget(4, 4, {
    format: T.RGBFormat,
    type: T.UnsignedInt101111Type,
    samples: 4,
    resolveDepthBuffer: false,
  });
  const comp = new EffectComposer(R, buffer);
  comp.addPass(new RenderPass(scene, cam));
  const bloom = new UnrealBloomPass(new T.Vector2(4, 4), 0.42, 0.55, 0.92);
  comp.addPass(bloom);
  // vẽ thẳng ra màn hình nên không cần đổi bộ đệm; để mặc định thì three.js cấp phát thêm một bộ đệm khử răng cưa y hệt, tốn gấp đôi bộ nhớ
  const out = new OutputPass();
  out.needsSwap = false;
  comp.addPass(out);

  // phần bề ngang khung nhìn đang dời (slide) và cần dời tới (slideTo)
  let slide = 0;
  let slideTo = 0;

  // khi bảng xây dựng chiếm chỗ thì lùi ra một chút để vẫn thấy trọn đảo
  function lens() {
    cam.zoom = slide > 0 ? 1 - slide * 1.15 : 1;
    if (slide) cam.setViewOffset(innerWidth, innerHeight, -innerWidth * slide, 0, innerWidth, innerHeight);
    else cam.clearViewOffset();
    cam.updateProjectionMatrix();
  }

  // dời khung nhìn để đảo nằm giữa phần không bị bảng che: bảng xây dựng ở bên trái, bảng cài đặt ở bên phải
  function fit() {
    const dock = document.getElementById('dockp');
    const side = document.getElementById('side');
    const left = dock.hidden ? 0 : dock.offsetLeft + dock.offsetWidth;
    const right = side.hidden ? 0 : (innerWidth - side.offsetLeft) / innerWidth;
    document.documentElement.style.setProperty('--dl', left + 'px');
    if (left) slideTo = Math.min(0.3, (left / innerWidth) * 0.5);
    else slideTo = right < 0.7 ? -Math.min(0.16, right * 0.5) : 0;
  }

  function resize() {
    const w = innerWidth;
    const h = innerHeight;
    const q = app.quality();
    const cap = q === 'cao' ? 2 : q === 'vua' ? 1.5 : 1;
    const ratio = app.desktop ? desktopRatio(app.st.set.deskSharp) : Math.min(devicePixelRatio || 1, cap);
    if (!w || !h) return;
    R.setPixelRatio(ratio);
    R.setSize(w, h, false);
    comp.setPixelRatio(ratio);
    comp.setSize(w, h);
    bloom.enabled = q !== 'nhe';
    if (app.world.land.grass) app.world.land.grass.visible = q !== 'nhe';
    app.world.snow.userData.u.uPx.value = (ratio * h) / 720;
    fit();
    cam.aspect = w / h;
    // cửa sổ hẹp thì mở rộng góc nhìn để vẫn thấy đủ bề ngang đảo
    const wide = (2 * Math.atan((Math.tan((FOV * Math.PI) / 360) * 1.7) / cam.aspect) * 180) / Math.PI;
    cam.fov = cam.aspect >= 1.7 ? FOV : clamp(wide, FOV, 62);
    lens();
    if (app.desktop) frameIsland(app);
    R.shadowMap.needsUpdate = true;
  }

  function render(dt) {
    if (app.quality() === 'nhe') R.render(scene, cam);
    else comp.render(dt);
  }

  // ảnh nhỏ của đảo nhìn từ góc ban đầu, cho các bản đã lưu
  function shot(w = 264, h = 165, q = 0.72) {
    const { mark, ring, ghost } = app.isle;
    const eye = cam.position.clone();
    const look = ctl.target.clone();
    const { aspect, fov } = cam;
    const shown = [mark.visible, ring.visible, ghost && ghost.visible];
    mark.visible = ring.visible = false;
    if (ghost) ghost.visible = false;
    cam.clearViewOffset();
    cam.position.set(-1.5, 20, 32.5);
    cam.lookAt(-3, 1, 3);
    cam.fov = 40;
    cam.zoom = 1;
    cam.updateProjectionMatrix();
    R.shadowMap.needsUpdate = true;
    render(0);

    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const k = Math.max(w / canvas.width, h / canvas.height);
    const W = canvas.width * k;
    const H = canvas.height * k;
    c.getContext('2d').drawImage(canvas, (w - W) / 2, (h - H) / 2, W, H);

    mark.visible = shown[0];
    ring.visible = shown[1];
    if (ghost) ghost.visible = shown[2];
    cam.fov = fov;
    cam.aspect = aspect;
    cam.position.copy(eye);
    ctl.target.copy(look);
    cam.lookAt(look);
    lens();
    return c.toDataURL('image/jpeg', q);
  }

  // đảo đang ẩn: trả bộ đệm khung hình lại cho máy, three.js tự cấp phát lại ở khung hình kế tiếp
  function slim() {
    const targets = [
      comp.renderTarget1,
      comp.renderTarget2,
      bloom.renderTargetBright,
      ...bloom.renderTargetsHorizontal,
      ...bloom.renderTargetsVertical,
    ];
    for (const t of targets) t.dispose();
    const { shadow } = app.world.lights.key;
    if (shadow.map) {
      shadow.map.dispose();
      shadow.map = null;
    }
    R.shadowMap.needsUpdate = true;
    R.setRenderTarget(null);
    R.clear();
    R.getContext().finish();
  }

  const nd = new T.Vector2();
  const tmp = new T.Vector3();
  let frames = 0;

  return {
    canvas,
    R,
    scene,
    cam,
    ctl,
    bloom,
    home: new T.Vector3(...HOME.look),
    fit,
    resize,
    render,
    shot,
    slim,
    goHome() {
      app.zoom.stop();
      ctl.target.set(...HOME.look);
      cam.position.set(...HOME.eye);
      ctl.update();
    },
    // giữ tâm nhìn trong phạm vi đảo, trượt dần khung nhìn khi bảng mở hoặc đóng
    step(dt) {
      if (++frames % 4 === 1) R.shadowMap.needsUpdate = true;
      if (app.desktop) return cam.lookAt(ctl.target);
      const t = ctl.target;
      t.x = clamp(t.x, -20, 22);
      t.z = clamp(t.z, -17, 17);
      t.y = clamp(t.y, 1, 9);
      if (Math.abs(slideTo - slide) > 0.002) {
        slide += (slideTo - slide) * Math.min(1, dt * 6);
        if (Math.abs(slideTo - slide) <= 0.002) slide = slideTo;
        lens();
      }
      ctl.update();
    },
    // vị trí con trỏ theo hệ của máy quay (-1 tới 1); trả về cùng một vector cho mọi lần gọi
    pointer(e) {
      const r = canvas.getBoundingClientRect();
      return nd.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2);
    },
    // điểm 3D -> [x, y, có nằm trước máy quay không]
    toScreen(v) {
      tmp.copy(v).project(cam);
      return [((tmp.x + 1) / 2) * innerWidth, ((1 - tmp.y) / 2) * innerHeight, tmp.z < 1];
    },
  };
}
