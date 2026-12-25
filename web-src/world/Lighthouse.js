// Đèn hải đăng, hai chùm sáng quay và lá cờ trên đỉnh.
import * as T from 'three';

const BEAM_VERTEX = `
varying float vT;
varying vec3 vN, vV;
void main() {
  vT = clamp(abs(position.x) / 19., 0., 1.);
  vec4 v = modelViewMatrix * vec4(position, 1.);
  vN = normalize(normalMatrix * normal);
  vV = normalize(-v.xyz);
  gl_Position = projectionMatrix * v;
}`;
const BEAM_FRAGMENT = `
varying float vT;
varying vec3 vN, vV;
uniform float uA;
void main() {
  float f = pow(abs(dot(normalize(vN), normalize(vV))), 1.6);
  float a = f * pow(max(1. - vT, 0.), 1.7) * uA;
  gl_FragColor = vec4(vec3(1., .80, .46) * a, 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

function makeBeam(uniforms) {
  const beam = new T.Group();
  for (const s of [1, -1]) {
    const g = new T.CylinderGeometry(2.7, 0.3, 19, 28, 12, true);
    g.translate(0, 9.5, 0);
    g.rotateZ((-s * Math.PI) / 2);
    const material = new T.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
      vertexShader: BEAM_VERTEX,
      fragmentShader: BEAM_FRAGMENT,
    });
    const m = new T.Mesh(g, material);
    m.renderOrder = 6;
    m.frustumCulled = false;
    beam.add(m);
  }
  return beam;
}

// biểu tượng riêng của đảo: mặt trời mọc trên sóng
function drawFlag() {
  const c = document.createElement('canvas');
  c.width = 192;
  c.height = 128;
  const x = c.getContext('2d');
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
  const texture = new T.CanvasTexture(c);
  texture.colorSpace = T.SRGBColorSpace;
  return texture;
}

export function createLighthouse(scene, foot, lampAt) {
  const core = new T.Mesh(new T.CylinderGeometry(0.46, 0.46, 0.8, 20), new T.MeshBasicMaterial({ color: '#ffd27a' }));
  core.position.copy(lampAt);
  scene.add(core);

  const uniforms = { uA: { value: 0 } };
  const beam = makeBeam(uniforms);
  beam.position.copy(lampAt);
  scene.add(beam);

  const map = drawFlag();
  const cloth = new T.PlaneGeometry(1.25, 0.82, 14, 4);
  cloth.translate(0.625, 0, 0);
  const flag = new T.Mesh(
    cloth,
    new T.MeshStandardMaterial({
      map,
      side: T.DoubleSide,
      roughness: 0.9,
      emissive: '#fff',
      emissiveMap: map,
      emissiveIntensity: 0.35,
    }),
  );
  flag.position.copy(foot).add(new T.Vector3(0.03, 7.98, 0));
  flag.castShadow = true;
  scene.add(flag);

  return {
    // core: độ sáng của bóng đèn, beamPower: độ rõ của hai chùm sáng
    shine(corePower, beamPower) {
      core.material.color.set('#ffc561').multiplyScalar(corePower);
      uniforms.uA.value = beamPower;
    },
    step(dt, time, wind) {
      beam.rotation.y += dt * 0.42;
      const p = cloth.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const u = p.getX(i) / 1.25;
        p.setZ(i, Math.sin(u * 5.5 - time * (3.5 + wind * 6)) * 0.13 * u);
      }
      p.needsUpdate = true;
      cloth.computeVertexNormals();
    },
  };
}
