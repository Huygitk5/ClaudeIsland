import * as T from 'three';
import { clamp, fbm, mix, noise, rng, smooth, U } from '../Util.js';

const C = h => new T.Color(h);
export const E = {
  uZen: { value: C('#2f7fdc') },
  uHor: { value: C('#bfe2fb') },
  uGlow: { value: C('#ffb45e') },
  uGlowK: { value: 0 },
  uSun: { value: new T.Vector3(0, 1, 0) },
  uSunC: { value: C('#fff') },
  uMoon: { value: new T.Vector3() },
  uMoonC: { value: C('#cfe0ff') },
  uLit: { value: C('#fff') },
  uShade: { value: C('#9db7da') },
  uKey: { value: new T.Vector3(0, 1, 0) },
  uFog: { value: 0 },
  uFlash: { value: 0 },
};
const SKY = `
uniform vec3 uZen,uHor,uGlow,uSun,uSunC,uMoon,uMoonC; uniform float uGlowK,uFlash,uFog;
vec3 skyCol(vec3 d){
  float h=max(d.y,0.); vec3 c=mix(uHor,uZen,pow(smoothstep(0.,.5,h),.62));
  float ca=dot(d.xz,uSun.xz)/max(length(d.xz)*length(uSun.xz),1e-4);
  float g=(exp(-(1.-ca)*5.)+.12*(1.+ca))*exp(-h*3.4)*uGlowK;
  c=mix(c,uGlow,clamp(g,0.,.95)); return c+uFlash*vec3(.5,.55,.7);
}`;
const NOISE = `
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`;
const OUT = `\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n`;

export function makeSky() {
  const u = { ...E, ...U, uStar: { value: 0 }, uPhase: { value: 0.2 } };
  const m = new T.Mesh(
    new T.SphereGeometry(400, 48, 32),
    new T.ShaderMaterial({
      uniforms: u,
      side: T.BackSide,
      depthWrite: false,
      vertexShader:
        'varying vec3 vD; void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `
        varying vec3 vD;
        uniform float uStar,uPhase,uTime;
        ${NOISE}${SKY}
        void main(){
          vec3 d=normalize(vD), c=skyCol(d);
          vec2 q=vec2(atan(d.x,-d.z),asin(d.y))*46.;
          vec2 id=floor(q),f=fract(q)-.5;
          float r=h21(id);
          vec2 o=vec2(h21(id+3.)-.5,h21(id+7.)-.5)*.7;
          float sz=.03+.05*h21(id+11.);
          float s=step(.86,r)*smoothstep(sz,0.,length(f-o))*(.55+.45*sin(uTime*(1.+r*2.)+r*90.));
          c+=s*uStar*vec3(1.,.96,.85)*1.6*smoothstep(.02,.2,d.y);
          float sd=dot(d,uSun);
          c+=uSunC*(smoothstep(.9982,.9986,sd)*2.2+pow(max(sd,0.),260.)*.5+pow(max(sd,0.),40.)*.12);
          vec3 mu=normalize(cross(vec3(0,1,0),uMoon)),mv=cross(uMoon,mu);
          vec2 p=vec2(dot(d,mu),dot(d,mv))/.034;
          float pr=length(p);
          if(dot(d,uMoon)>0.){
            float disc=smoothstep(1.,.95,pr);
            vec3 n=vec3(p,sqrt(max(0.,1.-pr*pr)));
            float ph=uPhase*6.28318;
            vec3 sl=vec3(-sin(ph),.12,-cos(ph));
            float lit=smoothstep(-.06,.12,dot(n,normalize(sl)));
            float cr=vn(p*2.7+4.)*.22;
            c=mix(c,uMoonC*(1.25-cr),disc*lit*uStar);
            c+=uMoonC*exp(-pr*.62)*.22*uStar*(.35+.65*(1.-abs(uPhase*2.-1.)));
          }
          gl_FragColor=vec4(c,1.);
          ${OUT}
        }
      `,
    }),
  );
  m.frustumCulled = false;
  m.renderOrder = -10;
  m.userData.u = u;
  return m;
}

// các dãy núi xa, mờ dần theo khoảng cách
export function makeMountains() {
  const g = new T.Group();
  for (const [z, hgt, seed, k] of [
    [-190, 17, 4, 0.16],
    [-150, 12, 9, 0.34],
    [-112, 6.5, 21, 0.55],
  ]) {
    const n = 520,
      p = [],
      t = [],
      ix = [];
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2,
        cx = Math.cos(a),
        sx = Math.sin(a),
        x = sx * z,
        w = cx * z; // đi theo vòng tròn nên đầu cuối khớp nhau
      let h =
        Math.pow(fbm(cx * 6.2 + seed + 20, sx * 6.2 + seed * 3.1 + 20), 1.6) * hgt * 1.9 +
        noise(cx * 40 + 90, sx * 40 + 90 + seed) * hgt * 0.09;
      h *=
        seed === 21
          ? smooth(0.5, 0.74, noise(cx * 3.4 + 42, sx * 3.4 + 40))
          : mix(1, 0.4, Math.exp(-Math.pow((((a + 0.06 + Math.PI) % (2 * Math.PI)) - Math.PI) / 0.26, 2)));
      p.push(x, -0.5, w, x, h, w);
      t.push(0, h / hgt);
      if (i) {
        const q = i * 2 - 2;
        ix.push(q, q + 2, q + 1, q + 1, q + 2, q + 3);
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(p, 3));
    geo.setAttribute('aT', new T.Float32BufferAttribute(t, 1));
    geo.setIndex(ix);
    const m = new T.Mesh(
      geo,
      new T.ShaderMaterial({
        uniforms: { ...E, uK: { value: k } },
        side: T.DoubleSide,
        vertexShader: `
            attribute float aT;
            varying float vT;
            varying vec3 vP;
            void main(){
              vT=aT;
              vec4 w=modelMatrix*vec4(position,1.);
              vP=w.xyz;
              gl_Position=projectionMatrix*viewMatrix*w;
            }
          `,
        fragmentShader: `
          varying float vT;
          varying vec3 vP;
          uniform float uK;
          uniform vec3 uShade;
          ${SKY}
          void main(){
            vec3 d=normalize(vP-cameraPosition);
            vec3 s=skyCol(vec3(d.x,max(d.y,.02),d.z));
            vec3 c=mix(s,uZen*.55+uShade*.22,uK*(.55+.75*smoothstep(0.,.6,vT))*(1.-uFog));
            gl_FragColor=vec4(c,1.);
            ${OUT}
          }
        `,
      }),
    );
    m.renderOrder = -8;
    m.frustumCulled = false;
    g.add(m);
  }
  return g;
}

// mây bông: nhiều cụm tròn mềm, tự đổ sáng theo mặt trời
export function makeClouds() {
  const r = rng(31),
    P = [];
  const defs = [];
  for (let i = 0; i < 64; i++)
    defs.push({ a: i * 2.39996, d: 82 + r() * 58, y: 17 + r() * 34, s: 0.75 + r() * 0.85, k: ((i * 23) % 64) / 64 });
  defs.sort((a, b) => b.d - a.d);
  for (const d of defs) {
    const n = 15 + ((r() * 8) | 0),
      L = [];
    for (let j = 0; j < n; j++) {
      const t = (j / (n - 1)) * 2 - 1,
        big = 1 - t * t;
      const up = r();
      const T1 = t * 11 * d.s + (r() - 0.5) * 2,
        D1 = d.d + (r() - 0.5) * 3,
        ca = Math.cos(d.a),
        sa = Math.sin(d.a);
      L.push([
        sa * D1 + ca * T1,
        d.y + up * up * 6.2 * big * d.s - 0.4,
        -ca * D1 + sa * T1,
        (2.3 + big * 2.4 * (1.1 - up * 0.55) + r()) * d.s,
        r() * 40,
        d.k,
      ]);
    }
    L.sort((a, b) => b[1] - a[1]);
    P.push(...L);
  }
  const g = new T.InstancedBufferGeometry();
  const q = new T.PlaneGeometry(2, 2);
  g.index = q.index;
  g.setAttribute('position', q.attributes.position);
  g.setAttribute('aC', new T.InstancedBufferAttribute(new Float32Array(P.flatMap(p => p.slice(0, 4))), 4));
  g.setAttribute('aS', new T.InstancedBufferAttribute(new Float32Array(P.flatMap(p => p.slice(4))), 2));
  g.instanceCount = P.length;
  const u = { ...E, ...U, uCover: { value: 0.4 }, uDrift: { value: 0 } };
  const m = new T.Mesh(
    g,
    new T.ShaderMaterial({
      uniforms: u,
      transparent: true,
      depthWrite: false,
      vertexShader: `
        attribute vec4 aC;
        attribute vec2 aS;
        uniform float uCover,uDrift;
        uniform vec3 uKey;
        varying vec3 vL;
        varying vec2 vU;
        varying float vS,vA;
        varying vec3 vP;
        void main(){
          vU=position.xy;
          vS=aS.x;
          float on=smoothstep(aS.y-.02,aS.y+.05,uCover);
          vA=on;
          vec3 c=aC.xyz;
          float dr=uDrift*.0085, cd=cos(dr), sd=sin(dr);
          c.xz=vec2(cd*c.x-sd*c.z,sd*c.x+cd*c.z);
          vP=c;
          vL=normalize((viewMatrix*vec4(uKey.x*1.1,.75,uKey.z*.5,0.)).xyz);
          vec4 v=viewMatrix*vec4(c,1.);
          v.xy+=position.xy*aC.w*(.5+.5*on)*1.12;
          gl_Position=projectionMatrix*v;
          if(on<=0.)gl_Position=vec4(2.);
        }
      `,
      fragmentShader: `
        varying vec2 vU;
        varying vec3 vL;
        varying float vS,vA;
        varying vec3 vP;
        uniform vec3 uLit,uShade;
        uniform float uTime;
        ${NOISE}${SKY}
        void main(){
          float r=length(vU);
          float w=vn(vU*2.6+vS+uTime*.015)*.6+vn(vU*6.+vS)*.4;
          float a=smoothstep(1.,.52,r+(w-.5)*.34);
          if(a<.01)discard;
          vec3 n=normalize(vec3(vU+(w-.5)*.4,sqrt(max(.02,1.-min(r*r,1.)))));
          float l=smoothstep(-.35,.95,dot(n,normalize(vec3(vL.x,max(vL.y,.3),max(vL.z,.2)))));
          vec3 c=mix(uShade,uLit,l);
          vec3 d=normalize(vP-cameraPosition);
          vec3 s=skyCol(d);
          c=mix(c,s,.12+.55*uFog+.2*smoothstep(95.,140.,length(vP.xz)));
          c+=uFlash*.6;
          gl_FragColor=vec4(c,a*vA*.96);
          ${OUT}
        }
      `,
    }),
  );
  m.frustumCulled = false;
  m.renderOrder = -6;
  m.userData.u = u;
  return m;
}

export function makeSea(lamps, land) {
  const tx = new T.DataTexture(land.HG, land.NX, land.NZ, T.RedFormat, T.FloatType);
  land.tex = tx;
  tx.magFilter = tx.minFilter = T.LinearFilter;
  tx.needsUpdate = true;
  const u = {
    ...E,
    ...U,
    uH: { value: tx },
    uBox: { value: new T.Vector3(land.X0, land.Z0, land.S) },
    uGrid: { value: new T.Vector2(land.NX, land.NZ) },
    uDeep: { value: C('#0f55a4') },
    uShal: { value: C('#34c0c4') },
    uAmb: { value: C('#fff') },
    uWave: { value: 0.5 },
    uLamp: { value: lamps.map(l => l.p) },
    uLampC: { value: lamps.map(l => l.c) },
    uShip: { value: new T.Vector3(17, 5, 0) },
  };
  const g = new T.CircleGeometry(380, 96);
  g.rotateX(-Math.PI / 2);
  const m = new T.Mesh(
    g,
    new T.ShaderMaterial({
      uniforms: u,
      transparent: true,
      vertexShader: `
          varying vec3 vP;
          void main(){
            vec4 w=modelMatrix*vec4(position,1.);
            vP=w.xyz;
            gl_Position=projectionMatrix*viewMatrix*w;
          }
        `,
      fragmentShader: `
        varying vec3 vP;
        uniform sampler2D uH;
        uniform vec3 uBox;
        uniform vec2 uGrid;
        uniform vec3 uDeep,uShal,uAmb,uShip;
        uniform float uTime,uWave,uNight;
        uniform vec3 uLamp[${lamps.length}],uLampC[${lamps.length}];
        ${NOISE}${SKY}     float wv(vec2 p){
          float t=uTime*.55;
          vec2 q=p*vec2(.55,1.15);
          return vn(q*.55+vec2(t*.35,t*.5))*1.1+vn(q*1.25+vec2(-t*.6,t*.42))*.55+vn(q*2.9+vec2(t*.8,-t*.9))*.22;
        }
        void main(){
          vec2 p=vP.xz;
          vec3 V=cameraPosition-vP;
          float dist=length(V);
          V/=dist;
          float e=.09+dist*.0035, h0=wv(p);
          vec2 gr=vec2(wv(p+vec2(e,0))-h0,wv(p+vec2(0,e))-h0)/e;
          float k=(.09+uWave*.2)/(1.+dist*.012);
          vec3 n=normalize(vec3(-gr.x*k,1.,-gr.y*k));
          vec3 R=reflect(-V,n);
          R.y=abs(R.y)+.015;
          R=normalize(R);
          float fr=.05+.5*pow(1.-max(dot(V,n),0.),3.4);
          vec2 uv=((p-uBox.xy)/uBox.z+.5)/uGrid;
          float inb=step(0.,uv.x)*step(uv.x,1.)*step(0.,uv.y)*step(uv.y,1.);
          float gh=texture2D(uH,clamp(uv,0.,1.)).r;
          gh=gh<-1.?-1.+(gh+1.)*2.4:gh;
          float ground=mix(-6.,gh,inb), dep=-ground;
          vec3 body=mix(uShal,uDeep,smoothstep(.15,3.4,dep))*uAmb*(.86+.3*(h0-.8));
          vec3 c=mix(body,skyCol(R),fr);
          c+=uSunC*pow(max(dot(R,uSun),0.),700.)*2.*step(.0,uSun.y+.06);
          c+=uSunC*uGlowK*pow(max(dot(normalize(R*vec3(1.,.35,1.)),normalize(uSun*vec3(1.,.35,1.))),0.),90.)*.35;
          c+=uMoonC*uNight*pow(max(dot(normalize(R*vec3(1.,.4,1.)),normalize(uMoon*vec3(1.,.4,1.))),0.),420.)*.75;
          for(int i=0;i<${lamps.length};i++){
            vec3 L=uLamp[i]-vP;
            float ld=length(L);
            L/=ld;
            vec3 a=normalize(R*vec3(1.,.38,1.)),b=normalize(L*vec3(1.,.38,1.));
            c+=uLampC[i]*uNight*pow(max(dot(a,b),0.),620.)*1.7/(1.+ld*.06);
          }
          float ns=vn(p*1.7+uTime*.12)*.6+vn(p*4.6-uTime*.2)*.4;
          float f=smoothstep(.34,.1,dep+(ns-.5)*.55);
          float rg=fract(dep*.95-uTime*.13+ns*.35);
          f=max(f,smoothstep(.82,.93,rg)*smoothstep(1.,.96,rg)*smoothstep(1.55,.3,dep)*step(.42,ns));
          vec2 s=p-uShip.xy;
          float ca=cos(uShip.z),sa=sin(uShip.z);
          s=vec2(ca*s.x-sa*s.y,sa*s.x+ca*s.y);
          float se=length(s/vec2(3.75,1.18))+(ns-.5)*.22;
          f=max(f,smoothstep(1.16,1.02,se)*.9);
          float cap=smoothstep(.8,1.05,vn(p*vec2(.9,2.6)+uTime*.3)*ns*1.75)*smoothstep(.45,1.,uWave);
          f=max(f,cap*.7);
          c=mix(c,vec3(.93,.97,1.)*(uAmb*.85+.1),f*inb*.92+cap*(1.-inb)*.5);
          float far=1.-exp(-max(dist-55.,0.)*.0085);
          vec3 hz=skyCol(normalize(vec3(-V.x,.015,-V.z)));
          c=mix(c,hz,clamp(far*.85+uFog*smoothstep(20.,90.,dist),0.,1.));
          gl_FragColor=vec4(c,mix(.62,1.,smoothstep(-.05,1.1,dep)));
          ${OUT}
        }
      `,
    }),
  );
  m.renderOrder = 1;
  m.userData.u = u;
  return m;
}

// mặt hồ và thác nước
export function makeFalls(lake) {
  const G = new T.Group(),
    g = new T.CircleGeometry(1, 48);
  g.rotateX(-Math.PI / 2);
  const lu = { ...E, ...U, uAmb: { value: C('#fff') } };
  const lk = new T.Mesh(
    g,
    new T.ShaderMaterial({
      uniforms: lu,
      transparent: true,
      vertexShader: `
          varying vec3 vP;
          varying vec2 vU;
          void main(){
            vU=position.xz;
            vec4 w=modelMatrix*vec4(position,1.);
            vP=w.xyz;
            gl_Position=projectionMatrix*viewMatrix*w;
          }
        `,
      fragmentShader: `
        varying vec3 vP;
        varying vec2 vU;
        uniform vec3 uAmb;
        uniform float uTime;
        ${NOISE}${SKY}
        void main(){
          vec2 p=vP.xz;
          float w=vn(p*2.2+uTime*.35)+vn(p*4.5-uTime*.5)*.5;
          vec3 V=normalize(cameraPosition-vP);
          vec3 R=reflect(-V,normalize(vec3((w-.75)*.12,1.,(w-.7)*.12)));
          vec3 c=mix(vec3(.10,.52,.80),vec3(.30,.80,.90),smoothstep(.4,1.,length(vU)))*uAmb;
          c=mix(c,skyCol(R),.28);
          c+=smoothstep(1.02,1.18,w)*.35*uAmb;
          float e=smoothstep(.93,1.,length(vU)+(w-.75)*.05);
          c=mix(c,vec3(.9,.97,1.)*uAmb,e*.8);
          gl_FragColor=vec4(c,.95);
          ${OUT}
        }
      `,
    }),
  );
  lk.scale.set(lake.rx * 0.97, 1, lake.rz * 0.97);
  lk.position.set(lake.x, lake.y, lake.z);
  lk.renderOrder = 2;
  G.add(lk);
  // dải thác cong
  const n = 26,
    pos = [],
    uv = [],
    ix = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    let y, z;
    if (t < 0.3) {
      y = lake.y - 0.02;
      z = mix(-1.55, 0.45, t / 0.3);
    } else {
      const q = (t - 0.3) / 0.7;
      y = lake.y - 0.02 - Math.pow(q, 1.75) * (lake.y + 0.02);
      z = 0.45 + Math.sqrt(q) * 0.75;
    }
    const w = mix(0.52, 0.82, t);
    for (let j = 0; j <= 6; j++) {
      const s = (j / 6) * 2 - 1;
      pos.push(8.6 + s * w, y + (1 - s * s) * 0.07, z + (1 - s * s) * 0.1);
      uv.push(s, t);
      if (i && j) {
        const a = (i - 1) * 7 + j - 1,
          b = i * 7 + j - 1;
        ix.push(a, b, a + 1, a + 1, b, b + 1);
      }
    }
  }
  const wg = new T.BufferGeometry();
  wg.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  wg.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  wg.setIndex(ix);
  const wu = { ...U, uAmb: lu.uAmb, uFlow: { value: 1 } };
  const wf = new T.Mesh(
    wg,
    new T.ShaderMaterial({
      uniforms: wu,
      transparent: true,
      side: T.DoubleSide,
      depthWrite: false,
      vertexShader:
        'varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `
        varying vec2 vU;
        uniform vec3 uAmb;
        uniform float uTime,uFlow;
        ${NOISE}
        void main(){
          float w=.35+.65*uFlow;
          float x=vU.x/w;
          if(abs(x)>1.||uFlow<.02)discard;
          float s=vn(vec2(vU.x*9.,vU.y*5.-uTime*2.6))*.6+vn(vec2(vU.x*22.,vU.y*9.-uTime*4.2))*.4;
          vec3 c=mix(vec3(.25,.66,.92),vec3(.95,.99,1.),smoothstep(.35,.72,s+vU.y*.16));
          c*=uAmb;
          gl_FragColor=vec4(c,smoothstep(1.,.82,abs(x)+(s-.5)*.2)*(.75+.2*s));
          ${OUT}
        }
      `,
    }),
  );
  wf.renderOrder = 3;
  G.add(wf);
  G.userData = { lk, wu, lu };
  return G;
}

// hồ và suối người dùng tạo: một lưới mặt hồ dựng từ lưới mực nước, mỗi suối là một dải cong theo địa hình
export function makeWaters(land, uAmb) {
  const G = new T.Group(),
    { NX, NZ, S, X0, Z0, HG, WG, DRY } = land,
    u = { ...E, ...U, uAmb };
  const lm = new T.ShaderMaterial({
    uniforms: u,
    transparent: true,
    vertexShader: `
        attribute float aD;
        varying float vD;
        varying vec3 vP;
        void main(){
          vD=aD;
          vec4 w=modelMatrix*vec4(position,1.);
          vP=w.xyz;
          gl_Position=projectionMatrix*viewMatrix*w;
        }
      `,
    fragmentShader: `
      varying vec3 vP;
      varying float vD;
      uniform vec3 uAmb;
      uniform float uTime;
      ${NOISE}${SKY}
      void main(){
        if(vD<-.12)discard;
        vec2 p=vP.xz;
        float w=vn(p*2.2+uTime*.35)+vn(p*4.5-uTime*.5)*.5;
        vec3 V=normalize(cameraPosition-vP);
        vec3 R=reflect(-V,normalize(vec3((w-.75)*.12,1.,(w-.7)*.12)));
        vec3 c=mix(vec3(.32,.80,.88),vec3(.08,.46,.76),smoothstep(.1,.9,vD))*uAmb;
        c=mix(c,skyCol(R),.27);
        c+=smoothstep(1.02,1.18,w)*.32*uAmb;
        c=mix(c,vec3(.92,.98,1.)*uAmb,smoothstep(.13,.02,vD+(w-.75)*.09)*.8);
        gl_FragColor=vec4(c,mix(.72,.95,smoothstep(.0,.4,vD)));
        ${OUT}
      }
    `,
  });
  const sm = new T.ShaderMaterial({
    uniforms: u,
    transparent: true,
    side: T.DoubleSide,
    depthWrite: false,
    vertexShader: `
        attribute float aF;
        varying float vF;
        varying vec2 vU;
        void main(){
          vF=aF;
          vU=uv;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }
      `,
    fragmentShader: `
      varying vec2 vU;
      varying float vF;
      uniform vec3 uAmb;
      uniform float uTime;
      ${NOISE}
      void main(){
        float x=vU.x,sp=1.1+vF*2.2;
        float s=vn(vec2(x*5.,vU.y*mix(2.6,1.5,vF)-uTime*sp))*.6+vn(vec2(x*12.,vU.y*mix(5.,2.8,vF)-uTime*sp*1.6))*.4;
        vec3 c=mix(vec3(.14,.55,.84),vec3(.94,.99,1.),smoothstep(mix(.62,.34,vF),mix(.95,.72,vF),s+smoothstep(.72,1.,abs(x))*.16));
        c*=uAmb;
        float a=smoothstep(1.,.8,abs(x)+(s-.5)*.22)*mix(.86,.8+.2*s,vF);
        gl_FragColor=vec4(c,a);
        ${OUT}
      }
    `,
  });
  const lake = new T.Mesh(new T.BufferGeometry(), lm),
    riv = new T.Mesh(new T.BufferGeometry(), sm);
  lake.renderOrder = 2;
  riv.renderOrder = 3;
  lake.frustumCulled = riv.frustumCulled = false;
  G.add(lake, riv);
  const out = { G, foam: [] };
  out.refresh = () => {
    // mặt hồ
    const id = new Map(),
      pos = [],
      dep = [],
      ix = [],
      lev = (i, j) => {
        let w = WG[j * NX + i];
        if (w > DRY) return w;
        for (let q = -1; q <= 1; q++)
          for (let e = -1; e <= 1; e++) {
            const a = i + e,
              b = j + q;
            if (a >= 0 && b >= 0 && a < NX && b < NZ) w = Math.max(w, WG[b * NX + a]);
          }
        return w;
      };
    const node = (i, j, w) => {
      const k = j * NX + i;
      if (!id.has(k)) {
        id.set(k, pos.length / 3);
        pos.push(X0 + i * S, w, Z0 + j * S);
        dep.push(w - HG[k]);
      }
      return id.get(k);
    };
    for (let j = 0; j < NZ - 1; j++)
      for (let i = 0; i < NX - 1; i++) {
        const k = j * NX + i;
        if (WG[k] === DRY && WG[k + 1] === DRY && WG[k + NX] === DRY && WG[k + NX + 1] === DRY) continue;
        const w = Math.max(WG[k], WG[k + 1], WG[k + NX], WG[k + NX + 1]),
          L = [lev(i, j), lev(i + 1, j), lev(i, j + 1), lev(i + 1, j + 1)];
        if (L.some(v => Math.abs(v - w) > 0.06)) continue;
        const a = node(i, j, w),
          b = node(i + 1, j, w),
          c = node(i, j + 1, w),
          d = node(i + 1, j + 1, w);
        ix.push(a, c, b, b, c, d);
      }
    const g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setAttribute('aD', new T.Float32BufferAttribute(dep, 1));
    g.setIndex(ix);
    lake.geometry.dispose();
    lake.geometry = g;
    lake.visible = ix.length > 0;
    // suối, thác: nước rời mép đá theo đường parabol nên thác cong ra ngoài vách
    const P = [],
      UV = [],
      F = [],
      I = [];
    out.foam = [];
    for (const s of land.streams) {
      const Q = [];
      for (let i = 0; i < s.p.length - 1; i++)
        for (let t = 0; t < 1; t += 0.5) Q.push([mix(s.p[i][0], s.p[i + 1][0], t), mix(s.p[i][1], s.p[i + 1][1], t)]);
      Q.push(s.p[s.p.length - 1]);
      let y = 1e9,
        len = 0;
      const Y = Q.map(([x, z]) => {
          const w = land.waterAt(x, z),
            h = land.at(x, z);
          return (y = Math.min(y, w !== null ? w + 0.02 : h + 0.2));
        }),
        D = [0];
      for (let i = 1; i < Q.length; i++) D.push(D[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1]));
      const R = Y.map((v, i) => {
          let b = v;
          for (let k = i - 1; k >= 0 && D[i] - D[k] < 2.2; k--) b = Math.max(b, Y[k] - 2.1 * (D[i] - D[k]) ** 2);
          return b;
        }),
        b0 = P.length / 3;
      let fall = 0;
      for (let i = 0; i < Q.length; i++) {
        const a = Q[Math.max(0, i - 2)],
          c = Q[Math.min(Q.length - 1, i + 2)],
          l = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1,
          nx = -(c[1] - a[1]) / l,
          nz = (c[0] - a[0]) / l;
        if (i) len += Math.hypot(D[i] - D[i - 1], R[i] - R[i - 1]);
        const st = i ? clamp(((R[i - 1] - R[i]) / (D[i] - D[i - 1] + 1e-4)) * 0.8 - 0.12) : 0;
        if (st > 0.45) fall += R[i - 1] - R[i];
        else {
          if (fall > 0.5)
            out.foam.push({
              x: Q[i][0],
              y: R[i],
              z: Q[i][1],
              dx: (c[0] - a[0]) / l,
              dz: (c[1] - a[1]) / l,
              w: s.w,
              h: fall,
            });
          fall = 0;
        }
        for (let q = 0; q <= 6; q++) {
          const e = (q / 6) * 2 - 1;
          P.push(Q[i][0] + nx * e * s.w, R[i] + (1 - e * e) * 0.05, Q[i][1] + nz * e * s.w);
          UV.push(e, len);
          F.push(st);
          if (i && q) {
            const A = b0 + (i - 1) * 7 + q - 1,
              B = b0 + i * 7 + q - 1;
            I.push(A, B, A + 1, A + 1, B, B + 1);
          }
        }
      }
      if (fall > 0.5) {
        const e = Q[Q.length - 1];
        out.foam.push({ x: e[0], y: R[R.length - 1], z: e[1], dx: 0, dz: 0, w: s.w, h: fall });
      }
      for (let n = 0; n < Q.length; n++)
        for (let q = 0; q < 7; q++) {
          const o = b0 + n * 7 + q;
          F[o] = Math.max(F[o], (F[o - 7] ?? 0) * (n ? 0.72 : 0));
        }
    }
    const r = new T.BufferGeometry();
    r.setAttribute('position', new T.Float32BufferAttribute(P, 3));
    r.setAttribute('uv', new T.Float32BufferAttribute(UV, 2));
    r.setAttribute('aF', new T.Float32BufferAttribute(F, 1));
    r.setIndex(I);
    riv.geometry.dispose();
    riv.geometry = r;
    riv.visible = I.length > 0;
  };
  out.refresh();
  return out;
}

// hạt mềm: bọt nước chân thác, khói
export function makePuffs(max) {
  const g = new T.InstancedBufferGeometry(),
    q = new T.PlaneGeometry(2, 2);
  g.index = q.index;
  g.setAttribute('position', q.attributes.position);
  const a = new T.InstancedBufferAttribute(new Float32Array(max * 4), 4),
    b = new T.InstancedBufferAttribute(new Float32Array(max * 4), 4);
  g.setAttribute('aC', a);
  g.setAttribute('aK', b);
  const u = { uAmb: { value: C('#fff') } };
  const m = new T.Mesh(
    g,
    new T.ShaderMaterial({
      uniforms: u,
      transparent: true,
      depthWrite: false,
      vertexShader: `
          attribute vec4 aC,aK;
          varying vec2 vU;
          varying vec4 vK;
          void main(){
            vU=position.xy;
            vK=aK;
            vec4 v=viewMatrix*vec4(aC.xyz,1.);
            v.xy+=position.xy*aC.w;
            gl_Position=projectionMatrix*v;
          }
        `,
      fragmentShader: `
        varying vec2 vU;
        varying vec4 vK;
        uniform vec3 uAmb;
        void main(){
          float r=length(vU);
          float a=smoothstep(1.,.45,r)*vK.a;
          if(a<.01)discard;
          float l=.72+.28*smoothstep(-.8,.8,vU.y-vU.x*.3);
          gl_FragColor=vec4(vK.rgb*uAmb*l,a);
          ${OUT}
        }
      `,
    }),
  );
  m.frustumCulled = false;
  m.renderOrder = 5;
  const L = [];
  m.userData = {
    u,
    spawn(p) {
      if (L.length < max) L.push({ t: 0, ...p });
    },
    step(dt) {
      let i = 0;
      for (let k = L.length - 1; k >= 0; k--) {
        const p = L[k];
        p.t += dt;
        if (p.t > p.life) L.splice(k, 1);
        else {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.z += (p.vz || 0) * dt;
          if (p.g) p.vy -= p.g * dt;
        }
      }
      for (const p of L) {
        const q = p.t / p.life,
          s = mix(p.s0, p.s1, q);
        a.setXYZW(i, p.x, p.y, p.z, s);
        b.setXYZW(i, p.c[0], p.c[1], p.c[2], p.a * Math.min(1, q * 6) * (1 - q));
        i++;
      }
      g.instanceCount = i;
      a.needsUpdate = b.needsUpdate = true;
    },
  };
  return m;
}

// mưa và tuyết
export function makeRain(n = 3200) {
  const r = rng(3),
    p = new Float32Array(n * 6),
    k = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    const x = r() * 66 - 33,
      y = r() * 24,
      z = r() * 66 - 33;
    p.set([x, y, z, x, y, z], i * 6);
    k[i * 2] = 0;
    k[i * 2 + 1] = 1;
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(p, 3));
  g.setAttribute('aE', new T.BufferAttribute(k, 1));
  const u = { ...U, uAmt: { value: 0 }, uAmb: { value: C('#fff') } };
  const m = new T.LineSegments(
    g,
    new T.ShaderMaterial({
      uniforms: u,
      transparent: true,
      depthWrite: false,
      vertexShader: `
        attribute float aE;
        uniform float uTime,uWind,uAmt;
        varying float vA;
        void main(){
          vec3 p=position;
          float id=fract(p.x*7.13+p.z*3.7);
          vA=step(id,uAmt)*(.16+.2*aE);
          p.y=mod(p.y-uTime*(19.+id*6.),24.)-.3;
          p.y+=aE*.62;
          p.x+=p.y*uWind*.22;
          gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        }
      `,
      fragmentShader: `
        varying float vA;
        uniform vec3 uAmb;
        void main(){
          if(vA<.01)discard;
          gl_FragColor=vec4(vec3(.78,.88,1.)*(uAmb*.7+.35),vA);
          ${OUT}
        }
      `,
    }),
  );
  m.frustumCulled = false;
  m.renderOrder = 8;
  m.userData.u = u;
  return m;
}
export function makeSnow(n = 2600) {
  const r = rng(8),
    p = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) p.set([r() * 66 - 33, r() * 22, r() * 66 - 33], i * 3);
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(p, 3));
  const u = { ...U, uAmt: { value: 0 }, uPx: { value: 1 } };
  const m = new T.Points(
    g,
    new T.ShaderMaterial({
      uniforms: u,
      transparent: true,
      depthWrite: false,
      vertexShader: `
        uniform float uTime,uWind,uAmt,uPx;
        varying float vA;
        void main(){
          vec3 p=position;
          float id=fract(p.x*7.13+p.z*3.7);
          vA=step(id,uAmt);
          p.y=mod(p.y-uTime*(1.1+id),22.)-.2;
          p.x+=sin(uTime*.8+id*30.)*.5+p.y*uWind*.3;
          vec4 v=viewMatrix*vec4(p,1.);
          gl_Position=projectionMatrix*v;
          gl_PointSize=uPx*(70.+60.*id)/-v.z;
        }
      `,
      fragmentShader: `
        varying float vA;
        void main(){
          float a=smoothstep(.5,.2,length(gl_PointCoord-.5))*vA;
          if(a<.02)discard;
          gl_FragColor=vec4(vec3(.95,.97,1.),a*.9);
          ${OUT}
        }
      `,
    }),
  );
  m.frustumCulled = false;
  m.renderOrder = 8;
  m.userData.u = u;
  return m;
}

// ----- bảng màu bầu trời theo độ cao mặt trời (độ)
const KEYS = [
  //  cao   đỉnh trời   chân trời   quầng sáng gk  ánh chính  cđ   bán cầu trên / dưới  cđ   mây sáng   mây tối   nước
  [
    -14,
    '#0b2266',
    '#3565bd',
    '#6d6fc0',
    0.05,
    '#9db9ff',
    1.35,
    '#6f94ea',
    '#3b4270',
    1.45,
    '#7f9fe0',
    '#2f4b94',
    '#5c86d8',
  ],
  [
    -5,
    '#1a3a8c',
    '#7c7fc6',
    '#ff9c66',
    0.75,
    '#ffb08a',
    1.25,
    '#8593e6',
    '#54426a',
    1.25,
    '#f3b7b4',
    '#5a6cb4',
    '#8f97dc',
  ],
  [
    3,
    '#2f62c0',
    '#f2a98c',
    '#ffbd62',
    1.0,
    '#ffb072',
    2.5,
    '#a9b6f2',
    '#7a5a58',
    1.25,
    '#ffd7b4',
    '#a486b8',
    '#e2bcb4',
  ],
  [
    14,
    '#3f86dc',
    '#cfe0ee',
    '#ffe0a6',
    0.5,
    '#ffe2b4',
    2.9,
    '#bcd6ff',
    '#8a7a5c',
    1.25,
    '#fff4e2',
    '#a9bfe0',
    '#f4eadc',
  ],
  [
    40,
    '#2f7bdc',
    '#bfe3fb',
    '#ffffff',
    0.0,
    '#fff3dc',
    3.0,
    '#c4e0ff',
    '#8c8a64',
    1.3,
    '#ffffff',
    '#a8c4e8',
    '#ffffff',
  ],
].map(k => k.map((v, i) => (typeof v === 'string' ? C(v) : v)));
export function palette(el) {
  let i = 0;
  while (i < KEYS.length - 2 && el > KEYS[i + 1][0]) i++;
  const a = KEYS[i],
    b = KEYS[i + 1],
    t = clamp((el - a[0]) / (b[0] - a[0]));
  return a.map((v, j) => (v.isColor ? v.clone().lerp(b[j], t) : mix(v, b[j], t)));
}
