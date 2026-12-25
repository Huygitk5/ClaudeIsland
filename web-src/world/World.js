// Dựng cảnh: mọi thứ có sẵn trên đảo, trừ các món người dùng đặt (xem editor/Editor.js).
import * as T from 'three';
import { makeRobot, makeShip } from './Actors.js';
import {
  makeClouds,
  makeFalls,
  makeMountains,
  makePuffs,
  makeRain,
  makeSea,
  makeSky,
  makeSnow,
  makeWaters,
} from './Environment.js';
import { createLighthouse } from './Lighthouse.js';
import { createLights } from './Lights.js';
import { makeLandmarks } from './Props.js';
import { LAKE, Land } from './Terrain.js';

export function createWorld(scene, theme, savedLand) {
  const sky = makeSky();
  const clouds = makeClouds();
  scene.add(sky, makeMountains(), clouds);

  const land = new Land(savedLand);
  scene.add(land.group);
  let landmarks = makeLandmarks(theme);
  scene.add(landmarks.mesh);

  const falls = makeFalls(LAKE);
  const waters = makeWaters(land, falls.userData.lu.uAmb);
  scene.add(falls, waters.G);

  const robot = makeRobot(theme);
  robot.position.set(4.25, 0.86, 9.0);
  robot.rotation.y = 0.12;
  robot.scale.setScalar(1.12);
  scene.add(robot);
  const ship = makeShip();
  scene.add(ship);

  const lampAt = landmarks.light.clone().add(new T.Vector3(0, 5.72, 0)); // bóng đèn trên đỉnh hải đăng
  const lights = createLights(scene, lampAt);
  const sea = makeSea(lights.lamps, land);
  scene.add(sea);
  const lighthouse = createLighthouse(scene, landmarks.light, lampAt);

  const puffs = makePuffs(420);
  const rain = makeRain();
  const snow = makeSnow();
  scene.add(puffs, rain, snow);

  return {
    sky,
    clouds,
    land,
    falls,
    lake: falls.userData.lk,
    waters,
    robot,
    ship,
    lampAt,
    lights,
    sea,
    lighthouse,
    puffs,
    rain,
    snow,
    get landmarks() {
      return landmarks;
    },
    refreshWater() {
      if (land.watery || waters.G.children.some(m => m.visible)) waters.refresh();
    },
    // hải đăng, bến tàu… phải dựng lại cho khớp khi đất dưới chân đổi độ cao
    refreshGround() {
      this.refreshWater();
      scene.remove(landmarks.mesh);
      landmarks.mesh.geometry.dispose();
      landmarks = makeLandmarks(theme);
      scene.add(landmarks.mesh);
    },
  };
}
