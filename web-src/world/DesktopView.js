// Khung hình khi đảo làm nền desktop: tự lùi máy quay cho tới khi thấy trọn đảo, chừa chỗ cho icon và thanh taskbar.
import * as T from 'three';
import { ITEMS } from '../items/ItemCatalog.js';
import { H } from './Terrain.js';

const FROM = new T.Vector3(0.05, 0.28, 1).normalize(); // hướng từ đảo tới máy quay
const FOV = 42;
// phần khung hình dành cho đảo, tính từ -1 tới 1: icon thường xếp dày bên trái, taskbar ở dưới
const ROOM = { left: -0.7, right: 0.84, bottom: -0.84, top: 0.72 };
const LINES = 1080; // mức vẽ nhẹ: không quá chừng này dòng, Windows tự phóng lên cho kín màn hình

export const desktopRatio = sharp => {
  const dpr = devicePixelRatio || 1;
  return sharp ? dpr : dpr * Math.min(1, LINES / (innerHeight * dpr));
};

// các điểm phải nằm trong khung: mọi chỗ đất nổi, đỉnh các món, hải đăng, tàu, robot và đầu bến tàu
function outline(app) {
  const L = [];
  for (let x = -27; x <= 27; x += 0.6) {
    for (let z = -21; z <= 21; z += 0.6) {
      const y = H(x, z);
      if (y > 0.02) L.push(new T.Vector3(x, y, z));
    }
  }
  for (const i of app.isle.items) {
    const r = (ITEMS[i.k] ? ITEMS[i.k].r : 0.5) * (i.c || 1);
    L.push(new T.Vector3(i.x, app.isle.y(i) + r * 1.6, i.z));
  }
  const { lampAt, ship, robot } = app.world;
  L.push(lampAt.clone().add(new T.Vector3(0, 2.6, 0)));
  L.push(robot.position.clone().add(new T.Vector3(0, 2.6, 0)));
  L.push(new T.Vector3(15, 1.6, 7), new T.Vector3(15, 0, 10));
  L.push(ship.position.clone().add(new T.Vector3(3, 4, 0)));
  return L;
}

export function frameIsland(app) {
  const { cam, ctl } = app.view;
  const points = outline(app);
  const look = new T.Vector3(0, 1.5, 0);
  const p = new T.Vector3();
  const right = new T.Vector3();
  const up = new T.Vector3();
  let far = 60;
  cam.fov = FOV;
  cam.zoom = 1;
  cam.clearViewOffset();

  const roomW = ROOM.right - ROOM.left;
  const roomH = ROOM.top - ROOM.bottom;
  // mỗi vòng: đo khung bao trên màn hình, chỉnh khoảng cách, rồi dời cho nằm giữa phần dành cho đảo
  for (let n = 0; n < 16; n++) {
    cam.position.copy(look).addScaledVector(FROM, far);
    cam.lookAt(look);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld(true);
    let [x0, x1, y0, y1] = [9, -9, 9, -9];
    for (const q of points) {
      p.copy(q).project(cam);
      x0 = Math.min(x0, p.x);
      x1 = Math.max(x1, p.x);
      y0 = Math.min(y0, p.y);
      y1 = Math.max(y1, p.y);
    }
    const tall = Math.tan((cam.fov * Math.PI) / 360) * far;
    right.setFromMatrixColumn(cam.matrixWorld, 0);
    up.setFromMatrixColumn(cam.matrixWorld, 1);
    look.addScaledVector(right, ((x0 + x1) / 2 - (ROOM.left + ROOM.right) / 2) * tall * cam.aspect);
    look.addScaledVector(up, ((y0 + y1) / 2 - (ROOM.bottom + ROOM.top) / 2) * tall);
    far *= 1 + (Math.max((x1 - x0) / roomW, (y1 - y0) / roomH) - 1) * 0.8;
  }
  cam.position.copy(look).addScaledVector(FROM, far);
  cam.lookAt(look);
  cam.updateProjectionMatrix();
  ctl.target.copy(look);
}
