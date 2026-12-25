// Chuột trên đảo: xoay nhìn, bấm vào chỗ hiện số liệu, đặt và kéo món, vẽ địa hình.
import * as T from 'three';
import { clamp } from '../util.js';

export function createPointer(app) {
  const { view, isle, spots } = app;
  const { canvas, cam, ctl } = view;
  let down = null; // chỗ nhấn chuột, để phân biệt bấm với kéo
  let busy = false; // đang vẽ hoặc kéo món
  let spin = null; // chỗ con trỏ lần trước khi đang giữ chuột phải để xoay

  function hideGhosts() {
    isle.ring.visible = false;
    if (isle.ghost) isle.ghost.visible = false;
  }

  // Đang xây: giữ chuột phải để xoay đảo. Kéo 60% bề ngang cửa sổ là đủ một vòng 360°, bám sát tay,
  // dùng được cả khi đang giữ chuột trái để vẽ.
  const arm = new T.Vector3();
  const angle = new T.Spherical();
  function spinBy(dx, dy) {
    angle.setFromVector3(arm.copy(cam.position).sub(ctl.target));
    angle.theta -= (dx * Math.PI * 2) / clamp(innerWidth * 0.6, 360, 900);
    angle.phi = clamp(angle.phi - (dy * Math.PI) / Math.max(500, innerHeight), ctl.minPolarAngle, ctl.maxPolarAngle);
    cam.position.copy(ctl.target).add(arm.setFromSpherical(angle));
    cam.lookAt(ctl.target);
  }
  function spinning(e) {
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
      hideGhosts();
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
  }

  function finish() {
    if (!busy) return;
    busy = false;
    isle.up();
    ctl.enabled = true;
  }

  function release(e) {
    const was = busy;
    isle.force = e.shiftKey;
    spin = null;
    isle.hold = false;
    finish();
    if (!down || e.type === 'pointercancel' || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return;
    if (e.button === 2 && isle.on && (isle.tool || isle.erase || isle.sel)) {
      app.hud.esc();
      return;
    }
    if (e.button) return;
    if (isle.on) {
      if (!was) isle.click(cam, view.pointer(e));
      return;
    }
    const spot = spots.pick(e);
    if (spot) app.hud.focus(spot);
  }

  function buildCursor() {
    if (isle.erase || isle.terrain) return 'crosshair';
    if (isle.tool) return 'copy';
    return busy ? 'grabbing' : 'default';
  }

  // chạy trước OrbitControls (capture) để giữ camera đứng yên khi đang vẽ hoặc kéo vật
  canvas.addEventListener(
    'pointerdown',
    e => {
      isle.force = e.shiftKey;
      if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
      spinning(e);
      down = [e.clientX, e.clientY];
      if (isle.on && e.button === 0 && isle.down(cam, view.pointer(e))) {
        busy = true;
        ctl.enabled = false;
        canvas.setPointerCapture(e.pointerId);
      }
    },
    true,
  );
  canvas.addEventListener('pointermove', e => {
    app.idle = 0;
    if (busy && !(e.buttons & 1)) finish();
    if (spinning(e)) return;
    if (isle.on) {
      isle.force = e.shiftKey;
      isle.move(cam, view.pointer(e), busy);
      canvas.style.cursor = buildCursor();
    } else if (!e.buttons) canvas.style.cursor = spots.pick(e) ? 'pointer' : 'grab';
  });
  canvas.addEventListener('pointerleave', () => {
    if (!busy) hideGhosts();
  });
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  addEventListener('pointermove', () => {
    app.idle = 0;
  });

  // đổi việc của từng nút chuột khi vào, ra chế độ xây hoặc cầm cọ địa hình
  function setButtons() {
    const paint = isle.on && isle.terrain;
    ctl.mouseButtons.LEFT = paint ? null : T.MOUSE.ROTATE;
    ctl.mouseButtons.RIGHT = isle.on ? null : T.MOUSE.PAN;
    ctl.mouseButtons.MIDDLE = isle.on ? T.MOUSE.PAN : T.MOUSE.DOLLY;
  }
  setButtons();
  return { setButtons };
}
