(()=>{var Pi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ar={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Nu=0,gf=1,Uu=2;var Nr=1,Fu=2,Ua=3,or=0,Jn=1,Fn=2,zs=0,Fa=1,Ur=2,xf=3,vf=4,Ou=5;var Fr=100,ku=101,Bu=102,zu=103,Gu=104,Vu=200,Hu=201,Wu=202,Xu=203,yf=204,_f=205,qu=206,$u=207,Yu=208,Zu=209,Ku=210,ju=211,Ju=212,Qu=213,tp=214,pc=0,mc=1,gc=2,Ma=3,xc=4,vc=5,yc=6,_c=7,Mf=0,ep=1,np=2,xs=0,Ko=1,jo=2,Jo=3,Qo=4,tl=5,el=6,Or=7;var wf=300,Gs=301,lr=302,nl=303,il=304,Mc=1e3,cs=1001,wc=1002,hn=1003,Kc=1004;var Sf=1005;var Kn=1006,ip=1007;var kr=1008;var mi=1009,bf=1010,Tf=1011,Oa=1012,jc=1013,Ji=1014,ui=1015,Qn=1016,Jc=1017,Qc=1018,Br=1020,Af=35902,sl=35899,Ef=1021,rl=1022,Qi=1023,fs=1026,vs=1027,ka=1028,t0=1029,cr=1030,e0=1031;var n0=1033,al=33776,ol=33777,ll=33778,cl=33779,i0=35840,s0=35841,r0=35842,a0=35843,o0=36196,l0=37492,c0=37496,h0=37488,f0=37489,hl=37490,d0=37491,u0=37808,p0=37809,m0=37810,g0=37811,x0=37812,v0=37813,y0=37814,_0=37815,M0=37816,w0=37817,S0=37818,b0=37819,T0=37820,A0=37821,E0=36492,C0=36494,R0=36495,P0=36283,I0=36284,fl=36285,L0=36286;var _o=2300,Sc=2301,dc=2302,ef=2303,nf=2400,sf=2401,rf=2402;var sp=3200;var D0=0,rp=1,Vs="",hi="srgb",Mo="srgb-linear",wo="linear",He="srgb";var uc=7680;var ap=519,op=512,lp=513,cp=514,Cf=515,hp=516,fp=517,Rf=518,Pf=519,dp=35044;var If="300 es",Ui=2e3,wa=2001;function Kg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var jg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(jg.Float16Array=Float16Array);function Jg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function So(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function up(){let n=So("canvas");return n.style.display="block",n}var Xd={},Sa=null;function Lf(...n){let t="THREE."+n.shift();Sa?Sa("log",t,...n):console.log(t,...n)}function pp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function oe(...n){n=pp(n);let t="THREE."+n.shift();if(Sa)Sa("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ce(...n){n=pp(n);let t="THREE."+n.shift();if(Sa)Sa("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function hs(...n){let t=n.join(" ");t in Xd||(Xd[t]=!0,oe(...n))}function mp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var gp={[pc]:pc,[gc]:yc,[xc]:xc,[Ma]:vc,[mc]:mc,[yc]:gc,[_c]:_c,[vc]:Ma},Zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qd=1234567,go=Math.PI/180,ba=180/Math.PI;function zr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(si[n&255]+si[n>>8&255]+si[n>>16&255]+si[n>>24&255]+"-"+si[t&255]+si[t>>8&255]+"-"+si[t>>16&15|64]+si[t>>24&255]+"-"+si[e&63|128]+si[e>>8&255]+"-"+si[e>>16&255]+si[e>>24&255]+si[i&255]+si[i>>8&255]+si[i>>16&255]+si[i>>24&255]).toLowerCase()}function Se(n,t,e){return Math.max(t,Math.min(e,n))}function Df(n,t){return(n%t+t)%t}function Qg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function t2(n,t,e){return n!==t?(e-n)/(t-n):0}function xo(n,t,e){return(1-e)*n+e*t}function e2(n,t,e,i){return xo(n,t,1-Math.exp(-e*i))}function n2(n,t=1){return t-Math.abs(Df(n,t*2)-t)}function i2(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function s2(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function r2(n,t){return n+Math.floor(Math.random()*(t-n+1))}function a2(n,t){return n+Math.random()*(t-n)}function o2(n){return n*(.5-Math.random())}function l2(n){n!==void 0&&(qd=n);let t=qd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function c2(n){return n*go}function h2(n){return n*ba}function f2(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function d2(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function dl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function u2(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),f=a((t-i)/2),u=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*d,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*u,o*c);break;case"YXY":n.set(l*u,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*u,o*h,o*c);break;default:oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Nf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function vp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Nf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Uf={DEG2RAD:go,RAD2DEG:ba,generateUUID:zr,clamp:Se,euclideanModulo:Df,mapLinear:Qg,inverseLerp:t2,lerp:xo,damp:e2,pingpong:n2,smoothstep:i2,smootherstep:s2,randInt:r2,randFloat:a2,randFloatSpread:o2,seededRandom:l2,degToRad:c2,radToDeg:h2,isPowerOfTwo:f2,ceilPowerOfTwo:d2,floorPowerOfTwo:dl,setQuaternionFromProperEuler:u2,normalize:vp,denormalize:xp},it=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],f=r[a+0],u=r[a+1],g=r[a+2],v=r[a+3];if(d!==v||l!==f||c!==u||h!==g){let m=l*f+c*u+h*g+d*v;m<0&&(f=-f,u=-u,g=-g,v=-v,m=-m);let p=1-o;if(m<.9995){let x=Math.acos(m),_=Math.sin(x);p=Math.sin(p*x)/_,o=Math.sin(o*x)/_,l=l*p+f*o,c=c*p+u*o,h=h*p+g*o,d=d*p+v*o}else{l=l*p+f*o,c=c*p+u*o,h=h*p+g*o,d=d*p+v*o;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*u-c*f,t[e+1]=l*g+h*f+c*d-o*u,t[e+2]=c*g+h*u+o*f-l*d,t[e+3]=h*g-o*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),f=l(i/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"YZX":this._x=f*h*d+c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d-f*u*g;break;case"XZY":this._x=f*h*d-c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d+f*u*g;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(i>o&&i>d){let u=2*Math.sqrt(1+i-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-i-d);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($d.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($d.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Rh.copy(this).projectOnVector(t),this.sub(Rh)}reflect(t){return this.sub(Rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rh=new R,$d=new Nn,ue=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],g=i[8],v=s[0],m=s[3],p=s[6],x=s[1],_=s[4],M=s[7],S=s[2],w=s[5],y=s[8];return r[0]=a*v+o*x+l*S,r[3]=a*m+o*_+l*w,r[6]=a*p+o*M+l*y,r[1]=c*v+h*x+d*S,r[4]=c*m+h*_+d*w,r[7]=c*p+h*M+d*y,r[2]=f*v+u*x+g*S,r[5]=f*m+u*_+g*w,r[8]=f*p+u*M+g*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,u=c*r-a*l,g=e*d+i*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=d*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=u*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return hs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ph.makeScale(t,e)),this}rotate(t){return hs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ph.makeRotation(-t)),this}translate(t,e){return hs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ph.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ph=new ue,Yd=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zd=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function p2(){let n={enabled:!0,workingColorSpace:Mo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===He&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===He&&(s.r=_a(s.r),s.g=_a(s.g),s.b=_a(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vs?wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Mo]:{primaries:t,whitePoint:i,transfer:wo,toXYZ:Yd,fromXYZ:Zd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:t,whitePoint:i,transfer:He,toXYZ:Yd,fromXYZ:Zd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}}),n}var Le=p2();function Ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function _a(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var aa,bc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{aa===void 0&&(aa=So("canvas")),aa.width=t.width,aa.height=t.height;let s=aa.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=aa}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=So("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ls(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ls(e[i]/255)*255):e[i]=Ls(e[i]);return{data:e,width:t.width,height:t.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},m2=0,Ta=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:m2++}),this.uuid=zr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ih(s[a].image)):r.push(Ih(s[a]))}else r=Ih(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ih(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}var g2=0,Lh=new R,fi=class n extends Zi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=cs,s=cs,r=Kn,a=kr,o=Qi,l=mi,c=n.DEFAULT_ANISOTROPY,h=Vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:g2++}),this.uuid=zr(),this.name="",this.source=new Ta(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lh).x}get height(){return this.source.getSize(Lh).y}get depth(){return this.source.getSize(Lh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){oe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mc:t.x=t.x-Math.floor(t.x);break;case cs:t.x=t.x<0?0:1;break;case wc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mc:t.y=t.y-Math.floor(t.y);break;case cs:t.y=t.y<0?0:1;break;case wc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fi.DEFAULT_IMAGE=null;fi.DEFAULT_MAPPING=wf;fi.DEFAULT_ANISOTROPY=1;var rn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Se(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,M=(u+1)/2,S=(p+1)/2,w=(h+f)/4,y=(d+v)/4,b=(g+m)/4;return _>M&&_>S?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=w/i,r=y/i):M>S?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=b/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=y/r,s=b/r),this.set(i,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-v)/x,this.z=(f-h)/x,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tc=class extends Zi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new rn(0,0,t,e),this.scissorTest=!1,this.viewport=new rn(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new fi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ta(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends Tc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},bo=class extends fi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ac=class extends fi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ce=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,d,f,u,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,f,u,g,v,m)}set(t,e,i,s,r,a,o,l,c,h,d,f,u,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/oa.setFromMatrixColumn(t,0).length(),r=1/oa.setFromMatrixColumn(t,1).length(),a=1/oa.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,u=a*d,g=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+u*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,g=c*h,v=c*d;e[0]=f+v*o,e[4]=g*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-g,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,g=c*h,v=c*d;e[0]=f-v*o,e[4]=-a*d,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,u=a*d,g=o*h,v=o*d;e[0]=l*h,e[4]=g*c-u,e[8]=f*c+v,e[1]=l*d,e[5]=v*c+f,e[9]=u*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,u=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-f*d,e[8]=g*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+g,e[10]=f-v*d}else if(t.order==="XZY"){let f=a*l,u=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+v,e[5]=a*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=o*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(x2,t,v2)}lookAt(t,e,i){let s=this.elements;return bi.subVectors(t,e),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),Zs.crossVectors(i,bi),Zs.lengthSq()===0&&(Math.abs(i.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),Zs.crossVectors(i,bi)),Zs.normalize(),Nl.crossVectors(bi,Zs),s[0]=Zs.x,s[4]=Nl.x,s[8]=bi.x,s[1]=Zs.y,s[5]=Nl.y,s[9]=bi.y,s[2]=Zs.z,s[6]=Nl.z,s[10]=bi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],g=i[2],v=i[6],m=i[10],p=i[14],x=i[3],_=i[7],M=i[11],S=i[15],w=s[0],y=s[4],b=s[8],L=s[12],C=s[1],U=s[5],k=s[9],I=s[13],F=s[2],G=s[6],H=s[10],V=s[14],Z=s[3],W=s[7],tt=s[11],dt=s[15];return r[0]=a*w+o*C+l*F+c*Z,r[4]=a*y+o*U+l*G+c*W,r[8]=a*b+o*k+l*H+c*tt,r[12]=a*L+o*I+l*V+c*dt,r[1]=h*w+d*C+f*F+u*Z,r[5]=h*y+d*U+f*G+u*W,r[9]=h*b+d*k+f*H+u*tt,r[13]=h*L+d*I+f*V+u*dt,r[2]=g*w+v*C+m*F+p*Z,r[6]=g*y+v*U+m*G+p*W,r[10]=g*b+v*k+m*H+p*tt,r[14]=g*L+v*I+m*V+p*dt,r[3]=x*w+_*C+M*F+S*Z,r[7]=x*y+_*U+M*G+S*W,r[11]=x*b+_*k+M*H+S*tt,r[15]=x*L+_*I+M*V+S*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],g=t[3],v=t[7],m=t[11],p=t[15],x=l*u-c*f,_=o*u-c*d,M=o*f-l*d,S=a*u-c*h,w=a*f-l*h,y=a*d-o*h;return e*(v*x-m*_+p*M)-i*(g*x-m*S+p*w)+s*(g*_-v*S+p*y)-r*(g*M-v*w+m*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],g=t[12],v=t[13],m=t[14],p=t[15],x=e*o-i*a,_=e*l-s*a,M=e*c-r*a,S=i*l-s*o,w=i*c-r*o,y=s*c-r*l,b=h*v-d*g,L=h*m-f*g,C=h*p-u*g,U=d*m-f*v,k=d*p-u*v,I=f*p-u*m,F=x*I-_*k+M*U+S*C-w*L+y*b;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/F;return t[0]=(o*I-l*k+c*U)*G,t[1]=(s*k-i*I-r*U)*G,t[2]=(v*y-m*w+p*S)*G,t[3]=(f*w-d*y-u*S)*G,t[4]=(l*C-a*I-c*L)*G,t[5]=(e*I-s*C+r*L)*G,t[6]=(m*M-g*y-p*_)*G,t[7]=(h*y-f*M+u*_)*G,t[8]=(a*k-o*C+c*b)*G,t[9]=(i*C-e*k-r*b)*G,t[10]=(g*w-v*M+p*x)*G,t[11]=(d*M-h*w-u*x)*G,t[12]=(o*L-a*U-l*b)*G,t[13]=(e*U-i*L+s*b)*G,t[14]=(v*_-g*S-m*x)*G,t[15]=(h*S-d*_+f*x)*G,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,u=r*h,g=r*d,v=a*h,m=a*d,p=o*d,x=l*c,_=l*h,M=l*d,S=i.x,w=i.y,y=i.z;return s[0]=(1-(v+p))*S,s[1]=(u+M)*S,s[2]=(g-_)*S,s[3]=0,s[4]=(u-M)*w,s[5]=(1-(f+p))*w,s[6]=(m+x)*w,s[7]=0,s[8]=(g+_)*y,s[9]=(m-x)*y,s[10]=(1-(f+v))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=oa.set(s[0],s[1],s[2]).length(),o=oa.set(s[4],s[5],s[6]).length(),l=oa.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Xi.copy(this);let c=1/a,h=1/o,d=1/l;return Xi.elements[0]*=c,Xi.elements[1]*=c,Xi.elements[2]*=c,Xi.elements[4]*=h,Xi.elements[5]*=h,Xi.elements[6]*=h,Xi.elements[8]*=d,Xi.elements[9]*=d,Xi.elements[10]*=d,e.setFromRotationMatrix(Xi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Ui,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===Ui)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===wa)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ui,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),f=-(e+t)/(e-t),u=-(i+s)/(i-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===Ui)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===wa)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},oa=new R,Xi=new Ce,x2=new R(0,0,0),v2=new R(1,1,1),Zs=new R,Nl=new R,bi=new R,Kd=new Ce,jd=new Nn,di=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Kd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jd.setFromEuler(this),this.setFromQuaternion(jd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var Aa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},y2=0,Jd=new R,la=new Nn,Es=new Ce,Ul=new R,oo=new R,_2=new R,M2=new Nn,Qd=new R(1,0,0),tu=new R(0,1,0),eu=new R(0,0,1),nu={type:"added"},w2={type:"removed"},ca={type:"childadded",child:null},Dh={type:"childremoved",child:null},Nh=!0,Uh=!0,Hn=class n extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y2++}),this.uuid=zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new R,e=new di,i=new Nn,s=new R(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new ue}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=Nh,this.matrixWorldAutoUpdate=Uh,this.matrixWorldNeedsUpdate=!1,this.layers=new Aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return la.setFromAxisAngle(t,e),this.quaternion.multiply(la),this}rotateOnWorldAxis(t,e){return la.setFromAxisAngle(t,e),this.quaternion.premultiply(la),this}rotateX(t){return this.rotateOnAxis(Qd,t)}rotateY(t){return this.rotateOnAxis(tu,t)}rotateZ(t){return this.rotateOnAxis(eu,t)}translateOnAxis(t,e){return Jd.copy(t).applyQuaternion(this.quaternion),this.position.add(Jd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qd,t)}translateY(t){return this.translateOnAxis(tu,t)}translateZ(t){return this.translateOnAxis(eu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Es.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ul.copy(t):Ul.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Es.lookAt(oo,Ul,this.up):Es.lookAt(Ul,oo,this.up),this.quaternion.setFromRotationMatrix(Es),s&&(Es.extractRotation(s.matrixWorld),la.setFromRotationMatrix(Es),this.quaternion.premultiply(la.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nu),ca.child=t,this.dispatchEvent(ca),ca.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(w2),Dh.child=t,this.dispatchEvent(Dh),Dh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Es.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Es.multiply(t.parent.matrixWorld)),t.applyMatrix4(Es),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nu),ca.child=t,this.dispatchEvent(ca),ca.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,t,_2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,M2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){hs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){hs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uh=t}};Hn.DEFAULT_UP=new R(0,1,0);var nn=class extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},S2={type:"move"},Ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(S2)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new nn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},wr={h:0,s:0,l:0};function Fh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var kt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Le.workingColorSpace){return this.r=t,this.g=e,this.b=i,Le.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Le.workingColorSpace){if(t=Df(t,1),e=Se(e,0,1),i=Se(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Fh(a,r,t+1/3),this.g=Fh(a,r,t),this.b=Fh(a,r,t-1/3)}return Le.colorSpaceToWorking(this,s),this}setStyle(t,e=hi){function i(r){r!==void 0&&parseFloat(r)<1&&oe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:oe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hi){let i=yp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}copyLinearToSRGB(t){return this.r=_a(t.r),this.g=_a(t.g),this.b=_a(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hi){return Le.workingToColorSpace(ri.copy(this),t),Math.round(Se(ri.r*255,0,255))*65536+Math.round(Se(ri.g*255,0,255))*256+Math.round(Se(ri.b*255,0,255))}getHexString(t=hi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.workingToColorSpace(ri.copy(this),e);let i=ri.r,s=ri.g,r=ri.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Le.workingColorSpace){return Le.workingToColorSpace(ri.copy(this),e),t.r=ri.r,t.g=ri.g,t.b=ri.b,t}getStyle(t=hi){Le.workingToColorSpace(ri.copy(this),t);let e=ri.r,i=ri.g,s=ri.b;return t!==hi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(wr),qi.s===0&&(qi.h=wr.h),wr.s===0&&(wr.h=qi.h);let i=xo(qi.h,wr.h,e),s=xo(qi.s,wr.s,e),r=xo(qi.l,wr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ri=new kt;kt.NAMES=yp;var Cr=class extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$i=new R,Cs=new R,Oh=new R,Rs=new R,ha=new R,fa=new R,iu=new R,kh=new R,Bh=new R,zh=new R,Gh=new rn,Vh=new rn,Hh=new rn,To=class n{constructor(t=new R,e=new R,i=new R){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),$i.subVectors(t,e),s.cross($i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){$i.subVectors(s,e),Cs.subVectors(i,e),Oh.subVectors(t,e);let a=$i.dot($i),o=$i.dot(Cs),l=$i.dot(Oh),c=Cs.dot(Cs),h=Cs.dot(Oh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-u-g,g,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Rs)===null?!1:Rs.x>=0&&Rs.y>=0&&Rs.x+Rs.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Rs.x),l.addScaledVector(a,Rs.y),l.addScaledVector(o,Rs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Gh.setScalar(0),Vh.setScalar(0),Hh.setScalar(0),Gh.fromBufferAttribute(t,e),Vh.fromBufferAttribute(t,i),Hh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Gh,r.x),a.addScaledVector(Vh,r.y),a.addScaledVector(Hh,r.z),a}static isFrontFacing(t,e,i,s){return $i.subVectors(i,e),Cs.subVectors(t,e),$i.cross(Cs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $i.subVectors(this.c,this.b),Cs.subVectors(this.a,this.b),$i.cross(Cs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;ha.subVectors(s,i),fa.subVectors(r,i),kh.subVectors(t,i);let l=ha.dot(kh),c=fa.dot(kh);if(l<=0&&c<=0)return e.copy(i);Bh.subVectors(t,s);let h=ha.dot(Bh),d=fa.dot(Bh);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(ha,a);zh.subVectors(t,r);let u=ha.dot(zh),g=fa.dot(zh);if(g>=0&&u<=g)return e.copy(r);let v=u*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(fa,o);let m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return iu.subVectors(r,s),o=(d-h)/(d-h+(u-g)),e.copy(s).addScaledVector(iu,o);let p=1/(m+v+f);return a=v*p,o=f*p,e.copy(i).addScaledVector(ha,a).addScaledVector(fa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ds=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Yi):Yi.fromBufferAttribute(r,a),Yi.applyMatrix4(t.matrixWorld),this.expandByPoint(Yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fl.copy(i.boundingBox)),Fl.applyMatrix4(t.matrixWorld),this.union(Fl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Yi),Yi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(lo),Ol.subVectors(this.max,lo),da.subVectors(t.a,lo),ua.subVectors(t.b,lo),pa.subVectors(t.c,lo),!Wh(b2,da,ua,pa,Ol)))return!1;Ks.subVectors(ua,da),js.subVectors(pa,ua),Sr.subVectors(da,pa);let e=[0,-Ks.z,Ks.y,0,-js.z,js.y,0,-Sr.z,Sr.y,Ks.z,0,-Ks.x,js.z,0,-js.x,Sr.z,0,-Sr.x,-Ks.y,Ks.x,0,-js.y,js.x,0,-Sr.y,Sr.x,0];return Wh(e,da,ua,pa,Ol)?(kl.crossVectors(Ks,js),e=[kl.x,kl.y,kl.z],Wh(e,da,ua,pa,Ol)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ps),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ps=[new R,new R,new R,new R,new R,new R,new R,new R],Yi=new R,Fl=new ds,da=new R,ua=new R,pa=new R,Ks=new R,js=new R,Sr=new R,lo=new R,Ol=new R,kl=new R,br=new R,b2=[1,0,0,0,1,0,0,0,1];function Wh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){br.fromArray(n,r);let o=s.x*Math.abs(br.x)+s.y*Math.abs(br.y)+s.z*Math.abs(br.z),l=t.dot(br),c=e.dot(br),h=i.dot(br);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var En=new R,Bl=new it,T2=0,sn=class extends Zi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T2++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=dp,this.updateRanges=[],this.gpuType=ui,this.version=0,this._normalizationScale=t!==void 0?Nf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Bl.fromBufferAttribute(this,e),Bl.applyMatrix3(t),this.setXY(e,Bl.x,Bl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)En.fromBufferAttribute(this,e),En.applyMatrix3(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vp(t,this.array)}};var Ao=class extends sn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Eo=class extends sn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var qt=class extends sn{constructor(t,e,i){super(new Float32Array(t),e,i)}},A2=new ds,co=new R,Xh=new R,us=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):A2.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;co.subVectors(t,this.center);let e=co.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(co,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(co.copy(t.center).add(Xh)),this.expandByPoint(co.copy(t.center).sub(Xh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},E2=0,Ni=new Ce,qh=new Hn,ma=new R,Ti=new ds,ho=new ds,os=new R,zl=new R,Gl=new R,ye=class n extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E2++}),this.uuid=zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kg(t)?Eo:Ao)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ue().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ni.makeRotationFromQuaternion(t),this.applyMatrix4(Ni),this}rotateX(t){return Ni.makeRotationX(t),this.applyMatrix4(Ni),this}rotateY(t){return Ni.makeRotationY(t),this.applyMatrix4(Ni),this}rotateZ(t){return Ni.makeRotationZ(t),this.applyMatrix4(Ni),this}translate(t,e,i){return Ni.makeTranslation(t,e,i),this.applyMatrix4(Ni),this}scale(t,e,i){return Ni.makeScale(t,e,i),this.applyMatrix4(Ni),this}lookAt(t){return qh.lookAt(t),qh.updateMatrix(),this.applyMatrix4(qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ma).negate(),this.translate(ma.x,ma.y,ma.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ti.setFromBufferAttribute(r),this.morphTargetsRelative?(zl.addVectors(this.boundingBox.min,Ti.min),Gl.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(zl),this.boundingBox.expandByPoint(Gl)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let i=this.boundingSphere.center;if(Ti.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ho.setFromBufferAttribute(o),this.morphTargetsRelative?(zl.addVectors(Ti.min,ho.min),Gl.addVectors(Ti.max,ho.max),Ti.expandByPoint(zl),Ti.expandByPoint(Gl)):(Ti.expandByPoint(ho.min),Ti.expandByPoint(ho.max))}Ti.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)os.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(os));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)os.fromBufferAttribute(o,c),l&&(ma.fromBufferAttribute(t,c),os.add(ma)),s=Math.max(s,i.distanceToSquared(os))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new sn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new R,l[L]=new R;let h=new R,d=new R,f=new R,u=new it,g=new it,v=new it,m=new R,p=new R;function x(L,C,U){c[L]=c[C]=c[U]=1,h.fromBufferAttribute(i,L),d.fromBufferAttribute(i,C),f.fromBufferAttribute(i,U),u.fromBufferAttribute(r,L),g.fromBufferAttribute(r,C),v.fromBufferAttribute(r,U),d.sub(h),f.sub(h),g.sub(u),v.sub(u);let k=1/(g.x*v.y-v.x*g.y);isFinite(k)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(k),p.copy(f).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(k),o[L].add(m),o[C].add(m),o[U].add(m),l[L].add(p),l[C].add(p),l[U].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let L=0,C=_.length;L<C;++L){let U=_[L],k=U.start,I=U.count;for(let F=k,G=Math.min(t.count,k+I);F<G;F+=3)x(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let M=new R,S=new R,w=new R,y=new R;function b(L){w.fromBufferAttribute(s,L),y.copy(w);let C=o[L];M.copy(C),M.sub(w.multiplyScalar(w.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(y.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(y,M).normalize()),S.crossVectors(y,C);let k=S.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,k)}for(let L=0,C=i.count;L<C;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,d=new R;if(t)for(let f=0,u=t.count;f<u;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)os.fromBufferAttribute(t,e),os.normalize(),t.setXYZ(e,os.x,os.y,os.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),u=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?u=l[v]*o.data.stride+o.offset:u=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[u++]}return new sn(f,h,d)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $h=new R,C2=new R,R2=new ue,Ai=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=$h.subVectors(i,e).cross(C2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta($h),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||R2.getNormalMatrix(t),s=this.coplanarPoint($h).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},P2=0,ps=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P2++}),this.uuid=zr(),this.name="",this.type="Material",this.blending=Fa,this.side=or,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yf,this.blendDst=_f,this.blendEquation=Fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Ma,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ap,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uc,this.stencilZFail=uc,this.stencilZPass=uc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){oe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ai().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new it().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Is=new R,Yh=new R,Vl=new R,Hl=new R,Ds=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Is.copy(this.origin).addScaledVector(this.direction,e),Is.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Yh.copy(t).add(e).multiplyScalar(.5),Vl.copy(e).sub(t).normalize(),Hl.copy(this.origin).sub(Yh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Vl),o=Hl.dot(this.direction),l=-Hl.dot(Vl),c=Hl.lengthSq(),h=Math.abs(1-a*a),d,f,u,g;if(h>0)if(d=a*l-o,f=a*o-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let v=1/h;d*=v,f*=v,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Yh).addScaledVector(Vl,f),u}intersectSphere(t,e){if(t.radius<0)return null;Is.subVectors(t.center,this.origin);let i=Is.dot(this.direction),s=Is.dot(Is)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Is)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,u=t.z-a.z,g=e.x-a.x,v=e.y-a.y,m=e.z-a.z,p=i.x-a.x,x=i.y-a.y,_=i.z-a.z,M=Math.abs(l),S=Math.abs(c),w=Math.abs(h),y,b,L,C,U,k,I,F,G,H,V,Z;if(M>=S&&M>=w?(L=l,k=d,G=g,Z=p,l>=0?(y=c,b=h,C=f,U=u,I=v,F=m,H=x,V=_):(y=h,b=c,C=u,U=f,I=m,F=v,H=_,V=x)):S>=w?(L=c,k=f,G=v,Z=x,c>=0?(y=h,b=l,C=u,U=d,I=m,F=g,H=_,V=p):(y=l,b=h,C=d,U=u,I=g,F=m,H=p,V=_)):(L=h,k=u,G=m,Z=_,h>=0?(y=l,b=c,C=d,U=f,I=g,F=v,H=p,V=x):(y=c,b=l,C=f,U=d,I=v,F=g,H=x,V=p)),L===0)return null;let W=y/L,tt=b/L,dt=1/L,nt=C-W*k,Ft=U-tt*k,j=I-W*G,pt=F-tt*G,Ot=H-W*Z,te=V-tt*Z,St=Ot*pt-te*j,zt=nt*te-Ft*Ot,ke=j*Ft-pt*nt;if(s){if(St<0||zt<0||ke<0)return null}else if((St<0||zt<0||ke<0)&&(St>0||zt>0||ke>0))return null;let $t=St+zt+ke;if($t===0)return null;let he=dt*(St*k+zt*G+ke*Z);return($t>0?he<0:he>0)?null:this.at(he/$t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ei=class extends ps{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Mf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},su=new Ce,Tr=new Ds,Wl=new us,ru=new R,Xl=new R,ql=new R,$l=new R,au=new R,ou=new R,lu=new R,Yl=new it,Zl=new it,Kl=new it,Zh=new rn,jl=new rn,cu=new R,Jl=new R,we=class extends Hn{constructor(t=new ye,e=new Ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){jl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Zh.fromBufferAttribute(a[c],e),o?jl.addScaledVector(Zh,d):jl.addScaledVector(Zh.sub(i),d))}i.add(jl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wl.copy(i.boundingSphere),Wl.applyMatrix4(r),Tr.copy(t.ray).recast(t.near),!(Wl.containsPoint(Tr.origin)===!1&&(Tr.intersectSphere(Wl,ru)===null||Tr.origin.distanceToSquared(ru)>(t.far-t.near)**2))&&(su.copy(r).invert(),Tr.copy(t.ray).applyMatrix4(su),!(i.boundingBox!==null&&Tr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Tr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,u.start),_=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let M=x,S=_;M<S;M+=3){let w=o.getX(M),y=o.getX(M+1),b=o.getX(M+2);s=Ql(this,p,t,i,c,h,d,w,y,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let m=g,p=v;m<p;m+=3){let x=o.getX(m),_=o.getX(m+1),M=o.getX(m+2);s=Ql(this,a,t,i,c,h,d,x,_,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,u.start),_=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let M=x,S=_;M<S;M+=3){let w=M,y=M+1,b=M+2;s=Ql(this,p,t,i,c,h,d,w,y,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let m=g,p=v;m<p;m+=3){let x=m,_=m+1,M=m+2;s=Ql(this,a,t,i,c,h,d,x,_,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function I2(n,t,e,i,s,r,a,o){let l;if(t.side===Jn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===or,o),l===null)return null;Jl.copy(o),Jl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Jl);return c<e.near||c>e.far?null:{distance:c,point:Jl.clone(),object:n}}function Ql(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Xl),n.getVertexAttribute("position",l,ql),n.getVertexAttribute("position",c,$l);let h=I2(n,t,e,i,Xl,ql,$l,cu);if(h){let d=new R;To.getBarycoord(cu,Xl,ql,$l,d),s&&(n.getVertexAttribute("uv",o,Yl),n.getVertexAttribute("uv",l,Zl),n.getVertexAttribute("uv",c,Kl),h.uv=new it().addScaledVector(Yl,d.x).addScaledVector(Zl,d.y).addScaledVector(Kl,d.z)),r&&(n.getVertexAttribute("uv1",o,Yl),n.getVertexAttribute("uv1",l,Zl),n.getVertexAttribute("uv1",c,Kl),h.uv1=new it().addScaledVector(Yl,d.x).addScaledVector(Zl,d.y).addScaledVector(Kl,d.z)),a&&(n.getVertexAttribute("normal",o,au),n.getVertexAttribute("normal",l,ou),n.getVertexAttribute("normal",c,lu),h.normal=new R().addScaledVector(au,d.x).addScaledVector(ou,d.y).addScaledVector(lu,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new R,materialIndex:0};To.getNormal(Xl,ql,$l,f.normal),h.face=f,h.barycoord=d}return h}var Rr=class extends fi{constructor(t=null,e=1,i=1,s,r,a,o,l,c=hn,h=hn,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ms=class extends sn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ga=new Ce,hu=new Ce,tc=[],fu=new ds,L2=new Ce,fo=new we,uo=new us,Qs=class extends we{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ms(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,L2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ds),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ga),fu.copy(t.boundingBox).applyMatrix4(ga),this.boundingBox.union(fu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new us),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ga),uo.copy(t.boundingSphere).applyMatrix4(ga),this.boundingSphere.union(uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(fo.geometry=this.geometry,fo.material=this.material,fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(i),t.ray.intersectsSphere(uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ga),hu.multiplyMatrices(i,ga),fo.matrixWorld=hu,fo.raycast(t,tc);for(let a=0,o=tc.length;a<o;a++){let l=tc[a];l.instanceId=r,l.object=this,e.push(l)}tc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Rr(new Float32Array(s*this.count),s,this.count,ka,ui));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ar=new us,D2=new it(.5,.5),ec=new R,tr=class{constructor(t=new Ai,e=new Ai,i=new Ai,s=new Ai,r=new Ai,a=new Ai){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ui,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],g=r[8],v=r[9],m=r[10],p=r[11],x=r[12],_=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-a,u-h,p-g,S-x).normalize(),s[1].setComponents(c+a,u+h,p+g,S+x).normalize(),s[2].setComponents(c+o,u+d,p+v,S+_).normalize(),s[3].setComponents(c-o,u-d,p-v,S-_).normalize(),i)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,u-f,p-m,S-M).normalize();else if(s[4].setComponents(c-l,u-f,p-m,S-M).normalize(),e===Ui)s[5].setComponents(c+l,u+f,p+m,S+M).normalize();else if(e===wa)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ar.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ar)}intersectsSprite(t){Ar.center.set(0,0,0);let e=D2.distanceTo(t.center);return Ar.radius=.7071067811865476+e,Ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ar)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ec.x=s.normal.x>0?t.max.x:t.min.x,ec.y=s.normal.y>0?t.max.y:t.min.y,ec.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ec)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},du=new Ce,Ec=class n{constructor(){this.coordinateSystem=Ui,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];du.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new tr),i[s].setFromProjectionMatrix(du,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new tr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ns=class extends ps{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Cc=new R,Rc=new R,uu=new Ce,po=new Ds,nc=new us,Kh=new R,pu=new R,Us=class extends Hn{constructor(t=new ye,e=new Ns){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Cc.fromBufferAttribute(e,s-1),Rc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Cc.distanceTo(Rc);t.setAttribute("lineDistance",new qt(i,1))}else oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),nc.copy(i.boundingSphere),nc.applyMatrix4(s),nc.radius+=r,t.ray.intersectsSphere(nc)===!1)return;uu.copy(s).invert(),po.copy(t.ray).applyMatrix4(uu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let u=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=u,m=g-1;v<m;v+=c){let p=h.getX(v),x=h.getX(v+1),_=ic(this,t,po,l,p,x,v);_&&e.push(_)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(u),p=ic(this,t,po,l,v,m,g-1);p&&e.push(p)}}else{let u=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=u,m=g-1;v<m;v+=c){let p=ic(this,t,po,l,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){let v=ic(this,t,po,l,g-1,u,g-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ic(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(Cc.fromBufferAttribute(o,s),Rc.fromBufferAttribute(o,r),e.distanceSqToSegment(Cc,Rc,Kh,pu)>i)return;Kh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Kh);if(!(c<t.near||c>t.far))return{distance:c,point:pu.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var mu=new R,gu=new R,Co=class extends Us{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)mu.fromBufferAttribute(e,s),gu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+mu.distanceTo(gu);t.setAttribute("lineDistance",new qt(i,1))}else oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ro=class extends Us{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Pc=class extends ps{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xu=new Ce,af=new Ds,sc=new us,rc=new R,Po=class extends Hn{constructor(t=new ye,e=new Pc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sc.copy(i.boundingSphere),sc.applyMatrix4(s),sc.radius+=r,t.ray.intersectsSphere(sc)===!1)return;xu.copy(s).invert(),af.copy(t.ray).applyMatrix4(xu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let g=f,v=u;g<v;g++){let m=c.getX(g);rc.fromBufferAttribute(d,m),vu(rc,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let g=f,v=u;g<v;g++)rc.fromBufferAttribute(d,g),vu(rc,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vu(n,t,e,i,s,r,a){let o=af.distanceSqToPoint(n);if(o<e){let l=new R;af.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Io=class extends fi{constructor(t=[],e=Gs,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Lo=class extends fi{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fs=class extends fi{constructor(t,e,i=Ji,s,r,a,o=hn,l=hn,c,h=fs,d=1){if(h!==fs&&h!==vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ta(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Do=class extends Fs{constructor(t,e=Ji,i=Gs,s,r,a=hn,o=hn,l,c=fs){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},No=class extends fi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},gn=class n extends ye{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(d,2));function g(v,m,p,x,_,M,S,w,y,b,L){let C=M/y,U=S/b,k=M/2,I=S/2,F=w/2,G=y+1,H=b+1,V=0,Z=0,W=new R;for(let tt=0;tt<H;tt++){let dt=tt*U-I;for(let nt=0;nt<G;nt++){let Ft=nt*C-k;W[v]=Ft*x,W[m]=dt*_,W[p]=F,c.push(W.x,W.y,W.z),W[v]=0,W[m]=0,W[p]=w>0?1:-1,h.push(W.x,W.y,W.z),d.push(nt/y),d.push(1-tt/b),V+=1}}for(let tt=0;tt<b;tt++)for(let dt=0;dt<y;dt++){let nt=f+dt+G*tt,Ft=f+dt+G*(tt+1),j=f+(dt+1)+G*(tt+1),pt=f+(dt+1)+G*tt;l.push(nt,Ft,pt),l.push(Ft,j,pt),Z+=6}o.addGroup(u,Z,L),u+=Z,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ki=class n extends ye{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,u=2*d+f,g=i*2+r,v=s+1,m=new R,p=new R;for(let x=0;x<=g;x++){let _=0,M=0,S=0,w=0;if(x<=i){let L=x/i,C=L*Math.PI/2;M=-h-t*Math.cos(C),S=t*Math.sin(C),w=-t*Math.cos(C),_=L*d}else if(x<=i+r){let L=(x-i)/r;M=-h+L*e,S=t,w=0,_=d+L*f}else{let L=(x-i-r)/i,C=L*Math.PI/2;M=h+t*Math.sin(C),S=t*Math.cos(C),w=t*Math.sin(C),_=d+f+L*d}let y=Math.max(0,Math.min(1,_/u)),b=0;x===0?b=-.5/s:x===g&&(b=.5/s);for(let L=0;L<=s;L++){let C=L/s,U=C*Math.PI*2,k=Math.sin(U),I=Math.cos(U);p.x=-S*I,p.y=M,p.z=S*k,o.push(p.x,p.y,p.z),m.set(-S*I,w,S*k),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+b,y)}if(x>0){let L=(x-1)*v;for(let C=0;C<s;C++){let U=L+C,k=L+C+1,I=x*v+C,F=x*v+C+1;a.push(U,k,I),a.push(k,F,I)}}}this.setIndex(a),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},pi=class n extends ye{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new R,h=new it;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=i+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(o,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Dt=class n extends ye{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],g=0,v=[],m=i/2,p=0;x(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new qt(d,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(u,2));function x(){let M=new R,S=new R,w=0,y=(e-t)/i;for(let b=0;b<=r;b++){let L=[],C=b/r,U=C*(e-t)+t;for(let k=0;k<=s;k++){let I=k/s,F=I*l+o,G=Math.sin(F),H=Math.cos(F);S.x=U*G,S.y=-C*i+m,S.z=U*H,d.push(S.x,S.y,S.z),M.set(G,y,H).normalize(),f.push(M.x,M.y,M.z),u.push(I,1-C),L.push(g++)}v.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){let C=v[L][b],U=v[L+1][b],k=v[L+1][b+1],I=v[L][b+1];(t>0||L!==0)&&(h.push(C,U,I),w+=3),(e>0||L!==r-1)&&(h.push(U,k,I),w+=3)}c.addGroup(p,w,0),p+=w}function _(M){let S=g,w=new it,y=new R,b=0,L=M===!0?t:e,C=M===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,m*C,0),f.push(0,C,0),u.push(.5,.5),g++;let U=g;for(let k=0;k<=s;k++){let F=k/s*l+o,G=Math.cos(F),H=Math.sin(F);y.x=L*H,y.y=m*C,y.z=L*G,d.push(y.x,y.y,y.z),f.push(0,C,0),w.x=G*.5+.5,w.y=H*.5*C+.5,u.push(w.x,w.y),g++}for(let k=0;k<s;k++){let I=S+k,F=U+k;M===!0?h.push(F,F+1,I):h.push(F+1,F,I),b+=3}c.addGroup(p,b,M===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Un=class n extends Dt{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ca=class n extends ye{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let _=new R,M=new R,S=new R;for(let w=0;w<e.length;w+=3)u(e[w+0],_),u(e[w+1],M),u(e[w+2],S),l(_,M,S,x)}function l(x,_,M,S){let w=S+1,y=[];for(let b=0;b<=w;b++){y[b]=[];let L=x.clone().lerp(M,b/w),C=_.clone().lerp(M,b/w),U=w-b;for(let k=0;k<=U;k++)k===0&&b===w?y[b][k]=L:y[b][k]=L.clone().lerp(C,k/U)}for(let b=0;b<w;b++)for(let L=0;L<2*(w-b)-1;L++){let C=Math.floor(L/2);L%2===0?(f(y[b][C+1]),f(y[b+1][C]),f(y[b][C])):(f(y[b][C+1]),f(y[b+1][C+1]),f(y[b+1][C]))}}function c(x){let _=new R;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(x),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let x=new R;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let M=m(x)/2/Math.PI+.5,S=p(x)/Math.PI+.5;a.push(M,1-S)}g(),d()}function d(){for(let x=0;x<a.length;x+=6){let _=a[x+0],M=a[x+2],S=a[x+4],w=Math.max(_,M,S),y=Math.min(_,M,S);w>.9&&y<.1&&(_<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),S<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function u(x,_){let M=x*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function g(){let x=new R,_=new R,M=new R,S=new R,w=new it,y=new it,b=new it;for(let L=0,C=0;L<r.length;L+=9,C+=6){x.set(r[L+0],r[L+1],r[L+2]),_.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),w.set(a[C+0],a[C+1]),y.set(a[C+2],a[C+3]),b.set(a[C+4],a[C+5]),S.copy(x).add(_).add(M).divideScalar(3);let U=m(S);v(w,C+0,x,U),v(y,C+2,_,U),v(b,C+4,M,U)}}function v(x,_,M,S){S<0&&x.x===1&&(a[_]=x.x-1),M.x===0&&M.z===0&&(a[_]=S/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},Pr=class n extends Ca{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){oe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new it:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new R,s=[],r=[],a=[],o=new R,l=new Ce;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new R)}r[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Se(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Se(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ra=class extends Ci{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new it){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ic=class extends Ra{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ff(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,u*=h,s(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var yu=new R,_u=new R,jh=new Ff,Jh=new Ff,Qh=new Ff,Lc=class extends Ci{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new R){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(_u.subVectors(s[0],s[1]).add(s[0]),c=_u);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(yu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=yu),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),jh.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,v,m),Jh.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,v,m),Qh.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(jh.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Jh.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Qh.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(jh.calc(l),Jh.calc(l),Qh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Mu(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function N2(n,t){let e=1-n;return e*e*t}function U2(n,t){return 2*(1-n)*n*t}function F2(n,t){return n*n*t}function vo(n,t,e,i){return N2(n,t)+U2(n,e)+F2(n,i)}function O2(n,t){let e=1-n;return e*e*e*t}function k2(n,t){let e=1-n;return 3*e*e*n*t}function B2(n,t){return 3*(1-n)*n*n*t}function z2(n,t){return n*n*n*t}function yo(n,t,e,i,s){return O2(n,t)+k2(n,e)+B2(n,i)+z2(n,s)}var Uo=class extends Ci{constructor(t=new it,e=new it,i=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new it){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(yo(t,s.x,r.x,a.x,o.x),yo(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dc=class extends Ci{constructor(t=new R,e=new R,i=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new R){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(yo(t,s.x,r.x,a.x,o.x),yo(t,s.y,r.y,a.y,o.y),yo(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fo=class extends Ci{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nc=class extends Ci{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oo=class extends Ci{constructor(t=new it,e=new it,i=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new it){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(vo(t,s.x,r.x,a.x),vo(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uc=class extends Ci{constructor(t=new R,e=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new R){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(vo(t,s.x,r.x,a.x),vo(t,s.y,r.y,a.y),vo(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ko=class extends Ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Mu(o,l.x,c.x,h.x,d.x),Mu(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new it().fromArray(s))}return this}},of=Object.freeze({__proto__:null,ArcCurve:Ic,CatmullRomCurve3:Lc,CubicBezierCurve:Uo,CubicBezierCurve3:Dc,EllipseCurve:Ra,LineCurve:Fo,LineCurve3:Nc,QuadraticBezierCurve:Oo,QuadraticBezierCurve3:Uc,SplineCurve:ko}),Fc=class extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new of[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new of[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Bo=class extends Fc{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Fo(this.currentPoint.clone(),new it(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Oo(this.currentPoint.clone(),new it(t,e),new it(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Uo(this.currentPoint.clone(),new it(t,e),new it(i,s),new it(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ko(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Ra(t,e,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ln=class extends Bo{constructor(t){super(t),this.uuid=zr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Bo().fromJSON(s))}return this}};function G2(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=_p(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=q2(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,d=l;for(let f=e;f<s;f+=e){let u=n[f],g=n[f+1];u<o&&(o=u),g<l&&(l=g),u>h&&(h=u),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return zo(r,a,e,o,l,c,0),a}function _p(n,t,e,i,s){let r;if(s===ix(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=wu(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=wu(a/i|0,n[a],n[a+1],r);return r&&Pa(r,r.next)&&(Vo(r),r=r.next),r}function Ir(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Pa(e,e.next)||cn(e.prev,e,e.next)===0)){if(Vo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function zo(n,t,e,i,s,r,a){if(!n)return;!a&&r&&j2(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?H2(n,i,s,r):V2(n)){t.push(l.i,n.i,c.i),Vo(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=W2(Ir(n),t),zo(n,t,e,i,s,r,2)):a===2&&X2(n,t,e,i,s,r):zo(Ir(n),t,e,i,s,r,1);break}}}function V2(n){let t=n.prev,e=n,i=n.next;if(cn(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),u=Math.max(o,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=u&&mo(s,o,r,l,a,c,g.x,g.y)&&cn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function H2(n,t,e,i){let s=n.prev,r=n,a=n.next;if(cn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,u=Math.min(o,l,c),g=Math.min(h,d,f),v=Math.max(o,l,c),m=Math.max(h,d,f),p=lf(u,g,t,e,i),x=lf(v,m,t,e,i),_=n.prevZ,M=n.nextZ;for(;_&&_.z>=p&&M&&M.z<=x;){if(_.x>=u&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&mo(o,h,l,d,c,f,_.x,_.y)&&cn(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=u&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&mo(o,h,l,d,c,f,M.x,M.y)&&cn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=p;){if(_.x>=u&&_.x<=v&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&mo(o,h,l,d,c,f,_.x,_.y)&&cn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=x;){if(M.x>=u&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&mo(o,h,l,d,c,f,M.x,M.y)&&cn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function W2(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Pa(i,s)&&wp(i,e,e.next,s)&&Go(i,s)&&Go(s,i)&&(t.push(i.i,e.i,s.i),Vo(e),Vo(e.next),e=n=s),e=e.next}while(e!==n);return Ir(e)}function X2(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&tx(a,o)){let l=Sp(a,o);a=Ir(a,a.next),l=Ir(l,l.next),zo(a,t,e,i,s,r,0),zo(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function q2(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=_p(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Q2(c))}s.sort($2);for(let r=0;r<s.length;r++)e=Y2(s[r],e);return e}function $2(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Y2(n,t){let e=Z2(n,t);if(!e)return t;let i=Sp(e,n);return Ir(i,i.next),Ir(e,e.next)}function Z2(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Pa(n,e))return e;do{if(Pa(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Mp(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);Go(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&K2(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function K2(n,t){return cn(n.prev,n,t.prev)<0&&cn(t.next,n,n.next)<0}function j2(n,t,e,i){let s=n;do s.z===0&&(s.z=lf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,J2(s)}function J2(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function lf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Q2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Mp(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function mo(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Mp(n,t,e,i,s,r,a,o)}function tx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!ex(n,t)&&(Go(n,t)&&Go(t,n)&&nx(n,t)&&(cn(n.prev,n,t.prev)||cn(n,t.prev,t))||Pa(n,t)&&cn(n.prev,n,n.next)>0&&cn(t.prev,t,t.next)>0)}function cn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Pa(n,t){return n.x===t.x&&n.y===t.y}function wp(n,t,e,i){let s=oc(cn(n,t,e)),r=oc(cn(n,t,i)),a=oc(cn(e,i,n)),o=oc(cn(e,i,t));return!!(s!==r&&a!==o||s===0&&ac(n,e,t)||r===0&&ac(n,i,t)||a===0&&ac(e,n,i)||o===0&&ac(e,t,i))}function ac(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function oc(n){return n>0?1:n<0?-1:0}function ex(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&wp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Go(n,t){return cn(n.prev,n,n.next)<0?cn(n,t,n.next)>=0&&cn(n,n.prev,t)>=0:cn(n,t,n.prev)<0||cn(n,n.next,t)<0}function nx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Sp(n,t){let e=cf(n.i,n.x,n.y),i=cf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function wu(n,t,e,i){let s=cf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Vo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function cf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ix(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var hf=class{static triangulate(t,e,i=2){return G2(t,e,i)}},Er=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Su(t),bu(i,t);let a=t.length;e.forEach(Su);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,bu(i,e[l]);let o=hf.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Su(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function bu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var dn=class n extends ye{constructor(t=new ln([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new qt(s,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:sx,_,M=!1,S,w,y,b;if(p){_=p.getSpacedPoints(h),M=!0,f=!1;let ot=p.isCatmullRomCurve3?p.closed:!1;S=p.computeFrenetFrames(h,ot),w=new R,y=new R,b=new R}f||(m=0,u=0,g=0,v=0);let L=o.extractPoints(c),C=L.shape,U=L.holes;!Er.isClockWise(C)&&(C=C.reverse());for(let ot=0,Mt=U.length;ot<Mt;ot++){let vt=U[ot];Er.isClockWise(vt)&&(U[ot]=vt.reverse())}function I(ot){let vt=10000000000000001e-36,Bt=ot[0];for(let Et=1;Et<=ot.length;Et++){let _e=Et%ot.length,ee=ot[_e],Re=ee.x-Bt.x,Ne=ee.y-Bt.y,Ve=Re*Re+Ne*Ne,z=Math.max(Math.abs(ee.x),Math.abs(ee.y),Math.abs(Bt.x),Math.abs(Bt.y)),Tn=vt*z*z;if(Ve<=Tn){ot.splice(_e,1),Et--;continue}Bt=ee}}I(C),U.forEach(I);let F=U.length,G=C;for(let ot=0;ot<F;ot++){let Mt=U[ot];C=C.concat(Mt)}function H(ot,Mt,vt){return Mt||ce("ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(Mt,vt)}let V=C.length;function Z(ot,Mt,vt){let Bt,Et,_e,ee=ot.x-Mt.x,Re=ot.y-Mt.y,Ne=vt.x-ot.x,Ve=vt.y-ot.y,z=ee*ee+Re*Re,Tn=ee*Ve-Re*Ne;if(Math.abs(Tn)>Number.EPSILON){let Pe=Math.sqrt(z),Je=Math.sqrt(Ne*Ne+Ve*Ve),yt=Mt.x-Re/Pe,pn=Mt.y+ee/Pe,le=vt.x-Ve/Je,me=vt.y+Ne/Je,P=((le-yt)*Ve-(me-pn)*Ne)/(ee*Ve-Re*Ne);Bt=yt+ee*P-ot.x,Et=pn+Re*P-ot.y;let T=Bt*Bt+Et*Et;if(T<=2)return new it(Bt,Et);_e=Math.sqrt(T/2)}else{let Pe=!1;ee>Number.EPSILON?Ne>Number.EPSILON&&(Pe=!0):ee<-Number.EPSILON?Ne<-Number.EPSILON&&(Pe=!0):Math.sign(Re)===Math.sign(Ve)&&(Pe=!0),Pe?(Bt=-Re,Et=ee,_e=Math.sqrt(z)):(Bt=ee,Et=Re,_e=Math.sqrt(z/2))}return new it(Bt/_e,Et/_e)}let W=[];for(let ot=0,Mt=G.length,vt=Mt-1,Bt=ot+1;ot<Mt;ot++,vt++,Bt++)vt===Mt&&(vt=0),Bt===Mt&&(Bt=0),W[ot]=Z(G[ot],G[vt],G[Bt]);let tt=[],dt,nt=W.concat();for(let ot=0,Mt=F;ot<Mt;ot++){let vt=U[ot];dt=[];for(let Bt=0,Et=vt.length,_e=Et-1,ee=Bt+1;Bt<Et;Bt++,_e++,ee++)_e===Et&&(_e=0),ee===Et&&(ee=0),dt[Bt]=Z(vt[Bt],vt[_e],vt[ee]);tt.push(dt),nt=nt.concat(dt)}let Ft;if(m===0)Ft=Er.triangulateShape(G,U);else{let ot=[],Mt=[];for(let vt=0;vt<m;vt++){let Bt=vt/m,Et=u*Math.cos(Bt*Math.PI/2),_e=g*Math.sin(Bt*Math.PI/2)+v;for(let ee=0,Re=G.length;ee<Re;ee++){let Ne=H(G[ee],W[ee],_e);zt(Ne.x,Ne.y,-Et),Bt===0&&ot.push(Ne)}for(let ee=0,Re=F;ee<Re;ee++){let Ne=U[ee];dt=tt[ee];let Ve=[];for(let z=0,Tn=Ne.length;z<Tn;z++){let Pe=H(Ne[z],dt[z],_e);zt(Pe.x,Pe.y,-Et),Bt===0&&Ve.push(Pe)}Bt===0&&Mt.push(Ve)}}Ft=Er.triangulateShape(ot,Mt)}let j=Ft.length,pt=g+v;for(let ot=0;ot<V;ot++){let Mt=f?H(C[ot],nt[ot],pt):C[ot];M?(y.copy(S.normals[0]).multiplyScalar(Mt.x),w.copy(S.binormals[0]).multiplyScalar(Mt.y),b.copy(_[0]).add(y).add(w),zt(b.x,b.y,b.z)):zt(Mt.x,Mt.y,0)}for(let ot=1;ot<=h;ot++)for(let Mt=0;Mt<V;Mt++){let vt=f?H(C[Mt],nt[Mt],pt):C[Mt];M?(y.copy(S.normals[ot]).multiplyScalar(vt.x),w.copy(S.binormals[ot]).multiplyScalar(vt.y),b.copy(_[ot]).add(y).add(w),zt(b.x,b.y,b.z)):zt(vt.x,vt.y,d/h*ot)}for(let ot=m-1;ot>=0;ot--){let Mt=ot/m,vt=u*Math.cos(Mt*Math.PI/2),Bt=g*Math.sin(Mt*Math.PI/2)+v;for(let Et=0,_e=G.length;Et<_e;Et++){let ee=H(G[Et],W[Et],Bt);zt(ee.x,ee.y,d+vt)}for(let Et=0,_e=U.length;Et<_e;Et++){let ee=U[Et];dt=tt[Et];for(let Re=0,Ne=ee.length;Re<Ne;Re++){let Ve=H(ee[Re],dt[Re],Bt);M?zt(Ve.x,Ve.y+_[h-1].y,_[h-1].x+vt):zt(Ve.x,Ve.y,d+vt)}}}Ot(),te();function Ot(){let ot=s.length/3;if(f){let Mt=0,vt=V*Mt;for(let Bt=0;Bt<j;Bt++){let Et=Ft[Bt];ke(Et[2]+vt,Et[1]+vt,Et[0]+vt)}Mt=h+m*2,vt=V*Mt;for(let Bt=0;Bt<j;Bt++){let Et=Ft[Bt];ke(Et[0]+vt,Et[1]+vt,Et[2]+vt)}}else{for(let Mt=0;Mt<j;Mt++){let vt=Ft[Mt];ke(vt[2],vt[1],vt[0])}for(let Mt=0;Mt<j;Mt++){let vt=Ft[Mt];ke(vt[0]+V*h,vt[1]+V*h,vt[2]+V*h)}}i.addGroup(ot,s.length/3-ot,0)}function te(){let ot=s.length/3,Mt=0;St(G,Mt),Mt+=G.length;for(let vt=0,Bt=U.length;vt<Bt;vt++){let Et=U[vt];St(Et,Mt),Mt+=Et.length}i.addGroup(ot,s.length/3-ot,1)}function St(ot,Mt){let vt=ot.length;for(;--vt>=0;){let Bt=vt,Et=vt-1;Et<0&&(Et=ot.length-1);for(let _e=0,ee=h+m*2;_e<ee;_e++){let Re=V*_e,Ne=V*(_e+1),Ve=Mt+Bt+Re,z=Mt+Et+Re,Tn=Mt+Et+Ne,Pe=Mt+Bt+Ne;$t(Ve,z,Tn,Pe)}}}function zt(ot,Mt,vt){l.push(ot),l.push(Mt),l.push(vt)}function ke(ot,Mt,vt){he(ot),he(Mt),he(vt);let Bt=s.length/3,Et=x.generateTopUV(i,s,Bt-3,Bt-2,Bt-1);Oe(Et[0]),Oe(Et[1]),Oe(Et[2])}function $t(ot,Mt,vt,Bt){he(ot),he(Mt),he(Bt),he(Mt),he(vt),he(Bt);let Et=s.length/3,_e=x.generateSideWallUV(i,s,Et-6,Et-3,Et-2,Et-1);Oe(_e[0]),Oe(_e[1]),Oe(_e[3]),Oe(_e[1]),Oe(_e[2]),Oe(_e[3])}function he(ot){s.push(l[ot*3+0]),s.push(l[ot*3+1]),s.push(l[ot*3+2])}function Oe(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return rx(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new of[s.type]().fromJSON(s)),new n(i,t.options)}},sx={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new it(r,a),new it(o,l),new it(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],f=t[s*3],u=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new it(a,1-l),new it(c,1-d),new it(f,1-g),new it(v,1-p)]:[new it(o,1-l),new it(h,1-d),new it(u,1-g),new it(m,1-p)]}};function rx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Wn=class n extends Ca{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ji=class n extends ye{constructor(t=[new it(0,-.5),new it(.5,0),new it(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Se(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new R,f=new it,u=new R,g=new R,v=new R,m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,u.x=p*1,u.y=-m,u.z=p*0,v.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),l.push(u.x,u.y,u.z),v.copy(g)}for(let x=0;x<=e;x++){let _=i+x*h*s,M=Math.sin(_),S=Math.cos(_);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*M,d.y=t[w].y,d.z=t[w].x*S,a.push(d.x,d.y,d.z),f.x=x/e,f.y=w/(t.length-1),o.push(f.x,f.y);let y=l[3*w+0]*M,b=l[3*w+1],L=l[3*w+0]*S;c.push(y,b,L)}}for(let x=0;x<e;x++)for(let _=0;_<t.length-1;_++){let M=_+x*t.length,S=M,w=M+t.length,y=M+t.length+1,b=M+1;r.push(S,w,b),r.push(y,b,w)}this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("uv",new qt(o,2)),this.setAttribute("normal",new qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},er=class n extends Ca{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},gs=class n extends ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,f=e/l,u=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let x=p*f-a;for(let _=0;_<c;_++){let M=_*d-r;g.push(M,-x,0),v.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let _=x+c*p,M=x+c*(p+1),S=x+1+c*(p+1),w=x+1+c*p;u.push(_,M,w),u.push(M,S,w)}this.setIndex(u),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ho=class n extends ye{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,f=(e-t)/s,u=new R,g=new it;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let p=r+m/i*a;u.x=d*Math.cos(p),u.y=d*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}d+=f}for(let v=0;v<s;v++){let m=v*(i+1);for(let p=0;p<i;p++){let x=p+m,_=x,M=x+i+1,S=x+i+2,w=x+1;o.push(_,M,w),o.push(M,S,w)}}this.setIndex(o),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ye=class n extends ye{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new R,f=new R,u=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){let x=[],_=p/i,M=a+_*o,S=t*Math.cos(M),w=Math.sqrt(t*t-S*S),y=0;p===0&&a===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let L=b/e,C=s+L*r;d.x=-w*Math.cos(C),d.y=S,d.z=w*Math.sin(C),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(L+y,1-_),x.push(c++)}h.push(x)}for(let p=0;p<i;p++)for(let x=0;x<e;x++){let _=h[p][x+1],M=h[p][x],S=h[p+1][x],w=h[p+1][x+1];(p!==0||a>0)&&u.push(_,M,w),(p!==i-1||l<Math.PI)&&u.push(M,S,w)}this.setIndex(u),this.setAttribute("position",new qt(g,3)),this.setAttribute("normal",new qt(v,3)),this.setAttribute("uv",new qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var jn=class n extends ye{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],f=new R,u=new R,g=new R;for(let v=0;v<=i;v++){let m=a+v/i*o;for(let p=0;p<=s;p++){let x=p/s*r;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),g.subVectors(u,f).normalize(),h.push(g.x,g.y,g.z),d.push(p/s),d.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){let p=(s+1)*v+m-1,x=(s+1)*(v-1)+m-1,_=(s+1)*(v-1)+m,M=(s+1)*v+m;l.push(p,x,M),l.push(x,_,M)}this.setIndex(l),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Gr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Tu(s))s.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Tu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ai(n){let t={};for(let e=0;e<n.length;e++){let i=Gr(n[e]);for(let s in i)t[s]=i[s]}return t}function Tu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ax(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Of(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}var Hs={clone:Gr,merge:ai},ox=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,We=class extends ps{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ox,this.fragmentShader=lx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gr(t.uniforms),this.uniformsGroups=ax(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new kt().setHex(s.value);break;case"v2":this.uniforms[i].value=new it().fromArray(s.value);break;case"v3":this.uniforms[i].value=new R().fromArray(s.value);break;case"v4":this.uniforms[i].value=new rn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ue().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ce().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ia=class extends We{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Os=class extends ps{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=D0,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Oc=class extends ps{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kc=class extends ps{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xa(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function lc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var nr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bc=class extends nr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nf,endingEnd:nf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case sf:r=t,o=2*e-i;break;case rf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case sf:a=t,l=2*i-e;break;case rf:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(i-e)/(s-e),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,x=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,_=(-1-u)*m+(1.5+u)*v+.5*g,M=u*m-u*v;for(let S=0;S!==o;++S)r[S]=p*a[h+S]+x*a[c+S]+_*a[l+S]+M*a[d+S];return r}},zc=class extends nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},Gc=class extends nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Vc=class extends nr{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-e)/(s-e),v=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*g;return r}let f=o*2,u=t-1;for(let g=0;g!==o;++g){let v=a[c+g],m=a[l+g],p=u*f+g*2,x=d[p],_=d[p+1],M=t*f+g*2,S=h[M],w=h[M+1],y=hx(i,e,x,S,s);r[g]=bp(y,v,_,w,m)}return r}};function bp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function cx(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function hx(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=bp(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=cx(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ri=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xa(e,this.TimeBufferType),this.values=xa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:xa(t.times,Array),values:xa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),lc(t.settings)&&(i.settings={inTangents:xa(t.settings.inTangents,Array),outTangents:xa(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Vc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _o:e=this.InterpolantFactoryMethodDiscrete;break;case Sc:e=this.InterpolantFactoryMethodLinear;break;case dc:e=this.InterpolantFactoryMethodSmooth;break;case ef:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return oe("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return Sc;case this.InterpolantFactoryMethodSmooth:return dc;case this.InterpolantFactoryMethodBezier:return ef}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;lc(this.settings)&&(Au(this.settings.inTangents,t),Au(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;lc(this.settings)&&(Eu(this.settings.inTangents,t),Eu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ce("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ce("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ce("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Jg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ce("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===dc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,f=d-i,u=d+i;for(let g=0;g!==i;++g){let v=e[d+g];if(v!==e[f+g]||v!==e[u+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let u=0;u!==i;++u)e[f+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,lc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Au(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Eu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ri.prototype.ValueTypeName="";Ri.prototype.TimeBufferType=Float32Array;Ri.prototype.ValueBufferType=Float32Array;Ri.prototype.DefaultInterpolation=Sc;var ir=class extends Ri{constructor(t,e,i){super(t,e,i)}};ir.prototype.ValueTypeName="bool";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=_o;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends Ri{constructor(t,e,i,s){super(t,e,i,s)}};Hc.prototype.ValueTypeName="color";var Wc=class extends Ri{constructor(t,e,i,s){super(t,e,i,s)}};Wc.prototype.ValueTypeName="number";var Xc=class extends nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Nn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Wo=class extends Ri{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Xc(this.times,this.values,this.getValueSize(),t)}};Wo.prototype.ValueTypeName="quaternion";Wo.prototype.InterpolantFactoryMethodSmooth=void 0;var sr=class extends Ri{constructor(t,e,i){super(t,e,i)}};sr.prototype.ValueTypeName="string";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=_o;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var qc=class extends Ri{constructor(t,e,i,s){super(t,e,i,s)}};qc.prototype.ValueTypeName="vector";var $c=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tp=new $c,Yc=class{constructor(t){this.manager=t!==void 0?t:Tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Yc.DEFAULT_MATERIAL_NAME="__DEFAULT";var La=class extends Hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Lr=class extends La{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},tf=new Ce,Cu=new R,Ru=new R,Xo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tr,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Cu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cu),Ru.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ru),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){tf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(tf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===wa||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(tf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},cc=new R,hc=new Nn,ls=new R,qo=class extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(cc,hc,ls),ls.x===1&&ls.y===1&&ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cc,hc,ls.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(cc,hc,ls),ls.x===1&&ls.y===1&&ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cc,hc,ls.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Js=new R,Pu=new it,Iu=new it,Vn=class extends qo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ba*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ba*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Js.x,Js.y).multiplyScalar(-t/Js.z),Js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Js.x,Js.y).multiplyScalar(-t/Js.z)}getViewSize(t,e){return this.getViewBounds(t,Pu,Iu),e.subVectors(Iu,Pu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(go*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ff=class extends Xo{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0}},$o=class extends La{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ff}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Dr=class extends qo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},df=class extends Xo{constructor(){super(new Dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ks=class extends La{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.shadow=new df}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Da=class extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var va=-90,ya=1,Na=class extends Hn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vn(va,ya,t,e);s.layers=this.layers,this.add(s);let r=new Vn(va,ya,t,e);r.layers=this.layers,this.add(r);let a=new Vn(va,ya,t,e);a.layers=this.layers,this.add(a);let o=new Vn(va,ya,t,e);o.layers=this.layers,this.add(o);let l=new Vn(va,ya,t,e);l.layers=this.layers,this.add(l);let c=new Vn(va,ya,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Zc=class extends Vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Yo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=fx.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function fx(){this._document.hidden===!1&&this.reset()}var kf="\\[\\]\\.:\\/",dx=new RegExp("["+kf+"]","g"),Bf="[^"+kf+"]",ux="[^"+kf.replace("\\.","")+"]",px=/((?:WC+[\/:])*)/.source.replace("WC",Bf),mx=/(WCOD+)?/.source.replace("WCOD",ux),gx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bf),xx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bf),vx=new RegExp("^"+px+mx+gx+xx+"$"),yx=["material","materials","bones","map"],fc=["__proto__","constructor","prototype"],uf=class{constructor(t,e,i){let s=i||on.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},on=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dx,"")}static parseTrackName(t){let e=vx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);yx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(fc.includes(i)||fc.includes(e.objectIndex)||fc.includes(s)||fc.includes(r)){ce("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ce("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ce("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=uf;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qw=new Float32Array(1);var Lu=new Ce,Bs=class{constructor(t,e,i=0,s=1/0){this.ray=new Ds(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Aa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ce("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Lu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lu),this}intersectObject(t,e=!0,i=[]){return pf(t,this,i,e),i.sort(Du),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)pf(t[s],this,i,e);return i.sort(Du),i}};function Du(n,t){return n.distance-t.distance}function pf(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)pf(r[a],t,e,!0)}}var rr=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Se(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Se(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var mf=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var Zo=class extends Zi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function zf(n,t,e,i){let s=_x(i);switch(e){case Ef:return n*t;case ka:return n*t/s.components*s.byteLength;case t0:return n*t/s.components*s.byteLength;case cr:return n*t*2/s.components*s.byteLength;case e0:return n*t*2/s.components*s.byteLength;case rl:return n*t*3/s.components*s.byteLength;case Qi:return n*t*4/s.components*s.byteLength;case n0:return n*t*4/s.components*s.byteLength;case al:case ol:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ll:case cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case s0:case a0:return Math.max(n,16)*Math.max(t,8)/4;case i0:case r0:return Math.max(n,8)*Math.max(t,8)/2;case o0:case l0:case h0:case f0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case c0:case hl:case d0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case u0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case p0:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case m0:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case g0:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case x0:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case v0:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case y0:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case _0:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case M0:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case w0:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case S0:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case b0:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case T0:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case A0:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case E0:case C0:case R0:return Math.ceil(n/4)*Math.ceil(t/4)*16;case P0:case I0:return Math.ceil(n/4)*Math.ceil(t/4)*8;case fl:case L0:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _x(n){switch(n){case mi:case bf:return{byteLength:1,components:1};case Oa:case Tf:case Qn:return{byteLength:2,components:1};case Jc:case Qc:return{byteLength:2,components:4};case Ji:case jc:case ui:return{byteLength:4,components:1};case Af:case sl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $p(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function wx(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,f=h.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let d=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,d);else{f.sort(s);let u=0;for(let g=1;g<f.length;g++){let v=f[u],m=f[g];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++u,f[u]=m)}f.length=u+1;for(let g=0,v=f.length;g<v;g++){let m=f[g];n.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Sx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Tx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ax=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ex=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Px=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ix=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Lx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ux=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Fx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ox=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,kx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,qx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,$x=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Yx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ev=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,iv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,rv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,av=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ov=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,hv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,pv=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,mv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,_v=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Mv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,wv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Sv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Tv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Av=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ev=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Iv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Lv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Uv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fv=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ov=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Bv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Gv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Vv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,qv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$v=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Jv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ty=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ey=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ny=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ry=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ay=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,oy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ly=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cy=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,hy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fy=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,dy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,py=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,my=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,gy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,My=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ty=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ey=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ry=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Py=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Iy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ny=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Uy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Fy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Oy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ky=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,By=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Gy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Hy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Wy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,$y=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ky=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,jy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,t_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,e_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ae={alphahash_fragment:Sx,alphahash_pars_fragment:bx,alphamap_fragment:Tx,alphamap_pars_fragment:Ax,alphatest_fragment:Ex,alphatest_pars_fragment:Cx,aomap_fragment:Rx,aomap_pars_fragment:Px,batching_pars_vertex:Ix,batching_vertex:Lx,begin_vertex:Dx,beginnormal_vertex:Nx,bsdfs:Ux,iridescence_fragment:Fx,bumpmap_pars_fragment:Ox,clipping_planes_fragment:kx,clipping_planes_pars_fragment:Bx,clipping_planes_pars_vertex:zx,clipping_planes_vertex:Gx,color_fragment:Vx,color_pars_fragment:Hx,color_pars_vertex:Wx,color_vertex:Xx,common:qx,defaultnormal_vertex:$x,displacementmap_pars_vertex:Yx,displacementmap_vertex:Zx,emissivemap_fragment:Kx,emissivemap_pars_fragment:jx,colorspace_fragment:Jx,colorspace_pars_fragment:Qx,envmap_fragment:tv,envmap_common_pars_fragment:ev,envmap_pars_fragment:nv,envmap_pars_vertex:iv,envmap_physical_pars_fragment:pv,envmap_vertex:sv,fog_vertex:rv,fog_pars_vertex:av,fog_fragment:ov,fog_pars_fragment:lv,gradientmap_pars_fragment:cv,lightmap_pars_fragment:hv,lights_lambert_fragment:fv,lights_lambert_pars_fragment:dv,lights_pars_begin:uv,lights_toon_fragment:mv,lights_toon_pars_fragment:gv,lights_phong_fragment:xv,lights_phong_pars_fragment:vv,lights_physical_fragment:yv,lights_physical_pars_fragment:_v,lights_fragment_begin:Mv,lights_fragment_maps:wv,lights_fragment_end:Sv,lightprobes_pars_fragment:bv,logdepthbuf_fragment:Tv,logdepthbuf_pars_fragment:Av,logdepthbuf_pars_vertex:Ev,logdepthbuf_vertex:Cv,map_fragment:Rv,map_pars_fragment:Pv,map_particle_fragment:Iv,map_particle_pars_fragment:Lv,metalnessmap_fragment:Dv,metalnessmap_pars_fragment:Nv,morphinstance_vertex:Uv,morphcolor_vertex:Fv,morphnormal_vertex:Ov,morphtarget_pars_vertex:kv,morphtarget_vertex:Bv,normal_fragment_begin:zv,normal_fragment_maps:Gv,normal_pars_fragment:Vv,normal_pars_vertex:Hv,normal_vertex:Wv,normalmap_pars_fragment:Xv,clearcoat_normal_fragment_begin:qv,clearcoat_normal_fragment_maps:$v,clearcoat_pars_fragment:Yv,iridescence_pars_fragment:Zv,opaque_fragment:Kv,packing:jv,premultiplied_alpha_fragment:Jv,project_vertex:Qv,dithering_fragment:ty,dithering_pars_fragment:ey,roughnessmap_fragment:ny,roughnessmap_pars_fragment:iy,shadowmap_pars_fragment:sy,shadowmap_pars_vertex:ry,shadowmap_vertex:ay,shadowmask_pars_fragment:oy,skinbase_vertex:ly,skinning_pars_vertex:cy,skinning_vertex:hy,skinnormal_vertex:fy,specularmap_fragment:dy,specularmap_pars_fragment:uy,tonemapping_fragment:py,tonemapping_pars_fragment:my,transmission_fragment:gy,transmission_pars_fragment:xy,uv_pars_fragment:vy,uv_pars_vertex:yy,uv_vertex:_y,worldpos_vertex:My,background_vert:wy,background_frag:Sy,backgroundCube_vert:by,backgroundCube_frag:Ty,cube_vert:Ay,cube_frag:Ey,depth_vert:Cy,depth_frag:Ry,distance_vert:Py,distance_frag:Iy,equirect_vert:Ly,equirect_frag:Dy,linedashed_vert:Ny,linedashed_frag:Uy,meshbasic_vert:Fy,meshbasic_frag:Oy,meshlambert_vert:ky,meshlambert_frag:By,meshmatcap_vert:zy,meshmatcap_frag:Gy,meshnormal_vert:Vy,meshnormal_frag:Hy,meshphong_vert:Wy,meshphong_frag:Xy,meshphysical_vert:qy,meshphysical_frag:$y,meshtoon_vert:Yy,meshtoon_frag:Zy,points_vert:Ky,points_frag:jy,shadow_vert:Jy,shadow_frag:Qy,sprite_vert:t_,sprite_frag:e_},ml=class extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Io(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new gn(5,5,5),r=new We({name:"CubemapFromEquirect",uniforms:Gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jn,blending:zs});r.uniforms.tEquirect.value=e;let a=new we(s,r),o=e.minFilter;return e.minFilter===kr&&(e.minFilter=Kn),new Na(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},F0=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Na(1,10,null),this._boxMesh=new we(new gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Gs||t.mapping===lr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ep(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ap(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ep(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ap(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function O0(n,t,e){return new ml(n,{minFilter:kr,generateMipmaps:t,type:Qn,colorSpace:Mo,depthBuffer:e})}function za(n,t,e){return new We({name:n,uniforms:t,vertexShader:Ae.cube_vert,fragmentShader:e,side:Jn,blending:zs,depthTest:!1,depthWrite:!1})}function Ap(n){return za(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ep(n){return za(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var n_=256,Cp=256,i_=512,Hf=class{constructor(t){this._cubeMapGenerator=new F0(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(dl(6/r),16),n_),o=Math.min(2*a,Cp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=O0(a,!1,!1),i.texture.minFilter=Kn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=s_());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Gs||t.mapping===lr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(dl(s),Cp),i_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=O0(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function s_(){return za("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Lt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},_s={basic:{uniforms:ai([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:ai([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:ai([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:ai([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:ai([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new kt(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:ai([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:ai([Lt.points,Lt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:ai([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:ai([Lt.common,Lt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:ai([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:ai([Lt.sprite,Lt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distance:{uniforms:ai([Lt.common,Lt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distance_vert,fragmentShader:Ae.distance_frag},shadow:{uniforms:ai([Lt.lights,Lt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};_s.physical={uniforms:ai([_s.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var N0={r:0,b:0,g:0},r_=new Ce,Yp=new ue;Yp.set(-1,0,0,0,1,0,0,0,1);function a_(n,t,e,i,s,r){let a=new kt(0),o=s===!0?0:1,l,c,h=null,d=0,f=null,u=new WeakMap,g=null;function v(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let y=w.mapping;(y===Gs||y===lr||y===nl||y===il)&&S.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(S):w=t.get(w)}return w}function m(S){let w=S.background,y=u.get(S);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},u.set(S,y));let b=S.backgroundBlurriness;if(y.texture!==w||y.version!==w.pmremVersion||y.blurriness!==b){let L=w.image;if(!(L&&(w.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new Hf(n)),y.renderTarget=g.fromTexture(w,b,y.renderTarget),y.texture!==w&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),w.addEventListener("dispose",y.onTextureDispose),y.texture=w),y.version=w.pmremVersion,y.blurriness=b}return y.renderTarget.texture}function p(S){let w=!1,y=v(S);y===null?_(a,o):y&&y.isColor&&(_(y,1),w=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(S,w){let y=v(w);y&&y.isCubeTexture?(c===void 0&&(c=new we(new gn(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:Gr(_s.backgroundCube.uniforms),vertexShader:_s.backgroundCube.vertexShader,fragmentShader:_s.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(r_.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yp),c.material.toneMapped=Le.getTransfer(y.colorSpace)!==He,(h!==y||d!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,f=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new we(new gs(2,2),new We({name:"BackgroundMaterial",uniforms:Gr(_s.background.uniforms),vertexShader:_s.background.vertexShader,fragmentShader:_s.background.fragmentShader,side:or,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Le.getTransfer(y.colorSpace)!==He,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,f=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function _(S,w){S.getRGB(N0,Of(n)),e.buffers.color.setClear(N0.r,N0.g,N0.b,w,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(S,w=1){a.set(S),o=w,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,_(a,o)},render:p,addToRenderList:x,dispose:M}}function o_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(U,k,I,F,G){let H=!1,V=d(U,F,I,k);r!==V&&(r=V,c(r.object)),H=u(U,F,I,G),H&&g(U,F,I,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,M(U,k,I,F),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function h(U){return n.deleteVertexArray(U)}function d(U,k,I,F){let G=F.wireframe===!0,H=i[k.id];H===void 0&&(H={},i[k.id]=H);let V=U.isInstancedMesh===!0?U.id:0,Z=H[V];Z===void 0&&(Z={},H[V]=Z);let W=Z[I.id];W===void 0&&(W={},Z[I.id]=W);let tt=W[G];return tt===void 0&&(tt=f(l()),W[G]=tt),tt}function f(U){let k=[],I=[],F=[];for(let G=0;G<e;G++)k[G]=0,I[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:I,attributeDivisors:F,object:U,attributes:{},index:null}}function u(U,k,I,F){let G=r.attributes,H=k.attributes,V=0,Z=I.getAttributes();for(let W in Z)if(Z[W].location>=0){let dt=G[W],nt=H[W];if(nt===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(nt=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(nt=U.instanceColor)),dt===void 0||dt.attribute!==nt||nt&&dt.data!==nt.data)return!0;V++}return r.attributesNum!==V||r.index!==F}function g(U,k,I,F){let G={},H=k.attributes,V=0,Z=I.getAttributes();for(let W in Z)if(Z[W].location>=0){let dt=H[W];dt===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(dt=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(dt=U.instanceColor));let nt={};nt.attribute=dt,dt&&dt.data&&(nt.data=dt.data),G[W]=nt,V++}r.attributes=G,r.attributesNum=V,r.index=F}function v(){let U=r.newAttributes;for(let k=0,I=U.length;k<I;k++)U[k]=0}function m(U){p(U,0)}function p(U,k){let I=r.newAttributes,F=r.enabledAttributes,G=r.attributeDivisors;I[U]=1,F[U]===0&&(n.enableVertexAttribArray(U),F[U]=1),G[U]!==k&&(n.vertexAttribDivisor(U,k),G[U]=k)}function x(){let U=r.newAttributes,k=r.enabledAttributes;for(let I=0,F=k.length;I<F;I++)k[I]!==U[I]&&(n.disableVertexAttribArray(I),k[I]=0)}function _(U,k,I,F,G,H,V){V===!0?n.vertexAttribIPointer(U,k,I,G,H):n.vertexAttribPointer(U,k,I,F,G,H)}function M(U,k,I,F){v();let G=F.attributes,H=I.getAttributes(),V=k.defaultAttributeValues;for(let Z in H){let W=H[Z];if(W.location>=0){let tt=G[Z];if(tt===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(tt=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(tt=U.instanceColor)),tt!==void 0){let dt=tt.normalized,nt=tt.itemSize,Ft=t.get(tt);if(Ft===void 0)continue;let j=Ft.buffer,pt=Ft.type,Ot=Ft.bytesPerElement,te=pt===n.INT||pt===n.UNSIGNED_INT||tt.gpuType===jc;if(tt.isInterleavedBufferAttribute){let St=tt.data,zt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,ke=tt.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let $t=0;$t<W.locationSize;$t++)p(W.location+$t,St.meshPerAttribute);U.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let $t=0;$t<W.locationSize;$t++)m(W.location+$t);n.bindBuffer(n.ARRAY_BUFFER,j);for(let $t=0;$t<W.locationSize;$t++)_(W.location+$t,nt/W.locationSize,pt,dt,zt*Ot,(ke+nt/W.locationSize*$t)*Ot,te)}else{if(tt.isInstancedBufferAttribute){for(let St=0;St<W.locationSize;St++)p(W.location+St,tt.meshPerAttribute);U.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let St=0;St<W.locationSize;St++)m(W.location+St);n.bindBuffer(n.ARRAY_BUFFER,j);for(let St=0;St<W.locationSize;St++)_(W.location+St,nt/W.locationSize,pt,dt,nt*Ot,nt/W.locationSize*St*Ot,te)}}else if(V!==void 0){let dt=V[Z];if(dt!==void 0)switch(dt.length){case 2:n.vertexAttrib2fv(W.location,dt);break;case 3:n.vertexAttrib3fv(W.location,dt);break;case 4:n.vertexAttrib4fv(W.location,dt);break;default:n.vertexAttrib1fv(W.location,dt)}}}}x()}function S(){L();for(let U in i){let k=i[U];for(let I in k){let F=k[I];for(let G in F){let H=F[G];for(let V in H)h(H[V].object),delete H[V];delete F[G]}}delete i[U]}}function w(U){if(i[U.id]===void 0)return;let k=i[U.id];for(let I in k){let F=k[I];for(let G in F){let H=F[G];for(let V in H)h(H[V].object),delete H[V];delete F[G]}}delete i[U.id]}function y(U){for(let k in i){let I=i[k];for(let F in I){let G=I[F];if(G[U.id]===void 0)continue;let H=G[U.id];for(let V in H)h(H[V].object),delete H[V];delete G[U.id]}}}function b(U){for(let k in i){let I=i[k],F=U.isInstancedMesh===!0?U.id:0,G=I[F];if(G!==void 0){for(let H in G){let V=G[H];for(let Z in V)h(V[Z].object),delete V[Z];delete G[H]}delete I[F],Object.keys(I).length===0&&delete i[k]}}}function L(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function l_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function c_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Qi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let b=y===Qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==mi&&y!==ui&&!b&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:M,maxSamples:S,samples:w}}function h_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Ai,o=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||s;return s=f,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let x=r?0:i,_=x*4,M=p.clippingState||null;l.value=M,M=h(g,f,_,u);for(let S=0;S!==_;++S)M[S]=e[S];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=u+v*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,M=u;_!==v;++_,M+=4)a.copy(d[_]).applyMatrix4(x,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Rp=256,f_=3,d_=20,Zp=256,Kp=16,u_=3,p_=new R,m_=new kt,k0=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new F0(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=p_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(m_));let m=new Na(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rp,dl(t))}_fromTexture(t,e){t.mapping===Gs||t.mapping===lr?this._setSize(t.image.length===0?Rp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=O0(t,!1,!1),i=Math.log2(t)-f_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=O0(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=g_(),this._integrationMaterial=x_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Kp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-u_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Zp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=v_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function g_(){return za("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function x_(){return za("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function v_(){return za("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function y_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===nl||u===il)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let v=new ml(g.height);return v.fromEquirectangularTexture(n,f),t.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,g=u===nl||u===il,v=u===Gs||u===lr;if(g||v){let m=e.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new k0(n)),m=g?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let x=f.image;return g&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new k0(n)),m=g?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,u){return u===nl?f.mapping=Gs:u===il&&(f.mapping=lr),f}function l(f){let u=0,g=6;for(let v=0;v<g;v++)f[v]!==void 0&&u++;return u===g}function c(f){let u=f.target;u.removeEventListener("dispose",c);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function __(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&hs("WebGLRenderer: "+i+" extension not supported."),s}}}function M_(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)t.update(v[m],n.ARRAY_BUFFER)}function d(g){let v=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let x=v!==null?v.count:m.count-1,_=m.count>=65535?Eo:Ao,M=new _(Math.ceil(x/3)*6,1),S=M.array;if(v!==null){let y=v.array;p=v.version;for(let b=0,L=0;b<x;b+=3){let C=y[b+0],U=y[b+1],k=y[b+2];S[L++]=C,S[L++]=U,S[L++]=U,S[L++]=k,S[L++]=k,S[L++]=C}}else{p=m.version;for(let y=0,b=0;y<x;y+=3){let L=y+0,C=y+1,U=y+2;S[b++]=L,S[b++]=C,S[b++]=C,S[b++]=U,S[b++]=U,S[b++]=L}}M.version=p;let w=r.get(g);w&&t.remove(w),r.set(g,M)}function f(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&d(g)}else d(g);return r.get(g)}function u(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function w_(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,u){u!==0&&(n.drawElementsInstanced(i,f,r,d*a,u),e.update(f,i,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,u);let v=0;for(let m=0;m<u;m++)v+=f[m];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function S_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:ce("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function b_(n,t,e){let i=new WeakMap,s=new rn;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==d){let L=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;u===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let M=o.attributes.position.count*_,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*S*4*d),y=new bo(w,M,S,d);y.type=ui,y.needsUpdate=!0;let b=_*4;for(let C=0;C<d;C++){let U=m[C],k=p[C],I=x[C],F=M*S*4*C;for(let G=0;G<U.count;G++){let H=G*b;u===!0&&(s.fromBufferAttribute(U,G),w[F+H+0]=s.x,w[F+H+1]=s.y,w[F+H+2]=s.z,w[F+H+3]=0),g===!0&&(s.fromBufferAttribute(k,G),w[F+H+4]=s.x,w[F+H+5]=s.y,w[F+H+6]=s.z,w[F+H+7]=0),v===!0&&(s.fromBufferAttribute(I,G),w[F+H+8]=s.x,w[F+H+9]=s.y,w[F+H+10]=s.z,w[F+H+11]=I.itemSize===4?s.w:1)}}f={count:d,texture:y,size:new it(M,S)},i.set(o,f),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function T_(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var A_={[Ko]:"LINEAR_TONE_MAPPING",[jo]:"REINHARD_TONE_MAPPING",[Jo]:"CINEON_TONE_MAPPING",[Qo]:"ACES_FILMIC_TONE_MAPPING",[el]:"AGX_TONE_MAPPING",[Or]:"NEUTRAL_TONE_MAPPING",[tl]:"CUSTOM_TONE_MAPPING"};function E_(n,t,e,i,s,r){let a=new fn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ye;h.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qt([0,2,0,0,2,0],2));let d=new Ia({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new we(h,d),u=new Dr(-1,1,1,-1,0,1),g=null,v=null,m=!1,p,x=null,_=[],M=!1,S=performance.now();this.setSize=function(w,y){a.setSize(w,y),o!==null&&o.setSize(w,y),l!==null&&l.setSize(w,y);for(let b=0;b<_.length;b++){let L=_[b];L.setSize&&L.setSize(w,y)}},this.setEffects=function(w){_=w,M=_.length>0&&_[0].isRenderPass===!0;let y=a.width,b=a.height;_.length>0&&o===null&&(o=new fn(y,b,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),l=new fn(y,b,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&_.some(C=>C.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new Fs(y,b),r===!0&&(c.format=vs,c.type=Br)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let C=0;C<_.length;C++){let U=_[C];U.setSize&&U.setSize(y,b),L&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(w,y){if(m||w.toneMapping===xs&&_.length===0)return!1;if(x=y,y!==null){let b=y.width,L=y.height;(a.width!==b||a.height!==L)&&this.setSize(b,L)}return M===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=xs,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=p,m=!0;let y=performance.now(),b=(y-S)/1e3;S=y;let L=a,C=o;for(let U=0;U<_.length;U++){let k=_[U];k.enabled!==!1&&(k.render(w,C,L,b),k.needsSwap!==!1&&(L=C,C=C===o?l:o))}if(g!==w.outputColorSpace||v!==w.toneMapping){g=w.outputColorSpace,v=w.toneMapping,d.defines={},Le.getTransfer(g)===He&&(d.defines.SRGB_TRANSFER="");let U=A_[v];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,w.setRenderTarget(x),w.render(f,u),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var jp=new fi,Jp=new Fs(1,1),Qp=new Do(1),tm=new bo,em=new Ac,nm=new Io,Pp=[],Ip=[],Lp=new Float32Array(16),Dp=new Float32Array(9),Np=new Float32Array(4);function Ga(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Pp[s];if(r===void 0&&(r=new Float32Array(s),Pp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function On(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function kn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function z0(n,t){let e=Ip[t];e===void 0&&(e=new Int32Array(t),Ip[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function C_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function R_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(On(e,t))return;n.uniform2fv(this.addr,t),kn(e,t)}}function P_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(On(e,t))return;n.uniform3fv(this.addr,t),kn(e,t)}}function I_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(On(e,t))return;n.uniform4fv(this.addr,t),kn(e,t)}}function L_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(On(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),kn(e,t)}else{if(On(e,i))return;Np.set(i),n.uniformMatrix2fv(this.addr,!1,Np),kn(e,i)}}function D_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(On(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),kn(e,t)}else{if(On(e,i))return;Dp.set(i),n.uniformMatrix3fv(this.addr,!1,Dp),kn(e,i)}}function N_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(On(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),kn(e,t)}else{if(On(e,i))return;Lp.set(i),n.uniformMatrix4fv(this.addr,!1,Lp),kn(e,i)}}function U_(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function F_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(On(e,t))return;n.uniform2iv(this.addr,t),kn(e,t)}}function O_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(On(e,t))return;n.uniform3iv(this.addr,t),kn(e,t)}}function k_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(On(e,t))return;n.uniform4iv(this.addr,t),kn(e,t)}}function B_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function z_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(On(e,t))return;n.uniform2uiv(this.addr,t),kn(e,t)}}function G_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(On(e,t))return;n.uniform3uiv(this.addr,t),kn(e,t)}}function V_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(On(e,t))return;n.uniform4uiv(this.addr,t),kn(e,t)}}function G0(n){return n.version===0&&(n.compareFunction=Pf,n.needsUpdate=!0),n}function H_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=G0(Jp):r=jp,e.setTexture2D(t||r,s)}function W_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||em,s)}function X_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=G0(Qp):r=nm,e.setTextureCube(t||r,s)}function q_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||tm,s)}function $_(n){switch(n){case 5126:return C_;case 35664:return R_;case 35665:return P_;case 35666:return I_;case 35674:return L_;case 35675:return D_;case 35676:return N_;case 5124:case 35670:return U_;case 35667:case 35671:return F_;case 35668:case 35672:return O_;case 35669:case 35673:return k_;case 5125:return B_;case 36294:return z_;case 36295:return G_;case 36296:return V_;case 35678:case 36198:case 36298:case 36306:case 35682:return H_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return X_;case 36289:case 36303:case 36311:case 36292:return q_}}function Y_(n,t){n.uniform1fv(this.addr,t)}function Z_(n,t){let e=Ga(t,this.size,2);n.uniform2fv(this.addr,e)}function K_(n,t){let e=Ga(t,this.size,3);n.uniform3fv(this.addr,e)}function j_(n,t){let e=Ga(t,this.size,4);n.uniform4fv(this.addr,e)}function J_(n,t){let e=Ga(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Q_(n,t){let e=Ga(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function tM(n,t){let e=Ga(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function eM(n,t){n.uniform1iv(this.addr,t)}function nM(n,t){n.uniform2iv(this.addr,t)}function iM(n,t){n.uniform3iv(this.addr,t)}function sM(n,t){n.uniform4iv(this.addr,t)}function rM(n,t){n.uniform1uiv(this.addr,t)}function aM(n,t){n.uniform2uiv(this.addr,t)}function oM(n,t){n.uniform3uiv(this.addr,t)}function lM(n,t){n.uniform4uiv(this.addr,t)}function cM(n,t,e){let i=this.cache,s=t.length,r=z0(e,s);On(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=G0(Jp):a=jp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function hM(n,t,e){let i=this.cache,s=t.length,r=z0(e,s);On(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||em,r[a])}function fM(n,t,e){let i=this.cache,s=t.length,r=z0(e,s);On(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=G0(Qp):a=nm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function dM(n,t,e){let i=this.cache,s=t.length,r=z0(e,s);On(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||tm,r[a])}function uM(n){switch(n){case 5126:return Y_;case 35664:return Z_;case 35665:return K_;case 35666:return j_;case 35674:return J_;case 35675:return Q_;case 35676:return tM;case 5124:case 35670:return eM;case 35667:case 35671:return nM;case 35668:case 35672:return iM;case 35669:case 35673:return sM;case 5125:return rM;case 36294:return aM;case 36295:return oM;case 36296:return lM;case 35678:case 36198:case 36298:case 36306:case 35682:return cM;case 35679:case 36299:case 36307:return hM;case 35680:case 36300:case 36308:case 36293:return fM;case 36289:case 36303:case 36311:case 36292:return dM}}var Wf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=$_(e.type)}},Xf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=uM(e.type)}},qf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Gf=/(\w+)(\])?(\[|\.)?/g;function Up(n,t){n.seq.push(t),n.map[t.id]=t}function pM(n,t,e){let i=n.name,s=i.length;for(Gf.lastIndex=0;;){let r=Gf.exec(i),a=Gf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Up(e,c===void 0?new Wf(o,n,t):new Xf(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new qf(o),Up(e,d)),e=d}}}var Ba=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);pM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Fp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var mM=37297,gM=0;function xM(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Op=new ue;function vM(n){Le._getMatrix(Op,Le.workingColorSpace,n);let t=`mat3( ${Op.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(n)){case wo:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function kp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+xM(n.getShaderSource(t),o)}else return r}function yM(n,t){let e=vM(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _M={[Ko]:"Linear",[jo]:"Reinhard",[Jo]:"Cineon",[Qo]:"ACESFilmic",[el]:"AgX",[Or]:"Neutral",[tl]:"Custom"};function MM(n,t){let e=_M[t];return e===void 0?(oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var U0=new R;function wM(){Le.getLuminanceCoefficients(U0);let n=U0.x.toFixed(4),t=U0.y.toFixed(4),e=U0.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function SM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pl).join(`
`)}function bM(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function TM(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function pl(n){return n!==""}function Bp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var AM=/^[ \t]*#include +<([\w\d./]+)>/gm;function $f(n){return n.replace(AM,EM)}function EM(n,t){let e=Ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $f(e)}var CM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gp(n){return n.replace(CM,RM)}function RM(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var PM={[Nr]:"SHADOWMAP_TYPE_PCF",[Ua]:"SHADOWMAP_TYPE_VSM"};function IM(n){return PM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var LM={[lr]:"ENVMAP_MODE_REFRACTION"};function DM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":LM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var NM={[Mf]:"ENVMAP_BLENDING_MULTIPLY",[ep]:"ENVMAP_BLENDING_MIX",[np]:"ENVMAP_BLENDING_ADD"};function UM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":NM[n.combine]||"ENVMAP_BLENDING_NONE"}function FM(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=IM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=DM(e),d=UM(e),f=SM(e),u=bM(r),g=s.createProgram(),v,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(pl).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(pl).join(`
`),m.length>0&&(m+=`
`)):(v=[Vp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pl).join(`
`),m=[Vp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xs?"#define TONE_MAPPING":"",e.toneMapping!==xs?Ae.tonemapping_pars_fragment:"",e.toneMapping!==xs?MM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,yM("linearToOutputTexel",e.outputColorSpace),wM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pl).join(`
`)),a=$f(a),a=Bp(a,e),a=zp(a,e),o=$f(o),o=Bp(o,e),o=zp(o,e),a=Gp(a),o=Gp(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===If?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===If?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=p+v+a,_=p+m+o,M=Fp(s,s.VERTEX_SHADER,x),S=Fp(s,s.FRAGMENT_SHADER,_);s.attachShader(g,M),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(C){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(M)||"",I=s.getShaderInfoLog(S)||"",F=U.trim(),G=k.trim(),H=I.trim(),V=!0,Z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,S);else{let W=kp(s,M,"vertex"),tt=kp(s,S,"fragment");ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+W+`
`+tt)}else F!==""?oe("WebGLProgram: Program Info Log:",F):(G===""||H==="")&&(Z=!1);Z&&(C.diagnostics={runnable:V,programLog:F,vertexShader:{log:G,prefix:v},fragmentShader:{log:H,prefix:m}})}s.deleteShader(M),s.deleteShader(S),y=new Ba(s,g),b=TM(s,g)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,mM)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gM++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=S,this}var OM=0,Yf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Zf(t),e.set(t,i)),i}},Zf=class{constructor(t){this.id=OM++,this.code=t,this.usedTimes=0}};function kM(n){return n===cr||n===hl||n===fl}function BM(n,t,e,i,s,r){let a=new Aa,o=new Yf,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,b,L,C,U,k){let I=C.fog,F=U.geometry,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,V=t.get(y.envMap||G,H),Z=f[y.type],W=i.precision;y.precision!==null&&(W=i.getMaxPrecision(y.precision),W!==y.precision&&oe("WebGLProgram.getParameters:",y.precision,"not supported, using",W,"instead."));let tt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,dt=tt!==void 0?tt.length:0,nt=0;F.morphAttributes.position!==void 0&&(nt=1),F.morphAttributes.normal!==void 0&&(nt=2),F.morphAttributes.color!==void 0&&(nt=3);let Ft,j,pt,Ot;if(Z){let Pt=_s[Z];Ft=Pt.vertexShader,j=Pt.fragmentShader}else{Ft=y.vertexShader,j=y.fragmentShader;let Pt=o.getVertexShaderStage(y),Te=o.getFragmentShaderStage(y);o.update(y,Pt,Te),pt=Pt.id,Ot=Te.id}let te=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),zt=U.isInstancedMesh===!0,ke=U.isBatchedMesh===!0,$t=!!y.map,he=!!y.matcap,Oe=!!V,ot=Oe&&V.isPMREMTexture===!0,Mt=!!y.aoMap,vt=!!y.lightMap,Bt=!!y.bumpMap&&y.wireframe===!1,Et=!!y.normalMap,_e=!!y.displacementMap,ee=!!y.emissiveMap,Re=!!y.metalnessMap,Ne=!!y.roughnessMap,Ve=y.anisotropy>0,z=y.clearcoat>0,Tn=y.diffuseRoughness>0,Pe=y.dispersion>0,Je=y.retroreflectivity>0,yt=y.iridescence>0,pn=y.sheen>0,le=y.transmission>0,me=Ve&&!!y.anisotropyMap,P=z&&!!y.clearcoatMap,T=z&&!!y.clearcoatNormalMap,X=z&&!!y.clearcoatRoughnessMap,ct=Tn&&!!y.diffuseRoughnessMap,at=yt&&!!y.iridescenceMap,_t=yt&&!!y.iridescenceThicknessMap,bt=pn&&!!y.sheenColorMap,st=pn&&!!y.sheenRoughnessMap,rt=!!y.specularMap,wt=!!y.specularColorMap,Vt=!!y.specularIntensityMap,O=le&&!!y.transmissionMap,et=le&&!!y.thicknessMap,ht=!!y.gradientMap,xt=!!y.alphaMap,Ct=y.alphaTest>0,Rt=!!y.alphaHash,fe=!!y.extensions,ft=xs;y.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(ft=n.toneMapping);let be=ot?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Kt={shaderID:Z,shaderType:y.type,shaderName:y.name,vertexShader:Ft,fragmentShader:j,defines:y.defines,customVertexShaderID:pt,customFragmentShaderID:Ot,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:W,batching:ke,batchingColor:ke&&U._colorsTexture!==null,instancing:zt,instancingColor:zt&&U.instanceColor!==null,instancingMorph:zt&&U.morphTexture!==null,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Le.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:$t,matcap:he,envMap:Oe,envMapMode:Oe&&V.mapping,envMapPMREM:ot,envMapMaxLod:ot?be.length-1:null,envMapSize:ot?be[0].width:null,aoMap:Mt,lightMap:vt,bumpMap:Bt,normalMap:Et,displacementMap:_e,emissiveMap:ee,normalMapObjectSpace:Et&&y.normalMapType===rp,normalMapTangentSpace:Et&&y.normalMapType===D0,packedNormalMap:Et&&y.normalMapType===D0&&kM(y.normalMap.format),metalnessMap:Re,roughnessMap:Ne,anisotropy:Ve,anisotropyMap:me,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:Tn,diffuseRoughnessMap:ct,dispersion:Pe,retroreflection:Je,iridescence:yt,iridescenceMap:at,iridescenceThicknessMap:_t,sheen:pn,sheenColorMap:bt,sheenRoughnessMap:st,specularMap:rt,specularColorMap:wt,specularIntensityMap:Vt,transmission:le,transmissionMap:O,thicknessMap:et,gradientMap:ht,opaque:y.transparent===!1&&y.blending===Fa&&y.alphaToCoverage===!1,alphaMap:xt,alphaTest:Ct,alphaHash:Rt,combine:y.combine,mapUv:$t&&u(y.map.channel),aoMapUv:Mt&&u(y.aoMap.channel),lightMapUv:vt&&u(y.lightMap.channel),bumpMapUv:Bt&&u(y.bumpMap.channel),normalMapUv:Et&&u(y.normalMap.channel),displacementMapUv:_e&&u(y.displacementMap.channel),emissiveMapUv:ee&&u(y.emissiveMap.channel),metalnessMapUv:Re&&u(y.metalnessMap.channel),roughnessMapUv:Ne&&u(y.roughnessMap.channel),anisotropyMapUv:me&&u(y.anisotropyMap.channel),clearcoatMapUv:P&&u(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&u(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&u(y.diffuseRoughnessMap.channel),iridescenceMapUv:at&&u(y.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&u(y.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&u(y.sheenColorMap.channel),sheenRoughnessMapUv:st&&u(y.sheenRoughnessMap.channel),specularMapUv:rt&&u(y.specularMap.channel),specularColorMapUv:wt&&u(y.specularColorMap.channel),specularIntensityMapUv:Vt&&u(y.specularIntensityMap.channel),transmissionMapUv:O&&u(y.transmissionMap.channel),thicknessMapUv:et&&u(y.thicknessMap.channel),alphaMapUv:xt&&u(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Et||Ve),vertexNormals:!!F.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!F.attributes.uv&&($t||xt),fog:!!I,useFog:y.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||F.attributes.normal===void 0&&Et===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:St,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:nt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,decodeVideoTexture:$t&&y.map.isVideoTexture===!0&&Le.getTransfer(y.map.colorSpace)===He,decodeVideoTextureEmissive:ee&&y.emissiveMap.isVideoTexture===!0&&Le.getTransfer(y.emissiveMap.colorSpace)===He,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Fn,flipSided:y.side===Jn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:fe&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&y.extensions.multiDraw===!0||ke)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function v(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)b.push(L),b.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(m(b,y),p(b,y)),b.push(y.customProgramCacheKey),b.join()}function m(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function p(y,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function x(y){let b=f[y.type],L;if(b){let C=_s[b];L=Hs.clone(C.uniforms)}else L=y.uniforms;return L}function _(y,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new FM(n,b,y,s),c.push(L),h.set(b,L)),L}function M(y){if(--y.usedTimes===0){let b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function S(y){o.remove(y)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:x,acquireProgram:_,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:w}}function zM(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function GM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Hp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Wp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,g,v,m,p){let x=n[t];return x===void 0?(x={id:f.id,object:f,geometry:u,material:g,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:p},n[t]=x):(x.id=f.id,x.object=f,x.geometry=u,x.material=g,x.materialVariant=a(f),x.groupOrder=v,x.renderOrder=f.renderOrder,x.z=m,x.group=p),t++,x}function l(f,u,g,v,m,p,x){x.reversedDepth===!0&&(m=-m);let _=o(f,u,g,v,m,p);g.transmission>0?i.push(_):g.transparent===!0?s.push(_):e.push(_)}function c(f,u,g,v,m,p){let x=o(f,u,g,v,m,p);g.transmission>0?i.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function h(f,u){e.length>1&&e.sort(f||GM),i.length>1&&i.sort(u||Hp),s.length>1&&s.sort(u||Hp)}function d(){for(let f=t,u=n.length;f<u;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function VM(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Wp,n.set(i,[a])):s>=r.length?(a=new Wp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function HM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new R,color:new kt};break;case"SpotLight":e={position:new R,direction:new R,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new R,halfWidth:new R,halfHeight:new R};break}return n[t.id]=e,e}}}function WM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var XM=0;function qM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function $M(n){let t=new HM,e=WM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new R,r=new Ce,a=new Ce;function o(c){let h=0,d=0,f=0,u=0,g=0,v=0,m=0,p=0,x=0,_=0,M=0,S=0,w=0,y=0,b=0,L=0;c.sort(qM);for(let U=0,k=c.length;U<k;U++){let I=c[U],F=I.color,G=I.intensity,H=I.distance,V=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===cr?V=I.shadow.map.texture:V=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=F.r*G,d+=F.g*G,f+=F.b*G;else if(I.isSunLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,tt=e.get(I);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[g]=tt,i.sunShadowMap[g]=V;let dt=W.getViewportCount();for(let nt=0;nt<dt;nt++)i.sunShadowMatrix[v+nt]=W.getMatrix(nt),i.sunShadowCascade[v+nt]=W._cascadeData[nt];v+=dt,g++}i.sun[u]=Z,u++}else if(I.isDirectionalLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,tt=e.get(I);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize=W.mapSize,i.directionalShadow[m]=tt,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=I.shadow.matrix,S++}i.directional[m]=Z,m++}else if(I.isSpotLight){let Z=t.get(I);Z.position.setFromMatrixPosition(I.matrixWorld),Z.color.copy(F).multiplyScalar(G),Z.distance=H,Z.coneCos=Math.cos(I.angle),Z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Z.decay=I.decay,i.spot[x]=Z;let W=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,W.updateMatrices(I),I.castShadow&&L++),i.spotLightMatrix[x]=W.matrix,I.castShadow){let tt=e.get(I);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize=W.mapSize,i.spotShadow[x]=tt,i.spotShadowMap[x]=V,y++}x++}else if(I.isRectAreaLight){let Z=t.get(I);Z.color.copy(F).multiplyScalar(G),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),i.rectArea[_]=Z,_++}else if(I.isPointLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),Z.distance=I.distance,Z.decay=I.decay,I.castShadow){let W=I.shadow,tt=e.get(I);tt.shadowIntensity=W.intensity,tt.shadowBias=W.bias,tt.shadowNormalBias=W.normalBias,tt.shadowRadius=W.radius,tt.shadowMapSize=W.mapSize,tt.shadowCameraNear=W.camera.near,tt.shadowCameraFar=W.camera.far,i.pointShadow[p]=tt,i.pointShadowMap[p]=V,i.pointShadowMatrix[p]=I.shadow.matrix,w++}i.point[p]=Z,p++}else if(I.isHemisphereLight){let Z=t.get(I);Z.skyColor.copy(I.color).multiplyScalar(G),Z.groundColor.copy(I.groundColor).multiplyScalar(G),i.hemi[M]=Z,M++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2):(i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let C=i.hash;(C.sunLength!==u||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==x||C.rectAreaLength!==_||C.hemiLength!==M||C.numSunShadows!==g||C.numDirectionalShadows!==S||C.numPointShadows!==w||C.numSpotShadows!==y||C.numSpotMaps!==b)&&(i.sun.length=u,i.directional.length=m,i.spot.length=x,i.rectArea.length=_,i.point.length=p,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+b-L,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=L,C.sunLength=u,C.directionalLength=m,C.pointLength=p,C.spotLength=x,C.rectAreaLength=_,C.hemiLength=M,C.numSunShadows=g,C.numDirectionalShadows=S,C.numPointShadows=w,C.numSpotShadows=y,C.numSpotMaps=b,i.version=XM++)}function l(c,h){let d=0,f=0,u=0,g=0,v=0,m=0,p=h.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){let M=c[x];if(M.isSunLight){let S=i.sun[d];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(p),d++}else if(M.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),f++}else if(M.isSpotLight){let S=i.spot[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let S=i.rectArea[v];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let S=i.point[u];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(p),u++}else if(M.isHemisphereLight){let S=i.hemi[m];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function Xp(n){let t=new $M(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function YM(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Xp(n),t.set(s,[o])):r>=a.length?(o=new Xp(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var ZM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,KM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,jM=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],JM=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],qp=new Ce,ul=new R,Vf=new R;function QM(n,t,e){let i=new tr,s=new it,r=new it,a=new rn,o=new Oc,l=new kc,c={},h=e.maxTextureSize,d={[or]:Jn,[Jn]:or,[Fn]:Fn},f=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:ZM,fragmentShader:KM}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new ye;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new we(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nr;let p=this.type;this.render=function(w,y,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Fu&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Nr);let L=n.getRenderTarget(),C=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),k=n.state;k.setBlending(zs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let I=p!==this.type;I&&y.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(G=>G.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,G=w.length;F<G;F++){let H=w[F],V=H.shadow;if(V===void 0){oe("WebGLShadowMap:",H,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Z=V.getFrameExtents();s.multiply(Z),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,V.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||I===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Ua){if(H.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new fn(s.x,s.y,{format:cr,type:Qn,minFilter:Kn,magFilter:Kn,generateMipmaps:!1}),V.map.texture.name=H.name+".shadowMap",V.map.depthTexture=new Fs(s.x,s.y,ui),V.map.depthTexture.name=H.name+".shadowMapDepth",V.map.depthTexture.format=fs,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=hn,V.map.depthTexture.magFilter=hn}else H.isPointLight?(V.map=new ml(s.x),V.map.depthTexture=new Do(s.x,Ji)):(V.map=new fn(s.x,s.y),V.map.depthTexture=new Fs(s.x,s.y,Ji)),V.map.depthTexture.name=H.name+".shadowMap",V.map.depthTexture.format=fs,this.type===Nr?(V.map.depthTexture.compareFunction=W?Rf:Cf,V.map.depthTexture.minFilter=Kn,V.map.depthTexture.magFilter=Kn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=hn,V.map.depthTexture.magFilter=hn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let tt=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();H.isPointLight!==!0&&V.updateMatrices(H,b);let dt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let nt=0;nt<tt;nt++){let Ft=V.getCamera(nt);if(H.isPointLight){let j=V.camera,pt=V.matrix,Ot=H.distance||j.far;Ot!==j.far&&(j.far=Ot,j.updateProjectionMatrix()),ul.setFromMatrixPosition(H.matrixWorld),j.position.copy(ul),Vf.copy(j.position),Vf.add(jM[nt]),j.up.copy(JM[nt]),j.lookAt(Vf),j.updateMatrixWorld(),pt.makeTranslation(-ul.x,-ul.y,-ul.z),qp.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),V._frustum.setFromProjectionMatrix(qp,j.coordinateSystem,j.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,nt),n.clear();else{nt===0&&(n.setRenderTarget(V.map),n.clear());let j=V.getViewport(nt);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),k.viewport(a)}i=V.getFrustum(nt),M(y,b,Ft,H,dt,this.type)}V.isPointLightShadow!==!0&&this.type===Ua&&x(V,b),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(L,C,U)};function x(w,y){let b=t.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new fn(s.x,s.y,{format:cr,type:Qn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(y,null,b,f,v,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(y,null,b,u,v,null)}function _(w,y,b,L){let C=null,U=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)C=U;else if(C=b.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let k=C.uuid,I=y.uuid,F=c[k];F===void 0&&(F={},c[k]=F);let G=F[I];G===void 0&&(G=C.clone(),F[I]=G,y.addEventListener("dispose",S)),C=G}if(C.visible=y.visible,C.wireframe=y.wireframe,L===Ua?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:d[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=n.properties.get(C);k.light=b}return C}function M(w,y,b,L,C,U){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&U===Ua)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let F=t.update(w),G=w.material;if(Array.isArray(G)){let H=F.groups;for(let V=0,Z=H.length;V<Z;V++){let W=H[V],tt=G[W.materialIndex];if(tt&&tt.visible){let dt=_(w,tt,L,U);w.onBeforeShadow(n,w,y,b,F,dt,W),n.renderBufferDirect(b,null,F,dt,w,W),w.onAfterShadow(n,w,y,b,F,dt,W)}}}else if(G.visible){let H=_(w,G,L,U);w.onBeforeShadow(n,w,y,b,F,H,null),n.renderBufferDirect(b,null,F,H,w,null),w.onAfterShadow(n,w,y,b,F,H,null)}}let I=w.children;for(let F=0,G=I.length;F<G;F++)M(I[F],y,b,L,C,U)}function S(w){w.target.removeEventListener("dispose",S);for(let b in c){let L=c[b],C=w.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function t3(n,t){function e(){let O=!1,et=new rn,ht=null,xt=new rn(0,0,0,0);return{setMask:function(Ct){ht!==Ct&&!O&&(n.colorMask(Ct,Ct,Ct,Ct),ht=Ct)},setLocked:function(Ct){O=Ct},setClear:function(Ct,Rt,fe,ft,be){be===!0&&(Ct*=ft,Rt*=ft,fe*=ft),et.set(Ct,Rt,fe,ft),xt.equals(et)===!1&&(n.clearColor(Ct,Rt,fe,ft),xt.copy(et))},reset:function(){O=!1,ht=null,xt.set(-1,0,0,0)}}}function i(){let O=!1,et=!1,ht=null,xt=null,Ct=null;return{setReversed:function(Rt){if(et!==Rt){let fe=t.get("EXT_clip_control");Rt?fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.ZERO_TO_ONE_EXT):fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.NEGATIVE_ONE_TO_ONE_EXT),et=Rt;let ft=Ct;Ct=null,this.setClear(ft)}},getReversed:function(){return et},setTest:function(Rt){Rt?St(n.DEPTH_TEST):zt(n.DEPTH_TEST)},setMask:function(Rt){ht!==Rt&&!O&&(n.depthMask(Rt),ht=Rt)},setFunc:function(Rt){if(et&&(Rt=gp[Rt]),xt!==Rt){switch(Rt){case pc:n.depthFunc(n.NEVER);break;case mc:n.depthFunc(n.ALWAYS);break;case gc:n.depthFunc(n.LESS);break;case Ma:n.depthFunc(n.LEQUAL);break;case xc:n.depthFunc(n.EQUAL);break;case vc:n.depthFunc(n.GEQUAL);break;case yc:n.depthFunc(n.GREATER);break;case _c:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xt=Rt}},setLocked:function(Rt){O=Rt},setClear:function(Rt){Ct!==Rt&&(Ct=Rt,et&&(Rt=1-Rt),n.clearDepth(Rt))},reset:function(){O=!1,ht=null,xt=null,Ct=null,et=!1}}}function s(){let O=!1,et=null,ht=null,xt=null,Ct=null,Rt=null,fe=null,ft=null,be=null;return{setTest:function(Kt){O||(Kt?St(n.STENCIL_TEST):zt(n.STENCIL_TEST))},setMask:function(Kt){et!==Kt&&!O&&(n.stencilMask(Kt),et=Kt)},setFunc:function(Kt,Pt,Te){(ht!==Kt||xt!==Pt||Ct!==Te)&&(n.stencilFunc(Kt,Pt,Te),ht=Kt,xt=Pt,Ct=Te)},setOp:function(Kt,Pt,Te){(Rt!==Kt||fe!==Pt||ft!==Te)&&(n.stencilOp(Kt,Pt,Te),Rt=Kt,fe=Pt,ft=Te)},setLocked:function(Kt){O=Kt},setClear:function(Kt){be!==Kt&&(n.clearStencil(Kt),be=Kt)},reset:function(){O=!1,et=null,ht=null,xt=null,Ct=null,Rt=null,fe=null,ft=null,be=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,g=[],v=null,m=!1,p=null,x=null,_=null,M=null,S=null,w=null,y=null,b=new kt(0,0,0),L=0,C=!1,U=null,k=null,I=null,F=null,G=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Z=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=Z>=1):W.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=Z>=2);let tt=null,dt={},nt=n.getParameter(n.SCISSOR_BOX),Ft=n.getParameter(n.VIEWPORT),j=new rn().fromArray(nt),pt=new rn().fromArray(Ft);function Ot(O,et,ht,xt){let Ct=new Uint8Array(4),Rt=n.createTexture();n.bindTexture(O,Rt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let fe=0;fe<ht;fe++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(et,0,n.RGBA,1,1,xt,0,n.RGBA,n.UNSIGNED_BYTE,Ct):n.texImage2D(et+fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ct);return Rt}let te={};te[n.TEXTURE_2D]=Ot(n.TEXTURE_2D,n.TEXTURE_2D,1),te[n.TEXTURE_CUBE_MAP]=Ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[n.TEXTURE_2D_ARRAY]=Ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),te[n.TEXTURE_3D]=Ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(n.DEPTH_TEST),a.setFunc(Ma),Et(!1),_e(gf),St(n.CULL_FACE),vt(zs);function St(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function zt(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function ke(O,et){return O===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===et&&f[n.READ_FRAMEBUFFER]===et?!1:(n.bindFramebuffer(n.FRAMEBUFFER,et),f[n.DRAW_FRAMEBUFFER]=et,f[n.READ_FRAMEBUFFER]=et,!0):f[O]===et?!1:(n.bindFramebuffer(O,et),f[O]=et,!0)}function $t(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),f[O]||null}function he(O,et){let ht=g,xt=!1;if(O){ht=u.get(et),ht===void 0&&(ht=[],u.set(et,ht));let Ct=O.textures;if(ht.length!==Ct.length||ht[0]!==n.COLOR_ATTACHMENT0){for(let Rt=0,fe=Ct.length;Rt<fe;Rt++)ht[Rt]=n.COLOR_ATTACHMENT0+Rt;ht.length=Ct.length,xt=!0}}else ht[0]!==n.BACK&&(ht[0]=n.BACK,xt=!0);xt&&n.drawBuffers(ht)}function Oe(O){return v!==O?(n.useProgram(O),v=O,!0):!1}let ot={[Fr]:n.FUNC_ADD,[ku]:n.FUNC_SUBTRACT,[Bu]:n.FUNC_REVERSE_SUBTRACT};ot[zu]=n.MIN,ot[Gu]=n.MAX;let Mt={[Vu]:n.ZERO,[Hu]:n.ONE,[Wu]:n.SRC_COLOR,[yf]:n.SRC_ALPHA,[Ku]:n.SRC_ALPHA_SATURATE,[Yu]:n.DST_COLOR,[qu]:n.DST_ALPHA,[Xu]:n.ONE_MINUS_SRC_COLOR,[_f]:n.ONE_MINUS_SRC_ALPHA,[Zu]:n.ONE_MINUS_DST_COLOR,[$u]:n.ONE_MINUS_DST_ALPHA,[ju]:n.CONSTANT_COLOR,[Ju]:n.ONE_MINUS_CONSTANT_COLOR,[Qu]:n.CONSTANT_ALPHA,[tp]:n.ONE_MINUS_CONSTANT_ALPHA};function vt(O,et,ht,xt,Ct,Rt,fe,ft,be,Kt){if(O===zs){m===!0&&(zt(n.BLEND),m=!1);return}if(m===!1&&(St(n.BLEND),m=!0),O!==Ou){if(O!==p||Kt!==C){if((x!==Fr||S!==Fr)&&(n.blendEquation(n.FUNC_ADD),x=Fr,S=Fr),Kt)switch(O){case Fa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ur:n.blendFunc(n.ONE,n.ONE);break;case xf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ce("WebGLState: Invalid blending: ",O);break}else switch(O){case Fa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case xf:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vf:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",O);break}_=null,M=null,w=null,y=null,b.set(0,0,0),L=0,p=O,C=Kt}return}Ct=Ct||et,Rt=Rt||ht,fe=fe||xt,(et!==x||Ct!==S)&&(n.blendEquationSeparate(ot[et],ot[Ct]),x=et,S=Ct),(ht!==_||xt!==M||Rt!==w||fe!==y)&&(n.blendFuncSeparate(Mt[ht],Mt[xt],Mt[Rt],Mt[fe]),_=ht,M=xt,w=Rt,y=fe),(ft.equals(b)===!1||be!==L)&&(n.blendColor(ft.r,ft.g,ft.b,be),b.copy(ft),L=be),p=O,C=!1}function Bt(O,et){O.side===Fn?zt(n.CULL_FACE):St(n.CULL_FACE);let ht=O.side===Jn;et&&(ht=!ht),Et(ht),O.blending===Fa&&O.transparent===!1?vt(zs):vt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let xt=O.stencilWrite;o.setTest(xt),xt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Re(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?St(n.SAMPLE_ALPHA_TO_COVERAGE):zt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Et(O){U!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),U=O)}function _e(O){O!==Nu?(St(n.CULL_FACE),O!==k&&(O===gf?n.cullFace(n.BACK):O===Uu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):zt(n.CULL_FACE),k=O}function ee(O){O!==I&&(V&&n.lineWidth(O),I=O)}function Re(O,et,ht){O?(St(n.POLYGON_OFFSET_FILL),(F!==et||G!==ht)&&(F=et,G=ht,a.getReversed()&&(et=-et,ht=-ht),n.polygonOffset(et,ht))):zt(n.POLYGON_OFFSET_FILL)}function Ne(O){O?St(n.SCISSOR_TEST):zt(n.SCISSOR_TEST)}function Ve(O){O===void 0&&(O=n.TEXTURE0+H-1),tt!==O&&(n.activeTexture(O),tt=O)}function z(O,et,ht){ht===void 0&&(tt===null?ht=n.TEXTURE0+H-1:ht=tt);let xt=dt[ht];xt===void 0&&(xt={type:void 0,texture:void 0},dt[ht]=xt),(xt.type!==O||xt.texture!==et)&&(tt!==ht&&(n.activeTexture(ht),tt=ht),n.bindTexture(O,et||te[O]),xt.type=O,xt.texture=et)}function Tn(){let O=dt[tt];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Pe(){try{n.compressedTexImage2D(...arguments)}catch(O){ce("WebGLState:",O)}}function Je(){try{n.compressedTexImage3D(...arguments)}catch(O){ce("WebGLState:",O)}}function yt(){try{n.texSubImage2D(...arguments)}catch(O){ce("WebGLState:",O)}}function pn(){try{n.texSubImage3D(...arguments)}catch(O){ce("WebGLState:",O)}}function le(){try{n.compressedTexSubImage2D(...arguments)}catch(O){ce("WebGLState:",O)}}function me(){try{n.compressedTexSubImage3D(...arguments)}catch(O){ce("WebGLState:",O)}}function P(){try{n.texStorage2D(...arguments)}catch(O){ce("WebGLState:",O)}}function T(){try{n.texStorage3D(...arguments)}catch(O){ce("WebGLState:",O)}}function X(){try{n.texImage2D(...arguments)}catch(O){ce("WebGLState:",O)}}function ct(){try{n.texImage3D(...arguments)}catch(O){ce("WebGLState:",O)}}function at(O){return d[O]!==void 0?d[O]:n.getParameter(O)}function _t(O,et){d[O]!==et&&(n.pixelStorei(O,et),d[O]=et)}function bt(O){j.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),j.copy(O))}function st(O){pt.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),pt.copy(O))}function rt(O,et){let ht=c.get(et);ht===void 0&&(ht=new WeakMap,c.set(et,ht));let xt=ht.get(O);xt===void 0&&(xt=n.getUniformBlockIndex(et,O.name),n.uniformBlockBinding(et,xt,xt),ht.set(O,xt))}function wt(O,et,ht){let Ct=c.get(et).get(O);l[Ct]!==ht&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ct,ht),l[Ct]=ht)}function Vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},tt=null,dt={},f={},l={},u=new WeakMap,g=[],v=null,m=!1,p=null,x=null,_=null,M=null,S=null,w=null,y=null,b=new kt(0,0,0),L=0,C=!1,U=null,k=null,I=null,F=null,G=null,j.set(0,0,n.canvas.width,n.canvas.height),pt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:zt,bindFramebuffer:ke,getBoundFramebuffer:$t,drawBuffers:he,useProgram:Oe,setBlending:vt,setMaterial:Bt,setFlipSided:Et,setCullFace:_e,setLineWidth:ee,setPolygonOffset:Re,setScissorTest:Ne,activeTexture:Ve,bindTexture:z,unbindTexture:Tn,compressedTexImage2D:Pe,compressedTexImage3D:Je,texImage2D:X,texImage3D:ct,pixelStorei:_t,getParameter:at,updateUBOMapping:rt,uniformBlockBinding:wt,texStorage2D:P,texStorage3D:T,texSubImage2D:yt,texSubImage3D:pn,compressedTexSubImage2D:le,compressedTexSubImage3D:me,scissor:bt,viewport:st,reset:Vt}}function e3(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap,d=new Set,f,u=new WeakMap,g=new Set,v=new FinalizationRegistry(P=>g.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,T){return m?new OffscreenCanvas(P,T):So("canvas")}function x(P,T,X){let ct=1,at=me(P);if((at.width>X||at.height>X)&&(ct=X/Math.max(at.width,at.height)),ct<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let _t=Math.floor(ct*at.width),bt=Math.floor(ct*at.height);f===void 0&&(f=p(_t,bt));let st=T?p(_t,bt):f;return st.width=_t,st.height=bt,st.getContext("2d").drawImage(P,0,0,_t,bt),oe("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+_t+"x"+bt+")."),st}else return"data"in P&&oe("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),P;return P}function _(P){return P.type===ui&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){n.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(P,T,X,ct,at,_t=!1){if(P!==null){if(n[P]!==void 0)return n[P];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let bt;ct&&(bt=t.get("EXT_texture_norm16"),bt||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=T;if(T===n.RED&&(X===n.FLOAT&&(st=n.R32F),X===n.HALF_FLOAT&&(st=n.R16F),X===n.UNSIGNED_BYTE&&(st=n.R8),X===n.UNSIGNED_SHORT&&bt&&(st=bt.R16_EXT),X===n.SHORT&&bt&&(st=bt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(st=n.R8UI),X===n.UNSIGNED_SHORT&&(st=n.R16UI),X===n.UNSIGNED_INT&&(st=n.R32UI),X===n.BYTE&&(st=n.R8I),X===n.SHORT&&(st=n.R16I),X===n.INT&&(st=n.R32I)),T===n.RG&&(X===n.FLOAT&&(st=n.RG32F),X===n.HALF_FLOAT&&(st=n.RG16F),X===n.UNSIGNED_BYTE&&(st=n.RG8),X===n.UNSIGNED_SHORT&&bt&&(st=bt.RG16_EXT),X===n.SHORT&&bt&&(st=bt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(st=n.RG8UI),X===n.UNSIGNED_SHORT&&(st=n.RG16UI),X===n.UNSIGNED_INT&&(st=n.RG32UI),X===n.BYTE&&(st=n.RG8I),X===n.SHORT&&(st=n.RG16I),X===n.INT&&(st=n.RG32I)),T===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(st=n.RGB8UI),X===n.UNSIGNED_SHORT&&(st=n.RGB16UI),X===n.UNSIGNED_INT&&(st=n.RGB32UI),X===n.BYTE&&(st=n.RGB8I),X===n.SHORT&&(st=n.RGB16I),X===n.INT&&(st=n.RGB32I)),T===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(st=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(st=n.RGBA16UI),X===n.UNSIGNED_INT&&(st=n.RGBA32UI),X===n.BYTE&&(st=n.RGBA8I),X===n.SHORT&&(st=n.RGBA16I),X===n.INT&&(st=n.RGBA32I)),T===n.RGB&&(X===n.UNSIGNED_SHORT&&bt&&(st=bt.RGB16_EXT),X===n.SHORT&&bt&&(st=bt.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(st=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(st=n.R11F_G11F_B10F)),T===n.RGBA){let rt=_t?wo:Le.getTransfer(at);X===n.FLOAT&&(st=n.RGBA32F),X===n.HALF_FLOAT&&(st=n.RGBA16F),X===n.UNSIGNED_BYTE&&(st=rt===He?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&bt&&(st=bt.RGBA16_EXT),X===n.SHORT&&bt&&(st=bt.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(st=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(st=n.RGB5_A1)}return(st===n.R16F||st===n.R32F||st===n.RG16F||st===n.RG32F||st===n.RGBA16F||st===n.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function y(P,T){let X;return P?T===null||T===Ji||T===Br?X=n.DEPTH24_STENCIL8:T===ui?X=n.DEPTH32F_STENCIL8:T===Oa&&(X=n.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ji||T===Br?X=n.DEPTH_COMPONENT24:T===ui?X=n.DEPTH_COMPONENT32F:T===Oa&&(X=n.DEPTH_COMPONENT16),X}function b(P,T){return _(P)===!0||P.isFramebufferTexture&&P.minFilter!==hn&&P.minFilter!==Kn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function L(P){let T=new WeakRef(P);i.get(P).__ref=T,g.add(T),v.register(P,T,T)}function C(P){let T=i.get(P).__ref;T!==void 0&&(g.delete(T),v.unregister(T))}function U(P){I(P.target)}function k(P){F(P.target)}function I(P){P.removeEventListener("dispose",U),C(P),H(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function F(P){P.removeEventListener("dispose",k),C(P),Z(P)}function G(){for(let P of g){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):I(T))}g.clear(),d.clear()}function H(P){let T=i.get(P);if(T.__webglInit===void 0)return;let X=P.source,ct=u.get(X);if(ct){let at=ct[T.__cacheKey];at.usedTimes--,at.usedTimes===0&&V(P),Object.keys(ct).length===0&&u.delete(X)}i.remove(P)}function V(P){let T=i.get(P);n.deleteTexture(T.__webglTexture);let X=P.source,ct=u.get(X);delete ct[T.__cacheKey],a.memory.textures--}function Z(P){let T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=P.depthTexture;if(X&&X.renderTarget===P&&I(X),P.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(T.__webglFramebuffer[at]))for(let _t=0;_t<T.__webglFramebuffer[at].length;_t++)n.deleteFramebuffer(T.__webglFramebuffer[at][_t]);else n.deleteFramebuffer(T.__webglFramebuffer[at]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[at])}else{if(Array.isArray(T.__webglFramebuffer))for(let at=0;at<T.__webglFramebuffer.length;at++)n.deleteFramebuffer(T.__webglFramebuffer[at]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let at=0;at<T.__webglColorRenderbuffer.length;at++)T.__webglColorRenderbuffer[at]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[at]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ct=P.textures;for(let at=0,_t=ct.length;at<_t;at++){let bt=i.get(ct[at]);bt.__webglTexture&&(n.deleteTexture(bt.__webglTexture),a.memory.textures--),i.remove(ct[at])}i.remove(P)}let W=0;function tt(){W=0}function dt(){return W}function nt(P){W=P}function Ft(){let P=W;return P>=s.maxTextures&&oe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,P}function j(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function pt(P,T){let X=i.get(P);if(P.isVideoTexture&&pn(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&X.__version!==P.version){let ct=P.image;if(ct===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(X,P,T);return}}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+T)}function Ot(P,T){let X=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){vt(X,P,T);return}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+T)}function te(P,T){let X=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){vt(X,P,T);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+T)}function St(P,T){let X=i.get(P);if(P.version>0&&X.__version!==P.version){Bt(X,P,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+T)}let zt={[Mc]:n.REPEAT,[cs]:n.CLAMP_TO_EDGE,[wc]:n.MIRRORED_REPEAT},ke={[hn]:n.NEAREST,[Kc]:n.NEAREST_MIPMAP_NEAREST,[Sf]:n.NEAREST_MIPMAP_LINEAR,[Kn]:n.LINEAR,[ip]:n.LINEAR_MIPMAP_NEAREST,[kr]:n.LINEAR_MIPMAP_LINEAR},$t={[op]:n.NEVER,[Pf]:n.ALWAYS,[lp]:n.LESS,[Cf]:n.LEQUAL,[cp]:n.EQUAL,[Rf]:n.GEQUAL,[hp]:n.GREATER,[fp]:n.NOTEQUAL};function he(P,T){let X=T.magFilter,ct=T.minFilter;if(T.type===ui&&T.format!==fs&&T.format!==vs&&t.has("OES_texture_float_linear")===!1&&((X!==hn||ct!==hn&&ct!==Kc)&&hs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=hn,ct=ct!==hn&&ct!==Kn&&T.mipmaps.length>0?Kc:hn),n.texParameteri(P,n.TEXTURE_WRAP_S,zt[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,zt[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,zt[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ke[X]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ke[ct]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,$t[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===hn||T.minFilter!==Sf&&T.minFilter!==kr||T.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Oe(P,T){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",U),L(T));let ct=T.source,at=u.get(ct);at===void 0&&(at={},u.set(ct,at));let _t=j(T);if(_t!==P.__cacheKey){at[_t]===void 0&&(at[_t]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),at[_t].usedTimes++;let bt=at[P.__cacheKey];bt!==void 0&&(at[P.__cacheKey].usedTimes--,bt.usedTimes===0&&V(T)),P.__cacheKey=_t,P.__webglTexture=at[_t].texture}return X}function ot(P,T,X){return Math.floor(Math.floor(P/X)/T)}function Mt(P,T,X,ct){let _t=P.updateRanges;if(_t.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,X,ct,T.data);else{_t.sort((Vt,O)=>Vt.start-O.start);let bt=0;for(let Vt=1;Vt<_t.length;Vt++){let O=_t[bt],et=_t[Vt],ht=O.start+O.count,xt=ot(et.start,T.width,4),Ct=ot(O.start,T.width,4);et.start<=ht+1&&xt===Ct&&ot(et.start+et.count-1,T.width,4)===xt?O.count=Math.max(O.count,et.start+et.count-O.start):(++bt,_t[bt]=et)}_t.length=bt+1;let st=e.getParameter(n.UNPACK_ROW_LENGTH),rt=e.getParameter(n.UNPACK_SKIP_PIXELS),wt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Vt=0,O=_t.length;Vt<O;Vt++){let et=_t[Vt],ht=Math.floor(et.start/4),xt=Math.ceil(et.count/4),Ct=ht%T.width,Rt=Math.floor(ht/T.width),fe=xt,ft=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(n.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(n.TEXTURE_2D,0,Ct,Rt,fe,ft,X,ct,T.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,st),e.pixelStorei(n.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(n.UNPACK_SKIP_ROWS,wt)}}function vt(P,T,X){let ct=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ct=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ct=n.TEXTURE_3D);let at=Oe(P,T),_t=T.source;e.bindTexture(ct,P.__webglTexture,n.TEXTURE0+X);let bt=i.get(_t);if(_t.version!==bt.__version||at===!0){if(e.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ft=Le.getPrimaries(Le.workingColorSpace),be=T.colorSpace===Vs?null:Le.getPrimaries(T.colorSpace),Kt=T.colorSpace===Vs||ft===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let rt=x(T.image,!1,s.maxTextureSize);rt=le(T,rt);let wt=r.convert(T.format,T.colorSpace),Vt=r.convert(T.type),O=w(T.internalFormat,wt,Vt,T.normalized,T.colorSpace,T.isVideoTexture);he(ct,T);let et,ht=T.mipmaps,xt=T.isVideoTexture!==!0,Ct=bt.__version===void 0||at===!0,Rt=_t.dataReady,fe=b(T,rt);if(T.isDepthTexture)O=y(T.format===vs,T.type),Ct&&(xt?e.texStorage2D(n.TEXTURE_2D,1,O,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,O,rt.width,rt.height,0,wt,Vt,null));else if(T.isDataTexture)if(ht.length>0){xt&&Ct&&e.texStorage2D(n.TEXTURE_2D,fe,O,ht[0].width,ht[0].height);for(let ft=0,be=ht.length;ft<be;ft++)et=ht[ft],xt?Rt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,et.width,et.height,wt,Vt,et.data):e.texImage2D(n.TEXTURE_2D,ft,O,et.width,et.height,0,wt,Vt,et.data);T.generateMipmaps=!1}else xt?(Ct&&e.texStorage2D(n.TEXTURE_2D,fe,O,rt.width,rt.height),Rt&&Mt(T,rt,wt,Vt)):e.texImage2D(n.TEXTURE_2D,0,O,rt.width,rt.height,0,wt,Vt,rt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){xt&&Ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,fe,O,ht[0].width,ht[0].height,rt.depth);for(let ft=0,be=ht.length;ft<be;ft++)if(et=ht[ft],T.format!==Qi)if(wt!==null)if(xt){if(Rt)if(T.layerUpdates.size>0){let Kt=zf(et.width,et.height,T.format,T.type);for(let Pt of T.layerUpdates){let Te=et.data.subarray(Pt*Kt/et.data.BYTES_PER_ELEMENT,(Pt+1)*Kt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,Pt,et.width,et.height,1,wt,Te)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,et.width,et.height,rt.depth,wt,et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,O,et.width,et.height,rt.depth,0,et.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,et.width,et.height,rt.depth,wt,Vt,et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,O,et.width,et.height,rt.depth,0,wt,Vt,et.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{xt&&Ct&&e.texStorage2D(n.TEXTURE_2D,fe,O,ht[0].width,ht[0].height);for(let ft=0,be=ht.length;ft<be;ft++)et=ht[ft],T.format!==Qi?wt!==null?xt?Rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,et.width,et.height,wt,et.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,O,et.width,et.height,0,et.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Rt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,et.width,et.height,wt,Vt,et.data):e.texImage2D(n.TEXTURE_2D,ft,O,et.width,et.height,0,wt,Vt,et.data)}else if(T.isDataArrayTexture)if(xt){if(Ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,fe,O,rt.width,rt.height,rt.depth),Rt)if(T.layerUpdates.size>0){let ft=zf(rt.width,rt.height,T.format,T.type);for(let be of T.layerUpdates){let Kt=rt.data.subarray(be*ft/rt.data.BYTES_PER_ELEMENT,(be+1)*ft/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,be,rt.width,rt.height,1,wt,Vt,Kt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,wt,Vt,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,O,rt.width,rt.height,rt.depth,0,wt,Vt,rt.data);else if(T.isData3DTexture)xt?(Ct&&e.texStorage3D(n.TEXTURE_3D,fe,O,rt.width,rt.height,rt.depth),Rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,wt,Vt,rt.data)):e.texImage3D(n.TEXTURE_3D,0,O,rt.width,rt.height,rt.depth,0,wt,Vt,rt.data);else if(T.isFramebufferTexture){if(Ct)if(xt)e.texStorage2D(n.TEXTURE_2D,fe,O,rt.width,rt.height);else{let ft=rt.width,be=rt.height;for(let Kt=0;Kt<fe;Kt++)e.texImage2D(n.TEXTURE_2D,Kt,O,ft,be,0,wt,Vt,null),ft>>=1,be>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ft=n.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==ft){ft.appendChild(rt),d.add(T),ft.onpaint=Te=>{let An=Te.changedElements;for(let Hi of d)An.includes(Hi.image)&&(Hi.needsUpdate=!0)},ft.requestPaint();return}let be;try{be=ft.getElementImageDefaultSize(rt)}catch(Te){if(Te.name!=="InvalidStateError")throw Te;ft.requestPaint();return}let Kt=Math.ceil(be.width),Pt=Math.ceil(be.height);if(Kt===0||Pt===0)return;(Ct||P.__width!==Kt||P.__height!==Pt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Kt,Pt,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Kt,P.__height=Pt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,rt,{width:Kt,height:Pt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ht.length>0){if(xt&&Ct){let ft=me(ht[0]);e.texStorage2D(n.TEXTURE_2D,fe,O,ft.width,ft.height)}for(let ft=0,be=ht.length;ft<be;ft++)et=ht[ft],xt?Rt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,wt,Vt,et):e.texImage2D(n.TEXTURE_2D,ft,O,wt,Vt,et);T.generateMipmaps=!1}else if(xt){if(Ct){let ft=me(rt);e.texStorage2D(n.TEXTURE_2D,fe,O,ft.width,ft.height)}Rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt,Vt,rt)}else e.texImage2D(n.TEXTURE_2D,0,O,wt,Vt,rt);_(T)&&T.mipmapsAutoUpdate===!0&&M(ct),bt.__version=_t.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Bt(P,T,X){if(T.image.length!==6)return;let ct=Oe(P,T),at=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+X);let _t=i.get(at);if(at.version!==_t.__version||ct===!0){e.activeTexture(n.TEXTURE0+X);let bt=Le.getPrimaries(Le.workingColorSpace),st=T.colorSpace===Vs?null:Le.getPrimaries(T.colorSpace),rt=T.colorSpace===Vs||bt===st?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let wt=T.isCompressedTexture||T.image[0].isCompressedTexture,Vt=T.image[0]&&T.image[0].isDataTexture,O=[];for(let Pt=0;Pt<6;Pt++)!wt&&!Vt?O[Pt]=x(T.image[Pt],!0,s.maxCubemapSize):O[Pt]=Vt?T.image[Pt].image:T.image[Pt],O[Pt]=le(T,O[Pt]);let et=O[0],ht=r.convert(T.format,T.colorSpace),xt=r.convert(T.type),Ct=w(T.internalFormat,ht,xt,T.normalized,T.colorSpace),Rt=T.isVideoTexture!==!0,fe=_t.__version===void 0||ct===!0,ft=at.dataReady,be=b(T,et);he(n.TEXTURE_CUBE_MAP,T);let Kt;if(T.isDepthTexture){if(Ct=y(T.format===vs,T.type),fe)if(Rt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ct,et.width,et.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Ct,et.width,et.height,0,ht,xt,null)}else if(wt){Rt&&fe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,be,Ct,et.width,et.height);for(let Pt=0;Pt<6;Pt++){Kt=O[Pt].mipmaps;for(let Te=0;Te<Kt.length;Te++){let An=Kt[Te];T.format!==Qi?ht!==null?Rt?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Te,0,0,An.width,An.height,ht,An.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Te,Ct,An.width,An.height,0,An.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Te,0,0,An.width,An.height,ht,xt,An.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Te,Ct,An.width,An.height,0,ht,xt,An.data)}}}else{if(Kt=T.mipmaps,Rt&&fe){Kt.length>0&&be++;let Pt=me(O[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,be,Ct,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(Vt){Rt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,O[Pt].width,O[Pt].height,ht,xt,O[Pt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Ct,O[Pt].width,O[Pt].height,0,ht,xt,O[Pt].data);for(let Te=0;Te<Kt.length;Te++){let Hi=Kt[Te].image[Pt].image;Rt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Te+1,0,0,Hi.width,Hi.height,ht,xt,Hi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Te+1,Ct,Hi.width,Hi.height,0,ht,xt,Hi.data)}}else{Rt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,ht,xt,O[Pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Ct,ht,xt,O[Pt]);for(let Te=0;Te<Kt.length;Te++){let An=Kt[Te];Rt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Te+1,0,0,ht,xt,An.image[Pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Te+1,Ct,ht,xt,An.image[Pt])}}}_(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),_t.__version=at.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Et(P,T,X,ct,at,_t){let bt=r.convert(X.format,X.colorSpace),st=r.convert(X.type),rt=w(X.internalFormat,bt,st,X.normalized,X.colorSpace),wt=i.get(T),Vt=i.get(X);if(Vt.__renderTarget=T,!wt.__hasExternalTextures){let O=Math.max(1,T.width>>_t),et=Math.max(1,T.height>>_t);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,_t,rt,O,et,T.depth,0,bt,st,null):e.texImage2D(at,_t,rt,O,et,0,bt,st,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),yt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,at,Vt.__webglTexture,0,Je(T)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ct,at,Vt.__webglTexture,_t),e.bindFramebuffer(n.FRAMEBUFFER,null)}function _e(P,T,X){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){let ct=T.depthTexture,at=ct&&ct.isDepthTexture?ct.type:null,_t=y(T.stencilBuffer,at),bt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;yt(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Je(T),_t,T.width,T.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Je(T),_t,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,_t,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,P)}else{let ct=T.textures;for(let at=0;at<ct.length;at++){let _t=ct[at],bt=r.convert(_t.format,_t.colorSpace),st=r.convert(_t.type),rt=w(_t.internalFormat,bt,st,_t.normalized,_t.colorSpace);yt(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Je(T),rt,T.width,T.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,Je(T),rt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,rt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ee(P,T,X){let ct=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=i.get(T.depthTexture);at.__renderTarget=T;let _t=ct?T.depthTexture.image[0]:T.depthTexture.image;(!at.__webglTexture||_t.width!==T.width||_t.height!==T.height)&&(_t.width=T.width,_t.height=T.height,T.depthTexture.needsUpdate=!0),ct?St(T.depthTexture,0):pt(T.depthTexture,0);let bt=at.__webglTexture,st=Je(T),rt=ct?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,wt=T.depthTexture.format===vs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===fs)yt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,wt,rt,bt,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,wt,rt,bt,0);else if(T.depthTexture.format===vs)yt(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,wt,rt,bt,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,wt,rt,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Re(P){let T=i.get(P),X=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let ct=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ct){let at=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ct.removeEventListener("dispose",at)};ct.addEventListener("dispose",at),T.__depthDisposeCallback=at}T.__boundDepthTexture=ct}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let ct=0;ct<6;ct++)ee(T.__webglFramebuffer[ct],P,ct);else P.texture.mipmaps.length>0?ee(T.__webglFramebuffer[0],P,0):ee(T.__webglFramebuffer,P,0);else if(X){T.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ct]),T.__webglDepthbuffer[ct]===void 0)T.__webglDepthbuffer[ct]=n.createRenderbuffer(),_e(T.__webglDepthbuffer[ct],P,!1);else{let at=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=T.__webglDepthbuffer[ct];n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,_t)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),_e(T.__webglDepthbuffer,P,!1);else{let at=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,_t)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ne(P,T,X){let ct=i.get(P);T!==void 0&&Et(ct.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Re(P)}function Ve(P){let T=P.texture,X=i.get(P),ct=i.get(T);P.addEventListener("dispose",k),L(P);let at=P.textures,_t=P.isWebGLCubeRenderTarget===!0,bt=at.length>1;if(bt||(ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture()),ct.__version=T.version,a.memory.textures++),_t){X.__webglFramebuffer=[];for(let st=0;st<6;st++)if(T.mipmaps.length>0){X.__webglFramebuffer[st]=[];for(let rt=0;rt<T.mipmaps.length;rt++)X.__webglFramebuffer[st][rt]=n.createFramebuffer()}else X.__webglFramebuffer[st]=n.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let st=0;st<T.mipmaps.length;st++)X.__webglFramebuffer[st]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(bt)for(let st=0,rt=at.length;st<rt;st++){let wt=i.get(at[st]);wt.__webglTexture===void 0&&(wt.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&yt(P)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let st=0;st<at.length;st++){let rt=at[st];X.__webglColorRenderbuffer[st]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[st]);let wt=r.convert(rt.format,rt.colorSpace),Vt=r.convert(rt.type),O=w(rt.internalFormat,wt,Vt,rt.normalized,rt.colorSpace,P.isXRRenderTarget===!0),et=Je(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,et,O,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,X.__webglColorRenderbuffer[st])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),_e(X.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_t){e.bindTexture(n.TEXTURE_CUBE_MAP,ct.__webglTexture),he(n.TEXTURE_CUBE_MAP,T);for(let st=0;st<6;st++)if(T.mipmaps.length>0)for(let rt=0;rt<T.mipmaps.length;rt++)Et(X.__webglFramebuffer[st][rt],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,rt);else Et(X.__webglFramebuffer[st],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);_(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let st=0,rt=at.length;st<rt;st++){let wt=at[st],Vt=i.get(wt),O=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(O=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,Vt.__webglTexture),he(O,wt),Et(X.__webglFramebuffer,P,wt,n.COLOR_ATTACHMENT0+st,O,0),_(wt)&&M(O)}e.unbindTexture()}else{let st=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(st=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,ct.__webglTexture),he(st,T),T.mipmaps.length>0)for(let rt=0;rt<T.mipmaps.length;rt++)Et(X.__webglFramebuffer[rt],P,T,n.COLOR_ATTACHMENT0,st,rt);else Et(X.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,st,0);_(T)?M(st):T.mipmaps.length>0&&n.texParameteri(st,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Re(P)}function z(P){let T=P.textures;for(let X=0,ct=T.length;X<ct;X++){let at=T[X];if(_(at)&&at.mipmapsAutoUpdate===!0){let _t=S(P),bt=i.get(at).__webglTexture;e.bindTexture(_t,bt),M(_t),e.unbindTexture()}}}let Tn=[];function Pe(P){if(P.samples>0){if(yt(P)===!1){let T=P.textures,X=P.width,ct=P.height,at=n.COLOR_BUFFER_BIT,_t=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=i.get(P),st=T.length>1;if(st)for(let wt=0;wt<T.length;wt++)e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let wt=0;wt<T.length;wt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),st){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,bt.__webglColorRenderbuffer[wt]);let Vt=i.get(T[wt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Vt,0)}n.blitFramebuffer(0,0,X,ct,0,0,X,ct,at,n.NEAREST),l===!0&&(Tn.length=0,Tn.push(n.COLOR_ATTACHMENT0+wt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Tn.push(_t),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Tn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),st)for(let wt=0;wt<T.length;wt++){e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,bt.__webglColorRenderbuffer[wt]);let Vt=i.get(T[wt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,Vt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Je(P){return Math.min(s.maxSamples,P.samples)}function yt(P){let T=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function pn(P){let T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function le(P,T){let X=P.colorSpace,ct=P.format,at=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==Mo&&X!==Vs&&(Le.getTransfer(X)===He?(ct!==Qi||at!==mi)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",X)),T}function me(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ft,this.resetTextureUnits=tt,this.getTextureUnits=dt,this.setTextureUnits=nt,this.setTexture2D=pt,this.setTexture2DArray=Ot,this.setTexture3D=te,this.setTextureCube=St,this.rebindTextures=Ne,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=yt,this.dispose=G}function n3(n,t){function e(i,s=Vs){let r,a=Le.getTransfer(s);if(i===mi)return n.UNSIGNED_BYTE;if(i===Jc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Qc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Af)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===bf)return n.BYTE;if(i===Tf)return n.SHORT;if(i===Oa)return n.UNSIGNED_SHORT;if(i===jc)return n.INT;if(i===Ji)return n.UNSIGNED_INT;if(i===ui)return n.FLOAT;if(i===Qn)return n.HALF_FLOAT;if(i===Ef)return n.ALPHA;if(i===rl)return n.RGB;if(i===Qi)return n.RGBA;if(i===fs)return n.DEPTH_COMPONENT;if(i===vs)return n.DEPTH_STENCIL;if(i===ka)return n.RED;if(i===t0)return n.RED_INTEGER;if(i===cr)return n.RG;if(i===e0)return n.RG_INTEGER;if(i===n0)return n.RGBA_INTEGER;if(i===al||i===ol||i===ll||i===cl)if(a===He)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===al)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===al)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ol)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ll)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===cl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===i0||i===s0||i===r0||i===a0)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===i0)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===s0)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===r0)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===a0)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===o0||i===l0||i===c0||i===h0||i===f0||i===hl||i===d0)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===o0||i===l0)return a===He?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===c0)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===h0)return r.COMPRESSED_R11_EAC;if(i===f0)return r.COMPRESSED_SIGNED_R11_EAC;if(i===hl)return r.COMPRESSED_RG11_EAC;if(i===d0)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===u0||i===p0||i===m0||i===g0||i===x0||i===v0||i===y0||i===_0||i===M0||i===w0||i===S0||i===b0||i===T0||i===A0)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===u0)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===p0)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===m0)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===g0)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===x0)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===v0)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===y0)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_0)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===M0)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===w0)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===S0)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===b0)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===T0)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===A0)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===E0||i===C0||i===R0)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===E0)return a===He?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===C0)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===R0)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===P0||i===I0||i===fl||i===L0)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===P0)return r.COMPRESSED_RED_RGTC1_EXT;if(i===I0)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===L0)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var i3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s3=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Kf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new No(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new We({vertexShader:i3,fragmentShader:s3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new gs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jf=class extends Zi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,g=null,v=typeof XRWebGLBinding<"u",m=new Kf,p={},x=e.getContextAttributes(),_=null,M=null,S=[],w=[],y=new it,b=null,L=null,C=new Vn;C.viewport=new rn;let U=new Vn;U.viewport=new rn;let k=[C,U],I=new Zc,F=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let pt=S[j];return pt===void 0&&(pt=new Ea,S[j]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(j){let pt=S[j];return pt===void 0&&(pt=new Ea,S[j]=pt),pt.getGripSpace()},this.getHand=function(j){let pt=S[j];return pt===void 0&&(pt=new Ea,S[j]=pt),pt.getHandSpace()};function H(j){let pt=w.indexOf(j.inputSource);if(pt===-1)return;let Ot=S[pt];Ot!==void 0&&(Ot.update(j.inputSource,j.frame,c||a),Ot.dispatchEvent({type:j.type,data:j.inputSource}))}function V(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Z);for(let j=0;j<S.length;j++){let pt=w[j];pt!==null&&(w[j]=null,S[j].disconnect(pt))}F=null,G=null,m.reset();for(let j in p)delete p[j];if(t.setRenderTarget(_),u=null,f=null,d=null,s=null,M=null,Ft.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(y.width,y.height,!1),L!==null){let j=L.camera;j.fov=L.fov,j.zoom=L.zoom,j.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Z),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ot=null,te=null,St=null;x.depth&&(St=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ot=x.stencil?vs:fs,te=x.stencil?Br:Ji);let zt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new fn(f.textureWidth,f.textureHeight,{format:Qi,type:mi,depthTexture:new Fs(f.textureWidth,f.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,Ot),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ot={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Ot),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new fn(u.framebufferWidth,u.framebufferHeight,{format:Qi,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ft.setContext(s),Ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(j){for(let pt=0;pt<j.removed.length;pt++){let Ot=j.removed[pt],te=w.indexOf(Ot);te>=0&&(w[te]=null,S[te].disconnect(Ot))}for(let pt=0;pt<j.added.length;pt++){let Ot=j.added[pt],te=w.indexOf(Ot);if(te===-1){for(let zt=0;zt<S.length;zt++)if(zt>=w.length){w.push(Ot),te=zt;break}else if(w[zt]===null){w[zt]=Ot,te=zt;break}if(te===-1)break}let St=S[te];St&&St.connect(Ot)}}function W(j,pt){pt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(pt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let pt=j.near,Ot=j.far;m.texture!==null&&(m.depthNear>0&&(pt=m.depthNear),m.depthFar>0&&(Ot=m.depthFar)),I.near=U.near=C.near=pt,I.far=U.far=C.far=Ot,(F!==I.near||G!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,G=I.far),I.layers.mask=j.layers.mask|6,C.layers.mask=I.layers.mask&-5,U.layers.mask=I.layers.mask&-3;let te=j.parent,St=I.cameras;W(I,te);for(let zt=0;zt<St.length;zt++)W(St[zt],te);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&j.isPerspectiveCamera&&(L={camera:j,fov:j.fov,zoom:j.zoom}),tt(j,I,te)};function tt(j,pt,Ot){Ot===null?j.matrix.copy(pt.matrixWorld):(j.matrix.copy(Ot.matrixWorld),j.matrix.invert(),j.matrix.multiply(pt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(pt.projectionMatrix),j.projectionMatrixInverse.copy(pt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ba*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(j){return p[j]};let dt=null;function nt(j,pt){if(h=pt.getViewerPose(c||a),g=pt,h!==null){let Ot=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let te=!1;Ot.length!==I.cameras.length&&(I.cameras.length=0,te=!0);for(let $t=0;$t<Ot.length;$t++){let he=Ot[$t],Oe=null;if(u!==null)Oe=u.getViewport(he);else{let Mt=d.getViewSubImage(f,he);Oe=Mt.viewport,$t===0&&(t.setRenderTargetTextures(M,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(M))}let ot=k[$t];ot===void 0&&(ot=new Vn,ot.layers.enable($t),ot.viewport=new rn,k[$t]=ot),ot.matrix.fromArray(he.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(he.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),$t===0&&(I.matrix.copy(ot.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),te===!0&&I.cameras.push(ot)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let $t=d.getDepthInformation(Ot[0]);$t&&$t.isValid&&$t.texture&&m.init($t,s.renderState)}if(St&&St.includes("camera-access")&&v){t.state.unbindTexture(),d=i.getBinding();for(let $t=0;$t<Ot.length;$t++){let he=Ot[$t].camera;if(he){let Oe=p[he];Oe||(Oe=new No,p[he]=Oe);let ot=d.getCameraImage(he);Oe.sourceTexture=ot}}}}for(let Ot=0;Ot<S.length;Ot++){let te=w[Ot],St=S[Ot];te!==null&&St!==void 0&&St.update(te,pt,c||a)}dt&&dt(j,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),g=null}let Ft=new $p;Ft.setAnimationLoop(nt),this.setAnimationLoop=function(j){dt=j},this.dispose=function(){}}},r3=new Ce,im=new ue;im.set(-1,0,0,0,1,0,0,0,1);function a3(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Of(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,_,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Jn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Jn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p),_=x.envMap,M=x.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(r3.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(im),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,x){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function o3(n,t,e,i){let s={},r={};function a(x,_){let M=_.program;i.uniformBlockBinding(x,M,s[x.id])}function o(x,_){let M=s[x.id];M===void 0&&(g(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",m));let S=_.program;i.updateUBOMapping(x,S);let w=t.render.frame;r[x.id]!==w&&(c(x),r[x.id]=w)}function l(x){let _=n.createBuffer(),M=x.__size,S=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,M,S),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function c(x){let _=s[x.id],M=x.uniforms,S=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let w=0,y=M.length;w<y;w++){let b=M[w];if(Array.isArray(b))for(let L=0,C=b.length;L<C;L++)h(b[L],w,L,S);else h(b,w,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,_,M,S){if(f(x,_,M,S)===!0){let w=x.__offset,y=x.value;if(Array.isArray(y)){let b=0;for(let L=0;L<y.length;L++){let C=y[L],U=v(C,!0);d(C,x.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,x.__data)}}function d(x,_,M){typeof x=="number"||typeof x=="boolean"?_[M]=x:x.isMatrix3?(_[M]=x.elements[0],_[M+1]=x.elements[1],_[M+2]=x.elements[2],_[M+3]=0,_[M+4]=x.elements[3],_[M+5]=x.elements[4],_[M+6]=x.elements[5],_[M+7]=0,_[M+8]=x.elements[6],_[M+9]=x.elements[7],_[M+10]=x.elements[8],_[M+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-M),M):x.toArray(_,M)}function f(x,_,M,S){let w=x.value,y=_+"_"+M;if(Array.isArray(w)){S[y]===void 0&&(S[y]=[]);let b=S[y],L=!1;for(let C=0;C<w.length;C++)u(w[C],b,C)===!0&&(L=!0);return L}return u(w,S,y)}function u(x,_,M){if(_[M]===void 0)return typeof x=="number"||typeof x=="boolean"?_[M]=x:ArrayBuffer.isView(x)?_[M]=x.slice():_[M]=x.clone(),!0;{let S=_[M];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return _[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function g(x){let _=x.uniforms,M=0,S=16;for(let y=0,b=_.length;y<b;y++){let L=Array.isArray(_[y])?_[y]:[_[y]];for(let C=0,U=L.length;C<U;C++){let k=L[C],I=Array.isArray(k.value)?k.value:[k.value],F=Array.isArray(_[y])||Array.isArray(k.value),G=M;for(let V=0,Z=I.length;V<Z;V++){let W=I[V],tt=v(W,F),dt=M%S,nt=dt%tt.boundary,Ft=dt+nt;M+=nt,Ft!==0&&S-Ft<tt.storage&&(M+=S-Ft),V===0&&(G=M),M+=tt.storage}let H=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new H((M-G)/Float32Array.BYTES_PER_ELEMENT),k.__offset=G}}let w=M%S;return w>0&&(M+=S-w),x.__size=M,x.__cache={},this}function v(x,_){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(x){let _=x.target;_.removeEventListener("dispose",m),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}var l3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ys=null;function c3(){return ys===null&&(ys=new Rr(l3,16,16,cr,Qn),ys.name="DFG_LUT",ys.minFilter=Kn,ys.magFilter=Kn,ys.wrapS=cs,ys.wrapT=cs,ys.generateMipmaps=!1,ys.needsUpdate=!0),ys}var B0=class{constructor(t={}){let{canvas:e=up(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=mi}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let v=u,m=new Set([n0,e0,t0]),p=new Set([mi,Ji,Oa,Br,Jc,Qc]),x=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,w=null,y=[],b=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,k=null,I=null,F=null,G=null;this._outputColorSpace=hi;let H=0,V=0,Z=null,W=-1,tt=null,dt=new rn,nt=new rn,Ft=null,j=new kt(0),pt=0,Ot=e.width,te=e.height,St=1,zt=null,ke=null,$t=new rn(0,0,Ot,te),he=new rn(0,0,Ot,te),Oe=!1,ot=new tr,Mt=new Ec,vt=!1,Bt=!1,Et=new Ce,_e=new R,ee=new rn,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Ve(){return Z===null?St:1}let z=i;function Tn(A,B){return e.getContext(A,B)}let Pe,Je,yt,pn,le,me,P,T,X,ct,at,_t,bt,st,rt,wt,Vt,O,et,ht,xt,Ct,Rt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",be,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),z===null){let B="webgl2";if(z=Tn(B,A),z===null)throw Tn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}fe()}catch(A){throw e.removeEventListener("webglcontextlost",be,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),ce("WebGLRenderer: "+A.message),A}function fe(){Pe=new __(z),Pe.init(),xt=new n3(z,Pe),Je=new c_(z,Pe,t,xt),yt=new t3(z,Pe),Je.reversedDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),I=z.createFramebuffer(),F=z.createFramebuffer(),G=z.createFramebuffer(),pn=new S_(z),le=new zM,me=new e3(z,Pe,yt,le,Je,xt,pn),P=new y_(C),T=new wx(z),Ct=new o_(z,T),X=new M_(z,T,pn,Ct),ct=new T_(z,X,T,Ct,pn),O=new b_(z,Je,me),rt=new h_(le),at=new BM(C,P,Pe,Je,Ct,rt),_t=new a3(C,le),bt=new VM,st=new YM(Pe),Vt=new a_(C,P,yt,ct,g,l),wt=new QM(C,ct,Je),Rt=new o3(z,pn,Je,yt),et=new l_(z,Pe,pn),ht=new w_(z,Pe,pn),pn.programs=at.programs,C.capabilities=Je,C.extensions=Pe,C.properties=le,C.renderLists=bt,C.shadowMap=wt,C.state=yt,C.info=pn}v!==mi&&(L=new E_(v,e.width,e.height,o,s,r));let ft=new jf(C,z);this.xr=ft,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=Pe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Pe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(A){A===void 0||A===St||(St=A,this.setSize(Ot,te,!1))},this.getSize=function(A){return A.set(Ot,te)},this.setSize=function(A,B,J=!0){if(ft.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ot=A,te=B,e.width=Math.floor(A*St),e.height=Math.floor(B*St),J===!0&&(e.style.width=A+"px",e.style.height=B+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(Ot*St,te*St).floor()},this.setDrawingBufferSize=function(A,B,J){Ot=A,te=B,St=J,e.width=Math.floor(A*J),e.height=Math.floor(B*J),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(v===mi){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(dt)},this.getViewport=function(A){return A.copy($t)},this.setViewport=function(A,B,J,q){A.isVector4?$t.set(A.x,A.y,A.z,A.w):$t.set(A,B,J,q),yt.viewport(dt.copy($t).multiplyScalar(Ve()).round())},this.getScissor=function(A){return A.copy(he)},this.setScissor=function(A,B,J,q){A.isVector4?he.set(A.x,A.y,A.z,A.w):he.set(A,B,J,q),yt.scissor(nt.copy(he).multiplyScalar(Ve()).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(A){yt.setScissorTest(Oe=A)},this.setOpaqueSort=function(A){zt=A},this.setTransparentSort=function(A){ke=A},this.getClearColor=function(A){return A.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,J=!0){let q=0;if(A){let $=!1;if(Z!==null){let Tt=Z.texture.format;$=m.has(Tt)}if($){let Tt=Z.texture.type,Wt=p.has(Tt),At=Vt.getClearColor(),Nt=Vt.getClearAlpha(),re=At.r,de=At.g,Ue=At.b;Wt?(x[0]=re,x[1]=de,x[2]=Ue,x[3]=Nt,z.clearBufferuiv(z.COLOR,0,x)):(_[0]=re,_[1]=de,_[2]=Ue,_[3]=Nt,z.clearBufferiv(z.COLOR,0,_))}else q|=z.COLOR_BUFFER_BIT}B&&(q|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&z.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),k=A},this.dispose=function(){e.removeEventListener("webglcontextlost",be,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),L!==null&&L.dispose(),Vt.dispose(),bt.dispose(),st.dispose(),me.dispose(),le.dispose(),P.dispose(),ct.dispose(),X.dispose(),Ct.dispose(),Rt.dispose(),at.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Ud),ft.removeEventListener("sessionend",Fd),yr.stop()};function be(A){A.preventDefault(),Lf("WebGLRenderer: Context Lost."),U=!0}function Kt(){Lf("WebGLRenderer: Context Restored."),U=!1;let A=pn.autoReset,B=wt.enabled,J=wt.autoUpdate,q=wt.needsUpdate,$=wt.type;fe(),pn.autoReset=A,wt.enabled=B,wt.autoUpdate=J,wt.needsUpdate=q,wt.type=$}function Pt(A){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Te(A){let B=A.target;B.removeEventListener("dispose",Te),An(B)}function An(A){Hi(A),le.remove(A)}function Hi(A){let B=le.get(A).programs;B!==void 0&&(B.forEach(function(J){at.releaseProgram(J)}),(A.isShaderMaterial||A.isNodeMaterial)&&at.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,J,q,$,Tt){B===null&&(B=Re);let Wt=$.isMesh&&$.matrixWorld.determinantAffine()<0,At=$g(A,B,J,q,$);yt.setMaterial(q,Wt);let Nt=J.index,re=1;if(q.wireframe===!0){if(Nt=X.getWireframeAttribute(J),Nt===void 0)return;re=2}let de=J.drawRange,Ue=J.attributes.position,Yt=de.start*re,Ie=(de.start+de.count)*re;Tt!==null&&(Yt=Math.max(Yt,Tt.start*re),Ie=Math.min(Ie,(Tt.start+Tt.count)*re)),Nt!==null?(Yt=Math.max(Yt,0),Ie=Math.min(Ie,Nt.count)):Ue!=null&&(Yt=Math.max(Yt,0),Ie=Math.min(Ie,Ue.count));let mn=Ie-Yt;if(mn<0||mn===1/0)return;Ct.setup($,q,At,J,Nt);let en,Qe=et;if(Nt!==null&&(en=T.get(Nt),Qe=ht,Qe.setIndex(en)),$.isMesh)q.wireframe===!0?(yt.setLineWidth(q.wireframeLinewidth*Ve()),Qe.setMode(z.LINES)):Qe.setMode(z.TRIANGLES);else if($.isLine){let ni=q.linewidth;ni===void 0&&(ni=1),yt.setLineWidth(ni*Ve()),$.isLineSegments?Qe.setMode(z.LINES):$.isLineLoop?Qe.setMode(z.LINE_LOOP):Qe.setMode(z.LINE_STRIP)}else $.isPoints?Qe.setMode(z.POINTS):$.isSprite&&Qe.setMode(z.TRIANGLES);if($.isBatchedMesh)if(Pe.get("WEBGL_multi_draw"))Qe.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let ni=$._multiDrawStarts,Xt=$._multiDrawCounts,ci=$._multiDrawCount,Xe=Nt?T.get(Nt).bytesPerElement:1,_r=le.get(q).currentProgram.getUniforms();for(let ii=0;ii<ci;ii++)_r.setValue(z,"_gl_DrawID",ii),Qe.render(ni[ii]/Xe,Xt[ii])}else if($.isInstancedMesh)Qe.renderInstances(Yt,mn,$.count);else if(J.isInstancedBufferGeometry){let ni=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Xt=Math.min(J.instanceCount,ni);Qe.renderInstances(Yt,mn,Xt)}else Qe.render(Yt,mn)};function Nd(A,B,J,q){k!==null&&A.isNodeMaterial&&k.setObject(q,A),vt===!0&&rt.setState(A,J,!1),A.transparent===!0&&A.side===Fn&&A.forceSinglePass===!1?(A.side=Jn,A.needsUpdate=!0,ao(A,B,q),A.side=or,A.needsUpdate=!0,ao(A,B,q),A.side=Fn):ao(A,B,q)}this.compile=function(A,B,J=null){J===null&&(J=A),k!==null&&k.renderStart(A,B,J),w=st.get(J),w.init(B),b.push(w),J.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),A!==J&&A.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),w.setupLights(),k!==null&&k.updateLights(w.state.lightsArray),Bt=this.localClippingEnabled,vt=rt.init(this.clippingPlanes,Bt),vt===!0&&rt.setGlobalState(this.clippingPlanes,B),k!==null&&wt.render(w.state.shadowsArray,J,B);let q=new Set;return A.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Tt=$.material;if(Tt)if(Array.isArray(Tt))for(let Wt=0;Wt<Tt.length;Wt++){let At=Tt[Wt];Nd(At,J,B,$),q.add(At)}else Nd(Tt,J,B,$),q.add(Tt)}),w=b.pop(),k!==null&&k.renderEnd(),q},this.compileAsync=function(A,B,J=null){let q=this.compile(A,B,J);return new Promise($=>{function Tt(){if(q.forEach(function(Wt){let Nt=le.get(Wt).currentProgram;(Nt===void 0||Nt.isReady())&&q.delete(Wt)}),q.size===0){$(A);return}setTimeout(Tt,10)}Pe.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Eh=null;function Xg(A){Eh&&Eh(A)}function Ud(){yr.stop()}function Fd(){yr.start()}let yr=new $p;yr.setAnimationLoop(Xg),typeof self<"u"&&yr.setContext(self),this.setAnimationLoop=function(A){Eh=A,ft.setAnimationLoop(A),A===null?yr.stop():yr.start()},ft.addEventListener("sessionstart",Ud),ft.addEventListener("sessionend",Fd),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;k!==null&&k.renderStart(A,B);let J=ft.enabled===!0&&ft.isPresenting===!0,q=L!==null&&(Z===null||J)&&L.begin(C,Z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(B),B=ft.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,B,Z),w=st.get(A,b.length),w.init(B),w.state.textureUnits=me.getTextureUnits(),b.push(w),Et.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Mt.setFromArrayCamera(B):ot.setFromProjectionMatrix(Et,Ui,B.reversedDepth),Bt=this.localClippingEnabled,vt=rt.init(this.clippingPlanes,Bt),S=bt.get(A,y.length),S.init(),y.push(S),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Wt=C.xr.getDepthSensingMesh();Wt!==null&&Ch(Wt,B,-1/0,C.sortObjects)}Ch(A,B,0,C.sortObjects),S.finish(),k!==null&&k.updateLights(w.state.lightsArray),C.sortObjects===!0&&S.sort(zt,ke),Ne=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Ne&&Vt.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),vt===!0&&rt.beginShadows();let $=w.state.shadowsArray;if(wt.render($,A,B),vt===!0&&rt.endShadows(),(q&&L.hasRenderPass())===!1){let Wt=S.opaque,At=S.transmissive;if(w.setupLights(),B.isArrayCamera){let Nt=B.cameras;if(At.length>0)for(let re=0,de=Nt.length;re<de;re++){let Ue=Nt[re];kd(Wt,At,A,Ue)}Ne&&Vt.render(A);for(let re=0,de=Nt.length;re<de;re++){let Ue=Nt[re];Od(S,A,Ue,Ue.viewport)}}else At.length>0&&kd(Wt,At,A,B),Ne&&Vt.render(A),Od(S,A,B)}Z!==null&&V===0&&(me.updateMultisampleRenderTarget(Z),me.updateRenderTargetMipmap(Z)),q&&L.end(C),A.isScene===!0&&A.onAfterRender(C,A,B),Ct.resetDefaultState(),W=-1,tt=null,b.pop(),b.length>0?(w=b[b.length-1],me.setTextureUnits(w.state.textureUnits),vt===!0&&rt.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?S=y[y.length-1]:S=null,k!==null&&k.renderEnd()};function Ch(A,B,J,q){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let Wt=B.isArrayCamera?Mt:ot;if(!A.frustumCulled||A.intersectsFrustum(Wt)){q&&ee.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Et);let At=ct.update(A),Nt=A.material;Nt.visible&&S.push(A,At,Nt,J,ee.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){let Wt=B.isArrayCamera?Mt:ot;if(!A.frustumCulled||A.intersectsFrustum(Wt)){let At=ct.update(A),Nt=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ee.copy(A.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),ee.copy(At.boundingSphere.center)),ee.applyMatrix4(A.matrixWorld).applyMatrix4(Et)),Array.isArray(Nt)){let re=At.groups;for(let de=0,Ue=re.length;de<Ue;de++){let Yt=re[de],Ie=Nt[Yt.materialIndex];Ie&&Ie.visible&&S.push(A,At,Ie,J,ee.z,Yt,B)}}else Nt.visible&&S.push(A,At,Nt,J,ee.z,null,B)}}}let Tt=A.children;for(let Wt=0,At=Tt.length;Wt<At;Wt++)Ch(Tt[Wt],B,J,q)}function Od(A,B,J,q){let{opaque:$,transmissive:Tt,transparent:Wt}=A;w.setupLightsView(J),vt===!0&&rt.setGlobalState(C.clippingPlanes,J),q&&yt.viewport(dt.copy(q)),$.length>0&&Ll($,B,J),Tt.length>0&&Ll(Tt,B,J),Wt.length>0&&Ll(Wt,B,J),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function kd(A,B,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){let Yt=Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new fn(1,1,{generateMipmaps:!0,type:Yt?Qn:mi,minFilter:kr,samples:Math.max(4,Je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Le.workingColorSpace})}let Tt=w.state.transmissionRenderTarget[q.id],Wt=q.viewport||dt;Tt.setSize(Wt.z*C.transmissionResolutionScale,Wt.w*C.transmissionResolutionScale);let At=C.getRenderTarget(),Nt=C.getActiveCubeFace(),re=C.getActiveMipmapLevel();C.setRenderTarget(Tt),C.getClearColor(j),pt=C.getClearAlpha(),pt<1&&C.setClearColor(16777215,.5),C.clear(),Ne&&Vt.render(J);let de=C.toneMapping;C.toneMapping=xs;let Ue=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),vt===!0&&rt.setGlobalState(C.clippingPlanes,q),Ll(A,J,q),me.updateMultisampleRenderTarget(Tt),me.updateRenderTargetMipmap(Tt),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Ie=0,mn=B.length;Ie<mn;Ie++){let en=B[Ie],{object:Qe,geometry:ni,material:Xt,group:ci}=en;if(Xt.side===Fn&&Qe.layers.test(q.layers)){let Xe=Xt.side;Xt.side=Jn,Xt.needsUpdate=!0,Bd(Qe,J,q,ni,Xt,ci),Xt.side=Xe,Xt.needsUpdate=!0,Yt=!0}}Yt===!0&&(me.updateMultisampleRenderTarget(Tt),me.updateRenderTargetMipmap(Tt))}C.setRenderTarget(At,Nt,re),C.setClearColor(j,pt),Ue!==void 0&&(q.viewport=Ue),C.toneMapping=de}function Ll(A,B,J){let q=B.isScene===!0?B.overrideMaterial:null;for(let $=0,Tt=A.length;$<Tt;$++){let Wt=A[$],{object:At,geometry:Nt,group:re}=Wt,de=Wt.material;de.allowOverride===!0&&q!==null&&(de=q),At.layers.test(J.layers)&&Bd(At,B,J,Nt,de,re)}}function Bd(A,B,J,q,$,Tt){k!==null&&$.isNodeMaterial&&k.setObject(A,$),A.onBeforeRender(C,B,J,q,$,Tt),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),$.onBeforeRender(C,B,J,q,A,Tt),$.transparent===!0&&$.side===Fn&&$.forceSinglePass===!1?($.side=Jn,$.needsUpdate=!0,C.renderBufferDirect(J,B,q,$,A,Tt),$.side=or,$.needsUpdate=!0,C.renderBufferDirect(J,B,q,$,A,Tt),$.side=Fn):C.renderBufferDirect(J,B,q,$,A,Tt),A.onAfterRender(C,B,J,q,$,Tt)}function zd(A){let B=0;for(let J of A)J.texture!==null&&B++;return B}function ao(A,B,J){B.isScene!==!0&&(B=Re);let q=le.get(A),$=w.state.lights,Tt=w.state.shadowsArray,Wt=$.state.version,At=at.getParameters(A,$.state,Tt,B,J,w.state.lightProbeGridArray),Nt=at.getProgramCacheKey(At),re=q.programs;q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;let de=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;q.envMap=P.get(A.envMap||q.environment,de),q.envMapRotation=q.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,re===void 0&&(A.addEventListener("dispose",Te),re=new Map,q.programs=re,q.programVariants=new Map);let Ue=re.get(Nt);if(Ue!==void 0){if(q.currentProgram===Ue&&q.lightsStateVersion===Wt)return Vd(A,At),Ue}else At.uniforms=at.getUniforms(A),k!==null&&A.isNodeMaterial&&k.build(A,J,At),A.onBeforeCompile(At,C),Ue=at.acquireProgram(At,Nt),re.set(Nt,Ue),q.uniforms=At.uniforms;let Yt=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Yt.clippingPlanes=rt.uniform),Vd(A,At),q.needsLights=Zg(A),q.lightsStateVersion=Wt,q.needsLights&&(Yt.ambientLightColor.value=$.state.ambient,Yt.sunLights.value=$.state.sun,Yt.sunLightShadows.value=$.state.sunShadow,Yt.directionalLights.value=$.state.directional,Yt.directionalLightShadows.value=$.state.directionalShadow,Yt.spotLights.value=$.state.spot,Yt.spotLightShadows.value=$.state.spotShadow,Yt.rectAreaLights.value=$.state.rectArea,Yt.ltc_1.value=$.state.rectAreaLTC1,Yt.ltc_2.value=$.state.rectAreaLTC2,Yt.pointLights.value=$.state.point,Yt.pointLightShadows.value=$.state.pointShadow,Yt.hemisphereLights.value=$.state.hemi,Yt.sunShadowMatrix.value=$.state.sunShadowMatrix,Yt.sunShadowCascade.value=$.state.sunShadowCascade,Yt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Yt.spotLightMatrix.value=$.state.spotLightMatrix,Yt.spotLightMap.value=$.state.spotLightMap,Yt.pointShadowMatrix.value=$.state.pointShadowMatrix),q.numLightProbeGrids=zd(w.state.lightProbeGridArray),q.currentProgram=Ue,q.uniformsList=null,Ue}function qg(A,B,J,q,$){let Tt=le.get(A),Wt=Tt.currentProgram.id+","+q+","+$,At=Tt.programVariants.get(Wt);return At===void 0?(At=ao(A,B,J),Tt.programVariants.set(Wt,At)):(Tt.currentProgram=At,Tt.uniformsList=null,Tt.outputColorSpace=q,Tt.toneMapping=$),At}function Gd(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=Ba.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Vd(A,B){let J=le.get(A);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function $g(A,B,J,q,$){B.isScene!==!0&&(B=Re),me.resetTextureUnits();let Tt=B.fog,Wt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,At=Z===null?C.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Le.workingColorSpace,Nt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,re=P.get(q.envMap||Wt,Nt),de=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ue=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Yt=!!J.morphAttributes.position,Ie=!!J.morphAttributes.normal,mn=!!J.morphAttributes.color,en=xs;q.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(en=C.toneMapping);let Qe=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ni=Qe!==void 0?Qe.length:0,Xt=le.get(q),ci=w.state.lights;if(vt===!0&&(Bt===!0||A!==tt)){let an=A===tt&&q.id===W;rt.setState(q,A,an)}let Xe=!1,_r=!1;q.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==ci.state.version||$.isBatchedMesh&&Xt.batching===!1||!$.isBatchedMesh&&Xt.batching===!0||$.isBatchedMesh&&Xt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Xt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Xt.instancing===!1||!$.isInstancedMesh&&Xt.instancing===!0||$.isSkinnedMesh&&Xt.skinning===!1||!$.isSkinnedMesh&&Xt.skinning===!0||$.isInstancedMesh&&Xt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Xt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Xt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Xt.instancingMorph===!1&&$.morphTexture!==null||Xt.envMap!==re||q.fog===!0&&Xt.fog!==Tt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==rt.numPlanes||Xt.numIntersection!==rt.numIntersection)||Xt.vertexAlphas!==de||Xt.vertexTangents!==Ue||Xt.morphTargets!==Yt||Xt.morphNormals!==Ie||Xt.morphColors!==mn||Xt.morphTargetsCount!==ni||Xt.numLightProbeGrids!==zd(w.state.lightProbeGridArray)?Xe=!0:(Xt.outputColorSpace!==At||Xt.toneMapping!==en)&&(_r=!0):(Xe=!0,Xt.__version=q.version);let ii=Xt.currentProgram;(Xe===!0||_r===!0)&&(ii=_r===!0?qg(q,B,$,At,en):ao(q,B,$),k&&q.isNodeMaterial&&k.onUpdateProgram(q,ii,Xt));let Dl=!1,Ys=!1,Mr=!1,Be=ii.getUniforms(),Gn=Xt.uniforms;if(yt.useProgram(ii.program)&&(Dl=!0,Ys=!0,Mr=!0),q.id!==W&&(W=q.id,Ys=!0),Dl||tt!==A){yt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Be.setValue(z,"projectionMatrix",A.projectionMatrix),Be.setValue(z,"viewMatrix",A.matrixWorldInverse);let Dn=Be.map.cameraPosition;Dn!==void 0&&Dn.setValue(z,_e.setFromMatrixPosition(A.matrixWorld)),Je.logarithmicDepthBuffer&&Be.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Be.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),tt!==A&&(tt=A,Ys=!0,Mr=!0)}if(Xt.needsLights&&(ci.state.sunShadowMap.length>0&&Be.setValue(z,"sunShadowMap",ci.state.sunShadowMap,me),ci.state.directionalShadowMap.length>0&&Be.setValue(z,"directionalShadowMap",ci.state.directionalShadowMap,me),ci.state.spotShadowMap.length>0&&Be.setValue(z,"spotShadowMap",ci.state.spotShadowMap,me),ci.state.pointShadowMap.length>0&&Be.setValue(z,"pointShadowMap",ci.state.pointShadowMap,me)),$.isSkinnedMesh){Be.setOptional(z,$,"bindMatrix"),Be.setOptional(z,$,"bindMatrixInverse");let an=$.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Be.setValue(z,"boneTexture",an.boneTexture,me))}$.isBatchedMesh&&(Be.setOptional(z,$,"batchingTexture"),Be.setValue(z,"batchingTexture",$._matricesTexture,me),Be.setOptional(z,$,"batchingIdTexture"),Be.setValue(z,"batchingIdTexture",$._indirectTexture,me),Be.setOptional(z,$,"batchingColorTexture"),$._colorsTexture!==null&&Be.setValue(z,"batchingColorTexture",$._colorsTexture,me));let Wi=J.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&O.update($,J,ii),(Ys||Xt.receiveShadow!==$.receiveShadow)&&(Xt.receiveShadow=$.receiveShadow,Be.setValue(z,"receiveShadow",$.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null&&(Gn.envMapIntensity.value=B.environmentIntensity),Gn.dfgLUT!==void 0&&(Gn.dfgLUT.value=c3()),Ys){if(Be.setValue(z,"toneMappingExposure",C.toneMappingExposure),Xt.needsLights&&Yg(Gn,Mr),Tt&&q.fog===!0&&_t.refreshFogUniforms(Gn,Tt),_t.refreshMaterialUniforms(Gn,q,St,te,w.state.transmissionRenderTarget[A.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let an=M,Dn=0;for(let as of w.state.lightProbeGridArray)as.texture!==null&&(an.textures[Dn]=as.texture,an.min[Dn]=as.boundingBox.min,an.max[Dn]=as.boundingBox.max,an.resolution[Dn]=as.resolution,an.intensity[Dn]=as.intensity,Dn++);for(let as in an)an[as].length=Dn;Gn.probesSH.value=an.textures,Gn.probesMin.value=an.min,Gn.probesMax.value=an.max,Gn.probesResolution.value=an.resolution,Gn.probesIntensity.value=an.intensity}Ba.upload(z,Gd(Xt),Gn,me)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ba.upload(z,Gd(Xt),Gn,me),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Be.setValue(z,"center",$.center),Be.setValue(z,"modelViewMatrix",$.modelViewMatrix),Be.setValue(z,"normalMatrix",$.normalMatrix),Be.setValue(z,"modelMatrix",$.matrixWorld),q.uniformsGroups!==void 0){let an=q.uniformsGroups;for(let Dn=0,as=an.length;Dn<as;Dn++){let Wd=an[Dn];Rt.update(Wd,ii),Rt.bind(Wd,ii)}}return ii}function Yg(A,B){A.ambientLightColor.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function Zg(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(A,B,J){let q=le.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),le.get(A.texture).__webglTexture=B,le.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let J=le.get(A);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,J=0){Z=A,H=B,V=J;let q=null,$=!1,Tt=!1;if(A){let At=le.get(A);if(At.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(z.FRAMEBUFFER,At.__webglFramebuffer),dt.copy(A.viewport),nt.copy(A.scissor),Ft=A.scissorTest,yt.viewport(dt),yt.scissor(nt),yt.setScissorTest(Ft),W=-1;return}else if(At.__webglFramebuffer===void 0)me.setupRenderTarget(A);else if(At.__hasExternalTextures)me.rebindTextures(A,le.get(A.texture).__webglTexture,le.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let de=A.depthTexture;if(At.__boundDepthTexture!==de){if(de!==null&&le.has(de)&&(A.width!==de.image.width||A.height!==de.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(A)}}let Nt=A.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Tt=!0);let re=le.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(re[B])?q=re[B][J]:q=re[B],$=!0):A.samples>0&&me.useMultisampledRTT(A)===!1?q=le.get(A).__webglMultisampledFramebuffer:Array.isArray(re)?q=re[J]:q=re,dt.copy(A.viewport),nt.copy(A.scissor),Ft=A.scissorTest}else dt.copy($t).multiplyScalar(St).round(),nt.copy(he).multiplyScalar(St).round(),Ft=Oe;if(J!==0&&(q=I),yt.bindFramebuffer(z.FRAMEBUFFER,q)&&yt.drawBuffers(A,q),yt.viewport(dt),yt.scissor(nt),yt.setScissorTest(Ft),$){let At=le.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,At.__webglTexture,J)}else if(Tt){let At=B;for(let Nt=0;Nt<A.textures.length;Nt++){let re=le.get(A.textures[Nt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Nt,re.__webglTexture,J,At)}}else if(A!==null&&J!==0){let At=le.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,At.__webglTexture,J)}W=-1};function Hd(A){let B=le.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=Je.textureFormatReadable(A.format),B.__typeReadable=Je.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,J,q,$,Tt,Wt,At=0){if(!(A&&A.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=le.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Wt!==void 0&&(Nt=Nt[Wt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt){let re=yt.getBoundFramebuffer(z.READ_FRAMEBUFFER);yt.bindFramebuffer(z.READ_FRAMEBUFFER,Nt);try{let de=A.textures[At],Ue=de.format,Yt=de.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+At);let Ie=Hd(de);if(Ie.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-q&&J>=0&&J<=A.height-$&&z.readPixels(B,J,q,$,xt.convert(Ue),xt.convert(Yt),Tt)}finally{yt.bindFramebuffer(z.READ_FRAMEBUFFER,re)}}},this.readRenderTargetPixelsAsync=async function(A,B,J,q,$,Tt,Wt,At=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=le.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Wt!==void 0&&(Nt=Nt[Wt]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt)if(B>=0&&B<=A.width-q&&J>=0&&J<=A.height-$){let re=yt.getBoundFramebuffer(z.READ_FRAMEBUFFER);yt.bindFramebuffer(z.READ_FRAMEBUFFER,Nt);let de=A.textures[At],Ue=de.format,Yt=de.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+At);let Ie=Hd(de);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mn=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,mn),z.bufferData(z.PIXEL_PACK_BUFFER,Tt.byteLength,z.STREAM_READ),z.readPixels(B,J,q,$,xt.convert(Ue),xt.convert(Yt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(z.READ_FRAMEBUFFER,re);let en=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await mp(z,en,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,mn),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Tt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(mn),z.deleteSync(en),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,J=0){let q=Math.pow(2,-J),$=Math.floor(A.image.width*q),Tt=Math.floor(A.image.height*q),Wt=B!==null?B.x:0,At=B!==null?B.y:0;me.setTexture2D(A,0),yt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Wt,At,$,Tt),yt.unbindTexture()},this.copyTextureToTexture=function(A,B,J=null,q=null,$=0,Tt=0){let Wt,At,Nt,re,de,Ue,Yt,Ie,mn,en=A.isCompressedTexture?A.mipmaps[Tt]:A.image;if(J!==null)Wt=J.max.x-J.min.x,At=J.max.y-J.min.y,Nt=J.isBox3?J.max.z-J.min.z:1,re=J.min.x,de=J.min.y,Ue=J.isBox3?J.min.z:0;else{let Be=Math.pow(2,-$);Wt=Math.floor(A.width*Be),At=Math.floor(A.height*Be),A.isDataArrayTexture?Nt=en.depth:A.isData3DTexture?Nt=Math.floor(en.depth*Be):Nt=1,re=0,de=0,Ue=0}q!==null?(Yt=q.x,Ie=q.y,mn=q.z):(Yt=0,Ie=0,mn=0);let Qe=xt.convert(B.format),ni=xt.convert(B.type),Xt;B.isData3DTexture?(me.setTexture3D(B,0),Xt=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(me.setTexture2DArray(B,0),Xt=z.TEXTURE_2D_ARRAY):(me.setTexture2D(B,0),Xt=z.TEXTURE_2D),yt.activeTexture(z.TEXTURE0),yt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),yt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),yt.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let ci=yt.getParameter(z.UNPACK_ROW_LENGTH),Xe=yt.getParameter(z.UNPACK_IMAGE_HEIGHT),_r=yt.getParameter(z.UNPACK_SKIP_PIXELS),ii=yt.getParameter(z.UNPACK_SKIP_ROWS),Dl=yt.getParameter(z.UNPACK_SKIP_IMAGES);yt.pixelStorei(z.UNPACK_ROW_LENGTH,en.width),yt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,en.height),yt.pixelStorei(z.UNPACK_SKIP_PIXELS,re),yt.pixelStorei(z.UNPACK_SKIP_ROWS,de),yt.pixelStorei(z.UNPACK_SKIP_IMAGES,Ue);let Ys=A.isDataArrayTexture||A.isData3DTexture,Mr=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let Be=le.get(A),Gn=le.get(B),Wi=le.get(Be.__renderTarget),an=le.get(Gn.__renderTarget);yt.bindFramebuffer(z.READ_FRAMEBUFFER,Wi.__webglFramebuffer),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let Dn=0;Dn<Nt;Dn++)Ys&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,le.get(A).__webglTexture,$,Ue+Dn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,le.get(B).__webglTexture,Tt,mn+Dn)),z.blitFramebuffer(re,de,re+Wt,de+At,Yt,Ie,Yt+Wt,Ie+At,z.DEPTH_BUFFER_BIT,z.NEAREST);yt.bindFramebuffer(z.READ_FRAMEBUFFER,null),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if($!==0||A.isRenderTargetTexture||le.has(A)){let Be=le.get(A),Gn=le.get(B);yt.bindFramebuffer(z.READ_FRAMEBUFFER,F),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,G);for(let Wi=0;Wi<Nt;Wi++)Ys?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Be.__webglTexture,$,Ue+Wi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Be.__webglTexture,$),Mr?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Gn.__webglTexture,Tt,mn+Wi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Gn.__webglTexture,Tt),$!==0?z.blitFramebuffer(re,de,re+Wt,de+At,Yt,Ie,Yt+Wt,Ie+At,z.COLOR_BUFFER_BIT,z.NEAREST):Mr?z.copyTexSubImage3D(Xt,Tt,Yt,Ie,mn+Wi,re,de,Wt,At):z.copyTexSubImage2D(Xt,Tt,Yt,Ie,re,de,Wt,At);yt.bindFramebuffer(z.READ_FRAMEBUFFER,null),yt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Mr?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Xt,Tt,Yt,Ie,mn,Wt,At,Nt,Qe,ni,en.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Xt,Tt,Yt,Ie,mn,en.width,en.height,Nt,Qe,en.data):z.texSubImage3D(Xt,Tt,Yt,Ie,mn,Wt,At,Nt,Qe,ni,en):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Tt,Yt,Ie,Wt,At,Qe,ni,en.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Tt,Yt,Ie,en.width,en.height,Qe,en.data):z.texSubImage2D(z.TEXTURE_2D,Tt,Yt,Ie,Wt,At,Qe,ni,en);yt.pixelStorei(z.UNPACK_ROW_LENGTH,ci),yt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Xe),yt.pixelStorei(z.UNPACK_SKIP_PIXELS,_r),yt.pixelStorei(z.UNPACK_SKIP_ROWS,ii),yt.pixelStorei(z.UNPACK_SKIP_IMAGES,Dl),Tt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Xt),yt.unbindTexture()},this.initRenderTarget=function(A){le.get(A).__webglFramebuffer===void 0&&me.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?me.setTextureCube(A,0):A.isData3DTexture?me.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?me.setTexture2DArray(A,0):me.setTexture2D(A,0),yt.unbindTexture()},this.resetState=function(){H=0,V=0,Z=null,yt.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}};var Ha=["CN","Th 2","Th 3","Th 4","Th 5","Th 6","Th 7"],Gt=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Zt=(n,t,e)=>n+(t-n)*e,se=(n,t,e)=>(e=Gt((e-n)/(t-n)),e*e*(3-2*e));function Ut(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function V0(n,t){let e=Math.imul(n,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function hr(n,t){let e=Math.floor(n),i=Math.floor(t),s=se(0,1,n-e),r=se(0,1,t-i);return Zt(Zt(V0(e,i),V0(e+1,i),s),Zt(V0(e,i+1),V0(e+1,i+1),s),r)}var fr=(n,t)=>hr(n,t)*.55+hr(n*2.1+5,t*2.1+9)*.3+hr(n*4.3+1,t*4.3+3)*.15,Cn={uTime:{value:0},uNight:{value:0},uWind:{value:.3},uSnow:{value:0}},Jf=new Ce,sm=new ue,Ms=new R,h3=new di,f3=new Nn,d3=new R,u3=new R,Va=new kt,rm=new kt,ti=class{constructor(t=1){this.pos=[],this.nor=[],this.col=[],this.glow=[],this.sway=[],this.idx=[],this.stack=[new Ce],this.r=Ut(t)}push(t=[0,0,0],e=[0,0,0],i=1){let s=Array.isArray(i)?i:[i,i,i],r=new Ce().compose(new R(...t),new Nn().setFromEuler(new di(...e)),new R(...s));return this.stack.push(this.stack[this.stack.length-1].clone().multiply(r)),this}pop(){return this.stack.pop(),this}add(t,e,i={}){let s=i.flat?t.index?t.toNonIndexed():t.clone():t;i.flat&&s.computeVertexNormals();let r=i.s===void 0?1:i.s,a=Array.isArray(r)?r:[r,r,r];Jf.compose(d3.set(...i.p||[0,0,0]),f3.setFromEuler(h3.set(...i.r||[0,0,0])),u3.set(...a)).premultiply(this.stack[this.stack.length-1]),sm.getNormalMatrix(Jf);let o=s.attributes.position,l=s.attributes.normal,c=this.pos.length/3;s.computeBoundingBox();let h=s.boundingBox.min.y,d=Math.max(1e-4,s.boundingBox.max.y-h),f=1+(this.r()-.5)*2*(i.var||0);for(let u=0;u<o.count;u++){let g=o.getY(u);Ms.fromBufferAttribute(o,u).applyMatrix4(Jf),this.pos.push(Ms.x,Ms.y,Ms.z),Ms.fromBufferAttribute(l,u).applyMatrix3(sm).normalize(),this.nor.push(Ms.x,Ms.y,Ms.z),Va.set(e),i.top&&Va.lerp(rm.set(i.top),(g-h)/d),i.moss&&Ms.y>.62&&Va.lerp(rm.set(i.moss),se(.62,.85,Ms.y)),this.col.push(Va.r*f,Va.g*f,Va.b*f),this.glow.push(i.glow||0),this.sway.push(i.sway?i.sway*(g-h)/d+(i.sway0||0):i.sway0||0)}if(s.index)for(let u=0;u<s.index.count;u++)this.idx.push(c+s.index.getX(u));else for(let u=0;u<o.count;u++)this.idx.push(c+u);return this}box(t,e,i,s,r){return this.add(new gn(t,e,i),s,r)}cyl(t,e,i,s,r={}){return this.add(new Dt(t,e,i,r.seg||14,1,!!r.open),s,r)}ball(t,e,i={}){return this.add(new Wn(t,i.det??3),e,i)}bar(t,e,i,s,r={}){let a=new R(...t),o=new R(...e),l=o.clone().sub(a),c=l.length(),h=new di().setFromQuaternion(new Nn().setFromUnitVectors(new R(0,1,0),l.normalize())),d=a.add(o).multiplyScalar(.5);return this.add(r.square?new gn(i*2,c,i*2):new Dt(i,i,c,r.seg||7),s,{...r,p:[d.x,d.y,d.z],r:[h.x,h.y,h.z]})}geometry(){let t=new ye;return t.setAttribute("position",new qt(this.pos,3)),t.setAttribute("normal",new qt(this.nor,3)),t.setAttribute("color",new qt(this.col,3)),t.setAttribute("aGlow",new qt(this.glow,1)),t.setAttribute("aSway",new qt(this.sway,1)),t.setIndex(this.idx),t}mesh(t=Fi()){let e=new we(this.geometry(),t);return e.castShadow=e.receiveShadow=!0,e}},Qf;function Fi(n){if(!n&&Qf)return Qf;let t=new Os({vertexColors:!0,roughness:.82,metalness:0,...n||{}});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,Cn),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
        attribute float aGlow, aSway;
        varying float vGlow, vWY;
        varying vec3 vWN;
        uniform float uTime, uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        mat4 mI = modelMatrix;
        #ifdef USE_INSTANCING
          mI = modelMatrix * instanceMatrix;
        #endif
        vec4 w0 = mI * vec4(position, 1.);
        float sw = sin(uTime*1.6 + w0.x*.55 + w0.z*.45)*.5 + sin(uTime*2.9 + w0.x*1.2)*.22 + .25;
        transformed.x -= aSway*uWind*sw; transformed.z += aSway*uWind*sw*.3;
        vGlow = aGlow; vWN = normalize(mat3(mI)*normal); vWY = w0.y;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
        varying float vGlow, vWY;
        varying vec3 vWN;
        uniform float uNight, uSnow;`).replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.88,.93,1.), smoothstep(.35,.75,vWN.y)*uSnow*step(vGlow,.01)*smoothstep(.1,.5,vWY));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vColor.rgb*vGlow*uNight;`)},n||(Qf=t),t}var jt={},E=(n,t,e,i,s,r={})=>{jt[t]={cat:n,n:e,r:i,f:s,v:4,...r}};var gl=new R;function Oi(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;gl.copy(t),gl[i]=0,gl.normalize();let c=.5*a/(a+o),h=1-gl.angleTo(n)/l;return Math.sign(gl[e])===1?h*c:o/(a+o)+c+c*(1-h)}var H0=class n extends gn{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new R,c=new R,h=new R(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,g=d.length/6,v=new R,m=.5/a;for(let p=0,x=0;p<d.length;p+=3,x+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[p+0]=h.x*Math.sign(l.x)+c.x*r,d[p+1]=h.y*Math.sign(l.y)+c.y*r,d[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:v.set(1,0,0),u[x+0]=Oi(v,c,"z","y",r,i),u[x+1]=1-Oi(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),u[x+0]=1-Oi(v,c,"z","y",r,i),u[x+1]=1-Oi(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),u[x+0]=1-Oi(v,c,"x","z",r,t),u[x+1]=Oi(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),u[x+0]=1-Oi(v,c,"x","z",r,t),u[x+1]=1-Oi(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),u[x+0]=1-Oi(v,c,"x","y",r,t),u[x+1]=1-Oi(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),u[x+0]=Oi(v,c,"x","y",r,t),u[x+1]=1-Oi(v,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var qe={x:7.8,z:-3.3,rx:3.7,rz:2.15,y:3.15},dr={x:0,z:-3.4},nd=n=>8.6+Math.sin(n*.55)*.35,p3=(n,t)=>Math.hypot(n/14.6,t/(t<0?8.6:8.2))+(fr(n*.32+7,t*.32)-.5)*.17,am=(n,t)=>se(-9.5,-6.5,n)*(1-se(.6,2.6,n))*se(2.6,4.6,t);function m3(n,t){let e=p3(n,t),i=am(n,t),s=Zt(1.25,-1.5,se(Zt(.93,.66,i),1.06+i*.03,e));s+=(fr(n*.5,t*.5+3)-.5)*.35*(1-se(.8,1,e)),s+=se(4,-7,t)*.55*(1-se(.78,.98,e)),s-=se(1.06,1.35,e)*.7;let r=fr(n*.7+31,t*.7+11)-.5,a=1-se(.84,1,Math.hypot((n+.2)/4.7,(t+3.5)/3.3)+r*.22),o=1-se(.86,1,Math.hypot((n-7.6)/5.5,(t+3)/3.55)+r*.16);s+=Math.max(a*2.5,o*1.75);let l=Math.hypot((n-qe.x)/qe.rx,(t-qe.z)/qe.rz);if(s=Zt(s,qe.y-1+l*l*.55,1-se(.92,1.12,l)),t>-1.6&&t<.7&&(s=Math.min(s,Zt(s,qe.y-.32,1-se(.45,.75,Math.abs(n-8.6))))),t>.45){let c=Zt(1.15,1.7,se(.5,7,t));s=Zt(s,Math.min(s,-.5),(1-se(c*.62,c,Math.abs(n-nd(t))))*se(.45,.8,t))}return s}var g3=[[[-4.6,2],[-3,2.7],[-1,2.6],[1,2.3],[3,2.1],[5,3.2],[6.4,5.2],[6.2,7]],[[1,2.3],[.4,1.1],[.1,0]],[[-3,2.7],[-3.4,4.5],[-3.4,6.5]],[[-4.6,2],[-7,.6],[-9,-1.6]],[[.4,-1.4],[2.4,-2.2],[4.2,-3.5]]];function x3(n,t){let e=9;for(let i of g3)for(let s=0;s<i.length-1;s++){let[r,a]=i[s],[o,l]=i[s+1],c=o-r,h=l-a,d=Gt(((n-r)*c+(t-a)*h)/(c*c+h*h));e=Math.min(e,Math.hypot(n-r-c*d,t-a-h*d))}return e}var ze=.2,qn=-27,$n=-21,ge=271,Mn=211,xi=ge*Mn,$a=-2.2,Wa=9,Vr=new Float32Array(xi),Me=new Float32Array(xi),Rn=new Uint8Array(xi),td=new Float32Array(xi),W0=new Float32Array(xi),xl=new Float32Array(xi),ed=new Float32Array(xi),X0=new Float32Array(xi),Xn=-99,xn=new Float32Array(xi).fill(Xn),Xa=new Uint8Array(xi);function vi(n,t){let e=se(1.75,2.35,Math.hypot(n-dr.x,t-dr.z));e=Math.min(e,se(1.12,1.3,Math.hypot((n-qe.x)/qe.rx,(t-qe.z)/qe.rz))),t>-1.8&&t<7.6&&(e=Math.min(e,se(1.7,2.3,Math.abs(n-nd(Math.max(t,.4))))));let i=Math.max(2.7-n,n-14.4,0),s=Math.max(6.7-t,t-9.9,0);return e=Math.min(e,se(.05,.8,Math.hypot(i,s))),e}for(let n=0;n<Mn;n++)for(let t=0;t<ge;t++){let e=n*ge+t,i=qn+t*ze,s=$n+n*ze;Vr[e]=Me[e]=Math.max($a,m3(i,s)),td[e]=x3(i,s),W0[e]=am(i,s),xl[e]=fr(i*.8+50,s*.8+50),ed[e]=hr(i*3.3+90,s*3.3+90),X0[e]=vi(i,s)}function xe(n,t){let e=(n-qn)/ze,i=(t-$n)/ze;if(e<0||i<0||e>=ge-1||i>=Mn-1)return $a;let s=e|0,r=i|0,a=e-s,o=i-r,l=r*ge+s;return(Me[l]*(1-a)+Me[l+1]*a)*(1-o)+(Me[l+ge]*(1-a)+Me[l+ge+1]*a)*o}var qa=(n,t,e)=>{let i=Math.round((t-qn)/ze),s=Math.round((e-$n)/ze);return i<0||s<0||i>=ge||s>=Mn?0:n[s*ge+i]},gi=(n,t)=>{let e=Math.round((n-qn)/ze),i=Math.round((t-$n)/ze);if(e<0||i<0||e>=ge||i>=Mn)return null;let s=xn[i*ge+e];return s>Xn&&s>xe(n,t)-.03?s:null},ur=(n,t)=>{let e=gi(n,t);return e!==null?e:xe(n,t)<0?0:null},Hr=(n,t,e=.15)=>Math.hypot(xe(n+e,t)-xe(n-e,t),xe(n,t+e)-xe(n,t-e))/(2*e),id=[null,{n:"C\u1ECF",c:"#7db043"},{n:"C\xE1t",c:"#f0cf98"},{n:"\u0110\xE1",c:"#a8978c"},{n:"\u0110\u01B0\u1EDDng \u0111\u1EA5t",c:"#d6b083"},{n:"Tuy\u1EBFt",c:"#cfdbee"},{n:"\u0110\u1EA5t ru\u1ED9ng",c:"#6b4731"},{n:"L\xE1t \u0111\xE1",c:"#b9b2ae"},{n:"C\u1ECF v\xE0ng",c:"#d9b545"},{n:"\u0110\u1ED3ng hoa",c:"#c98bd0"}],Pn=Object.fromEntries(Object.entries({G1:"#5f9e34",G2:"#8dbb45",G3:"#4a8434",SA:"#f3d3a0",SW:"#c99f6c",RK:"#a08f88",R2:"#c4aa94",PA:"#dcb98a",SB:"#3fa7a3",SN:"#f3f7ff",SO:"#5e3d2a",S2:"#7a5238",CB:"#c2bab5",C2:"#8f8782",Y1:"#cda63a",Y2:"#ecd062"}).map(([n,t])=>[n,new kt(t)])),q0=class{constructor(t){Object.assign(this,{S:ze,X0:qn,Z0:$n,NX:ge,NZ:Mn,HG:Me,WG:xn,DRY:Xn,streams:[]}),this.edited=!1,this.load(t);let e=new Float32Array(xi*3),i=[];this.col=new Float32Array(xi*3),this.nor=new Float32Array(xi*3),this.pos=e;for(let a=0;a<Mn;a++)for(let o=0;o<ge;o++){let l=a*ge+o;e[l*3]=qn+o*ze,e[l*3+1]=Me[l],e[l*3+2]=$n+a*ze,o<ge-1&&a<Mn-1&&i.push(l,l+ge,l+1,l+1,l+ge,l+ge+1)}let s=this.g=new ye,r=new Float32Array(xi);s.setAttribute("position",new sn(e,3)),s.setAttribute("normal",new sn(this.nor,3)),s.setAttribute("color",new sn(this.col,3)),s.setAttribute("aGlow",new sn(r,1)),s.setAttribute("aSway",new sn(r,1)),s.setIndex(i),this.mesh=new we(s,Fi()),this.mesh.receiveShadow=this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.paintRect(0,0,ge-1,Mn-1),this.group=new nn,this.group.add(this.mesh)}paintRect(t,e,i,s){let r=new kt,a=new kt,{col:o,nor:l,pos:c}=this,h=(d,f,u)=>a.copy(d).lerp(f,u);t=Math.max(0,t-1),e=Math.max(0,e-1),i=Math.min(ge-1,i+1),s=Math.min(Mn-1,s+1);for(let d=e;d<=s;d++)for(let f=t;f<=i;f++){let u=d*ge+f,g=Me[u],v=xl[u],m=ed[u],p=(Me[d*ge+Math.min(ge-1,f+1)]-Me[d*ge+Math.max(0,f-1)])/(2*ze),x=(Me[Math.min(Mn-1,d+1)*ge+f]-Me[Math.max(0,d-1)*ge+f])/(2*ze),_=Math.hypot(p,x),M=1/Math.hypot(p,1,x);l[u*3]=-p*M,l[u*3+1]=M,l[u*3+2]=-x*M,c[u*3+1]=g;let S=()=>r.copy(Pn.G1).lerp(Pn.G2,se(.35,.7,v)).lerp(Pn.G3,se(.6,.95,m)*.45),w=Rn[u],y=se(.9,1.5,_),b=0;w===0?(S(),r.lerp(Pn.PA,(1-se(.3,.5,td[u]+(m-.5)*.28))*.92),b=Math.max(W0[u]*se(1.35,1,g+(v-.5)*.5),se(.42,.2,g))):w===1?S():w===2?b=1:w===3?r.copy(Pn.RK).lerp(Pn.R2,m):w===4?r.copy(Pn.PA).multiplyScalar(.93+v*.14):w===5?(r.copy(Pn.SN).multiplyScalar(.95+v*.08),y*=.55):w===6?r.copy(Pn.SO).lerp(Pn.S2,Math.floor(d/2)%2*.8):w===7?r.copy(Pn.CB).lerp(Pn.C2,f%3===0||(d+Math.floor(f/3)%2)%3===0?.55:m*.25):w===8?r.copy(Pn.Y1).lerp(Pn.Y2,m):w===9&&(S(),r.lerp(a.set(m>.5?"#d58fd6":"#f3a9bf"),se(.45,.8,m)*.55)),b&&r.lerp(h(Pn.SA,Pn.SW,se(.22,-.02,g)),b),w!==3&&r.lerp(h(Pn.RK,Pn.R2,m),y*(1-b*.8)),w&&w!==2&&g<.2&&r.lerp(Pn.SW,se(.2,-.1,g)),r.lerp(Pn.SB,se(-.15,-1.2,g)*.8);let L=.93+m*.14;o[u*3]=r.r*L,o[u*3+1]=r.g*L,o[u*3+2]=r.b*L}for(let d of["position","normal","color"])this.g.attributes[d].needsUpdate=!0;this.tex&&(this.tex.needsUpdate=!0)}brush(t,e,i,s,r,a,o){if(t==="lake")return this.lake(e,i,s,r,o);if(t==="dry")return this.dry(e,i,s);let l=Math.max(0,Math.floor((e-s-qn)/ze)),c=Math.min(ge-1,Math.ceil((e+s-qn)/ze)),h=Math.max(0,Math.floor((i-s-$n)/ze)),d=Math.min(Mn-1,Math.ceil((i+s-$n)/ze)),f=!1;if(c<l||d<h)return!1;let u=t==="smooth"?Me.slice():Me,g=Gt(a*(1.2+r*5));for(let v=h;v<=d;v++)for(let m=l;m<=c;m++){let p=v*ge+m,x=Math.hypot(qn+m*ze-e,$n+v*ze-i)/s;if(x>1)continue;let _=X0[p];if(_<.5&&(f=!0),typeof t=="number"){x+(ed[p]-.5)*.22<.93&&(Rn[p]=t);continue}let M=(1-se(.15,1,x))*_,S=Me[p];if(t==="up")S+=M*a*(1.2+r*5);else if(t==="down")S-=M*a*(1.2+r*5);else if(t==="flat")S=Zt(S,o,(1-se(.7,1,x))*_*g);else if(t==="step")S=Zt(S,o+.5+r*2.2,(1-se(.84,1,x+(xl[p]-.5)*.12))*_*Gt(g*1.6));else if(t==="smooth"){let w=0,y=0;for(let b=-2;b<=2;b++)for(let L=-2;L<=2;L++){let C=Gt(v+b,0,Mn-1)*ge+Gt(m+L,0,ge-1);w+=u[C],y++}S=Zt(S,w/y,(1-se(.5,1,x))*_*g)}else t==="orig"&&(S=Zt(S,Vr[p],(1-se(.6,1,x))*g),x<.9&&(Rn[p]=0));Me[p]=Gt(S,$a,Wa)}return this.edited=!0,typeof t!="number"&&this.guard(l,h,c,d),this.paintRect(l,h,c,d),f}guard(t,e,i,s){for(let r=Math.max(1,e-2);r<=Math.min(Mn-2,s+2);r++)for(let a=Math.max(1,t-2);a<=Math.min(ge-2,i+2);a++){let o=r*ge+a;if(xn[o]>Xn)if(Me[o]>xn[o]+.02)xn[o]=Xn;else continue;if(Xa[o])continue;let l=Xn;for(let c=-1;c<=1;c++)for(let h=-1;h<=1;h++)l=Math.max(l,xn[o+c*ge+h]);l>Xn&&Me[o]<l+.06&&(Me[o]=l+.06)}}box(t,e,i){return[Math.max(1,Math.floor((t-i-qn)/ze)),Math.max(1,Math.floor((e-i-$n)/ze)),Math.min(ge-2,Math.ceil((t+i-qn)/ze)),Math.min(Mn-2,Math.ceil((e+i-$n)/ze))]}lake(t,e,i,s,r){let[a,o,l,c]=this.box(t,e,i*1.6+.6),h=.45+s*.9,d=!1;for(let f=o;f<=c;f++)for(let u=a;u<=l;u++){let g=f*ge+u,v=Math.hypot(qn+u*ze-t,$n+f*ze-e),m=v/i+(xl[g]-.5)*.22;if(!(m>1.6)){if(X0[g]<.75){m<1&&(d=!0);continue}if(m<.92){let p=r-.16-h*Math.pow(Math.max(0,1-m/.92),.55);Me[g]=Gt(Math.max(Math.min(Me[g],p),r-h-.3),$a,Wa),xn[g]=r,(Rn[g]===0||Rn[g]===1)&&(Rn[g]=2)}else if(xn[g]===Xn&&!Xa[g]){let p=(m-.92)*i;Me[g]=Math.min(Math.max(Me[g],r+.1-Math.max(0,p-.35)*1.5),Math.max(r+.12+p*1.5,Vr[g]>Me[g]?Me[g]:0))}}}return this.edited=!0,this.guard(a,o,l,c),this.paintRect(a,o,l,c),d}dry(t,e,i){let[s,r,a,o]=this.box(t,e,i);for(let c=r;c<=o;c++)for(let h=s;h<=a;h++){let d=c*ge+h;Math.hypot(qn+h*ze-t,$n+c*ze-e)>i||xn[d]===Xn||(Me[d]=Math.max(Me[d],xn[d]+.03),xn[d]=Xn,Rn[d]===2&&(Rn[d]=0))}let l=this.streams.length;return this.streams=this.streams.filter(c=>!c.p.some(h=>Math.hypot(h[0]-t,h[1]-e)<i)),this.streams.length!==l&&this.mask(),this.edited=!0,this.paintRect(s,r,a,o),!1}at(t,e){return xe(t,e)}waterAt(t,e){return ur(t,e)}get watery(){return this.streams.length>0||xn.some(t=>t>Xn)}mask(){Xa.fill(0);for(let t of this.streams)for(let[e,i]of t.p){let[s,r,a,o]=this.box(e,i,t.w*1.15);for(let l=r;l<=o;l++)for(let c=s;c<=a;c++)Math.hypot(qn+c*ze-e,$n+l*ze-i)<t.w*1.15&&(Xa[l*ge+c]=1)}}descend(t,e,i=0,s=0,r=170){let a=[[t,e]],o=0,l=gi(t,e);if(l!==null&&!i&&!s){let h=1e9;for(let d=0;d<48;d++){let f=d/48*6.283,u=Math.cos(f),g=Math.sin(f),v=0;for(;v<14&&gi(t+u*v,e+g*v)!==null;)v+=.2;let m=xe(t+u*(v+1.3),e+g*(v+1.3))+v*.06;m<h&&vi(t+u*(v+1),e+g*(v+1))>.8&&(h=m,i=u,s=g)}}let c=l;for(let h=0;h<r;h++){let d=gi(t,e);if(c!==null&&d===null){c=null;for(let f=0;f<3;f++)t+=i*.25,e+=s*.25,a.push([t,e])}if(c===null){let u=(xe(t+.45,e)-xe(t-.45,e))/.9,g=(xe(t,e+.45)-xe(t,e-.45))/(2*.45),v=Math.hypot(u,g);if(v<.035){if(++o>14)break}else{o=0;let p=Gt(v*1.6,.18,.7);i=i*(1-p)-u/v*p,s=s*(1-p)-g/v*p}let m=Math.hypot(i,s)||1;i/=m,s/=m}if(t+=i*.25,e+=s*.25,vi(t,e)<.75)break;if(a.push([t,e]),xe(t,e)<-.25||c===null&&gi(t,e)!==null&&h>8){t+=i*.4,e+=s*.4,a.push([t,e]);break}}return a}stream(t,e){let i=[],s=null;for(let x of t){if(!s){i.push([...x]),s=[...x];continue}let _;for(;(_=Math.hypot(x[0]-s[0],x[1]-s[1]))>=.22;)s=[s[0]+(x[0]-s[0])/_*.22,s[1]+(x[1]-s[1])/_*.22],i.push(s)}for(let x=0;x<3;x++)for(let _=1;_<i.length-1;_++)i[_]=[(i[_-1][0]+i[_][0]*2+i[_+1][0])/4,(i[_-1][1]+i[_][1]*2+i[_+1][1])/4];if(i.length<6)return"K\xE9o d\xE0i th\xEAm m\u1ED9t ch\xFAt, t\u1EEB ch\u1ED7 cao xu\u1ED1ng ch\u1ED7 th\u1EA5p";let r=gi(...i[0]);if(r===null&&xe(...i[0])<.25)return"H\xE3y b\u1EAFt \u0111\u1EA7u t\u1EEB h\u1ED3 ho\u1EB7c ch\u1ED7 \u0111\u1EA5t cao";let a=[],o=[],l=r!==null?r:xe(...i[0])-.1,c=r===null,h="",d=r===null;for(let x of i){if(vi(...x)<.75){h="fixed";break}let _=gi(...x),M=xe(...x);if(!c){if(_!==null&&Math.abs(_-r)<.05){o.push(x),a.push(r);continue}c=!0}if(_!==null&&_<l+.05&&(o.push(x),a.push(Math.min(l,_)),h="lake",o.length>4))break;if(M<-.25){o.push(x),a.push(Math.min(l,0)),h="sea";break}if(M>l+1.1){h="up";break}l=Math.min(l-.003,M-.1),M<.12&&(l=Math.min(l,Math.max(M,0))),o.push(x),a.push(l)}if(o.length<6)return h==="up"?"N\u01B0\u1EDBc ch\u1EC9 ch\u1EA3y t\u1EEB cao xu\u1ED1ng th\u1EA5p":"\u0110o\u1EA1n n\xE0y qu\xE1 ng\u1EAFn ho\u1EB7c ch\u1EA1m v\xF9ng c\u1ED1 \u0111\u1ECBnh";let f=[1e9,1e9,-1e9,-1e9];for(let[x,_]of o)f=[Math.min(f[0],x),Math.min(f[1],_),Math.max(f[2],x),Math.max(f[3],_)];let u=e*1.8+.3,[g,v]=this.box(f[0]-u,f[1]-u,0),[,,m,p]=this.box(f[2]+u,f[3]+u,0);for(let x=v;x<=p;x++)for(let _=g;_<=m;_++){let M=x*ge+_,S=qn+_*ze,w=$n+x*ze,y=1e9,b=0;for(let C=0;C<o.length;C++){let U=(o[C][0]-S)**2+(o[C][1]-w)**2;U<y&&(y=U,b=C)}if(y=Math.sqrt(y),y>e*1.8+.2||X0[M]<.7||xn[M]>Xn)continue;let L=a[b]-.24;y<e*1.05?Me[M]=Math.min(Me[M],L+se(e*.55,e*1.05,y)*.3):(Me[M]=Math.min(Me[M],Math.max(a[b]+.1+(y-e)*1.7,L)),Me[M]<a[b]+.05&&Me[M]>a[b]-.45&&(Me[M]=a[b]+.05)),y<e*.9&&Rn[M]===0&&(Rn[M]=3)}if(this.streams.push({w:+e.toFixed(2),p:o.map(x=>x.map(_=>+_.toFixed(2)))}),this.mask(),this.edited=!0,d&&this.lake(o[0][0],o[0][1],e*1.35+.25,.2,a[0]+.02),h!=="sea"&&h!=="lake"){let x=o[o.length-1];xe(...x)>.2&&this.lake(x[0],x[1],e*1.6+.45,.3,a[a.length-1])}return this.guard(g,v,m,p),this.paintRect(g,v,m,p),null}mount(t,e,i,s,r,a){let o=Math.max(1.7,i),l=o*1.6;for(let _=0;_<24;_++)for(let M of[.5,1])if(vi(t+Math.cos(_/24*6.283)*l*M,e+Math.sin(_/24*6.283)*l*M)<.75)return"Ch\u1ECDn ch\u1ED7 c\xE1ch xa h\u1EA3i \u0111\u0103ng, h\u1ED3 ch\xEDnh v\xE0 b\u1EBFn t\xE0u h\u01A1n m\u1ED9t ch\xFAt";let c=Math.max(xe(t,e),.5),h=Math.min(Wa-.6,c+1.5+s*2.4),[d,f,u,g]=this.box(t,e,l*1.3);for(let _=f;_<=g;_++)for(let M=d;M<=u;M++){let S=_*ge+M,w=Math.hypot(qn+M*ze-t,$n+_*ze-e)/l+(xl[S]-.5)*.3;xn[S]>Xn&&w<1.05&&(xn[S]=Xn),Me[S]=Math.max(Me[S],Zt(h,Me[S],se(.86,1.04,w)),c*.8*(1-se(1,1.3,w))+Me[S]*se(1,1.3,w)),w<1&&Rn[S]!==5&&(Rn[S]=0)}this.edited=!0;let v=Math.hypot(r,a)||1;r/=v,a/=v,this.lake(t-r*o*.12,e-a*o*.12,o*.98,.5,h-.14);let m=[];for(let _=0;_<l*1.18;_+=.22)m.push([t+r*_,e+a*_]);let p=m[m.length-1],x=this.stream([...m,...this.descend(p[0],p[1],r,a)],Gt(o*.3,.42,1.1));return this.guard(d,f,u,g),this.paintRect(d,f,u,g),x}open(t){this.load(t),t||(this.edited=!1),this.mask(),this.paintRect(0,0,ge-1,Mn-1)}snap(){return{h:Me.slice(),p:Rn.slice(),w:xn.slice(),s:this.streams.slice(),e:this.edited}}restore(t){Me.set(t.h),Rn.set(t.p),xn.set(t.w),this.streams=t.s.slice(),this.mask(),this.edited=t.e,this.paintRect(0,0,ge-1,Mn-1)}reset(){Me.set(Vr),Rn.fill(0),xn.fill(Xn),Xa.fill(0),this.streams=[],this.edited=!1,this.paintRect(0,0,ge-1,Mn-1)}hit(t,e=!0){let i=t.origin,s=t.direction,r=new R,a=s.y<0&&i.y>Wa+.2?(Wa+.2-i.y)/s.y:0,o=a,l=e?0:$a;for(let c=0;c<900&&a<150;c++){r.copy(i).addScaledVector(s,a);let h=Math.max(xe(r.x,r.z),l,e?gi(r.x,r.z)??l:l),d=r.y-h;if(d<=0){let f=o,u=a;for(let g=0;g<12;g++){let v=(f+u)/2;r.copy(i).addScaledVector(s,v),r.y>Math.max(xe(r.x,r.z),l,e?gi(r.x,r.z)??l:l)?f=v:u=v}return r.y=Math.max(xe(r.x,r.z),l,e?gi(r.x,r.z)??l:l),r}o=a,a+=Math.max(.06,d*.3)}return null}save(){if(!this.edited)return null;let t={h:{},p:{},w:{},s:this.streams},e=i=>{let s="";for(let r=0;r<i.length;r++)s+=String.fromCharCode(i[r]);return btoa(s)};for(let i=0;i*16<Mn;i++)for(let s=0;s*16<ge;s++){let r=new Int16Array(256),a=new Uint8Array(256),o=new Int16Array(256),l=0,c=0,h=0;for(let f=0;f<16;f++)for(let u=0;u<16;u++){let g=s*16+u,v=i*16+f;if(g>=ge||v>=Mn)continue;let m=v*ge+g;l|=r[f*16+u]=Math.round((Me[m]-Vr[m])*200),c|=a[f*16+u]=Rn[m],xn[m]>Xn&&(h|=o[f*16+u]=Math.max(1,Math.round(xn[m]*200)))}let d=s+"_"+i;l&&(t.h[d]=e(new Uint8Array(r.buffer))),c&&(t.p[d]=e(a)),h&&(t.w[d]=e(new Uint8Array(o.buffer)))}return t}load(t){if(Me.set(Vr),Rn.fill(0),xn.fill(Xn),this.streams=[],!t)return;let e=s=>{let r=atob(s),a=new Uint8Array(r.length);for(let o=0;o<r.length;o++)a[o]=r.charCodeAt(o);return a},i=(s,r)=>{for(let a in s||{})try{let[o,l]=a.split("_").map(Number),c=e(s[a]);for(let h=0;h<16;h++)for(let d=0;d<16;d++){let f=o*16+d,u=l*16+h;f<ge&&u<Mn&&r(u*ge+f,c,h*16+d)}}catch{}};i(t.h,(s,r,a)=>{let o=r[a*2]|r[a*2+1]<<8;Me[s]=Gt(Vr[s]+(o>32767?o-65536:o)/200,$a,Wa)}),i(t.p,(s,r,a)=>{Rn[s]=r[a]<id.length?r[a]:0}),i(t.w,(s,r,a)=>{let o=r[a*2]|r[a*2+1]<<8;xn[s]=o?o/200:Xn}),this.streams=(Array.isArray(t.s)?t.s:[]).filter(s=>s&&s.w>0&&Array.isArray(s.p)&&s.p.length>3),this.mask(),this.edited=!0}dress(t,e=6500){if(!this.rocks){this.rocks=[],this.dressG=new nn,this.group.add(this.dressG);for(let m=0;m<12;m++){let p=new ti(m);p.add(vl(m*13+3),"#ffffff",{moss:m<6?"#9fd45a":null});let x=new Qs(p.geometry(),Fi(),260);x.castShadow=x.receiveShadow=!0,x.frustumCulled=!1,this.rocks.push(x),this.dressG.add(x)}let v=new ti(2);for(let m=0;m<4;m++){let p=m*1.7;v.add(new Un(.034,.2+m%2*.07,3,1,!0),"#ffffff",{p:[Math.cos(p)*.05,.1,Math.sin(p)*.05],r:[Math.sin(p)*.35,p,-Math.cos(p)*.35],sway:.1})}this.grass=new Qs(v.geometry(),Fi(),e),this.grass.receiveShadow=!0,this.grass.frustumCulled=!1,this.dressG.add(this.grass)}let i=new Hn,s=new kt,r=new Array(12).fill(0),a=["#a8998f","#b8a596","#c9b19a","#9b8f8c","#b09f92"],o=new Map,l=(v,m)=>Math.round(v/1.1)+"_"+Math.round(m/1.1),c=(v,m,p)=>{if(qa(Xa,v,m)||gi(v,m)!==null)return!0;for(let x of t)if(Math.hypot(x.x-v,x.z-m)<x.r+p)return!0;return!1};for(let v=0;v<92;v++)for(let m=0;m<118;m++){let p=Ut(m*7919+v*104729+17),x=qn+.6+(m+p())*.45,_=$n+.4+(v+p())*.45,M=xe(x,_);if(M<-.5)continue;let S=Hr(x,_),w=p(),y=qa(Rn,x,_),b=0,L=0,C=!0,U=_>.2&&_<7.5?Math.abs(x-nd(_)):9;if(Math.abs(x-8.6)<1&&_>-1.8&&_<1.4||U<1.05||Math.hypot(x-dr.x,_-dr.z)<1.55||x>2.6&&x<14.4&&_>6.6&&_<9.9||(S>1.3&&M>1&&w<.62?(b=.42+p()*.42,L=M-.14):M>-.45&&M<.75&&S>.3&&w<.3&&qa(W0,x,_)<.35&&y!==2?(b=.32+p()*.6,L=M-.08,C=M>.3):y===3&&S<1.3&&w<.1&&(b=.2+p()*.3,L=M-.05,C=!1),!b||c(x,_,-.1)))continue;let k=l(x,_),I=!1;for(let G=-1;G<=1&&!I;G++)for(let H=-1;H<=1&&!I;H++)for(let V of o.get(Math.round(x/1.1)+G+"_"+(Math.round(_/1.1)+H))||[])if(Math.hypot(V[0]-x,V[1]-_)<(V[2]+b)*.47){I=!0;break}if(I)continue;o.has(k)||o.set(k,[]),o.get(k).push([x,_,b]);let F=(C&&y!==5?0:6)+(p()*6|0);r[F]>=260||(i.position.set(x,L,_),i.rotation.set((p()-.5)*.5,p()*6,(p()-.5)*.5),i.scale.set(b*(.9+p()*.4),b*(.8+p()*.5),b*(.85+p()*.3)),i.updateMatrix(),this.rocks[F].setMatrixAt(r[F],i.matrix),s.set(a[p()*5|0]),y===5&&s.lerp(new kt("#fff"),.5),s.multiplyScalar(.92+p()*.16),this.rocks[F].setColorAt(r[F]++,s))}this.rocks.forEach((v,m)=>{v.count=r[m],v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0)});let h=[],d=262,f=202;for(let v=0;v<f;v++)for(let m=0;m<d;m++){let p=Ut(m*6151+v*49157+5),x=qn+(m+p())*.206,_=$n+(v+p())*.207,M=xe(x,_),S=qa(Rn,x,_);M<.6||!(S===0||S===1||S>=8)||S===0&&(qa(td,x,_)<.5||qa(W0,x,_)*se(1.25,.9,M)>.5)||p()>.2+fr(x*.9+40,_*.9+40)*(S?1.25:1.05)||Hr(x,_)>.75||c(x,_,.05)||Math.hypot((x-qe.x)/(qe.rx+.3),(_-qe.z)/(qe.rz+.3))<1||Math.hypot(x-dr.x,_-dr.z)<1.6||h.push([x,_,M,p(),p(),p(),p(),S])}let u=Math.max(1,h.length/e),g=0;for(let v=0;v<h.length&&g<e;v+=u){let[m,p,x,_,M,S,w,y]=h[v|0];i.position.set(m,x-.02,p),i.rotation.set(0,_*6,0),i.scale.setScalar(.75+M*.9),i.updateMatrix(),this.grass.setMatrixAt(g,i.matrix);let b=S<(y===9?.45:.02);s.set(b?["#ffffff","#ffd84a","#ff9fc0","#c79bff"][w*4|0]:y===8?["#e0bb45","#c99f33","#f0d56a"][w*3|0]:["#79ad3d","#94c24b","#5f9a37","#a9cf5a"][w*4|0]),this.grass.setColorAt(g++,s)}this.grass.count=g,this.grass.instanceMatrix.needsUpdate=!0,this.grass.instanceColor&&(this.grass.instanceColor.needsUpdate=!0)}};function vl(n,t=1){let e=new Wn(1,t),i=e.attributes.position,s=Ut(n),r=[...Array(7)].map(()=>[new R(s()-.5,s()*.9-.35,s()-.5).normalize(),.62+s()*.3]),a=new R;for(let o=0;o<i.count;o++){a.fromBufferAttribute(i,o);for(let[l,c]of r){let h=a.dot(l);h>c&&a.addScaledVector(l,c-h)}i.setXYZ(o,a.x,a.y,a.z)}return e.computeVertexNormals(),e}var un="#ffbe55",ts="#8a5a34",es="#a8713f",ns="#5b3a24",Jt=(n,t,e,i=.06)=>new H0(n,t,e,2,Math.min(i,n/2.01,t/2.01,e/2.01));function $0(n,t,e){let i=new Un(n,t,14,2,!1),s=i.attributes.position,r=Ut(e),a=[...Array(15)].map((o,l)=>(l%2?.8:1.06)+(r()-.5)*.16);a[14]=a[0];for(let o=0;o<s.count;o++){let l=s.getX(o),c=s.getY(o),h=s.getZ(o),d=(t/2-c)/t;if(d<.1)continue;let f=Math.round((Math.atan2(l,h)/(2*Math.PI)+1)%1*14)%14,u=Zt(1,a[f],d);s.setXYZ(o,l*u,c-(a[f]-.9)*.5*t*(d>.9?1:0),h*u)}return i.computeVertexNormals(),i}var v3=[...Array(4)].map((n,t)=>[$0(1,1,t*5+1),$0(1,1,t*5+2),$0(1,1,t*5+3),$0(1,1,t*5+4)]);function rd(n,t=1,e=0){let i=["#1f5a34","#256238","#2d6a35","#1c5238"][e%4],s=["#5fa04a","#6fae4c","#7bb552","#569a4e"][e%4];return n.cyl(.075*t,.12*t,.7*t,ns,{p:[0,.3*t,0],seg:8}),[[.92,1,.95],[.76,.95,1.5],[.58,.85,2.02],[.38,.75,2.5]].forEach(([a,o,l],c)=>n.add(v3[e%4][c],i,{p:[0,l*t,0],r:[0,c*1.1+e,0],s:[a*t,o*t,a*t],top:s,sway:.035*t,sway0:.03*t*c,var:.06})),n}function sd(n){let t=new Wn(1,3),e=t.attributes.position,i=Ut(n),s=new R,r=i()*9,a=i()*9;for(let o=0;o<e.count;o++){s.fromBufferAttribute(e,o);let l=1+Math.sin(s.x*5+r)*Math.sin(s.y*5+a)*Math.sin(s.z*5)*.13+Math.sin(s.x*11+a)*Math.sin(s.z*11+r)*.05;e.setXYZ(o,s.x*l,s.y*l,s.z*l)}return t.computeVertexNormals(),t}var y3=[sd(1),sd(2),sd(3)];function yi(n,t=1,e="#3d7a2e",i="#8cc04a",s=!0,r=1){let a=Ut(r*7+1),o=s?1.05*t:.12*t;s&&(n.cyl(.08*t,.14*t,1*t,ns,{p:[0,.45*t,0],seg:8}),n.bar([0,.7*t,0],[.3*t,1.1*t,.1*t],.045*t,ns));let l=s?6:4;for(let c=0;c<l;c++){let h=c/l*6.28+a(),d=c===0?0:.38*t,f=(.42+a()*.16)*t*(c===0?1.2:1);n.add(y3[c%3],e,{p:[Math.cos(h)*d,o+(c===0?.32*t:a()*.2*t),Math.sin(h)*d],r:[a(),a()*6,0],s:[f,f*.86,f],top:i,sway0:.05*t,var:.07})}return n}function ad(n,t=1,e="pink",i=2){let s={pink:["#d9779b","#ffd0df"],mai:["#d99a1c","#ffe25e"]}[e];yi(n,t,s[0],s[1],!0,i);let r=Ut(i);for(let a=0;a<26;a++){let o=r()*6.28,l=r()*1.4-.2,c=.74*t;n.add(new er(.045*t),e==="mai"?"#fff3a0":"#fff0f5",{p:[Math.cos(o)*Math.cos(l)*c,1.25*t+Math.sin(l)*c*.8,Math.sin(o)*Math.cos(l)*c],sway0:.05*t})}}function pr(n,t,e,i=2.6){n.add(Jt(t+.12,e+.12,.09,.02),es,{p:[0,0,0]}),n.box(t,e,.1,un,{p:[0,0,.012],glow:i,top:"#ffd98a"}),n.box(.035,e,.12,ts,{p:[0,0,.014]}),n.box(t,.035,.12,ts,{p:[0,0,.014]}),n.add(Jt(t+.2,.06,.16,.02),ts,{p:[0,-e/2-.08,.03]})}function Y0(n,t,e,i,s){let r=Ut(s),a=Math.max(4,Math.round(e/.24)),o=Math.round(t/.26);n.box(t,.07,e,"#7a2c22",{p:[0,-.05,e/2]});for(let l=0;l<a;l++)for(let c=0;c<o;c++)n.add(new gn(t/o*.95,.055,e/a*1.25),i[r()*i.length|0],{p:[(c+.5)/o*t-t/2+(l%2-.5)*.03,.015+r()*.012,(l+.5)/a*e],r:[.09,0,0],var:.07})}function od(n,t={}){let{w:e=3,h:i=1.45,d:s=2.2,roof:r=["#b8402f","#c94b35","#a8382c","#d35a3e"],wall:a="#fbeedd",dorm:o=!0,chimney:l=!0,seed:c=1}=t,h=s*.56,d=Math.hypot(s/2+.28,h*(s/2+.28)/(s/2)),f=Math.atan2(h,s/2);n.add(Jt(e+.24,1.3,s+.24,.06),"#94888c",{p:[0,-.38,0],var:.05}),n.add(Jt(e,i,s,.05),a,{p:[0,.25+i/2,0],top:"#fff8ee"});let u=.25+i;for(let m of[-1,1]){let p=new ln;p.moveTo(-s/2,0),p.lineTo(s/2,0),p.lineTo(0,h);let x=new dn(p,{depth:.06,bevelEnabled:!1});n.add(x,a,{p:[m*(e/2-.03)-.03,u-.01,0],r:[0,Math.PI/2,0]})}for(let m of[-e/2,e/2])for(let p of[-s/2,s/2])n.add(Jt(.15,i,.15,.03),es,{p:[m,.25+i/2,p]});for(let m of[-s/2,s/2])n.box(e,.12,.12,ts,{p:[0,u-.05,m]}),n.box(e,.1,.1,es,{p:[0,.3,m]});n.push([0,u+h+.02,0]),n.push([0,0,0],[f,0,0]),Y0(n,e+.5,d,r,c),n.pop(),n.push([0,0,0],[0,Math.PI,0]),n.push([0,0,0],[f,0,0]),Y0(n,e+.5,d,r,c+1),n.pop(),n.pop(),n.add(Jt(e+.56,.13,.17,.05),"#8f3026",{p:[0,.06,0]}),n.pop();for(let m of[-1,1])for(let p of[-1,1])n.bar([m*(e/2+.26),u+h-.03,0],[m*(e/2+.26),u-h*.56/(s/2)*.5,p*(s/2+.28)],.05,es,{square:!0});let g=e>2.4?-e*.12:0;n.push([g,.25,s/2]),n.add(Jt(.62,1,.1,.04),ts,{p:[0,.5,.01]}),n.add(Jt(.46,.88,.12,.03),"#a3602f",{p:[0,.45,.02],top:"#bd7a42"}),n.box(.2,.2,.14,un,{p:[0,.66,.02],glow:2.6}),n.ball(.035,"#ffd56b",{p:[.16,.44,.1],det:1}),n.add(Jt(.86,.14,.36,.04),"#a89a98",{p:[0,-.16,.2]}),n.pop();let v=e>2.4?[-e*.37,e*.14,e*.36]:[-e*.33,e*.33];for(let m of v){n.push([m,.25+i*.55,s/2+.01]),pr(n,e>2.4?.42:.34,.5),n.pop();let p=Ut(m*99+5);for(let x=0;x<6;x++)n.ball(.06,["#ff7f8f","#ffd34f","#ffffff","#6fae3c"][p()*4|0],{p:[m+(x/5-.5)*.46,.25+i*.55-.33,s/2+.13],det:1})}for(let m of[-1,1])n.push([m*(e/2+.01),.25+i*.55,0],[0,m*Math.PI/2,0]),pr(n,.5,.5),n.pop(),n.push([m*(e/2+.01),u+h*.4,0],[0,m*Math.PI/2,0]),pr(n,.24,.28),n.pop();if(o){n.push([e*.2,u+h*.48,s*.27]),n.box(.72,.62,.8,a,{p:[0,0,0]}),n.push([0,0,.41]),pr(n,.36,.36),n.pop();for(let m of[-1,1]){n.push([0,.62,0],[0,0,-m*.72]);for(let p=0;p<4;p++)n.box(.62,.06,.27,r[(p+1)%r.length],{p:[m*.3,0,-.36+p*.27],var:.06});n.pop()}n.pop()}return l&&(n.add(Jt(.36,1,.36,.04),"#b06a55",{p:[-e*.3,u+h*.85,-s*.14],var:.05}),n.add(Jt(.46,.12,.46,.03),"#7d4a3e",{p:[-e*.3,u+h*.85+.52,-s*.14]})),n}function Z0(n,t=1.5){n.add(Jt(.24,.14,.24,.04),"#7d757a",{p:[0,.05,0]}),n.add(Jt(.1,t,.1,.03),ts,{p:[0,t/2,0]}),n.add(Jt(.32,.05,.32,.02),ns,{p:[0,t,0]}),n.box(.22,.3,.22,"#ffb743",{p:[0,t+.18,0],glow:5,top:"#ffe08a"});for(let e of[-.12,.12])for(let i of[-.12,.12])n.box(.03,.32,.03,ns,{p:[e,t+.18,i]});n.add(new Un(.27,.2,4),"#6b3a26",{p:[0,t+.43,0],r:[0,Math.PI/4,0]})}function ld(n,t,e,i,s,r){let a=["#e8543f","#ffc94d","#4fb3c9","#fff2dd","#7cc05a"],o=null;for(let l=0;l<=s;l++){let c=l/s,h=[Zt(t[0],e[0],c),Zt(t[1],e[1],c)-Math.sin(c*Math.PI)*i,Zt(t[2],e[2],c)];if(o&&n.bar(o,h,.014,"#6d4a34",{seg:4}),l&&l<s)if(r)n.ball(.055,["#ff5a4d","#ffd24d","#5fe08a","#5fb8ff"][l%4],{p:[h[0],h[1]-.06,h[2]],det:1,glow:5});else{let d=new ln;d.moveTo(-.12,0),d.lineTo(.12,0),d.lineTo(0,-.28),n.add(new dn(d,{depth:.015,bevelEnabled:!1}),a[l%5],{p:h,r:[0,Math.atan2(-(e[2]-t[2]),e[0]-t[0]),0]})}o=h}}function Wr(n,t=.5){n.add(Jt(t,t,t,.03),es,{p:[0,t/2,0],var:.08});for(let e of[.08,t-.08])n.box(t*1.05,.08,t*1.05,ts,{p:[0,e,0]})}function _3(n){let e=null;for(let i=0;i<=30;i++){let s=i/30*Math.PI*2,r=qe.x+Math.cos(s)*(qe.rx+.28),a=qe.z+Math.sin(s)*(qe.rz+.28);if(Math.abs(r-8.6)<.85&&a>qe.z){e=null;continue}let o=Math.max(xe(r,a),qe.y-.1);if(i<30&&n.add(Jt(.13,.62,.13,.03),ts,{p:[r,o+.26,a],r:[0,s,0],var:.08}),e)for(let l of[.24,.45])n.bar([e[0],e[1]+l,e[2]],[r,o+l,a],.035,es,{square:!0});e=[r,o,a]}}function Ya(n,t,e,i="#6e4a33"){n.add(Jt(t,.9,e,.05),"#5b3b2a",{p:[0,-.3,0],top:i});for(let s of[-1,1])n.add(Jt(t+.2,.95,.13,.03),es,{p:[0,-.27,s*(e/2+.04)],var:.06}),n.add(Jt(.13,.95,e+.1,.03),es,{p:[s*(t/2+.04),-.27,0],var:.06})}function om(n,t,e){let r=Ut(e);Ya(n,3.3,1.35);for(let a=0;a<4;a++)for(let o=0;o<9;o++){let l=(o+.5)/9*3.3-1.65+(r()-.5)*.08,c=(a+.5)/4*1.35-1.35/2;for(let h=0;h<5;h++){let d=h*1.256+r();n.add(new Ye(.1,6,4),"#3f8a36",{p:[l+Math.cos(d)*.07,.2+r()*.05,c+Math.sin(d)*.07],r:[Math.sin(d)*.7,d,0],s:[.55,1.35,.3],top:"#8fcc55",sway:.02})}t&&r()<.5&&n.ball(.055,t,{p:[l+.06,.27,c+.06],det:1})}}function M3(n){let{x:t,z:e}=dr,i=xe(t,e)-.1;n.push([t,i,e]);for(let a=0;a<12;a++){let o=a/12*6.28;n.add(vl(a+60),["#9a8d92","#aa9a94","#87798a"][a%3],{p:[Math.cos(o)*1.35,.1,Math.sin(o)*1.35],r:[0,o,0],s:[.42,.34,.36],var:.08})}n.cyl(1.38,1.5,.42,"#a59a9c",{p:[0,.2,0],seg:28}),n.cyl(1.24,1.3,.16,"#c3b8b4",{p:[0,.46,0],seg:28});let s=[.5,1.5,2.45,3.35,4.2,4.95],r=a=>1-.34*a;for(let a=0;a<5;a++){let o=a/5,l=(a+1)/5;n.cyl(r(l),r(o),s[a+1]-s[a],a%2?"#d8382f":"#fbf6ef",{p:[0,(s[a]+s[a+1])/2,0],seg:36,top:a%2?"#e84a3c":"#ffffff"})}n.push([0,.5,1]),n.add(Jt(.66,1,.16,.05),"#a7999a",{p:[0,.48,0]}),n.add(Jt(.46,.84,.2,.04),"#99592d",{p:[0,.42,.02]}),n.box(.18,.18,.22,un,{p:[0,.62,.02],glow:2.8}),n.add(Jt(.95,.13,.4,.04),"#b4a8a6",{p:[0,-.02,.24]}),n.pop();for(let[a,o]of[[0,2.9],[.55,3.9],[-.6,2]]){let l=r((o-.5)/4.4);n.push([Math.sin(a)*l,o,Math.cos(a)*l],[0,a,0]),pr(n,.2,.32),n.pop()}for(let a=0;a<14;a++){let o=a/14*6.28;n.add(Jt(.09,.22,.36,.02),ns,{p:[Math.sin(o)*.74,4.9,Math.cos(o)*.74],r:[0,o,0]})}n.cyl(1.04,.96,.16,"#8b4a34",{p:[0,5.05,0],seg:36}),n.cyl(1,1,.05,"#c98a5a",{p:[0,5.15,0],seg:36});for(let a=0;a<18;a++){let o=a/18*6.28;n.cyl(.022,.022,.42,"#6b3d2c",{p:[Math.sin(o)*.97,5.36,Math.cos(o)*.97],seg:5})}for(let a of[5.36,5.57])n.add(new jn(.97,.028,6,40),"#7c4632",{p:[0,a,0],r:[Math.PI/2,0,0]});n.cyl(.58,.62,.18,"#d8382f",{p:[0,5.24,0],seg:24});for(let a=0;a<8;a++){let o=a/8*6.28+.2;n.cyl(.03,.03,.85,"#7c4632",{p:[Math.sin(o)*.56,5.74,Math.cos(o)*.56],seg:6})}return n.add(new jn(.56,.03,6,32),"#7c4632",{p:[0,5.74,0],r:[Math.PI/2,0,0]}),n.cyl(.76,.78,.1,"#a92d26",{p:[0,6.2,0],seg:32}),n.add(new Ye(.72,28,12,0,6.283,0,Math.PI/2),"#cf3a2f",{p:[0,6.24,0],s:[1,.92,1],top:"#f0604a"}),n.cyl(.09,.14,.2,"#a92d26",{p:[0,6.95,0]}),n.cyl(.028,.032,1.5,"#7c4632",{p:[0,7.7,0],seg:6}),n.ball(.07,"#ffcf5c",{p:[0,8.46,0],det:2}),n.pop(),new R(t,i,e)}function lm(n){n.cyl(1.28,1.3,1.2,"#8a7f85",{p:[0,-.55,0],seg:20}),n.cyl(1.16,1.28,.4,"#93878d",{p:[0,.15,0],seg:20}),n.cyl(.74,1.08,3.5,"#f1e4d3",{p:[0,2.05,0],seg:20,top:"#fff7ea"});let t=Ut(4);for(let e=0;e<24;e++){let i=t()*6.28,s=t(),r=Zt(1.07,.76,s);n.add(Jt(.26,.12,.06,.02),"#cbb9a8",{p:[Math.sin(i)*r,.35+s*3.2,Math.cos(i)*r],r:[0,i,0],var:.1})}n.push([.2,.32,1.03]),n.add(Jt(.56,.95,.14,.05),ts,{p:[0,.45,0]}),n.add(Jt(.42,.8,.18,.04),"#a3602f",{p:[0,.4,.02]}),n.pop();for(let[e,i,s]of[[.35,2.1,.93],[-.45,1.5,.98],[.1,3,.85]])n.push([Math.sin(e)*s,i,Math.cos(e)*s],[0,e,0]),pr(n,.26,.34),n.pop();n.cyl(.92,.92,.1,ts,{p:[0,3.82,0],seg:20}),n.add(new Un(.98,.95,20),"#8d4a33",{p:[0,4.32,0],top:"#b8664a"}),n.ball(.08,"#ffcf5c",{p:[0,4.84,0],det:2}),n.bar([0,4.02,.3],[0,4.1,1.24],.1,ns)}function cm(n){n.add(new Dt(.2,.2,.22,14),ns,{r:[Math.PI/2,0,0]}),n.ball(.13,"#c98a5a",{p:[0,0,.12],det:2});for(let t=0;t<4;t++){n.push([0,0,0],[0,0,t*Math.PI/2+.5]),n.add(Jt(.1,2.45,.08,.02),ts,{p:[0,1.22,0]}),n.push([.26,1.5,0],[0,.16,0]),n.box(.56,1.75,.025,"#d9b78c",{top:"#ecd2a8"});for(let e=0;e<=6;e++)n.box(.62,.05,.06,es,{p:[0,-.87+e*.29,.01]});for(let e of[-.3,0,.3])n.box(.045,1.8,.06,es,{p:[e,0,.01]});n.pop(),n.pop()}}function w3(n){let e=Ut(12),i=(r,a,o,l,c)=>{let h=c?a-r:l-o,d=Math.round(h/.3);for(let f=0;f<d;f++){let u=(f+.5)/d,g=["#a9744a","#b98253","#99683f","#c08c5c"][e()*4|0];c?n.add(Jt(h/d*.93,.11,l-o+(e()-.5)*.1,.02),g,{p:[Zt(r,a,u),.78+(e()-.5)*.02,(o+l)/2],var:.07}):n.add(Jt(a-r+(e()-.5)*.1,.11,h/d*.93,.02),g,{p:[(r+a)/2,.78+(e()-.5)*.02,Zt(o,l,u)],var:.07})}for(let f of c?[o+.16,l-.16]:[])n.box(a-r,.14,.13,ns,{p:[(r+a)/2,.78-.12,f]});for(let f of c?[]:[r+.16,a-.16])n.box(.13,.14,l-o,ns,{p:[f,.78-.12,(o+l)/2]})},s=(r,a,o=.55)=>{n.cyl(.16,.18,o+2.6,"#7c5033",{p:[r,.78+o-(o+2.6)/2,a],seg:10,top:"#9c6a42"}),n.cyl(.19,.19,.09,ns,{p:[r,.78+o+.02,a],seg:10})};i(3,7.2,7.1,9.5,!0),i(7.2,14.1,6.9,8.2,!0),i(5.5,6.9,5.6,7.1,!1);for(let[r,a,o]of[[3,9.5,.42],[5.1,9.5,.3],[7.2,9.5,.62],[3,7.3,.5],[7.2,6.9,.55],[9.4,8.2,.5],[11.7,8.2,.5],[14.1,8.2,.7],[9.4,6.9,.5],[11.7,6.9,.5],[14.1,6.9,.7],[5.5,5.8,.5],[6.9,5.8,.5]])s(r,a,o);for(let[r,a]of[[[7.2,6.9],[9.4,6.9]],[[9.4,6.9],[11.7,6.9]],[[11.7,6.9],[14.1,6.9]]]){let l=null;for(let c=0;c<=8;c++){let h=c/8,d=[Zt(r[0],a[0],h),.78+.46-Math.sin(h*Math.PI)*.18,r[1]];l&&n.bar(l,d,.028,"#d8b98a",{seg:5}),l=d}}n.push([6.75,.78+.05,7.45]),Z0(n,1.15),n.pop(),n.push([13.7,.78+.05,7.2]),Z0(n,1.05),n.pop(),n.push([12.5,.78+.05,7.3],[0,.3,0]),Wr(n,.52),n.pop(),n.push([11.95,.78+.05,7.22],[0,-.2,0]),Wr(n,.42),n.pop(),n.push([12.45,.78+.57,7.3],[0,.8,0]),Wr(n,.36),n.pop(),n.push([4.1,.78-.12,9.66],[0,0,.3]);for(let r=0;r<8;r++)n.add(new jn(.3,.095,8,7,Math.PI/4),r%2?"#fdf6ee":"#ee5a37",{r:[0,0,r*Math.PI/4]});n.pop()}function cd(n){let t=new ti(3),e={light:M3(t)},i=Ut(55);_3(t),w3(t);for(let a=0;a<7;a++){let o=Zt(.55,-1.7,a/6);Math.abs(xe(.12,o)-xe(.12,o-.4))<.02||t.add(Jt(.95,.2,.42,.06),"#bdaea6",{p:[.12,Math.max(xe(.12,o),xe(.12,o-.2))-.02,o],r:[0,(i()-.5)*.1,0],var:.06})}let s=n==="noel"||n==="newyear"||n==="tet";for(let[a,o,l,c,h]of[[-3.1,-.6,1.7,.4,11],[3.7,-1.2,1.5,.35,11]]){let d=xe(a,o);d<.3||(t.cyl(.05,.07,l+.8,es,{p:[a,d+l/2-.4,o],seg:8}),t.ball(.08,"#ffcf5c",{p:[a,d+l+.03,o],det:1}),ld(t,[a,d+l-.05,o],[Math.sign(a)*.85,e.light.y+2.6,e.light.z+.6],c,h,s))}let r=t.mesh();return r.name="landmarks",e.mesh=r,e}function hm(n){rd(n,1.15,0);for(let e=0;e<34;e++){let i=e/34,s=e*2.4,r=Zt(.98,.1,i)*1.05,a=Zt(.75,3.15,i);n.ball(.065,["#ff4d42","#ffd24d","#5fc4ff","#ff9ad0"][e%4],{p:[Math.cos(s)*r,a,Math.sin(s)*r],det:1,glow:4.5})}let t=new ln;for(let e=0;e<10;e++){let i=e*Math.PI/5+Math.PI/2,s=e%2?.1:.24;t[e?"lineTo":"moveTo"](Math.cos(i)*s,Math.sin(i)*s)}n.add(new dn(t,{depth:.06,bevelEnabled:!1}),"#ffd23f",{p:[0,3.5,-.03],glow:5})}var mt="#8a5a34",ae="#a8713f",Ge="#c08c5c",Yn="#5b3a24",Za="#a89c98",Xr="#c3b8b4",Q=Math.PI,N=(n,t)=>{for(let e=0;e<n;e++)t(e,e/n*Q*2)},gt=(n,t,e=14)=>new Un(n,t,e),It=(n,t)=>new Ki(n,t,5,12),K=(n,t=16,e=10)=>new Ye(n,t,e),Ht=(n,t,e=8,i=24,s=Q*2)=>new jn(n,t,e,i,s),D=(n,t,e,i,s,r,a={})=>n.add(Jt(t,e,i,a.q??.04),s,{p:r,var:.05,...a});function Fe(n,t,e,i,s,r={}){t.forEach((a,o)=>o&&n.bar(t[o-1],a,Zt(e,i,o/t.length),s,{seg:7,...r,sway0:(r.sw||0)*o/t.length}))}function pe(n,t,e,i,s,r=.035){for(let a of[-1,1])n.ball(r,"#1d2230",{p:[t+a*s,e,i],det:1})}function ei(n,t,e,i,s,r,a=.16){let o=Math.atan2(i,e/2),l=Math.hypot(e/2+a,i*(e/2+a)/(e/2));for(let h of[0,Q])n.push([0,s+i,0],[0,h,0]),n.push([0,0,0],[o,0,0]),n.add(Jt(t+a*2,.1,l,.03),r,{p:[0,.02,l/2],var:.04}),n.pop(),n.pop();let c=new ln;return c.moveTo(-e/2,0),c.lineTo(e/2,0),c.lineTo(0,i),new dn(c,{depth:t,bevelEnabled:!1})}var Ii=(n,t,e,i,s)=>n.add(t,s,{p:[-e/2,i,0],r:[0,Q/2,0]});function vn(n,t,e,i,s=.42,r=.8,a="#99592d"){D(n,s+.12,r+.08,.1,mt,[t,e+r/2,i]),D(n,s,r,.13,a,[t,e+r/2-.02,i+.01]),n.ball(.03,"#ffd56b",{p:[t+s*.33,e+r*.45,i+.09],det:1})}function In(n,t,e,i,s=.34,r=.4,a=0){n.push([t,e,i],[0,a,0]),pr(n,s,r),n.pop()}function wn(n,t,e,i="#94888c"){n.add(Jt(t,1.2,e,.05),i,{p:[0,-.45,0],var:.05})}function ki(n,t,e="#94888c"){n.cyl(t,t*1.03,1.2,e,{p:[0,-.45,0],seg:24})}var yn=[["#b8402f","#c94b35","#a8382c","#d35a3e"],["#3f7fb5","#4a8dc4","#356fa0"],["#4f9070","#5ca07e","#437f62"],["#d08a3a","#dc9a4a","#bf7b2f"]],Bn=["#ff7fa0","#ffd34f","#ffffff","#b48cff","#ff9a4d"];function Sn(n,t,e){let{l:i=.5,r:s=.2,y:r=.34,leg:a=t,lr:o=.05,belly:l}=e;n.add(It(s,i),t,{p:[0,r,0],r:[Q/2,0,0],top:e.top}),l&&n.add(It(s*.85,i*.8),l,{p:[0,r-s*.25,0],r:[Q/2,0,0]});for(let c of[-1,1])for(let h of[-1,1])n.cyl(o,o*.9,r-s*.4,a,{p:[c*s*.6,(r-s*.4)/2,h*i*.48],seg:8})}var Ln=(n,t,e,i,s,r,a="#a8998f",o="#7dac48")=>n.add(vl(t),a,{p:[e,i,s],r:[0,t,0],s:r,moss:o,var:.06}),Ee={animal:!0},Y=(n,...t)=>t[n%t.length],S3=(n=2)=>new Wn(1,n),ut=Q/2,ne="#ffcf5c",je="#fff6ea",Qt="#3a4258",is="#bfe4f2",hd="#262a36",ie="#e2463a",ve="#3f8fc4",_n="#4f9a5a",tn=(n,t,e,i,s,r={})=>n.add(new Dt(t,t,e,r.seg||20),i,{p:s,r:[ut,0,0],...r}),_i=(n,t,e,i,s=.16,r=.1)=>{tn(n,s,r,hd,[t,e,i]),tn(n,s*.5,r*1.15,"#d5dae6",[t,e,i])},Mi=(n,t=24,e=12)=>new Ye(n,t,e,0,Q*2,0,ut),ws=(n,t,e=5,i=.05)=>{let s=new ln;for(let r=0;r<e*2;r++){let a=r*Q/e+ut,o=r%2?t:n;s[r?"lineTo":"moveTo"](Math.cos(a)*o,Math.sin(a)*o)}return new dn(s,{depth:i,bevelEnabled:!1})},K0=(n,t=.1)=>{let e=new ln;return e.moveTo(0,-.5*n),e.bezierCurveTo(-.75*n,0,-.5*n,.55*n,0,.22*n),e.bezierCurveTo(.5*n,.55*n,.75*n,0,0,-.5*n),new dn(e,{depth:t,bevelEnabled:!1,curveSegments:10})},De=(n,t)=>{let e=new ln;return n.forEach((i,s)=>e[s?"lineTo":"moveTo"](...i)),new dn(e,{depth:t,bevelEnabled:!1})},qr=(n,t,e,i,s,r,a,o={})=>n.add(S3(3),r,{p:[t,e,i],s:Array.isArray(s)?s:[s,s*.85,s],top:a,sway0:.04,...o}),Ka=(n,t,e,i,s,r=8)=>N(r,a=>n.box(t/r,.04,.5,a%2?je:s,{p:[(a+.5)/r*t-t/2,e,i+.22],r:[.45,0,0]}));E("tree","pine","C\xE2y th\xF4ng",.7,(n,t)=>rd(n,1,t));E("tree","tree","C\xE2y t\xE1n tr\xF2n",.7,(n,t)=>yi(n,1,"#437f2c","#a3c94c",!0,t+1));E("tree","apple","C\xE2y t\xE1o",.7,(n,t)=>{yi(n,1.05,"#3c7a2e","#8cc04a",!0,t+3);let e=Ut(t+9);N(13,i=>{let s=e()*6.28,r=e()*1.3-.3;n.ball(.075,"#e23b30",{p:[Math.cos(s)*Math.cos(r)*.76,1.3+Math.sin(r)*.6,Math.sin(s)*Math.cos(r)*.76],det:2,sway0:.05})})});E("tree","orange","C\xE2y qu\u1EA5t",.55,(n,t)=>{D(n,.55,.4,.55,"#3f7fb5",[0,.18,0]),n.push([0,.2,0]),yi(n,.72,"#2f7030","#6fae3c",!0,t+5);let e=Ut(t+2);N(20,i=>{let s=e()*6.28,r=e()*1.5-.4;n.ball(.055,"#ff9a1f",{p:[Math.cos(s)*Math.cos(r)*.55,.93+Math.sin(r)*.45,Math.sin(s)*Math.cos(r)*.55],det:1,sway0:.04})}),n.pop()});E("tree","blossom","Hoa anh \u0111\xE0o",.7,(n,t)=>ad(n,1,"pink",t+2));E("tree","mai","C\xE2y mai v\xE0ng",.7,(n,t)=>ad(n,.95,"mai",t+4));E("tree","maple","C\xE2y phong",.7,(n,t)=>yi(n,1.08,["#b8371d","#c8641c","#a82a1f","#c98a1c"][t],["#ff9a3c","#ffc34a","#f0603a","#ffe06a"][t],!0,t+7));E("tree","birch","C\xE2y b\u1EA1ch d\u01B0\u01A1ng",.55,(n,t)=>{n.cyl(.06,.1,2.2,"#f1efe8",{p:[0,1,0],seg:8}),N(6,e=>n.box(.14,.035,.03,"#3a3a40",{p:[0,.35+e*.26,.08-e*.004]})),N(6,(e,i)=>n.add(new Wn(1,2),"#7fae3a",{p:[Math.cos(i)*.24,1.75+e*.16,Math.sin(i)*.24],s:[.42-e*.03,.36,.42-e*.03],top:"#d3e06a",sway0:.07}))});E("tree","cypress","C\xE2y b\xE1ch",.4,(n,t)=>{n.cyl(.06,.08,.4,Yn,{p:[0,.15,0],seg:7}),N(6,e=>n.add(new Wn(1,2),"#245c36",{p:[0,.55+e*.42,0],r:[0,e,0],s:[.36-Math.abs(e-1.6)*.055,.42,.36-Math.abs(e-1.6)*.055],top:"#4f8f45",sway0:.02*e}))});E("tree","palm","C\xE2y d\u1EEBa",.5,(n,t)=>{let e=[0,-.1,0];for(let i=1;i<=8;i++){let s=[Math.pow(i/8,1.8)*.75,i*.36,0];n.bar(e,s,.115-i*.006,i%2?"#a87b4d":"#946a40",{seg:8,sway0:i*.008}),e=s}N(10,(i,s)=>{let r=e;for(let a=1;a<=6;a++){let o=a/6,l=[e[0]+Math.cos(s)*o*1.3,e[1]+Math.sin(o*2.6)*.36-o*o*.42,e[2]+Math.sin(s)*o*1.3],c=l.map((h,d)=>(h+r[d])/2);n.box(.25,.025,.34*(1.12-o*.8),a%2?"#4f9a3a":"#74b84a",{p:c,r:[0,-s,Math.atan2(l[1]-r[1],.217)],sway0:.06+o*.1}),r=l}}),N(3,(i,s)=>n.ball(.11,"#7a4f2c",{p:[e[0]+Math.cos(s)*.14,e[1]-.1,Math.sin(s)*.14],det:2,sway0:.06}))});E("tree","banana","C\xE2y chu\u1ED1i",.5,(n,t)=>{n.cyl(.09,.14,1.2,"#8fb35a",{p:[0,.55,0],seg:10,top:"#b9cf7a"}),N(8,(e,i)=>{let s=[0,1.1,0];for(let r=1;r<=5;r++){let a=r/5,o=[Math.cos(i)*a*.95,1.1+Math.sin(a*2.3)*.62-a*.1,Math.sin(i)*a*.95];n.box(.21,.022,.36*Math.sin(.5+a*2.4),r%2?"#4c9a3c":"#62ae48",{p:o.map((l,c)=>(l+s[c])/2),r:[0,-i,Math.atan2(o[1]-s[1],.19)],sway0:.05+a*.08}),s=o}}),N(3,e=>n.add(Ht(.13,.035,6,8,1.8),"#ffd83f",{p:[.18,.92-e*.09,.05],r:[0,e,1.2]}))});E("tree","bamboo","B\u1EE5i tre",.55,(n,t)=>{let e=Ut(t+1);N(9,(i,s)=>{let r=Math.cos(s)*.32*e(),a=Math.sin(s)*.32*e(),o=2+e()*1.1,l=Math.cos(s)*.4,c=Math.sin(s)*.4;for(let h=0;h<7;h++){let d=h/7,f=(h+1)/7;n.bar([r+l*d*d,o*d,a+c*d*d],[r+l*f*f,o*f,a+c*f*f],.042,h%2?"#7fae3f":"#94c04c",{seg:7,sway0:d*.1}),h>2&&N(3,(u,g)=>n.add(K(.2,6,4),"#5f9f36",{p:[r+l*f*f+Math.cos(g+i)*.2,o*f,a+c*f*f+Math.sin(g+i)*.2],r:[0,-g-i,-.4],s:[1.1,.1,.28],top:"#a5d05c",sway0:f*.13}))}})});E("tree","willow","C\xE2y li\u1EC5u",.8,(n,t)=>{n.cyl(.1,.19,1.7,Yn,{p:[0,.75,0],seg:9}),n.add(new Wn(1,3),"#5f9a3a",{p:[0,1.95,0],s:[.8,.5,.8],top:"#a8d05a",sway0:.03}),N(26,(e,i)=>{let s=.55+e%3*.14,r=1+e*7%5*.13;n.add(new Dt(.055,.015,r,5),"#79b045",{p:[Math.cos(i)*s,1.95-r/2,Math.sin(i)*s],top:"#a8d05a",sway0:.13})})});E("tree","cactus","X\u01B0\u01A1ng r\u1ED3ng",.4,(n,t)=>{n.add(It(.2,.95),"#4f9a4a",{p:[0,.6,0],top:"#7cc05f"});for(let[e,i,s]of[[-1,.65,.35],[1,.9,.3]])n.add(It(.1,.2),"#4f9a4a",{p:[e*.27,i,0],r:[0,0,Q/2]}),n.add(It(.1,s),"#5aa552",{p:[e*.42,i+s/2+.05,0],top:"#7cc05f"});n.ball(.09,"#ff6f9c",{p:[0,1.32,0],det:1})});E("tree","bonsai","Bonsai",.4,(n,t)=>{D(n,.75,.22,.5,"#7a4a3a",[0,.1,0]),Fe(n,[[0,.2,0],[.13,.45,0],[-.05,.7,.03],[.15,.95,0]],.08,.04,Yn);for(let[e,i,s]of[[.2,1,.34],[-.24,.78,.27],[.34,.68,.22]])n.add(new Wn(1,2),"#2f7038",{p:[e,i,0],s:[s,s*.5,s*.85],top:"#7cb84c"})});E("tree","dead","C\xE2y kh\xF4",.45,(n,t)=>{Fe(n,[[0,-.1,0],[.05,.6,0],[-.04,1.1,.03],[.06,1.7,0]],.13,.05,"#7d6a5c"),N(6,(e,i)=>Fe(n,[[0,.7+e*.16,0],[Math.cos(i)*.32,.95+e*.17,Math.sin(i)*.32],[Math.cos(i+.4)*.5,1.3+e*.16,Math.sin(i+.4)*.5]],.045,.015,"#8a7668"))});E("tree","stump","G\u1ED1c c\xE2y",.35,(n,t)=>{n.cyl(.3,.38,.45,"#7a5434",{p:[0,.16,0],seg:12}),n.cyl(.28,.28,.03,"#e0bb88",{p:[0,.4,0],seg:12}),n.add(Ht(.15,.012,4,16),"#b98a5a",{p:[0,.42,0],r:[Q/2,0,0]}),N(3,(e,i)=>{n.cyl(.025,.03,.12,"#fff0dc",{p:[.3+e*.04,.2+e*.1,.12-e*.13],seg:6}),n.add(K(.07,10,6),"#e2563f",{p:[.3+e*.04,.28+e*.1,.12-e*.13],s:[1,.6,1]})})});E("tree","mush","N\u1EA5m kh\u1ED5ng l\u1ED3",.55,(n,t)=>{let e=["#e2463a","#5f8fe0","#b46fd8","#f0a03c"][t];n.cyl(.17,.26,1,"#fff3e0",{p:[0,.45,0],seg:14}),n.add(new Ye(.78,24,12,0,Q*2,0,Q/2),e,{p:[0,.88,0],s:[1,.8,1]}),n.cyl(.76,.5,.1,"#ffe6cc",{p:[0,.86,0],seg:24}),N(9,(i,s)=>{let r=i%3*.35+.3,a=Math.sin(r),o=Math.cos(r);n.ball(.1,"#fffdf5",{p:[Math.cos(s)*o*.77,.88+a*.61,Math.sin(s)*o*.77],s:[1,.6,1],det:1})})});E("tree","bush","B\u1EE5i c\xE2y",.4,(n,t)=>yi(n,.62,"#3f7a2f","#93c44c",!1,t+1));E("tree","berry","B\u1EE5i qu\u1EA3 m\u1ECDng",.4,(n,t)=>{yi(n,.66,"#36702e","#7db548",!1,t+2);let e=Ut(t),i=["#e23b4a","#5a62d8","#ff8a3c","#c23bd0"][t];N(16,()=>{let s=e()*6.28,r=e()*1.2;n.ball(.05,i,{p:[Math.cos(s)*Math.cos(r)*.55,.15+Math.sin(r)*.4,Math.sin(s)*Math.cos(r)*.55],det:1})})});E("tree","hedge","H\xE0ng r\xE0o c\xE2y",.45,(n,t)=>{D(n,1.02,.8,.42,"#3f7a30",[0,.3,0],{top:"#8cc04a",q:.14});let e=Ut(t);N(16,()=>n.ball(.1,"#6fa83e",{p:[(e()-.5)*.9,.2+e()*.5,(e()<.5?-1:1)*.2],det:1,s:[1,.8,.5]}))},{line:1});E("tree","phuong","C\xE2y ph\u01B0\u1EE3ng",.8,(n,t)=>{n.cyl(.11,.2,1.4,Yn,{p:[0,.6,0],seg:9}),N(3,(e,i)=>n.bar([0,1.1,0],[Math.cos(i)*.6,1.75,Math.sin(i)*.6],.06,Yn)),N(7,(e,i)=>qr(n,e?Math.cos(i)*.62:0,1.85+(e?0:.22),e?Math.sin(i)*.62:0,[.56,.28,.56],"#4d8a34",Y(t,"#f2502c","#ff7a2e","#e8364a","#ffb02e")))});E("tree","banglang","C\xE2y b\u1EB1ng l\u0103ng",.7,(n,t)=>{yi(n,1.05,Y(t,"#7a4fb0","#9a5fc0","#c25a9a","#5f62c0"),Y(t,"#d2a8f5","#e8b8ff","#ffb8dc","#b8c0ff"),!0,t+11)});E("tree","banyan","C\xE2y \u0111a",1.2,(n,t)=>{n.cyl(.34,.55,1.6,"#6b4c34",{p:[0,.7,0],seg:12}),N(9,(e,i)=>n.bar([Math.cos(i)*.75,1.75,Math.sin(i)*.75],[Math.cos(i)*.72,-.1,Math.sin(i)*.72],.035,"#7d5f45")),N(6,(e,i)=>n.bar([0,1.2,0],[Math.cos(i)*.95,1.9,Math.sin(i)*.95],.1,"#6b4c34")),N(9,(e,i)=>qr(n,e?Math.cos(i)*1:0,2.15+(e?e%2*.16:.35),e?Math.sin(i)*1:0,[.68,.5,.68],"#2f6a2c","#7fb84a"))});E("tree","cau","C\xE2y cau",.4,(n,t)=>{n.cyl(.06,.08,2.9,"#b9ad98",{p:[0,1.35,0],seg:9}),N(9,e=>n.cyl(.075,.075,.025,"#8f8470",{p:[0,.3+e*.28,0],seg:9})),n.cyl(.08,.06,.4,"#7fae4a",{p:[0,2.95,0],seg:9}),N(8,(e,i)=>{let s=[0,3.1,0];for(let r=1;r<=4;r++){let a=r/4,o=[Math.cos(i)*a*.75,3.1+Math.sin(a*2.5)*.32-a*a*.3,Math.sin(i)*a*.75];n.box(.2,.02,.26*(1.15-a*.7),r%2?"#4f9a3a":"#74b84a",{p:o.map((l,c)=>(l+s[c])/2),r:[0,-i,Math.atan2(o[1]-s[1],.1875)],sway0:.08+a*.1}),s=o}}),N(7,(e,i)=>n.ball(.055,"#e8a03a",{p:[Math.cos(i)*.12,2.68,Math.sin(i)*.12],det:1}))},{v:1});E("tree","baobab","C\xE2y bao b\xE1p",1,(n,t)=>{n.add(new ji([[.62,-.1],[.6,.3],[.56,.9],[.42,1.6],[.26,1.95],[0,2]].map(e=>new it(...e)),16),"#a8876a",{top:"#c4a484"}),N(7,(e,i)=>{let s=Math.cos(i)*.75,r=Math.sin(i)*.75;n.bar([0,1.8,0],[s,2.35,r],.07,"#a8876a"),qr(n,s,2.45,r,[.36,.18,.36],"#4f8a34","#a8cc55")})},{v:1});E("tree","ginkgo","C\xE2y b\u1EA1ch qu\u1EA3",.7,(n,t)=>yi(n,1.1,"#d8a020","#ffe26a",!0,t+17));E("tree","snowpine","Th\xF4ng ph\u1EE7 tuy\u1EBFt",.7,(n,t)=>{n.cyl(.08,.12,.6,Yn,{p:[0,.2,0],seg:8}),N(4,e=>{let i=.9-e*.2,s=.75+e*.55;n.add(gt(i,.85,14),"#2c6350",{p:[0,s,0],sway0:.02*e}),n.add(gt(i*.86,.62,14),"#f4f9ff",{p:[0,s+.15,0],sway0:.02*e})})},{v:1});E("tree","topiary","C\xE2y c\u1EAFt t\u1EC9a",.4,(n,t)=>{D(n,.5,.36,.5,Y(t,"#c9683c","#e8e0d4","#5f8fb8","#7a4a3a"),[0,.16,0]),t%2?N(3,e=>qr(n,0,.58+e*.42,0,.34-e*.08,"#2f7030","#7cb84c")):N(5,e=>n.add(Ht(.3-e*.055,.13-e*.015,8,16),"#2f7030",{p:[0,.5+e*.24,0],r:[ut+.15,0,0],top:"#7cb84c"}))});E("tree","fern","D\u01B0\u01A1ng x\u1EC9",.4,(n,t)=>{N(10,(e,i)=>{let s=[0,.05,0];for(let r=1;r<=5;r++){let a=r/5,o=[Math.cos(i)*a*.55,.05+Math.sin(a*2.3)*.42-a*.12,Math.sin(i)*a*.55];n.box(.13,.015,.22*(1.1-a*.8),r%2?"#3f8a3a":"#6fb04a",{p:o.map((l,c)=>(l+s[c])/2),r:[0,-i,Math.atan2(o[1]-s[1],.11)],sway0:a*.06}),s=o}})},{v:1});E("tree","reeds","Lau s\u1EADy",.45,(n,t)=>{let e=Ut(t+2);N(20,()=>{let i=e()*6.28,s=Math.sqrt(e())*.4,r=.8+e()*.5,a=Math.cos(i)*s,o=Math.sin(i)*s;n.cyl(.01,.015,r+.4,"#7fa04a",{p:[a,r/2-.2,o],seg:4,sway:.14}),n.add(It(.035,.16),t%2?"#e8d8b4":"#7a4f2c",{p:[a,r,o],sway0:.14})})},{water:!0,v:2});E("tree","pampas","C\u1ECF b\xF4ng lau",.5,(n,t)=>{let e=Ut(t+5);N(26,(i,s)=>n.add(gt(.03,.7,4),"#9fae5a",{p:[Math.cos(s)*.18,.3,Math.sin(s)*.18],r:[Math.sin(s)*.5,0,-Math.cos(s)*.5],sway:.08})),N(8,(i,s)=>{let r=Math.cos(s)*.25*e(),a=Math.sin(s)*.25*e(),o=1.05+e()*.4;n.cyl(.012,.015,o,"#c9b77a",{p:[r,o/2,a],seg:4,sway:.12}),n.add(K(.08,8,8),Y(t,"#fff3dc","#f5c8d2"),{p:[r,o+.1,a],s:[1,2.8,1],sway0:.13})})},{v:2});E("tree","logs","\u0110\u1ED1ng g\u1ED7",.55,(n,t)=>{for(let[e,i]of[[4,.14],[3,.37],[2,.6]])for(let s=0;s<e;s++){let r=(s-(e-1)/2)*.27;n.add(new Dt(.135,.135,1.05,12),"#7a5434",{p:[0,i,r],r:[0,0,ut],var:.08});for(let a of[-1,1])n.add(new Dt(.11,.11,.01,12),"#e0bb88",{p:[a*.528,i,r],r:[0,0,ut]})}},{v:1});function fm(n,t,e,i,s,r={}){n.cyl(.012,.016,i,"#4f8f35",{p:[t,i/2,e],seg:4,sway:.06}),n.ball(r.r||.07,s,{p:[t,i,e],s:[1,r.f||.6,1],det:1,sway0:.06})}E("garden","flowers","Kh\xF3m hoa d\u1EA1i",.35,(n,t)=>{let e=Ut(t+1);N(16,i=>{let s=e()*6.28,r=Math.sqrt(e())*.38;fm(n,Math.cos(s)*r,Math.sin(s)*r,.2+e()*.18,Bn[i%5])})});E("garden","tulip","Hoa tulip",.4,(n,t)=>{let e=Ut(t);N(14,i=>{let s=(i%5-2)*.16+(e()-.5)*.05,r=(Math.floor(i/5)-1)*.2,a=.3+e()*.08;n.cyl(.013,.016,a,"#4f8f35",{p:[s,a/2,r],seg:4,sway:.05}),n.add(K(.06,8,6),["#e8364a","#ffcf3a","#ff7fb0","#a86be0"][(t+i%2)%4],{p:[s,a+.04,r],s:[.85,1.35,.85],sway0:.05}),n.add(K(.09,5,4),"#5fa040",{p:[s+.04,.1,r],s:[.3,1.3,.7],r:[0,i,.3]})})});E("garden","sunflower","Hoa h\u01B0\u1EDBng d\u01B0\u01A1ng",.45,(n,t)=>{let e=Ut(t+4);N(5,(i,s)=>{let r=i?Math.cos(s)*.3:0,a=i?Math.sin(s)*.3:0,o=.95+e()*.4;n.cyl(.025,.032,o,"#5a9a38",{p:[r,o/2,a],seg:6,sway:.08}),n.push([r,o,a+.04],[-.25,(e()-.5)*.5,0]),N(12,(l,c)=>n.add(K(.075,6,4),"#ffc928",{p:[Math.cos(c)*.16,Math.sin(c)*.16,0],r:[0,0,c],s:[1.25,.55,.3],sway0:.08})),n.add(K(.115,12,8),"#6b3f1f",{s:[1,1,.45],p:[0,0,.02],sway0:.08}),n.pop(),N(2,l=>n.add(K(.13,6,4),"#4f9438",{p:[r+(l?.1:-.1),o*.5+l*.12,a],s:[1.1,.14,.65],sway0:.04}))})});E("garden","lavender","O\u1EA3i h\u01B0\u01A1ng",.45,(n,t)=>{let e=Ut(t+2);N(30,()=>{let i=(e()-.5)*.85,s=(e()-.5)*.5,r=.26+e()*.12;n.cyl(.009,.012,r,"#6f9a58",{p:[i,r/2,s],seg:4,sway:.06}),n.add(It(.026,.13),"#8a63d2",{p:[i,r+.06,s],top:"#c3a5f5",sway0:.06})})},{line:.85});E("garden","rose","B\u1EE5i h\u1ED3ng",.4,(n,t)=>{yi(n,.6,"#2f6a30","#5f9f3c",!1,t+5);let e=Ut(t+1),i=["#e8304a","#ffb3c7","#fff4e6","#ffb84a"][t];N(14,()=>{let s=e()*6.28,r=e()*1.3;n.add(new Pr(.085),i,{p:[Math.cos(s)*Math.cos(r)*.52,.14+Math.sin(r)*.4,Math.sin(s)*Math.cos(r)*.52],flat:!0})})});E("garden","garden","V\u01B0\u1EDDn rau",1.5,(n,t)=>om(n,[null,"#ff7a45","#e23b4a","#ffd34f"][t],t+5),{oval:[1.85,.85]});E("garden","pumpkin","V\u01B0\u1EDDn b\xED ng\xF4",1.1,(n,t)=>{Ya(n,2.3,1.35);let e=Ut(t+3);N(7,i=>{let s=(i%4-1.5)*.55+(e()-.5)*.12,r=i<4?-.32:.32,a=.15+e()*.07;N(6,(o,l)=>n.add(K(a,10,8),"#ee7a22",{p:[s+Math.cos(l)*a*.45,.15+a*.75,r+Math.sin(l)*a*.45],s:[.75,.9,.75],top:"#ff9c3f"})),n.cyl(.02,.03,.1,"#5f8f35",{p:[s,.17+a*1.6,r],seg:5}),N(3,o=>n.add(K(.13,6,4),"#4f9a3a",{p:[s+(e()-.5)*.5,.2,r+(e()-.5)*.3],s:[1,.25,.8]}))})},{oval:[1.35,.85]});E("garden","corn","Ru\u1ED9ng ng\xF4",1.1,(n,t)=>{Ya(n,2.3,1.35);let e=Ut(t+1);for(let i=0;i<6;i++)for(let s=0;s<3;s++){let r=(i-2.5)*.37,a=(s-1)*.42,o=.95+e()*.2;n.cyl(.025,.035,o,"#6fa83c",{p:[r,.15+o/2,a],seg:5,sway:.08}),N(4,(l,c)=>n.add(K(.22,6,4),"#5c9c38",{p:[r+Math.cos(c+i)*.15,.4+l*.17,a+Math.sin(c+i)*.15],r:[0,-c-i,.55],s:[1,.09,.22],top:"#9ccc54",sway0:.05})),n.add(It(.05,.13),"#ffd23f",{p:[r+.07,.75,a+.04],r:[0,0,-.25],sway0:.05})}},{oval:[1.35,.85]});E("garden","rice","Ru\u1ED9ng l\xFAa",1.1,(n,t)=>{n.add(Jt(2.5,.8,1.6,.06),"#7a5a3a",{p:[0,-.28,0],top:"#8f6d46"}),n.add(Jt(2.25,.1,1.35,.03),"#5aa0b8",{p:[0,.1,0],top:"#86c8d8"});let e=t%2?["#d6a82e","#f4d766"]:["#5fa83a","#a8dc5a"];for(let i=0;i<11;i++)for(let s=0;s<6;s++)N(3,(r,a)=>n.add(gt(.028,.42,4),e[0],{p:[(i-5)*.2+Math.cos(a)*.03,.3,(s-2.5)*.22+Math.sin(a)*.03],r:[Math.sin(a)*.22,0,-Math.cos(a)*.22],top:e[1],sway:.07}))},{oval:[1.45,1]});E("garden","greenhouse","Nh\xE0 k\xEDnh",1.1,(n,t)=>{wn(n,2.1,1.5,"#b8aca6");for(let[e,i,s,r]of[[0,.7,2,.05],[0,-.7,2,.05],[1,0,.05,1.4],[-1,0,.05,1.4]])n.box(s,.95,r,"#bfe8ee",{p:[e,.6,i],glow:.25});for(let e=0;e<=5;e++)for(let i of[-.72,.72])n.box(.045,1,.05,"#f6fbff",{p:[e*.4-1,.62,i]});for(let e of[0,Q]){n.push([0,1.65,0],[0,e,0]),n.push([0,0,0],[.72,0,0]),n.box(2.1,.03,1,"#cfeff3",{p:[0,0,.48],glow:.25});for(let i=0;i<=5;i++)n.box(.045,.06,1.02,"#f6fbff",{p:[i*.4-1,.01,.48]});n.pop(),n.pop()}vn(n,0,.12,.74,.4,.78,"#f6fbff")},{oval:[1.2,.9]});E("garden","scarecrow","B\xF9 nh\xECn",.35,(n,t)=>{n.cyl(.035,.04,1.5,mt,{p:[0,.65,0],seg:6}),n.bar([-.5,1.02,0],[.5,1.02,0],.032,mt),D(n,.42,.5,.24,["#d8453a","#3f7fb5","#4f9070","#b46fd8"][t],[0,.92,0],{q:.08});for(let e of[-1,1])D(n,.32,.16,.18,"#d8a04a",[e*.34,1.02,0]),N(4,(i,s)=>n.bar([e*.5,1.02,0],[e*.62,1.02+Math.cos(s)*.06,Math.sin(s)*.06],.012,"#f0d27a"));n.ball(.17,"#f2d29a",{p:[0,1.36,0],det:2}),pe(n,0,1.38,.16,.06,.022),n.cyl(.3,.3,.03,"#d9a94a",{p:[0,1.48,0],seg:18}),n.add(gt(.17,.26,14),"#e6bb5c",{p:[0,1.61,0]})});E("garden","hay","Cu\u1ED9n r\u01A1m",.45,(n,t)=>{n.add(new Dt(.4,.4,.62,20),"#e0b54c",{p:[0,.36,0],r:[0,0,Q/2],var:.04});for(let e of[-1,1])N(3,i=>n.add(Ht(.1+i*.11,.014,4,18),"#b98a2f",{p:[e*.315,.36,0],r:[0,Q/2,0]}));for(let e of[-.17,.17])n.add(Ht(.405,.014,4,24),"#a57a2a",{p:[e,.36,0],r:[0,Q/2,0]})});E("garden","well","Gi\u1EBFng n\u01B0\u1EDBc",.6,(n,t)=>{n.cyl(.52,.55,.95,"#a89a94",{p:[0,.12,0],seg:18}),n.cyl(.42,.42,.02,"#3f9fc8",{p:[0,.6,0],seg:18}),n.add(Ht(.47,.07,8,22),"#c3b6ae",{p:[0,.6,0],r:[Q/2,0,0]});for(let e of[-1,1])D(n,.09,1.05,.09,mt,[e*.46,1.05,0]);n.bar([-.46,1.25,0],[.46,1.25,0],.05,ae),n.bar([0,1.25,0],[0,.85,0],.014,"#d8c08a"),n.cyl(.1,.08,.16,ae,{p:[0,.8,0],seg:10}),ei(n,1.05,.8,.38,1.5,["#b8402f","#3f7fb5","#4f9070","#d08a3a"][t])});E("garden","pots","Ch\u1EADu hoa",.35,(n,t)=>{N(3,(e,i)=>{let s=Math.cos(i)*.22,r=Math.sin(i)*.2,a=.8+e*.15;n.cyl(.13*a,.09*a,.22*a,["#c9683c","#e8e0d4","#5f8fb8"][e],{p:[s,.11*a,r],seg:14}),yi(n.push([s,.2*a,r]),.2*a,"#3f7a2f","#7db548",!1,e+1),N(6,(o,l)=>n.ball(.04,Bn[(e+t)%5],{p:[Math.cos(l)*.1*a,.13*a+o%2*.04,Math.sin(l)*.1*a],det:1})),n.pop()})});E("garden","arbor","Gi\xE0n hoa",.8,(n,t)=>{for(let s of[-.7,.7])for(let r of[-.4,.4])D(n,.1,2.4,.1,"#f6efe4",[s,.7,r]);for(let s of[-.4,.4])D(n,1.7,.1,.08,"#f6efe4",[0,1.92,s]);N(6,s=>D(n,.07,.07,1.1,"#f6efe4",[s*.3-.75,2,0]));let e=Ut(t+1),i=["#e86fae","#b48cff","#ff9a4d","#ffffff"][t];N(46,()=>{let s=e()<.6,r=s?(e()-.5)*1.7:e()<.5?-.7:.7,a=s?2.05+e()*.12:.4+e()*1.6,o=(e()-.5)*(s?1.1:.95);n.ball(.1+e()*.05,e()<.45?i:"#5f9f3c",{p:[r,a,o],det:1,sway0:.02})})});E("garden","lotus","Hoa sen",.5,(n,t)=>{let e=Ut(t+6);N(5,(i,s)=>{let r=Math.cos(s)*.4*e(),a=Math.sin(s)*.4*e();n.add(new Dt(.22,.2,.025,18,1,!1,.3,5.7),"#3f9a55",{p:[r*1.5,.03+i*.006,a*1.5],r:[0,s,0],top:"#6fc06a"})});for(let[i,s,r]of[[.05,.05,1],[-.35,.2,.7]])for(let a=0;a<2;a++)N(7,(o,l)=>n.add(K(.09*r,8,6),"#ff8fbe",{p:[i+Math.cos(l+a*.4)*(.1-a*.05)*r,.11+a*.04,s+Math.sin(l+a*.4)*(.1-a*.05)*r],r:[0,-l-a*.4,.9+a*.3],s:[1.15,.3,.6],top:"#ffe3ef"}))},{water:!0,land:!1});E("garden","ringbed","B\u1ED3n hoa tr\xF2n",.8,(n,t)=>{n.cyl(.75,.78,.7,"#c3b8b4",{p:[0,-.1,0],seg:24}),n.cyl(.66,.66,.04,"#6b4731",{p:[0,.25,0],seg:24}),n.push([0,.24,0]),N(3,e=>N(6+e*6,(i,s)=>fm(n,Math.cos(s)*(.12+e*.22),Math.sin(s)*(.12+e*.22),.34-e*.08,Bn[(e+t)%5],{r:.065}))),n.pop()});E("garden","hydrangea","C\u1EA9m t\xFA c\u1EA7u",.45,(n,t)=>{yi(n,.6,"#2f6a30","#5f9f3c",!1,t+3),N(9,(e,i)=>n.ball(.15,Y(t+e%2,"#7f9cf5","#b48cff","#ff9fc8","#8fd0ff","#d0a8ff"),{p:[e?Math.cos(i)*.36:0,.3+(e?e%3*.1:.28),e?Math.sin(i)*.36:0],det:1,var:.06}))});E("garden","flowerarch","C\u1ED5ng hoa",.8,(n,t)=>{let e=Y(t,"#ff7fa0","#ffffff","#b48cff","#ffb84a"),i=Ut(t+1);n.add(Ht(.72,.05,6,24,Q),"#f6efe4",{p:[0,1.25,0]});for(let s of[-1,1])n.cyl(.05,.05,1.5,"#f6efe4",{p:[s*.72,.5,0],seg:7});N(54,s=>{let r=s/53,a,o;if(r<.28)a=-.72,o=r/.28*1.25;else if(r>.72)a=.72,o=(1-r)/.28*1.25;else{let l=Q*(1-(r-.28)/.44);a=Math.cos(l)*.72,o=1.25+Math.sin(l)*.72}n.ball(.09+i()*.05,s%3?e:"#5f9f3c",{p:[a+(i()-.5)*.12,o+(i()-.5)*.1,(i()-.5)*.22],det:1})})});E("garden","beehive","T\u1ED5 ong",.4,(n,t)=>{D(n,.6,.08,.6,mt,[0,.3,0]);for(let e of[-.22,.22])for(let i of[-.22,.22])D(n,.06,.5,.06,mt,[e,.05,i]);N(5,e=>n.add(Ht(.24-Math.abs(e-1.4)*.045,.075,8,18),e%2?"#e8b03a":"#f0c455",{p:[0,.42+e*.11,0],r:[ut,0,0]})),n.cyl(.2,.22,.5,"#d89a2a",{p:[0,.6,0],seg:16}),n.ball(.06,"#4a2f18",{p:[0,.5,.27],det:1}),N(4,(e,i)=>n.ball(.03,"#ffd23f",{p:[Math.cos(i+1)*.42,.65+e*.12,Math.sin(i+1)*.42],det:1}))},{v:1});E("garden","grape","Gi\xE0n nho",.9,(n,t)=>{let e=Ut(t+3),i=t%2?"#a8c84a":"#6b3f98";for(let s of[-.75,0,.75])D(n,.08,1.7,.08,mt,[s,.5,0]);for(let s of[.7,1.2])n.bar([-.8,s,0],[.8,s,0],.015,"#8a8f9c");N(34,()=>n.add(K(.15,7,5),"#5a9a3a",{p:[(e()-.5)*1.6,.6+e()*.75,(e()-.5)*.3],s:[1,.8,.35],r:[e(),e()*3,0],top:"#9ccc54"})),N(8,s=>{let r=(s-3.5)*.2,a=.62+s%2*.4;N(6,o=>n.ball(.045,i,{p:[r+(o%3-1)*.05,a-Math.floor(o/3)*.07,.17],det:1}))})},{v:2,line:1.6});E("garden","cabbage","Lu\u1ED1ng b\u1EAFp c\u1EA3i",1,(n,t)=>{Ya(n,2.1,1.3);for(let e=0;e<5;e++)for(let i=0;i<3;i++){let s=(e-2)*.4,r=(i-1)*.4,a=t%2?"#8a4f98":"#8cc860";n.ball(.12,a,{p:[s,.25,r],det:2,top:t%2?"#c48ad0":"#d5f0a0"}),N(5,(o,l)=>n.add(K(.12,7,5),t%2?"#6f8f7a":"#5fa848",{p:[s+Math.cos(l)*.1,.2,r+Math.sin(l)*.1],r:[Math.sin(l)*.6,0,-Math.cos(l)*.6],s:[1,.25,1]}))}},{v:2,oval:[1.25,.85]});E("garden","melon","Ru\u1ED9ng d\u01B0a h\u1EA5u",1,(n,t)=>{Ya(n,2.1,1.3);let e=Ut(t+8);N(7,i=>{let s=(i%4-1.5)*.48,r=i<4?-.3:.3;n.add(K(.17),"#3f8a3a",{p:[s,.3,r],s:[1.25,.95,1]}),N(4,(a,o)=>n.add(Ht(.172,.014,4,18),"#a8d870",{p:[s,.3,r],r:[o/2,0,0],s:[1.25,1,1]})),N(3,()=>n.add(K(.12,6,4),"#5fa848",{p:[s+(e()-.5)*.5,.2,r+(e()-.5)*.35],s:[1,.25,.8]}))}),n.push([.85,.2,.38],[0,0,.3]),n.add(new Dt(.17,.17,.06,16,1,!1,0,Q),"#ff5a5f",{r:[ut,0,0]}),n.add(new Dt(.19,.19,.055,16,1,!1,0,Q),"#3f8a3a",{r:[ut,0,0],p:[0,0,-.004]}),n.pop()},{v:1,oval:[1.25,.85]});E("garden","wheat","Ru\u1ED9ng l\xFAa m\xEC",1.1,(n,t)=>{n.add(Jt(2.3,.7,1.5,.05),"#8a6238",{p:[0,-.25,0]});let e=Ut(t+4);for(let i=0;i<15;i++)for(let s=0;s<9;s++){let r=.5+e()*.12,a=(i-7)*.15,o=(s-4)*.16;n.cyl(.01,.014,r,"#d8b048",{p:[a,.1+r/2,o],seg:4,sway:.1}),n.add(It(.028,.1),"#f2d060",{p:[a,.1+r,o],sway0:.1})}},{v:1,oval:[1.35,.9]});E("garden","barrow","Xe c\xFAt k\xEDt",.5,(n,t)=>{n.add(new Dt(.42,.26,.3,4,1),Y(t,_n,ie,ve,"#e8963a"),{p:[0,.42,0],r:[0,Q/4,0],s:[1.2,1,.85]}),_i(n,.5,.16,0,.16,.08);for(let e of[-.2,.2])n.bar([.5,.18,e*.4],[-.75,.5,e],.025,ae),n.bar([-.25,.38,e],[-.32,0,e],.022,ae);N(9,(e,i)=>n.ball(.1,e%3?"#6b4731":"#7db548",{p:[Math.cos(i)*.2,.58,Math.sin(i)*.15],det:1}))});E("garden","gnome","Ch\xFA l\xF9n v\u01B0\u1EDDn",.25,(n,t)=>{n.add(It(.15,.14),Y(t,ve,ie,_n,"#8a63d2"),{p:[0,.22,0]}),n.ball(.12,"#f5cba7",{p:[0,.48,.02],det:2}),n.add(gt(.13,.26,12),"#ffffff",{p:[0,.36,.08],r:[Q,0,0]}),n.add(gt(.15,.42,14),Y(t,ie,_n,"#8a63d2","#ffb42e"),{p:[0,.74,0],r:[-.08,0,0]}),n.ball(.03,"#f0a888",{p:[0,.47,.14],det:1}),pe(n,0,.51,.125,.045,.014);for(let e of[-1,1])n.add(K(.07,8,5),Yn,{p:[e*.08,.03,.06],s:[1,.6,1.4]})});E("garden","birdhouse","Nh\xE0 chim",.25,(n,t)=>{n.cyl(.035,.045,1.5,mt,{p:[0,.6,0],seg:7}),D(n,.34,.36,.3,Y(t,"#fff0dc","#9fd0e8","#ffc4c9","#d5e6a8"),[0,1.45,0]);for(let e of[-1,1])D(n,.32,.04,.42,Y(t,ie,ve,"#d05a78",_n),[e*.11,1.71,0],{r:[0,0,-e*.7]});tn(n,.07,.02,"#3a2a20",[0,1.48,.15]),n.bar([0,1.36,.15],[0,1.36,.26],.014,mt)});E("garden","trellis","Gi\xE0n b\u1EA7u",.9,(n,t)=>{for(let i of[-.7,.7])for(let s of[-.4,.4])n.cyl(.04,.05,1.7,"#b99a5a",{p:[i,.6,s],seg:6});for(let i=0;i<6;i++)n.bar([i*.28-.7,1.42,-.5],[i*.28-.7,1.42,.5],.02,"#c9aa6a");let e=Ut(t);N(30,()=>n.add(K(.16,7,5),"#4f9a3a",{p:[(e()-.5)*1.6,1.48+e()*.06,(e()-.5)*1.05],s:[1,.3,1],top:"#9ccc54"})),N(6,i=>{let s=(i%3-1)*.45,r=i<3?-.22:.22,a=.24+e()*.14;n.add(It(.07,a),t%2?"#d8a03a":"#a8d878",{p:[s,1.3-a/2,r]})})},{v:2});E("garden","strawberry","Ch\u1EADu d\xE2u t\xE2y",.5,(n,t)=>{D(n,.95,.3,.42,ae,[0,.12,0]);let e=Ut(t+5);N(14,()=>n.add(K(.1,7,5),"#4f9a3a",{p:[(e()-.5)*.85,.32+e()*.06,(e()-.5)*.35],s:[1,.4,1],r:[e(),0,e()],top:"#8fcc55"})),N(11,()=>n.add(gt(.05,.1,8),"#e8303a",{p:[(e()-.5)*.85,.27+e()*.06,.2+e()*.06],r:[Q,0,0]})),N(4,()=>n.ball(.03,"#ffffff",{p:[(e()-.5)*.8,.42,(e()-.5)*.3],det:1}))},{v:1,line:1});var j0=(n,t,e,i,s,r,a={})=>{for(let o=0;o<4;o++){let l=o%2?e:t,c=o%2?t:e,h=o%2?Math.max(1,Math.round(r*e/t)):r;n.push([0,0,0],[0,o*ut,0]);for(let d=0;d<s;d++)for(let f=0;f<h;f++)n.box(a.w||.24,a.h||.3,.04,(f*7+d*3+o)%4?un:"#9fc9e0",{p:[(f+.5)/h*l*.88-l*.44,i+d*(a.s||.52),c/2+.01],glow:(f*7+d*3+o)%4?1.2:.2});n.pop()}},$r=(n,t,e,i,s,r=.1)=>{wn(n,t+.2,e+.2,"#9a94a0"),D(n,t,i,e,s,[0,r+i/2,0])};E("house","cottage","Nh\xE0 m\xE1i ng\xF3i",2,(n,t)=>od(n,{w:3.5,h:1.45,d:2.4,roof:yn[t],seed:t+1}),{oval:[2.15,1.6],light:[.1,1.6,2.4],smoke:[-1.05,3.95,-.34]});E("house","house","Nh\xE0 nh\u1ECF",1.2,(n,t)=>{n.push([0,0,0],[0,0,0],.72),od(n,{w:2.2,h:1.25,d:1.9,dorm:!1,roof:yn[t],seed:t+4}),n.pop()},{oval:[1.1,1],light:[0,1.1,1.5],smoke:[-.48,2.55,-.2]});E("house","tall","Nh\xE0 hai t\u1EA7ng",1.4,(n,t)=>{wn(n,2.1,1.9),D(n,1.9,1.3,1.7,["#f6e3c8","#f3d3cf","#d5e6ee","#e5ecd2"][t],[0,.75,0]),D(n,2.15,1.15,1.9,"#fff6ea",[0,1.95,0]);for(let i of[-1.02,-.35,.35,1.02])D(n,.1,1.15,.08,mt,[i,1.95,.95]);for(let i of[1.42,2.5])D(n,2.2,.1,.08,mt,[0,i,.96]);n.push([0,2.5,0]);let e=ei(n,2.15,1.9,.95,0,yn[t][0],.25);Ii(n,e,2.15,0,"#fff6ea"),n.pop(),vn(n,-.45,.15,.86,.46,.86),In(n,.4,.85,.87,.5,.46);for(let i of[-.68,0,.68])In(n,i,1.98,.97,.34,.5);for(let i of[-1,1])In(n,i*1.09,1.98,0,.4,.5,i*Q/2),In(n,i*.97,.85,0,.4,.46,i*Q/2);D(n,.3,.9,.3,"#b06a55",[.6,3.25,-.3]),D(n,.38,.1,.38,"#7d4a3e",[.6,3.7,-.3])},{light:[0,1.4,2],smoke:[.6,3.8,-.3]});E("house","cabin","Nh\xE0 g\u1ED7",1.35,(n,t)=>{wn(n,2.4,1.9);for(let i=0;i<7;i++){for(let s of[-.8,.8])n.add(It(.1,2.15),i%2?"#a06a3c":"#8f5c33",{p:[0,.26+i*.18,s],r:[0,0,Q/2]});for(let s of[-1,1])n.add(It(.1,1.75),i%2?"#8f5c33":"#a06a3c",{p:[s,.26+i*.18,0],r:[Q/2,0,0]})}D(n,1.9,1.2,1.5,"#7a4d2b",[0,.8,0]);let e=ei(n,2.2,1.8,.85,1.45,["#5f7a4a","#7a4a3a","#4f6a80","#8a6a3a"][t],.3);Ii(n,e,2,1.45,"#8f5c33"),vn(n,-.35,.16,.88,.46,.84,"#6b4226"),In(n,.5,.85,.91,.46,.42);for(let i of[-1,1])In(n,i*1.11,.85,0,.42,.42,i*Q/2);D(n,.36,1.5,.36,Za,[.75,1.9,-.4])},{oval:[1.35,1.1],light:[0,1.1,1.8],smoke:[.75,2.8,-.4]});E("house","viet","Nh\xE0 ng\xF3i ba gian",1.9,(n,t)=>{wn(n,3.6,2,"#b5a59a"),D(n,3.2,1.05,1.5,"#f3e2bd",[0,.66,-.1]);for(let i=0;i<5;i++)n.cyl(.07,.08,1.1,"#7a4a2a",{p:[i*.8-1.6,.7,.85],seg:10});for(let i of[-1.15,0,1.15])for(let s=0;s<4;s++)D(n,.19,.85,.07,s%2?"#8f5430":"#a3632f",[i+(s-1.5)*.2,.58,.67]);n.box(.3,.3,.06,un,{p:[-.57,.85,.66],glow:2.6}),n.box(.3,.3,.06,un,{p:[.57,.85,.66],glow:2.6}),n.push([0,2.05,0]);for(let i of[0,Q])n.push([0,0,0],[0,i,0]),n.push([0,0,0],[.6,0,0]),Y0(n,3.7,1.42,["#a8452f","#b9532f","#96392a","#c2633a"],t+3+i),n.pop(),n.pop();D(n,3.8,.13,.16,"#8a3526",[0,.06,0]);for(let i of[-1,1])n.add(Ht(.13,.045,6,10,3.6),"#8a3526",{p:[i*1.88,.15,0],r:[0,0,i>0?-.6:.6]});n.pop();let e=new ln;e.moveTo(-.95,0),e.lineTo(.95,0),e.lineTo(0,.72),Ii(n,new dn(e,{depth:3.2,bevelEnabled:!1}),3.2,1.18,"#ecd9b0"),N(3,i=>D(n,.9-i*.1,.12,.3,"#cbbcb0",[0,.06-i*.1,1.05+i*.24]))},{oval:[2,1.3],light:[0,1.1,1.8]});E("house","stilt","Nh\xE0 s\xE0n",1.4,(n,t)=>{for(let i of[-.95,0,.95])for(let s of[-.7,.7])n.cyl(.07,.08,2.2,mt,{p:[i,-.05,s],seg:8});D(n,2.5,.12,2,Ge,[0,1.02,.1]),D(n,1.9,.95,1.3,"#c99a5c",[0,1.55,-.1]),N(8,i=>n.box(.03,.95,.02,mt,{p:[i*.25-.87,1.55,.56]}));let e=ei(n,2.1,1.6,1,2,["#b8934a","#a88040","#c4a055","#9a7a3c"][t],.32);Ii(n,e,1.9,2,"#b88a4c"),vn(n,-.3,1.08,.56,.4,.74),In(n,.45,1.6,.57,.36,.36);for(let i of[-1.2,1.2])D(n,.05,.4,.05,mt,[i,1.25,1.05]);n.bar([-.7,1.42,1.05],[1.2,1.42,1.05],.025,ae),N(6,i=>D(n,.5,.06,.16,ae,[-.95,.95-i*.17,1.16+i*.14]))},{light:[0,1.8,1.7]});E("house","windmill","C\u1ED1i xay gi\xF3",1.4,(n,t)=>lm(n),{v:1,part:{f:cm,off:[0,4.2,1.36],tilt:-.08}});E("house","barn","Nh\xE0 kho",1.6,(n,t)=>{wn(n,2.5,2.1);let e=["#b83a2e","#3f6f9a","#4f7a4a","#8a5a34"][t];D(n,2.3,1.4,1.9,e,[0,.85,0]),N(12,s=>n.box(.025,1.4,.02,"#3a2424",{p:[s*.19-1.05,.85,.955]}));let i=ei(n,2.3,1.9,.95,1.5,"#5a5058",.2);Ii(n,i,2.3,1.5,e);for(let s of[-1,1])D(n,.55,1.1,.08,"#f6efe4",[s*.29,.7,.97]),D(n,.43,.98,.1,e,[s*.29,.7,.98]),n.bar([s*.5,.22,1.04],[s*.08,1.18,1.04],.03,"#f6efe4",{square:!0});In(n,0,1.75,.97,.34,.34)},{light:[0,1.4,2]});E("house","tent","L\u1EC1u tr\u1EA1i",.9,(n,t)=>{let e=[["#ee8a3c","#ffb05c"],["#3f8fc4","#7fc0e8"],["#4f9a5a","#8fcf7f"],["#c95a8a","#f0a0c0"]][t],i=new ln;i.moveTo(-.85,0),i.lineTo(.85,0),i.lineTo(0,1.2),n.add(new dn(i,{depth:1.7,bevelEnabled:!1}),e[0],{p:[0,-.02,-.85],top:e[1]});let s=new ln;s.moveTo(-.34,0),s.lineTo(.34,0),s.lineTo(0,.92),n.add(new dn(s,{depth:.03,bevelEnabled:!1}),"#ffd98a",{p:[0,0,.84],glow:1.6});for(let r of[-.9,.9])n.bar([0,1.28,r],[0,.9,r],.03,mt);for(let r of[-1,1])for(let a of[-1,1])n.bar([r*.45,.6,a*.85],[r*1.05,0,a*1.15],.01,"#efe6d4",{seg:4})},{light:[0,.8,1.5]});E("house","igloo","Nh\xE0 tuy\u1EBFt",1,(n,t)=>{n.add(new Ye(1,24,12,0,Q*2,0,Q/2),"#e4eefb",{p:[0,-.05,0],top:"#ffffff"});for(let e=1;e<4;e++)n.add(Ht(Math.cos(e*.38)*1.005,.012,4,36),"#b7cbe6",{p:[0,Math.sin(e*.38)-.05,0],r:[Q/2,0,0]});n.add(new Dt(.42,.42,.6,18,1,!1,0,Q),"#dbe8f8",{p:[0,0,1.1],r:[Q/2,Q/2,0],top:"#fff"}),n.add(new pi(.3,16,0,Q),"#ffcf7a",{p:[0,.02,1.42],glow:2})},{light:[0,.8,1.9]});E("house","castle","L\xE2u \u0111\xE0i nh\u1ECF",1.8,(n,t)=>{wn(n,2.6,2.2,"#8f868a"),D(n,2.2,1.5,1.8,"#c9c0bd",[0,.85,0]),((i,s,r,a,o)=>{let l=Math.round(a/.28);for(let c=0;c<l;c++)if(c%2===0)for(let h of[-1,1])D(n,a/l,.18,.12,"#d8d0cc",[i+(c+.5)*a/l-a/2,s,r+h*o/2])})(0,1.68,0,2.2,1.7);for(let i of[-1.15,1.15])for(let s of[-.95,.95])n.cyl(.38,.42,3.4,"#bdb3b0",{p:[i,.85,s],seg:18,top:"#d8d0cc"}),n.cyl(.46,.42,.16,"#d8d0cc",{p:[i,2.55,s],seg:18}),n.add(gt(.5,.95,18),yn[t][0],{p:[i,3.1,s],top:yn[t][1]}),n.bar([i,3.5,s],[i,3.95,s],.015,mt),n.box(.26,.16,.015,"#ffcf5c",{p:[i+.14,3.85,s]}),n.box(.1,.3,.05,un,{p:[i,1.9,s+Math.sign(s)*.39],glow:2.6});D(n,.8,1.1,.1,"#7a6f70",[0,.6,.92]),D(n,.62,.95,.14,"#6b4226",[0,.55,.93]);for(let i of[-.7,.7])n.box(.14,.4,.06,un,{p:[i,1.05,.91],glow:2.6})},{light:[0,1.4,2.2]});E("house","pagoda","Ch\xF9a th\xE1p",1.4,(n,t)=>{wn(n,2.3,2.3,"#a89c98");for(let e=0;e<3;e++){let i=1.5-e*.34,s=.15+e*1.02;D(n,i,.72,i,"#e6c48a",[0,s+.36,0]);for(let r of[-1,1])for(let a of[-1,1])n.cyl(.05,.05,.74,"#b0382c",{p:[r*i/2,s+.37,a*i/2],seg:8});for(let r=0;r<4;r++)n.push([0,0,0],[0,r*Q/2,0]),n.box(.26,.34,.05,un,{p:[0,s+.36,i/2+.01],glow:2.6}),n.pop();n.add(new Dt(i*.5,i*1.02,.3,4),["#a8382c","#3f7a5a","#4a5f8f","#8a4a2a"][t],{p:[0,s+.87,0],r:[0,Q/4,0],top:"#d8663f"});for(let r=0;r<4;r++){let a=r*Q/2+Q/4;n.ball(.06,"#ffcf5c",{p:[Math.cos(a)*i*1.02,s+.78,Math.sin(a)*i*1.02],det:1})}}n.cyl(.03,.06,.7,"#ffcf5c",{p:[0,3.45,0],seg:8}),n.ball(.09,"#ffcf5c",{p:[0,3.6,0],det:1})},{light:[0,1.2,1.9]});E("house","gazebo","Ch\xF2i ngh\u1EC9",1.1,(n,t)=>{ki(n,1.05,"#b9ada6"),N(6,(e,i)=>{if(n.cyl(.055,.06,1.35,"#f3ebdf",{p:[Math.cos(i)*.88,.8,Math.sin(i)*.88],seg:8}),e!==1){let s=(e+1)/6*Q*2,r=[Math.cos(i)*.88,0,Math.sin(i)*.88],a=[Math.cos(s)*.88,0,Math.sin(s)*.88];for(let o of[.35,.55])n.bar([r[0],o,r[2]],[a[0],o,a[2]],.03,"#f3ebdf")}}),n.add(gt(1.25,.75,6),yn[t][0],{p:[0,1.83,0],r:[0,Q/6,0],top:yn[t][1]}),n.ball(.09,"#ffcf5c",{p:[0,2.24,0],det:1}),n.box(.16,.2,.16,"#ffb743",{p:[0,1.32,0],glow:5})},{light:[0,1.4,.2]});E("house","treehouse","Nh\xE0 tr\xEAn c\xE2y",1.1,(n,t)=>{n.cyl(.24,.36,2,"#7a5434",{p:[0,.8,0],seg:12}),D(n,1.7,.1,1.5,Ge,[0,1.62,.1]),D(n,1.05,.85,.95,"#b98253",[0,2.08,0]),ei(n,1.15,1.05,.5,2.5,yn[t][0],.2),vn(n,-.2,1.68,.49,.32,.58),In(n,.3,2.12,.5,.24,.28);for(let[e,i,s,r]of[[-.75,2.75,-.35,.55],[.8,2.6,-.3,.5],[0,3.15,-.5,.6]])n.add(new Wn(1,2),"#4a8a34",{p:[e,i,s],s:[r,r*.8,r],top:"#a3c94c",sway0:.02});for(let e of[-.65,-.42])n.bar([e,1.62,.85],[e,-.05,1.15],.025,mt);N(8,e=>n.bar([-.65,1.45-e*.19,.88+e*.033],[-.42,1.45-e*.19,.88+e*.033],.02,ae))},{light:[0,2.1,1.3]});E("house","stall","Qu\u1EA7y h\xE0ng",.8,(n,t)=>{D(n,1.4,.6,.6,ae,[0,.28,0]),D(n,1.5,.07,.72,Ge,[0,.62,0]);for(let s of[-.7,.7])for(let r of[-.32,.32])n.cyl(.035,.035,1.6,mt,{p:[s,.75,r],seg:6});let e=["#e2463a","#3f8fc4","#4f9a5a","#e8963a"][t];N(8,s=>{n.box(.2,.04,.95,s%2?"#fff6ea":e,{p:[s*.2-.7,1.6,.05],r:[.25,0,0]}),n.add(new Dt(.1,.1,.04,10,1,!1,0,Q),s%2?"#fff6ea":e,{p:[s*.2-.7,1.48,.51],r:[Q/2,Q/2,0]})});let i=Ut(t);N(3,s=>{D(n,.38,.1,.4,"#8a5a34",[s*.45-.45,.7,0]),N(8,()=>n.ball(.06,["#e23b30","#ff9a1f","#8cc04a"][s],{p:[s*.45-.45+(i()-.5)*.28,.78,(i()-.5)*.28],det:1}))})});E("house","tower","Th\xE1p \u0111\u1ED3ng h\u1ED3",.9,(n,t)=>{wn(n,1.35,1.35),D(n,1.1,3.1,1.1,"#d8b08a",[0,1.6,0],{top:"#ecc9a4"});for(let e of[.35,2,3.1])D(n,1.22,.12,1.22,"#f6efe4",[0,e,0]);for(let e=0;e<4;e++)n.push([0,2.55,0],[0,e*Q/2,0]),n.add(new Dt(.38,.38,.06,24),"#fffaf0",{p:[0,0,.56],r:[Q/2,0,0],glow:1.1}),n.add(Ht(.38,.035,6,26),"#8a5a34",{p:[0,0,.59]}),n.box(.03,.26,.02,"#2a2f45",{p:[0,.1,.61]}),n.box(.2,.03,.02,"#2a2f45",{p:[.08,0,.61]}),n.pop();n.add(gt(.95,1.1,4),yn[t][0],{p:[0,3.7,0],r:[0,Q/4,0],top:yn[t][1]}),n.ball(.08,"#ffcf5c",{p:[0,4.3,0],det:1}),vn(n,0,.1,.56,.42,.8)},{light:[0,1.4,1.5]});E("house","tubehouse","Nh\xE0 \u1ED1ng ph\u1ED1",1,(n,t)=>{$r(n,1.15,1.8,3.2,Y(t,"#f5d98a","#a8d5c8","#f0b8a0","#c8d0ee")),D(n,.9,.72,.06,"#6b7a8a",[0,.5,.92]),N(5,e=>n.box(.86,.02,.02,"#94a4b4",{p:[0,.24+e*.13,.96]})),Ka(n,1.15,.98,.9,Y(t,ie,ve,_n,"#e8963a"),6);for(let e of[1.7,2.6])In(n,-.22,e,.91,.28,.5),In(n,.25,e,.91,.28,.5),D(n,1.1,.06,.32,je,[0,e-.42,1.02]),N(7,i=>n.cyl(.012,.012,.24,Qt,{p:[i*.17-.51,e-.28,1.15],seg:4})),n.box(1.06,.02,.02,Qt,{p:[0,e-.16,1.15]});D(n,1.25,.1,1.9,je,[0,3.32,0]),D(n,.6,.5,.6,"#e8e0d4",[0,3.6,-.45]),n.cyl(.2,.2,.4,"#c8d2de",{p:[.3,3.62,.2],r:[0,0,ut],seg:14})},{light:[0,1,1.6]});E("house","shop","Ti\u1EC7m t\u1EA1p h\xF3a",1.2,(n,t)=>{$r(n,2,1.5,1.35,Y(t,je,"#ffe2b8","#e2eef5","#f5dfe4"));for(let i of[-.55,.55])n.box(.7,.7,.05,un,{p:[i,.62,.76],glow:1.8});vn(n,0,.12,.76,.36,.82,mt),Ka(n,2.1,1.22,.74,Y(t,ie,_n,ve,"#d05a98"),10),D(n,1.5,.38,.12,Y(t,"#b8321f","#2f7a4a","#2f6fa0","#a8407a"),[0,1.66,.7]),N(5,i=>n.box(.16,.16,.03,"#fff3c8",{p:[i*.26-.52,1.66,.77],glow:2})),D(n,2.1,.08,1.6,"#c9beb8",[0,1.5,0]);let e=Ut(t);N(10,i=>n.ball(.06,Bn[i%5],{p:[(i%5-2)*.1-.6,.24+e()*.04,.98+(i>4?.1:0)],det:1})),D(n,.6,.16,.3,ae,[-.6,.12,1.02])},{light:[0,.9,1.5]});E("house","cafe","Qu\xE1n c\xE0 ph\xEA",1.3,(n,t)=>{$r(n,1.9,1.5,1.4,Y(t,"#6b4a3a","#3f5a4a","#8a5a6a","#4a5a7a")),n.box(1,.72,.05,un,{p:[.3,.72,.76],glow:2}),vn(n,-.55,.12,.76,.4,.86,je),Ka(n,1.9,1.28,.74,Y(t,"#c98a4a","#e8c06a","#ff9fb8","#9fd0e8"),9),D(n,2.05,.1,1.65,"#e8dccb",[0,1.55,0]),n.push([.45,1.95,.3]),n.cyl(.24,.17,.4,"#ffffff",{p:[0,0,0],seg:18}),n.cyl(.2,.2,.02,"#5b3a24",{p:[0,.2,0],seg:18}),n.add(Ht(.12,.035,6,14),"#ffffff",{p:[.27,0,0]}),n.pop();for(let e of[.1,.75])n.cyl(.2,.2,.03,Ge,{p:[e,.42,1.25],seg:14}),n.cyl(.025,.025,.45,Qt,{p:[e,.2,1.25],seg:6}),n.cyl(.04,.035,.07,"#ffffff",{p:[e,.47,1.25],seg:8})},{light:[.2,.9,1.4],smoke:[.45,2.25,.3]});E("house","school","Tr\u01B0\u1EDDng h\u1ECDc",2,(n,t)=>{$r(n,3.6,1.5,1.7,Y(t,"#f5d078","#f2e0c0","#e8b8a0","#c5dce8"));for(let e of[-1.45,-1,-.55,.55,1,1.45])for(let i of[.55,1.35])In(n,e,i,.76,.26,.38);D(n,.9,2.3,.4,je,[0,1.25,.68]),vn(n,0,.12,.89,.5,.8,"#8a3526"),tn(n,.22,.04,"#fffdf5",[0,1.95,.89],{glow:1}),n.box(.02,.15,.02,"#2a2f45",{p:[0,2.01,.92]}),n.box(.11,.02,.02,"#2a2f45",{p:[.04,1.95,.92]}),n.add(new Dt(.35,.7,.35,4),yn[t][0],{p:[0,2.55,.68],r:[0,Q/4,0],s:[1,1,.7]}),D(n,3.75,.12,1.65,yn[t][1],[0,1.86,0]),n.cyl(.02,.025,1.1,Xr,{p:[0,3.1,.68],seg:6}),n.box(.36,.24,.02,"#e2382c",{p:[.19,3.5,.68]}),n.add(ws(.075,.03,5,.01),"#ffde4a",{p:[.19,3.5,.69]})},{oval:[2,.95],light:[0,1,1.8]});E("house","clinic","Tr\u1EA1m y t\u1EBF",1.4,(n,t)=>{$r(n,2.3,1.5,1.5,"#f6fafc"),D(n,2.4,.1,1.6,"#7fc4d8",[0,1.64,0]);for(let e of[-.8,.8])for(let i of[.55,1.2])In(n,e,i,.76,.34,.3);n.box(.7,.85,.05,is,{p:[0,.55,.76],glow:1}),D(n,1,.08,.5,"#7fc4d8",[0,1.06,.95]),D(n,.56,.56,.1,"#ffffff",[0,1.98,.55]),n.box(.4,.13,.03,"#e2382c",{p:[0,1.98,.62],glow:1.5}),n.box(.13,.4,.03,"#e2382c",{p:[0,1.98,.62],glow:1.5})},{v:1,light:[0,.9,1.4]});E("house","church","Nh\xE0 th\u1EDD",1.5,(n,t)=>{wn(n,1.9,2.6);let e=Y(t,"#fbf4ea","#e8c8a0","#d8d5dc","#f5dfe0");D(n,1.6,1.5,2.2,e,[0,.85,-.1]),n.push([0,0,-.1],[0,ut,0]);let i=ei(n,2.2,1.6,.95,1.6,yn[t][0],.14);Ii(n,i,2.2,1.6,e),n.pop(),D(n,.8,3,.7,e,[0,1.6,1]),n.add(gt(.62,1.35,4),yn[t][0],{p:[0,3.75,1],r:[0,Q/4,0],top:yn[t][1]}),n.box(.05,.42,.05,ne,{p:[0,4.6,1]}),n.box(.24,.05,.05,ne,{p:[0,4.66,1]}),vn(n,0,.12,1.36,.44,.8),tn(n,.2,.04,"#ff9fc0",[0,1.75,1.36],{glow:2}),tn(n,.1,.05,"#8fd0ff",[0,1.75,1.36],{glow:2}),n.box(.34,.5,.05,"#4a3a34",{p:[0,2.6,1.34]}),n.ball(.12,ne,{p:[0,2.55,1.36],det:2});for(let s of[-1,1])for(let r of[-.85,-.3,.25])n.box(.04,.6,.24,Y(Math.round(r*9+9),"#8fd0ff","#ffc86a","#ff9fc0"),{p:[s*.81,.95,r],glow:2})},{oval:[1.45,1.1],light:[0,1.1,2.1]});E("house","onepillar","Ch\xF9a M\u1ED9t C\u1ED9t",1.1,(n,t)=>{n.cyl(.24,.28,1.5,"#b0a59c",{p:[0,.5,0],seg:14});for(let e of[0,1,2,3])n.push([0,0,0],[0,e*ut+Q/4,0]),n.bar([.2,.7,0],[.85,1.25,0],.05,mt),n.pop();D(n,1.5,.1,1.5,ae,[0,1.3,0]),D(n,.95,.7,.95,"#a8432c",[0,1.7,0]);for(let e of[-.6,.6])for(let i of[-.6,.6])n.cyl(.04,.04,.75,"#7a2f1f",{p:[e,1.7,i],seg:7});for(let e=0;e<4;e++)n.push([0,0,0],[0,e*ut,0]),n.box(.3,.4,.04,un,{p:[0,1.7,.48],glow:2.4}),n.bar([-.68,1.52,.68],[.68,1.52,.68],.022,mt),n.pop();n.add(new Dt(.2,1.3,.62,4),"#8a3a26",{p:[0,2.35,0],r:[0,Q/4,0],top:"#c2633a"});for(let e=0;e<4;e++){let i=e*ut+Q/4;n.add(gt(.07,.3,6),"#c2633a",{p:[Math.cos(i)*1.3,2.13,Math.sin(i)*1.3],r:[0,-i,-.9]})}D(n,.5,.1,.1,ne,[0,2.7,0]),N(7,e=>D(n,.5,.07,.2,"#c3b8b4",[0,1.18-e*.19,.92+e*.19]))},{v:1,water:!0,light:[0,1.5,1.2]});E("house","rong","Nh\xE0 r\xF4ng",1.5,(n,t)=>{for(let i of[-.85,0,.85])for(let s of[-.5,.5])n.cyl(.07,.08,1.6,mt,{p:[i,.2,s],seg:8});D(n,2.3,.1,1.5,Ge,[0,.95,.05]),D(n,1.8,.6,1.05,"#b98a52",[0,1.3,-.05]),vn(n,0,1,.48,.36,.5);let e=De([[-1.15,0],[1.15,0],[.95,2.5],[-.95,2.5]],.06);for(let i of[-1,1])n.add(e,Y(t,"#b8934a","#a07a3a"),{p:[0,1.5,i*.85-.03],r:[-i*.32,0,0],top:"#dcc07a"});for(let i of[-1,1])n.add(De([[-.8,0],[.8,0],[0,2.35]],.05),"#a8803f",{p:[i*.98-.025,1.5,0],r:[0,ut,0]});N(9,i=>n.add(gt(.05,.22,4),"#e2563f",{p:[i*.24-.96,3.98,0]})),N(6,i=>D(n,.5,.06,.15,ae,[0,.85-i*.16,.9+i*.13]))},{v:2,light:[0,1.2,1.3]});E("house","hut","L\u1EC1u tranh",.9,(n,t)=>{wn(n,1.4,1.3,"#a08a6a"),D(n,1.2,.8,1.1,Y(t,"#d8b478","#c9a068"),[0,.5,0]),N(7,e=>n.box(.02,.8,.02,"#8a6238",{p:[e*.18-.54,.5,.56]})),n.add(gt(1.15,1.05,16),"#b08a40",{p:[0,1.38,0],top:"#e8cc80",var:.05}),n.add(gt(1.22,.4,16),"#a07a34",{p:[0,1.02,0],top:"#d0ac5a"}),vn(n,0,.1,.56,.36,.66)},{v:2,light:[0,.8,1.2]});E("house","villa","Bi\u1EC7t th\u1EF1 hi\u1EC7n \u0111\u1EA1i",1.8,(n,t)=>{wn(n,3.1,2.1,"#b8b4b8"),D(n,2,1.1,1.7,"#f4f1ec",[-.45,.65,0]),D(n,2.3,1,1.4,Y(t,"#8a5a3c","#4a5a6a","#c9beb0","#6a7a5a"),[.3,1.75,-.1]),n.box(1.3,.85,.05,un,{p:[-.45,.62,.86],glow:1.8}),n.box(1.5,.62,.05,un,{p:[.4,1.78,.61],glow:1.8});for(let e of[-.05,.85])n.box(.03,.64,.07,"#f4f1ec",{p:[e,1.78,.62]});D(n,2.5,.1,1.65,"#f4f1ec",[.3,2.3,-.05]);for(let e of[-.5,.5])n.cyl(.04,.04,1.2,"#f4f1ec",{p:[1.3,.65,e],seg:8});D(n,1,.5,.2,"#6fae3c",[1,.3,.85],{q:.1}),N(3,e=>n.box(.6,.02,.3,"#2f4a7a",{p:[e*.65-.35,2.4,-.1],r:[-.25,0,0]}))},{oval:[1.7,1.1],light:[0,1,1.7]});E("house","flats","Chung c\u01B0",1.4,(n,t)=>{$r(n,2,1.6,4.4,Y(t,"#f0c8a0","#b8d5e0","#f2e4c8","#d0c8e0")),j0(n,2,1.6,.95,7,4);for(let e=0;e<7;e++)D(n,2.06,.04,1.66,"#ffffff",[0,.68+e*.52,0]);D(n,2.15,.12,1.75,je,[0,4.54,0]),n.box(.6,.5,.06,is,{p:[0,.38,.81],glow:1.5}),D(n,.9,.07,.4,Y(t,ie,ve,_n,"#8a63d2"),[0,.68,.95]),n.cyl(.24,.24,.5,"#c8d2de",{p:[-.5,4.85,-.2],seg:14}),n.cyl(.015,.015,.8,Qt,{p:[.6,5,.1],seg:5})});E("house","sky","T\xF2a nh\xE0 cao t\u1EA7ng",1.3,(n,t)=>{let e=Y(t,"#5f8fb8","#4a5f8a","#7a8a9a","#5aa098");wn(n,2,2,"#9a94a0"),D(n,1.8,1.2,1.8,e,[0,.7,0]),D(n,1.45,3.4,1.45,e,[0,3,0],{top:"#cfe6f2"}),D(n,1,1.1,1,e,[0,5.2,0],{top:"#e8f6ff"}),j0(n,1.8,1.8,.5,2,5,{w:.22,h:.3}),j0(n,1.45,1.45,1.7,7,4,{w:.24,h:.32,s:.44}),j0(n,1,1,5,2,3,{w:.2,h:.3,s:.44}),n.cyl(.02,.05,1.1,"#d5dce8",{p:[0,6.3,0],seg:6}),n.ball(.06,"#ff5a4d",{p:[0,6.88,0],det:1,glow:6})});E("house","factory","Nh\xE0 x\u01B0\u1EDFng",1.7,(n,t)=>{$r(n,2.6,1.7,1.3,Y(t,"#b87a5a","#8a96a4","#c9b088")),N(3,e=>n.add(De([[-.43,0],[.43,0],[-.43,.5]],1.7),"#7a6f78",{p:[e*.86-.86,1.4,-.85]})),N(4,e=>In(n,e*.6-.9,.8,.86,.36,.36)),n.box(.6,.6,.06,"#6b7a8a",{p:[.9,.4,.87]});for(let[e,i]of[[-1,2.6],[-.6,2.2]])n.cyl(.13,.17,i,"#c9b8b0",{p:[e,i/2+.3,-.6],seg:12}),n.cyl(.14,.14,.14,ie,{p:[e,i+.1,-.6],seg:12})},{v:3,oval:[1.5,1],light:[0,1,1.6],smoke:[-1,3,-.6]});E("house","silo","Th\xE1p ch\u1EE9a th\xF3c",.7,(n,t)=>{ki(n,.62),n.cyl(.55,.55,2.3,Y(t,"#c8ced8","#b8402f"),{p:[0,1.2,0],seg:22,top:"#eef2f6"}),N(5,e=>n.add(Ht(.555,.02,5,26),"#8a94a4",{p:[0,.4+e*.45,0],r:[ut,0,0]})),n.add(Mi(.57),Y(t,"#8a94a4","#f4f1ec"),{p:[0,2.34,0],s:[1,.8,1]}),N(9,e=>n.bar([-.1,.25+e*.24,.58],[.1,.25+e*.24,.58],.014,Qt))},{v:2});E("house","watertower","Th\xE1p n\u01B0\u1EDBc",.8,(n,t)=>{N(4,(e,i)=>n.bar([Math.cos(i+.785)*.62,-.1,Math.sin(i+.785)*.62],[Math.cos(i+.785)*.42,2.1,Math.sin(i+.785)*.42],.05,mt));for(let e of[.7,1.4])N(4,(i,s)=>{let r=.6-e*.09,a=s+.785,o=a+ut;n.bar([Math.cos(a)*r,e,Math.sin(a)*r],[Math.cos(o)*r,e,Math.sin(o)*r],.025,ae)});n.cyl(.62,.62,.08,mt,{p:[0,2.12,0],seg:20}),n.cyl(.55,.55,.95,Y(t,"#b98253","#8fb8cc"),{p:[0,2.62,0],seg:20});for(let e of[2.35,2.85])n.add(Ht(.56,.02,5,26),Qt,{p:[0,e,0],r:[ut,0,0]});n.add(gt(.68,.5,20),Y(t,"#7d4a3e",ve),{p:[0,3.34,0]})},{v:2});E("house","observatory","\u0110\xE0i thi\xEAn v\u0103n",1.1,(n,t)=>{ki(n,1.05),n.cyl(.95,1,1.1,"#f4f1ec",{p:[0,.65,0],seg:28}),n.add(Mi(.98,28,14),Y(t,"#5f7fa8","#8a9aa8"),{p:[0,1.2,0],top:"#d5e2ee"}),n.push([0,1.2,0],[-.75,.3,0]),n.box(.34,.1,.95,"#1d2740",{p:[0,.72,.3],r:[.35,0,0]}),n.pop(),n.push([.22,1.85,.62],[.85,.3,0]),n.add(new Dt(.13,.16,.8,16),"#ffffff",{}),n.add(new Dt(.15,.15,.08,16),ne,{p:[0,.4,0]}),n.pop(),vn(n,0,.12,.96,.4,.72,"#4a6a8a")},{v:2,light:[0,1,1.5]});E("house","watch","Ch\xF2i canh",.8,(n,t)=>{for(let e of[-.45,.45])for(let i of[-.45,.45])n.bar([e*1.25,-.1,i*1.25],[e,2,i],.055,mt);for(let e of[-1,1])n.bar([-.52,.4,e*.52],[.48,1.6,e*.47],.03,ae),n.bar([e*.52,.4,-.52],[e*.47,1.6,.48],.03,ae);D(n,1.25,.1,1.25,Ge,[0,2.03,0]);for(let e=0;e<4;e++)n.push([0,0,0],[0,e*ut,0]),D(n,1.2,.36,.06,ae,[0,2.26,.58]),n.pop();for(let e of[-.55,.55])for(let i of[-.55,.55])D(n,.07,1,.07,mt,[e,2.55,i]);n.add(gt(1.05,.6,4),Y(t,"#b8934a",yn[0][0],yn[1][0]),{p:[0,3.33,0],r:[0,Q/4,0]}),N(9,e=>n.bar([-.16,.1+e*.21,.72-e*.012],[.16,.1+e*.21,.72-e*.012],.02,Ge))},{v:3});E("house","minilight","H\u1EA3i \u0111\u0103ng nh\u1ECF",.7,(n,t)=>{let e=Y(t,"#d8382f",ve,"#2f8a6a","#e8963a");ki(n,.6,"#a59a9c"),N(4,i=>n.cyl(.44-i*.05,.49-i*.05,.58,i%2?"#fbf6ef":e,{p:[0,.44+i*.58,0],seg:22})),n.cyl(.46,.4,.08,Qt,{p:[0,2.52,0],seg:22}),n.cyl(.19,.19,.36,"#ffd27a",{p:[0,2.75,0],seg:14,glow:6}),N(6,(i,s)=>n.cyl(.018,.018,.36,Qt,{p:[Math.cos(s)*.24,2.75,Math.sin(s)*.24],seg:5})),n.add(Mi(.32),e,{p:[0,2.93,0]}),n.ball(.05,ne,{p:[0,3.28,0],det:1}),vn(n,0,.12,.47,.28,.5)},{water:!0,light:[0,2.75,.4]});E("house","doghouse","Chu\u1ED3ng ch\xF3",.45,(n,t)=>{D(n,.7,.5,.75,Y(t,"#d8a45c","#e8e0d4","#8fb8cc","#c98a7a"),[0,.26,0]),n.push([0,0,0],[0,ut,0]);let e=ei(n,.75,.7,.35,.5,yn[t][0],.1);Ii(n,e,.75,.5,Y(t,"#d8a45c","#e8e0d4","#8fb8cc","#c98a7a")),n.pop(),n.box(.3,.3,.02,"#2a1f1a",{p:[0,.2,.38]}),tn(n,.15,.02,"#2a1f1a",[0,.35,.38]),n.cyl(.12,.1,.08,ie,{p:[.5,.04,.45],seg:12})});E("house","coop","Chu\u1ED3ng g\xE0",.8,(n,t)=>{for(let i of[-.55,.55])for(let s of[-.35,.35])D(n,.07,.6,.07,mt,[i,.15,s]);D(n,1.25,.62,.85,Y(t,"#c9683c","#8fae5a"),[0,.72,0]);let e=ei(n,1.25,.85,.42,1.03,"#6a5a50",.14);Ii(n,e,1.25,1.03,Y(t,"#c9683c","#8fae5a")),n.box(.26,.34,.03,"#2a1f1a",{p:[-.3,.66,.43]}),In(n,.3,.76,.43,.28,.24),n.box(.26,.03,.75,Ge,{p:[-.3,.26,.74],r:[.72,0,0]}),N(5,i=>n.box(.26,.03,.03,mt,{p:[-.3,.42-i*.1,.6+i*.1]}))},{v:2});E("house","stable","Chu\u1ED3ng ng\u1EF1a",1.5,(n,t)=>{wn(n,2.6,1.5),D(n,2.5,1.2,.1,ae,[0,.7,-.6]);for(let e of[-1.2,0,1.2])D(n,.1,1.2,1.25,ae,[e,.7,0]);for(let e of[-.6,.6])D(n,1.1,.55,.07,mt,[e,.4,.58]),n.bar([e-.5,.2,.63],[e+.5,.62,.63],.03,je,{square:!0});n.add(Jt(2.9,.1,1.9,.03),yn[t][0],{p:[0,1.5,.05],r:[.22,0,0]}),n.add(new Dt(.25,.25,.5,14),"#e0b54c",{p:[.6,.3,-.2],r:[0,0,ut]})},{oval:[1.5,.9]});E("house","yurt","L\u1EC1u M\xF4ng C\u1ED5",1.1,(n,t)=>{let e=Y(t,ie,ve,_n,"#e8963a");ki(n,1.02,"#b8a888"),n.cyl(.98,.98,.95,"#fbf4e4",{p:[0,.58,0],seg:26});for(let i of[.3,.92])n.add(Ht(.985,.03,5,32),e,{p:[0,i,0],r:[ut,0,0]});n.add(new Dt(.2,1.1,.6,26),"#f0e4cc",{p:[0,1.34,0],top:"#fffaf0"}),n.cyl(.2,.22,.12,e,{p:[0,1.68,0],seg:16}),vn(n,0,.12,.96,.42,.7,e)},{light:[0,.9,1.5],smoke:[0,1.9,0]});E("house","wizard","Th\xE1p ph\xF9 th\u1EE7y",1,(n,t)=>{ki(n,.85,"#7a7488"),n.cyl(.6,.75,2.6,"#9a92a8",{p:[0,1.35,0],seg:18,var:.05}),n.cyl(.85,.6,.35,"#8a7f98",{p:[0,2.8,0],seg:18}),n.cyl(.85,.85,.7,"#b0a8bc",{p:[0,3.3,0],seg:18});let e=Y(t,"#5a3fa0","#2f5f9a","#8a2f5a","#2f7a6a");n.push([0,3.6,0],[0,0,.06]),n.add(gt(1.1,1.7,18),e,{p:[0,.85,0],top:"#c0a8f0"}),n.ball(.1,ne,{p:[0,1.75,0],det:2,glow:4}),n.pop(),N(5,(i,s)=>n.box(.2,.34,.05,"#c9a0ff",{p:[Math.sin(s)*.85,3.3,Math.cos(s)*.85],r:[0,s,0],glow:3})),In(n,.3,1.7,.62,.2,.34,.4),vn(n,0,.12,.72,.4,.76,e)},{light:[0,3.3,1.2]});E("house","temple","\u0110\u1EC1n th\u1EDD c\u1ED5",1.6,(n,t)=>{N(3,i=>D(n,2.8-i*.2,.16,2-i*.2,"#ddd2c4",[0,.02+i*.14,0])),n.add(Jt(2.6,.8,1.8,.03),"#c9bdae",{p:[0,-.3,0]});for(let i of[-1,-.5,0,.5,1])for(let s of[-.6,.6])n.cyl(.1,.12,1.4,"#f4ece0",{p:[i,1.08,s],seg:12}),D(n,.28,.08,.28,"#e8dccb",[i,1.8,s]);D(n,2.5,.18,1.65,"#ece0d0",[0,1.92,0]),n.push([0,0,0],[0,ut,0]);let e=De([[-1.28,0],[1.28,0],[0,.62]],1.65);n.pop(),n.add(e,"#ddd0be",{p:[0,2,-.825],top:"#f8f0e4"}),D(n,1.6,1.2,.8,"#d5c8b8",[0,1,0])},{v:1,oval:[1.6,1.1],light:[0,1,1.4]});E("house","container","Nh\xE0 container",1.2,(n,t)=>{let e=Y(t,"#e8963a",ve,_n,"#c94b5a"),i=Y(t,"#4a8ab0","#e8b03a","#e0e0e0","#5a6a8a");wn(n,2.2,1.1),D(n,2.1,.85,.95,e,[0,.58,0]),n.push([.25,1.46,0],[0,.35,0]),D(n,2.1,.85,.95,i,[0,0,0]),N(9,s=>n.box(.04,.75,.02,i,{p:[s*.22-.9,0,.485]})),n.box(.8,.5,.04,un,{p:[-.2,0,.49],glow:2}),n.pop(),n.box(.9,.5,.04,un,{p:[.4,.6,.49],glow:2}),vn(n,-.6,.18,.48,.36,.68,je)},{light:[0,.9,1.3]});E("house","bungalow","Bungalow tr\xEAn n\u01B0\u1EDBc",1.3,(n,t)=>{for(let e of[-.85,.85])for(let i of[-.8,.8])n.cyl(.07,.08,2.6,mt,{p:[e,-.7,i],seg:8});D(n,2.1,.1,2,Ge,[0,.55,0]),D(n,1.5,.85,1.2,"#e8cfa0",[0,1.02,-.25]),n.add(gt(1.35,.95,4),"#b08a40",{p:[0,1.9,-.25],r:[0,Q/4,0],top:"#e8cc80"}),vn(n,-.3,.6,.36,.4,.7),In(n,.35,1.05,.36,.4,.4);for(let e of[-1,1])n.bar([e,.85,.95],[e,.85,-.95],.025,ae);n.bar([-1,.85,.95],[.3,.85,.95],.025,ae);for(let e of[-1,-.35,.3])D(n,.06,.35,.06,mt,[e,.72,.95]);N(4,e=>D(n,.5,.05,.14,ae,[.65,.42-e*.18,1.08+e*.12]))},{water:!0,v:1,light:[0,1,1.2]});var yl=(n,t,e,i)=>{for(let s of[-1,1])n.ball(.055,"#fff0b8",{p:[t,e,s*i],det:1,glow:5}),n.ball(.05,"#ff4a3a",{p:[-t,e,s*i],det:1,glow:3})};function fd(n,t,e={}){let{l:i=1.5,w:s=.74,cab:r=.82,cx:a=-.08,ch:o=.3}=e;D(n,i,.28,s,t,[0,.34,0],{q:.11}),D(n,r,o,s*.86,is,[a,.34+.14+o/2,0],{q:.1}),D(n,r*.82,.07,s*.8,t,[a,.5+o,0],{q:.03});for(let l of[-i*.31,i*.31])for(let c of[-1,1])_i(n,l,.18,c*s*.48);yl(n,i/2-.01,.36,s*.32)}var dm=(n,t=1)=>{n.add(new gn(1.02,.5,t*1.7),"#565b6a",{p:[0,-.17,0],top:"#656b7b"})};E("city","car","\xD4 t\xF4",.7,(n,t)=>fd(n,Y(t,"#e2463a","#3f8fc4","#ffd23f","#f4f1ec")),{oval:[.8,.4]});E("city","taxi","Taxi",.7,(n,t)=>{fd(n,Y(t,"#ffce2e","#2fa86a")),D(n,.26,.1,.16,"#fff6c8",[-.08,.92,0],{glow:4}),N(8,e=>n.box(.08,.06,.76,e%2?"#22242e":"#ffffff",{p:[e*.08-.28,.36,0]}))},{v:2,oval:[.8,.4]});E("city","police","Xe c\u1EA3nh s\xE1t",.7,(n,t)=>{fd(n,"#f4f6fa"),n.box(.7,.16,.76,"#2f5fb0",{p:[0,.34,0]}),n.box(.12,.09,.22,"#ff3a3a",{p:[-.08,.92,.13],glow:6}),n.box(.12,.09,.22,"#3a7aff",{p:[-.08,.92,-.13],glow:6})},{v:1,oval:[.8,.4]});E("city","truck","Xe t\u1EA3i",.9,(n,t)=>{D(n,2.1,.16,.72,Qt,[0,.28,0]),D(n,1.35,.85,.82,Y(t,je,"#8fc0d8","#e8b87a","#a8cc8a"),[-.35,.78,0]),D(n,.55,.66,.78,Y(t,ve,ie,_n,"#e8963a"),[.72,.64,0],{q:.1}),n.box(.05,.28,.62,is,{p:[.99,.78,0]});for(let e of[-.75,-.4,.7])for(let i of[-1,1])_i(n,e,.19,i*.36,.18);yl(n,1,.42,.28)},{oval:[1.1,.45]});E("city","bus","Xe bu\xFDt",1,(n,t)=>{let e=Y(t,"#ffb42e",ie,ve,_n);D(n,2.5,.95,.82,e,[0,.72,0],{q:.1});for(let i of[-1,1])N(5,s=>n.box(.36,.34,.03,"#ffe2a0",{p:[s*.44-.88,.88,i*.41],glow:1.8}));n.box(.03,.42,.66,is,{p:[1.25,.85,0]}),n.box(2.42,.06,.84,je,{p:[0,.56,0]});for(let i of[-.8,.8])for(let s of[-1,1])_i(n,i,.2,s*.38,.2);yl(n,1.24,.42,.3)},{oval:[1.3,.5]});E("city","firetruck","Xe c\u1EE9u h\u1ECFa",1,(n,t)=>{D(n,2.3,.6,.8,"#d8322c",[0,.58,0],{q:.07}),D(n,.6,.45,.78,"#d8322c",[.8,.98,0],{q:.08}),n.box(.05,.26,.62,is,{p:[1.1,1,0]}),n.box(2.32,.08,.82,"#ffffff",{p:[0,.5,0]}),n.push([-.3,1.05,0],[0,0,.1]);for(let e of[-.13,.13])n.bar([-.95,0,e],[.95,0,e],.025,"#e8ecf2");N(9,e=>n.bar([e*.21-.84,0,-.13],[e*.21-.84,0,.13],.016,"#e8ecf2")),n.pop(),n.box(.12,.1,.5,"#3a7aff",{p:[.75,1.25,0],glow:6});for(let e of[-.7,-.3,.75])for(let i of[-1,1])_i(n,e,.2,i*.37,.2);yl(n,1.13,.44,.3)},{v:1,oval:[1.2,.5]});E("city","moto","Xe m\xE1y",.45,(n,t)=>{let e=Y(t,ie,ve,"#ffb42e","#2f3a4a");for(let i of[-.36,.36])_i(n,i,.17,0,.17,.08);D(n,.5,.16,.18,e,[-.12,.36,0],{q:.07}),D(n,.46,.07,.18,"#2a2f3d",[-.18,.48,0],{q:.03}),n.bar([.36,.2,0],[.24,.68,0],.03,e),n.bar([.24,.68,-.17],[.24,.68,.17],.02,"#2a2f3d"),D(n,.1,.3,.22,e,[.24,.42,0],{q:.04}),n.ball(.06,"#fff0b8",{p:[.31,.6,0],det:1,glow:5}),n.box(.2,.04,.18,"#2a2f3d",{p:[.08,.22,0]})},{oval:[.55,.2]});E("city","bike","Xe \u0111\u1EA1p",.45,(n,t)=>{let e=Y(t,"#2f8a6a",ie,ve,"#d05a98");for(let i of[-.34,.34])n.add(Ht(.2,.022,6,22),hd,{p:[i,.22,0]}),N(6,(s,r)=>n.bar([i,.22,0],[i+Math.cos(r)*.19,.22+Math.sin(r)*.19,0],.005,"#c8ced8",{seg:4}));for(let[i,s]of[[[-.34,.22,0],[-.12,.5,0]],[[-.12,.5,0],[.2,.48,0]],[[.2,.48,0],[0,.2,0]],[[0,.2,0],[-.12,.5,0]],[[0,.2,0],[-.34,.22,0]],[[.34,.22,0],[.18,.62,0]]])n.bar(i,s,.018,e);n.bar([.18,.62,-.13],[.18,.62,.13],.014,Qt),D(n,.18,.05,.1,"#3a2a20",[-.13,.55,0]),D(n,.18,.13,.2,"#c98f4a",[.34,.55,0]),N(4,i=>n.ball(.045,Bn[(i+t)%5],{p:[.3+i%2*.08,.64,i<2?-.05:.05],det:1}))},{oval:[.55,.2]});E("city","cyclo","X\xEDch l\xF4",.6,(n,t)=>{let e=Y(t,"#c23a2b","#2f6fa0","#2f7a4a","#d8962a");for(let i of[-.3,.3])_i(n,.35,.22,i,.22,.05);_i(n,-.6,.22,0,.22,.05),D(n,.5,.1,.55,e,[.3,.4,0]),D(n,.1,.45,.55,e,[.05,.62,0],{q:.04}),n.box(.45,.05,.5,"#ffd98a",{p:[.32,.47,0]}),N(6,i=>{let s=Q*.98-i*.34;n.box(.17,.035,.58,i%2?je:e,{p:[.38+Math.cos(s)*.38,.84+Math.sin(s)*.34,0],r:[0,0,s+ut]})}),n.bar([.05,.35,0],[-.6,.24,0],.025,Qt),n.bar([-.4,.28,0],[-.42,.72,0],.022,Qt),D(n,.18,.05,.12,"#3a2a20",[-.42,.75,0])},{oval:[.7,.35]});E("city","tractor","M\xE1y c\xE0y",.8,(n,t)=>{let e=Y(t,"#d8382f","#3f8a3a",ve,"#e8a02e");D(n,.85,.34,.42,e,[.32,.55,0],{q:.08}),D(n,.5,.3,.5,e,[-.32,.5,0]);for(let i of[-.52,-.1])for(let s of[-.22,.22])n.cyl(.02,.02,.6,Qt,{p:[i,.92,s],seg:5});D(n,.62,.06,.62,e,[-.3,1.24,0]);for(let i of[-1,1])_i(n,-.35,.36,i*.38,.36,.18),_i(n,.52,.2,i*.28,.2,.12);n.cyl(.03,.03,.4,Qt,{p:[.5,.9,.1],seg:7}),yl(n,.74,.55,.14)},{oval:[.85,.5],smoke:[.5,1.2,.1]});E("city","train","\u0110\u1EA7u t\xE0u h\u1ECFa",.9,(n,t)=>{let e=Y(t,"#2f3a52","#a82f2a","#2f6a4a","#3a5f9a");D(n,1.8,.16,.62,Qt,[0,.3,0]),n.add(new Dt(.3,.3,1.1,20),e,{p:[.3,.68,0],r:[0,0,ut]});for(let i of[0,.4,.8])n.add(Ht(.305,.02,5,22),ne,{p:[i,.68,0],r:[0,ut,0]});D(n,.62,.85,.7,e,[-.55,.82,0]),D(n,.75,.08,.82,"#22283a",[-.55,1.28,0]);for(let i of[-1,1]){n.box(.3,.28,.03,un,{p:[-.55,.98,i*.35],glow:2.6});for(let s of[-.6,-.15,.3,.68])tn(n,s<0?.2:.16,.06,"#c23a2b",[s,s<0?.22:.18,i*.32])}n.cyl(.13,.09,.36,"#22283a",{p:[.65,1.12,0],seg:14}),n.ball(.1,ne,{p:[.2,1,0],det:2}),n.add(gt(.3,.35,4),ie,{p:[1,.2,0],r:[0,0,-ut],s:[.6,1,1]}),n.ball(.09,"#fff0b8",{p:[.88,.8,0],det:1,glow:6})},{oval:[1.05,.45],smoke:[.65,1.4,0]});E("city","wagon","Toa t\xE0u",.9,(n,t)=>{let e=Y(t,"#c94b35","#3f7fb5","#4f9070","#e8a83a");D(n,1.7,.14,.6,Qt,[0,.3,0]),D(n,1.6,.72,.72,e,[0,.74,0],{q:.06}),D(n,1.7,.09,.8,je,[0,1.13,0]);for(let i of[-1,1]){N(4,s=>n.box(.26,.28,.03,un,{p:[s*.37-.55,.85,i*.36],glow:2.4}));for(let s of[-.55,-.2,.2,.55])tn(n,.15,.06,"#6a7284",[s,.17,i*.3])}n.bar([.85,.3,0],[1.05,.3,0],.035,Qt)},{oval:[.95,.42]});E("city","foodtruck","Xe \u0111\u1ED3 \u0103n",.8,(n,t)=>{let e=Y(t,"#ff9f4a","#7fc4b8","#ff9fb8","#ffd23f");D(n,1.8,.95,.82,e,[0,.78,0],{q:.1}),n.box(1,.42,.04,un,{p:[-.2,.95,.41],glow:2.4}),D(n,1.1,.05,.24,Ge,[-.2,.72,.52]),Ka(n,1.1,1.2,.38,ie,7),n.box(.04,.36,.62,is,{p:[.9,.9,0]});for(let i of[-.55,.55])for(let s of[-1,1])_i(n,i,.2,s*.37,.2);n.push([-.1,1.42,0],[0,0,.2]),n.add(It(.1,.4),"#d8964a",{r:[0,0,ut]}),n.add(It(.07,.5),"#c23a2b",{p:[0,.06,0],r:[0,0,ut]}),n.pop()},{oval:[.95,.45],light:[-.2,.9,1]});E("city","heli","Tr\u1EF1c th\u0103ng",.9,(n,t)=>{let e=Y(t,ie,ve,"#ffb42e","#3f7a4a");n.add(K(.42),e,{p:[.1,.62,0],s:[1.35,1,1]}),n.add(K(.36),is,{p:[.36,.68,0],s:[1,.85,.95]}),n.bar([-.3,.7,0],[-1.25,.85,0],.08,e),D(n,.2,.34,.04,e,[-1.25,.98,0]);for(let i of[-1,1]){n.bar([-.4,.08,i*.34],[.65,.08,i*.34],.03,Qt);for(let s of[-.15,.35])n.bar([s,.1,i*.34],[s,.4,i*.2],.022,Qt)}n.cyl(.04,.05,.22,Qt,{p:[.05,1.12,0],seg:8})},{oval:[1.1,.5],part:{off:[.05,1.22,0],ax:"y",sp:9,f:n=>{for(let t of[0,1])n.push([0,0,0],[0,t*ut,0]),n.box(2.3,.025,.12,"#4a5368"),n.pop();n.cyl(.07,.07,.07,Qt,{})}}});E("city","plane","M\xE1y bay c\xE1nh qu\u1EA1t",1,(n,t)=>{let e=Y(t,"#e2463a","#ffb42e",ve,"#4fb08a");n.add(It(.24,1.2),e,{r:[0,0,ut],s:[1,1,1]}),D(n,.46,.05,2.5,je,[.15,.28,0]),D(n,.46,.05,2.3,je,[.15,-.18,0]);for(let i of[-.9,-.4,.4,.9])n.cyl(.015,.015,.46,mt,{p:[.15,.05,i],seg:5});D(n,.28,.04,.8,je,[-.78,.08,0]),D(n,.28,.36,.04,e,[-.8,.28,0]),n.ball(.13,"#4a3a2c",{p:[-.15,.3,0],det:2});for(let i of[-1,1])_i(n,.3,-.42,i*.26,.1,.06)},{float:.2,lift:2.4,water:!0,oval:[1,1],part:{off:[.92,0,0],ax:"x",sp:12,f:n=>{n.box(.03,.95,.1,mt),n.ball(.07,ne,{det:1})}}});E("city","kayak","Thuy\u1EC1n kayak",.7,(n,t)=>{let e=Y(t,"#ff8a2a",ie,"#2fa8c0","#8cc04a");n.add(K(1,20,10),e,{p:[0,.08,0],s:[1.05,.16,.24]}),n.add(K(.2,12,8),"#2a2f3d",{p:[0,.2,0],s:[1.3,.4,.7]}),n.bar([-.1,.4,-.6],[.1,.4,.6],.018,Ge);for(let i of[-1,1])n.add(K(.1,8,6),e,{p:[i*.11,.4,i*.66],s:[.6,.15,1.3]})},{water:!0,bob:!0,oval:[1.05,.35]});E("city","basket","Thuy\u1EC1n th\xFAng",.55,(n,t)=>{n.add(new Ye(.5,22,10,0,Q*2,ut,ut),"#9a6f3a",{p:[0,.32,0],s:[1,.75,1],top:"#c9984f"}),n.add(Ht(.5,.045,7,26),"#d8a85c",{p:[0,.32,0],r:[ut,0,0]}),n.cyl(.46,.4,.02,"#7a5428",{p:[0,.16,0],seg:20}),n.bar([.1,.25,0],[.75,.55,.1],.022,ae),n.add(K(.09,8,6),ae,{p:[.8,.57,.11],s:[1.2,.2,.7]})},{v:1,water:!0,bob:!0});E("city","yacht","Du thuy\u1EC1n",1.4,(n,t)=>{let e=Y(t,"#ffffff","#2f4a7a"),i=(s,r)=>{let a=new ln;return a.moveTo(-1.5,-.5*s),a.lineTo(.35,-.52*s),a.quadraticCurveTo(1.15,-.42*s,1.6*s,0),a.quadraticCurveTo(1.15,.42*s,.35,.52*s),a.lineTo(-1.5,.5*s),new dn(a,{depth:r,bevelEnabled:!1,curveSegments:10})};n.add(i(.9,.45),e,{p:[0,-.12,0],r:[-ut,0,0]}),n.add(i(1,.2),e,{p:[0,.3,0],r:[-ut,0,0]}),n.add(i(.95,.03),Ge,{p:[0,.49,0],r:[-ut,0,0]}),n.add(i(1.008,.05),t?ne:"#3f8fc4",{p:[0,.36,0],r:[-ut,0,0]}),D(n,1.3,.42,.72,"#fdfdfd",[-.35,.8,0],{q:.1}),n.box(1,.18,.74,"#3a5a7a",{p:[-.3,.84,0],glow:.6}),D(n,.8,.06,.7,"#fdfdfd",[-.5,1.24,0]);for(let s of[-.8,-.2])for(let r of[-.28,.28])n.cyl(.018,.018,.28,Xr,{p:[s,1.1,r],seg:5});n.box(.3,.2,.015,ie,{p:[-1.5,.95,0]}),n.cyl(.012,.012,.6,Xr,{p:[-1.36,.8,0],seg:5})},{v:2,water:!0,land:!1,bob:!0,oval:[1.6,.55]});E("city","raft","B\xE8 g\u1ED7",.7,(n,t)=>{N(6,e=>n.add(new Dt(.11,.11,1.5,9),e%2?"#a8713f":"#8f5c33",{p:[0,.08,e*.2-.5],r:[0,0,ut]}));for(let e of[-.5,.5])n.bar([e,.2,-.6],[e,.2,.6],.035,"#d8c08a");n.cyl(.03,.035,1.5,mt,{p:[0,.9,0],seg:7}),n.add(De([[0,0],[.75,.1],[0,1.05]],.02),je,{p:[.03,.5,0]})},{v:1,water:!0,bob:!0,oval:[.8,.6]});E("city","sub","T\xE0u ng\u1EA7m",.9,(n,t)=>{let e=Y(t,"#ffc72e","#e2563f","#4a8ab0");n.add(It(.38,1.1),e,{p:[0,.12,0],r:[0,0,ut]}),D(n,.5,.4,.36,e,[.05,.62,0],{q:.12});for(let i of[-.45,0,.45])for(let s of[-1,1])tn(n,.13,.05,"#d5dae6",[i,.18,s*.36]),tn(n,.09,.07,"#ffe2a0",[i,.18,s*.36],{glow:3});n.bar([.1,.8,0],[.1,1.15,0],.035,Qt),n.bar([.1,1.15,0],[.27,1.15,0],.035,Qt);for(let i of[0,1])n.push([-1,.12,0],[i*ut,0,0]),n.box(.05,.6,.12,Qt,{}),n.pop()},{v:3,water:!0,land:!1,bob:!0,oval:[1.1,.5]});E("city","rocket","T\xEAn l\u1EEDa",.7,(n,t)=>{let e=Y(t,ie,ve,"#e8963a","#8a63d2");n.add(new ji([[0,.35],[.3,.38],[.4,.9],[.4,1.6],[.28,2.2],[0,2.8]].map(i=>new it(...i)),22),"#f4f6fa"),n.add(gt(.29,.65,22),e,{p:[0,2.5,0]}),tn(n,.17,.06,"#c8ced8",[0,1.6,.38]),tn(n,.12,.08,"#8fd8ff",[0,1.6,.38],{glow:2}),N(3,(i,s)=>{n.push([0,0,0],[0,s,0]),n.add(De([[.3,.35],[.75,-.05],[.75,.4],[.38,1.05]],.06),e,{p:[0,0,-.03]}),n.pop()}),n.cyl(.2,.28,.25,Qt,{p:[0,.25,0],seg:16}),n.cyl(.75,.8,.25,"#8a909c",{p:[0,-.05,0],seg:20})});E("city","ufo","\u0110\u0129a bay",.8,(n,t)=>{let e=Y(t,"#b8c2d2","#8a9ad0");n.add(K(.85,28,10),e,{s:[1,.22,1],top:"#eef2fa"}),n.add(Mi(.4),"#a8f0d8",{p:[0,.1,0],glow:1.2}),n.ball(.16,"#7fd05a",{p:[0,.22,0],det:2}),N(8,(i,s)=>n.ball(.065,["#ff6a5a","#ffd24d","#5fe08a","#5fb8ff"][i%4],{p:[Math.cos(s)*.68,-.07,Math.sin(s)*.68],det:1,glow:6})),n.add(new Dt(.24,.6,1.5,18,1,!0),"#c8fff0",{p:[0,-.95,0],glow:.15})},{v:2,float:.16,lift:1.5,water:!0});E("city","asphalt","\u0110\u01B0\u1EDDng nh\u1EF1a",.5,(n,t)=>{dm(n),n.box(.5,.02,.07,"#ffe08a",{p:[0,.085,0]});for(let e of[-1,1])n.add(new gn(1.02,.56,.14),"#c3b8b4",{p:[0,-.16,e*.85]})},{v:1,line:1,flat:!0});E("city","cross","V\u1EA1ch sang \u0111\u01B0\u1EDDng",.5,(n,t)=>{dm(n),N(6,e=>n.box(.7,.02,.14,"#ffffff",{p:[0,.085,e*.27-.675]}))},{v:1,line:1,flat:!0});E("city","junction","Ng\xE3 t\u01B0",.85,(n,t)=>{n.add(new gn(1.72,.5,1.72),"#565b6a",{p:[0,-.168,0],top:"#656b7b"});for(let e=0;e<4;e++)n.push([0,0,0],[0,e*ut,0]),n.box(.9,.02,.06,"#ffffff",{p:[0,.088,.76]}),n.pop()},{v:1,flat:!0});E("city","rail","\u0110\u01B0\u1EDDng ray",.5,(n,t)=>{N(4,e=>D(n,.12,.14,.85,mt,[e*.25-.375,0,0]));for(let e of[-.28,.28])n.box(1.02,.08,.06,"#a8b0c0",{p:[0,.1,e]})},{v:1,line:1,flat:!0});E("city","signal","\u0110\xE8n giao th\xF4ng",.3,(n,t)=>{n.cyl(.04,.05,2,Qt,{p:[0,.85,0],seg:8}),D(n,.24,.64,.2,"#22283a",[0,2,.02]),N(3,e=>n.ball(.075,["#ff4a3a","#ffc93c","#4fe08a"][e],{p:[0,2.2-e*.2,.12],det:2,glow:e===t?7:.4}))},{v:3});E("city","lamp2","\u0110\xE8n \u0111\u01B0\u1EDDng \u0111\xF4i",.3,(n,t)=>{n.cyl(.12,.16,.4,Qt,{p:[0,0,0],seg:12}),n.cyl(.04,.055,2.4,Qt,{p:[0,1.2,0],seg:8});for(let e of[-1,1])n.bar([0,2.3,0],[e*.45,2.45,0],.03,Qt),n.ball(.15,"#fff0c0",{p:[e*.45,2.3,0],det:2,glow:5})},{v:1,light:[0,2.1,.3]});E("city","busstop","Tr\u1EA1m xe bu\xFDt",.8,(n,t)=>{D(n,1.6,.5,.75,"#b8b4b8",[0,-.18,0]);for(let e of[-.7,.7])n.cyl(.035,.035,1.5,Qt,{p:[e,.8,-.25],seg:7});n.box(1.4,1,.03,is,{p:[0,.85,-.27]}),D(n,1.65,.07,.8,Y(t,ve,_n,"#e8963a",ie),[0,1.56,0]),D(n,1,.05,.25,Ge,[-.1,.42,-.08]),n.cyl(.025,.025,1.7,Qt,{p:[.72,.85,.3],seg:6}),tn(n,.17,.03,Y(t,ve,_n,"#e8963a",ie),[.72,1.75,.3])},{oval:[.85,.45]});E("city","phone","B\u1ED1t \u0111i\u1EC7n tho\u1EA1i",.4,(n,t)=>{let e=Y(t,"#d8322c","#2f6fa0","#2f8a5a");D(n,.62,1.6,.62,e,[0,.82,0]);for(let i=0;i<4;i++){n.push([0,0,0],[0,i*ut,0]);for(let s=0;s<2;s++)for(let r=0;r<4;r++)n.box(.19,.24,.02,"#ffeab8",{p:[s*.23-.115,.45+r*.28,.31],glow:1.8});n.pop()}D(n,.72,.14,.72,e,[0,1.68,0]),n.add(Mi(.3),e,{p:[0,1.74,0],s:[1,.5,1]})},{v:3});E("city","vending","M\xE1y b\xE1n n\u01B0\u1EDBc",.4,(n,t)=>{let e=Y(t,ie,ve,_n);D(n,.7,1.4,.5,e,[0,.7,0]),n.box(.5,.75,.02,"#eaf6ff",{p:[-.06,.9,.255],glow:2});for(let i=0;i<4;i++)for(let s=0;s<3;s++)n.cyl(.04,.04,.15,Bn[(i+s)%5],{p:[i*.12-.24,.66+s*.24,.27],seg:8,glow:.8});n.box(.4,.12,.02,"#22283a",{p:[-.06,.28,.26]})},{v:3});E("city","bin","Th\xF9ng r\xE1c",.25,(n,t)=>{let e=Y(t,_n,ve,"#e8963a","#6a7284");n.cyl(.2,.16,.5,e,{p:[0,.26,0],seg:14}),n.cyl(.23,.23,.06,e,{p:[0,.54,0],seg:14}),n.add(Mi(.21),e,{p:[0,.56,0],s:[1,.5,1]}),n.box(.2,.1,.02,"#ffffff",{p:[0,.3,.185]})});E("city","billboard","Bi\u1EC3n qu\u1EA3ng c\xE1o",.9,(n,t)=>{for(let i of[-.6,.6])n.cyl(.05,.06,1.6,Qt,{p:[i,.6,0],seg:8});D(n,1.9,1.05,.12,"#f4f1ec",[0,1.85,0]);let e=Y(t,["#ff9a4d","#ffd98a"],["#3f8fc4","#bfe4f2"],["#4fb08a","#d5f0c0"],["#d05a98","#ffc8e0"]);n.box(1.76,.92,.03,e[0],{p:[0,1.85,.06],glow:.9}),n.add(new pi(.26,20),"#fff3c0",{p:[-.42,1.98,.085],glow:2}),n.add(De([[-.85,-.45],[.85,-.45],[.5,.1],[.2,-.15],[-.1,.02]],.01),e[1],{p:[0,1.85,.08],glow:.8}),N(3,i=>n.ball(.05,"#fff0b8",{p:[i*.6-.6,2.48,.2],det:1,glow:5}))});E("city","solar","Pin m\u1EB7t tr\u1EDDi",.7,(n,t)=>{n.cyl(.05,.07,.8,"#8a909c",{p:[0,.3,0],seg:8}),n.push([0,.78,0],[.6,0,0]),D(n,1.4,.06,.9,"#d5dae6",[0,0,0]);for(let e=0;e<5;e++)for(let i=0;i<3;i++)n.box(.25,.02,.27,"#24407a",{p:[e*.27-.54,.035,i*.29-.29],top:"#3f6fc0"});n.pop()},{v:1,line:1.45});E("city","turbine","Tua bin gi\xF3",.7,(n,t)=>{n.cyl(.3,.35,.4,"#b8b4b8",{p:[0,0,0],seg:16}),n.cyl(.06,.14,4.2,"#f6f8fc",{p:[0,2.1,0],seg:16}),n.add(It(.13,.34),"#f6f8fc",{p:[0,4.25,.04],r:[ut,0,0]})},{v:1,part:{off:[0,4.25,.36],tilt:0,f:n=>{n.ball(.13,"#e8edf6",{det:2}),N(3,(t,e)=>{n.push([0,0,0],[0,0,e]),n.add(De([[-.06,0],[.09,.25],[.05,1.75],[-.02,1.8]],.03),"#ffffff",{}),n.pop()})}}});E("city","dish","Ch\u1EA3o \u0103ng ten",.5,(n,t)=>{n.cyl(.1,.22,.6,"#8a909c",{p:[0,.25,0],seg:12}),n.push([0,.75,0],[-.7,0,0]),n.add(new Ye(.75,24,8,0,Q*2,0,.85),"#eef2f8",{p:[0,.62,0],r:[Q,0,0]}),n.add(new Ye(.73,24,8,0,Q*2,0,.85),"#d5dce8",{p:[0,.65,0],r:[Q,0,0],s:[-1,1,1]}),n.bar([0,0,0],[0,.62,0],.02,Qt),n.ball(.06,ie,{p:[0,.64,0],det:1,glow:3}),n.pop()},{v:1});E("city","cone","C\u1ECDc ti\xEAu",.2,(n,t)=>{D(n,.32,.05,.32,"#e8662a",[0,.02,0]),n.add(gt(.13,.46,14),"#ff7a2e",{p:[0,.26,0]}),n.cyl(.065,.09,.1,"#ffffff",{p:[0,.26,0],seg:14})},{v:1,line:.7});E("road","fence","R\xE0o g\u1ED7",.4,(n,t)=>{for(let e of[-.5,.5])D(n,.12,1.3,.12,mt,[e,.15,0]);for(let e of[.32,.58])n.bar([-.5,e,0],[.5,e,0],.04,ae,{square:!0})},{line:1,v:1});E("road","picket","R\xE0o tr\u1EAFng",.4,(n,t)=>{N(5,e=>{let i=e*.2-.4;D(n,.12,1.15,.05,"#fdf8ef",[i,.02,0],{q:.02}),n.add(gt(.085,.1,4),"#fdf8ef",{p:[i,.64,0],r:[0,Q/4,0],s:[1,1,.5]})});for(let e of[.2,.44])n.box(1,.06,.04,"#efe6d8",{p:[0,e,-.04]})},{line:1,v:1});E("road","wall","T\u01B0\u1EDDng \u0111\xE1",.45,(n,t)=>{let e=Ut(t+1);n.box(1,1.2,.26,"#867c7e",{p:[0,0,0]});for(let i=0;i<3;i++)for(let s=0;s<4;s++)D(n,.25,.2,.36,["#a89c98","#b8aca6","#978c8c"][e()*3|0],[(s+.5)*.25-.5+(i%2?.06:-.02),.12+i*.21,0],{q:.05,var:.1});D(n,1.04,.1,.42,"#c3b8b4",[0,.72,0])},{line:1});E("road","gate","C\u1ED5ng v\xF2m",.7,(n,t)=>{for(let e of[-1,1])D(n,.3,2.4,.32,"#b8aca6",[e*.7,.6,0]),D(n,.4,.12,.42,"#d8cec8",[e*.7,1.8,0]),n.box(.18,.22,.18,"#ffb743",{p:[e*.7,1.98,0],glow:5});n.add(Ht(.62,.1,8,20,Q),"#c3b8b4",{p:[0,1.5,0]});for(let e of[-1,1])D(n,.5,1.15,.07,ae,[e*.28,.62,.02])});E("road","torii","C\u1ED5ng g\u1ED7 \u0111\u1ECF",.9,(n,t)=>{for(let e of[-1,1])n.cyl(.1,.12,2.7,"#d2402e",{p:[e*.75,.9,0],seg:12});D(n,2.3,.14,.22,"#b8321f",[0,2.2,0]),D(n,2.55,.12,.3,"#3a2f36",[0,2.33,0]),D(n,1.8,.12,.14,"#d2402e",[0,1.75,0]),D(n,.2,.32,.1,"#3a2f36",[0,1.98,0])},{v:1,water:!0});E("road","bridge","C\u1EA7u v\xF2m g\u1ED7",1.3,(n,t)=>{let i=s=>Math.sin(s*Q)*.75+.22;N(15,s=>{let r=(s+.5)/15;D(n,3.2/15*1.04,.09,1.05,s%2?Ge:ae,[r*3.2-1.6,i(r),0],{r:[0,0,Math.cos(r*Q)*.62]})});for(let s of[-.5,.5])for(let r=0;r<=6;r++){let a=r/6;if(D(n,.08,.62,.08,["#d2402e",mt,"#f6efe4","#3f7fb5"][t],[a*3.2-1.6,i(a)+.3,s]),r){let o=(r-1)/6;n.bar([o*3.2-1.6,i(o)+.56,s],[a*3.2-1.6,i(a)+.56,s],.04,["#d2402e",mt,"#f6efe4","#3f7fb5"][t])}}},{water:!0,over:!0,oval:[1.6,.6]});E("road","plank","C\u1EA7u v\xE1n",.6,(n,t)=>{N(5,e=>D(n,.19,.09,1,e%2?Ge:ae,[e*.2-.4,.45,0]));for(let e of[-.42,.42])n.box(1,.1,.1,Yn,{p:[0,.37,e]}),n.cyl(.07,.08,2.6,mt,{p:[0,-.75,e],seg:8})},{water:!0,over:!0,line:1,v:1});E("road","steps","\u0110\xE1 l\xF3t \u0111\u01B0\u1EDDng",.3,(n,t)=>{let e=Ut(t+2);N(3,i=>n.add(new Dt(.17+e()*.05,.2,.5,7),"#c3b8b4",{p:[i*.3-.3+(e()-.5)*.06,-.19,(e()-.5)*.2],r:[0,e()*3,0],var:.08}))},{line:.9});E("road","stairs","B\u1EADc thang \u0111\xE1",.6,(n,t)=>N(6,e=>D(n,1.05,.8,.34,"#bdb0a8",[0,e*.22-.25,.85-e*.3],{var:.06})),{v:1});E("road","sign","Bi\u1EC3n ch\u1EC9 \u0111\u01B0\u1EDDng",.3,(n,t)=>{n.cyl(.045,.055,1.7,mt,{p:[0,.6,0],seg:8});for(let[e,i,s]of[[1.25,1,"#d8a45c"],[.98,-1,"#c98f4a"]]){let r=new ln;r.moveTo(-.32,-.1),r.lineTo(.28,-.1),r.lineTo(.42,0),r.lineTo(.28,.1),r.lineTo(-.32,.1),n.add(new dn(r,{depth:.05,bevelEnabled:!1}),s,{p:[0,e,i>0?.03:.08],r:[0,i>0?.15:Q-.2,0]})}});E("road","post","\u0110\xE8n \u0111\u01B0\u1EDDng",.3,(n,t)=>{n.cyl(.13,.16,.5,"#3a4258",{p:[0,0,0],seg:12}),n.cyl(.04,.055,2.1,"#3a4258",{p:[0,1.15,0],seg:8}),n.bar([0,2.15,0],[.35,2.25,0],.03,"#3a4258"),n.add(gt(.2,.14,12),"#2a3044",{p:[.35,2.2,0]}),n.ball(.12,"#ffdd8a",{p:[.35,2.08,0],det:2,glow:6})},{v:1,light:[.35,1.9,.3]});E("road","plaza","S\xE2n l\xE1t g\u1EA1ch",.7,(n,t)=>{let e=Y(t,["#d8cabb","#c9b8a6"],["#c98a6a","#b8765a"],["#c8cdd6","#b4bac6"],["#e8dcc0","#8fa8a0"]);n.add(new gn(1.52,.5,1.52),e[1],{p:[0,-.19,0]});for(let i=0;i<4;i++)for(let s=0;s<4;s++)n.box(.355,.06,.355,e[(i+s)%2],{p:[(i-1.5)*.38,.05,(s-1.5)*.38],var:.05})},{line:1.5,flat:!0});E("road","brickpath","L\u1ED1i \u0111i g\u1EA1ch",.5,(n,t)=>{let e=Y(t,"#c9785a","#d8cabb","#a8b0bc");n.add(new gn(1.02,.4,.86),"#8f7a6a",{p:[0,-.15,0]});for(let i=0;i<4;i++)for(let s=0;s<4;s++)n.box(.23,.06,.19,e,{p:[(i+.5)*.255-.51+(s%2?.06:-.06),.05,(s-1.5)*.21],var:.1})},{v:3,line:1,flat:!0});E("road","boardwalk","L\u1ED1i \u0111i v\xE1n g\u1ED7",.5,(n,t)=>{N(5,e=>D(n,.185,.08,1,e%2?Ge:ae,[e*.2-.4,.08,0]));for(let e of[-.4,.4])n.box(1.02,.3,.09,Yn,{p:[0,-.08,e]})},{v:1,line:1,flat:!0,water:!0,over:!0});E("road","ironfence","R\xE0o s\u1EAFt",.4,(n,t)=>{let e=Y(t,"#2f3a4e","#f4f1ec","#3f7a5a");for(let i of[.2,.78])n.box(1.02,.035,.035,e,{p:[0,i,0]});N(7,i=>{n.cyl(.014,.014,.95,e,{p:[i*.145-.435,.42,0],seg:5}),n.add(gt(.03,.09,5),ne,{p:[i*.145-.435,.94,0]})}),n.cyl(.035,.035,1.4,e,{p:[-.5,.35,0],seg:8}),n.ball(.055,ne,{p:[-.5,1.08,0],det:1})},{v:3,line:1});E("road","bamboofence","R\xE0o tre",.4,(n,t)=>{N(8,e=>n.cyl(.045,.05,1.2+e%3*.08,e%2?"#b8b85a":"#a8a84a",{p:[e*.125-.4375,.32,0],seg:7}));for(let e of[.35,.7])n.bar([-.51,e,.05],[.51,e,.05],.025,"#8f8a3a")},{v:1,line:1});E("road","ropefence","C\u1ECDc d\xE2y th\u1EEBng",.4,(n,t)=>{n.cyl(.06,.07,1.2,mt,{p:[-.5,.2,0],seg:9}),n.cyl(.06,.07,1.2,mt,{p:[.5,.2,0],seg:9}),N(6,e=>{let i=s=>.68-Math.sin(s*Q)*.16;n.bar([e/6-.5,i(e/6),0],[(e+1)/6-.5,i((e+1)/6),0],.022,"#d8c08a",{seg:5})})},{v:1,line:1});E("road","rampart","T\u01B0\u1EDDng th\xE0nh",.55,(n,t)=>{let e=Y(t,"#b8aca6","#d0b890"),i=Ut(t+2);n.box(1.02,2.2,.5,e,{p:[0,.5,0]});for(let s=0;s<6;s++)for(let r=0;r<3;r++)for(let a of[-1,1])i()<.5&&D(n,.3,.2,.05,i()<.5?"#c9beb8":"#a89c98",[(r-1)*.33,.15+s*.25,a*.25],{var:.08});D(n,1.04,.1,.66,"#c9beb8",[0,1.62,0]);for(let s of[-.32,.18])D(n,.28,.26,.16,e,[s,1.8,.24])},{v:2,line:1});E("road","rampgate","C\u1ED5ng th\xE0nh",1,(n,t)=>{let e=Y(t,"#b8aca6","#d0b890");for(let i of[-1,1])n.cyl(.38,.44,2.9,e,{p:[i*.85,.95,0],seg:16}),n.cyl(.46,.4,.14,"#c9beb8",{p:[i*.85,2.45,0],seg:16}),N(6,(s,r)=>D(n,.16,.2,.14,e,[i*.85+Math.cos(r)*.38,2.6,Math.sin(r)*.38],{r:[0,-r,0]})),n.box(.08,.3,.04,un,{p:[i*.85,1.6,.4],glow:2.4});D(n,1.1,.7,.55,e,[0,1.85,0]),N(3,i=>D(n,.2,.2,.14,e,[i*.36-.36,2.28,.2]));for(let i of[-1,1])D(n,.44,1.5,.1,mt,[i*.5,.72,.2],{r:[0,i*.8,0]});n.box(.3,.55,.02,Y(t,ie,ve),{p:[0,1.75,.29]}),n.add(ws(.1,.045,5,.01),ne,{p:[0,1.8,.3]})},{v:2,light:[0,1.4,.8]});E("road","stonebridge","C\u1EA7u \u0111\xE1",1.5,(n,t)=>{let i=s=>Math.sin(s*Q)*.7+.15;N(13,s=>{let r=(s+.5)/13;D(n,3.4/13*1.06,.34,1.15,s%2?"#b8aca6":"#a89c98",[r*3.4-1.7,i(r),0],{r:[0,0,Math.cos(r*Q)*.56],var:.06});for(let a of[-.52,.52])D(n,3.4/13*1.08,.32,.14,"#c9beb8",[r*3.4-1.7,i(r)+.3,a],{r:[0,0,Math.cos(r*Q)*.56]})});for(let s of[-1,1])for(let r of[-.52,.52])D(n,.24,.8,.24,"#a89c98",[s*1.62,.35,r]),n.ball(.12,"#c9beb8",{p:[s*1.62,.85,r],det:2})},{v:1,water:!0,over:!0,oval:[1.7,.65]});E("road","hedgearch","C\u1ED5ng c\xE2y xanh",.7,(n,t)=>{for(let i of[-1,1])D(n,.36,1.9,.42,"#3f7a30",[i*.62,.8,0],{top:"#7db548",q:.12});n.add(Ht(.62,.2,9,20,Q),"#4a8a36",{p:[0,1.6,0],top:"#9ccc54"});let e=Ut(t);N(18,()=>{let i=e()*Q;n.ball(.055,Bn[e()*5|0],{p:[Math.cos(i)*.62,1.6+Math.sin(i)*.66,.2*(e()<.5?-1:1)],det:1})})});E("road","pillar","Tr\u1EE5 \u0111\xE1",.3,(n,t)=>{D(n,.5,.9,.5,"#a89c98",[0,-.1,0]),t%2?(n.cyl(.15,.18,.7,"#d8cec8",{p:[0,.68,0],seg:14}),n.cyl(.17,.15,.16,"#c9beb8",{p:[.02,1.06,0],r:[0,0,.2],seg:9})):(n.cyl(.16,.19,1.5,"#d8cec8",{p:[0,1.08,0],seg:14}),D(n,.46,.12,.46,"#c9beb8",[0,1.88,0]))},{v:2});E("deco","lantern","\u0110\xE8n l\u1ED3ng g\u1ED7",.35,(n,t)=>Z0(n,[1.25,1.45,1.1,1.6][t]),{light:[0,1.6,0]});E("deco","redlan","\u0110\xE8n l\u1ED3ng \u0111\u1ECF",.35,(n,t)=>{n.cyl(.045,.055,2.1,mt,{p:[0,.85,0],seg:8}),n.bar([0,1.85,0],[.42,1.85,0],.03,mt),n.ball(.2,["#e2382c","#ffb42e","#e2382c","#ff7f9c"][t],{p:[.38,1.5,0],s:[1,.85,1],glow:3.4});for(let e of[1.68,1.32])n.cyl(.08,.08,.05,"#ffcf5c",{p:[.38,e,0]});n.cyl(.015,.05,.2,"#ffcf5c",{p:[.38,1.2,0]})},{light:[.38,1.4,.2]});E("deco","fire","L\u1EEDa tr\u1EA1i",.55,(n,t)=>{N(9,(e,i)=>n.add(new Pr(.12),"#8b8088",{p:[Math.cos(i)*.4,.05,Math.sin(i)*.4],r:[i,i,0],flat:!0,var:.1})),N(4,(e,i)=>n.bar([Math.cos(i)*.3,.05,Math.sin(i)*.3],[0,.34,0],.055,"#6b4428")),n.add(gt(.17,.5,7),"#ff7a1f",{p:[0,.36,0],top:"#ffd24d",glow:4,flat:!0}),n.add(gt(.1,.32,6),"#ffd24d",{p:[.09,.28,.05],top:"#fff2a8",glow:4,flat:!0})},{v:1,light:[0,.9,0],smoke:[0,.8,0]});E("deco","bench","Gh\u1EBF d\xE0i",.5,(n,t)=>{N(3,e=>D(n,1.15,.06,.13,Ge,[0,.4,e*.15-.12])),N(2,e=>D(n,1.15,.12,.05,Ge,[0,.6+e*.17,-.24],{r:[-.15,0,0]}));for(let e of[-.45,.45])D(n,.07,.5,.4,"#3a4258",[e,.16,.02]),D(n,.06,.5,.06,"#3a4258",[e,.6,-.26])},{v:1});E("deco","picnic","B\xE0n picnic",.7,(n,t)=>{N(4,e=>D(n,1.3,.07,.17,Ge,[0,.66,e*.19-.285]));for(let e of[-1,1]){D(n,1.3,.07,.24,ae,[0,.38,e*.68]);for(let i of[-.45,.45])n.bar([i,-.05,e*.6],[i,.62,e*.15],.05,mt,{square:!0})}D(n,.3,.16,.22,"#d8a45c",[.25,.77,0]),n.ball(.07,"#e23b30",{p:[-.2,.76,.05],det:1}),n.ball(.07,"#ffb42e",{p:[-.33,.76,-.05],det:1})},{v:1});E("deco","umbrella","D\xF9 v\xE0 gh\u1EBF bi\u1EC3n",.8,(n,t)=>{let e=["#e2463a","#3f8fc4","#ffb42e","#4fb08a"][t];n.cyl(.03,.035,2,"#f6efe4",{p:[-.35,.85,-.1],seg:7}),N(8,(i,s)=>n.add(new Un(.95,.42,3,1,!1,s,Q/4),i%2?"#fff8ee":e,{p:[-.35,1.85,-.1]})),D(n,.52,.07,1,"#f6efe4",[.35,.25,.12]),D(n,.52,.07,.55,e,[.35,.42,-.55],{r:[.75,0,0]});for(let i of[.13,.57])for(let s of[-.25,.5])D(n,.05,.3,.05,ae,[i,.1,s])});E("deco","hammock","V\xF5ng",.9,(n,t)=>{for(let i of[-1,1])n.cyl(.07,.09,1.6,mt,{p:[i*1,.6,0],seg:8});let e=["#e2463a","#3f8fc4","#ffb42e","#4fb08a"][t];N(12,i=>{let s=i/11,r=s*1.5-.75,a=.95-Math.sin(s*Q)*.45;n.box(.145,.03,.55*Math.sin(.35+s*2.44),i%2?"#fff6ea":e,{p:[r,a,0],r:[0,0,-Math.cos(s*Q)*.75]})});for(let i of[-1,1])n.bar([i*1,1.2,0],[i*.75,.95,0],.015,"#d8c08a")},{oval:[1.05,.4]});E("deco","swing","X\xEDch \u0111u",.7,(n,t)=>{for(let e of[-1,1])for(let i of[-.45,.45])n.bar([e*.65,1.75,0],[e*.75,-.05,i],.05,mt);n.bar([-.7,1.75,0],[.7,1.75,0],.055,ae);for(let e of[-.28,.28])n.bar([e,1.75,0],[e,.5,.12],.014,"#e8dcc0");D(n,.7,.06,.26,["#e2463a","#3f8fc4","#ffb42e","#4fb08a"][t],[0,.48,.12])});E("deco","fountain","\u0110\xE0i phun n\u01B0\u1EDBc",.9,(n,t)=>{ki(n,.95,"#b8aca6"),n.add(Ht(.82,.12,10,32),"#d8cec8",{p:[0,.28,0],r:[Q/2,0,0]}),n.cyl(.76,.76,.04,"#4fb4dc",{p:[0,.26,0],seg:28}),n.cyl(.12,.2,.8,"#c9beb8",{p:[0,.55,0],seg:14}),n.cyl(.46,.16,.16,"#d8cec8",{p:[0,.92,0],seg:22}),n.cyl(.4,.4,.03,"#6fc8e8",{p:[0,.99,0],seg:22}),n.cyl(.06,.09,.35,"#c9beb8",{p:[0,1.15,0],seg:10}),N(12,(e,i)=>{for(let s=0;s<4;s++){let r=s/4;n.ball(.045,"#d6f2ff",{p:[Math.cos(i)*(.05+r*.42),1.36+Math.sin(r*2.6)*.16-r*r*.4,Math.sin(i)*(.05+r*.42)],det:1})}})},{v:1,spray:[0,1.4,0]});E("deco","statue","T\u01B0\u1EE3ng \u0111\xE1",.45,(n,t)=>{D(n,.75,1,.75,"#b0a5a2",[0,-.15,0]),D(n,.62,.2,.62,"#c9beb8",[0,.44,0]),n.add(It(.17,.4),"#ddd5cf",{p:[0,.92,0]}),n.ball(.16,"#e6dfd9",{p:[0,1.4,0],det:2}),n.add(It(.055,.4),"#ddd5cf",{p:[.24,1.3,.06],r:[.2,0,-.5]}),n.add(It(.055,.35),"#ddd5cf",{p:[-.2,.95,.08],r:[.2,0,-.2]}),n.ball(.1,"#ffcf5c",{p:[.36,1.62,.1],det:2,glow:1.2})},{v:1});E("deco","crates","Th\xF9ng g\u1ED7",.4,(n,t)=>{Wr(n,.5),n.push([.45,0,.12],[0,.4,0]),Wr(n,.36),n.pop(),t%2&&(n.push([.05,.5,0],[0,.5,0]),Wr(n,.34),n.pop())});E("deco","barrel","Th\xF9ng r\u01B0\u1EE3u",.3,(n,t)=>{let e=new ji([[0,0],[.22,0],[.29,.18],[.3,.3],[.29,.42],[.22,.6],[0,.6]].map(i=>new it(...i)),18);n.add(e,ae,{var:.06});for(let i of[.12,.48])n.add(Ht(.265,.02,5,20),"#4a4f63",{p:[0,i,0],r:[Q/2,0,0]})},{v:1});E("deco","cart","Xe \u0111\u1EA9y",.7,(n,t)=>{D(n,1.2,.1,.7,Ge,[0,.48,0]);for(let i of[-.36,.36]){D(n,1.2,.26,.06,ae,[0,.62,i]),n.add(Ht(.3,.045,7,20),mt,{p:[-.1,.3,i*1.2]});for(let s=0;s<4;s++)n.bar([-.1+Math.cos(s*.785)*.29,.3+Math.sin(s*.785)*.29,i*1.2],[-.1-Math.cos(s*.785)*.29,.3-Math.sin(s*.785)*.29,i*1.2],.02,mt);n.bar([.55,.5,i*.8],[1.15,.62,i*.8],.03,mt)}let e=Ut(t);N(14,i=>n.ball(.11,[["#e23b30","#ff9a1f"],["#8cc04a","#ffd34f"],["#ff7fa0","#ffffff"],["#ee7a22","#ffb45c"]][t][i%2],{p:[(e()-.5)*.95,.7+e()*.1,(e()-.5)*.5],det:1}))});E("deco","flag","C\u1ED9t c\u1EDD",.3,(n,t)=>{n.cyl(.14,.18,.4,Za,{p:[0,0,0],seg:12}),n.cyl(.03,.04,3,"#f6efe4",{p:[0,1.5,0],seg:8}),n.ball(.07,"#ffcf5c",{p:[0,3.02,0],det:1}),N(8,e=>n.box(.115,.55,.02,["#e2463a","#3f8fc4","#ffb42e","#4fb08a"][t],{p:[.08+e*.11,2.65,Math.sin(e*.9)*.06],r:[0,-Math.cos(e*.9)*.45,0],sway0:.02*e}))});E("deco","bunt","D\xE2y c\u1EDD",.8,(n,t)=>{for(let e of[-1,1])n.cyl(.045,.055,2,mt,{p:[e*1.4,.75,0],seg:8});ld(n,[-1.4,1.7,0],[1.4,1.7,0],.32,11,t%2===1)},{v:2,oval:[1.45,.25]});E("deco","xmas","C\xE2y th\xF4ng Noel",.8,(n,t)=>hm(n),{v:1,light:[0,1.6,1]});E("deco","gifts","H\u1ED9p qu\xE0",.4,(n,t)=>{let e=Ut(t+1);for(let[i,s,r,a,o]of[[0,0,"#d8382f","#ffe08a",.38],[.36,.16,"#3c8f5a","#ffffff",.28],[-.3,.22,"#4f8fd6","#ffd24d",.3]]){n.push([i,0,s],[0,e(),0]),D(n,o,o,o,r,[0,o/2,0]),n.box(o*1.03,o*1.03,.06,a,{p:[0,o/2,0]}),n.box(.06,o*1.03,o*1.03,a,{p:[0,o/2,0]});for(let l of[-1,1])n.add(Ht(.06,.018,5,10),a,{p:[l*.06,o+.05,0],r:[0,.5*l,0]});n.pop()}});E("deco","snowman","Ng\u01B0\u1EDDi tuy\u1EBFt",.45,(n,t)=>{n.ball(.42,"#e8f0fc",{p:[0,.32,0],top:"#fff"}),n.ball(.3,"#eef4ff",{p:[0,.87,0],top:"#fff"}),n.ball(.22,"#f4f8ff",{p:[0,1.28,0],top:"#fff"}),pe(n,0,1.33,.2,.07,.024),n.add(gt(.04,.24,8),"#ff8a2a",{p:[0,1.27,.3],r:[Q/2,0,0]}),n.cyl(.24,.24,.03,"#2a2f45",{p:[0,1.46,0]}),n.cyl(.15,.15,.24,"#2a2f45",{p:[0,1.58,0]}),n.add(Ht(.22,.05,7,18),["#e2463a","#3f8fc4","#4fb08a","#ffb42e"][t],{p:[0,1.1,0],r:[Q/2,0,0]});for(let e of[-1,1])n.bar([e*.26,.95,0],[e*.62,1.15,.05],.022,Yn)});E("deco","balloon","Khinh kh\xED c\u1EA7u",.8,(n,t)=>{let e=[["#e2463a","#fff6ea"],["#3f8fc4","#ffd34f"],["#8a63d2","#ffb3c7"],["#4fb08a","#fff6ea"]][t];N(10,(i,s)=>n.add(new Ye(1,4,16,s,Q/5+.01,0,2.55),e[i%2],{p:[0,3.4,0],s:[1,1.15,1],glow:.5})),n.cyl(.55,.3,.12,ae,{p:[0,2.42,0],seg:14,open:!0}),N(4,(i,s)=>n.bar([Math.cos(s)*.5,2.42,Math.sin(s)*.5],[Math.cos(s)*.24,1.75,Math.sin(s)*.24],.012,"#e8dcc0",{seg:4})),D(n,.55,.42,.55,"#b98253",[0,1.55,0],{q:.08}),D(n,.62,.07,.62,mt,[0,1.76,0])},{float:.22,water:!0});E("deco","telescope","K\xEDnh thi\xEAn v\u0103n",.4,(n,t)=>{N(3,(e,i)=>n.bar([0,.95,0],[Math.cos(i)*.4,-.03,Math.sin(i)*.4],.03,mt)),n.push([0,1.05,0],[0,0,0]),n.add(new Dt(.12,.09,.95,16),"#3f5f9a",{p:[0,.14,.1],r:[.95,0,0]}),n.add(new Dt(.14,.14,.12,16),"#ffcf5c",{p:[0,.4,.46],r:[.95,0,0]}),n.pop()},{v:1});E("deco","mail","H\u1ED9p th\u01B0",.25,(n,t)=>{D(n,.09,1.1,.09,mt,[0,.4,0]),n.add(new Dt(.15,.15,.45,16,1,!1,-Q/2,Q),["#e2463a","#3f8fc4","#4fb08a","#ffb42e"][t],{p:[0,1.08,0],r:[Q/2,0,0]}),D(n,.3,.16,.45,["#c93a30","#357fb0","#419a78","#e59f22"][t],[0,1,0]),n.box(.02,.18,.05,"#ffcf5c",{p:[.17,1.2,.08]})});E("deco","chest","R\u01B0\u01A1ng b\xE1u",.4,(n,t)=>{D(n,.75,.36,.48,mt,[0,.18,0]),n.push([0,.36,-.22],[-.7,0,0]),n.add(new Dt(.24,.24,.75,16,1,!1,0,Q),ae,{p:[0,0,.24],r:[0,0,ut]}),n.pop();for(let i of[-.3,.3])n.box(.06,.38,.5,ne,{p:[i,.18,0]});let e=Ut(3);N(20,()=>n.cyl(.05,.05,.018,"#ffd23f",{p:[(e()-.5)*.6,.37+e()*.08,(e()-.5)*.34],r:[e()*2,0,e()],seg:9,glow:.5})),n.add(new er(.07),"#e8364a",{p:[.12,.46,.08],glow:.8}),n.add(new er(.06),"#3fd0a0",{p:[-.15,.45,.05],glow:.8})},{v:1});E("deco","anchor","M\u1ECF neo",.5,(n,t)=>{let e=Y(t,"#3a4a64","#c9a24a");n.push([0,.1,0],[0,0,.12]),n.bar([0,0,0],[0,1.25,0],.06,e),n.add(Ht(.12,.035,7,16),e,{p:[0,1.38,0]}),n.bar([-.3,1.05,0],[.3,1.05,0],.05,e),n.add(Ht(.45,.06,8,20,Q),e,{p:[0,.48,0],r:[Q,0,0]});for(let i of[-1,1])n.add(gt(.12,.24,4),e,{p:[i*.46,.55,0]});n.pop(),Ln(n,12,.35,.02,.1,[.25,.2,.22])},{v:2});E("deco","cannon","S\xFAng th\u1EA7n c\xF4ng",.5,(n,t)=>{n.push([0,.42,0],[0,0,.18]),n.add(new Dt(.12,.19,1.1,18),"#2f3646",{p:[.15,0,0],r:[0,0,-ut]}),n.add(Ht(.13,.035,6,18),"#4a5368",{p:[.7,0,0],r:[0,ut,0]}),n.ball(.1,"#2f3646",{p:[-.45,0,0],det:2}),n.pop(),D(n,.75,.16,.34,ae,[-.1,.24,0]);for(let e of[-.32,.18])for(let i of[-1,1])tn(n,.16,.07,mt,[e,.16,i*.22]);N(3,e=>n.ball(.09,"#2f3646",{p:[-.6+e%2*.19,.08,.42+(e>1?.16:0)],det:2}))},{v:1});E("deco","grill","B\u1EBFp n\u01B0\u1EDBng",.4,(n,t)=>{N(3,(e,i)=>n.bar([0,.5,0],[Math.cos(i)*.3,0,Math.sin(i)*.3],.022,Qt)),n.add(new Ye(.32,20,10,0,Q*2,ut,ut),Y(t,"#2f3646",ie),{p:[0,.66,0],s:[1,.8,1]}),n.cyl(.3,.3,.02,"#ff8a3a",{p:[0,.64,0],seg:20,glow:3}),N(6,e=>n.bar([-.28,.67,e*.1-.25],[.28,.67,e*.1-.25],.008,"#c8ced8",{seg:4}));for(let[e,i]of[[-.1,.05],[.12,-.08]])n.add(It(.045,.16),"#a8502c",{p:[e,.71,i],r:[0,.4,ut]});n.cyl(.07,.07,.035,"#7a3f24",{p:[.05,.7,.15],seg:10})},{v:2,smoke:[0,.9,0],light:[0,1,.3]});E("deco","cafeset","B\xE0n c\xE0 ph\xEA \xF4",.7,(n,t)=>{let e=Y(t,ie,_n,ve,"#e8963a");n.cyl(.36,.36,.04,"#f4f1ec",{p:[0,.55,0],seg:20}),n.cyl(.03,.03,2,"#e8dccb",{p:[0,.95,0],seg:7}),N(8,(i,s)=>n.add(new Un(.85,.35,3,1,!1,s,Q/4),i%2?je:e,{p:[0,1.85,0]})),N(3,(i,s)=>{let r=Math.cos(s+.4)*.62,a=Math.sin(s+.4)*.62;n.cyl(.15,.15,.05,Ge,{p:[r,.32,a],seg:12}),n.cyl(.02,.02,.35,Qt,{p:[r,.15,a],seg:5})}),n.cyl(.04,.035,.07,"#fff",{p:[.16,.6,.1],seg:8}),n.cyl(.05,.03,.1,"#d8964a",{p:[-.15,.62,-.05],seg:8})});E("deco","laundry","D\xE2y ph\u01A1i \u0111\u1ED3",.8,(n,t)=>{for(let i of[-1,1])n.cyl(.035,.045,1.5,mt,{p:[i*.9,.6,0],seg:7}),n.bar([i*.9,1.25,-.2],[i*.9,1.25,.2],.025,mt);n.bar([-.9,1.27,0],[.9,1.27,0],.01,"#e8dcc0",{seg:4});let e=["#ff8f9c","#8fd0ff","#fff6ea","#ffd34f","#a8e0a0"];N(5,i=>{let s=i*.33-.66,r=.34+i%2*.16;if(n.box(.26,r,.02,e[(i+t)%5],{p:[s,1.25-r/2,0],r:[.08,0,0],sway:-.05,sway0:.05}),i%2===0)for(let a of[-1,1])n.box(.1,.12,.02,e[(i+t)%5],{p:[s+a*.16,1.17,0],r:[0,0,a*.5]})})},{oval:[.95,.25]});E("deco","sundial","\u0110\u1ED3ng h\u1ED3 m\u1EB7t tr\u1EDDi",.5,(n,t)=>{n.cyl(.2,.32,.7,"#c9beb8",{p:[0,.3,0],seg:14}),n.cyl(.46,.4,.1,"#ddd2c4",{p:[0,.7,0],seg:24}),N(12,(e,i)=>n.box(.08,.012,.02,mt,{p:[Math.cos(i)*.37,.757,Math.sin(i)*.37],r:[0,-i,0]})),n.add(De([[-.25,0],[.25,0],[-.25,.34]],.03),"#c9a24a",{p:[0,.75,0],r:[0,ut,0]})},{v:1});E("deco","stonelamp","\u0110\xE8n \u0111\xE1",.35,(n,t)=>{D(n,.5,.3,.5,"#a0989a",[0,.02,0]),n.cyl(.11,.15,.6,"#b8b0ae",{p:[0,.45,0],seg:10}),D(n,.46,.1,.46,"#a8a09e",[0,.78,0]),n.box(.26,.26,.26,"#ffcf7a",{p:[0,.96,0],glow:4});for(let e of[-.15,.15])for(let i of[-.15,.15])D(n,.06,.28,.06,"#a8a09e",[e,.96,i]);n.add(new Dt(.08,.48,.24,4),"#8f8789",{p:[0,1.2,0],r:[0,Q/4,0],top:"#b8b0ae"}),n.ball(.08,"#a8a09e",{p:[0,1.38,0],det:1})},{v:1,light:[0,1,.4]});E("deco","zen","V\u01B0\u1EDDn thi\u1EC1n",.9,(n,t)=>{D(n,1.8,.4,1.2,mt,[0,-.1,0]),n.box(1.65,.06,1.05,"#efe4d0",{p:[0,.09,0]}),N(6,e=>n.box(1.6,.015,.025,"#d8c8ac",{p:[0,.125,e*.17-.43]}));for(let[e,i,s]of[[-.45,.12,.22],[.35,-.18,.16],[.55,.2,.1]]){Ln(n,5+(e*9|0),e,.16,i,[s,s*.85,s],"#8f8789","#7dac48");for(let r of[1.35,1.7])n.add(Ht(s*r,.012,4,26),"#d8c8ac",{p:[e,.125,i],r:[ut,0,0]})}},{v:1,oval:[.95,.65]});E("deco","lionstone","S\u01B0 t\u1EED \u0111\xE1",.4,(n,t)=>{D(n,.6,.8,.8,"#a89c98",[0,.05,0]),n.add(It(.17,.3),"#d5ccc4",{p:[0,.72,-.05],r:[.5,0,0]}),n.ball(.22,"#d5ccc4",{p:[0,1.08,.1],det:2}),N(9,(e,i)=>n.ball(.09,"#c3b8ae",{p:[Math.cos(i)*.2,1.1+Math.sin(i)*.2,.02],det:1})),pe(n,0,1.12,.29,.08,.024),n.add(K(.1,10,6),"#d5ccc4",{p:[0,1.02,.28],s:[1.1,.7,.8]});for(let e of[-1,1])n.cyl(.06,.07,.36,"#d5ccc4",{p:[e*.12,.62,.2],seg:9});n.ball(.1,ne,{p:[.14,.53,.32],det:2})},{v:1});E("deco","obelisk","Bia \u0111\xE1",.4,(n,t)=>{D(n,.8,.6,.8,"#a89c98",[0,0,0]),n.add(new Dt(.17,.3,2.2,4),"#cfc4ba",{p:[0,1.4,0],r:[0,Q/4,0]}),n.add(gt(.17,.25,4),ne,{p:[0,2.62,0],r:[0,Q/4,0]})},{v:1});E("deco","heartart","T\u01B0\u1EE3ng tr\xE1i tim",.5,(n,t)=>{D(n,.7,.4,.4,"#c9beb8",[0,.05,0]),n.add(K0(1.1,.22),Y(t,"#ff4a6a","#ff9fc0","#ff7a4a","#c96fd8"),{p:[0,.85,-.11],glow:.8})});E("deco","torch","\u0110u\u1ED1c",.25,(n,t)=>{n.cyl(.04,.055,1.3,mt,{p:[0,.5,0],seg:7}),n.cyl(.11,.06,.2,Qt,{p:[0,1.2,0],seg:10}),n.add(gt(.1,.36,7),"#ff7a1f",{p:[0,1.46,0],top:"#ffd24d",glow:5,flat:!0}),n.add(gt(.06,.22,6),"#ffd24d",{p:[.03,1.42,.03],top:"#fff2a8",glow:5,flat:!0})},{v:1,light:[0,1.6,0]});E("deco","fishrack","Gi\xE0n ph\u01A1i c\xE1",.7,(n,t)=>{for(let e of[-1,1])for(let i of[-.25,.25])n.bar([e*.7,1.2,0],[e*.7,0,i],.035,mt);n.bar([-.75,1.2,0],[.75,1.2,0],.035,ae),N(6,e=>{let i=e*.23-.57;n.add(K(.08,10,8),Y(e,"#8fb8cc","#e8a07a","#a8b8c8"),{p:[i,.92,0],s:[.5,2.1,.9]}),n.add(gt(.07,.12,4),"#7fa0b8",{p:[i,.7,0],s:[.5,1,1]}),n.bar([i,1.08,0],[i,1.2,0],.008,"#d8c08a",{seg:4})})},{v:1,oval:[.8,.3]});E("deco","easel","Gi\xE1 v\u1EBD",.4,(n,t)=>{for(let i of[-.25,.25])n.bar([i*.4,1.3,0],[i*1.4,0,.15],.025,mt);n.bar([0,1.25,0],[0,0,-.35],.025,mt),n.push([0,.85,.12],[-.12,0,0]),D(n,.75,.6,.04,"#fffdf5",[0,0,0]);let e=Y(t,["#8fd0ff","#6fae3c","#ffd23f"],["#ffb08a","#3a6fa0","#ff6a4a"]);n.box(.67,.3,.01,e[0],{p:[0,.11,.025]}),n.box(.67,.22,.01,e[1],{p:[0,-.15,.025]}),n.add(new pi(.08,14),e[2],{p:[.16,.12,.035]}),n.pop()},{v:2});E("deco","piano","\u0110\xE0n piano",.6,(n,t)=>{let e=Y(t,"#1f2330","#f4f1ec","#6b3a24");n.add(De([[-.55,-.45],[.55,-.45],[.55,.1],[.2,.3],[-.1,.75],[-.55,.75]],.22),e,{p:[0,.5,0],r:[-ut,0,0]}),n.push([-.55,.74,-.1],[0,0,.7]),n.add(De([[0,-.45],[1.05,-.45],[1.05,.1],[.7,.3],[.4,.7],[0,.7]],.03),e,{r:[-ut,0,0]}),n.pop(),n.box(1,.05,.18,"#ffffff",{p:[0,.6,.5]}),N(7,i=>n.box(.05,.04,.1,"#1f2330",{p:[i*.14-.42,.64,.46]}));for(let[i,s]of[[-.45,.35],[.45,.35],[-.4,-.6]])n.cyl(.035,.03,.5,e,{p:[i,.25,s],seg:8});D(n,.55,.08,.24,"#3a2a20",[0,.34,.85]);for(let i of[-.22,.22])n.cyl(.02,.02,.32,"#3a2a20",{p:[i,.16,.85],seg:5})},{v:3});E("deco","kite","Di\u1EC1u",.5,(n,t)=>{let e=Y(t,["#e2463a","#ffd34f"],["#3f8fc4","#ffffff"],["#8a63d2","#ff9fc0"],["#4fb08a","#ffb42e"]);n.push([0,0,0],[-.5,0,.15]),n.add(De([[0,.75],[.5,.1],[0,0]],.02),e[0]),n.add(De([[0,.75],[0,0],[-.5,.1]],.02),e[1]),n.add(De([[0,.02],[.5,.1],[0,-.8]],.02),e[1]),n.add(De([[0,.02],[0,-.8],[-.5,.1]],.02),e[0]),N(5,i=>n.box(.16,.07,.02,e[i%2],{p:[Math.sin(i*1.3)*.1,-.95-i*.2,0],r:[0,0,i],sway0:.08*i})),n.pop()},{float:.3,lift:3,water:!0});E("deco","bookcase","K\u1EC7 s\xE1ch ngo\xE0i tr\u1EDDi",.4,(n,t)=>{n.cyl(.06,.07,.8,mt,{p:[0,.3,0],seg:8}),D(n,.85,.75,.4,Y(t,"#3f7fb5","#c94b5a","#4f9070"),[0,1,0]),n.box(.72,.62,.02,"#fff0d0",{p:[0,1,.2],glow:1});for(let i=0;i<2;i++)N(8,s=>n.box(.07,.2+s%3*.03,.06,Bn[(s+i*2)%5],{p:[s*.085-.3,.82+i*.31,.215]}));let e=ei(n,.95,.45,.2,1.38,ae,.06);Ii(n,e,.95,1.38,Ge)},{v:3});E("deco","waterwheel","Gu\u1ED3ng n\u01B0\u1EDBc",.9,(n,t)=>{for(let e of[-.35,.35])for(let i of[-1,1])n.bar([0,1.05,e],[i*.5,-.4,e],.055,mt);n.bar([0,1.05,-.42],[0,1.05,.42],.06,Yn)},{v:1,water:!0,part:{off:[0,1.05,0],sp:.8,f:n=>{for(let t of[-.22,.22])n.add(Ht(.85,.045,6,28),ae,{p:[0,0,t]}),N(4,(e,i)=>n.bar([Math.cos(i/2)*.85,Math.sin(i/2)*.85,t],[-Math.cos(i/2)*.85,-Math.sin(i/2)*.85,t],.03,mt));N(12,(t,e)=>n.box(.2,.04,.46,Ge,{p:[Math.cos(e)*.88,Math.sin(e)*.88,0],r:[0,0,e]}))}}});E("deco","lampstring","D\xE2y \u0111\xE8n trang tr\xED",.8,(n,t)=>{for(let i of[-1,1])n.cyl(.035,.045,2.2,mt,{p:[i*1.2,.9,0],seg:7});let e=i=>1.95-Math.sin(i*Q)*.35;N(12,i=>{n.bar([i/12*2.4-1.2,e(i/12),0],[(i+1)/12*2.4-1.2,e((i+1)/12),0],.01,"#4a3a30",{seg:4}),i&&n.ball(.065,t%2?["#ff6a5a","#ffd24d","#5fe08a","#5fb8ff"][i%4]:"#ffd98a",{p:[i/12*2.4-1.2,e(i/12)-.08,0],det:1,glow:6})})},{v:2,oval:[1.3,.2],light:[0,1.5,.2]});E("fun","ferris","V\xF2ng quay m\u1EB7t tr\u1EDDi",1.7,(n,t)=>{wn(n,2.4,1.3,"#b8b4b8");for(let e of[-.45,.45])for(let i of[-1,1])n.bar([0,2.7,e],[i*1,.1,e],.08,Y(t,"#e8ecf4","#ffd34f"));n.bar([0,2.7,-.55],[0,2.7,.55],.1,Qt),D(n,.7,.5,.5,ie,[.75,.4,.75])},{v:2,oval:[1.5,.8],light:[0,2.7,1],part:{off:[0,2.7,0],sp:.35,f:n=>{for(let t of[-.28,.28]){for(let e of[2,1.2])n.add(Ht(e,.035,6,40),e>1.5?"#ff7a8a":"#ffffff",{p:[0,0,t]});N(10,(e,i)=>n.bar([0,0,t],[Math.cos(i)*2,Math.sin(i)*2,t],.02,"#ffffff",{seg:5})),N(20,(e,i)=>n.ball(.045,["#ffd24d","#7fe0ff","#ff9fc0"][e%3],{p:[Math.cos(i)*2,Math.sin(i)*2,t+Math.sign(t)*.05],det:1,glow:6}))}N(10,(t,e)=>n.add(K(.25,14,10),["#ff6a5a","#ffd24d","#5fc88a","#5fa8ff","#c98aff"][t%5],{p:[Math.cos(e)*2,Math.sin(e)*2,0]})),n.ball(.22,ne,{det:2,s:[1,1,1.6]})}}});E("fun","carousel","V\xF2ng ng\u1EF1a g\u1ED7",1.4,(n,t)=>{ki(n,1.4,"#d8cec8"),n.cyl(1.3,1.3,.1,"#ffd9a0",{p:[0,.18,0],seg:30}),n.cyl(.28,.28,1.8,je,{p:[0,1,0],seg:16}),N(12,(e,i)=>n.add(new Un(1.45,.75,3,1,!1,i,Q/6),e%2?je:Y(t,ie,ve,"#d05a98","#4fb08a"),{p:[0,2.25,0]})),N(12,(e,i)=>n.ball(.05,"#ffe08a",{p:[Math.cos(i)*1.4,1.86,Math.sin(i)*1.4],det:1,glow:6})),n.ball(.12,ne,{p:[0,2.68,0],det:2})},{light:[0,1.4,1.3],part:{off:[0,.22,0],ax:"y",sp:.7,f:n=>N(6,(t,e)=>{n.push([Math.cos(e)*.92,t%2*.16,Math.sin(e)*.92],[0,-e,0]),n.cyl(.02,.02,1.65,ne,{p:[0,.8-t%2*.16,0],seg:6});let i=["#ffffff","#ffc4c9","#c8e0ff"][t%3];n.push([0,.1,0],[0,0,0],.9),Sn(n,i,{l:.3,r:.1,y:.42,lr:.025}),n.add(It(.06,.16),i,{p:[0,.58,.24],r:[.5,0,0]}),n.add(It(.055,.1),i,{p:[0,.68,.35],r:[1.3,0,0]}),n.box(.16,.06,.2,["#e2463a","#8a63d2","#ffb42e"][t%3],{p:[0,.55,0]}),n.pop(),n.pop()})}});E("fun","slide","C\u1EA7u tr\u01B0\u1EE3t",.9,(n,t)=>{let e=Y(t,ie,ve,"#ffb42e","#4fb08a");for(let s of[-.75,-.25])for(let r of[-.25,.25])n.cyl(.04,.04,1.4,"#f4f1ec",{p:[s,.6,r],seg:7});D(n,.6,.07,.6,Ge,[-.5,1.1,0]);let i=[-.22,1.13];N(8,s=>{let r=(s+1)/8,a=[-.22+r*1.3,1.13-Math.sin(Math.min(1,r*1.12)*ut)*1],o=[(i[0]+a[0])/2,(i[1]+a[1])/2],l=Math.hypot(a[0]-i[0],a[1]-i[1]);n.box(l*1.1,.04,.46,e,{p:[...o,0],r:[0,0,Math.atan2(a[1]-i[1],a[0]-i[0])]});for(let c of[-1,1])n.box(l*1.1,.14,.04,e,{p:[o[0],o[1]+.06,c*.24],r:[0,0,Math.atan2(a[1]-i[1],a[0]-i[0])]});i=a}),N(5,s=>n.bar([-.85-(4-s)*.04,.2+s*.2,-.2],[-.85-(4-s)*.04,.2+s*.2,.2],.02,"#ffd34f"));for(let s of[-.2,.2])n.bar([-1.05,0,s],[-.8,1.45,s],.025,"#ffd34f")},{oval:[1.05,.4]});E("fun","seesaw","B\u1EADp b\xEAnh",.8,(n,t)=>{n.add(gt(.24,.42,4),Qt,{p:[0,.18,0],r:[0,Q/4,0]}),n.push([0,.42,0],[0,0,.16]),D(n,1.9,.07,.24,Y(t,"#ffb42e","#4fb08a","#ff8f9c",ve),[0,0,0]);for(let e of[-1,1])n.bar([e*.62,.02,-.12],[e*.62,.24,-.12],.02,Qt),n.bar([e*.62,.02,.12],[e*.62,.24,.12],.02,Qt),n.bar([e*.62,.24,-.14],[e*.62,.24,.14],.024,ie);n.pop()},{oval:[1,.25]});E("fun","sandbox","H\u1ED1 c\xE1t",.8,(n,t)=>{n.cyl(.74,.74,.5,"#f0d49a",{p:[0,-.13,0],seg:6}),N(6,(e,i)=>{let s=i+Q/3;n.bar([Math.sin(i)*.78,.1,Math.cos(i)*.78],[Math.sin(s)*.78,.1,Math.cos(s)*.78],.07,["#e2463a","#ffb42e","#4fb08a","#3f8fc4","#ff9fc0","#8a63d2"][e],{square:!0})}),n.cyl(.09,.13,.2,"#e8c888",{p:[-.25,.2,0],seg:12}),n.cyl(.06,.09,.16,"#e8c888",{p:[-.25,.38,0],seg:12}),n.cyl(.09,.13,.2,"#e8c888",{p:[0,.2,-.2],seg:12}),n.cyl(.1,.08,.15,ie,{p:[.3,.2,.15],seg:12}),n.add(K(.07,8,5),ve,{p:[.1,.14,.35],s:[.8,.3,1.2]}),n.bar([.1,.16,.28],[.02,.3,.1],.014,ve)},{v:1});E("fun","trampoline","B\u1EA1t nh\xFAn",.7,(n,t)=>{N(6,(e,i)=>n.cyl(.025,.025,.4,Qt,{p:[Math.cos(i)*.62,.18,Math.sin(i)*.62],seg:6})),n.add(Ht(.66,.06,8,28),Y(t,ve,ie,"#4fb08a"),{p:[0,.38,0],r:[ut,0,0]}),n.cyl(.62,.62,.02,"#2a3044",{p:[0,.38,0],seg:28})},{v:3});E("fun","goal","Khung th\xE0nh",.8,(n,t)=>{for(let e of[-1,1])n.cyl(.035,.035,1,"#ffffff",{p:[e*.8,.45,.25],seg:7}),n.bar([e*.8,.93,.25],[e*.8,0,-.35],.02,"#ffffff");n.bar([-.8,.95,.25],[.8,.95,.25],.035,"#ffffff"),N(9,e=>n.bar([e*.2-.8,.93,.24],[e*.2-.8,0,-.34],.006,"#e8ecf4",{seg:4})),N(5,e=>{let i=e/5;n.bar([-.8,.93*(1-i),.25-i*.6],[.8,.93*(1-i),.25-i*.6],.006,"#e8ecf4",{seg:4})}),n.ball(.13,"#ffffff",{p:[.25,.12,.6],det:2}),N(5,(e,i)=>n.ball(.04,"#22242e",{p:[.25+Math.cos(i)*.1,.14+Math.sin(i)*.08,.68],det:1}))},{v:1,oval:[.9,.45]});E("fun","hoop","C\u1ED9t b\xF3ng r\u1ED5",.4,(n,t)=>{D(n,.5,.16,.5,Qt,[0,.04,-.3]),n.cyl(.045,.055,1.9,Qt,{p:[0,.95,-.3],seg:8}),n.bar([0,1.8,-.3],[0,1.95,0],.035,Qt),D(n,.95,.62,.05,"#ffffff",[0,2.05,.02]),n.box(.38,.28,.01,ie,{p:[0,1.98,.05]}),n.box(.31,.21,.012,"#ffffff",{p:[0,1.98,.052]}),n.add(Ht(.17,.018,6,18),"#ff7a2e",{p:[0,1.82,.24],r:[ut,0,0]}),N(8,(e,i)=>n.bar([Math.cos(i)*.17,1.82,.24+Math.sin(i)*.17],[Math.cos(i)*.1,1.6,.24+Math.sin(i)*.1],.006,"#ffffff",{seg:4})),n.ball(.12,"#e8762a",{p:[.42,.11,.3],det:2})},{v:1});E("fun","circus","R\u1EA1p xi\u1EBFc",1.7,(n,t)=>{let e=Y(t,ie,ve,"#8a63d2","#4fb08a");ki(n,1.55,"#b8a888"),N(16,(i,s)=>{n.add(new Dt(1.5,1.5,1,2,1,!0,s,Q/8),i%2?je:e,{p:[0,.62,0]}),n.add(new Dt(.12,1.65,1.25,2,1,!0,s,Q/8),i%2?je:e,{p:[0,1.72,0]})}),n.add(gt(.16,.3,12),ne,{p:[0,2.45,0]}),n.cyl(.015,.015,.7,Qt,{p:[0,2.7,0],seg:5}),n.box(.4,.22,.015,ne,{p:[.2,2.95,0]}),n.add(De([[-.4,0],[.4,0],[0,.9]],.06),"#3a1f28",{p:[0,.12,1.48]}),N(16,(i,s)=>n.ball(.05,"#ffe08a",{p:[Math.sin(s)*1.62,1.08,Math.cos(s)*1.62],det:1,glow:6}))},{light:[0,1,2.1]});E("fun","stage","S\xE2n kh\u1EA5u",1.4,(n,t)=>{D(n,2.6,.9,1.6,"#3a3044",[0,-.05,0]),n.box(2.5,.04,1.5,Ge,{p:[0,.41,0]});for(let e of[-1,1])D(n,.1,2,.1,Qt,[e*1.2,1.35,-.6]),D(n,.35,.75,.32,"#22242e",[e*1,.8,.45]),tn(n,.12,.02,"#5a6072",[e*1,.95,.62]),tn(n,.09,.02,"#5a6072",[e*1,.65,.62]);D(n,2.6,.12,.14,Qt,[0,2.35,-.6]),n.box(2.3,1.7,.04,Y(t,"#8a2f4a","#2f3f8a","#2f6a5a"),{p:[0,1.4,-.68]}),N(5,e=>n.ball(.085,["#ff5a8a","#5fd0ff","#ffd24d","#8aff9a","#c98aff"][e],{p:[e*.5-1,2.22,-.5],det:2,glow:7})),n.cyl(.012,.012,.7,"#c8ced8",{p:[0,.77,.3],seg:5}),n.ball(.045,"#22242e",{p:[0,1.14,.31],det:1})},{v:3,oval:[1.45,.95],light:[0,1.6,.5]});E("fun","pool","H\u1ED3 b\u01A1i",1.5,(n,t)=>{n.add(Jt(2.9,.6,1.8,.05),"#e8dcc8",{p:[0,-.2,0],top:"#f6eee0"}),n.box(2.4,.02,1.3,"#3fc0dc",{p:[0,.105,0],glow:.5});for(let e of[-.32,.32])n.box(2.3,.01,.035,"#c8f4ff",{p:[0,.12,e],glow:.4});for(let e of[-.12,.12])n.add(Ht(.14,.02,6,14,Q),"#d5dae6",{p:[1.22,.12,e]});n.push([-.5,.16,.2]),N(8,e=>n.add(new jn(.2,.065,8,6,Q/4),e%2?"#ffffff":Y(t,"#ff5a6a","#ffb42e","#5fb8ff"),{r:[ut,0,e*Q/4]})),n.pop(),D(n,.7,.06,.3,"#8fc0d8",[-1.3,.4,0]),D(n,.1,.35,.25,Xr,[-1.4,.22,0])},{v:3,oval:[1.5,.95]});E("fun","chess","B\xE0n c\u1EDD",.55,(n,t)=>{n.cyl(.12,.2,.5,"#b8aca6",{p:[0,.22,0],seg:12}),D(n,.8,.07,.8,mt,[0,.5,0]);for(let e=0;e<8;e++)for(let i=0;i<8;i++)n.box(.085,.015,.085,(e+i)%2?"#5b3a24":"#f4e4c4",{p:[e*.085-.2975,.54,i*.085-.2975]});for(let[e,i,s]of[[-2,-3,0],[1,-3,0],[2,-2,0],[-1,2,1],[0,3,1],[3,3,1]])n.cyl(.018,.032,.1,s?"#fffaf0":"#2a2530",{p:[e*.085+.04,.6,i*.085+.04],seg:8}),n.ball(.025,s?"#fffaf0":"#2a2530",{p:[e*.085+.04,.66,i*.085+.04],det:1});for(let e of[-1,1])n.cyl(.17,.15,.32,"#c3b8b4",{p:[0,.15,e*.68],seg:12})},{v:1});E("fun","target","Bia b\u1EAFn cung",.4,(n,t)=>{for(let e of[-.3,.3])n.bar([0,1.3,-.08],[e,0,.1],.03,mt);n.bar([0,1.3,-.08],[0,0,-.45],.03,mt),n.push([0,.85,.1],[-.12,0,0]),[["#f4f1ec",.42],["#2a2f3d",.34],["#3f8fc4",.26],["#e2463a",.18],["#ffd23f",.09]].forEach(([e,i],s)=>tn(n,i,.06+s*.012,e,[0,0,0])),n.bar([.08,.05,.05],[.14,.1,.5],.01,ae,{seg:4}),n.box(.05,.05,.1,ie,{p:[.145,.105,.5]}),n.pop()},{v:1});E("fun","bouncy","Nh\xE0 h\u01A1i",1.2,(n,t)=>{let e=Y(t,["#ff6a7a","#ffd34f","#5fb8ff"],["#8a63d2","#ff9fc0","#8fe0b0"]);D(n,1.9,.4,1.6,e[0],[0,.14,0],{q:.18});for(let i of[-.8,.8])for(let s of[-.65,.65])n.add(It(.17,1.1),e[1],{p:[i,.85,s]}),n.add(gt(.24,.4,12),e[2],{p:[i,1.7,s]});for(let i of[-.8,.8])n.add(It(.12,1),e[2],{p:[i,.55,0],r:[ut,0,0]});n.add(It(.12,1.3),e[2],{p:[0,.55,-.65],r:[0,0,ut]}),n.add(It(.14,1.3),e[0],{p:[0,1.4,.65],r:[0,0,ut]})},{v:2});E("fun","golf","L\u1ED7 golf mini",.7,(n,t)=>{n.add(Jt(1.6,.4,.8,.15),ae,{p:[0,-.1,0]}),n.add(Jt(1.48,.03,.68,.01),"#5fc06a",{p:[0,.1,0]}),n.cyl(.06,.06,.02,"#1d2230",{p:[.5,.115,0],seg:12}),n.cyl(.012,.012,.8,"#ffffff",{p:[.5,.5,0],seg:5}),n.add(De([[0,0],[.3,.1],[0,.2]],.01),ie,{p:[.5,.7,0]}),n.ball(.04,"#ffffff",{p:[-.4,.15,.1],det:1}),n.add(new Dt(.16,.16,.1,14,1,!1,0,Q),"#ffb42e",{p:[.05,.12,0],r:[0,0,0],s:[1,1,1]})},{v:1,oval:[.85,.45]});E("fun","ball","B\xF3ng b\xE3i bi\u1EC3n",.25,(n,t)=>{N(6,(e,i)=>n.add(new Ye(.24,5,12,i,Q/3+.01),e%2?"#ffffff":[ie,"#ffd34f",ve][(e/2+t)%3],{p:[0,.23,0],r:[.4,0,.3]}))},{v:3,water:!0,bob:!0});E("fest","lion","\u0110\u1EA7u l\xE2n",.5,(n,t)=>{let e=Y(t,ie,"#ffb42e","#4fb08a","#ff7fb0");n.add(K(.42),e,{p:[0,.62,0],s:[1.1,.9,1]});for(let i of[-1,1])n.ball(.13,"#ffffff",{p:[i*.2,.78,.32],det:2}),n.ball(.07,"#1d2230",{p:[i*.2,.78,.43],det:1}),n.add(gt(.09,.24,8),ne,{p:[i*.36,1,-.05],r:[0,0,-i*.5]}),n.add(Ht(.15,.03,5,14),ne,{p:[i*.2,.78,.36]});n.box(.62,.1,.3,"#ffffff",{p:[0,.48,.34]}),n.box(.66,.08,.34,e,{p:[0,.36,.36]}),n.add(gt(.07,.2,8),ne,{p:[0,1.08,.1]}),N(11,i=>n.ball(.05,"#fff6ea",{p:[i*.075-.375,.55,.5-Math.abs(i-5)*.025],det:1})),n.add(It(.3,.5),ne,{p:[0,.42,-.6],r:[ut,0,0]}),N(4,i=>n.add(Ht(.31,.03,5,20),e,{p:[0,.42,-.4-i*.16]}));for(let i of[-1,1])for(let s of[-.75,-.1])n.cyl(.07,.08,.3,"#ffe08a",{p:[i*.17,.12,s],seg:8})});E("fest","neu","C\xE2y n\xEAu ng\xE0y T\u1EBFt",.4,(n,t)=>{Fe(n,[[0,-.1,0],[.02,1.4,0],[.12,2.7,0],[.4,3.6,0],[.75,3.9,0]],.05,.02,"#94c04c",{sw:.1}),N(7,e=>n.add(K(.18,6,4),"#5f9f36",{p:[.35+e*.07,3.55+e%3*.12,(e%2-.5)*.24],s:[1.1,.1,.3],r:[0,e,.3],sway0:.1})),n.box(.2,.9,.02,"#e2382c",{p:[.55,3.2,0],sway:-.08,sway0:.1}),n.ball(.12,"#e2382c",{p:[.76,3.65,0],det:2,glow:3}),N(4,(e,i)=>n.box(.1,.1,.02,ne,{p:[Math.cos(i)*.12+.1,2.4-e*.18,.06]}))},{v:1,light:[.7,3.5,.1]});E("fest","banhchung","B\xE1nh ch\u01B0ng, d\u01B0a h\u1EA5u",.45,(n,t)=>{D(n,1,.1,.7,"#b8321f",[0,.26,0]);for(let i of[-.4,.4])for(let s of[-.25,.25])D(n,.07,.26,.07,"#8a2618",[i,.1,s]);let e=(i,s,r,a)=>{n.push([i,s,r],[0,a,0]),D(n,.27,.13,.27,"#3f7a34",[0,0,0]),n.box(.28,.135,.03,"#e8d8a0"),n.box(.03,.135,.28,"#e8d8a0"),n.pop()};e(-.28,.38,-.08,0),e(-.02,.38,-.1,.1),e(-.15,.51,-.08,.3),n.ball(.17,"#3f8a3a",{p:[.32,.47,0],det:2}),n.box(.16,.16,.01,"#e2382c",{p:[.32,.47,.17],r:[0,0,.785]});for(let i of[-.3,.1])n.cyl(.03,.04,.16,"#e2382c",{p:[i,.39,.22],seg:8,glow:1})},{v:1});E("fest","fruit","M\xE2m ng\u0169 qu\u1EA3",.35,(n,t)=>{n.cyl(.14,.22,.28,ne,{p:[0,.12,0],seg:16}),n.cyl(.4,.3,.08,"#c9a24a",{p:[0,.28,0],seg:22}),N(6,(e,i)=>n.add(Ht(.18,.045,6,8,1.9),"#9ccc3a",{p:[Math.cos(i)*.1,.4,Math.sin(i)*.1-.05],r:[0,-i,.8]})),N(7,(e,i)=>n.ball(.095,["#ff9a1f","#e8364a","#ffd23f"][e%3],{p:[Math.cos(i)*.24,.4,Math.sin(i)*.24],det:2})),n.ball(.15,"#e8c03a",{p:[0,.56,0],det:2}),n.add(K(.1,10,8),"#e85a8a",{p:[.13,.56,.12],s:[.8,1.3,.8]})},{v:1});E("fest","cracker","D\xE2y ph\xE1o \u0111\u1ECF",.3,(n,t)=>{n.cyl(.04,.05,1.9,mt,{p:[0,.8,0],seg:7}),n.bar([0,1.65,0],[.42,1.65,0],.03,mt),N(9,e=>{for(let i of[-1,1])n.add(new Dt(.04,.04,.16,8),"#e2382c",{p:[.38+i*.07,1.5-e*.13,0],r:[0,0,i*.7]})}),n.cyl(.05,.05,.1,ne,{p:[.38,1.6,0],seg:8}),n.cyl(.015,.05,.2,ne,{p:[.38,.28,0],seg:8})},{v:1});E("fest","starlan","\u0110\xE8n \xF4ng sao",.35,(n,t)=>{n.bar([0,-.1,0],[0,1.3,0],.025,"#c9a24a"),n.add(ws(.46,.2,5,.08),Y(t,"#ff4a3a","#ffb42e","#4fc0ff","#8ae05a"),{p:[0,1.55,-.04],glow:3}),n.add(Ht(.47,.02,5,32),ne,{p:[0,1.55,0]}),n.add(ws(.2,.09,5,.1),"#fff0a0",{p:[0,1.55,-.05],glow:4})},{light:[0,1.5,.3]});E("fest","jack","B\xED ng\xF4 ma qu\xE1i",.35,(n,t)=>{N(8,(e,i)=>n.add(K(.24,12,10),"#ee7a22",{p:[Math.cos(i)*.13,.27,Math.sin(i)*.13],s:[.75,1,.75],top:"#ff9c3f"})),n.cyl(.03,.05,.16,"#5f8f35",{p:[0,.56,0],r:[0,0,.2],seg:6});for(let e of[-1,1])n.add(De([[-.06,0],[.06,0],[0,.1]],.03),"#ffd23f",{p:[e*.12,.32,.28],glow:6});n.add(De([[-.17,.05],[-.09,.02],[-.05,.06],[0,.01],[.05,.06],[.09,.02],[.17,.05],[.08,-.07],[-.08,-.07]],.03),"#ffd23f",{p:[0,.2,.29],glow:6})},{v:1,light:[0,.5,.6]});E("fest","ghost","Con ma nh\u1ECF",.3,(n,t)=>{n.add(It(.24,.3),"#fbfbff",{p:[0,.48,0],glow:.6}),N(6,(e,i)=>n.ball(.1,"#fbfbff",{p:[Math.cos(i)*.15,.17,Math.sin(i)*.15],det:2,glow:.6})),pe(n,0,.62,.22,.08,.04),n.add(K(.045,8,6),"#1d2230",{p:[0,.49,.235],s:[1,1.3,.4]});for(let e of[-1,1])n.ball(.03,"#ffb7c5",{p:[e*.14,.54,.19],det:1}),n.add(It(.06,.1),"#fbfbff",{p:[e*.26,.48,.06],r:[0,0,e*1],glow:.6})},{v:1,float:.12,lift:.2,water:!0});E("fest","ginger","Nh\xE0 b\xE1nh g\u1EEBng",.9,(n,t)=>{wn(n,1.6,1.4,"#fff6f0"),D(n,1.3,.85,1.1,"#b8703a",[0,.55,0]);let e=ei(n,1.3,1.1,.7,.97,"#8a4a24",.16);Ii(n,e,1.3,.97,"#b8703a");for(let i of[-1,1])N(8,s=>n.ball(.065,["#ff5a6a","#ffd34f","#5fd08a","#ffffff"][s%4],{p:[s*.2-.7,1.12,i*.72],det:1}));N(9,i=>n.ball(.06,"#ffffff",{p:[i*.2-.8,1.76,0],det:1})),vn(n,0,.12,.56,.34,.62,"#e2463a");for(let i of[-.42,.42])In(n,i,.62,.56,.2,.22),n.add(It(.035,.7),"#ffffff",{p:[i*1.75,.4,.62]}),N(4,s=>n.add(Ht(.036,.015,4,10),ie,{p:[i*1.75,.12+s*.17,.62],r:[ut+.5,0,0]}))},{v:1,light:[0,.8,1.2]});E("fest","candy","K\u1EB9o g\u1EADy",.3,(n,t)=>{let e=Y(t,"#e2382c","#3fa85a","#ff7fb0"),i=[[0,-.1,0],[0,.3,0],[0,.7,0],[0,1.1,0]];for(let s=0;s<=6;s++){let r=Q-s/6*Q;i.push([.22+Math.cos(r)*.22,1.15+Math.sin(r)*.24,0])}for(let s=1;s<i.length;s++){let r=s<4?4:1;for(let a=0;a<r;a++){let o=l=>i[s-1].map((c,h)=>Zt(c,i[s][h],l));n.bar(o(a/r),o((a+1)/r),.075,(a+s)%2?e:"#ffffff",{seg:10})}}n.ball(.074,"#ffffff",{p:i[i.length-1],det:2})},{v:3});E("fest","sleigh","Xe tr\u01B0\u1EE3t tuy\u1EBFt",.8,(n,t)=>{let e=Y(t,"#c8281f","#2f7a4a");for(let i of[-.3,.3]){n.bar([-.7,.06,i],[.6,.06,i],.03,ne),n.add(Ht(.18,.03,6,12,2.2),ne,{p:[.6,.24,i],r:[0,0,-ut]});for(let s of[-.4,.25])n.bar([s,.06,i],[s,.28,i],.025,ne)}n.add(De([[-.75,0],[.55,0],[.75,.32],[.45,.18],[-.2,.2],[-.5,.75],[-.85,.8]],.62),e,{p:[0,.26,-.31]}),n.box(.4,.1,.54,"#fff6ea",{p:[-.3,.5,0]}),n.ball(.32,"#a8713f",{p:[-.62,.95,0],det:2});for(let[i,s,r,a]of[[-.5,1.22,.1,"#5fb8ff"],[-.75,1.2,-.1,"#ffd24d"]])D(n,.2,.2,.2,a,[i,s,r])},{v:2,oval:[.95,.4]});E("fest","reindeer","Tu\u1EA7n l\u1ED9c",.4,(n,t)=>{Sn(n,"#a8713f",{l:.42,r:.15,y:.5,lr:.035,belly:"#e8cfa8"}),n.add(It(.075,.24),"#a8713f",{p:[0,.74,.32],r:[.5,0,0]}),n.add(K(.12),"#b98253",{p:[0,.94,.44],s:[.9,.85,1.3]}),n.ball(.045,"#ff3a3a",{p:[0,.93,.6],det:1,glow:5}),pe(n,0,.99,.52,.07,.018);for(let e of[-1,1])n.bar([e*.06,1.02,.4],[e*.2,1.28,.34],.018,"#7a5434"),n.bar([e*.14,1.17,.37],[e*.26,1.18,.42],.014,"#7a5434"),n.bar([e*.2,1.28,.34],[e*.16,1.42,.36],.014,"#7a5434");n.add(Ht(.11,.025,5,16),"#e2382c",{p:[0,.72,.3],r:[1.1,0,0]})},{...Ee,v:1});E("fest","cake","B\xE1nh sinh nh\u1EADt",.55,(n,t)=>{let e=Y(t,"#ffb3c7","#fff0dc","#8a5a3a","#b8e0f5");n.cyl(.6,.6,.06,"#ffffff",{p:[0,.05,0],seg:28}),N(3,i=>{let s=.5-i*.14;n.cyl(s,s,.3,i%2?"#ffffff":e,{p:[0,.22+i*.3,0],seg:26}),N(Math.round(s*24),(r,a)=>n.ball(.045,i%2?e:"#ffffff",{p:[Math.cos(a)*s,.37+i*.3,Math.sin(a)*s],det:1}))}),N(5,(i,s)=>{n.cyl(.018,.018,.18,Bn[i],{p:[Math.cos(s)*.12,1.06,Math.sin(s)*.12],seg:6}),n.add(gt(.022,.07,6),"#ffd24d",{p:[Math.cos(s)*.12,1.19,Math.sin(s)*.12],glow:7})})},{light:[0,1.4,0]});E("fest","heartarch","C\u1ED5ng c\u01B0\u1EDBi",.9,(n,t)=>{let e=Ut(t+2),i=Y(t,["#ffc4d5","#ffffff"],["#ffffff","#ffe8b0"],["#d5b8ff","#ffffff"]);for(let s of[-1,1])D(n,.08,2.1,.08,"#ffffff",[s*.8,.85,0]);D(n,1.8,.08,.08,"#ffffff",[0,1.9,0]),N(44,s=>{let r=s/43,a=r<.3?-.8:r>.7?.8:(r-.5)*4,o=r<.3?.2+r/.3*1.7:r>.7?.2+(1-r)/.3*1.7:1.92;n.ball(.09+e()*.06,s%4===0?"#7db548":i[s%2],{p:[a+(e()-.5)*.14,o+(e()-.5)*.12,(e()-.5)*.2],det:1})}),n.add(K0(.6,.06),"#ff5a7a",{p:[0,1.5,0],glow:1.5});for(let s of[-1,1])n.box(.3,1.4,.02,"#fffafc",{p:[s*.62,1.15,-.06],r:[0,0,s*.12],sway:-.05,sway0:.05})},{v:3});E("fest","fwbox","D\xE0n ph\xE1o hoa",.4,(n,t)=>{D(n,.7,.3,.5,ie,[0,.15,0]),n.box(.72,.06,.52,ne,{p:[0,.2,0]});for(let e=0;e<4;e++)for(let i=0;i<2;i++)n.cyl(.06,.06,.3,Bn[(e+i)%5],{p:[e*.16-.24,.4,i*.2-.1],seg:9}),n.add(gt(.07,.12,9),["#ffd34f","#5fb8ff"][(e+i)%2],{p:[e*.16-.24,.6,i*.2-.1]})},{v:1,spark:!0});E("fest","skylan","\u0110\xE8n tr\u1EDDi",.3,(n,t)=>{let e=Y(t,"#ffb84a","#ff8f5a","#ffd98a");n.cyl(.24,.17,.5,e,{p:[0,0,0],seg:16,glow:3.5,top:"#fff0c8"}),n.add(Mi(.24),e,{p:[0,.25,0],s:[1,.5,1],glow:2.5}),n.ball(.05,"#fff2a8",{p:[0,-.26,0],det:1,glow:8})},{v:3,float:.35,lift:2.8,water:!0,light:[0,0,0]});E("nature","rock","T\u1EA3ng \u0111\xE1",.45,(n,t)=>{Ln(n,t*7+3,0,.15,0,[.55,.48,.5]),Ln(n,t+30,.5,.05,.15,[.24,.2,.22])});E("nature","boulder","\u0110\xE1 l\u1EDBn",.9,(n,t)=>{Ln(n,t*5+8,0,.35,0,[1.1,.95,.95],"#b09f92"),Ln(n,t+40,-.85,.1,.4,[.5,.42,.45],"#9b8f8c"),Ln(n,t+50,.8,.05,.45,[.38,.33,.35])});E("nature","cliff","V\xE1ch \u0111\xE1",1,(n,t)=>{Ln(n,t*3+21,0,.7,0,[.95,1.6,.8],"#a8998f"),Ln(n,t+60,.8,.3,.1,[.6,1.1,.6],"#b8a596"),Ln(n,t+70,-.75,.2,.15,[.65,.85,.6],"#9b8f8c")});E("nature","arch","V\xF2m \u0111\xE1",1.3,(n,t)=>{N(9,e=>{let i=e/8*Q;Ln(n,e+t*9+80,Math.cos(i)*1.15,Math.sin(i)*1.55-.1,0,[.5,.46,.5],e%2?"#b09f92":"#a08f88",e>2&&e<6?"#7dac48":null)})},{water:!0,oval:[1.5,.5]});E("nature","crystal","Pha l\xEA",.5,(n,t)=>{let e=[["#7a5fe8","#d0c0ff"],["#2fa8e0","#c0f0ff"],["#e85fa8","#ffd0ea"],["#3fc88a","#c8ffe0"]][t];N(7,(i,s)=>{let r=i?.5+i*5%4*.13:1.25,a=i?Math.cos(s)*.26:0,o=i?Math.sin(s)*.26:0;n.push([a,0,o],[Math.sin(s)*.35*(i?1:0),0,-Math.cos(s)*.35*(i?1:0)]),n.add(new Dt(.11,.13,r,6),e[0],{p:[0,r/2-.1,0],top:e[1],glow:1.3,flat:!0}),n.add(gt(.11,.2,6),e[1],{p:[0,r,0],glow:1.5,flat:!0}),n.pop()}),Ln(n,91,.1,0,.15,[.4,.16,.35],"#8b7f8c",null)});E("nature","driftwood","Kh\xFAc g\u1ED7",.5,(n,t)=>{n.add(new Dt(.16,.2,1.3,12),"#8a6a4c",{p:[0,.16,0],r:[0,0,Q/2],var:.05});for(let e of[-1,1])n.add(new Dt(e>0?.13:.17,e>0?.13:.17,.02,12),"#e0c094",{p:[e*.655,.16,0],r:[0,0,Q/2]});n.bar([.2,.25,0],[.35,.6,.1],.05,"#8a6a4c"),n.add(K(.12,8,6),"#7dac48",{p:[-.2,.33,0],s:[1.8,.4,1]})},{oval:[.7,.25]});E("nature","star","Sao bi\u1EC3n v\xE0 v\u1ECF \u1ED1c",.3,(n,t)=>{n.push([-.12,.05,0],[0,t,0],.9),N(5,(e,i)=>{n.push([0,0,0],[0,i,0]),n.add(gt(.09,.36,6),["#ef5b4a","#ff9a3c","#c96fd8","#ffcf4a"][t],{p:[0,0,.16],r:[Q/2,0,0],s:[1,1,.5]}),n.pop()}),n.ball(.1,["#ff7f66","#ffb45c","#dc92e8","#ffe07a"][t],{s:[1,.5,1],det:1}),n.pop(),n.push([.3,.06,.12],[0,1,0]),N(5,e=>n.add(K(.1-e*.017,10,8),"#ffe6cc",{p:[0,e*.01,e*.075],top:"#ffc9a8"})),n.pop()});E("nature","coral","San h\xF4",.45,(n,t)=>{let e=["#ff6f7f","#ff9a4d","#c96fd8","#ffd34f"][t],i=Ut(t+1);N(7,(s,r)=>{let a=.5+i()*.5,o=Math.cos(r)*.18,l=Math.sin(r)*.18;Fe(n,[[o,-.3,l],[o*1.6,a*.4,l*1.6],[o*1.9+.06,a,l*1.9]],.075,.05,e),n.ball(.065,e,{p:[o*1.9+.06,a,l*1.9],det:1})})},{water:!0});E("nature","boat","Thuy\u1EC1n g\u1ED7",.9,(n,t)=>{let e=["#c23a2b","#3f7fb5","#4f9070","#e8963a"][t];for(let i=0;i<12;i++){let s=(i+.5)/12,r=Math.sin(.35+s*2.44)*.42,a=s*2.2-1.1,o=.1+Math.pow(Math.abs(s-.5)*2,3)*.28;for(let l of[-1,1])n.box(.2,.3,.06,e,{p:[a,o+.08,l*r],r:[l*.35,-l*Math.cos(.35+s*2.44)*.55,0]}),n.box(.2,.05,.09,"#f6efe4",{p:[a,o+.25,l*(r+.05)],r:[0,-l*Math.cos(.35+s*2.44)*.55,0]});n.box(.2,.06,r*2,ae,{p:[a,o-.06,0]})}for(let i of[-.4,.35])D(n,.2,.05,.82,Ge,[i,.26,0]);for(let i of[-1,1])n.bar([.1,.3,i*.3],[-.5,.42,i*1],.025,Ge)},{water:!0,bob:!0,oval:[1.2,.5]});E("nature","sail","Thuy\u1EC1n bu\u1ED3m",1.1,(n,t)=>{let e=["#c23a2b","#3f7fb5","#4f9070","#e8963a"][t];for(let r=0;r<14;r++){let a=(r+.5)/14,o=Math.sin(.25+a*2.3)*.46,l=a*2.6-1.3,c=.16+Math.pow(Math.max(0,a-.5)*2,3)*.25;D(n,.2,.5,o*2,e,[l,c,0],{q:.06}),n.box(.2,.06,o*2+.06,"#f6efe4",{p:[l,c+.26,0]})}n.cyl(.04,.05,2.6,mt,{p:[.1,1.6,0],seg:8});let i=new ln;i.moveTo(0,0),i.lineTo(-1.15,.05),i.lineTo(0,2.1),n.add(new dn(i,{depth:.03,bevelEnabled:!1}),"#fff8ee",{p:[.05,.65,0],top:"#ffffff"});let s=new ln;s.moveTo(0,0),s.lineTo(.95,0),s.lineTo(0,1.8),n.add(new dn(s,{depth:.03,bevelEnabled:!1}),e,{p:[.17,.65,0],top:"#fff0dc"})},{water:!0,bob:!0,land:!1,oval:[1.4,.5]});E("nature","buoy","Phao ti\xEAu",.35,(n,t)=>{n.cyl(.3,.22,.35,"#e2463a",{p:[0,.08,0],seg:16}),n.add(gt(.24,.7,14),"#fff6ea",{p:[0,.6,0]}),n.cyl(.13,.17,.2,"#e2463a",{p:[0,.62,0],seg:14}),n.ball(.09,"#ffd24d",{p:[0,1,0],det:2,glow:6})},{water:!0,bob:!0,land:!1,v:1});E("nature","iceberg","T\u1EA3ng b\u0103ng",1,(n,t)=>{Ln(n,t*5+4,0,.25,0,[1,1,.8],"#cfe8f8","#ffffff"),Ln(n,t+33,.75,0,.3,[.45,.5,.4],"#bfe0f5","#ffffff"),Ln(n,t+44,-.7,.05,-.1,[.5,.7,.45],"#d8eefa","#ffffff")},{water:!0,bob:!0});E("nature","volcano","N\xFAi l\u1EEDa nh\u1ECF",1.6,(n,t)=>{let e=Ut(4),i=new ji([[1.75,-.4],[1.35,.3],[.85,1.3],[.5,2.1],[.4,2.15],[.3,1.9]].map(r=>new it(...r)),16),s=i.attributes.position;for(let r=0;r<s.count;r++){let a=.92+r*7919%17/17*.16;s.setX(r,s.getX(r)*a),s.setZ(r,s.getZ(r)*a)}i.computeVertexNormals(),n.add(i,"#5a4a4c",{top:"#7a5f58"}),n.cyl(.4,.4,.05,"#ff6a1f",{p:[0,2,0],seg:16,glow:5}),N(5,(r,a)=>{let o=[Math.cos(a)*.45,2.12,Math.sin(a)*.45];for(let l=1;l<5;l++){let c=.45+l*.2,h=[Math.cos(a+(e()-.5)*.3)*c,2.12-l*.42,Math.sin(a+(e()-.5)*.3)*c];n.bar(o,h,.09-l*.012,"#ff7a1f",{glow:4}),o=h}})},{v:1,water:!0,smoke:[0,2.3,0],light:[0,2.8,0]});E("nature","geyser","Su\u1ED1i n\u01B0\u1EDBc n\xF3ng",.8,(n,t)=>{N(11,(e,i)=>Ln(n,e+3,Math.cos(i)*.65,.02,Math.sin(i)*.65,[.22,.2,.2],e%2?"#b8a596":"#a08f88",null)),n.cyl(.6,.6,.06,"#6fd8d0",{p:[0,.06,0],seg:22,glow:.5}),n.cyl(.3,.3,.062,"#a8f0e8",{p:[0,.062,0],seg:18,glow:.5})},{v:1,spray:[0,.15,0],smoke:[0,.3,0]});E("nature","cave","Hang \u0111\xE1",1.4,(n,t)=>{N(9,e=>{let i=e/8*Q;Ln(n,e+21,Math.cos(i)*.95,Math.sin(i)*1.15-.05,.3,[.5,.46,.5],e%2?"#a08f88":"#8f7f7a",e>2&&e<6?"#7dac48":null)}),Ln(n,41,0,.6,-.5,[1.35,1.2,.8],"#8f7f7a"),n.add(new pi(.85,22),"#1a1620",{p:[0,.35,.32]}),n.ball(.05,"#ffd24d",{p:[-.2,.5,.36],det:1,glow:5}),n.ball(.05,"#ffd24d",{p:[.02,.5,.36],det:1,glow:5})},{v:1});E("nature","stones","V\xF2ng \u0111\xE1 c\u1ED5",1.4,(n,t)=>{N(8,(e,i)=>{if(n.push([Math.cos(i)*1.15,0,Math.sin(i)*1.15],[0,-i,0]),D(n,.28,1.7,.48,e%2?"#a89c98":"#978c8c",[0,.6,0],{var:.06}),n.pop(),e%2===0){let s=i+Q/8;n.push([Math.cos(s)*1.08,1.52,Math.sin(s)*1.08],[0,-s,0]),D(n,.32,.22,1.25,"#b8aca6",[0,0,0]),n.pop()}})},{v:1});E("nature","totem","T\u01B0\u1EE3ng \u0111\u1EA3o Ph\u1EE5c Sinh",.5,(n,t)=>{D(n,.6,1.9,.5,"#8f8789",[0,.7,0],{q:.12,top:"#b0a8a4"}),D(n,.66,.16,.3,"#9a9290",[0,1.35,.2]),D(n,.16,.5,.22,"#a39b98",[0,1.1,.32]),D(n,.34,.08,.12,"#7a7274",[0,.72,.26]);for(let e of[-1,1])D(n,.1,.5,.2,"#9a9290",[e*.33,1.1,0]),n.box(.14,.08,.04,"#4a4448",{p:[e*.17,1.24,.25]})},{v:1});E("nature","fossil","X\u01B0\u01A1ng kh\u1EE7ng long",.9,(n,t)=>{let e="#f0e6d0";Fe(n,[[-1.1,.15,0],[-.6,.4,0],[0,.62,0],[.5,.55,0],[.85,.8,0]],.045,.06,e),N(6,i=>{let s=i*.17-.4;for(let r of[-1,1])Fe(n,[[s,.58,0],[s,.5,r*.28],[s,.12,r*.3]],.028,.018,e)}),n.add(K(.2),e,{p:[1,.88,0],s:[1.4,.8,.8]}),n.ball(.055,"#3a3038",{p:[.98,.94,.14],det:1}),N(5,i=>n.add(gt(.02,.07,4),"#ffffff",{p:[1.02+i*.05,.73,.1],r:[Q,0,0]}))},{v:1,oval:[1.15,.4]});E("nature","seaweed","Rong bi\u1EC3n",.4,(n,t)=>{N(9,(e,i)=>{let s=.6+e%3*.25,r=Math.cos(i)*.22,a=Math.sin(i)*.22,o=Y(t,"#3f9a5a","#a8503f");Fe(n,[[r,-.5,a],[r+.08,s*.3-.3,a],[r-.08,s*.65-.2,a],[r+.05,s,a]],.045,.015,o,{sw:.14})})},{v:2,water:!0,land:!1});E("nature","lily","L\xE1 s\xFAng",.5,(n,t)=>{let e=Ut(t+3);N(8,(i,s)=>{let r=i?.28+e()*.25:0;n.add(new Dt(.17,.16,.02,16,1,!1,.3,5.7),"#4fa85a",{p:[Math.cos(s)*r,.03+i*.004,Math.sin(s)*r],r:[0,s*2,0],top:"#7fcc6a"}),i%4===1&&N(6,(a,o)=>n.add(K(.05,6,4),Y(t,"#ffffff","#ffb3d0","#d5b8ff","#ffe08a"),{p:[Math.cos(s)*r+Math.cos(o)*.05,.08,Math.sin(s)*r+Math.sin(o)*.05],s:[1,.8,1]}))})},{water:!0,land:!1});E("nature","bottle","Th\u01B0 trong chai",.3,(n,t)=>{n.push([0,.09,0],[0,.5,ut-.15]),n.cyl(.09,.09,.3,"#8fd0b0",{seg:14}),n.cyl(.035,.08,.1,"#8fd0b0",{p:[0,.2,0],seg:12}),n.cyl(.04,.035,.09,"#c98f5a",{p:[0,.28,0],seg:9}),n.cyl(.05,.05,.24,"#fff3d0",{p:[0,0,.045],seg:9}),n.pop()},{v:1,water:!0,bob:!0});E("nature","wreck","X\xE1c t\xE0u \u0111\u1EAFm",1.4,(n,t)=>{n.push([0,.1,0],[.25,0,.16]);for(let e=0;e<9;e++){let i=e/8,s=i*2.6-1.3,r=Math.sin(.3+i*2.3)*.55;for(let a of[-1,1])Fe(n,[[s,-.3,0],[s,.05,a*r],[s,.65+e%3*.1,a*r*1.1]],.05,.035,e%2?"#6b4c34":"#5b3f2a");if(e<8&&e!==4)for(let a of[-1,1])for(let o of[.1,.35])(e+(o>.2?1:0))%3&&n.box(.34,.2,.05,"#7a5838",{p:[s+.16,o,a*(r*1.02+.02)],var:.1})}n.bar([-1.4,-.3,0],[1.4,-.25,0],.07,"#5b3f2a"),n.bar([.1,0,0],[.35,1.9,.1],.06,"#6b4c34"),n.bar([0,1.4,-.4],[.55,1.35,.5],.035,"#6b4c34"),n.add(De([[0,0],[.7,-.1],[.5,-.7],[.1,-.5]],.02),"#d8ccb4",{p:[0,1.4,.1],sway0:.04}),n.pop()},{v:1,water:!0,oval:[1.5,.7]});var dd={...Ee,water:!0,land:!1,bob:!0},Bi=(n,t,e,i,s,r=.06,a={})=>{for(let o of[-1,1])n.add(a.cone?gt(r,r*2.4,a.cone):K(r,10,8),t,{p:[o*e,i,s],...a.r?{r:[0,0,-o*a.r]}:{},...a.s?{s:a.s}:{}})},um=(n,t,e,i=.55,s=.2)=>{n.add(K(1,22,14),t,{p:[0,.12,0],s:[s,s*.95,i]}),n.add(K(1,18,12),e,{p:[0,.06,.02],s:[s*.88,s*.8,i*.9]})};E("animal","cat","M\xE8o",.3,(n,t)=>{let e=["#f0a04a","#8b8f9c","#fff2e2","#3a3a44"][t];Sn(n,e,{l:.3,r:.13,y:.22,lr:.035}),n.add(K(.15),e,{p:[0,.42,.24],s:[1.05,.92,.95]});for(let i of[-1,1])n.add(gt(.055,.12,4),e,{p:[i*.09,.55,.23],r:[0,Q/4,0]});pe(n,0,.43,.375,.055,.02),n.ball(.018,"#ff8f9c",{p:[0,.4,.39],det:1}),Fe(n,[[0,.28,-.24],[0,.4,-.38],[.05,.56,-.36]],.035,.025,e)},Ee);E("animal","dog","Ch\xF3",.35,(n,t)=>{let e=["#d9995a","#f6efe4","#6b4a34","#2f3240"][t];Sn(n,e,{l:.38,r:.155,y:.28,lr:.045,belly:"#fff2e2"}),n.add(K(.17),e,{p:[0,.54,.3]}),n.add(K(.085),"#fff2e2",{p:[0,.49,.44],s:[1,.8,1]}),n.ball(.03,"#22242e",{p:[0,.52,.525],det:1}),pe(n,0,.59,.44,.065,.022);for(let i of[-1,1])n.add(K(.075),t===1?"#c98f5a":"#5b3a24",{p:[i*.16,.53,.28],s:[.5,1.35,.8]});Fe(n,[[0,.36,-.32],[0,.52,-.45]],.035,.03,e),n.add(Ht(.12,.02,5,16),"#e2463a",{p:[0,.42,.24],r:[1.1,0,0]})},Ee);E("animal","cow","B\xF2 s\u1EEFa",.6,(n,t)=>{Sn(n,"#fdf8f0",{l:.62,r:.28,y:.56,lr:.075,leg:"#3a3a44"});let e=Ut(t+1);N(5,()=>{let i=e()*2.4-1.2;n.add(K(.15,10,8),t%2?"#8a5a3a":"#33343f",{p:[Math.sin(i)*.235,.56+Math.cos(i)*.235,(e()-.5)*.75],s:[1,.8,1.2]})}),D(n,.27,.27,.32,"#fdf8f0",[0,.8,.56],{q:.1}),D(n,.23,.14,.12,"#ffb7b7",[0,.72,.72],{q:.05}),pe(n,0,.85,.71,.1,.026);for(let i of[-1,1])n.add(gt(.03,.12,6),"#e8dcc0",{p:[i*.1,.98,.52]}),n.add(K(.07,8,6),"#33343f",{p:[i*.2,.86,.5],s:[1.2,.5,.7]})},Ee);E("animal","sheep","C\u1EEBu",.45,(n,t)=>{let e=Ut(t+2),i=["#fffaf2","#f3e6d4","#fffaf2","#5a5560"][t];for(let s of[-1,1])for(let r of[-1,1])n.cyl(.04,.04,.28,"#3a3a44",{p:[s*.13,.13,r*.18],seg:7});N(22,()=>{let s=e()*6.28,r=e()*Q-Q/2;n.ball(.13,i,{p:[Math.cos(s)*Math.cos(r)*.17,.42+Math.sin(r)*.13,Math.sin(s)*Math.cos(r)*.27],det:1})}),n.add(K(.12),"#3a3a44",{p:[0,.52,.38],s:[.85,1.1,.95]}),n.ball(.1,i,{p:[0,.63,.33],det:1});for(let s of[-1,1])n.ball(.022,"#ffffff",{p:[s*.05,.55,.485],det:1}),n.add(K(.05,8,5),"#3a3a44",{p:[s*.13,.55,.34],s:[1.3,.5,.7]})},Ee);E("animal","pig","Heo",.4,(n,t)=>{Sn(n,"#f7a8b0",{l:.34,r:.2,y:.3,lr:.05,top:"#ffc4c9"}),n.add(K(.17),"#f7a8b0",{p:[0,.4,.32]}),n.add(new Dt(.075,.075,.07,14),"#f28a96",{p:[0,.38,.48],r:[Q/2,0,0]}),pe(n,0,.46,.455,.075,.02);for(let e of[-1,1])n.add(gt(.055,.1,4),"#f28a96",{p:[e*.1,.56,.28],r:[.4,0,0]});n.add(Ht(.045,.015,5,12,5),"#f28a96",{p:[0,.36,-.38],r:[0,Q/2,0]})},{...Ee,v:1});E("animal","rabbit","Th\u1ECF",.25,(n,t)=>{let e=["#fffaf2","#c9a27a","#9a96a4","#f3d6c0"][t];n.add(K(.15),e,{p:[0,.16,-.03],s:[.9,1,1.2]}),n.add(K(.11),e,{p:[0,.33,.11]});for(let i of[-1,1])n.add(It(.032,.17),e,{p:[i*.05,.51,.07],r:[-.15,0,-i*.14]}),n.add(It(.016,.13),"#ffb7b7",{p:[i*.05,.51,.1],r:[-.15,0,-i*.14]}),n.add(K(.06),e,{p:[i*.08,.05,.12],s:[.8,.6,1.4]});pe(n,0,.35,.205,.045,.018),n.ball(.055,"#ffffff",{p:[0,.17,-.21],det:1})},Ee);E("animal","duck","V\u1ECBt",.3,(n,t)=>{let e=["#ffd83f","#fffaf2","#b98a5a","#ffd83f"][t];n.add(K(.17),e,{p:[0,.14,0],s:[.9,.8,1.3]}),n.add(gt(.07,.14,6),e,{p:[0,.22,-.23],r:[-1,0,0]}),n.add(K(.105),t===2?"#2f7a55":e,{p:[0,.35,.14]}),n.add(K(.05,10,6),"#ff8a2a",{p:[0,.33,.26],s:[1,.4,1.3]}),pe(n,0,.38,.22,.055,.016);for(let i of[-1,1])n.add(K(.1,10,6),e,{p:[i*.14,.16,-.02],s:[.35,.7,1.25],top:"#fff2b0"})},{...Ee,water:!0,bob:!0});E("animal","chicken","G\xE0",.28,(n,t)=>{let e=["#fffaf2","#c9683c","#fffaf2","#3a3a44"][t];n.add(K(.16),e,{p:[0,.25,0],s:[.85,.95,1.1]}),n.add(K(.09),e,{p:[0,.43,.12]}),N(3,i=>n.ball(.032,"#e2382c",{p:[0,.53-i*.012,.15-i*.05],det:1})),n.add(gt(.03,.08,5),"#ffb42e",{p:[0,.42,.23],r:[Q/2,0,0]}),n.ball(.025,"#e2382c",{p:[0,.37,.2],det:1}),pe(n,0,.455,.185,.045,.014),N(4,i=>n.add(K(.07,6,4),t===1?"#2f5a4a":e,{p:[0,.32+i*.045,-.17-i*.012],r:[-.6-i*.2,0,0],s:[.3,1.5,.5]}));for(let i of[-1,1])n.cyl(.014,.014,.14,"#ffb42e",{p:[i*.06,.06,.02],seg:5})},Ee);E("animal","fox","C\xE1o",.35,(n,t)=>{Sn(n,"#e8762a",{l:.36,r:.13,y:.26,lr:.035,leg:"#4a2f24",belly:"#fff2e2"}),n.add(K(.15),"#e8762a",{p:[0,.46,.3],s:[1.1,.9,.95]}),n.add(gt(.075,.18,10),"#fff2e2",{p:[0,.42,.46],r:[Q/2,0,0]}),n.ball(.025,"#22242e",{p:[0,.42,.55],det:1}),pe(n,0,.49,.425,.06,.019);for(let e of[-1,1])n.add(gt(.06,.15,4),"#e8762a",{p:[e*.1,.62,.27],r:[0,Q/4,0],top:"#4a2f24"});n.add(It(.085,.25),"#e8762a",{p:[0,.34,-.42],r:[1.1,0,0]}),n.ball(.085,"#fff2e2",{p:[0,.42,-.6],det:2})},{...Ee,v:1});E("animal","panda","G\u1EA5u tr\xFAc",.4,(n,t)=>{n.add(K(.27),"#fffaf2",{p:[0,.28,0],s:[1,1.05,.95]}),n.add(K(.21),"#fffaf2",{p:[0,.68,.04],s:[1.1,.95,1]});let e="#2a2c38";for(let i of[-1,1])n.ball(.075,e,{p:[i*.17,.86,.02],det:2}),n.add(K(.06),e,{p:[i*.085,.7,.21],s:[.85,1.1,.5]}),n.ball(.018,"#ffffff",{p:[i*.08,.715,.245],det:1}),n.add(It(.08,.15),e,{p:[i*.25,.42,.1],r:[.6,0,i*.5]}),n.add(It(.09,.12),e,{p:[i*.16,.09,.23],r:[1.4,0,0]});n.ball(.028,e,{p:[0,.645,.245],det:1}),n.bar([-.05,.35,.3],[.2,.62,.3],.022,"#7fae3f")},{...Ee,v:1});E("animal","penguin","C\xE1nh c\u1EE5t",.3,(n,t)=>{n.add(K(.2),"#2a3048",{p:[0,.3,0],s:[1,1.45,.95]}),n.add(K(.17),"#fffaf2",{p:[0,.26,.06],s:[.95,1.35,.9]}),pe(n,0,.48,.165,.06,.02),n.add(gt(.035,.1,6),"#ff9a2a",{p:[0,.42,.22],r:[Q/2,0,0]});for(let e of[-1,1])n.add(K(.1,10,8),"#2a3048",{p:[e*.2,.29,0],r:[0,0,e*.35],s:[.3,1.5,.8]}),n.add(K(.07,8,5),"#ff9a2a",{p:[e*.08,.02,.1],s:[1,.4,1.4]})},{...Ee,v:1});E("animal","crab","Cua",.3,(n,t)=>{n.add(K(.19),"#e8472f",{p:[0,.16,0],s:[1.25,.6,.9],top:"#ff7a55"});for(let e of[-1,1])N(3,i=>Fe(n,[[e*.18,.14,i*.1-.1],[e*.34,.2,i*.14-.14],[e*.4,0,i*.16-.16]],.025,.018,"#d23f2a")),n.bar([e*.18,.17,.1],[e*.3,.22,.24],.03,"#d23f2a"),n.add(K(.085,10,8),"#ff6a45",{p:[e*.3,.26,.3],s:[.8,.7,1.2]}),n.bar([e*.06,.22,.12],[e*.06,.33,.15],.012,"#d23f2a"),n.ball(.03,"#1d2230",{p:[e*.06,.34,.155],det:1})},{...Ee,v:1});E("animal","horse","Ng\u1EF1a",.5,(n,t)=>{let e=Y(t,"#9a5f34","#f4efe6","#3a3038","#d8a868"),i=Y(t,"#3a2418","#d8d0c8","#1d1820","#fff0d8");Sn(n,e,{l:.52,r:.19,y:.62,lr:.045}),n.add(It(.1,.34),e,{p:[0,.95,.44],r:[.55,0,0]}),n.add(It(.09,.2),e,{p:[0,1.18,.66],r:[1.15,0,0]}),N(5,s=>n.ball(.06,i,{p:[0,1.28-s*.1,.46-s*.055],det:1})),Bi(n,e,.06,1.33,.56,.03,{cone:5}),pe(n,0,1.24,.62,.09,.02),Fe(n,[[0,.72,-.44],[0,.6,-.58],[0,.32,-.6]],.055,.03,i)},Ee);E("animal","buffalo","Tr\xE2u",.6,(n,t)=>{let e=Y(t,"#4a4650","#8a7a78");Sn(n,e,{l:.66,r:.28,y:.55,lr:.07}),D(n,.28,.3,.36,e,[0,.72,.6],{q:.11}),n.add(K(.1,10,8),"#2f2b34",{p:[0,.64,.8],s:[1.1,.8,.7]}),pe(n,0,.8,.74,.12,.024);for(let i of[-1,1])Fe(n,[[i*.12,.88,.52],[i*.36,.95,.45],[i*.42,1.12,.32]],.05,.02,"#d8d0c0");Bi(n,e,.2,.78,.5,.07,{s:[1.3,.5,.7]})},{...Ee,v:2});E("animal","goat","D\xEA",.35,(n,t)=>{let e=Y(t,"#f4efe6","#a87848","#5a545c");Sn(n,e,{l:.34,r:.15,y:.38,lr:.035}),n.add(It(.06,.12),e,{p:[0,.56,.26],r:[.4,0,0]}),n.add(K(.1),e,{p:[0,.7,.36],s:[.9,.95,1.25]}),n.add(gt(.03,.12,6),"#e8e0d4",{p:[0,.56,.44],r:[Q,0,0]});for(let i of[-1,1])Fe(n,[[i*.04,.78,.32],[i*.07,.9,.24],[i*.09,.92,.12]],.022,.01,"#8a7a68");Bi(n,e,.12,.72,.32,.05,{s:[1.3,.4,.7]}),pe(n,0,.73,.43,.065,.016)},{...Ee,v:3});E("animal","deer","H\u01B0\u01A1u",.4,(n,t)=>{Sn(n,"#c98a4a",{l:.4,r:.15,y:.52,lr:.032,belly:"#fff0dc"});let e=Ut(t);if(N(9,()=>n.ball(.025,"#fff6e4",{p:[(e()<.5?-1:1)*.11,.6+e()*.05,(e()-.5)*.5],det:1})),n.add(It(.07,.22),"#c98a4a",{p:[0,.76,.3],r:[.4,0,0]}),n.add(K(.11),"#d89a5a",{p:[0,.96,.4],s:[.85,.85,1.3]}),n.ball(.028,"#2a2024",{p:[0,.94,.54],det:1}),pe(n,0,1,.47,.07,.018),t%2===0)for(let i of[-1,1])Fe(n,[[i*.05,1.04,.36],[i*.16,1.26,.3],[i*.12,1.46,.34]],.02,.012,"#8a6238"),n.bar([i*.14,1.22,.31],[i*.27,1.34,.38],.013,"#8a6238");Bi(n,"#c98a4a",.13,1.04,.34,.05,{s:[1.4,.5,.6]})},{...Ee,v:2});E("animal","bear","G\u1EA5u",.5,(n,t)=>{let e=Y(t,"#7a4f30","#f4f2ee","#3a3438"),i=Y(t,"#c99a6a","#e0dcd4","#8a7460");Sn(n,e,{l:.42,r:.28,y:.42,lr:.09}),n.add(K(.24),e,{p:[0,.74,.42]}),n.add(K(.11),i,{p:[0,.68,.61],s:[1,.8,.9]}),n.ball(.035,"#1d1a20",{p:[0,.72,.7],det:1}),pe(n,0,.8,.62,.1,.024),Bi(n,e,.17,.93,.38,.075)},{...Ee,v:3});E("animal","lionking","S\u01B0 t\u1EED",.5,(n,t)=>{Sn(n,"#e0a850",{l:.46,r:.19,y:.42,lr:.055}),N(12,(e,i)=>n.ball(.12,"#9a5524",{p:[Math.cos(i)*.2,.74+Math.sin(i)*.2,.32],det:1,var:.08})),n.add(K(.2),"#e8b660",{p:[0,.74,.4]}),n.add(K(.09),"#fff0d5",{p:[0,.67,.56],s:[1.2,.8,.8]}),n.ball(.035,"#5a3024",{p:[0,.72,.63],det:1}),pe(n,0,.8,.57,.085,.022),Fe(n,[[0,.5,-.4],[0,.62,-.62],[0,.5,-.76]],.03,.022,"#e0a850"),n.ball(.06,"#9a5524",{p:[0,.47,-.78],det:1})},{...Ee,v:1});E("animal","tiger","H\u1ED5",.5,(n,t)=>{let e=Y(t,"#f09030","#f4f2ee");Sn(n,e,{l:.48,r:.19,y:.4,lr:.055,belly:"#fff6ea"}),N(5,i=>n.add(Ht(.185,.018,5,16,Q),"#2a2024",{p:[0,.42,i*.13-.28],r:[0,0,0]})),n.add(K(.2),e,{p:[0,.68,.42]}),n.add(K(.09),"#fff6ea",{p:[0,.61,.58],s:[1.25,.8,.8]}),n.ball(.032,"#e07a7a",{p:[0,.66,.655],det:1}),pe(n,0,.74,.59,.085,.022),Bi(n,e,.14,.85,.38,.06);for(let i of[-.06,0,.06])n.box(.02,.09,.02,"#2a2024",{p:[i,.85,.5],r:[-.6,0,0]});Fe(n,[[0,.46,-.4],[0,.56,-.6],[0,.76,-.68]],.035,.03,e)},{...Ee,v:2});E("animal","elephant","Voi",.75,(n,t)=>{let e=Y(t,"#9aa2b0","#c8a8b0");Sn(n,e,{l:.55,r:.4,y:.75,lr:.13}),n.add(K(.3),e,{p:[0,1.05,.68]}),Fe(n,[[0,.98,.92],[0,.7,1.08],[0,.4,1.08],[0,.26,1.2]],.11,.055,e);for(let i of[-1,1])n.add(K(.28,16,10),e,{p:[i*.36,1.05,.56],s:[.85,1.05,.22],r:[0,i*.5,0]}),n.add(gt(.04,.3,8),"#fff8e8",{p:[i*.14,.78,1],r:[2.2,0,0]});pe(n,0,1.12,.93,.15,.028),n.bar([0,.85,-.68],[0,.5,-.76],.025,e),t%2&&n.box(.62,.04,.5,"#e2463a",{p:[0,1.15,0]})},{...Ee,v:2});E("animal","giraffe","H\u01B0\u01A1u cao c\u1ED5",.55,(n,t)=>{let e="#f0c468";Sn(n,e,{l:.42,r:.19,y:.88,lr:.045}),n.bar([0,.98,.3],[0,2,.58],.09,e),n.add(K(.13),e,{p:[0,2.08,.68],s:[.85,.8,1.5]});let i=Ut(5);N(14,s=>n.ball(.06,"#a8602c",{p:s<7?[(i()<.5?-1:1)*.15,.85+i()*.2,(i()-.5)*.5]:[(s%2?1:-1)*.065,1.05+(s-7)*.13,.33+(s-7)*.037],det:1,s:[.6,1,1]}));for(let s of[-1,1])n.bar([s*.05,2.16,.6],[s*.06,2.32,.56],.014,e),n.ball(.03,"#6b3f1f",{p:[s*.06,2.33,.56],det:1});pe(n,0,2.13,.72,.095,.02),Bi(n,e,.13,2.14,.58,.05,{s:[1.4,.4,.6]})},{...Ee,v:1});E("animal","monkey","Kh\u1EC9",.3,(n,t)=>{let e=Y(t,"#8a5a34","#5a4a48"),i="#f0cca0";n.add(K(.17),e,{p:[0,.22,0],s:[1,1.15,.9]}),n.add(K(.12),i,{p:[0,.22,.08],s:[.9,1.1,.6]}),n.add(K(.16),e,{p:[0,.52,.03]}),n.add(K(.115),i,{p:[0,.49,.11],s:[1.05,.9,.6]}),Bi(n,i,.17,.53,.02,.055),pe(n,0,.54,.17,.05,.02);for(let s of[-1,1])n.add(It(.04,.18),e,{p:[s*.19,.26,.08],r:[.6,0,s*.4]}),n.add(It(.045,.12),e,{p:[s*.12,.06,.14],r:[1.3,0,0]});Fe(n,[[0,.12,-.15],[.1,.14,-.34],[.2,.34,-.38],[.12,.46,-.34]],.025,.02,e),n.add(Ht(.09,.028,5,8,1.9),"#ffd83f",{p:[.18,.34,.2],r:[0,0,1]})},{...Ee,v:2});E("animal","frog","\u1EBEch",.22,(n,t)=>{let e=Y(t,"#6fc04a","#e8963a","#4aa8d8");n.add(K(.15),e,{p:[0,.12,0],s:[1.1,.8,1.1]}),n.add(K(.12),"#f4f8d8",{p:[0,.09,.05],s:[1,.7,1]});for(let i of[-1,1])n.ball(.05,e,{p:[i*.08,.23,.06],det:2}),n.ball(.03,"#ffffff",{p:[i*.08,.24,.09],det:1}),n.ball(.018,"#1d2230",{p:[i*.08,.245,.112],det:1}),n.add(It(.04,.1),e,{p:[i*.15,.06,-.05],r:[ut,0,i*.5]}),n.add(K(.045,8,5),e,{p:[i*.12,.02,.13],s:[1,.4,1.4]})},{...Ee,v:3,water:!0,bob:!0});E("animal","turtle","R\xF9a",.35,(n,t)=>{let e=Y(t,"#8aa84a","#7ab0a0");n.add(Mi(.27,18,10),Y(t,"#5a7a34","#8a6a3a"),{p:[0,.1,0],s:[1,.75,1.15],top:"#a8b85a"}),n.add(Ht(.27,.035,6,22),"#c9b06a",{p:[0,.1,0],r:[ut,0,0],s:[1,1.15,1]}),N(6,(i,s)=>n.ball(.055,"#c8cc7a",{p:[Math.cos(s)*.15,.25,Math.sin(s)*.17],s:[1,.5,1],det:1})),n.add(K(.09),e,{p:[0,.17,.39],s:[.9,.9,1.1]}),pe(n,0,.2,.45,.05,.016);for(let i of[-1,1])for(let s of[-1,1])n.add(K(.08,8,6),e,{p:[i*.22,.05,s*.2],s:[1,.6,1.2]})},{...Ee,v:2,water:!0});E("animal","swan","Thi\xEAn nga",.4,(n,t)=>{let e=Y(t,"#ffffff","#2f2f3a");n.add(K(.25),e,{p:[0,.16,0],s:[.85,.7,1.35]}),Fe(n,[[0,.22,.26],[0,.45,.38],[0,.66,.3],[0,.78,.36]],.06,.045,e),n.add(K(.075),e,{p:[0,.8,.4],s:[.9,.85,1.2]}),n.add(gt(.035,.13,7),"#ff7a2a",{p:[0,.78,.52],r:[ut,0,0]}),pe(n,0,.82,.44,.05,.013);for(let i of[-1,1])n.add(K(.2,12,8),e,{p:[i*.16,.26,-.08],s:[.35,.8,1.35],r:[-.25,0,0]})},{...Ee,v:2,water:!0,bob:!0});E("animal","flamingo","H\u1ED3ng h\u1EA1c",.3,(n,t)=>{let e=Y(t,"#ff8fae","#ffb0a0");n.cyl(.014,.014,.6,"#e8708a",{p:[.05,.28,0],seg:5}),n.bar([-.05,.55,0],[-.05,.36,.12],.014,"#e8708a"),n.bar([-.05,.36,.12],[-.03,.42,-.04],.014,"#e8708a"),n.add(K(.17),e,{p:[0,.68,0],s:[.8,.8,1.3],top:"#ffd0dc"}),Fe(n,[[0,.74,.18],[0,.95,.3],[0,1.15,.2],[0,1.26,.28]],.04,.03,e),n.add(K(.06),e,{p:[0,1.27,.31]}),n.add(gt(.028,.13,6),"#2a2024",{p:[0,1.22,.39],r:[2.2,0,0]}),pe(n,0,1.29,.345,.04,.011)},{...Ee,v:2,water:!0});E("animal","owl","C\xFA m\xE8o",.25,(n,t)=>{let e=Y(t,"#8a6238","#e8e4dc","#6a5a70");n.cyl(.04,.05,.7,Yn,{p:[0,.25,0],seg:7}),n.bar([-.2,.6,0],[.2,.6,0],.03,Yn),n.add(K(.17),e,{p:[0,.8,0],s:[1,1.2,.9]}),n.add(K(.12),"#f4e4c4",{p:[0,.75,.07],s:[.9,1.1,.65]});for(let i of[-1,1])n.ball(.065,"#ffe08a",{p:[i*.07,.9,.12],det:2,glow:2}),n.ball(.032,"#1d1a20",{p:[i*.07,.9,.175],det:1}),n.add(gt(.04,.1,4),e,{p:[i*.1,1.03,.02],r:[0,0,-i*.3]}),n.add(K(.1,10,8),e,{p:[i*.16,.78,-.01],s:[.35,1.3,.8]});n.add(gt(.022,.07,5),"#ffa02e",{p:[0,.85,.18],r:[2.4,0,0]})},{v:3});E("animal","parrot","V\u1EB9t",.3,(n,t)=>{let e=Y(t,["#e2382c","#ffd23f","#3f8fe0"],["#3fae4a","#ffd23f","#e2382c"],["#2f7fe0","#ffc02e","#ffc02e"]);n.cyl(.035,.05,.9,mt,{p:[0,.4,0],seg:7}),n.bar([-.22,.86,0],[.22,.86,0],.025,mt),n.add(K(.12),e[0],{p:[0,1.02,0],s:[.9,1.35,.9]}),n.ball(.095,e[0],{p:[0,1.23,.03],det:2}),n.add(gt(.035,.1,6),"#2a2a34",{p:[0,1.2,.14],r:[2.3,0,0]}),pe(n,0,1.25,.1,.055,.015);for(let i of[-1,1])n.add(K(.09,10,8),e[2],{p:[i*.1,1,-.03],s:[.35,1.5,.8]});n.add(It(.03,.28),e[1],{p:[0,.75,-.1],r:[.25,0,0]})},{v:3});E("animal","butterfly","\u0110\xE0n b\u01B0\u1EDBm",.4,(n,t)=>{N(5,(e,i)=>{n.push([Math.cos(i)*.32,e*.14,Math.sin(i)*.32],[-.5,i*2,0]);let s=Y(e+t,"#ff9a3c","#5fb8ff","#ffd34f","#ff8fc8","#c98aff");for(let r of[-1,1])n.add(K(.08,8,5),s,{p:[r*.07,.03,0],s:[1,1.1,.12],r:[0,r*.5,r*.4],glow:.5,sway0:.05}),n.add(K(.055,8,5),s,{p:[r*.055,-.06,0],s:[1,1,.12],r:[0,r*.5,0],glow:.5,sway0:.05});n.add(It(.012,.1),"#2a2024"),n.pop()})},{float:.18,lift:.6,water:!0,v:3});E("animal","gull","H\u1EA3i \xE2u bay",.5,(n,t)=>{N(3,(e,i)=>{n.push([Math.cos(i)*.6,e*.3,Math.sin(i)*.5],[0,i+1,.1]),n.add(It(.07,.24),"#ffffff",{r:[ut,0,0]}),n.ball(.07,"#ffffff",{p:[0,.03,.22],det:2}),n.add(gt(.02,.08,5),"#ffb02e",{p:[0,.02,.31],r:[ut,0,0]});for(let s of[-1,1])n.box(.34,.02,.15,"#f0f4fa",{p:[s*.2,.07,0],r:[0,0,s*.3]}),n.box(.28,.02,.11,"#8a96a8",{p:[s*.49,.09,-.03],r:[0,s*.2,-s*.15]});n.pop()})},{v:1,float:.3,lift:3,water:!0});E("animal","eagle","\u0110\u1EA1i b\xE0ng",.5,(n,t)=>{n.add(It(.11,.32),"#5a3a24",{r:[ut,0,0]}),n.ball(.11,"#ffffff",{p:[0,.06,.3],det:2}),n.add(gt(.035,.13,6),"#ffb02e",{p:[0,.04,.42],r:[ut+.3,0,0]}),pe(n,0,.1,.37,.06,.015);for(let e of[-1,1])n.box(.5,.03,.28,"#6b4630",{p:[e*.32,.08,.02],r:[0,0,e*.22]}),n.box(.42,.025,.22,"#4a2f1e",{p:[e*.74,.15,-.02],r:[0,e*.15,e*.08]});n.box(.2,.02,.24,"#ffffff",{p:[0,0,-.34]})},{v:1,float:.3,lift:3.6,water:!0});E("animal","squirrel","S\xF3c",.22,(n,t)=>{let e=Y(t,"#b8602c","#7a7480");n.add(K(.1),e,{p:[0,.13,0],s:[.9,1.3,1]}),n.add(K(.07),"#fff0dc",{p:[0,.13,.05],s:[.8,1.2,.7]}),n.add(K(.085),e,{p:[0,.32,.04]}),Bi(n,e,.05,.42,.02,.022,{cone:6}),pe(n,0,.34,.11,.04,.014),Fe(n,[[0,.06,-.1],[0,.22,-.24],[0,.42,-.2],[0,.5,-.3]],.07,.08,e),n.ball(.08,e,{p:[0,.5,-.28],det:2}),n.ball(.04,"#8a5a30",{p:[0,.2,.14],det:1})},{...Ee,v:2});E("animal","hedgehog","Nh\xEDm",.22,(n,t)=>{n.add(K(.14),"#e8c8a0",{p:[0,.11,.04],s:[.95,.8,1.2]});let e=Ut(4);N(46,()=>{let i=e()*Q*2,s=e()*ut,r=Math.cos(i)*Math.cos(s),a=Math.sin(s),o=Math.sin(i)*Math.cos(s);o>.55||n.add(gt(.022,.12,4),e()<.5?"#6b4a34":"#8a6a4c",{p:[r*.15,.13+a*.12,o*.17-.02],r:[o*1.3,0,-r*1.3]})}),n.ball(.025,"#1d1a20",{p:[0,.12,.24],det:1}),pe(n,0,.16,.185,.045,.013)},{...Ee,v:1});E("animal","koala","G\u1EA5u koala",.35,(n,t)=>{n.cyl(.09,.12,1.4,"#8a6a4c",{p:[0,.6,-.1],seg:9}),qr(n,0,1.5,-.1,[.42,.3,.42],"#4a8a50","#9cc870"),n.add(K(.17),"#9aa0ae",{p:[0,.62,.1],s:[1,1.15,.9]}),n.add(K(.15),"#a8aebc",{p:[0,.9,.1]}),Bi(n,"#a8aebc",.16,.99,.08,.08),Bi(n,"#ffd0d5",.16,.99,.12,.05),n.add(K(.045,8,6),"#2a2a34",{p:[0,.89,.245],s:[.8,1.2,.6]}),pe(n,0,.94,.22,.065,.018);for(let e of[-1,1])n.add(It(.045,.16),"#9aa0ae",{p:[e*.13,.72,0],r:[ut,0,0]}),n.add(It(.05,.14),"#9aa0ae",{p:[e*.12,.48,0],r:[ut,0,0]})},{v:1});E("animal","camel","L\u1EA1c \u0111\xE0",.55,(n,t)=>{let e="#d8a868";Sn(n,e,{l:.5,r:.2,y:.72,lr:.045});for(let i of[-.17,.17])n.add(K(.15),"#c99858",{p:[0,.95,i],s:[.9,1.1,.9]});Fe(n,[[0,.75,.4],[0,.72,.62],[0,1,.74],[0,1.2,.74]],.085,.065,e),n.add(K(.1),e,{p:[0,1.24,.83],s:[.85,.8,1.5]}),pe(n,0,1.29,.84,.075,.018),Bi(n,e,.08,1.34,.74,.03),n.box(.44,.03,.16,Y(t,ie,ve),{p:[0,.93,0]})},{...Ee,v:2});E("animal","dino","Kh\u1EE7ng long b\u1EA1o ch\xFAa",.7,(n,t)=>{let e=Y(t,"#6fae4a","#c9683c","#5a8ac0"),i="#e8e0a8";n.add(It(.27,.35),e,{p:[0,.85,0],r:[.9,0,0]}),n.add(It(.19,.3),i,{p:[0,.8,.1],r:[.9,0,0]}),D(n,.36,.32,.55,e,[0,1.42,.45],{q:.12}),D(n,.3,.08,.42,i,[0,1.24,.48]),N(5,s=>n.add(gt(.02,.07,4),"#ffffff",{p:[.15,1.28,.3+s*.1],r:[Q,0,0]})),N(5,s=>n.add(gt(.02,.07,4),"#ffffff",{p:[-.15,1.28,.3+s*.1],r:[Q,0,0]})),pe(n,0,1.53,.45,.18,.035),Fe(n,[[0,.75,-.25],[0,.5,-.6],[0,.35,-.95],[0,.4,-1.2]],.19,.04,e);for(let s of[-1,1])n.add(It(.13,.25),e,{p:[s*.2,.5,-.05]}),n.add(It(.08,.24),e,{p:[s*.2,.22,-.02]}),n.add(K(.12,8,6),e,{p:[s*.2,.07,.06],s:[1,.6,1.5]}),n.bar([s*.22,1.02,.28],[s*.24,.9,.46],.035,e);N(6,s=>n.add(gt(.06,.15,4),"#ffb42e",{p:[0,1.32-s*.2,.1-s*.13],r:[-.8,0,0]}))},{...Ee,v:3});E("animal","longneck","Kh\u1EE7ng long c\u1ED5 d\xE0i",1,(n,t)=>{let e=Y(t,"#5fa8a0","#8a9a5a","#9a7ab8");Sn(n,e,{l:.7,r:.4,y:.75,lr:.13,belly:"#e8ecc8"}),Fe(n,[[0,.95,.6],[0,1.4,.95],[0,2,1.05],[0,2.4,1.2]],.2,.1,e),n.add(K(.17),e,{p:[0,2.45,1.32],s:[.85,.8,1.35]}),pe(n,0,2.52,1.38,.13,.028),Fe(n,[[0,.8,-.65],[0,.6,-1.1],[0,.4,-1.5],[0,.45,-1.8]],.2,.04,e)},{...Ee,v:3,oval:[.6,1.2]});E("animal","dragon","R\u1ED3ng nh\u1ECF",.8,(n,t)=>{let e=Y(t,"#d8382f","#3f9a6a","#7a5fd8","#e8a02e"),i=Y(t,"#ffd98a","#e8f0a0","#ffd0f0","#fff0c0");n.add(It(.24,.4),e,{p:[0,.62,0],r:[1,0,0]}),n.add(It(.17,.36),i,{p:[0,.57,.08],r:[1,0,0]}),Fe(n,[[0,.8,.28],[0,1.05,.4],[0,1.25,.42]],.13,.11,e),n.add(K(.2),e,{p:[0,1.36,.48],s:[.95,.85,1.25]}),pe(n,0,1.44,.62,.12,.03);for(let s of[-1,1])n.add(gt(.045,.24,6),ne,{p:[s*.1,1.58,.34],r:[-.5,0,0]}),n.add(De([[0,0],[.95,.55],[.85,.1],[.6,.12],[.5,-.12],[.28,-.02]],.03),i,{p:[s*.16,.85,-.08],r:[0,s>0?.3:Q-.3,0],sway0:.02}),n.add(It(.09,.15),e,{p:[s*.2,.25,.02]}),n.add(K(.09,8,6),e,{p:[s*.2,.06,.1],s:[1,.6,1.5]});Fe(n,[[0,.5,-.35],[0,.3,-.7],[.1,.25,-1],[.2,.4,-1.2]],.15,.04,e),n.add(gt(.1,.2,4),ne,{p:[.22,.5,-1.26],r:[-.4,0,0]}),N(5,s=>n.add(gt(.05,.13,4),ne,{p:[0,1.12-s*.13,.2-s*.14],r:[-.7,0,0]}))},Ee);E("animal","dolphin","C\xE1 heo",.6,(n,t)=>{n.push([0,.1,0],[-.45,0,0]),um(n,"#5a8ab8","#e8f2fa",.6,.19),n.add(It(.05,.14),"#5a8ab8",{p:[0,.1,.64],r:[ut,0,0]}),pe(n,0,.17,.46,.13,.02),n.add(De([[-.14,0],[.14,0],[-.12,.26]],.03),"#4a7aa8",{p:[.015,.27,0],r:[0,ut,0]});for(let e of[-1,1])n.add(K(.12,8,5),"#4a7aa8",{p:[e*.2,.02,.15],s:[1.2,.2,.6],r:[0,0,-e*.5]}),n.add(K(.13,8,5),"#4a7aa8",{p:[e*.11,.14,-.66],s:[1.2,.2,.7],r:[0,e*.5,0]});n.pop()},{...dd,v:1});E("animal","whale","C\xE1 voi",1.2,(n,t)=>{let e=Y(t,"#3f6fa8","#5a6a80");n.add(K(1,26,16),e,{p:[0,.25,0],s:[.62,.55,1.15]}),n.add(K(1,22,12),"#dfeaf4",{p:[0,.12,.06],s:[.57,.46,1.05]}),pe(n,0,.3,.78,.44,.04),Fe(n,[[0,.25,-.95],[0,.45,-1.3],[0,.85,-1.45]],.24,.1,e);for(let i of[-1,1])n.add(K(.28,10,6),e,{p:[i*.24,.95,-1.5],s:[1.3,.22,.7],r:[0,i*.4,i*.3]}),n.add(K(.26,10,6),e,{p:[i*.66,.05,.2],s:[1.2,.2,.6],r:[0,0,-i*.4]})},{...dd,v:2,spray:[0,.85,.3],oval:[.8,1.4]});E("animal","shark","C\xE1 m\u1EADp",.7,(n,t)=>{n.push([0,-.06,0]),um(n,"#6a7a90","#f0f4f8",.75,.22),n.add(De([[-.2,0],[.2,0],[-.2,.4]],.04),"#5a6a80",{p:[.02,.28,0],r:[0,ut,0]}),n.add(De([[-.14,-.2],[.1,0],[-.18,.36]],.04),"#5a6a80",{p:[.02,.14,-.78],r:[0,ut,0]}),pe(n,0,.2,.55,.13,.022);for(let e of[-1,1])n.add(K(.17,8,5),"#5a6a80",{p:[e*.24,.04,.15],s:[1.2,.18,.6],r:[0,0,-e*.3]});n.pop()},{...dd,v:1});E("animal","koi","\u0110\xE0n c\xE1 koi",.5,(n,t)=>{N(5,(e,i)=>{n.push([Math.cos(i)*.3,0,Math.sin(i)*.3],[0,-i+.4,0],.8);let s=Y(e+t,"#ff7a2e","#ffffff","#e8364a","#ffc02e","#ffffff");n.add(K(1,14,8),s,{p:[0,.02,0],s:[.065,.06,.2]}),n.ball(.04,"#ff5a2e",{p:[0,.06,.05],det:1,s:[1,.5,1.3]}),n.add(gt(.07,.14,4),s,{p:[0,.02,-.24],r:[ut,0,0],s:[1,1,.25]}),n.pop()})},{water:!0,land:!1,bob:!0,v:3});E("animal","octopus","B\u1EA1ch tu\u1ED9c",.5,(n,t)=>{let e=Y(t,"#e0608a","#8a63d2","#ff8a4a");n.add(K(.28),e,{p:[0,.48,0],s:[1,1.15,1],top:"#ffc4d8"}),pe(n,0,.44,.26,.1,.045);for(let i of[-1,1])n.ball(.018,"#ffffff",{p:[i*.1+.015,.46,.3],det:1});N(8,(i,s)=>Fe(n,[[Math.cos(s)*.16,.22,Math.sin(s)*.16],[Math.cos(s)*.38,.06,Math.sin(s)*.38],[Math.cos(s+.3)*.55,.08,Math.sin(s+.3)*.55],[Math.cos(s+.5)*.58,.24,Math.sin(s+.5)*.58]],.07,.03,e))},{...Ee,v:3,water:!0,bob:!0});E("animal","seal","H\u1EA3i c\u1EA9u",.4,(n,t)=>{let e=Y(t,"#7a8498","#e8ecf2");n.add(K(1,20,12),e,{p:[0,.16,-.08],s:[.2,.17,.46]}),n.add(It(.12,.16),e,{p:[0,.32,.24],r:[.3,0,0]}),n.add(K(.13),e,{p:[0,.48,.3]}),n.add(K(.06),"#f4f6fa",{p:[0,.44,.41],s:[1.2,.8,.8]}),n.ball(.022,"#1d2230",{p:[0,.47,.46],det:1}),pe(n,0,.51,.4,.06,.022);for(let i of[-1,1])n.add(K(.11,8,5),e,{p:[i*.22,.05,.15],s:[1.2,.3,.6]}),n.add(K(.09,8,5),e,{p:[i*.08,.14,-.56],s:[.8,.3,1.3],r:[0,i*.4,0]});n.ball(.11,ie,{p:[0,.7,.36],det:2})},{...Ee,v:2,water:!0});var mr=["#f5cba7","#e0a878","#b87a50","#ffdcc0"];function zi(n,t={}){let{shirt:e=ve,pants:i="#3a4a6a",skin:s=mr[0],hair:r="#3a2a20",dress:a,armL:o=.25,armR:l=-.25,fwdL:c=0,fwdR:h=0,long:d}=t;if(a)n.add(gt(.23,.46,16),a,{p:[0,.25,0]});else for(let f of[-1,1])n.add(It(.06,.18),i,{p:[f*.08,.16,0]}),n.add(K(.07,8,5),"#3a3038",{p:[f*.08,.03,.03],s:[.9,.6,1.3]});n.add(It(.13,.17),e,{p:[0,.46,0]});for(let[f,u,g]of[[-1,o,c],[1,l,h]])n.push([f*.15,.55,0],[-g,0,-u]),n.add(It(.042,.16),e,{p:[0,-.09,0]}),n.ball(.045,s,{p:[0,-.22,0],det:1}),n.pop();n.ball(.15,s,{p:[0,.76,.01],det:2}),pe(n,0,.77,.145,.055,.017);for(let f of[-1,1])n.ball(.022,"#ff9f9a",{p:[f*.09,.725,.12],det:1});r&&(n.add(Mi(.163,16,10),r,{p:[0,.77,-.015],r:[-.25,0,0]}),d&&n.add(It(.1,.16),r,{p:[0,.66,-.09]}))}var pm=n=>n.add(gt(.29,.18,20),"#f0d898",{p:[0,.93,0],top:"#fff0c4"}),Li={...Ee};E("folk","farmer","B\xE1c n\xF4ng d\xE2n",.28,(n,t)=>{zi(n,{shirt:Y(t,"#6b4a34","#3f5f8a","#7a7f5a","#8a3f4a"),skin:mr[1],armR:-.5,fwdR:.5}),pm(n),n.bar([.26,0,.16],[.24,1.05,.1],.018,ae),n.box(.16,.04,.1,"#8a909c",{p:[.26,.03,.2]})},Li);E("folk","aodai","C\xF4 g\xE1i \xE1o d\xE0i",.28,(n,t)=>{let e=Y(t,"#ffffff","#ff8fb0","#8fc8e8","#ffd34f");zi(n,{shirt:e,pants:"#ffffff",skin:mr[3],long:!0}),n.add(new Dt(.13,.2,.42,14,1,!0),e,{p:[0,.27,0]}),pm(n)},Li);E("folk","fisher","Ng\u01B0\u1EDDi c\xE2u c\xE1",.3,(n,t)=>{zi(n,{shirt:Y(t,"#ffc02e",ve,ie,_n),pants:"#4a5a4a",fwdL:1.1,fwdR:1.1}),n.cyl(.21,.21,.025,"#c9a868",{p:[0,.86,0],seg:16}),n.cyl(.13,.14,.1,"#d8b878",{p:[0,.9,0],seg:14}),n.bar([.1,.48,.2],[.2,1.3,1],.014,"#8a5a34"),n.bar([.2,1.3,1],[.2,.05,1.1],.004,"#ffffff",{seg:3}),n.cyl(.08,.07,.14,ve,{p:[-.3,.07,.05],seg:10})},{...Li,water:!1});E("folk","kid","Em b\xE9 th\u1EA3 b\xF3ng",.28,(n,t)=>{n.push([0,0,0],[0,0,0],.8),zi(n,{shirt:Y(t,"#ffd34f","#ff8fb0","#7fd0a0","#8fc8ff"),pants:Y(t,ve,"#8a63d2",ie,"#e8963a"),skin:mr[t%4],armR:-2.5,long:t%2===1}),n.pop(),n.bar([.24,.62,0],[.34,1.4,0],.005,"#ffffff",{seg:3}),N(3,e=>n.add(K(.14,14,10),Bn[(e+t)%5]==="#ffffff"?"#5fb8ff":Bn[(e+t)%5],{p:[.34+(e-1)*.16,1.5+(e===1?.14:0),0],s:[1,1.2,1],glow:.3,sway0:.05}))},Li);E("folk","chef","\u0110\u1EA7u b\u1EBFp",.28,(n,t)=>{zi(n,{shirt:"#ffffff",pants:"#3a3f52",skin:mr[t%4],fwdR:1.2,hair:null}),n.cyl(.14,.13,.14,"#ffffff",{p:[0,.92,0],seg:14}),N(5,(e,i)=>n.ball(.09,"#ffffff",{p:[Math.cos(i)*.08,1.03,Math.sin(i)*.08],det:1})),n.box(.1,.05,.02,ie,{p:[0,.62,.11]}),n.cyl(.14,.1,.03,"#4a5060",{p:[.17,.5,.3],seg:14}),n.add(K(.05,8,5),"#ffd23f",{p:[.17,.53,.3],s:[1.2,.4,1.2]})},Li);E("folk","knight","Hi\u1EC7p s\u0129",.3,(n,t)=>{let e=Y(t,ie,ve,"#8a63d2","#e8a02e");zi(n,{shirt:"#b8c0ce",pants:"#8a94a6",armR:-.6,hair:null}),n.ball(.17,"#c8d0dc",{p:[0,.77,0],det:2}),n.box(.22,.035,.06,"#22283a",{p:[0,.78,.145]}),n.add(It(.03,.14),e,{p:[0,1,-.04],r:[.6,0,0]}),n.add(De([[-.14,.17],[.14,.17],[.14,-.05],[0,-.2],[-.14,-.05]],.03),e,{p:[-.24,.42,.12]}),n.add(ws(.07,.03,5,.01),ne,{p:[-.24,.45,.15]}),n.box(.035,.62,.015,"#e8eef6",{p:[.32,.68,.08]}),n.box(.16,.03,.03,ne,{p:[.32,.38,.08]})},Li);E("folk","santa","\xD4ng gi\xE0 Noel",.35,(n,t)=>{zi(n,{shirt:"#d8322c",pants:"#d8322c",hair:null,armR:-2.2}),n.add(K(.2),"#d8322c",{p:[0,.44,.02],s:[1,.95,.95]}),n.add(Ht(.195,.025,6,20),"#2a2024",{p:[0,.42,.02],r:[ut,0,0]}),n.box(.07,.06,.02,ne,{p:[0,.42,.22]}),n.add(K(.13),"#ffffff",{p:[0,.66,.1],s:[1,1.1,.6]}),n.ball(.025,"#ff8f8a",{p:[0,.755,.165],det:1}),n.add(Ht(.14,.04,7,18),"#ffffff",{p:[0,.86,0],r:[ut,0,0]}),n.add(gt(.14,.3,12),"#d8322c",{p:[.03,1,-.02],r:[0,0,-.3]}),n.ball(.05,"#ffffff",{p:[.09,1.15,-.02],det:1}),n.ball(.2,"#8a5a34",{p:[-.3,.3,-.12],det:2})},{...Li,v:1});E("folk","astro","Phi h\xE0nh gia",.3,(n,t)=>{zi(n,{shirt:"#f4f6fa",pants:"#f4f6fa",hair:null,armR:-2.4}),D(n,.28,.34,.14,"#c8d0dc",[0,.48,-.17]),n.ball(.2,"#f4f6fa",{p:[0,.78,0],det:3}),n.add(K(.16,16,10),Y(t,"#ffb84a","#3a5a9a"),{p:[0,.78,.07],s:[1,.8,.9],glow:.4}),n.box(.12,.08,.03,ie,{p:[0,.5,.13]})},{...Li,v:2});E("folk","pirate","C\u01B0\u1EDBp bi\u1EC3n",.3,(n,t)=>{zi(n,{shirt:Y(t,"#8a2f3a","#2f4a7a"),pants:"#3a3038",skin:mr[1],armR:-.9}),n.box(.3,.07,.24,ne,{p:[0,.36,0]}),n.add(K(.17,14,8),"#22242e",{p:[0,.9,0],s:[1,.62,.9]}),n.add(De([[-.3,.02],[-.16,-.05],[.16,-.05],[.3,.02],[.13,.17],[0,.2],[-.13,.17]],.04),"#22242e",{p:[0,.9,.11],r:[-.12,0,0]}),n.ball(.04,"#ffffff",{p:[0,.97,.15],det:1}),n.add(K(.04,8,6),"#22242e",{p:[.055,.775,.14],s:[1,1,.5]}),n.add(Ht(.24,.018,5,14,1.7),"#d5dce8",{p:[.28,.62,.05],r:[0,0,-.4]})},{...Li,v:2});E("folk","wizardman","Ph\xE1p s\u01B0",.3,(n,t)=>{let e=Y(t,"#5a3fa0","#2f5f9a","#2f7a5a");zi(n,{shirt:e,dress:e,hair:null,armR:-.5}),n.add(gt(.11,.34,12),"#f0f0f4",{p:[0,.56,.1],r:[Q,0,0]}),n.cyl(.24,.24,.025,e,{p:[0,.87,0],seg:18}),n.add(gt(.15,.42,14),e,{p:[0,1.08,0],r:[-.12,0,.1]}),n.add(ws(.05,.02,5,.01),ne,{p:[0,1,.13]}),n.bar([.27,0,.06],[.27,1.05,.06],.02,mt),n.ball(.07,"#8ff0ff",{p:[.27,1.1,.06],det:2,glow:6})},{...Li,v:3,light:[.27,1.1,.2]});E("folk","princess","C\xF4ng ch\xFAa",.3,(n,t)=>{let e=Y(t,"#ff9fc8","#8fc8ff","#ffe08a","#c8a8ff");zi(n,{shirt:e,dress:e,skin:mr[3],hair:Y(t,"#f0c050","#5a3424","#2a2024","#c8602c"),long:!0}),N(5,(i,s)=>n.add(gt(.025,.08,5),ne,{p:[Math.cos(s)*.08,.95,Math.sin(s)*.08]})),n.add(Ht(.08,.015,5,16),ne,{p:[0,.91,0],r:[ut,0,0]})},Li);E("folk","guitar","Ng\u01B0\u1EDDi ch\u01A1i \u0111\xE0n",.35,(n,t)=>{zi(n,{shirt:Y(t,"#4a5a6a","#c9683c","#4f9070"),skin:mr[t%4],fwdL:1,fwdR:.9,armL:-.3,armR:.2}),n.push([0,.42,.2],[0,0,.45]),n.add(K(.12,14,8),"#c98a3a",{p:[-.08,0,0],s:[1.1,1,.4]}),n.add(K(.09,12,8),"#c98a3a",{p:[.06,0,0],s:[1,1,.5]}),tn(n,.035,.01,"#3a2418",[0,0,.045]),n.box(.42,.035,.025,"#5b3a24",{p:[.3,0,.02]}),n.box(.09,.06,.03,"#3a2418",{p:[.53,0,.02]}),n.pop()},{...Li,v:3});E("folk","minibot","Robot nh\u1ECF",.3,(n,t)=>{let e=Y(t,"#8fd0e8","#ffb06a","#b8e08a","#ffa8c0");D(n,.32,.32,.26,e,[0,.32,0],{q:.07}),D(n,.36,.28,.28,"#f4f6fa",[0,.64,0],{q:.1}),n.box(.28,.17,.02,"#1a2338",{p:[0,.64,.14]});for(let i of[-1,1])n.ball(.03,"#8ff3ff",{p:[i*.065,.65,.15],det:1,glow:4}),n.cyl(.05,.06,.16,"#59627c",{p:[i*.09,.08,0],seg:9}),n.add(It(.035,.13),"#59627c",{p:[i*.21,.33,.03],r:[.3,0,i*.3]});n.cyl(.01,.01,.13,"#59627c",{p:[0,.83,0],seg:5}),n.ball(.035,"#ff6a5a",{p:[0,.91,0],det:1,glow:5})},Li);var ja="#e8f0ec";E("gauge","battery","C\u1ED9t pin",.5,(n,t)=>{n.cyl(.48,.52,.5,"#8a909c",{p:[0,-.05,0],seg:24}),n.cyl(.46,.46,.1,Qt,{p:[0,.25,0],seg:24}),n.cyl(.46,.46,.1,Qt,{p:[0,1.95,0],seg:24}),n.cyl(.18,.18,.14,"#c8ced8",{p:[0,2.06,0],seg:16}),N(6,(e,i)=>n.cyl(.03,.03,1.6,"#d5dae6",{p:[Math.cos(i)*.43,1.1,Math.sin(i)*.43],seg:6})),N(3,e=>n.add(Ht(.43,.016,5,26),"#d5dae6",{p:[0,.7+e*.4,0],r:[ut,0,0]}))},{v:1,gauge:"y",part:{off:[0,.3,0],f:n=>n.add(new Dt(.36,.36,1.6,24),ja,{p:[0,.8,0],glow:1.6})}});E("gauge","thermo","C\u1ED9t nhi\u1EC7t k\u1EBF",.45,(n,t)=>{D(n,.8,.5,.5,"#a89c98",[0,-.05,0]),D(n,.62,2.5,.14,je,[0,1.4,0],{q:.06}),N(9,e=>n.box(e%4===0?.16:.1,.02,.02,"#5a6072",{p:[.2,.75+e*.2,.08]})),n.cyl(.075,.075,1.8,"#d5dae6",{p:[-.03,1.55,.06],seg:14}),n.ball(.17,"#ff5a4a",{p:[-.03,.5,.1],det:2,glow:1.5})},{v:1,gauge:"y",inv:!0,part:{off:[-.03,.62,.1],f:n=>n.add(new Dt(.07,.07,1.8,14),ja,{p:[0,.9,0],glow:1.6})}});E("gauge","board","B\u1EA3ng g\u1ED7 c\xF3 thanh",.7,(n,t)=>{for(let e of[-.6,.6])D(n,.12,1.9,.12,mt,[e,.7,0]);D(n,1.6,.8,.1,ae,[0,1.3,.04]),D(n,1.5,.7,.1,Y(t,"#fff0d8","#2f4a3f","#24305a"),[0,1.3,.06]),n.box(1.24,.22,.03,"#2a3044",{p:[0,1.2,.115]}),tn(n,.09,.03,ne,[-.52,1.5,.115],{glow:1});for(let e of[1.54,1.46])n.box(.7,.035,.02,Y(t,"#8a6a4a","#e8f0e0","#d5e0ff"),{p:[.05,e,.115]});ei(n,1.7,.4,.22,1.7,yn[0][0],.06)},{v:3,gauge:"x",oval:[.8,.25],part:{off:[-.6,1.2,.13],f:n=>n.box(1.2,.17,.03,ja,{p:[.6,0,0],glow:1.6})}});E("gauge","hourglass","\u0110\u1ED3ng h\u1ED3 c\xE1t",.5,(n,t)=>{for(let e of[.12,1.72])n.cyl(.5,.5,.14,mt,{p:[0,e,0],seg:22});N(4,(e,i)=>n.cyl(.04,.04,1.55,ae,{p:[Math.cos(i)*.42,.92,Math.sin(i)*.42],seg:7})),n.add(Ht(.09,.04,6,14),ne,{p:[0,.92,0],r:[ut,0,0]});for(let e of[0,Q])N(8,(i,s)=>n.bar([Math.cos(s)*.34,e?.2:1.64,Math.sin(s)*.34],[Math.cos(s)*.07,.92,Math.sin(s)*.07],.008,"#d8eef5",{seg:4}));n.add(gt(.3,.3,18),"#f0c868",{p:[0,.35,0]})},{v:1,gauge:"y",part:{off:[0,.94,0],f:n=>n.add(new Dt(.33,.05,.62,18),ja,{p:[0,.31,0],glow:.8})}});E("gauge","flagpole","C\u1EDD b\xE1o m\u1EE9c",.35,(n,t)=>{n.cyl(.2,.26,.4,Za,{p:[0,0,0],seg:14}),n.cyl(.035,.045,3.1,"#f6efe4",{p:[0,1.55,0],seg:8}),n.ball(.08,ne,{p:[0,3.14,0],det:1}),N(4,e=>n.box(.14,.02,.03,"#8a909c",{p:[0,.7+e*.6,0]}))},{v:1,gauge:"up",travel:2,part:{off:[.05,.75,0],f:n=>n.add(De([[0,-.25],[.85,-.12],[.65,0],[.85,.16],[0,.28]],.03),ja,{p:[0,0,-.015],glow:.8,sway0:0})}});E("gauge","beacon","Th\xE1p \u0111\xE8n m\xE0u",.5,(n,t)=>{n.cyl(.4,.48,.5,"#8a909c",{p:[0,0,0],seg:20}),n.cyl(.13,.2,1.5,Qt,{p:[0,.95,0],seg:14}),n.cyl(.36,.28,.1,Qt,{p:[0,1.7,0],seg:20}),N(6,(e,i)=>n.cyl(.02,.02,.55,Qt,{p:[Math.cos(i)*.31,2,Math.sin(i)*.31],seg:5})),n.add(gt(.42,.34,20),Qt,{p:[0,2.45,0]})},{v:1,gauge:"c",light:[0,2,.4],part:{off:[0,2,0],f:n=>n.add(K(.26,20,14),ja,{glow:5})}});var md=[["tree","C\xE2y"],["garden","Hoa v\xE0 v\u01B0\u1EDDn"],["house","Nh\xE0"],["city","Ph\u1ED1 v\xE0 xe"],["road","\u0110\u01B0\u1EDDng v\xE0 r\xE0o"],["deco","Trang tr\xED"],["fun","Vui ch\u01A1i"],["fest","L\u1EC5 h\u1ED9i"],["nature","\u0110\xE1 v\xE0 bi\u1EC3n"],["animal","Con v\u1EADt"],["folk","Nh\xE2n v\u1EADt"],["gauge","B\u1EA3ng s\u1ED1 li\u1EC7u"]],ud=new Map;function Ss(n,t,e){let i=n+"|"+t+(e?"p":"");if(!ud.has(i)){let s=new ti(t*31+7);e?jt[n].part.f(s):jt[n].f(s,t),ud.set(i,s.geometry())}return ud.get(i)}var pd={};function mm(n){if(!(n in pd)){let t=Ss(n,0);t.computeBoundingBox();let e=t.boundingBox.max.y,i=jt[n].part;if(i){let s=Ss(n,0,!0);s.computeBoundingBox(),e=Math.max(e,i.off[1]+s.boundingBox.max.y)}pd[n]=e+(jt[n].lift||0)+(jt[n].float?.35:0)}return pd[n]}var gm=n=>String(n).padStart(2,"0"),b3=n=>{if(n<=0)return"\u0111ang \u0111\u1EB7t l\u1EA1i";let t=Math.ceil(n/6e4),e=Math.floor(t/1440),i=Math.floor(t%1440/60),s=t%60;return e?`${e} ng\xE0y ${i} gi\u1EDD`:i?`${i} gi\u1EDD ${gm(s)} ph\xFAt`:`${s} ph\xFAt`},T3=n=>{let t=Math.max(0,Math.ceil(n/6e4));return t>=1440?`${Math.floor(t/1440)} ng\xE0y ${Math.floor(t%1440/60)}h`:t>=60?`${Math.floor(t/60)}h ${gm(t%60)}m`:t+"m"},Ws={five:"Phi\xEAn 5 gi\u1EDD",week:"Quota tu\u1EA7n",fiveReset:"Gi\u1EDD \u0111\u1EB7t l\u1EA1i phi\xEAn",weekReset:"Gi\u1EDD \u0111\u1EB7t l\u1EA1i tu\u1EA7n",status:"Claude \u0111ang l\xE0m g\xEC"},gd=[["light","H\u1EA3i \u0111\u0103ng","\u0111\xE8n s\xE1ng t\u1ED1i theo m\u1EE9c c\xF2n l\u1EA1i"],["lake","H\u1ED3 n\u01B0\u1EDBc","n\u01B0\u1EDBc \u0111\u1EA7y v\u01A1i theo m\u1EE9c c\xF2n l\u1EA1i"],["ship","Con t\xE0u","c\xE0ng g\u1EA7n b\u1EBFn l\xE0 c\xE0ng s\u1EAFp h\u1EBFt"],["robot","Robot","n\xF3i s\u1ED1 li\u1EC7u b\u1EB1ng l\u1EDDi"]],xd=[["Ki\u1EC3u quen thu\u1ED9c",{light:"five",lake:"week",ship:"weekReset",robot:"status"}],["G\u1ECDn: robot v\xE0 t\xE0u",{robot:"five",ship:"week"}],["Kh\xF4ng hi\u1EC7n g\xEC",{}]],J0=n=>n&&typeof n=="object"?Object.fromEntries(gd.map(([t])=>[t,Object.hasOwn(Ws,n[t])?n[t]:""])):null,Yr={ok:"#41dc9c",wk:"#47a8ff",o:"#ffb13d",r:"#ff6352",off:"#93a4c4"};function Ja(n,t,e=Date.now()){let i=n&&n.five,s=n&&n.week,r=n&&n.error?"ch\u01B0a c\xF3 s\u1ED1 li\u1EC7u":"\u0111ang ch\u1EDD s\u1ED1 li\u1EC7u",a={title:Ws[t]||"",text:r,used:null,left:.7,lv:"",hue:Yr.off,ok:!1};if(t==="five"||t==="week"){let o=t==="five"?i:s;if(!o)return a;let l=o.left<=10?"r":o.left<=25?"o":"",c=Math.round(100-o.left);return{title:Ws[t],text:`\u0111\xE3 d\xF9ng ${c}%${o.resetAt&&t==="five"?" \xB7 \u0111\u1EB7t l\u1EA1i sau "+T3(o.resetAt-e):""}`,used:c,left:Gt(o.left/100),lv:l,hue:l?Yr[l]:t==="five"?Yr.ok:Yr.wk,ok:!0}}if(t==="fiveReset"||t==="weekReset"){let o=t==="fiveReset"?i:s,l=t==="fiveReset"?5:168;return!o||!o.resetAt?a:{title:t==="fiveReset"?"\u0110\u1EB7t l\u1EA1i phi\xEAn":"\u0110\u1EB7t l\u1EA1i tu\u1EA7n",text:o.resetAt<=e?"\u0111ang \u0111\u1EB7t l\u1EA1i":"sau "+b3(o.resetAt-e),used:null,left:Gt((o.resetAt-e)/36e5/l),lv:"",hue:"#c9b2ff",ok:!0}}if(t==="status"){let o=i&&i.left<=2,l=n&&n.running;return{title:"",text:o?"H\u1EBFt quota phi\xEAn, ngh\u1EC9 ch\xFAt":l?"Claude \u0111ang l\xE0m vi\u1EC7c\u2026":"Claude \u0111ang r\u1EA3nh",used:null,left:o?0:l?1:.3,lv:o?"r":l?"on":"",hue:o?Yr.r:l?Yr.ok:Yr.off,ok:!0}}return a}var Zr=window.chrome&&window.chrome.webview,Xs=!!Zr,xm={},ss=(n,t)=>(xm[n]||=[]).push(t),A3=n=>(xm[n.type]||[]).forEach(t=>t(n)),Kr=(n,t={})=>Zr&&Zr.postMessage(JSON.stringify({cmd:n,...t}));Zr&&Zr.addEventListener("message",n=>{try{A3(typeof n.data=="string"?JSON.parse(n.data):n.data)}catch(t){console.error(t)}});var vm="claude-island",ym=!1;function _m(n){if(ym)return;let t=JSON.stringify(n);if(Zr)Kr("save",{data:t});else try{localStorage.setItem(vm,t)}catch{}}function Mm(){return new Promise(n=>{if(!Zr){let i=null;try{i=JSON.parse(localStorage.getItem(vm))}catch{}return n({state:i,theme:null})}let t=!1,e=i=>{t||(t=!0,n(i))};ss("boot",i=>{let s=null;try{s=i.state?JSON.parse(i.state):null}catch{}e({state:s,theme:i.theme})}),Kr("ready"),setTimeout(()=>{t||(ym=!0),e({state:null,theme:null})},15e3)})}var Sm="https://nominatim.openstreetmap.org/",wm="https://api.bigdatacloud.net/data/reverse-geocode-client?",E3=()=>new Promise(n=>{if(!navigator.geolocation)return n(null);let t=setTimeout(()=>n(null),21e3),e=i=>{clearTimeout(t),n(i)};navigator.geolocation.getCurrentPosition(i=>e(i.coords),()=>e(null),{enableHighAccuracy:!0,timeout:2e4,maximumAge:12e4})});async function Q0(n){let t=new AbortController,e=setTimeout(()=>t.abort(),12e3);try{let i=await fetch(n,{signal:t.signal});if(!i.ok)throw new Error("HTTP "+i.status);return await i.json()}finally{clearTimeout(e)}}var vd=n=>n.filter((t,e)=>t&&n.findIndex(i=>i&&i.toLowerCase()===t.toLowerCase())===e);function bm(n,t=0){let e=t<400&&n.road?(t<45&&n.house_number?n.house_number+" ":"")+n.road:null,i=t<1500&&(n.neighbourhood||n.hamlet)||null,s=n.quarter||n.suburb||n.village||n.town||n.city_district||n.municipality||null,r=n.city_district||n.district||n.county||null,a=n.city||n.state||n.province||n.region||null,o=vd([e,i,s,r,n.town,a]);return{name:vd([e,s||i,a]).join(", ")||n.country||"V\u1ECB tr\xED hi\u1EC7n t\u1EA1i",addr:o.join(", ")}}var C3=(n,t)=>Math.hypot((n.lat-t.lat)*111e3,(n.lon-t.lon)*111e3*Math.cos(n.lat*Math.PI/180));async function Tm(n){let t=await E3();if(t){let i={lat:+t.latitude.toFixed(5),lon:+t.longitude.toFixed(5),acc:Math.round(t.accuracy||0),src:"gps",at:Date.now()};if(n&&n.src==="gps"&&n.addr&&C3(n,i)<80)return{...n,at:i.at,acc:Math.min(n.acc||1e9,i.acc)};try{let s=await Q0(Sm+"reverse?"+new URLSearchParams({format:"jsonv2",lat:i.lat,lon:i.lon,zoom:18,addressdetails:1,"accept-language":"vi"}));if(s&&s.address)return{...i,...bm(s.address,i.acc)}}catch{}try{let s=await Q0(wm+new URLSearchParams({latitude:i.lat.toFixed(2),longitude:i.lon.toFixed(2),localityLanguage:"vi"})),r=vd([s.locality,s.city||s.principalSubdivision]).join(", ");return{...i,name:r||"V\u1ECB tr\xED hi\u1EC7n t\u1EA1i",addr:""}}catch{return{...i,name:"V\u1ECB tr\xED hi\u1EC7n t\u1EA1i",addr:""}}}let e=await Q0(wm+new URLSearchParams({localityLanguage:"vi"}));if(typeof e.latitude!="number")throw new Error("no location");return{lat:+e.latitude.toFixed(2),lon:+e.longitude.toFixed(2),src:"ip",at:Date.now(),acc:0,addr:"",name:e.city||e.principalSubdivision||e.locality||"V\u1ECB tr\xED hi\u1EC7n t\u1EA1i"}}async function Am(n){return(await Q0(Sm+"search?"+new URLSearchParams({format:"jsonv2",q:n,limit:6,addressdetails:1,"accept-language":"vi"}))).map(e=>{let i=bm(e.address||{});return{name:e.name&&!i.name.includes(e.name)?e.name+", "+i.name:i.name,addr:e.display_name,sub:e.display_name,lat:+e.lat,lon:+e.lon}})}var eh=[{name:"H\xE0 N\u1ED9i",lat:21.0245,lon:105.8412},{name:"\u0110\xE0 N\u1EB5ng",lat:16.0678,lon:108.2208},{name:"TP. H\u1ED3 Ch\xED Minh",lat:10.823,lon:106.6296},{name:"H\u1EA3i Ph\xF2ng",lat:20.8648,lon:106.6835},{name:"\u0110\xE0 L\u1EA1t",lat:11.9465,lon:108.4419},{name:"C\u1EA7n Th\u01A1",lat:10.0371,lon:105.7883}],R3={0:"Tr\u1EDDi quang",1:"\xCDt m\xE2y",2:"C\xF3 m\xE2y",3:"Nhi\u1EC1u m\xE2y",45:"S\u01B0\u01A1ng m\xF9",48:"S\u01B0\u01A1ng m\xF9 \u0111\xF3ng b\u0103ng",51:"M\u01B0a ph\xF9n nh\u1EB9",53:"M\u01B0a ph\xF9n",55:"M\u01B0a ph\xF9n d\xE0y",56:"M\u01B0a ph\xF9n l\u1EA1nh",57:"M\u01B0a ph\xF9n l\u1EA1nh",61:"M\u01B0a nh\u1EB9",63:"M\u01B0a v\u1EEBa",65:"M\u01B0a to",66:"M\u01B0a b\u0103ng",67:"M\u01B0a b\u0103ng to",71:"Tuy\u1EBFt nh\u1EB9",73:"Tuy\u1EBFt r\u01A1i",75:"Tuy\u1EBFt d\xE0y",77:"H\u1EA1t tuy\u1EBFt",80:"M\u01B0a r\xE0o nh\u1EB9",81:"M\u01B0a r\xE0o",82:"M\u01B0a r\xE0o r\u1EA5t to",85:"M\u01B0a tuy\u1EBFt nh\u1EB9",86:"M\u01B0a tuy\u1EBFt",95:"D\xF4ng",96:"D\xF4ng k\xE8m m\u01B0a \u0111\xE1",97:"D\xF4ng m\u1EA1nh",99:"D\xF4ng m\u1EA1nh, m\u01B0a \u0111\xE1"},nh=n=>R3[n]||"Kh\xF4ng r\xF5";function ih(n,t=50,e=8){let i={51:.18,53:.28,55:.4,56:.25,57:.4,61:.35,63:.6,65:1,66:.4,67:.8,80:.45,81:.7,82:1,95:.85,96:.95,97:1,99:1}[n]||0,s={71:.35,73:.65,75:1,77:.4,85:.45,86:.9}[n]||0,r=n===45||n===48?1:i>.5||s?.3:0,a=Gt(t/100);return(i||s)&&(a=Math.max(a,.8)),n===0&&(a=Math.min(a,.15)),{cloud:a,rain:i,snow:s,fog:r,thunder:n>=95,wind:Gt(e/45)}}var Qa=n=>n<=1?"clear":n===2?"part":n===3?"cloud":n<=48?"fog":n>=95?"storm":n>=71&&n<=77||n===85||n===86?"snow":"rain",th=(n,t)=>Date.parse(n+(n.length===16?":00Z":"T00:00:00Z"))-t*1e3;function P3(n){let t=n.utc_offset_seconds||0,e=n.hourly,i=n.daily,s=n.current;return{off:t,at:Date.now(),cur:{temp:s.temperature_2m,feels:s.apparent_temperature,hum:s.relative_humidity_2m,code:s.weather_code,cloud:s.cloud_cover,wind:s.wind_speed_10m},hours:e.time.map((r,a)=>({t:th(r,t),temp:e.temperature_2m[a],code:e.weather_code[a],cloud:e.cloud_cover[a],wind:e.wind_speed_10m[a],pop:e.precipitation_probability?e.precipitation_probability[a]:null})),days:i.time.map((r,a)=>({t:th(r,t),code:i.weather_code[a],max:i.temperature_2m_max[a],min:i.temperature_2m_min[a],sr:th(i.sunrise[a],t),ss:th(i.sunset[a],t)}))}}async function Em(n){let t=new URLSearchParams({latitude:(+n.lat).toFixed(2),longitude:(+n.lon).toFixed(2),timezone:"auto",forecast_days:6,wind_speed_unit:"kmh",current:"temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,cloud_cover,wind_speed_10m",hourly:"temperature_2m,weather_code,cloud_cover,wind_speed_10m,precipitation_probability",daily:"weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset"}),e=await fetch("https://api.open-meteo.com/v1/forecast?"+t);if(!e.ok)throw new Error("HTTP "+e.status);return P3(await e.json())}async function Cm(n){let t=await fetch("https://geocoding-api.open-meteo.com/v1/search?"+new URLSearchParams({name:n,count:6,language:"vi",format:"json"}));if(!t.ok)throw new Error("HTTP "+t.status);return((await t.json()).results||[]).map(e=>({name:e.name,sub:[e.admin1,e.country].filter(Boolean).join(", "),lat:e.latitude,lon:e.longitude}))}function Rm(){let t=Math.floor((Date.now()+252e5)/864e5)*864e5-252e5,e=[2,3,61,1,80,2],i=[...Array(144)].map((r,a)=>{let o=a%24,l=e[a/24|0];return{t:t+a*36e5,temp:21+5*Math.sin((o-9)/24*6.283)+(a/24|0)*.3,code:l,cloud:{1:20,2:45,3:85,61:95,80:85}[l],wind:9+o%6,pop:l>50?70:10}}),s=i[Math.floor((Date.now()-t)/36e5)];return{off:25200,at:Date.now(),sample:!0,cur:{temp:s.temp,feels:s.temp,hum:74,code:2,cloud:45,wind:11},hours:i,days:e.map((r,a)=>({t:t+a*864e5,code:r,max:26,min:18,sr:t+a*864e5+6.5*36e5,ss:t+a*864e5+17.35*36e5}))}}var Pm=36e5;function Im(n){let{st:t,keep:e}=n,{set:i}=t,s=0,r={wx:null,error:null,shift:0,locating:!1,locateFailed:!1,locatedAt:0,now:()=>Date.now()+r.shift*Pm,at(){let{wx:a,shift:o}=r;if(!a)return null;if(o<.25)return a.cur;let l=r.now();return a.hours.reduce((c,h)=>Math.abs(h.t-l)<Math.abs(c.t-l)?h:c)},async loadWeather(){let a=++s;if(i.city){try{let o=await Em(i.city);a===s&&(r.wx=o,r.error=null)}catch(o){if(a!==s)return;r.error=String(o.message||o),!r.wx&&!Xs&&(r.wx=Rm())}n.hud.update()}},async locate(){if(!(!i.auto||r.locating)){r.locating=!0,r.locatedAt=Date.now(),n.hud.update();try{let a=i.city,o=await Tm(a);if(r.locateFailed=!1,!i.auto||o.src==="ip"&&a&&a.src==="gps"&&Date.now()-a.at<12*Pm)return;let l=a?Math.hypot(a.lat-o.lat,a.lon-o.lon):1/0;i.city=o,e(),(l>.03||!r.wx||r.wx.sample)&&(l>.5&&(r.wx=null),r.loadWeather())}catch{r.locateFailed=!0,i.city||(Xs?n.hud.settings.openCity(!0):(i.city={...eh[0]},r.loadWeather()))}finally{r.locating=!1,n.hud.update()}}},choose(a){i.auto=!1,i.city={name:a.name,lat:a.lat,lon:a.lon,addr:a.addr||""},r.wx=null,e(),n.hud.update(),r.loadWeather()}};return r}function _l(n,t){let e=[],i=Ut(55),s=(a,o,l,c={})=>e.push({k:a,x:o,z:l,r:c.r||0,v:c.v||0,c:c.c||1});s("cottage",-5.7,.1,{r:.1}),s("house",4.3,-4.9,{r:-.15,v:3}),s("windmill",-9.3,-4),s("garden",-5.6,4.3,{v:1}),s("garden",1.5,4.5);for(let[a,o,l]of[[-2.9,1.7,1],[12.6,-.8,2],[3.9,.3,2],[6,4.1,0],[11.2,3.6,2],[-7.7,2.3,0]])s("lantern",a,o,{v:l});let r=0;for(let[a,o,l]of[[-8.2,-2.6,1.15],[-7,-3,1.35],[-6,-3.6,1.1],[-10.9,-2.8,1],[-11.4,-1.2,1.1],[-10.6,.4,1.2],[-9.2,.9,1],[-10.1,2.4,1.05],[-8.9,3.4,.8],[-2.7,-3,1.05],[-3.2,-4.2,1.15],[-1.9,-5.4,1.2],[1.8,-5.4,1],[2.5,-3.6,.85],[5.9,-6.2,1],[7.3,-6.4,1.1],[2.9,-6.2,1.15],[9.2,-6.3,.95],[11.6,-5.4,1.1],[12.7,-3.7,1],[13,-2.1,.85],[12.3,1.4,.95],[13,2.7,.85],[-3.9,-1.4,.9],[-7.9,-1.3,.95],[-4.8,-3.9,1],[11.6,2.4,.7]])n(a,o)>.5&&s("pine",a,o,{r:i()*6,v:r++%4,c:l});for(let[a,o,l]of[[-2.3,.9,.95],[5.4,.2,.8],[11,4.6,.8],[-9.6,-1.7,.8]])s("tree",a,o,{c:l,v:r++%4});for(let a=0,o=0;a<900&&o<38;a++){let l=-13.5+i()*27,c=-7.5+i()*15;n(l,c)<.85||!t(l,c)||e.some(h=>Math.hypot(h.x-l,h.z-c)<jt[h.k].r+.3)||(o++,s("bush",l,c,{v:a%4,c:+(.6+i()*.65).toFixed(2),r:i()*6}))}return s("crates",-8.3,1.9,{r:.3}),s("crates",.9,5.9,{r:.5,v:1}),s("star",-2.4,7.1),s("cat",-3.6,3.4,{r:.6}),s("duck",8.5,4.4,{r:.4}),e.map(a=>({...a,r:+a.r.toFixed(2)}))}var Lm=900,I3=new R(0,1,0),L3={tree:1,garden:1,nature:1,animal:1},Fm=(n,t)=>vi(n,t)>.9&&Hr(n,t)<.75&&xe(n,t)>.75,gr=n=>n.map(({pop:t,...e})=>e),Om=n=>n&&Object.hasOwn(jt,n.k)&&isFinite(n.x)&&isFinite(n.z),Ml=n=>(Array.isArray(n)?n:[]).filter(Om).map(t=>({...t,r:+t.r||0,v:((t.v|0)%jt[t.k].v+jt[t.k].v)%jt[t.k].v,m:Object.hasOwn(Ws,t.m)?t.m:void 0}));function km(n){return n.v===2?Ml(n.items):[..._l(xe,Fm),...(n.items||[]).filter(Om).map(t=>({k:t.k,x:t.x,z:t.z,r:t.r||0,v:(t.s||0)%jt[t.k].v,c:1}))]}var ah=class{constructor(t,e,i,s){this.land=e,this.items=i,this.cb=s,this.g=new nn,t.add(this.g),this.groups=new Map,this.anim=[],this.lights=[],this.smokes=[],this.sprays=[],this.sparks=[],this.tool=null,this.sel=null,this.undoL=[],this.redoL=[],this.brush={t:"up",r:2,s:.5},this.on=!1,this.ray=new Bs,this.rot=0,this.next=0,this.size=1,this.t=0,this.force=!1,this.gm=new Os({vertexColors:!0,transparent:!0,opacity:.75,emissive:"#2fbf6a",emissiveIntensity:.25}),this.ring=new Ro(new ye().setAttribute("position",new sn(new Float32Array(216),3)),new Ns({color:"#ffffff",depthTest:!1,transparent:!0})),this.ring.renderOrder=20,this.ring.frustumCulled=!1,this.ring.visible=!1,t.add(this.ring);let r=new Ho(.93,1,48);r.rotateX(-Math.PI/2),this.mark=new we(r,new Ei({color:"#ffd24d",depthTest:!1,transparent:!0,opacity:.95})),this.mark.renderOrder=20,this.mark.visible=!1,t.add(this.mark),this.rebuild()}key(t){return t.k+"|"+(t.v||0)%jt[t.k].v}rebuild(){for(let t of this.groups.keys())this.dirty(t);for(let t of this.items)this.dirty(this.key(t));this.flush()}dirty(t){(this.dq||=new Set).add(t)}flush(){if(!this.dq)return;let t=new Map;for(let e of this.items){let i=this.key(e);this.dq.has(i)&&(t.has(i)?t.get(i).push(e):t.set(i,[e]))}for(let e of this.dq){let i=t.get(e)||[],[s,r]=e.split("|"),a=jt[s],o=this.groups.get(e);if(!(!i.length&&!o)){if(!o||o.cap<i.length){o&&this.kill(o);let l=Math.max(8,Math.ceil(i.length*1.6));o={cap:l,D:a,mesh:this.inst(Ss(s,+r),l)},a.part&&(o.part=this.inst(Ss(s,0,!0),l)),this.groups.set(e,o)}o.list=o.mesh.userData.list=i,o.mesh.count=i.length,o.mesh.visible=i.length>0,o.part&&(o.part.count=i.length,o.part.userData.list=i,o.part.visible=i.length>0),i.forEach((l,c)=>this.put(o,l,c)),this.done(o)}}this.dq=null,this.anim=[...this.groups.values()].filter(e=>e.list.length&&(e.D.part||e.D.animal||e.D.bob||e.D.float)),this.emit()}inst(t,e){let i=new Qs(t,Fi(),e);return i.castShadow=i.receiveShadow=!0,i.frustumCulled=!1,this.g.add(i),i}kill(t){for(let e of[t.mesh,t.part])e&&(this.g.remove(e),e.dispose())}done(t){for(let e of[t.mesh,t.part])e&&(e.instanceMatrix.needsUpdate=!0,e.boundingSphere=null,e.instanceColor&&(e.instanceColor.needsUpdate=!0))}y(t){let e=xe(t.x,t.z),i=jt[t.k],s=i.water?ur(t.x,t.z):null;return(s!==null?s+(i.over?.12:-.02):e-.04)+(t.y||0)}put(t,e,i){let s=t.D,r=this.t,a=e.x*3.1+e.z*1.7,o=D3,l=Dm.set(0,e.r,0),c=Nm.set(e.x,this.y(e),e.z),h=e.c||1,d=h;if(e.pop!==void 0&&(h*=1+Math.pow(2,-9*e.pop)*Math.sin((e.pop*9-.75)*2.1)),s.float&&(c.y+=(s.lift||0)*d+.35+Math.sin(r*.7+a)*s.float,l.y+=Math.sin(r*.2+a)*.3),s.bob&&ur(e.x,e.z)!==null&&(c.y+=Math.sin(r*1.1+a)*.05,l.x=Math.sin(r*.9+a)*.05,l.z=Math.sin(r*.75+a*1.3)*.06),s.animal){let u=(r*.16+a)%1+(r*.16+a<0?1:0),g=u>.82?Math.abs(Math.sin((u-.82)/.18*Math.PI*3)):0;(!s.bob||ur(e.x,e.z)===null)&&(c.y+=g*.07*d),l.y+=Math.sin(r*.35+a)*(s.cat==="folk"?.18:.45)}if(Um.setFromEuler(l),o.compose(c,Um,N3.setScalar(h)),t.mesh.setMatrixAt(i,o),!t.part)return;let f=s.part;if(s.gauge){let u=this.cb.level?this.cb.level(e.m):{left:.7,hue:"#93a4c4"},g=Gt(s.inv?1-u.left:u.left);sh.makeScale(s.gauge==="x"?Math.max(.012,g):1,s.gauge==="y"?Math.max(.012,g):1,1).setPosition(f.off[0],f.off[1]+(s.gauge==="up"?g*s.travel:0),f.off[2]),t.part.setColorAt(i,U3.set(u.hue))}else{let u=-(f.sp?r*f.sp:this.spin||0)-a;sh.makeRotationFromEuler(Dm.set(f.tilt||0,0,0)),f.ax==="y"?rh.makeRotationY(u):f.ax==="x"?rh.makeRotationX(u):rh.makeRotationZ(u),sh.multiply(rh).setPosition(...f.off)}o.multiply(sh),t.part.setMatrixAt(i,o)}step(t,e){this.t+=t,this.spin=(this.spin||0)+t*(.25+e*3.2);let i=null;for(let s of this.items)s.pop!==void 0&&(s.pop+=t*2.4,s.pop>=1&&delete s.pop,(i||=new Set).add(this.key(s)));for(let s of new Set([...this.anim,...i?[...i].map(r=>this.groups.get(r)):[]]))s&&(s.list.forEach((r,a)=>this.put(s,r,a)),this.done(s));this.painting&&!this.hold&&this.stroke(t),this.dressAt&&this.t>this.dressAt&&(this.dressAt=0,this.dress())}foot(){return this.items.filter(t=>{let e=jt[t.k];return!e.lift&&(e.r>.55&&e.cat!=="tree"||e.oval||e.flat)}).flatMap(t=>{let e=jt[t.k],i=t.c||1;if(!e.oval)return[{x:t.x,z:t.z,r:e.r*(e.flat?1.15:.85)*i}];let[s,r]=e.oval,a=Math.max(1,Math.round(s/r)),o=[];for(let l=0;l<a;l++){let c=a===1?0:(l/(a-1)*2-1)*(s-r);o.push({x:t.x+Math.cos(t.r)*c*i,z:t.z-Math.sin(t.r)*c*i,r:r*i*(a===1?s/r:1)})}return o})}dress(){this.land.dress(this.foot())}soon(){this.dressAt=this.t+.18}emit(){let t=(e,i)=>new R(...i).multiplyScalar(e.c||1).applyAxisAngle(I3,e.r).add(new R(e.x,this.y(e)+(jt[e.k].lift||0)*(e.c||1),e.z));this.lights=[],this.smokes=[],this.sprays=[],this.sparks=[];for(let e of this.items){let i=jt[e.k];i.light&&this.lights.push({p:t(e,i.light),k:i.cat==="house"?1.2:e.k==="fire"||e.k==="volcano"?1.3:1}),i.smoke&&this.smokes.push(t(e,i.smoke)),i.spray&&this.sprays.push(t(e,i.spray)),i.spark&&this.sparks.push(t(e,[0,.7,0]))}this.cb.lights&&this.cb.lights()}marks(){let t=[];for(let e of this.items)e.m&&t.push({i:e,m:e.m,p:new R(e.x,this.y(e)+mm(e.k)*(e.c||1),e.z)});return t}before(t){return{it:gr(this.items),land:t?this.land.snap():null}}commit(t,e){let i=performance.now();e&&e===this.tag&&i-this.tagAt<900||(this.undoL.push(t),this.undoL.length>40&&this.undoL.shift()),this.tag=e,this.tagAt=i,this.redoL.length=0,this.soon(),this.cb.save(),this.cb.hist&&this.cb.hist()}swap(t,e){let i=t.pop();return i?(e.push(this.before(!!i.land)),this.tag=null,this.select(null),this.items.splice(0,this.items.length,...gr(i.it)),i.land&&(this.land.restore(i.land),this.cb.ground()),this.rebuild(),this.soon(),this.cb.save(),this.cb.hist&&this.cb.hist(),!0):!1}undo(){return this.swap(this.undoL,this.redoL)}redo(){return this.swap(this.redoL,this.undoL)}enter(){this.on=!0}leave(){this.on=!1,this.pick(null),this.select(null),this.setTerrain(!1),this.setErase(!1)}setTerrain(t){this.terrain=t,this.ring.visible=!1,t&&(this.pick(null),this.select(null),this.erase=!1)}setErase(t){this.erase=t,t&&(this.pick(null),this.select(null),this.terrain=!1,this.ring.visible=!1)}ghostGeo(){this.ghost.geometry=Ss(this.tool,this.next%jt[this.tool].v),this.ghost.scale.setScalar(this.size),this.cb.tool&&this.cb.tool()}pick(t){this.ghost&&(this.g.remove(this.ghost),this.ghost=null),this.tool=t,t&&(this.select(null),this.terrain=this.erase=!1,this.ring.visible=!1,this.size=1,this.cycle=!!L3[jt[t].cat],this.cycle||(this.next=0),this.ghost=new we(Ss(t,this.next%jt[t].v),this.gm),this.ghost.visible=!1,this.ghost.rotation.y=this.rot,this.g.add(this.ghost)),this.cb.tool&&this.cb.tool()}tune(t){this.tool&&(t==="rl"||t==="rr"?(this.rot+=(t==="rl"?1:-1)*Math.PI/12,this.ghost.rotation.y=this.rot):t==="look"?(this.next++,this.cycle=!1):t==="big"?this.size=+Gt(this.size*1.12,.4,3).toFixed(2):t==="small"&&(this.size=+Gt(this.size/1.12,.4,3).toFixed(2)),this.ghostGeo())}why(t,e,i,s){let r=jt[t],a=xe(e,i),o=ur(e,i);return o!==null&&!r.water?"M\xF3n n\xE0y c\u1EA7n \u0111\u1EB7t tr\xEAn \u0111\u1EA5t":o===null&&a>=.15&&r.land===!1?"M\xF3n n\xE0y \u0111\u1EB7t tr\xEAn m\u1EB7t n\u01B0\u1EDBc":Math.hypot(e,i)>40?"Xa qu\xE1, \u0111\u1EB7t g\u1EA7n \u0111\u1EA3o h\u01A1n nh\xE9":r.lift?null:vi(e,i)<.35&&!(r.water&&a<0)&&!r.over?"Ch\u1ED7 n\xE0y d\xE0nh cho h\u1EA3i \u0111\u0103ng, h\u1ED3 v\xE0 b\u1EBFn t\xE0u":vi(e,i)<.5&&e>2.4&&e<14.6&&i>6.4?"Ch\u1ED7 n\xE0y d\xE0nh cho b\u1EBFn t\xE0u":!this.force&&!r.line&&!r.flat&&this.items.some(l=>{let c=jt[l.k];return l!==s&&!c.line&&!c.flat&&!c.lift&&Math.hypot(l.x-e,l.z-i)<(c.r+r.r)*.36})?"Ch\u1ED7 n\xE0y \u0111\xE3 c\xF3 \u0111\u1ED3. Gi\u1EEF Shift \u0111\u1EC3 \u0111\u1EB7t ch\u1ED3ng l\xEAn":null}at(t,e){return this.ray.setFromCamera(e,t),this.land.hit(this.ray.ray)}itemAt(t,e,i){this.ray.setFromCamera(e,t);let s=[];for(let o of this.groups.values())o.list.length&&(s.push(o.mesh),o.part&&s.push(o.part));let r=this.ray.intersectObjects(s,!1)[0],a=this.land.hit(this.ray.ray,!1);if(r&&!(a&&a.distanceTo(this.ray.ray.origin)<r.distance-.25))return r.object.userData.list[r.instanceId];if(i&&a){let o=null,l=.45;for(let c of this.items){let h=Math.hypot(c.x-a.x,c.z-a.z);h<l&&(l=h,o=c)}return o}return null}add(t,e,i,s,r,a=1,o){if(this.items.length>=Lm)return this.cb.say("\u0110\u1EA3o \u0111\xE3 c\xF3 "+Lm+" m\xF3n, h\xE3y x\xF3a b\u1EDBt"),null;let l=o?null:this.before(),c={k:t,x:+e.toFixed(2),z:+i.toFixed(2),r:+s.toFixed(2),v:r%jt[t].v,c:a,pop:0};return this.items.push(c),this.dirty(this.key(c)),this.flush(),l&&this.commit(l),c}remove(t,e){let i=this.items.indexOf(t);if(i<0)return;let s=e?null:this.before();this.sel===t&&this.select(null),this.items.splice(i,1),this.dirty(this.key(t)),this.flush(),s&&this.commit(s)}edit(t,e,i){let s=this.before();this.dirty(this.key(t)),Object.assign(t,e),t.r=+t.r.toFixed(2),this.dirty(this.key(t)),this.flush(),this.place(),this.commit(s,i)}select(t){this.sel=t,this.mark.visible=!!t,this.mark.material.color.set("#ffd24d"),this.place(),this.cb.selected(t)}place(){let t=this.sel;if(!t)return;let e=jt[t.k];this.mark.position.set(t.x,Math.max(this.y(t),0)+.1,t.z),this.mark.rotation.y=t.r;let i=t.c||1,[s,r]=e.oval||[e.r,e.r];this.mark.scale.set((s+.15)*i,1,(r+.15)*i)}act(t){let e=this.sel;if(!e)return;let i=e.c||1;if(t==="rl")this.edit(e,{r:e.r+Math.PI/12},"r");else if(t==="rr")this.edit(e,{r:e.r-Math.PI/12},"r");else if(t==="big")this.edit(e,{c:+Gt(i*1.12,.4,3).toFixed(2)},"c");else if(t==="small")this.edit(e,{c:+Gt(i/1.12,.4,3).toFixed(2)},"c");else if(t==="up")this.edit(e,{y:+Gt((e.y||0)+.15,-2,6).toFixed(2)},"y");else if(t==="dn")this.edit(e,{y:+Gt((e.y||0)-.15,-2,6).toFixed(2)},"y");else if(t==="look")this.edit(e,{v:((e.v||0)+1)%jt[e.k].v},"v");else if(t==="del")this.remove(e);else if(t==="dup"){for(let s=0;s<24;s++){let r=s*1.05,a=jt[e.k].r*(1.5+s*.1)*i,o=e.x+Math.cos(r)*a,l=e.z+Math.sin(r)*a;if(!this.why(e.k,o,l)){let c=this.add(e.k,o,l,e.r,e.v||0,i);c&&(e.y&&(c.y=e.y),this.dirty(this.key(c)),this.flush(),this.select(c));return}}this.cb.say("Kh\xF4ng c\xF2n ch\u1ED7 tr\u1ED1ng b\xEAn c\u1EA1nh")}}nudge(t,e){let i=this.sel;if(!i)return;let s=+(i.x+t).toFixed(2),r=+(i.z+e).toFixed(2),a=this.force;this.force=!0;let o=this.why(i.k,s,r,i);this.force=a,o?this.cb.say(o):this.edit(i,{x:s,z:r},"n")}replace(t,e=!0){let i=this.before(e);this.select(null),this.pick(null);let s=t(this.land);this.items.splice(0,this.items.length,...Ml(s)),e&&this.cb.ground(),this.rebuild(),this.commit(i)}resetAll(){this.replace(t=>(t.reset(),_l(xe,Fm)))}clearItems(){this.replace(()=>[],!1)}down(t,e){if(this.terrain){let r=this.at(t,e);if(!r)return!1;let a=this.brush.t,o=xe(r.x,r.z)<.2&&gi(r.x,r.z)===null;if((a==="lake"||a==="river")&&o)return this.cb.say("Ch\u1ED7 n\xE0y l\xE0 bi\u1EC3n, h\xE3y b\u1EAFt \u0111\u1EA7u tr\xEAn \u0111\u1EA5t"),!0;if(this.snap=this.before(!0),a==="river")return this.route=[[r.x,r.z]],this.trace(),!0;if(a==="mount"){let l=this.land.mount(r.x,r.z,this.brush.r,this.brush.s,t.position.x-r.x,t.position.z-r.z);return l?(this.land.restore(this.snap.land),this.cb.water(),this.cb.say(l)):(this.finish(this.snap),this.cb.say("\u0110\xE3 d\u1EF1ng h\u1ED3 tr\xEAn n\xFAi v\xE0 th\xE1c. Ctrl+Z \u0111\u1EC3 b\u1ECF")),!0}return this.painting=r,this.ref=a==="lake"?gi(r.x,r.z)??xe(r.x,r.z)-.1:xe(r.x,r.z),this.fixedHit=!1,this.stroke(.03),!0}if(this.erase)return this.wiped={b:this.before(),n:0},this.wipe(t,e),!0;if(this.tool){let r=this.at(t,e);if(!r||!jt[this.tool].line)return!1;let o=this.before();return this.placeAt(r,!0)&&(this.line={x:r.x,z:r.z,n:1,b:o}),!0}let i=this.itemAt(t,e);if(!i)return!1;this.select(i);let s=Nm.set(i.x,this.y(i),i.z).project(t);return this.drag={i,x:i.x,z:i.z,ok:[i.x,i.z],ox:s.x-e.x,oy:s.y-e.y,sx:e.x,sy:e.y,moved:!1,b:this.before()},!0}wipe(t,e){let i=this.itemAt(t,e);i&&(this.remove(i,!0),this.wiped.n++)}move(t,e,i){if(this.terrain){let s=this.at(t,e);if(this.ringAt(s),this.painting&&s&&(this.painting=s),this.route&&s&&i){let r=this.route[this.route.length-1];Math.hypot(r[0]-s.x,r[1]-s.z)>.3&&(this.route.push([s.x,s.z]),this.trace())}return}if(this.erase){this.wiped&&i&&this.wipe(t,e);return}if(this.tool){let s=this.at(t,e);if(this.ghost.visible=!!s,!s)return;this.line&&i&&this.lineTo(s);let r=this.why(this.tool,s.x,s.z),a=jt[this.tool];this.ghost.position.set(s.x,this.y({k:this.tool,x:s.x,z:s.z})+(a.float?(a.lift||0)*this.size+.35:0),s.z),this.ghost.rotation.y=this.rot,this.gm.emissive.set(r?"#e8412f":"#2fbf6a"),this.gm.emissiveIntensity=r?.8:.22;return}if(this.drag&&i){let s=this.drag,r=s.i;if(!s.moved&&Math.hypot((e.x-s.sx)*t.aspect,e.y-s.sy)<.012)return;let a=this.at(t,F3.set(e.x+s.ox,e.y+s.oy));if(!a||Math.hypot(a.x,a.z)>40)return;s.moved=!0,r.x=+a.x.toFixed(2),r.z=+a.z.toFixed(2),s.bad=this.why(r.k,r.x,r.z,r),s.bad||(s.ok=[r.x,r.z]),this.mark.material.color.set(s.bad?"#ff5a45":"#ffd24d"),this.dirty(this.key(r)),this.flush(),this.place()}}finish(t){this.rebuild(),this.place(),this.cb.ground(),this.commit(t)}trace(){this.wire||(this.wire=new Us(new ye,new Ns({color:"#7fe3ff",depthTest:!1,transparent:!0})),this.wire.renderOrder=20,this.wire.frustumCulled=!1,this.ring.parent.add(this.wire)),this.wire.visible=!!this.route,this.route&&(this.wire.geometry.setFromPoints(this.route.map(([t,e])=>new R(t,Math.max(xe(t,e),0)+.15,e))),this.wire.geometry.attributes.position.needsUpdate=!0)}up(){if(this.route){let t=this.route,e=this.snap;this.route=null,this.wire.geometry.dispose(),this.wire.geometry=new ye,this.trace();let i=0;for(let r=1;r<t.length;r++)i+=Math.hypot(t[r][0]-t[r-1][0],t[r][1]-t[r-1][1]);let s=this.land.stream(i<.9?this.land.descend(t[0][0],t[0][1]):t,Gt(this.brush.r*.3,.3,1.5));s?(this.land.restore(e.land),this.cb.water(),this.cb.say(s)):this.finish(e);return}if(this.painting&&(this.painting=null,this.finish(this.snap),this.fixedHit&&this.cb.say("\u0110\u1EA5t quanh h\u1EA3i \u0111\u0103ng, h\u1ED3 v\xE0 b\u1EBFn t\xE0u \u0111\u01B0\u1EE3c gi\u1EEF nguy\xEAn")),this.wiped){let t=this.wiped;this.wiped=null,t.n&&(this.commit(t.b),this.cb.say(`\u0110\xE3 x\xF3a ${t.n} m\xF3n. Ctrl+Z \u0111\u1EC3 l\u1EA5y l\u1EA1i`))}if(this.drag){let t=this.drag,e=t.i;this.drag=null,t.moved&&(t.bad&&([e.x,e.z]=t.ok,this.cb.say(t.bad),this.dirty(this.key(e)),this.flush()),this.mark.material.color.set("#ffd24d"),this.place(),(e.x!==t.x||e.z!==t.z)&&this.commit(t.b))}if(this.line){let t=this.line.b;this.line=null,this.commit(t)}}click(t,e){if(this.tool&&!jt[this.tool].line){let i=this.at(t,e);i&&this.placeAt(i)}else!this.tool&&!this.terrain&&!this.erase&&this.select(this.itemAt(t,e,!0))}placeAt(t,e){let i=this.why(this.tool,t.x,t.z);return i?(this.cb.say(i),!1):this.add(this.tool,t.x,t.z,this.rot,this.next,this.size,e)?(!e&&this.cycle&&(this.next++,this.ghostGeo()),!0):!1}lineTo(t){let e=jt[this.tool].line*this.size,i=this.line;for(let s=0;s<40;s++){let r=t.x-i.x,a=t.z-i.z,o=Math.hypot(r,a);if(o<e)return;let l=Math.atan2(-a,r),c=this.items[this.items.length-1];if(i.n===1&&c&&c.k===this.tool){c.r=+l.toFixed(2),c.x=+(i.x+r/o*e/2).toFixed(2),c.z=+(i.z+a/o*e/2).toFixed(2),this.rot=l,i.x+=r/o*e,i.z+=a/o*e,i.n=2,this.dirty(this.key(c)),this.flush();continue}let h=i.x+r/o*e/2,d=i.z+a/o*e/2;i.x+=r/o*e,i.z+=a/o*e,this.rot=l,this.why(this.tool,h,d)||this.add(this.tool,h,d,l,this.next,this.size,!0)}}ringAt(t){if(this.ring.visible=!!t,!t)return;let e=this.ring.geometry.attributes.position,i=this.brush.r;for(let s=0;s<72;s++){let r=s/72*Math.PI*2,a=t.x+Math.cos(r)*i,o=t.z+Math.sin(r)*i;e.setXYZ(s,a,Math.max(xe(a,o),0)+.06,o)}e.needsUpdate=!0}stroke(t){let e=this.painting,i=this.brush;this.land.brush(i.t,e.x,e.z,i.r,i.s,t,this.ref)&&(this.fixedHit=!0),this.cb.water(),this.ringAt(e);let s=0;for(let r of this.items)Math.hypot(r.x-e.x,r.z-e.z)<i.r*1.6+.6&&(this.dirty(this.key(r)),s++);s&&this.flush()}},D3=new Ce,sh=new Ce,rh=new Ce,Dm=new di,Nm=new R,Um=new Nn,N3=new R,U3=new kt,F3=new it;var qs=Math.PI,$s=1,yd=2,Bm=3,jr=4,O3=5;var bs=7,k3=8,_d=9,B3=(n,t)=>vi(n,t)>.9&&Hr(n,t)<.75&&xe(n,t)>.75;function z3(n,t){let e=[],i=Ut(t),s=(a,o,l,c=1)=>e.some(h=>{let d=jt[h.k];return!d.line&&!d.flat&&!d.lift&&Math.hypot(h.x-o,h.z-l)<(d.r*h.c+jt[a].r*c)*.8}),r={L:e,r:i,land:n,add(a,o,l,c=0,h=0,d=1,f={}){return e.push({k:a,x:+o.toFixed(2),z:+l.toFixed(2),r:+c.toFixed(2),v:h%jt[a].v,c:d,...f}),r},ext(a,o,l,c=1.25){return n.brush("flat",a,o,l,1,1,c),r},soft(a,o,l,c=2){for(let h=0;h<c;h++)n.brush("smooth",a,o,l,1,.4);return r},paint(a,o,l,c){return n.brush(a,o,l,c),r},all(a){return n.brush(a,0,0,40),r},trail(a,o,l=.7){for(let c=1;c<o.length;c++){let[h,d]=o[c-1],[f,u]=o[c],g=Math.ceil(Math.hypot(f-h,u-d)/(l*.6));for(let v=0;v<=g;v++)n.brush(a,h+(f-h)*v/g,d+(u-d)*v/g,l)}return r},line(a,o,l=0){let c=jt[a].line;for(let h=1;h<o.length;h++){let[d,f]=o[h-1],[u,g]=o[h],v=Math.hypot(u-d,g-f),m=Math.max(1,Math.round(v/c)),p=Math.atan2(-(g-f),u-d);for(let x=0;x<m;x++){let _=d+(u-d)*(x+.5)/m,M=f+(g-f)*(x+.5)/m;vi(_,M)>.5&&r.add(a,_,M,p,l)}}return r},strew(a,o,[l,c,h,d],f={}){for(let u=0,g=0;u<o*40&&g<o;u++){let v=a[i()*a.length|0],m=jt[v],p=l+i()*(h-l),x=c+i()*(d-c),_=+((f.c||.85)+i()*(f.dc??.35)).toFixed(2),M=ur(p,x)!==null;(f.sea?!(xe(p,x)<(f.deep??-.5))||vi(p,x)<.9||p>14.5&&x<7:M||vi(p,x)<.85||Hr(p,x)>.8||xe(p,x)<(f.min??.5))||s(v,p,x,_)||(f.avoid||[]).some(([S,w,y])=>Math.hypot(S-p,w-x)<y)||e.some(S=>(jt[S.k].flat||jt[S.k].line)&&Math.hypot(S.x-p,S.z-x)<.75+m.r*_*.6)||(r.add(v,p,x,i()*6.28,i()*4|0,_),g++)}return r}};return r}var G3=[-13.5,-6.5,-2.8,6.5],V3=[10.8,-.4,13.6,5.5],Ts=[-14,-8,14,8],Jr=[{id:"StarterIsland",n:"\u0110\u1EA3o ban \u0111\u1EA7u",d:"Ng\xF4i nh\xE0 m\xE1i ng\xF3i, c\u1ED1i xay gi\xF3 v\xE0 r\u1EEBng th\xF4ng",f:()=>_l(xe,B3)},{id:"EmptyMeadow",n:"\u0110\u1ED3ng c\u1ECF tr\u1ED1ng",d:"\u0110\u1EA5t r\u1ED9ng, b\u1EB1ng ph\u1EB3ng, t\u1EF1 x\xE2y t\u1EEB \u0111\u1EA7u",f(n){return n.ext(-9,1,10).ext(-4,9,8).ext(-13,8,8).soft(-9,5,14,2).all($s),n.L}},{id:"VietnameseVillage",n:"L\xE0ng qu\xEA Vi\u1EC7t",d:"Nh\xE0 ng\xF3i, c\xE2y \u0111a, \u0111\u1ED3ng l\xFAa, tr\xE2u v\xE0 ao sen",f(n){n.ext(-9,0,8,1.2).ext(-8,9,8.5,1.1).ext(-2,6,5,1.1).soft(-8,5,13).all($s),n.land.brush("lake",-4.2,10.2,1.9,.3,.02,.9),n.trail(jr,[[-13,3.2],[-8,3],[-3,2.7],[2.6,2.4],[5.4,4.8]]).trail(jr,[[-8,3],[-8.4,8],[-8,14]]).trail(jr,[[-3,2.7],[-2.6,7]],.5),n.add("viet",-10.6,.2,.1).add("viet",-5.6,-.2,-.12,2).add("hut",-12.6,5.2,.7).add("viet",1,4.7,-.2,1,.85).add("onepillar",-4.2,10.2,0).add("banyan",-5.5,5.5,0,0,1.1).add("well",-3.1,4.6).add("stall",-7,4.9,.2,2).add("neu",-8,.9,0);for(let[t,e,i]of[[-11.2,8.6,0],[-11.2,10.6,1],[-13.6,9.6,0],[-11,12.7,1]])n.add("rice",t,e,0,i);n.add("buffalo",-9.2,11.6,.8).add("buffalo",-13.9,11.9,2,1).add("farmer",-9.4,9.4,.5).add("farmer",-12.6,7.4,-.6,1).add("aodai",-6.3,2.3,.4).add("kid",-4.3,4,0,2).add("aodai",-1,2.1,-.4,1).add("cyclo",-9.5,2.9,.05,1).add("moto",-1.6,3.6,.2);for(let[t,e]of[[-13.3,-.8],[-8.1,-1.8],[-3.2,-1.2],[-13.4,2],[3.2,5]])n.add("cau",t,e);for(let[t,e]of[[-13.2,-2.6],[-11.2,-3],[-9.4,-3.6],[-6,-3.4],[-14,6.6]])n.add("bamboo",t,e,t,1,1.1);for(let[t,e]of[[-7.8,-.2],[-12.9,-.1],[-3.4,.6]])n.add("banana",t,e,t);for(let t=0;t<5;t++){let e=t*1.257;n.add("lotus",-4.2+Math.cos(e)*1.35,10.2+Math.sin(e)*1.35,e,t)}return n.add("duck",-5.3,11.3,1).add("duck",-3.2,9,2,1).add("hay",-7.2,7).add("hay",-6.4,7.9,1).add("chicken",-6.9,1.4).add("chicken",-7.5,1.7,2,1).add("dog",-11.6,2.4,1).add("basket",-15.9,13.4).add("basket",.4,11.2,1).add("fishrack",-2,8.2,.3).add("phuong",1.7,2.4+.9,0,0,.8).add("mai",-9.1,1.7,0,0,.7).add("redlan",-3.9,1.5).add("redlan",-7.3,1.7).add("laundry",-10.7,-2.1,.1).add("redlan",4,3.1),n.strew(["tree","bush","banana","flowers"],22,Ts).strew(["lantern"],3,V3).strew(["cau","bush"],6,[-14,7,-1,15]),n.L}},{id:"SnowVillage",n:"L\xE0ng tuy\u1EBFt",d:"Nh\xE0 g\u1ED7, c\xE2y th\xF4ng Noel, tu\u1EA7n l\u1ED9c v\xE0 ng\u01B0\u1EDDi tuy\u1EBFt",f(n){n.ext(-9,1,8,1.3).ext(-10,9,7,1.2).soft(-9,5,12).all(O3).trail(Bm,[[-12.5,3],[-7,3.1],[-1,2.8],[3,2.3],[5.6,4.8]],.6),n.add("xmas",-7.4,1.2,0,0,1.35).add("cabin",-11,.3,.3).add("cabin",-4.4,.1,-.25,1).add("cottage",-10.8,6.6,.35,1).add("ginger",-5.6,5.6,-.4).add("igloo",-13,11,.5).add("igloo",-10.4,12.2,-.2,0,.8).add("cabin",1.8,4.5,-.3,2,.9),n.add("sleigh",-8,4.2,.2).add("reindeer",-6.4,3.9,1.77).add("reindeer",-6.2,4.7,1.77).add("santa",-8.6,2.9,.3).add("snowman",-3,4.2,.2).add("snowman",-12.8,3.9,.7,1).add("gifts",-7.9,2.3).add("gifts",-6.7,2.2,1,1).add("gifts",-4.5,2.3,0,2).add("penguin",-11.7,10.4,.4).add("penguin",-11.2,10.9,.1).add("penguin",-8.6,11.4,-.4).add("fire",-7.9,8.9).add("logs",-9.3,8.7,.6).add("kid",-2.2,3.6,-.8,0).add("bear",-13.4,7.4,1,1);for(let[t,e]of[[-9.3,3.9],[-5.4,2.4],[-1.2,1.9],[3.9,3.2],[-9.2,5.2]])n.add("candy",t,e,0,t<-6?1:0);for(let[t,e]of[[-9,-.6],[-5.8,-1.5],[-2.4,1.3],[.2,3.7]])n.add("lamp2",t,e);return n.add("lampstring",-2.7,5.4,.2,1),n.strew(["snowpine"],34,Ts,{c:.8,dc:.5}).strew(["snowpine","rock"],12,[-16,7,-5,15],{c:.8}).strew(["iceberg"],6,[-24,9,0,19],{sea:!0,deep:-1,c:.9,dc:.8}).add("seal",-14.9,13.6,1,0,1).add("seal",-7.6,14.2,0,1),n.L}},{id:"BeachResort",n:"Khu ngh\u1EC9 d\u01B0\u1EE1ng bi\u1EC3n",d:"Bungalow tr\xEAn n\u01B0\u1EDBc, d\u1EEBa, h\u1ED3 b\u01A1i v\xE0 du thuy\u1EC1n",f(n){n.ext(-9,1,7.5,1.1).ext(-6,8,8,.75).soft(-7,5,12,3),n.paint(yd,-7,9,7.5).paint(yd,-13,3,4).paint($s,-8,-1,5).trail(bs,[[-10,2.6],[-5,2.8],[0,2.4],[5,3.4]],.6),n.add("villa",-8.3,-.4,.05,0).add("pool",-8,4.4,0).add("stilt",-12.4,.4,.4,1).add("minilight",-3.6,1.1,0,1).add("cafe",1.6,4.4,-.2,0,.95).add("ball",-3.4,7.8).add("cafeset",-.8,4.2,0,2).add("cafeset",-3.4,4.7,0,1),n.line("boardwalk",[[-12.6,8.4],[-17.5,8.4]]);for(let[t,e,i]of[[-19.3,6.6,1.57],[-19.3,10.4,1.57],[-16.4,5.4,.3],[-16.4,11.7,.2]])n.add("bungalow",t,e,i);n.line("plank",[[-17.6,8.4],[-20.6,8.4]]);for(let[t,e,i]of[[-10.6,7.6,0],[-8.2,8.8,1],[-5.8,7.6,2],[-3.6,9.4,3],[-9.6,11.2,2],[-6.4,11.4,0],[-1.4,7.7,1]])n.add("umbrella",t,e,.1*i,i);n.add("hammock",-11.7,5.4,.3,1).add("kid",-7.2,10,.3,2).add("kid",-5,9.3,-.3,1).add("guitar",-2.6,8.5,.1).add("sandbox",-4.6,11.4).add("crab",-8.6,12.7,.4).add("crab",-2.9,11.3,1).add("star",-7.6,13.3).add("star",-4.7,13,0,2).add("turtle",-10.9,12.7,.6).add("grill",-.2,5.3,0,1).add("chef",.3,5.9,0,1).add("flamingo",-11.8,11.2,1).add("flamingo",-12.3,11.8,2),n.add("yacht",-11,17.8,.3).add("kayak",-4,16.4,-.4,0).add("kayak",-1.6,14.8,.5,2).add("sail",1.8,17.9,.7,1).add("dolphin",-7.2,17.6,.8).add("dolphin",-5.6,18.5,.9).add("gull",-14,14.6,.4).add("kite",-2.4,10.4,.2,1).add("torch",-11.2,9.4).add("torch",-7,10.4).add("torch",-4.7,8.5).add("torch",-2.2,6.1);for(let[t,e]of[[-11.9,6.2],[-9.5,6.4],[-11.4,9.8],[-7.3,7],[-4.4,6.8],[-.6,6.6],[-5.6,3.5],[-10.8,3.3],[3,3.4],[-1.9,5.7]])n.add("palm",t,e,t*2,0,1+t*7%3*.05);return n.strew(["palm","hydrangea","fern","bush"],26,Ts).strew(["flowers","fern"],8,G3),n.L}},{id:"JapaneseGarden",n:"V\u01B0\u1EDDn Nh\u1EADt",d:"Hoa anh \u0111\xE0o, c\u1ED5ng \u0111\u1ECF, ch\xF9a th\xE1p v\xE0 h\u1ED3 c\xE1 koi",f(n){n.ext(-9,1,8,1.25).ext(-8,9,7,1.1).soft(-9,5,12).all($s).paint(_d,-12,6,3).paint(_d,-3,5,2.4),n.land.brush("lake",-8.2,8.4,2.4,.35,.02,.95),n.trail(bs,[[-13,2.6],[-8,2.9],[-3,2.8],[2,2.3],[5.6,4.7]],.55).trail(bs,[[-8,2.9],[-8.2,5.2]],.5),n.add("pagoda",-11.2,-.2,.1,0,1.15).add("viet",-5.7,-.4,0,1,.9).add("onepillar",-8.2,8.4,0).add("torii",-8.1,4.3,0).add("torii",-8.05,3.5,0,0,.85).add("torii",-2.2,2.7,1.5,0,.8).add("torii",-18,9,.5,0,1.3).add("zen",-3.4,5.4,0).add("zen",-12.4,4.6,1.2).add("gazebo",1.6,4.4,.2,2).add("stonebridge",-6.2,11.6,-.6,0,.8);for(let t=0;t<4;t++){let e=t*1.57+.6;n.add("koi",-8.2+Math.cos(e)*1.65,8.4+Math.sin(e)*1.65,e,t)}n.add("lily",-9.7,9.6).add("lily",-6.7,7.3,1,1).add("swan",-6.6,9.3,1);for(let[t,e]of[[-10,3.7],[-6.2,3.8],[-3.6,3.7],[-11.6,7.4],[-4.9,8.2],[.2,3.3],[-9.6,1.6],[-6.4,1.7]])n.add("stonelamp",t,e);for(let[t,e]of[[-13,1.2],[-8.4,.4],[-3,.6],[-13.2,7.6],[-11.4,10.8],[-5,5.8],[-3.6,9.4],[3.3,3.8],[-9.6,12.4],[-.4,5.3],[-7,-2.7]])n.add("blossom",t,e,t*3,0,1.05);for(let[t,e]of[[-12.6,-3],[-10,-3.2],[-4,-2.4]])n.add("bamboo",t,e,t,0,1.1);for(let[t,e]of[[-4.6,4.2],[-11.2,5.5],[.4,4.6]])n.add("bonsai",t,e,t);return n.add("panda",-10.8,-2.1,.4).add("lionstone",-12.4,1.8,0).add("lionstone",-10,1.9,0).add("skylan",-14,10).add("skylan",-4.6,12.6,0,1).add("skylan",-11,13.6,0,2),n.strew(["maple","blossom","topiary","bush"],20,Ts).strew(["blossom","fern"],8,[-14,8,-2,15]),n.L}},{id:"Farm",n:"N\xF4ng tr\u1EA1i",d:"Nh\xE0 kho \u0111\u1ECF, ru\u1ED9ng ng\xF4, b\xF2 c\u1EEBu v\xE0 m\xE1y c\xE0y",f(n){n.ext(-9,1,8.5,1.25).ext(-8,10,8.5,1.15).ext(0,6,4,1.1).soft(-8,5,13).all($s).paint(k3,-12,11,3).trail(jr,[[-13,3.4],[-7,3.5],[-1,2.8],[3,2.4],[5.6,4.8]],.75).trail(jr,[[-7,3.5],[-7,14]],.7),n.add("barn",-10.6,.3,.1,0,1.15).add("silo",-12.9,-.4).add("silo",-13.4,1.3,0,1,.9).add("stable",-6.2,.2,-.05,0).add("windmill",-2.9,.2,.2,0,.8).add("cottage",1.4,4.9,-.2,0,.8).add("coop",-3.3,4.9,-.3).add("watertower",-8.4,-1.4,0,0,.9).add("greenhouse",-4.2,7.6,.1).add("tractor",-8.6,4.2,.2).add("truck",-4.6,3.2,-.05,3),n.add("corn",-10.4,6.6,0).add("corn",-10.4,8.4,0).add("wheat",-10.5,10.5,0).add("wheat",-10.5,12.4,0).add("cabbage",-13.4,6.6,0).add("melon",-13.4,8.6).add("pumpkin",-4.4,10.1).add("sunflower",-13.2,10.6,0,0,1.2).add("sunflower",-13.3,11.8,1,0,1.2).add("scarecrow",-12,7.6,.3).add("beehive",-1.4,7.7).add("beehive",-.5,8,.4),n.line("fence",[[-6,11.2],[-2.8,11.2],[-2.8,14],[-6,14],[-6,11.2]]);for(let[t,e,i]of[["cow",-5,12.6],["cow",-3.6,13.3],["sheep",-3.1,12.4],["sheep",-4.5,13.5],["goat",-5.4,13.5]])n.add(t,e,i,e*2,(e*-3|0)%4,1);return n.add("horse",-7.7,1.9,.8).add("horse",-5,1.7,-.6,1).add("pig",-12,3).add("pig",-11.4,2.5,2).add("chicken",-3,6).add("chicken",-2.4,5.7,1,1).add("chicken",-3.9,6.1,2).add("dog",-.6,3.6,.4).add("farmer",-8.9,5.4,.4).add("farmer",-8.3,10.2,1.4,2).add("hay",-9,2.4,.4).add("hay",-8.5,1.9,1).add("hay",-12.4,13.4,.5).add("hay",-7.9,12.9,1).add("barrow",-5.9,5.4,.5,1).add("cart",-5.8,8.2,1.4,3).add("laundry",.2,6.9,.1).add("mail",-.2,4.1),n.strew(["apple","tree","bush","flowers"],30,Ts).strew(["tree","bush"],8,[-15,6,0,16]),n.L}},{id:"MedievalKingdom",n:"V\u01B0\u01A1ng qu\u1ED1c trung c\u1ED5",d:"L\xE2u \u0111\xE0i, t\u01B0\u1EDDng th\xE0nh, hi\u1EC7p s\u0129 v\xE0 th\xE1p ph\xF9 th\u1EE7y",f(n){n.ext(-9,2,9,1.4).ext(-8,9,8.5,1.3).soft(-9,6,12,1).ext(-9,.2,4.4,2.1).all($s).trail(bs,[[-9,3.4],[-8.4,7],[-8,13.2]],.75).trail(bs,[[-8.4,6.2],[-3,3.4],[2.4,2.4],[5.6,4.8]],.6).paint(bs,-9,1.2,3.2),n.add("castle",-9,.1,0,0,1.35),n.line("rampart",[[-14.2,11.8],[-9.3,11.8]]).line("rampart",[[-6.7,11.8],[-1.6,11.8]]).line("rampart",[[-14.2,5.6],[-14.2,11.8]]).line("rampart",[[-1.6,7.8],[-1.6,11.8]]),n.add("rampgate",-8,11.8,0,0,1.1);for(let[t,e]of[[-14.2,11.8],[-1.6,11.8],[-14.2,5.2],[-1.6,7.4]])n.add("watch",t,e,0,1,1,{y:.3});return n.add("wizard",-3.6,.2,0,0,.95).add("church",-11.9,7.6,.25,1,.85).add("stall",-5.9,6.4,-.3,0).add("stall",-5,8.6,-.5,1).add("tent",-3.8,9.9,-.4,0).add("tent",-10.8,10.2,.4,1).add("stable",1.7,4.8,-.2,1,.85).add("well",-8.2+1.9,9.9).add("fountain",-9.4,9,0,0,.8),n.add("knight",-8.9,12.7,0).add("knight",-7.1,12.7,0,1).add("knight",-9.9,3.7,.1).add("knight",-7.6,3.7,-.1,1).add("princess",-8.7,4.6,0).add("wizardman",-4.3,2.1,.3).add("horse",-6.9,7.7,1.2,1).add("dragon",-2.9,13.6,.5,0,1.25).add("cannon",-11.4,12.9,-1.57).add("cannon",-4.6,12.9,-1.57).add("target",-12.9,9.9,.8).add("statue",-11,4.6,.3).add("chest",-10.4,1.9+1,.4).add("torch",-9.7,11).add("torch",-6.3,11).add("torch",-10,5.4).add("torch",-7,5.2).add("flag",-11.8,3,0,0).add("flag",-6.3,3.1,0,1).add("barrel",-4.6,6.9).add("barrel",-4.2,7.2,1).add("crates",-6.7,5.5).add("eagle",-13,2.6),n.strew(["tree","pine","cypress","bush"],36,Ts,{avoid:[[-9,1,4.6]]}).strew(["pine","rock"],8,[-15,12.4,0,17]),n.L}},{id:"SmallTown",n:"Ph\u1ED1 nh\u1ECF",d:"\u0110\u01B0\u1EDDng nh\u1EF1a, chung c\u01B0, c\u1EEDa h\xE0ng v\xE0 xe c\u1ED9",f(n){n.ext(-9,1,9,1.2).ext(-8,9,9,1.2).ext(-1,5.5,4.5,1.2).soft(-8,5,13,1).ext(-8.5,5,9,1.2).all($s),n.line("asphalt",[[-15,4],[-8.9,4]]).line("asphalt",[[-7.1,4],[1.9,4]]).line("asphalt",[[-8,4.9],[-8,10.1]]).line("asphalt",[[-8,11.9],[-8,14.9]]).line("asphalt",[[-14,11],[-8.9,11]]).line("asphalt",[[-7.1,11],[-2,11]]),n.add("junction",-8,4).add("junction",-8,11),n.add("cross",-9.6,4,0,0,1,{y:.02}).add("cross",-6.4,4,0,0,1,{y:.02}),n.add("flats",-12.9,1.2,0,0).add("sky",-10.4,1.1,0,0,.95).add("flats",-5.5,.9,0,1,.95).add("tubehouse",-8.3,1.4,0,1).add("tubehouse",-7.1,1.4,0,0).add("school",-12.2,7.4,0,0,.95).add("shop",-5.4,7.2,0,1).add("cafe",-2.9,7.1,0,0).add("clinic",-5,13.7,0).add("tubehouse",-12.9,13.9,0,2).add("tubehouse",-11.6,13.9,0,3).add("shop",-10.2,13.8+.3,0,0,.75).add("church",-2.9,.8,0,0,.8);for(let[t,e,i,s,r]of[["car",-13,3.6,qs,0],["taxi",-11,4.4,0,0],["bus",-4.4,3.6,qs,0],["car",-2,4.4,0,1],["police",-5.4,11.4,0,0],["truck",-11.6,10.6,qs,1],["car",-7.6,7.6,qs/2,3],["firetruck",-8.4,13.4,-qs/2,0]])n.add(t,e,i,s,r);n.add("moto",.2,3.6,qs,1).add("cyclo",-8.4,8.8,-qs/2,0).add("foodtruck",-1.1,9.5,.2,1).add("busstop",-10.6,5.6,qs,0);for(let[t,e]of[[-14.4,5.4],[-11.8,5.4],[-5.2,5.4],[-1.6,5.4],[-9.4,7.6],[-9.4,9.4],[-6.6,9.4],[-13.4,12.4],[-3,12.4]])n.add("lamp2",t,e);return n.add("signal",-9.3,5.3,0,0).add("signal",-6.7,2.7,qs,2).add("signal",-9.3,12.3,0,2).add("phone",-4,5.6,0).add("vending",-4.2,7.9,0,1).add("bin",-3.5,5.6).add("billboard",1.4,5.8,-.2,0).add("cafeset",-2.2,8.7,0,0,.8).add("bench",-10.9,9.5,0).add("fountain",-4.6,9.3,0,0,.8).add("bike",-6.6,6,.3).add("kid",-12.6,9.2,.2).add("kid",-11.8,9.4,-.3,1).add("goal",-14.2,9.4,1.57).add("plane",-3,15.5,.5,1).add("cat",-3.2,9.9).add("dog",-6.1,12.6,1),n.strew(["tree","ginkgo","topiary","bush"],28,Ts).strew(["tree","ginkgo","banglang"],10,[-15,5,0,16]),n.L}},{id:"AmusementPark",n:"C\xF4ng vi\xEAn gi\u1EA3i tr\xED",d:"V\xF2ng quay, ng\u1EF1a g\u1ED7, r\u1EA1p xi\u1EBFc v\xE0 khinh kh\xED c\u1EA7u",f(n){n.ext(-9,1,8.5,1.2).ext(-8,9,8.5,1.2).ext(0,5.5,4,1.15).soft(-8,5,13,1).all($s).paint(bs,-8,6.4,3.2).trail(bs,[[-8,6.4],[-3,3.6],[2.6,2.5],[5.6,4.8]],.7).trail(bs,[[-8,6.4],[-8,14]],.75).trail(bs,[[-13,4.6],[-8,6.4]],.6),n.add("ferris",-10.6,.4,.1,1,1.25).add("carousel",-8,6.4,0,0,1.05).add("circus",-12.6,9.6,.4,0).add("bouncy",-4.4,8.2,-.4,0).add("stage",-4.2,12.4,-.25,0).add("slide",-12.6,5.4,.3,1).add("trampoline",-5,5,0,0).add("seesaw",-10.9,5.9,.4).add("sandbox",-10.4,12.4).add("swing",-11.6,13.8,.2,1).add("pool",1.5,5,-.15,0,.8),n.add("foodtruck",-5.6,.8,-.1,2).add("stall",-3.4,1.2,-.1,0).add("stall",-7.6,1.6,0,1).add("heartarch",-8,14,0,0,1.05).add("balloon",-14.4,13.6,0,0,1.1,{y:2.5}).add("balloon",-2,15.6,0,1,1,{y:3.4}).add("balloon",-17.6,5,0,2,1,{y:4}).add("lampstring",-8.2,3.2,0,1).add("lampstring",-5.6,6.9,-.7,1).add("fwbox",-14.6,7.2).add("fwbox",-1.3,9.6).add("train",-6.4,10.4,.1,1,.8).add("wagon",-8.1+.1,10.55,.1,3,.8);for(let[t,e,i,s]of[["kid",-6.2,4.4,0],["kid",-10,4.2,1],["kid",-3.4,6.6,2],["kid",-9.6,9,3],["guitar",-4.4,12.4,1],["chef",-4.9,2.4,0],["princess",-6.6,8.6,0],["minibot",-9.8,7.9,1]])n.add(t,e,i,.1,s,1,t==="guitar"?{y:.45}:{});n.add("lionking",-13.4,7.2,.9).add("elephant",-13.8,12.2+.4,.9,1,.8);for(let[t,e]of[[-10.6,7.8],[-5.6,9.7],[-6.8,12.6],[-9.2,12.6],[-2.6,4.4],[-1,2]])n.add("lamp2",t,e);for(let[t,e]of[[-9.4,14.6],[-6.6,14.6],[-12.5,3.2]])n.add("ringbed",t,e,0,1,.8);return n.strew(["tree","blossom","topiary","flowers"],28,Ts).strew(["tree","topiary","hydrangea"],10,[-15,7,0,16]),n.L}},{id:"MagicForest",n:"R\u1EEBng ph\xE9p thu\u1EADt",d:"N\u1EA5m kh\u1ED5ng l\u1ED3, pha l\xEA, r\u1ED3ng v\xE0 th\xE1p ph\xF9 th\u1EE7y",f(n){n.ext(-9,1,8,1.4).ext(-8,9,7.5,1.1).soft(-9,5,12).all(_d).ext(-11.5,.2,3.2,3).ext(-5.5,11.4,2.4,2),n.land.brush("lake",-8.6,7.2,1.9,.3,.02,.95),n.trail(jr,[[-13,4.6],[-9,4],[-3,3],[2.6,2.4],[5.6,4.8]],.5),n.add("wizard",-11.5,.1,.2,0,1.2).add("treehouse",-5.8,.4,.2,0,1.15).add("mush",-8.4,1.2,0,0,1.5).add("mush",-3.4,4.8,0,2,1.3).add("mush",-13,7.2,0,1,1.6).add("mush",-11.6,9.8,0,3,1.1).add("mush",-2.7,.9,0,1,.9).add("mush",1.2,4.9,0,0,1.4).add("mush",2.7,3.7,0,2,.8).add("stones",-9.6,12.2,0,0,.9).add("dragon",-5.5,11.4,.3,2,1.4).add("gazebo",-4.6,7.6,0,1,.9);for(let[t,e,i,s]of[[-10.9,5.6,0,1.2],[-6.4,5.4,1,1],[-13.7,2.7,2,1.1],[-3.6,9.9,0,1.2],[-7.4,9.9,3,1],[-.6,3.8,1,1],[3.6,4.5,2,.8],[-12.9,11.6,1,1.3],[-9.6,12.2,0,1.1],[-9,2.9,2,.7]])n.add("crystal",t,e,t,i,s);return n.add("wizardman",-9.6,3.2,.3).add("wizardman",-10.6,11.1,.4,1).add("princess",-4.6,7.6,0,3).add("gnome",-7.4,2.5,.3).add("gnome",-6.9,2.7,0,1).add("gnome",-2.4,4.1,.2,2).add("ghost",-12.4,5.9,.4).add("ghost",-1.6,1.9,.2).add("owl",-7,3.8,.3).add("frog",-10.4,7.8,1).add("frog",-6.9,6.7,2,1).add("lily",-8.2,7.6,0,2).add("lily",-9.4,6.6,1,1).add("swan",-8.4,6.4,1).add("butterfly",-5.4,4).add("butterfly",-11.4,7.6,1,1).add("butterfly",-.4,5.2,2,2).add("deer",-4,6.2,.8).add("fox",-12.2,3.6,1).add("chest",-6.6,12.6,.6).add("ufo",-16,12,0,1),n.strew(["tree","banglang","fern","mush","bush"],40,Ts,{c:.8,dc:.5}).strew(["banglang","fern","tree","flowers"],14,[-15,6,-1,15]),n.L}},{id:"DinosaurIsland",n:"\u0110\u1EA3o kh\u1EE7ng long",d:"N\xFAi l\u1EEDa, kh\u1EE7ng long, d\u1EEBa v\xE0 l\u1EC1u th\xE1m hi\u1EC3m",f(n){n.ext(-9,1,8.5,1.3).ext(-8,9.5,8,1.1).soft(-9,5,13).all($s).paint(Bm,-11,-.4,3.6).paint(yd,-7,14,4).trail(jr,[[-12.5,6],[-7,5],[-2,3.2],[2.6,2.4],[5.6,4.8]],.7),n.land.brush("lake",-12,9.4,1.8,.3,.02,.9),n.add("volcano",-10.8,-.6,0,0,1.45).add("dino",-7.2,2.6,.5,0,2).add("dino",-2.8,8.2,-.5,1,1.6).add("longneck",-9.6,11.9,.9,0,1.6).add("longneck",-13.2,5.4,.5,1,1.2).add("dino",2,4.9,-.6,2,1.2).add("longneck",-4.4,.6,.4,2,1.05).add("fossil",-6,12.6,.3).add("cave",-2.9,1.3-.2,.1,0,.8).add("geyser",-8.2,5.4+.9,0,0,.9).add("totem",-11.6,13.2,.4).add("totem",-10.4,13.8,.2,0,.8).add("wreck",-1.2,13.4,.4),n.add("tent",-4.9,5.4+.4,-.3,2).add("fire",-5.4,7.3).add("logs",-6.6,7.2,.8).add("telescope",-4.4,7).add("car",-7.4,4.9,.1,2).add("heli",-3.6,11,.6,2).add("fisher",-5.9,6.3,.4,1).add("farmer",-6.4,6.4,-.2,2).add("crates",-3.8,5.2).add("turtle",-9,14.7,.5).add("eagle",-14,3).add("eagle",-5,10,1).add("whale",-14,17.6,.6).add("shark",1.8,17.2,1.2);for(let[t,e]of[[-13.8,3.2],[-13.8,11.3],[-3.4,12.7],[3.6,3.7],[-.6,5.2]])n.add("palm",t,e,t*3,0,1.15);return n.strew(["fern","fern","palm","banana","rock"],24,Ts,{c:.8,dc:.4}).strew(["fern","fern","rock"],14,[-15,5,0,16],{c:.9,dc:.5}),n.L}}],zm=(n,t)=>{let e=Jr.find(i=>i.id===t)||Jr[0];return n.reset(),e.f(z3(n,1e3+Jr.indexOf(e)*77))};var Gm=8,H3=3,Vm=45e5,Md=n=>JSON.stringify(n).length,oh=n=>JSON.stringify([n.items,n.land]),Hm=n=>Date.now().toString(36)+(Math.random()*n|0).toString(36),W3=n=>Array.isArray(n)&&n.length>1&&n.every(Number.isFinite),X3=n=>n&&Number.isFinite(n.w)&&Array.isArray(n.p)&&n.p.every(W3);function Wm(n){return!n||typeof n!="object"?null:{...n,s:(Array.isArray(n.s)?n.s:[]).filter(X3)}}var q3=n=>({id:Hm(1e6),n:String(n.n||"\u0110\u1EA3o").slice(0,40),at:Number(n.at)||Date.now(),items:Ml(n.items),land:Wm(n.land),img:/^data:image\/(jpeg|png);base64,[\w+/=]+$/.test(n.img)?n.img:""});function Xm(n){let{st:t,keep:e,flush:i,isle:s}=n,{land:r}=n.world,a=()=>oh({items:gr(s.items),land:r.save()}),o=()=>t.saves.filter(f=>!f.auto),l="";function c(){let f=t.saves.map(u=>+(/^Đảo (\d+)$/.exec(u.n)||[])[1]||0);return"\u0110\u1EA3o "+(1+Math.max(0,...f))}function h(f){let u=a(),g=!s.items.length&&!r.edited;if(f&&(g||u===l||t.saves.some(p=>oh(p)===u)))return!0;if(!f&&o().length>=Gm)return!1;let v={id:Hm(1296),n:f?"T\u1EF1 l\u01B0u tr\u01B0\u1EDBc khi \u0111\u1ED5i":c(),at:Date.now(),items:gr(s.items),land:r.save(),img:n.view.shot()};f?v.auto=1:l=a();let m=p=>t.saves.splice(t.saves.indexOf(p),1);for(t.saves.unshift(v),t.saves.filter(p=>p.auto).slice(H3).forEach(m);Md(t.saves)>Vm;){let p=[...t.saves].reverse().find(x=>x.auto&&x!==v);if(p)m(p);else{if(f)break;return t.saves.shift(),!1}}return e(),!0}function d(f){h(!0),s.replace(f),l=a()}return{stash:h,drop(f){t.saves=t.saves.filter(u=>u.id!==f),e()},load(f){let u=t.saves.find(g=>g.id===f);u&&d(g=>(g.open(u.land),Ml(u.items)))},template(f){d(u=>zm(u,f)),n.api.home()},exportIsle(){i();let f={app:"claude-island",v:2,at:Date.now(),items:gr(s.items),land:r.save(),mt:t.set.mt,saves:o()};Kr("export",{data:JSON.stringify(f)})},importIsle(f){let u=null;try{u=JSON.parse(f)}catch{}if(!u||u.app!=="claude-island"||!Array.isArray(u.items)){n.hud.toast("File n\xE0y kh\xF4ng ph\u1EA3i \u0111\u1EA3o c\u1EE7a Claude Island");return}d(m=>(m.open(Wm(u.land)),u.items)),u.mt&&n.api.setMap(u.mt);let g=new Set(t.saves.map(oh)),v=0;for(let m of Array.isArray(u.saves)?u.saves:[]){if(!m||!Array.isArray(m.items))continue;let p=q3(m);g.has(oh(p))||(o().length>=Gm||Md(t.saves)+Md(p)>Vm?v++:t.saves.push(p))}n.api.home(),e(),i(),n.hud.toast(v?`\u0110\xE3 nh\u1EADp \u0111\u1EA3o. ${v} b\u1EA3n l\u01B0u kh\xF4ng c\xF2n ch\u1ED7 n\xEAn b\u1ECF qua`:"\u0110\xE3 nh\u1EADp \u0111\u1EA3o. \u0110\u1EA3o c\u0169 n\u1EB1m trong X\xE2y d\u1EF1ng \u0111\u1EA3o \u2192 M\u1EABu \u0111\u1EA3o")}}}var qm={arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,-1],arrowdown:[0,1]},wd={r:"rl",q:"rl",e:"rr",delete:"del",backspace:"del","+":"big","=":"big","-":"small",d:"dup",v:"look",pageup:"up",pagedown:"dn"};function $3(n){return n.tagName==="TEXTAREA"||n.tagName==="SELECT"?!0:n.tagName==="INPUT"&&!/checkbox|range|button/.test(n.type)}function $m(n){let{api:t,hud:e,isle:i,view:s}=n,{cam:r,ctl:a}=s;function o([l,c],h){let d=i.on&&i.sel,f=Math.atan2(r.position.x-a.target.x,r.position.z-a.target.z),u=d?h?.5:.1:h?2.4:.9,g=(l*Math.cos(f)+c*Math.sin(f))*u,v=(c*Math.cos(f)-l*Math.sin(f))*u;if(d){i.nudge(g,v);return}for(let m of[a.target,r.position])m.x+=g,m.z+=v}addEventListener("keydown",l=>{let c=l.key.toLowerCase(),h=$3(l.target);if(n.idle=0,c==="f11"){l.preventDefault(),l.repeat||t.full();return}if(c==="escape"){h?l.target.blur():!e.esc()&&t.isFull&&t.hosted&&t.full();return}if(!h){if((l.ctrlKey||l.metaKey)&&(c==="z"||c==="y")){l.preventDefault(),i.on&&e.dock.undo(c==="y"||l.shiftKey?"redo":"undo");return}l.ctrlKey||l.metaKey||l.altKey||(qm[c]&&l.target.type!=="range"?(l.preventDefault(),o(qm[c],l.shiftKey)):i.on&&(i.sel||i.tool)&&wd[c]?(l.preventDefault(),i.sel?i.act(wd[c]):i.tune(wd[c])):i.on&&i.terrain&&(c==="["||c==="]")?e.dock.size(c==="]"?1.2:1/1.2):c==="home"?(l.preventDefault(),t.home()):c==="h"?i.on?e.dock.fold():e.toggle():c==="b"&&(i.on?e.dock.close():e.dock.open()))}})}function Ym(n){let{view:t,isle:e,spots:i}=n,{canvas:s,cam:r,ctl:a}=t,o=null,l=!1,c=null;function h(){e.ring.visible=!1,e.ghost&&(e.ghost.visible=!1)}let d=new R,f=new rr;function u(_,M){f.setFromVector3(d.copy(r.position).sub(a.target)),f.theta-=_*Math.PI*2/Gt(innerWidth*.6,360,900),f.phi=Gt(f.phi-M*Math.PI/Math.max(500,innerHeight),a.minPolarAngle,a.maxPolarAngle),r.position.copy(a.target).add(d.setFromSpherical(f)),r.lookAt(a.target)}function g(_){if(!e.on||!(_.buttons&2))return c&&(c=null,e.hold=!1),!1;if(!c){c=[_.clientX,_.clientY],e.hold=!0,h();try{s.setPointerCapture(_.pointerId)}catch{}}return u(_.clientX-c[0],_.clientY-c[1]),c=[_.clientX,_.clientY],s.style.cursor="grabbing",!0}function v(){l&&(l=!1,e.up(),a.enabled=!0)}function m(_){let M=l;if(e.force=_.shiftKey,c=null,e.hold=!1,v(),!o||_.type==="pointercancel"||Math.hypot(_.clientX-o[0],_.clientY-o[1])>5)return;if(_.button===2&&e.on&&(e.tool||e.erase||e.sel)){n.hud.esc();return}if(_.button)return;if(e.on){M||e.click(r,t.pointer(_));return}let S=i.pick(_);S&&n.hud.focus(S)}function p(){return e.erase||e.terrain?"crosshair":e.tool?"copy":l?"grabbing":"default"}s.addEventListener("pointerdown",_=>{e.force=_.shiftKey,document.activeElement&&document.activeElement!==document.body&&document.activeElement.blur(),g(_),o=[_.clientX,_.clientY],e.on&&_.button===0&&e.down(r,t.pointer(_))&&(l=!0,a.enabled=!1,s.setPointerCapture(_.pointerId))},!0),s.addEventListener("pointermove",_=>{n.idle=0,l&&!(_.buttons&1)&&v(),!g(_)&&(e.on?(e.force=_.shiftKey,e.move(r,t.pointer(_),l),s.style.cursor=p()):_.buttons||(s.style.cursor=i.pick(_)?"pointer":"grab"))}),s.addEventListener("pointerleave",()=>{l||h()}),s.addEventListener("pointerup",m),s.addEventListener("pointercancel",m),s.addEventListener("contextmenu",_=>_.preventDefault()),addEventListener("pointermove",()=>{n.idle=0});function x(){let _=e.on&&e.terrain;a.mouseButtons.LEFT=_?null:Pi.ROTATE,a.mouseButtons.RIGHT=e.on?null:Pi.PAN,a.mouseButtons.MIDDLE=e.on?Pi.PAN:Pi.DOLLY}return x(),{setButtons:x}}function Zm(n){let{view:t,world:e,isle:i}=n,{canvas:s,cam:r,ctl:a}=t,o=new Bs,l=new R,c=new R,h=null,d=0;function f(v){o.setFromCamera(t.pointer(v),r);let{origin:m,direction:p}=o.ray,x=[e.landmarks.mesh,e.robot,e.ship];for(let w of i.groups.values())w.list.length&&x.push(w.mesh);let _=o.intersectObjects(x,!0)[0],M=e.land.hit(o.ray),S=Math.min(_?_.distance:1e9,M?M.distanceTo(m):1e9);S>1e8&&p.y<-.01&&(S=-m.y/p.y),o.ray.at(Math.min(S,r.position.distanceTo(a.target)*1.5),l)}function u(v){let m=a.target,p=r.position.distanceTo(m),x=Gt(p*v,a.minDistance,a.maxDistance),_=x/p;if(Math.abs(_-1)<1e-5){d=0;return}r.position.sub(l).multiplyScalar(_).add(l),m.sub(l).multiplyScalar(_).add(l),c.copy(m),_>1&&m.lerp(t.home,1-Math.pow(1-Gt((x-p)/(a.maxDistance-p)),2)),m.set(Gt(m.x,-20,22),Gt(m.y,1,9),Gt(m.z,-17,17)),r.position.add(c.subVectors(m,c))}function g(v){v.preventDefault(),v.stopImmediatePropagation(),n.idle=0,(!h||Math.hypot(v.clientX-h[0],v.clientY-h[1])>3||!d)&&(f(v),h=[v.clientX,v.clientY]);let m=v.deltaMode===1?33:v.deltaMode===2?100:1,p=Gt(v.deltaY*m*(v.ctrlKey?10:1),-400,400);d=Gt(d+p*8e-4,-1.2,1.2)}for(let v of[s,document.getElementById("drag")])v.addEventListener("wheel",g,{capture:!0,passive:!1});return{stop(){d=0},step(v){if(!d)return;let m=Math.abs(d)<.002?d:d*(1-Math.exp(-v*14));d-=m,u(Math.exp(m))}}}var Y3={saver:!0,city:null,auto:!0,quality:"vua",autohide:!1,clock24:!0,demoWx:""};function Km(n,t){let e=Array.isArray(t.saves)?t.saves:[],i={v:2,items:[],land:null,set:{...Y3,...t.set||{}},saves:e.filter(o=>o&&o.id&&Array.isArray(o.items)).slice(0,12)};i.set.mt=J0(i.set.mt),i.set.demoWx="";let s=0;function r(){s&&(clearTimeout(s),s=0,i.items=gr(n.isle.items),i.land=n.world.land.save(),_m(i))}function a(){clearTimeout(s),s=setTimeout(r,500)}return addEventListener("pagehide",r),{st:i,keep:a,flush:r}}var lh=class{constructor(t){this.R=t,this.c=new Map,this.S=new Cr,this.cam=new Vn(24,1,.1,100);let e=new ks("#fff4e0",3.1);e.position.set(-2.5,4,4);let i=new ks("#bcd4ff",1);i.position.set(4,1,-1),this.S.add(e,i,new Lr("#dfeaff","#8d8a70",1.5)),this.m=new we(new ye,Fi()),this.p=new we(new ye,Fi()),this.S.add(this.m,this.p),this.rt=new fn(168,168,{samples:4})}get(t,e=0){let i=t+e;if(this.c.has(i))return this.c.get(i);let s=jt[t],r=168,a=this.R,o=s.float?-99:s.water?-.35:-.05,l=Ss(t,e).clone(),c=l.attributes.position;for(let y=0;y<c.count;y++)c.getY(y)<o&&c.setY(y,o);this.m.geometry=l,l.computeBoundingBox();let h=l.boundingBox.clone();this.p.visible=!!s.part,s.part&&(this.p.geometry=Ss(t,0,!0),this.p.position.set(...s.part.off),this.p.geometry.computeBoundingBox(),h.union(this.p.geometry.boundingBox.clone().translate(this.p.position))),s.float||(h.min.y=Math.max(h.min.y,-.12));let d=h.getCenter(new R),f=h.getSize(new R),u=Math.max(f.y*.56,Math.hypot(f.x,f.z)*.46,.18),g=u/Math.sin(12*Math.PI/180);this.cam.position.set(d.x+g*.5,d.y+g*.36,d.z+g*.8),this.cam.lookAt(d);let v=new Uint8Array(r*r*4),m=a.getRenderTarget(),p=a.getClearAlpha(),x=a.getClearColor(new kt);a.setClearColor(0,0),a.setRenderTarget(this.rt),a.clear(),a.render(this.S,this.cam),a.readRenderTargetPixels(this.rt,0,0,r,r,v),a.setRenderTarget(m),a.setClearColor(x,p);let _=document.createElement("canvas");_.width=_.height=r;let M=_.getContext("2d"),S=M.createImageData(r,r);for(let y=0;y<r;y++)for(let b=0;b<r;b++){let L=((r-1-y)*r+b)*4,C=(y*r+b)*4,U=v[L+3];for(let k=0;k<3;k++)S.data[C+k]=U?255*Math.pow(Math.min(1,v[L+k]/U),1/2.2):0;S.data[C+3]=U}M.putImageData(S,0,0),l.dispose();let w=_.toDataURL("image/png");return this.c.set(i,w),w}};function jm(n,t){let{st:e,keep:i,flush:s,view:r,place:a,saves:o,isle:l}=n;return{st:e,theme:n.theme,hosted:Xs,send:Kr,isle:l,thumbs:new lh(r.R),save:i,flush:s,host:null,hist:null,topmost:!!t.topmost,autostart:!!t.autostart,get usage(){return n.usage},get wx(){return a.wx},get wxErr(){return a.error},get shift(){return a.shift},get locBusy(){return a.locating},get locErr(){return a.locateFailed},wxAt:a.at,now:a.now,setCity:a.choose,autoOn(){e.set.auto=!0,i(),a.locate()},setShift(c){a.shift=c,n.hud.update()},reloadWx(){e.set.auto&&a.locate(),a.loadWeather()},stash:o.stash,drop:o.drop,load:o.load,template:o.template,exportIsle:o.exportIsle,setMap(c){e.set.mt=J0(c),i(),n.hud.update()},get low(){return n.low()},quality(c){e.set.quality=c,i(),r.resize()},resize:r.resize,home:r.goHome,view:r.fit,buildView(){r.fit(),n.pointer.setButtons()},get isFull(){return Xs?n.full:!!document.fullscreenElement},full(){Xs?Kr("full"):document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>n.hud.toast("Tr\xECnh duy\u1EC7t kh\xF4ng cho m\u1EDF to\xE0n m\xE0n h\xECnh"))}}}var Jm=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-map-pin"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
  <circle cx="12" cy="10" r="3" />
</svg>
`;var Qm=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-settings"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
  <circle cx="12" cy="12" r="3" />
</svg>
`;var t1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 6 6 18" />
  <path d="m6 6 12 12" />
</svg>
`;var e1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-minus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
</svg>
`;var n1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-refresh-cw"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
  <path d="M21 3v5h-5" />
  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
  <path d="M8 16H3v5" />
</svg>
`;var i1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-undo-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9 14 4 9l5-5" />
  <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11" />
</svg>
`;var s1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-trash-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 11v6" />
  <path d="M14 11v6" />
  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
  <path d="M3 6h18" />
  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
</svg>
`;var r1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-rotate-cw"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
  <path d="M21 3v5h-5" />
</svg>
`;var a1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-compass"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
</svg>
`;var o1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-chevron-right"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m9 18 6-6-6-6" />
</svg>
`;var l1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-eye"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
  <circle cx="12" cy="12" r="3" />
</svg>
`;var c1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-eye-off"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49" />
  <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
  <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
  <path d="m2 2 20 20" />
</svg>
`;var h1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-search"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21 21-4.34-4.34" />
  <circle cx="11" cy="11" r="8" />
</svg>
`;var f1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-pin"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 17v5" />
  <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />
</svg>
`;var d1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-locate-fixed"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <line x1="2" x2="5" y1="12" y2="12" />
  <line x1="19" x2="22" y1="12" y2="12" />
  <line x1="12" x2="12" y1="2" y2="5" />
  <line x1="12" x2="12" y1="19" y2="22" />
  <circle cx="12" cy="12" r="7" />
  <circle cx="12" cy="12" r="3" />
</svg>
`;var u1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-rotate-ccw"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
  <path d="M3 3v5h5" />
</svg>
`;var p1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-zoom-in"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="11" cy="11" r="8" />
  <line x1="21" x2="16.65" y1="21" y2="16.65" />
  <line x1="11" x2="11" y1="8" y2="14" />
  <line x1="8" x2="14" y1="11" y2="11" />
</svg>
`;var m1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-zoom-out"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="11" cy="11" r="8" />
  <line x1="21" x2="16.65" y1="21" y2="16.65" />
  <line x1="8" x2="14" y1="11" y2="11" />
</svg>
`;var g1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-arrow-up-from-line"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m18 9-6-6-6 6" />
  <path d="M12 3v14" />
  <path d="M5 21h14" />
</svg>
`;var x1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-arrow-down-to-line"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 17V3" />
  <path d="m6 11 6 6 6-6" />
  <path d="M19 21H5" />
</svg>
`;var v1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-palette"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />
  <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
  <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
  <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
  <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
</svg>
`;var y1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-copy"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
</svg>
`;var _1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-maximize"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 3H5a2 2 0 0 0-2 2v3" />
  <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
  <path d="M3 16v3a2 2 0 0 0 2 2h3" />
  <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
</svg>
`;var M1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-minimize"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M8 3v3a2 2 0 0 1-2 2H3" />
  <path d="M21 8h-3a2 2 0 0 1-2-2V3" />
  <path d="M3 16h3a2 2 0 0 1 2 2v3" />
  <path d="M16 21v-3a2 2 0 0 1 2-2h3" />
</svg>
`;var w1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-gauge"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m12 14 4-4" />
  <path d="M3.34 19a10 10 0 1 1 17.32 0" />
</svg>
`;var S1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-eraser"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21" />
  <path d="m5.082 11.09 8.828 8.828" />
</svg>
`;var b1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-redo-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m15 14 5-5-5-5" />
  <path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13" />
</svg>
`;var T1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-chevron-down"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m6 9 6 6 6-6" />
</svg>
`;var A1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-chevron-up"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m18 15-6-6-6 6" />
</svg>
`;var E1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-save"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
  <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" />
  <path d="M7 3v4a1 1 0 0 0 1 1h7" />
</svg>
`;var C1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-chart-column"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 3v16a2 2 0 0 0 2 2h16" />
  <path d="M18 17V9" />
  <path d="M13 17V5" />
  <path d="M8 17v-3" />
</svg>
`;var R1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-arrow-left"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m12 19-7-7 7-7" />
  <path d="M19 12H5" />
</svg>
`;var P1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-monitor"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="20" height="14" x="2" y="3" rx="2" />
  <line x1="8" x2="16" y1="21" y2="21" />
  <line x1="12" x2="12" y1="17" y2="21" />
</svg>
`;var I1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-database"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <ellipse cx="12" cy="5" rx="9" ry="3" />
  <path d="M3 5v14a9 3 0 0 0 18 0V5" />
  <path d="M3 12a9 3 0 0 0 18 0" />
</svg>
`;var L1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-power"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 2v10" />
  <path d="M18.4 6.6a9 9 0 1 1-12.77.04" />
</svg>
`;var D1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-map"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
  <path d="M15 5.764v15" />
  <path d="M9 3.236v15" />
</svg>
`;var N1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-shovel"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21.56 4.56a1.5 1.5 0 0 1 0 2.122l-.47.47a3 3 0 0 1-4.212-.03 3 3 0 0 1 0-4.243l.44-.44a1.5 1.5 0 0 1 2.121 0z" />
  <path d="M3 22a1 1 0 0 1-1-1v-3.586a1 1 0 0 1 .293-.707l3.355-3.355a1.205 1.205 0 0 1 1.704 0l3.296 3.296a1.205 1.205 0 0 1 0 1.704l-3.355 3.355a1 1 0 0 1-.707.293z" />
  <path d="m9 15 7.879-7.878" />
</svg>
`;var U1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-tree-pine"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7z" />
  <path d="M12 22v-3" />
</svg>
`;var F1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-flower-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1" />
  <circle cx="12" cy="8" r="2" />
  <path d="M12 10v12" />
  <path d="M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5" />
  <path d="M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5" />
</svg>
`;var O1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-house"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
  <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
</svg>
`;var k1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-building-2"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 12h4" />
  <path d="M10 8h4" />
  <path d="M14 21v-3a2 2 0 0 0-4 0v3" />
  <path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" />
  <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />
</svg>
`;var B1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-fence"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M4 3 2 5v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z" />
  <path d="M6 8h4" />
  <path d="M6 18h4" />
  <path d="m12 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z" />
  <path d="M14 8h4" />
  <path d="M14 18h4" />
  <path d="m20 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z" />
</svg>
`;var z1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-lamp"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 12v6" />
  <path d="M4.077 10.615A1 1 0 0 0 5 12h14a1 1 0 0 0 .923-1.385l-3.077-7.384A2 2 0 0 0 15 2H9a2 2 0 0 0-1.846 1.23Z" />
  <path d="M8 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1z" />
</svg>
`;var G1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-ferris-wheel"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="2" />
  <path d="M12 2v4" />
  <path d="m6.8 15-3.5 2" />
  <path d="m20.7 7-3.5 2" />
  <path d="M6.8 9 3.3 7" />
  <path d="m20.7 17-3.5-2" />
  <path d="m9 22 3-8 3 8" />
  <path d="M8 22h8" />
  <path d="M18 18.7a9 9 0 1 0-12 0" />
</svg>
`;var V1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-party-popper"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 2.015a3 3 0 0 1 .836 3.216" />
  <path d="M14.53 8.849c0-.798.37-1.596 1.755-1.596 1.126 0 1.855-.515 1.855-1.684C18.153 2.948 20.6 2 22 2" />
  <path d="M15 2h.01" />
  <path d="M21 16h.01" />
  <path d="M22 11.764a3 3 0 0 0-4.246.247" />
  <path d="M22 7h.01" />
  <path d="M3.828 15.828 8.13 20.13" />
  <path d="m5.46 11.462 7.001 7" />
  <path d="M6 3h.01" />
  <path d="M6.591 8.465a1 1 0 0 1 1.585-.249l7.595 7.454a1 1 0 0 1-.341 1.646l-12.134 4.68A1 1 0 0 1 2 20.713L6.54 8.579z" />
</svg>
`;var H1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-mountain"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z" />
</svg>
`;var W1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-paw-print"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="11" cy="4" r="2" />
  <circle cx="18" cy="8" r="2" />
  <circle cx="20" cy="16" r="2" />
  <path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045q-.64-2.065-2.7-2.705A3.5 3.5 0 0 1 5.5 10Z" />
</svg>
`;var X1=`<!-- @license lucide-static v1.96.0 - ISC -->
<svg
  class="lucide lucide-users"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
  <path d="M16 3.128a4 4 0 0 1 0 7.744" />
  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
  <circle cx="9" cy="7" r="4" />
</svg>
`;var Ze={chart:C1,back:R1,screen:P1,db:I1,power:L1,map:D1,shovel:N1,tree:U1,garden:F1,house:O1,city:k1,road:B1,deco:z1,fun:G1,fest:V1,nature:H1,animal:W1,folk:X1,grow:_1,shrink:M1,gauge:w1,eraser:S1,redo:b1,chevD:T1,chevU:A1,disk:E1,home:d1,rotl:u1,zoomIn:p1,zoomOut:m1,up:g1,down:x1,palette:v1,copy:y1,nav:Jm,gear:Qm,x:t1,minus:e1,refresh:n1,undo:i1,trash:s1,rot:r1,compass:a1,chev:o1,eye:l1,eyeOff:c1,search:h1,pin:f1};for(let n in Ze)Ze[n]=Ze[n].slice(Ze[n].indexOf("<svg")).replace("<svg",'<svg aria-hidden="true"');var Qr=(n,t,e,i="#fff",s="#dbe6f7")=>`<g transform="translate(${n} ${t}) scale(${e})"><path d="M14 40h34a11 11 0 0 0 2-21.800A16 16 0 0 0 19.500 16 12.200 12.200 0 0 0 14 40Z" fill="${i}"/><path d="M14 40h34a11 11 0 0 0 10.500-14.300C55 33 47 34 38 33.500 26 33 12 35 5 33a12 12 0 0 0 9 7Z" fill="${s}"/></g>`,H5=(n,t,e)=>`<g stroke="#ffc53a" stroke-width="3" stroke-linecap="round">${[...Array(8)].map((i,s)=>{let r=s*Math.PI/4,a=Math.cos(r),o=Math.sin(r);return`<path d="M${(n+a*(e+4)).toFixed(1)} ${(t+o*(e+4)).toFixed(1)}L${(n+a*(e+8.5)).toFixed(1)} ${(t+o*(e+8.5)).toFixed(1)}"/>`}).join("")}</g><circle cx="${n}" cy="${t}" r="${e}" fill="#ffc021"/><circle cx="${n-e*.25}" cy="${t-e*.28}" r="${e*.6}" fill="#ffd75e"/>`,W5=(n,t,e)=>`<path transform="translate(${n} ${t}) scale(${e/14})" d="M5-13A14 14 0 1 0 13 6 11.500 11.500 0 0 1 5-13Z" fill="#ffe9ad"/>`,q1=(n,t="#5fb8ff")=>[...Array(n)].map((e,i)=>`<path d="M${22+i*10} 48l-3.500 8" stroke="${t}" stroke-width="3.400" stroke-linecap="round"/>`).join("");function wl(n,t){let e=t?W5:H5,i;return n==="clear"?i=e(32,32,t?19:14):n==="part"?i=e(t?40:24,22,t?14:12)+Qr(6,18,.92):n==="cloud"?i=Qr(18,8,.7,"#dfe8f5","#b9c8de")+Qr(3,17,.95):n==="fog"?i=Qr(6,4,.92)+'<g stroke="#dbe6f7" stroke-width="3.400" stroke-linecap="round"><path d="M12 48h40M18 56h28"/></g>':n==="rain"?i=Qr(5,4,.95,"#e6eefa","#b9c8de")+q1(4):n==="snow"?i=Qr(5,4,.95)+[22,33,44].map((s,r)=>`<circle cx="${s}" cy="${50+r%2*6}" r="2.800" fill="#fff"/>`).join(""):i=Qr(5,3,.95,"#cfd9ea","#94a6c4")+'<path d="M35 40l-9 12h7l-3 10 11-14h-7l4-8z" fill="#ffc93c"/>'+q1(1),`<svg viewBox="0 0 64 64" aria-hidden="true">${i}</svg>`}var ta={bolt:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.500 1.500 4 14h6.500L8.500 22.500 20 9.500h-7z" fill="#ffc93c"/></svg>',drop:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.800C16 7 19.500 10.800 19.500 15a7.500 7.500 0 0 1-15 0C4.500 10.800 8 7 12 1.800Z" fill="#53bdff"/><path d="M8 14.500c0 2.500 1.500 4 3.500 4.500" stroke="#d6f0ff" stroke-width="1.800" fill="none" stroke-linecap="round"/></svg>',ship:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#fff"/><path d="M12 6v6.300l4 2.300" stroke="#35518e" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',build:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 17.500C5 14.500 19 14.500 22 17.500 20 21 4 21 2 17.500Z" fill="#6fb347"/><path d="M4 19c4 2 12 2 16 0-2 3-14 3-16 0Z" fill="#b98253"/><path d="M8.300 9.500v7h7.400v-7L12 6.300z" fill="#fff0dc"/><path d="M6.500 10.300 12 5l5.500 5.300-1.300 1.300L12 7.600l-4.200 4z" fill="#e2563f"/><path d="M10.900 12.700h2.300v3.800h-2.300z" fill="#a3602f"/><path d="M18.300 13.300h1.200v3h-1.200z" fill="#8a5a34"/><path d="M18.900 7l2.300 6.600h-4.600z" fill="#4f9a3a"/></svg>'},As=(n,t,e="")=>`<svg viewBox="0 0 64 48" aria-hidden="true"><path d="M0 36h64v12H0z" fill="#3f9fd0"/><path d="${n}" fill="#b98a5c"/><path d="${n}" fill="none" stroke="#7dbb45" stroke-width="4.500" stroke-linejoin="round" clip-path="inset(0 0 13px 0)"/>${e}${t?`<path d="${t}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`:""}</svg>`,$1={up:As("M2 48V34C16 33 20 20 32 20s16 13 30 14v14Z","M32 15V4m-5 5 5-5 5 5"),down:As("M2 48V24h16c6 0 6 15 14 15s8-15 14-15h16v24Z","M32 8v17m-5-5 5 5 5-5"),step:As("M2 48V36h16V15h28v21h16v12Z","M32 11V3m-4 4 4-4 4 4"),flat:As("M2 48V26h60v22Z","M14 15h36m-5-5 5 5-5 5M19 10l-5 5 5 5"),smooth:As("M2 48V32c10 0 12-12 22-10s14 10 38 4v22Z","M8 14c8-8 14 6 24 0s16-6 24 0"),lake:As("M2 48V22h12c6 0 6 14 18 14s12-14 18-14h12v26Z","",'<path d="M13.500 24h37c-5 2-6 11.500-18.500 11.500S18.500 26 13.500 24Z" fill="#58c4ea"/><path d="M22 28h9M34 30h7" stroke="#e8fbff" stroke-width="2" stroke-linecap="round"/>'),river:As("M2 48V12h24v18h12v8h24v10Z","",'<path d="M4 11h24q4 0 4 5v12h8q3 0 3 4v5h19" fill="none" stroke="#58c4ea" stroke-width="6" stroke-linejoin="round"/><path d="M32 17v9M43 33v3" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'),mount:As("M6 48V34l8-22h34l8 22v14Z","",'<ellipse cx="31" cy="12.500" rx="14" ry="4.500" fill="#58c4ea"/><path d="M27 15h8l2 23H25Z" fill="#8fdcf6"/><path d="M29 18v14M33 20v14" stroke="#fff" stroke-width="1.800" stroke-linecap="round"/><ellipse cx="31" cy="38" rx="9" ry="2.600" fill="#fff"/>'),dry:As("M2 48V22h12c6 0 6 14 18 14s12-14 18-14h12v26Z","M23 10l18 18M41 10 23 28"),orig:As("M2 48V30c14-2 18-6 30-6s18 4 30 6v18Z","M24 14a8.500 8.500 0 1 1 3 5M24 7v7h7")};var X5={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"},lt=(n,t=document)=>t.querySelector(n),Zn=n=>String(n??"").replace(/[&<>"]/g,t=>X5[t]),oi=n=>String(n).padStart(2,"0"),ea=(n,t,e,i,s="")=>`<button role="tab" data-${n}="${t}" title="${i}" ${s}>${Ze[e]}<span>${i}</span></button>`,Sl=n=>[["","Kh\xF4ng hi\u1EC7n"],...Object.entries(Ws)].map(([t,e])=>`<option value="${t}" ${t===(n||"")?"selected":""}>${e}</option>`).join("");var Y1=[["rl","rotl","Xoay tr\xE1i (R)"],["rr","rot","Xoay ph\u1EA3i (E)"],["small","zoomOut","Nh\u1ECF l\u1EA1i (-)"],["big","zoomIn","To l\xEAn (+)"]],q5=[["up","up","N\xE2ng cao (PageUp)"],["dn","down","H\u1EA1 th\u1EA5p (PageDown)"]],Z1=n=>n.v>1?[["look","palette","\u0110\u1ED5i ki\u1EC3u (V)"]]:[],$5=["dup","copy","Nh\xE2n b\u1EA3n (D)"],Y5=["del","trash","X\xF3a (Delete)"],Z5=["x","x","Th\xF4i \u0111\u1EB7t (Esc)"],K1=n=>n.map(([t,e,i])=>`<button data-a="${t}" title="${i}" aria-label="${i}">${Ze[e]}</button>`).join(""),ch=class{constructor(t){this.dock=t,this.isle=t.api.isle,this.reset()}reset(){this.selected=null,this.tool=null}hide(){lt("#selb").hidden=!0}showSelected(t){let e=lt("#selb");if(this.isle.tool)return;if(e.hidden=!t||!this.dock.on,!t){this.selected=null;return}if(this.dock.mark(),this.selected===t)return;this.selected=t;let i=jt[t.k];e.innerHTML=`
<b>${i.n}</b>${K1([...Y1,...q5,...Z1(i),$5,Y5])}
<label class="mt" title="Hi\u1EC7n s\u1ED1 li\u1EC7u Claude tr\xEAn m\xF3n n\xE0y">
  ${Ze.gauge}<select aria-label="S\u1ED1 li\u1EC7u hi\u1EC7n tr\xEAn m\xF3n n\xE0y">${Sl(t.m)}</select>
</label>`,e.onclick=s=>{let r=s.target.closest("button");r&&(this.isle.act(r.dataset.a),r.blur())},lt("select",e).onchange=s=>{let r=s.target.value;s.target.blur(),this.isle.edit(t,{m:r||void 0}),this.dock.toast(r?`${Ws[r]} s\u1EBD hi\u1EC7n tr\xEAn ${i.n.toLowerCase()} khi b\u1EA5m Xong`:"\u0110\xE3 b\u1ECF s\u1ED1 li\u1EC7u kh\u1ECFi m\xF3n n\xE0y")}}showTool(){let{isle:t,dock:e}=this,{tool:i}=t,s=lt("#selb");if(!e.on)return;if(!i){this.tool&&(this.reset(),s.hidden=!t.sel);return}if(this.tool===i)return;this.tool=i,this.selected=null;let r=jt[i];s.hidden=!1,s.innerHTML=`<b>${r.n}</b>${K1([...Y1,...Z1(r),Z5])}`,s.onclick=a=>{let o=a.target.closest("button");if(o){if(o.blur(),o.dataset.a==="x"){t.pick(null),e.mark();return}t.tune(o.dataset.a),o.dataset.a==="look"&&e.toast(`Ki\u1EC3u ${t.next%r.v+1}/${r.v}`)}}}place(t,e,i,s){let{tool:r}=this.isle;if(!t&&!r)return;let a=lt("#selb"),o=lt("#dockp"),l=a.offsetWidth,c=o.offsetLeft+o.offsetWidth+e*.8,h=s-a.offsetHeight-e*1.2,[d,f]=r?[(c+i)/2,0]:t,u=Gt(d-l/2,c,Math.max(c,i-l-e)),g=r?h:Gt(f+e*1.6,1.2*e,h);a.style.transform=`translate(${u.toFixed(1)}px,${g.toFixed(1)}px)`}};var j1={lake:"Gi\u1EEF v\xE0 k\xE9o tr\xEAn \u0111\u1EA5t \u0111\u1EC3 \u0111\xE0o h\u1ED3",river:"K\xE9o t\u1EEB h\u1ED3 ho\u1EB7c ch\u1ED7 cao xu\u1ED1ng th\u1EA5p. B\u1EA5m m\u1ED9t c\xE1i th\xEC n\u01B0\u1EDBc t\u1EF1 t\xECm \u0111\u01B0\u1EDDng ch\u1EA3y",mount:"B\u1EA5m l\xEAn \u0111\u1EA5t: d\u1EF1ng g\xF2 \u0111\xE1 c\xF3 h\u1ED3, th\xE1c \u0111\u1ED5 v\u1EC1 ph\xEDa b\u1EA1n",dry:"Qu\xE9t l\xEAn h\u1ED3 ho\u1EB7c su\u1ED1i b\u1EA1n \u0111\xE3 t\u1EA1o \u0111\u1EC3 x\xF3a"},K5=[["up","N\xE2ng \u0111\u1EA5t"],["down","H\u1EA1, \u0111\xE0o bi\u1EC3n"],["step","T\u1EA1o b\u1EADc cao"],["flat","L\xE0m ph\u1EB3ng"],["smooth","L\xE0m m\u01B0\u1EE3t"],["orig","Tr\u1EA3 \u0111\u1EA5t c\u0169"]],j5=[["lake","H\u1ED3 n\u01B0\u1EDBc"],["river","Su\u1ED1i, th\xE1c"],["mount","H\u1ED3 v\xE0 th\xE1c m\u1EABu"],["dry","R\xFAt n\u01B0\u1EDBc"]],J1=n=>(md.find(([t])=>t===n)||["",""])[1],Q1=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d"),J5=()=>`
<nav class="rail" aria-label="Danh m\u1EE5c">
  <h2>X\xE2y d\u1EF1ng \u0111\u1EA3o</h2>
  <div class="cats" role="tablist" aria-orientation="vertical">
    ${ea("t","tpl","map","M\u1EABu \u0111\u1EA3o")}
    ${ea("t","land","shovel","\u0110\u1ECBa h\xECnh")}
    <hr>
    ${ea("t","all","search","T\xECm m\xF3n")}
    ${md.map(([n,t])=>ea("t",n,n,t)).join("")}
  </div>
  <div class="foot">
    <div id="ask" hidden>
      <button data-c="clear">D\u1ECDn h\u1EBFt \u0111\u1ED3, gi\u1EEF \u0111\u1EA5t</button>
      <button data-c="reset">V\u1EC1 \u0111\u1EA3o ban \u0111\u1EA7u</button>
    </div>
    <button data-c="erase" aria-pressed="false" title="Qu\xE9t chu\u1ED9t qua c\xE1c m\xF3n \u0111\u1EC3 x\xF3a">${Ze.eraser}<span>X\xF3a nhanh</span></button>
    <div class="duo">
      <button data-c="undo" title="Ho\xE0n t\xE1c (Ctrl+Z)" aria-label="Ho\xE0n t\xE1c">${Ze.undo}</button>
      <button data-c="redo" title="L\xE0m l\u1EA1i (Ctrl+Y)" aria-label="L\xE0m l\u1EA1i">${Ze.redo}</button>
      <button data-c="view" title="V\u1EC1 g\xF3c nh\xECn ban \u0111\u1EA7u (Home)" aria-label="V\u1EC1 g\xF3c nh\xECn ban \u0111\u1EA7u">${Ze.home}</button>
      <button data-c="more" aria-expanded="false" aria-controls="ask" title="D\u1ECDn \u0111\u1EA3o: d\u1ECDn h\u1EBFt \u0111\u1ED3 ho\u1EB7c v\u1EC1 \u0111\u1EA3o ban \u0111\u1EA7u" aria-label="D\u1ECDn \u0111\u1EA3o">${Ze.trash}</button>
    </div>
    <button data-c="ok" class="pri">Xong</button>
  </div>
</nav>
<div class="pane" hidden>
  <header>
    <h2 id="ptt"></h2>
    <button class="cx" data-c="fold" title="\u0110\xF3ng danh m\u1EE5c (H)" aria-label="\u0110\xF3ng danh m\u1EE5c">${Ze.x}</button>
  </header>
  <form class="find" role="search">
    ${Ze.search}
    <input id="fq" type="search" placeholder="T\xECm trong ${Object.keys(jt).length} m\xF3n" autocomplete="off" aria-label="T\xECm m\xF3n">
  </form>
  <div id="body"></div>
</div>`,hh=class{constructor(t){this.hud=t,this.api=t.api,this.on=!1,this.cat=null,this.toolbar=new ch(this)}toast(t){this.hud.toast(t)}open(t){let{hud:e}=this;this.on=!0,e.settings.close(),e.forecast.close(),e.off=!1,this.api.isle.enter(),this.cat=null;let i=lt("#dockp");i.hidden=!1,i.innerHTML=J5(),i.onclick=s=>{let r=s.target.closest("button");r&&(this.press(r),document.activeElement===r&&r.blur())},lt(".find",i).onsubmit=s=>s.preventDefault(),lt("#fq").oninput=s=>{let r=Q1(s.target.value.trim());r?this.find(r):this.tab(this.cat)},this.show(!1),this.updateHistory(),this.mark(),t&&this.tab(t)}close(){this.on=!1;let{isle:t}=this.api;t.on&&(t.leave(),this.api.buildView(),this.toolbar.reset()),lt("#dockp").hidden=!0,this.toolbar.hide()}back(){let{isle:t}=this.api;if(t.tool)t.pick(null),this.mark();else if(t.erase)t.setErase(!1),this.mark();else if(t.sel)t.select(null);else if(this.on)this.pane?this.fold():this.close();else return!1;return!0}get pane(){let t=lt("#dockp .pane");return this.on&&!!t&&!t.hidden}show(t){lt("#dockp .pane").hidden=!t,this.api.buildView()}fold(){if(!this.cat){this.tab("tpl");return}this.show(!this.pane),this.mark()}ask(t){lt("#ask").hidden=!t,lt("[data-c=more]").setAttribute("aria-expanded",t)}press(t){let{t:e,c:i,k:s,b:r,p:a,tpl:o,save:l,del:c}=t.dataset;e?this.pressTab(e):i?this.command(i):o?(this.api.template(o),this.toast("\u0110\xE3 d\u1EF1ng xong, gi\u1EDD b\u1EA1n x\xE2y ti\u1EBFp nh\xE9. Ctrl+Z \u0111\u1EC3 quay l\u1EA1i \u0111\u1EA3o c\u0169"),this.tab("tpl")):c?this.pressDelete(t,c):l?(this.api.load(l),this.toast("\u0110\xE3 m\u1EDF \u0111\u1EA3o \u0111\xE3 l\u01B0u. Ctrl+Z \u0111\u1EC3 quay l\u1EA1i"),this.tab("tpl")):s?this.pressItem(s):(r||a)&&this.pressBrush(r||+a)}pressTab(t){if(t===this.cat&&!lt("#fq").value){this.fold();return}lt("#fq").value="",this.tab(t),t==="all"&&lt("#fq").focus()}pressDelete(t,e){if(t.classList.contains("sure")){this.api.drop(e),this.tab("tpl"),this.toast("\u0110\xE3 x\xF3a b\u1EA3n l\u01B0u");return}t.classList.add("sure"),t.textContent="X\xF3a h\u1EB3n?",setTimeout(()=>{t.isConnected&&(t.classList.remove("sure"),t.innerHTML=Ze.trash)},3e3)}pressItem(t){let{isle:e}=this.api;if(e.pick(e.tool===t?null:t),!e.tool&&this.cat==="land"&&e.setTerrain(!0),this.mark(),!e.tool)return;this.toast(jt[t].line?"B\u1EA5m \u0111\u1EC3 \u0111\u1EB7t, gi\u1EEF v\xE0 k\xE9o \u0111\u1EC3 \u0111\u1EB7t th\xE0nh h\xE0ng":"B\u1EA5m l\xEAn \u0111\u1EA3o \u0111\u1EC3 \u0111\u1EB7t. Chu\u1ED9t ph\u1EA3i ho\u1EB7c Esc \u0111\u1EC3 th\xF4i")}pressBrush(t){let{isle:e}=this.api;e.terrain||e.setTerrain(!0),e.brush.t=t,this.mark(),j1[t]&&this.toast(j1[t])}command(t){let{api:e}=this,{isle:i}=e;t==="undo"||t==="redo"?this.undo(t):t==="view"?e.home():t==="ok"?this.close():t==="fold"?this.fold():t==="more"?this.ask(lt("#ask").hidden):t==="erase"?(i.setErase(!i.erase),!i.erase&&this.cat==="land"&&i.setTerrain(!0),this.mark(),i.erase&&this.toast("B\u1EA5m ho\u1EB7c gi\u1EEF chu\u1ED9t qu\xE9t qua c\xE1c m\xF3n \u0111\u1EC3 x\xF3a. Esc \u0111\u1EC3 th\xF4i")):t==="reset"||t==="clear"?(t==="reset"?i.resetAll():i.clearItems(),this.ask(!1),this.toast((t==="reset"?"\u0110\xE3 v\u1EC1 \u0111\u1EA3o ban \u0111\u1EA7u":"\u0110\xE3 d\u1ECDn h\u1EBFt \u0111\u1ED3")+". Ctrl+Z \u0111\u1EC3 ho\xE0n t\xE1c"),this.cat==="land"&&i.setTerrain(!0),this.mark()):t==="keep"&&(this.toast(e.stash()?"\u0110\xE3 l\u01B0u \u0111\u1EA3o hi\u1EC7n t\u1EA1i":"\u0110\xE3 \u0111\u1EE7 8 b\u1EA3n l\u01B0u, h\xE3y x\xF3a b\u1EDBt"),this.tab("tpl"))}undo(t="undo"){if(!this.on)return;let e=this.api.isle[t]();t==="undo"?this.toast(e?"\u0110\xE3 ho\xE0n t\xE1c":"Ch\u01B0a c\xF3 g\xEC \u0111\u1EC3 ho\xE0n t\xE1c"):this.toast(e?"\u0110\xE3 l\xE0m l\u1EA1i":"Ch\u01B0a c\xF3 g\xEC \u0111\u1EC3 l\xE0m l\u1EA1i")}size(t){let{isle:e}=this.api;e.brush.r=Gt(e.brush.r*t,.6,6);let i=lt("#bz");i&&(i.value=e.brush.r)}updateHistory(){if(!this.on)return;let{isle:t}=this.api;lt("[data-c=undo]").disabled=!t.undoL.length,lt("[data-c=redo]").disabled=!t.redoL.length}mark(){if(!this.on)return;let{isle:t}=this.api,e=lt("#fq").value.trim();for(let i of lt("#dockp").querySelectorAll("[data-t]"))i.setAttribute("aria-selected",!e&&i.dataset.t===this.cat);lt("[data-c=erase]").setAttribute("aria-pressed",!!t.erase);for(let i of lt("#body").querySelectorAll("[data-k],[data-b],[data-p]")){let{k:s,b:r,p:a}=i.dataset,o=s?t.tool===s:!!t.terrain&&String(t.brush.t)===(r||a);i.setAttribute("aria-pressed",o)}}tab(t){let{isle:e}=this.api;if(this.cat=t,this.stopPictures(),e.pick(null),e.setTerrain(t==="land"),t!=="land"&&e.setErase(!1),this.show(!0),this.ask(!1),lt(".find").hidden=t==="tpl"||t==="land",t==="tpl")this.drawTemplates();else if(t==="land")this.drawLand();else{let i=Object.entries(jt).filter(([,s])=>t==="all"||s.cat===t);this.head(t==="all"?"T\u1EA5t c\u1EA3":J1(t),i.length),this.grid(i,"")}this.mark()}head(t,e){lt("#ptt").innerHTML=Zn(t)+(e===void 0?"":`<small>${e} m\xF3n</small>`)}find(t){this.api.isle.setTerrain(!1);let e=t.split(/\s+/),i=Object.entries(jt).filter(([,s])=>{let r=Q1(s.n+" "+J1(s.cat));return e.every(a=>r.includes(a))});this.head("K\u1EBFt qu\u1EA3 t\xECm",i.length),this.grid(i,"Kh\xF4ng c\xF3 m\xF3n n\xE0o kh\u1EDBp. Th\u1EED t\u1EEB ng\u1EAFn h\u01A1n, v\xED d\u1EE5: xe, c\xE2y, c\xE1")}grid(t,e){let i=lt("#body"),s=([r,a])=>`<button data-k="${r}" title="${a.n}"><img alt="" width="84" height="84"><span>${a.n}</span></button>`;i.className="grid",i.innerHTML=t.length?t.map(s).join(""):`<p class="none">${e}</p>`,i.scrollTop=0,this.loadPictures(i),this.mark()}loadPictures(t){this.stopPictures();let e=this.gridId=Symbol(),i=[],s=!1,r=()=>{if(this.gridId!==e)return;let a=performance.now()+9;for(;i.length&&performance.now()<a;){let o=i.shift();o.src=this.api.thumbs.get(o.parentNode.dataset.k)}i.length?setTimeout(r,0):s=!1};this.watcher=new IntersectionObserver(a=>{for(let o of a)o.isIntersecting&&(this.watcher.unobserve(o.target),i.push(o.target));i.length&&!s&&(s=!0,r())},{root:t,rootMargin:"160px"});for(let a of t.querySelectorAll("img"))this.watcher.observe(a)}stopPictures(){this.watcher&&this.watcher.disconnect(),this.gridId=null}drawTemplates(){let{saves:t}=this.api.st,e=a=>{let o=new Date(a);return`${oi(o.getHours())}:${oi(o.getMinutes())} ${oi(o.getDate())}/${oi(o.getMonth()+1)}`},i=a=>`
<button data-tpl="${a.id}"><img alt="" loading="lazy" src="tpl/${a.id}.jpg"><b>${a.n}</b><small>${a.d}</small></button>`,s=a=>`
<div class="sv">
  <button data-save="${a.id}">
    ${a.img?`<img alt="" src="${Zn(a.img)}">`:""}<b>${Zn(a.n)}</b><small>${e(a.at)}, ${a.items.length} m\xF3n</small>
  </button>
  <button class="rm" data-del="${a.id}" title="X\xF3a b\u1EA3n l\u01B0u" aria-label="X\xF3a b\u1EA3n l\u01B0u ${Zn(a.n)}">${Ze.trash}</button>
</div>`;this.head("M\u1EABu \u0111\u1EA3o");let r=lt("#body");r.className="tpls",r.innerHTML=`
<h3>Ch\u1ECDn m\u1ED9t m\u1EABu r\u1ED3i x\xE2y ti\u1EBFp. \u0110\u1EA3o \u0111ang c\xF3 \u0111\u01B0\u1EE3c t\u1EF1 l\u01B0u l\u1EA1i b\xEAn d\u01B0\u1EDBi.</h3>
<div class="cardx">${Jr.map(i).join("")}</div>
<h3>\u0110\u1EA3o c\u1EE7a t\xF4i</h3>
<div class="cardx">
  <button data-c="keep" class="plus">${Ze.disk}<b>L\u01B0u \u0111\u1EA3o hi\u1EC7n t\u1EA1i</b><small>${t.filter(a=>!a.auto).length}/8 b\u1EA3n</small></button>
  ${t.map(s).join("")}
</div>`,r.scrollTop=0}drawLand(){let{isle:t}=this.api,e=([a,o])=>`<button data-b="${a}" title="${o}">${$1[a]}<span>${o}</span></button>`,i=(a,o)=>a?`<button data-p="${o}"><i class="sw" style="background:${a.c}"></i><span>${a.n}</span></button>`:"",s=(a,o)=>`<div class="grp"><h3>${a}</h3><div class="cards">${o.join("")}</div></div>`;this.head("\u0110\u1ECBa h\xECnh");let r=lt("#body");r.className="landp",r.innerHTML=`
${s("T\u1EA1o h\xECnh",K5.map(e))}
${s("N\u01B0\u1EDBc",j5.map(e))}
${s("S\u01A1n n\u1EC1n",id.map(i))}
<div class="grp sl">
  <label>C\u1EE1 c\u1ECD<input id="bz" type="range" min=".6" max="6" step=".1" value="${t.brush.r}"></label>
  <label>\u0110\u1ED9 m\u1EA1nh<input id="bs" type="range" min="0" max="1" step=".05" value="${t.brush.s}"></label>
  <small>Gi\u1EEF chu\u1ED9t tr\xE1i \u0111\u1EC3 v\u1EBD, gi\u1EEF chu\u1ED9t ph\u1EA3i v\xE0 k\xE9o \u0111\u1EC3 xoay 360\xB0</small>
</div>`,lt("#bz").oninput=a=>{t.brush.r=+a.target.value},lt("#bs").oninput=a=>{t.brush.s=+a.target.value}}};var fh=class{constructor(t){this.api=t}get isOpen(){return!lt("#fc").hidden}toggle(){if(this.isOpen){this.close();return}lt("#fc").hidden=!1,lt("#wx").setAttribute("aria-expanded",!0),this.draw()}close(){this.isOpen&&(lt("#fc").hidden=!0,lt("#wx").setAttribute("aria-expanded",!1),this.api.shift&&this.api.setShift(0))}draw(){let{api:t}=this,{wx:e}=t,{city:i}=t.st.set;if(!e){let v=`Kh\xF4ng l\u1EA5y \u0111\u01B0\u1EE3c th\u1EDDi ti\u1EBFt (${Zn(t.wxErr)}). App s\u1EBD t\u1EF1 th\u1EED l\u1EA1i.`;lt("#fc").innerHTML=`<p>${t.wxErr?v:"\u0110ang t\u1EA3i d\u1EF1 b\xE1o"}</p>`;return}let s=v=>new Date(v+e.off*1e3),r=v=>oi(s(v).getUTCHours())+"h",a=v=>oi(s(v).getUTCHours())+":"+oi(s(v).getUTCMinutes()),o=v=>{let m=e.days.find(p=>v>=p.t&&v<p.t+864e5);return m?v<m.sr||v>m.ss:!1},{cur:l}=e,c=e.days[0],h=e.hours.filter(v=>v.t>Date.now()-36e5).filter((v,m)=>m%3===0).slice(0,8).map((v,m)=>`
<div>
  <span>${m?r(v.t):"Gi\u1EDD n\xE0y"}</span>${wl(Qa(v.code),o(v.t))}
  <b>${Math.round(v.temp)}\xB0</b><small>${v.pop?v.pop+"%":""}</small>
</div>`),d=e.days.slice(1,6).map(v=>`
<div>
  <span>${Ha[s(v.t).getUTCDay()]}</span>${wl(Qa(v.code),!1)}
  <span class="cn">${nh(v.code)}</span><b>${Math.round(v.min)}\xB0 / ${Math.round(v.max)}\xB0</b>
</div>`),f=`C\u1EA3m gi\xE1c ${Math.round(l.feels)}\xB0C \xB7 \u1EA9m ${Math.round(l.hum)}% \xB7 gi\xF3 ${Math.round(l.wind)} km/h`;lt("#fc").innerHTML=`
<h2>${Zn(i?i.name:"")}</h2>
${i&&i.addr&&i.addr!==i.name?`<p class="ad">${Zn(i.addr)}</p>`:""}
<p class="sub">${f}<br>M\u1EB7t tr\u1EDDi m\u1ECDc ${a(c.sr)}, l\u1EB7n ${a(c.ss)}</p>
<div class="hrs">${h.join("")}</div>
<div class="dys">${d.join("")}</div>
<label for="sh">Tua th\u1EDDi gian tr\xEAn \u0111\u1EA3o: <b id="shv"></b></label>
<input id="sh" type="range" min="0" max="24" step="0.25" value="${t.shift}">
<small class="cr">Th\u1EDDi ti\u1EBFt: Open-Meteo.com (CC BY 4.0). \u0110\u1ECBa ch\u1EC9: \xA9 OpenStreetMap contributors, BigDataCloud</small>`;let u=lt("#sh"),g=()=>{let v=String(Math.round(t.shift*4)/4).replace(".",",");lt("#shv").textContent=t.shift?`sau ${v} gi\u1EDD`:"hi\u1EC7n t\u1EA1i"};g(),u.oninput=()=>{t.setShift(+u.value),g()}}};var Q5={five:ta.bolt,week:ta.drop,fiveReset:ta.ship,weekReset:ta.ship},tw=n=>n==="five"||n==="week",tg=n=>n==="five"?"g":"b",dh=class{constructor(t){this.api=t,this.all=new Map,this.pinned={},this.timers={}}refresh(){for(let t of this.all.values())this.fill(t)}fill(t){let e=t.dataset.m,i=Ja(this.api.usage,e);if(t.kind!==e){t.kind=e,t.classList.toggle("talk",e==="status");let l=tw(e)?`<div class="bar ${tg(e)}"><i></i></div>`:"";t.innerHTML=e==="status"?'<i class="dot"></i><span></span>':`${Q5[e]}<div><b></b><span></span>${l}</div>`}t.mini&&i.used!==null&&(i.text=`\u0111\xE3 d\xF9ng ${i.used}%`);let s=lt("span",t),r=lt("b",t),a=lt(".bar",t),o=lt(".dot",t);s.textContent!==i.text&&(s.textContent=i.text),r&&r.textContent!==i.title&&(r.textContent=i.title),o&&(o.className="dot "+i.lv),a&&(a.className=`bar ${tg(e)} ${i.lv}`,a.firstChild.style.width=(i.used||0)+"%")}blink(){let t=.65+.35*Math.cos(performance.now()/1400*Math.PI*2);for(let e of this.all.values()){let i=e.dataset.m==="status"&&lt(".dot",e);i&&(i.style.opacity=i.classList.contains("on")?t.toFixed(2):"")}}element(t,e){let i=this.all.get(t);return i?i.dataset.m!==e&&(i.dataset.m=e,this.fill(i)):(i=document.createElement("div"),i.className="bub no",i.dataset.m=e,i.mini=t[0]==="i",lt("#bubs").append(i),this.all.set(t,i),this.fill(i)),i}place(t,{hide:e,building:i,rem:s,W:r,H:a}){this.blink();let o=1.2*s,l=s*.5,c=new Set,h=[];if(!e){let d=lt("#wx").getBoundingClientRect();h.push([d.left,d.top,d.width,d.height])}for(let{id:d,m:f,x:u,y:g,ok:v,side:m}of t){c.add(d);let p=this.element(d,f),x=v&&u>-20&&u<r+20&&g>-20&&g<a&&!i;if(p.classList.toggle("no",!x||e&&!this.pinned[d]),!x)continue;let _=p.offsetWidth,M=p.offsetHeight,S=!!m&&u+s*1.2+_<r-s;p.classList.toggle("side",S);let w=Gt(S?u+s*1.2:u-_/2,s,Math.max(s,r-_-s)),y=Gt(S?g-M*.3:g-M-s*.7,o,a-M-s);for(let b=0,L=!1;b<12;b++){let C=h.find(U=>w<U[0]+U[2]&&w+_>U[0]&&y<U[1]+U[3]&&y+M>U[1]);if(!C)break;L=L||C[1]-M-l<o,y=L?C[1]+C[3]+l:C[1]-M-l}h.push([w,y,_,M]),p.style.transform=`translate(${w.toFixed(1)}px,${y.toFixed(1)}px)`,p.style.setProperty("--tx",Gt(u-w,18,_-18)+"px")}for(let[d,f]of this.all)c.has(d)||(f.remove(),this.all.delete(d))}ping(t){let e=this.all.get(t);return e?(this.pinned[t]=1,e.classList.remove("ping"),e.offsetWidth,e.classList.add("ping"),clearTimeout(this.timers[t]),this.timers[t]=setTimeout(()=>{delete this.pinned[t]},4500),!0):!1}};function ew(n){return n?` (sai s\u1ED1 kho\u1EA3ng ${n>=1e3?(n/1e3).toFixed(1).replace(".",",")+" km":n+" m"})`:""}function nw(n){let{auto:t,city:e}=n.st.set;return n.locBusy?"\u0110ang t\xECm":t&&n.locErr?"Ch\u01B0a l\u1EA5y \u0111\u01B0\u1EE3c, b\u1EA5m \u0111\u1EC3 th\u1EED l\u1EA1i":t&&e&&e.src==="gps"?(e.addr||e.name)+ew(e.acc):t&&e&&e.src==="ip"?`\u0110ang \u01B0\u1EDBc l\u01B0\u1EE3ng theo m\u1EA1ng: ${e.name}`:"T\u1EF1 \u0111\u1ED9ng theo m\xE1y c\u1EE7a b\u1EA1n"}async function iw(n){let t=[];try{t=await Am(n)}catch{}return t.length?t:Cm(n)}function Sd(n,t,e){let{api:i,hud:s}=n,{auto:r,city:a}=i.st.set,l=`<button id="winl" class="wide" ${a&&a.src==="gps"?"hidden":""}>B\u1EADt \u0111\u1ECBnh v\u1ECB Windows \u0111\u1EC3 c\xF3 \u0111\u1ECBa ch\u1EC9 ch\xEDnh x\xE1c</button>`,c=n.frame(t,`
<p class="sub">Tr\u1EDDi tr\xEAn \u0111\u1EA3o s\u1EBD theo th\u1EDDi ti\u1EBFt v\xE0 gi\u1EDD c\u1EE7a n\u01A1i n\xE0y.</p>
<button id="here" class="wide" aria-pressed="${!!r}">${Ze.nav}<span>V\u1ECB tr\xED hi\u1EC7n t\u1EA1i<small></small></span></button>
<form>
  <input id="cq" type="search" placeholder="T\xECm \u0111\u01B0\u1EDDng, ph\u01B0\u1EDDng, th\xE0nh ph\u1ED1" autocomplete="off" aria-label="T\xECm \u0111\u1ECBa \u0111i\u1EC3m">
  <button aria-label="T\xECm">${Ze.search}</button>
</form>
${i.hosted?l:""}
<div id="cl" class="list"></div>`,e?{title:"Ch\u01B0a l\u1EA5y \u0111\u01B0\u1EE3c v\u1ECB tr\xED, \u0111\u1EA3o c\u1EE7a b\u1EA1n \u1EDF \u0111\xE2u?",solo:!0}:{}),h=lt("#cl"),d=f=>{let u=(g,v)=>{let m=!r&&!!a&&a.name===g.name;return`<button data-i="${v}" aria-pressed="${m}">${Zn(g.name)}<small>${Zn(g.sub||"")}</small></button>`};h.innerHTML=f.length?f.map(u).join(""):"<p>Kh\xF4ng t\xECm th\u1EA5y, th\u1EED t\xEAn kh\xE1c nh\xE9.</p>",h.onclick=g=>{let v=g.target.closest("button");v&&(i.setCity(f[+v.dataset.i]),n.close())}};d(eh),lt("#here small").textContent=nw(i),lt("#here").onclick=()=>{i.autoOn(),n.close(),s.toast("\u0110ang l\u1EA5y v\u1ECB tr\xED hi\u1EC7n t\u1EA1i")},i.hosted&&(lt("#winl").onclick=()=>{i.send("locsettings"),s.toast("B\u1EADt Location services v\xE0 m\u1EE5c cho desktop apps, r\u1ED3i b\u1EA5m V\u1ECB tr\xED hi\u1EC7n t\u1EA1i")}),lt("form",c).onsubmit=async f=>{f.preventDefault();let u=lt("#cq").value.trim();if(!(u.length<2)){h.innerHTML="<p>\u0110ang t\xECm</p>";try{d(await iw(u))}catch{h.innerHTML="<p>Kh\xF4ng t\xECm \u0111\u01B0\u1EE3c l\xFAc n\xE0y, ki\u1EC3m tra m\u1EA1ng r\u1ED3i th\u1EED l\u1EA1i.</p>"}}}}function bd(n,t,e){let{api:i,hud:s}=n,r=i.st.set.mt,a=i.isle.items.filter(d=>d.m),o=xd.map(([d],f)=>`<button data-i="${f}">${d}</button>`),l=gd.map(([d,f,u])=>`
<label class="row ${e===d?"hot":""}">
  <span>${f}<small>${u}</small></span><select data-k="${d}">${Sl((r||{})[d])}</select>
</label>`),c=a.map((d,f)=>`
<label class="row"><span>${jt[d.k].n}</span><select data-n="${f}">${Sl(d.m)}</select></label>`),h=n.frame(t,`
<p class="sub">M\u1ED7i ch\u1ED7 hi\u1EC7n m\u1ED9t lo\u1EA1i, ch\u1ECDn tr\xF9ng nhau c\u0169ng \u0111\u01B0\u1EE3c.</p>
<div class="seg" id="pre" style="--c:3">${o.join("")}</div>
<h3>C\xF3 s\u1EB5n tr\xEAn \u0111\u1EA3o</h3>
${l.join("")}
<h3>G\u1EAFn l\xEAn m\xF3n b\u1EA1n \u0111\u1EB7t</h3>
${c.join("")}
<p class="sub">${a.length?"Mu\u1ED1n th\xEAm":"Ch\u01B0a c\xF3 m\xF3n n\xE0o"}: v\xE0o X\xE2y d\u1EF1ng \u0111\u1EA3o, b\u1EA5m ch\u1ECDn m\u1ED9t m\xF3n r\u1ED3i ch\u1ECDn s\u1ED1 li\u1EC7u tr\xEAn thanh c\xF4ng c\u1EE5.
Nh\xF3m B\u1EA3ng s\u1ED1 li\u1EC7u c\xF3 c\u1ED9t pin, nhi\u1EC7t k\u1EBF, \u0111\u1ED3ng h\u1ED3 c\xE1t \u0111\u1EA7y v\u01A1i theo m\u1EE9c th\u1EADt.</p>
<button class="wide" id="gob">M\u1EDF nh\xF3m B\u1EA3ng s\u1ED1 li\u1EC7u</button>`,r?{}:{title:"B\u1EA1n mu\u1ED1n xem s\u1ED1 li\u1EC7u Claude \u1EDF \u0111\xE2u?",solo:!0});for(let d of h.querySelectorAll("select"))d.onchange=()=>{let{k:f,n:u}=d.dataset;f?i.setMap({...i.st.set.mt||{},[f]:d.value}):i.isle.edit(a[+u],{m:d.value||void 0}),d.blur()};lt("#pre").onclick=d=>{let f=d.target.closest("button");f&&(i.setMap({...xd[+f.dataset.i][1]}),n.openData())},lt("#gob").onclick=()=>s.dock.open("gauge")}var na=(n,t,e,i=e.length)=>{let s=([r,a])=>`<button data-v="${r}" aria-pressed="${t===r}">${a}</button>`;return`<div class="seg" data-n="${n}" style="--c:${i}">${e.map(s).join("")}</div>`},xr=(n,t,e,i="")=>`
<label class="tg">
  <span>${t}${i?`<small>${i}</small>`:""}</span>
  <input type="checkbox" id="${n}" ${e?"checked":""}><i></i>
</label>`;function uh(n,t){for(let e of n.querySelectorAll(".seg"))e.onclick=i=>{let s=i.target.closest("button");if(s){for(let r of e.querySelectorAll("button"))r.setAttribute("aria-pressed",r===s);t(e.dataset.n,s.dataset.v)}}}function bl(n,t){let e=lt("#"+n);e&&(e.onchange=()=>t(e.checked))}var sw=[["nhe","Nh\u1EB9 m\xE1y"],["vua","C\xE2n b\u1EB1ng"],["cao","\u0110\u1EB9p nh\u1EA5t"]],rw=[["","Th\u1EADt"],["clear","Quang"],["cloud","\xC2m u"],["rain","M\u01B0a"],["storm","D\xF4ng"],["fog","S\u01B0\u01A1ng"],["snow","Tuy\u1EBFt"]],aw=["5","10","15","30"].map(n=>[n,n+" ph\xFAt"]),ow=[["auto","T\u1EF1 \u0111\u1ED9ng"],["claudecode","Claude Code"],["web","claude.ai"]];function lw(n){let{set:t}=n.st,e=n.low?"\u0110ang b\u1EADt v\xEC m\xE1y ch\u1EA1y pin":"C\u1EAFm s\u1EA1c l\xE0 v\u1EC1 m\u1EE9c \u0111\xE3 ch\u1ECDn";return`
<h3>\u0110\u1ED3 h\u1ECDa</h3>
${na("quality",t.quality,sw)}
<div class="tgs">
  ${xr("s-fs","To\xE0n m\xE0n h\xECnh",n.isFull,"Ph\xEDm F11, Esc \u0111\u1EC3 tho\xE1t")}
  ${xr("s-ah","T\u1EF1 \u1EA9n b\u1EA3ng khi kh\xF4ng d\xF9ng",t.autohide,"Ch\u1EC9 c\xF2n h\xF2n \u0111\u1EA3o sau 8 gi\xE2y")}
  ${n.hosted?xr("s-tm","Lu\xF4n n\u1ED5i tr\xEAn c\u1EEDa s\u1ED5 kh\xE1c",n.topmost):""}
  ${n.hosted?xr("s-bt","Nh\u1EB9 m\xE1y khi d\xF9ng pin",t.saver,e):""}
</div>
<h3>Xem th\u1EED th\u1EDDi ti\u1EBFt</h3>
${na("demoWx",t.demoWx,rw,4)}
<div class="btr">
  <button class="btn" id="s-hide" title="Ch\u1EC9 ng\u1EAFm \u0111\u1EA3o. B\u1EA5m H l\u1EA7n n\u1EEFa \u0111\u1EC3 hi\u1EC7n l\u1EA1i">\u1EA8n c\xE1c b\u1EA3ng (H)</button>
  <button class="btn" id="s-home" title="\u0110\u01B0a m\xE1y quay v\u1EC1 ch\u1ED7 c\u0169">V\u1EC1 g\xF3c ban \u0111\u1EA7u (Home)</button>
</div>`}function cw(n){let t=n.host||{},e=(t.status||[]).map(i=>`<li>${Zn(i)}</li>`).join("");return`
<h3>C\u1EADp nh\u1EADt m\u1ED7i</h3>
${na("minutes",String(t.minutes),aw)}
<h3>Ngu\u1ED3n d\u1EEF li\u1EC7u</h3>
${na("source",t.source,ow)}
<div class="tgs">
  ${xr("s-tk","T\u1EF1 l\xE0m m\u1EDBi \u0111\u0103ng nh\u1EADp Claude Code",t.tokenRefresh,"T\u1EAFt \u0111i th\xEC c\u1EA7n m\u1EDF Claude Code khi token h\u1EBFt h\u1EA1n")}
</div>
<div class="kv">
  <span>sessionKey claude.ai: ${t.hasKey?"\u0111\xE3 l\u01B0u":"ch\u01B0a nh\u1EADp"}</span>
  ${t.hasKey?'<button class="btn" data-s="clearkey">X\xF3a</button>':""}
  <button class="btn" data-s="sessionkey">${t.hasKey?"\u0110\u1ED5i\u2026":"Nh\u1EADp\u2026"}</button>
</div>
${e?`<h3>T\xECnh tr\u1EA1ng</h3><ul class="st">${e}</ul>`:""}`}function hw(n){let t=n.host||{};return`
<div class="tgs">
  ${xr("s-as","Kh\u1EDFi \u0111\u1ED9ng c\xF9ng Windows",n.autostart)}
  ${xr("s-nt","B\xE1o khi d\xF9ng t\u1EDBi 75% v\xE0 90%",t.notify)}
</div>
<div class="btr">
  <button class="btn" data-s="usagepage">M\u1EDF trang Usage</button>
  <button class="btn bad" data-s="quit">Tho\xE1t Claude Island</button>
</div>
<h3>Sao l\u01B0u \u0111\u1EA3o</h3>
<div class="btr">
  <button class="btn" id="s-ex">Xu\u1EA5t ra file\u2026</button>
  <button class="btn" data-s="import">Nh\u1EADp t\u1EEB file\u2026</button>
</div>
<p class="hint">File g\u1ED3m \u0111\u1EA3o, c\xE1c b\u1EA3n b\u1EA1n \u0111\xE3 l\u01B0u v\xE0 ch\u1ED7 hi\u1EC7n s\u1ED1 li\u1EC7u, kh\xF4ng k\xE8m v\u1ECB tr\xED c\u1EE7a b\u1EA1n.</p>
<p class="hint">N\xFAt X \u1EDF g\xF3c c\u1EEDa s\u1ED5 ch\u1EC9 \u1EA9n \u0111\u1EA3o, app v\u1EABn \u1EDF khay h\u1EC7 th\u1ED1ng. B\u1EA5m Tho\xE1t \u0111\u1EC3 t\u1EAFt h\u1EB3n.</p>`}var fw={view:lw,src:cw,sys:hw};function ph(n,t){let{api:e,hud:i}=n,{set:s}=e.st,r=e.host||{},a=n.frame(t,fw[t](e));uh(a,(l,c)=>{l==="quality"?e.quality(c):l==="demoWx"?(s.demoWx=c,e.save()):e.send(l,{value:c})}),bl("s-fs",()=>e.full()),bl("s-ah",l=>{s.autohide=l,e.save()}),bl("s-bt",l=>{s.saver=l,e.save(),e.resize()});let o=(l,c,h,d)=>bl(l,f=>{c[h]=f,e.send(d,{value:f})});o("s-tm",e,"topmost","topmost"),o("s-as",e,"autostart","autostart"),o("s-nt",r,"notify","notify"),o("s-tk",r,"tokenRefresh","tokenrefresh"),t==="view"&&(lt("#s-hide").onclick=()=>i.toggle(),lt("#s-home").onclick=()=>e.home()),t==="sys"&&(lt("#s-ex").onclick=()=>e.exportIsle());for(let l of a.querySelectorAll("[data-s]"))l.onclick=()=>{l.dataset.s==="quit"&&e.flush(),e.send(l.dataset.s)}}var Td=["Ch\u1EE7 nh\u1EADt","Th\u1EE9 2","Th\u1EE9 3","Th\u1EE9 4","Th\u1EE9 5","Th\u1EE9 6","Th\u1EE9 7"];var eg=n=>String(n).padStart(2,"0"),sa=n=>{let t=new Date(n);return eg(t.getHours())+":"+eg(t.getMinutes())},Tl=n=>(n<9.95?n.toFixed(1).replace(/\.0$/,""):String(Math.round(n))).replace(".",","),ia=n=>{let t=new Date(n);return t.setHours(0,0,0,0),+t},ig=n=>{let t=new Date(n);return t.setDate(t.getDate()+1),+t},ng=(n,t)=>ia(n)===ia(t)?sa(n):ia(n)===ig(ia(t))?sa(n)+" ng\xE0y mai":`${sa(n)} ${Td[new Date(n).getDay()].toLowerCase()}`;function dw(n,t,e,i){if(!t||!t.resetAt||t.resetAt<=e)return null;let s=100-t.left,r=i?1:2,a=i?3:4,o=t.resetAt-(i?5:168)*36e5,l=i?20*6e4:12*36e5,c=e-(i?1.5:48)*36e5;if(s>=99.5)return{used:s,out:!0};let h=n.find(g=>g[0]>=c&&g[r]>=0&&Math.abs(g[a]-t.resetAt)<6e5),d=h&&e-h[0]>=l?h[0]:e-o>=l?o:0;if(!d)return{used:s,soon:!0};let f=Math.max(0,s-(d===o?0:h[r]))/(e-d),u=f?e+(100-s)/f:1/0;return{used:s,still:!f,at:u<t.resetAt?u:null,final:Math.min(100,s+f*(t.resetAt-e))}}function sg(n,t,e,i){let s=dw(n,t,e,i);if(!s)return"Ch\u01B0a c\xF3 s\u1ED1 li\u1EC7u \u0111\u1EC3 d\u1EF1 \u0111o\xE1n.";let r=ng(t.resetAt,e);return s.out?`\u0110\xE3 h\u1EBFt, \u0111\u1EB7t l\u1EA1i l\xFAc ${r}.`:s.soon?`M\u1EDBi b\u1EAFt \u0111\u1EA7u, ch\u01B0a \u0111\u1EE7 s\u1ED1 \u0111\u1EC3 d\u1EF1 \u0111o\xE1n. \u0110\u1EB7t l\u1EA1i l\xFAc ${r}.`:s.still?`${i?"90 ph\xFAt":"2 ng\xE0y"} qua kh\xF4ng d\xF9ng th\xEAm. \u0110\u1EB7t l\u1EA1i l\xFAc ${r}.`:s.at?`V\u1EDBi t\u1ED1c \u0111\u1ED9 n\xE0y s\u1EBD h\u1EBFt kho\u1EA3ng ${ng(s.at,e)}, tr\u01B0\u1EDBc khi \u0111\u1EB7t l\u1EA1i l\xFAc ${r}.`:`\u0110\u1EE7 d\xF9ng. T\u1EDBi l\xFAc \u0111\u1EB7t l\u1EA1i (${r}) v\xE0o kho\u1EA3ng ${Math.round(s.final)}%.`}function Ad(n,t){let e=[],i=null;for(let s of n){if(s[0]<t||s[1]<0){i=null;continue}(!i||s[0]-i[0]>45e5||Math.abs(s[3]-i[3])>6e5||s[1]<i[1]-1)&&e.push([]),e[e.length-1].push(s),i=s}return e}function rg(n,t,e=7){let i=[],s=ia(t);for(let a=0;a<e;a++)i.unshift({t:s,v:0,has:!1,est:!1}),s=ia(s-36e5);let r=null;for(let a of n){if(a[2]<0)continue;let o=i.find(l=>ia(a[0])===l.t);if(o&&(o.has=!0),r){let l=Math.abs(a[4]-r[4])>6e5||a[2]<r[2]-1?a[2]:Math.max(0,a[2]-r[2]),c=a[0]-r[0],h=c>45e5;if(l>0)for(let d of i){let f=Math.min(a[0],ig(d.t))-Math.max(r[0],d.t);f>0&&(d.v+=l*f/c,d.has=!0,h&&f<c&&(d.est=!0))}}r=a}return i}var Cd=540,uw=212,Vi=50,to=532,El=20,Gi=178,ag=n=>n.toFixed(1),og=n=>`${n.getDate()}/${n.getMonth()+1}`,Rd=(n,t)=>Gi-n/t*(Gi-El),lg=(n,t)=>Vi+Gt((n-t)/864e5)*(to-Vi),cg=n=>[0,n/2,n].map(t=>{let e=Rd(t,n);return`
<line x1="${Vi}" x2="${to}" y1="${e}" y2="${e}" class="gd"/>
<text x="${Vi-7}" y="${e+5.5}" text-anchor="end">${t}%</text>`}).join(""),hg=(n,t)=>`
<div class="cv">
  <svg viewBox="0 0 ${Cd} ${uw}" role="img" aria-label="${n}">${t}</svg>
  <div class="tip" hidden></div>
</div>`,fg=(n,t)=>{let e=(s,r)=>`<tr>${s.map(a=>`<${r}>${a}</${r}>`).join("")}</tr>`,i=t.map(s=>e(s,"td")).join("");return`<details><summary>Xem b\u1EB1ng b\u1EA3ng s\u1ED1</summary><table>${e(n,"th")}${i}</table></details>`};function pw(n,t){let e=rg(n,t),i=e.reduce((f,u)=>u.v>f.v?u:f),s=[10,20,40,60,100].find(f=>f>=i.v)||100,r=(to-Vi)/7,a=f=>f.has?`${Tl(f.v)}%${f.est?" (\u01B0\u1EDBc t\xEDnh)":""}`:"kh\xF4ng c\xF3 s\u1ED1",o=f=>`${Td[f.getDay()]} ${og(f)}`,l=e.map((f,u)=>{let g=Vi+r*u+r/2,v=f.v/s*(Gi-El),m=Gi-v,p=Math.min(4,v),x=new Date(f.t),_=u===6,M=`
<path d="M${g-11} ${Gi}V${m+p}q0 ${-p} ${p} ${-p}h${22-2*p}q${p} 0 ${p} ${p}V${Gi}Z" class="wk ${f.est?"est":""}"/>`,S=`<text x="${g}" y="${m-7}" text-anchor="middle" class="v">${Tl(f.v)}%</text>`,w=_?"H\xF4m nay":Ha[x.getDay()],y=`x="${Vi+r*u}" y="${El-12}" width="${r}" height="${Gi-El+34}"`;return`
${v>.4?M:""}
${f.has&&f.v>0&&(_||f===i)?S:""}
<text x="${g}" y="${Gi+25}" text-anchor="middle" class="${_?"v":""}">${w}</text>
<rect class="hit" ${y} data-x="${g}" data-y="${m}" data-t="${o(x)}: ${a(f)}"/>`}),c="Bi\u1EC3u \u0111\u1ED3 c\u1ED9t ph\u1EA7n quota tu\u1EA7n d\xF9ng m\u1ED7i ng\xE0y trong 7 ng\xE0y",h='<p class="hint">C\u1ED9t nh\u1EA1t l\xE0 \u01B0\u1EDBc t\xEDnh, v\xEC c\xF3 l\xFAc app kh\xF4ng ch\u1EA1y.</p>',d=[...e].reverse().map(f=>[o(new Date(f.t)),a(f)]);return`
<h3>M\u1ED7i ng\xE0y d\xF9ng bao nhi\xEAu ph\u1EA7n quota tu\u1EA7n</h3>
${hg(c,cg(s)+l.join(""))}
${e.some(f=>f.est)?h:""}
${fg(["Ng\xE0y","Quota tu\u1EA7n \u0111\xE3 d\xF9ng"],d)}`}function mw(n,t){let e=new Date(n).getTimezoneOffset()*6e4,i=6*36e5,s=[];for(let r=Math.ceil((n-e)/i)*i+e;r<=t;r+=i){let a=Gt(lg(r,n),Vi+18,to-20);s.push(`<text x="${a}" y="${Gi+25}" text-anchor="middle">${sa(r)}</text>`)}return s.join("")}function gw(n){let t=[];for(let[e,i]of n){let s=Math.floor(e/36e5)*36e5,r=t.at(-1);r&&r[0]===s?r[1]=Math.max(r[1],i):t.push([s,i])}return t}function xw(n,t){let e=t-864e5,i=Ad(n,e),s=u=>ag(lg(u[0],e)),r=u=>ag(Rd(u[1],100)),a=i.map(u=>{if(u.length===1)return`<circle cx="${s(u[0])}" cy="${r(u[0])}" r="2.500" class="dt"/>`;let g=u.map(v=>`${s(v)} ${r(v)}`).join("L");return`
<path d="M${g}L${s(u.at(-1))} ${Gi}L${s(u[0])} ${Gi}Z" class="ar"/>
<path d="M${g}" class="ln"/>`}),o=i.flat(),l=o.at(-1),c=`<line class="cr2" y1="${El}" y2="${Gi}" visibility="hidden"/>`,h=l?`<circle cx="${s(l)}" cy="${r(l)}" r="5" class="en"/>`:"",d="Bi\u1EC3u \u0111\u1ED3 \u0111\u01B0\u1EDDng ph\u1EA7n tr\u0103m phi\xEAn 5 gi\u1EDD \u0111\xE3 d\xF9ng trong 24 gi\u1EDD qua",f=gw(o).reverse().map(([u,g])=>[`${sa(u)} ${og(new Date(u))}`,Tl(g)+"%"]);return`
<h3>Phi\xEAn 5 gi\u1EDD trong 24 gi\u1EDD qua</h3>
${hg(d,cg(100)+mw(e,t)+a.join("")+c+h)}
${fg(["Gi\u1EDD","Cao nh\u1EA5t"],f)}`}var dg=(n,t,e)=>t==="week"?pw(n,e):xw(n,e);function ug(n,t,e,i){let s=i-864e5,r=n.querySelector(".cv svg"),a=n.querySelector(".cv .tip"),o=n.querySelector(".cr2"),l=e==="week"?[]:Ad(t,s).flat();function c(h,d,f){let u=r.clientWidth/Cd;a.hidden=!1,a.textContent=f,a.style.left=Gt(h*u,a.offsetWidth/2,r.clientWidth-a.offsetWidth/2)+"px",a.style.top=Math.max(a.offsetHeight+4,d*u-8)+"px"}r.onpointermove=h=>{if(e==="week"){let v=h.target.dataset;v&&v.t?c(+v.x,+v.y,v.t):a.hidden=!0;return}if(!l.length)return;let d=r.getBoundingClientRect(),f=s+Gt(((h.clientX-d.left)/d.width*Cd-Vi)/(to-Vi))*864e5,u=l.reduce((v,m)=>Math.abs(m[0]-f)<Math.abs(v[0]-f)?m:v),g=Vi+(u[0]-s)/864e5*(to-Vi);o.setAttribute("x1",g),o.setAttribute("x2",g),o.setAttribute("visibility","visible"),c(g,Rd(u[1],100),`${sa(u[0])}: \u0111\xE3 d\xF9ng ${Tl(u[1])}%`)},r.onpointerleave=()=>{a.hidden=!0,o&&o.setAttribute("visibility","hidden")}}var vw=[["day","24 gi\u1EDD"],["week","7 ng\xE0y"]];function pg(n,t,e){let i=t?Math.round(100-t.left):null,s="";return t&&t.left<=10?s="r":t&&t.left<=25&&(s="o"),`
<div class="uc">
  <span>${e?"Phi\xEAn 5 gi\u1EDD":"Quota tu\u1EA7n"}</span><b>${i===null?"--":i+"%"}</b>
  <div class="bar ${e?"g":"b"} ${s}"><i style="width:${i||0}%"></i></div>
  <p>${sg(n,t,Date.now(),e)}</p>
</div>`}function mg(n,t){let{api:e}=n,i=e.usage||{},s=e.hist||[],r=s.length<12,a=n.frame(t,`
<div class="ucs">${pg(s,i.five,!0)}${pg(s,i.week,!1)}</div>
${na("span",n.span,vw)}
<div id="uch"></div>
${r?'<p class="hint">App b\u1EAFt \u0111\u1EA7u ghi l\u1ECBch s\u1EED t\u1EEB b\u1EA3n n\xE0y, bi\u1EC3u \u0111\u1ED3 s\u1EBD \u0111\u1EA7y d\u1EA7n.</p>':""}`),o=()=>{let l=Date.now();lt("#uch").innerHTML=dg(s,n.span,l),ug(lt("#uch"),s,n.span,l)};uh(a,(l,c)=>{n.span=c,o()}),o()}var Pd={view:{icon:"screen",name:"Hi\u1EC3n th\u1ECB",open:ph},use:{icon:"chart",name:"M\u1EE9c d\xF9ng",open:mg,hosted:!0},data:{icon:"gauge",name:"Ch\u1ED7 hi\u1EC7n s\u1ED1 li\u1EC7u",open:bd},city:{icon:"nav",name:"\u0110\u1ECBa \u0111i\u1EC3m",open:Sd},src:{icon:"db",name:"D\u1EEF li\u1EC7u Claude",open:ph,hosted:!0},sys:{icon:"power",name:"H\u1EC7 th\u1ED1ng",open:ph,hosted:!0}},mh=class{constructor(t){this.hud=t,this.api=t.api,this.side=null,this.last="view",this.span="day",this.after=null}open(t=this.last){t!=="data"&&t!=="city"&&(this.last=t),Pd[t].open(this,t)}openData(t){bd(this,"data",t)}openCity(t){t&&this.side==="data"?this.after=()=>this.openCity(!0):Sd(this,"city",t)}close(){this.side==="data"&&!this.api.st.set.mt&&(this.api.setMap({}),this.hud.toast("Ch\u1ECDn l\u1EA1i ch\u1ED7 hi\u1EC7n s\u1ED1 li\u1EC7u trong C\xE0i \u0111\u1EB7t \u1EDF g\xF3c ph\u1EA3i tr\xEAn")),this.side=null,lt("#side").hidden=!0,this.api.view();let t=this.after;this.after=null,t&&t()}frame(t,e,{title:i=Pd[t].name,solo:s=!1}={}){let{hud:r}=this;this.side=t,r.off=!1,r.forecast.close(),r.dock.on&&r.dock.close();let o=`
<nav class="rail" aria-label="M\u1EE5c c\xE0i \u0111\u1EB7t">
  <h2>C\xE0i \u0111\u1EB7t</h2>
  <div class="cats" role="tablist" aria-orientation="vertical">${Object.entries(Pd).filter(([,c])=>this.api.hosted||!c.hosted).map(([c,h])=>ea("tab",c,h.icon,h.name,`aria-selected="${c===t}"`)).join("")}</div>
  <p class="ver">Esc \u0111\u1EC3 \u0111\xF3ng</p>
</nav>`,l=lt("#side");l.hidden=!1,l.classList.toggle("solo",s),l.innerHTML=`
${s?"":o}
<div class="pane">
  <header><h2>${i}</h2><button class="cx" title="\u0110\xF3ng (Esc)" aria-label="\u0110\xF3ng">${Ze.x}</button></header>
  <div class="pb">${e}</div>
</div>`,lt(".cx",l).onclick=()=>this.close();for(let c of l.querySelectorAll("[data-tab]"))c.onclick=()=>this.open(c.dataset.tab);return this.api.view(),l}redraw(){let t=lt("#side .pb").scrollTop;this.open(this.side),lt("#side .pb").scrollTop=t}hostChanged(){["view","src","sys"].includes(this.side)&&this.redraw()}historyChanged(){if(this.side!=="use")return;let t=lt("#side details"),e=t&&t.open;this.redraw(),e&&(lt("#side details").open=!0)}};var yw={clear:"quang",cloud:"\xE2m u",rain:"m\u01B0a",storm:"d\xF4ng",fog:"s\u01B0\u01A1ng",snow:"tuy\u1EBFt"},_w=45*6e4,Mw=`
<svg viewBox="0 0 20 44" aria-hidden="true">
  <path d="M10 2a5 5 0 0 0-5 5v19.500a8.500 8.500 0 1 0 10 0V7a5 5 0 0 0-5-5Z" fill="none" stroke="#e8f0ff" stroke-width="2.200"/>
  <circle cx="10" cy="33" r="5" fill="#ff6b57"/>
  <rect id="merc" x="8.300" y="14" width="3.400" height="18" rx="1.700" fill="#ff6b57"/>
</svg>`,ww=`
<div id="bubs"></div>
<div id="drag" title=""></div>
<button id="wx" class="glass" aria-expanded="false" aria-controls="fc">
  <span id="wxi"></span>
  <span class="col"><b id="clk"></b><span id="date"></span></span>
  <i class="sep"></i>
  <span class="th">${Mw}</span>
  <span class="col"><b id="tmp"></b><span id="cond"></span></span>
  <span id="loc"></span>
</button>
<section id="fc" class="glass panel" hidden aria-label="D\u1EF1 b\xE1o"></section>
<div id="bt" class="glass"></div>
<button id="menu" class="glass">${ta.build}X\xE2y d\u1EF1ng \u0111\u1EA3o</button>
<section id="dockp" class="glass" hidden aria-label="X\xE2y d\u1EF1ng \u0111\u1EA3o"></section>
<div id="selb" class="glass" hidden role="toolbar" aria-label="Ch\u1EC9nh v\u1EADt \u0111ang ch\u1ECDn"></div>
<div id="src" class="glass"></div>
<section id="side" class="glass panel" hidden></section>
<div id="toast" aria-live="polite" aria-atomic="true"></div>`,gh=class{constructor(t){this.api=t,this.off=!1,lt("#hud").innerHTML=ww,this.labels=new dh(t),this.forecast=new fh(t),this.dock=new hh(this),this.settings=new mh(this),this.addButton("b-set","gear","C\xE0i \u0111\u1EB7t",()=>this.settings.side?this.settings.close():this.settings.open()),t.hosted&&(this.addButton("b-min","minus","Thu nh\u1ECF",()=>t.send("min")),this.addButton("b-x","x","\u0110\xF3ng \u0111\u1EA3o (app v\u1EABn \u1EDF khay h\u1EC7 th\u1ED1ng)",()=>t.send("close")),this.addResizeEdges()),lt("#wx").onclick=()=>this.forecast.toggle(),lt("#menu").onclick=()=>this.dock.open(),this.watchTitleBar()}addButton(t,e,i,s){let r=document.createElement("button");r.className="wb",r.innerHTML=Ze[e],r.title=i,r.setAttribute("aria-label",i),r.id=t,r.onclick=s,lt("#bt").append(r)}addResizeEdges(){for(let t of["n","s","e","w","ne","nw","se","sw"]){let e=document.createElement("div");e.className="rz rz-"+t,e.onpointerdown=()=>this.api.send("resize",{dir:t}),document.body.append(e)}}watchTitleBar(){let t=0;lt("#drag").onpointerdown=e=>{if(e.button!==0)return;let i=performance.now(),s=i-t<450;t=s?0:i,this.api.send(s?"max":"drag")}}update(){this.updateClock(),this.updatePlace(),this.labels.refresh(),this.updateSource()}updateClock(){let{api:t}=this,{wx:e}=t,i=t.now(),s=e?e.off*1e3:-new Date().getTimezoneOffset()*6e4,r=new Date(i+s),a=t.wxAt(),o=e&&e.days.find(d=>i>=d.t&&i<d.t+864e5),l=o?i<o.sr||i>o.ss:r.getUTCHours()<6||r.getUTCHours()>=18;lt("#clk").textContent=oi(r.getUTCHours())+":"+oi(r.getUTCMinutes()),lt("#date").textContent=`${Ha[r.getUTCDay()]}, ${oi(r.getUTCDate())}/${oi(r.getUTCMonth()+1)}`;let c=a?Qa(a.code)+l:"x";c!==this.icon&&(this.icon=c,lt("#wxi").innerHTML=wl(a?Qa(a.code):"cloud",l)),lt("#tmp").textContent=a?Math.round(a.temp)+"\xB0C":"--\xB0C";let h=yw[t.st.set.demoWx];if(h?lt("#cond").textContent="Xem th\u1EED: "+h:lt("#cond").textContent=a?nh(a.code):t.wxErr?"M\u1EA5t k\u1EBFt n\u1ED1i":"\u0110ang t\u1EA3i",a){let d=Gt((a.temp+5)/45);lt("#merc").setAttribute("y",30-d*22),lt("#merc").setAttribute("height",4+d*22)}lt("#wx").classList.toggle("shift",t.shift>0)}updatePlace(){let{api:t}=this,{city:e,auto:i}=t.st.set;lt("#wx").title=(e?e.name+". ":"")+"B\u1EA5m \u0111\u1EC3 xem d\u1EF1 b\xE1o v\xE0 tua th\u1EDDi gian";let s=e?e.name:t.locBusy?"\u0110ang t\xECm v\u1ECB tr\xED":"Ch\u01B0a c\xF3 v\u1ECB tr\xED";i&&e&&e.src==="ip"&&(s+=" (\u01B0\u1EDBc l\u01B0\u1EE3ng)"),s!==this.placeName&&(this.placeName=s,lt("#loc").title=e?e.addr||e.name:"",lt("#loc").innerHTML=Ze.nav+`<span>${Zn(s)}</span>`)}updateSource(){let{api:t}=this,{usage:e,wx:i}=t,s=e&&e.okAt&&Date.now()-e.okAt>_w,r="\u0110ang n\u1ED1i v\u1EDBi app";if(e&&e.sample)r="B\u1EA3n xem th\u1EED, s\u1ED1 li\u1EC7u Claude l\xE0 m\u1EABu";else if(e&&e.okAt){let d=new Date(e.okAt);r=`${s?"S\u1ED1 c\u0169, l\xFAc":"S\u1ED1 li\u1EC7u l\xFAc"} ${oi(d.getHours())}:${oi(d.getMinutes())}`,e.source&&(r+=" \xB7 "+e.source)}else e&&(r=e.error||"Ch\u01B0a c\xF3 s\u1ED1 li\u1EC7u");let a=i&&i.sample,o=r+(e&&e.note||"")+(a?1:0);if(o===this.sourceKey)return;this.sourceKey=o;let l=Zn(r)+(a?" \xB7 th\u1EDDi ti\u1EBFt m\u1EABu":""),c=s||e&&e.error?"warn":"";if(!t.hosted){lt("#src").innerHTML=`<span class="${c}">${l}</span>`;return}let h=Zn(e&&(e.error||e.note))||"Xem m\u1EE9c d\xF9ng theo gi\u1EDD v\xE0 theo ng\xE0y";lt("#src").innerHTML=`
<button class="lk ${c}" title="${h}"><span>${l}</span></button>
<button class="rf" aria-label="L\xE0m m\u1EDBi s\u1ED1 li\u1EC7u" title="L\xE0m m\u1EDBi s\u1ED1 li\u1EC7u">${Ze.refresh}</button>`,lt("#src .lk").onclick=()=>this.settings.side==="use"?this.settings.close():this.settings.open("use"),lt("#src .rf").onclick=()=>{t.send("refresh"),t.reloadWx(),this.toast("\u0110ang l\xE0m m\u1EDBi")}}place(t,e,i,s,r){let{classList:a}=document.body;a.toggle("fcopen",this.forecast.isOpen),a.toggle("building",this.dock.on);let o=this.off||this.api.st.set.autohide&&i>8&&!this.busy();a.toggle("quiet",o);let l=parseFloat(getComputedStyle(document.documentElement).fontSize);this.dock.toolbar.place(e,l,s,r),this.labels.place(t,{hide:o,building:this.dock.on,rem:l,W:s,H:r})}busy(){return this.settings.side||this.dock.on||this.forecast.isOpen}focus(t){this.labels.ping(t)||this.settings.openData(t)}fullState(t){document.body.classList.toggle("full",t);let e=lt("#s-fs");e&&(e.checked=t)}toggle(){this.off=!this.off,this.off&&(this.settings.close(),this.forecast.close(),this.dock.close(),this.toast("\u0110\xE3 \u1EA9n c\xE1c b\u1EA3ng. B\u1EA5m H \u0111\u1EC3 hi\u1EC7n l\u1EA1i"))}esc(){if(this.dock.back())return!0;if(this.settings.side)this.settings.close();else if(this.forecast.isOpen)this.forecast.close();else return!1;return!0}toast(t){let e=lt("#toast");e.textContent=t,e.classList.add("on"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>e.classList.remove("on"),2600)}};var wi=n=>new kt(n),bn={uZen:{value:wi("#2f7fdc")},uHor:{value:wi("#bfe2fb")},uGlow:{value:wi("#ffb45e")},uGlowK:{value:0},uSun:{value:new R(0,1,0)},uSunC:{value:wi("#fff")},uMoon:{value:new R},uMoonC:{value:wi("#cfe0ff")},uLit:{value:wi("#fff")},uShade:{value:wi("#9db7da")},uKey:{value:new R(0,1,0)},uFog:{value:0},uFlash:{value:0}},eo=`
uniform vec3 uZen,uHor,uGlow,uSun,uSunC,uMoon,uMoonC; uniform float uGlowK,uFlash,uFog;
vec3 skyCol(vec3 d){
  float h=max(d.y,0.); vec3 c=mix(uHor,uZen,pow(smoothstep(0.,.5,h),.62));
  float ca=dot(d.xz,uSun.xz)/max(length(d.xz)*length(uSun.xz),1e-4);
  float g=(exp(-(1.-ca)*5.)+.12*(1.+ca))*exp(-h*3.4)*uGlowK;
  c=mix(c,uGlow,clamp(g,0.,.95)); return c+uFlash*vec3(.5,.55,.7);
}`,ra=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`,rs=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;function gg(){let n={...bn,...Cn,uStar:{value:0},uPhase:{value:.2}},t=new we(new Ye(400,48,32),new We({uniforms:n,side:Jn,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
        varying vec3 vD;
        uniform float uStar,uPhase,uTime;
        ${ra}${eo}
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
          ${rs}
        }
      `}));return t.frustumCulled=!1,t.renderOrder=-10,t.userData.u=n,t}function xg(){let n=new nn;for(let[t,e,i,s]of[[-190,17,4,.16],[-150,12,9,.34],[-112,6.5,21,.55]]){let a=[],o=[],l=[];for(let d=0;d<=520;d++){let f=d/520*Math.PI*2,u=Math.cos(f),g=Math.sin(f),v=g*t,m=u*t,p=Math.pow(fr(u*6.2+i+20,g*6.2+i*3.1+20),1.6)*e*1.9+hr(u*40+90,g*40+90+i)*e*.09;if(p*=i===21?se(.5,.74,hr(u*3.4+42,g*3.4+40)):Zt(1,.4,Math.exp(-Math.pow(((f+.06+Math.PI)%(2*Math.PI)-Math.PI)/.26,2))),a.push(v,-.5,m,v,p,m),o.push(0,p/e),d){let x=d*2-2;l.push(x,x+2,x+1,x+1,x+2,x+3)}}let c=new ye;c.setAttribute("position",new qt(a,3)),c.setAttribute("aT",new qt(o,1)),c.setIndex(l);let h=new we(c,new We({uniforms:{...bn,uK:{value:s}},side:Fn,vertexShader:`
            attribute float aT;
            varying float vT;
            varying vec3 vP;
            void main(){
              vT=aT;
              vec4 w=modelMatrix*vec4(position,1.);
              vP=w.xyz;
              gl_Position=projectionMatrix*viewMatrix*w;
            }
          `,fragmentShader:`
          varying float vT;
          varying vec3 vP;
          uniform float uK;
          uniform vec3 uShade;
          ${eo}
          void main(){
            vec3 d=normalize(vP-cameraPosition);
            vec3 s=skyCol(vec3(d.x,max(d.y,.02),d.z));
            vec3 c=mix(s,uZen*.55+uShade*.22,uK*(.55+.75*smoothstep(0.,.6,vT))*(1.-uFog));
            gl_FragColor=vec4(c,1.);
            ${rs}
          }
        `}));h.renderOrder=-8,h.frustumCulled=!1,n.add(h)}return n}function vg(){let n=Ut(31),t=[],e=[];for(let o=0;o<64;o++)e.push({a:o*2.39996,d:82+n()*58,y:17+n()*34,s:.75+n()*.85,k:o*23%64/64});e.sort((o,l)=>l.d-o.d);for(let o of e){let l=15+(n()*8|0),c=[];for(let h=0;h<l;h++){let d=h/(l-1)*2-1,f=1-d*d,u=n(),g=d*11*o.s+(n()-.5)*2,v=o.d+(n()-.5)*3,m=Math.cos(o.a),p=Math.sin(o.a);c.push([p*v+m*g,o.y+u*u*6.2*f*o.s-.4,-m*v+p*g,(2.3+f*2.4*(1.1-u*.55)+n())*o.s,n()*40,o.k])}c.sort((h,d)=>d[1]-h[1]),t.push(...c)}let i=new Da,s=new gs(2,2);i.index=s.index,i.setAttribute("position",s.attributes.position),i.setAttribute("aC",new ms(new Float32Array(t.flatMap(o=>o.slice(0,4))),4)),i.setAttribute("aS",new ms(new Float32Array(t.flatMap(o=>o.slice(4))),2)),i.instanceCount=t.length;let r={...bn,...Cn,uCover:{value:.4},uDrift:{value:0}},a=new we(i,new We({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`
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
      `,fragmentShader:`
        varying vec2 vU;
        varying vec3 vL;
        varying float vS,vA;
        varying vec3 vP;
        uniform vec3 uLit,uShade;
        uniform float uTime;
        ${ra}${eo}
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
          ${rs}
        }
      `}));return a.frustumCulled=!1,a.renderOrder=-6,a.userData.u=r,a}function yg(n,t){let e=new Rr(t.HG,t.NX,t.NZ,ka,ui);t.tex=e,e.magFilter=e.minFilter=Kn,e.needsUpdate=!0;let i={...bn,...Cn,uH:{value:e},uBox:{value:new R(t.X0,t.Z0,t.S)},uGrid:{value:new it(t.NX,t.NZ)},uDeep:{value:wi("#0f55a4")},uShal:{value:wi("#34c0c4")},uAmb:{value:wi("#fff")},uWave:{value:.5},uLamp:{value:n.map(a=>a.p)},uLampC:{value:n.map(a=>a.c)},uShip:{value:new R(17,5,0)}},s=new pi(380,96);s.rotateX(-Math.PI/2);let r=new we(s,new We({uniforms:i,transparent:!0,vertexShader:`
          varying vec3 vP;
          void main(){
            vec4 w=modelMatrix*vec4(position,1.);
            vP=w.xyz;
            gl_Position=projectionMatrix*viewMatrix*w;
          }
        `,fragmentShader:`
        varying vec3 vP;
        uniform sampler2D uH;
        uniform vec3 uBox;
        uniform vec2 uGrid;
        uniform vec3 uDeep,uShal,uAmb,uShip;
        uniform float uTime,uWave,uNight;
        uniform vec3 uLamp[${n.length}],uLampC[${n.length}];
        ${ra}${eo}     float wv(vec2 p){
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
          for(int i=0;i<${n.length};i++){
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
          ${rs}
        }
      `}));return r.renderOrder=1,r.userData.u=i,r}function _g(n){let t=new nn,e=new pi(1,48);e.rotateX(-Math.PI/2);let i={...bn,...Cn,uAmb:{value:wi("#fff")}},s=new we(e,new We({uniforms:i,transparent:!0,vertexShader:`
          varying vec3 vP;
          varying vec2 vU;
          void main(){
            vU=position.xz;
            vec4 w=modelMatrix*vec4(position,1.);
            vP=w.xyz;
            gl_Position=projectionMatrix*viewMatrix*w;
          }
        `,fragmentShader:`
        varying vec3 vP;
        varying vec2 vU;
        uniform vec3 uAmb;
        uniform float uTime;
        ${ra}${eo}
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
          ${rs}
        }
      `}));s.scale.set(n.rx*.97,1,n.rz*.97),s.position.set(n.x,n.y,n.z),s.renderOrder=2,t.add(s);let r=26,a=[],o=[],l=[];for(let f=0;f<=r;f++){let u=f/r,g,v;if(u<.3)g=n.y-.02,v=Zt(-1.55,.45,u/.3);else{let p=(u-.3)/.7;g=n.y-.02-Math.pow(p,1.75)*(n.y+.02),v=.45+Math.sqrt(p)*.75}let m=Zt(.52,.82,u);for(let p=0;p<=6;p++){let x=p/6*2-1;if(a.push(8.6+x*m,g+(1-x*x)*.07,v+(1-x*x)*.1),o.push(x,u),f&&p){let _=(f-1)*7+p-1,M=f*7+p-1;l.push(_,M,_+1,_+1,M,M+1)}}}let c=new ye;c.setAttribute("position",new qt(a,3)),c.setAttribute("uv",new qt(o,2)),c.setIndex(l);let h={...Cn,uAmb:i.uAmb,uFlow:{value:1}},d=new we(c,new We({uniforms:h,transparent:!0,side:Fn,depthWrite:!1,vertexShader:"varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
        varying vec2 vU;
        uniform vec3 uAmb;
        uniform float uTime,uFlow;
        ${ra}
        void main(){
          float w=.35+.65*uFlow;
          float x=vU.x/w;
          if(abs(x)>1.||uFlow<.02)discard;
          float s=vn(vec2(vU.x*9.,vU.y*5.-uTime*2.6))*.6+vn(vec2(vU.x*22.,vU.y*9.-uTime*4.2))*.4;
          vec3 c=mix(vec3(.25,.66,.92),vec3(.95,.99,1.),smoothstep(.35,.72,s+vU.y*.16));
          c*=uAmb;
          gl_FragColor=vec4(c,smoothstep(1.,.82,abs(x)+(s-.5)*.2)*(.75+.2*s));
          ${rs}
        }
      `}));return d.renderOrder=3,t.add(d),t.userData={lk:s,wu:h,lu:i},t}function Mg(n,t){let e=new nn,{NX:i,NZ:s,S:r,X0:a,Z0:o,HG:l,WG:c,DRY:h}=n,d={...bn,...Cn,uAmb:t},f=new We({uniforms:d,transparent:!0,vertexShader:`
        attribute float aD;
        varying float vD;
        varying vec3 vP;
        void main(){
          vD=aD;
          vec4 w=modelMatrix*vec4(position,1.);
          vP=w.xyz;
          gl_Position=projectionMatrix*viewMatrix*w;
        }
      `,fragmentShader:`
      varying vec3 vP;
      varying float vD;
      uniform vec3 uAmb;
      uniform float uTime;
      ${ra}${eo}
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
        ${rs}
      }
    `}),u=new We({uniforms:d,transparent:!0,side:Fn,depthWrite:!1,vertexShader:`
        attribute float aF;
        varying float vF;
        varying vec2 vU;
        void main(){
          vF=aF;
          vU=uv;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }
      `,fragmentShader:`
      varying vec2 vU;
      varying float vF;
      uniform vec3 uAmb;
      uniform float uTime;
      ${ra}
      void main(){
        float x=vU.x,sp=1.1+vF*2.2;
        float s=vn(vec2(x*5.,vU.y*mix(2.6,1.5,vF)-uTime*sp))*.6+vn(vec2(x*12.,vU.y*mix(5.,2.8,vF)-uTime*sp*1.6))*.4;
        vec3 c=mix(vec3(.14,.55,.84),vec3(.94,.99,1.),smoothstep(mix(.62,.34,vF),mix(.95,.72,vF),s+smoothstep(.72,1.,abs(x))*.16));
        c*=uAmb;
        float a=smoothstep(1.,.8,abs(x)+(s-.5)*.22)*mix(.86,.8+.2*s,vF);
        gl_FragColor=vec4(c,a);
        ${rs}
      }
    `}),g=new we(new ye,f),v=new we(new ye,u);g.renderOrder=2,v.renderOrder=3,g.frustumCulled=v.frustumCulled=!1,e.add(g,v);let m={G:e,foam:[]};return m.refresh=()=>{let p=new Map,x=[],_=[],M=[],S=(I,F)=>{let G=c[F*i+I];if(G>h)return G;for(let H=-1;H<=1;H++)for(let V=-1;V<=1;V++){let Z=I+V,W=F+H;Z>=0&&W>=0&&Z<i&&W<s&&(G=Math.max(G,c[W*i+Z]))}return G},w=(I,F,G)=>{let H=F*i+I;return p.has(H)||(p.set(H,x.length/3),x.push(a+I*r,G,o+F*r),_.push(G-l[H])),p.get(H)};for(let I=0;I<s-1;I++)for(let F=0;F<i-1;F++){let G=I*i+F;if(c[G]===h&&c[G+1]===h&&c[G+i]===h&&c[G+i+1]===h)continue;let H=Math.max(c[G],c[G+1],c[G+i],c[G+i+1]);if([S(F,I),S(F+1,I),S(F,I+1),S(F+1,I+1)].some(nt=>Math.abs(nt-H)>.06))continue;let Z=w(F,I,H),W=w(F+1,I,H),tt=w(F,I+1,H),dt=w(F+1,I+1,H);M.push(Z,tt,W,W,tt,dt)}let y=new ye;y.setAttribute("position",new qt(x,3)),y.setAttribute("aD",new qt(_,1)),y.setIndex(M),g.geometry.dispose(),g.geometry=y,g.visible=M.length>0;let b=[],L=[],C=[],U=[];m.foam=[];for(let I of n.streams){let F=[];for(let nt=0;nt<I.p.length-1;nt++)for(let Ft=0;Ft<1;Ft+=.5)F.push([Zt(I.p[nt][0],I.p[nt+1][0],Ft),Zt(I.p[nt][1],I.p[nt+1][1],Ft)]);F.push(I.p[I.p.length-1]);let G=1e9,H=0,V=F.map(([nt,Ft])=>{let j=n.waterAt(nt,Ft),pt=n.at(nt,Ft);return G=Math.min(G,j!==null?j+.02:pt+.2)}),Z=[0];for(let nt=1;nt<F.length;nt++)Z.push(Z[nt-1]+Math.hypot(F[nt][0]-F[nt-1][0],F[nt][1]-F[nt-1][1]));let W=V.map((nt,Ft)=>{let j=nt;for(let pt=Ft-1;pt>=0&&Z[Ft]-Z[pt]<2.2;pt--)j=Math.max(j,V[pt]-2.1*(Z[Ft]-Z[pt])**2);return j}),tt=b.length/3,dt=0;for(let nt=0;nt<F.length;nt++){let Ft=F[Math.max(0,nt-2)],j=F[Math.min(F.length-1,nt+2)],pt=Math.hypot(j[0]-Ft[0],j[1]-Ft[1])||1,Ot=-(j[1]-Ft[1])/pt,te=(j[0]-Ft[0])/pt;nt&&(H+=Math.hypot(Z[nt]-Z[nt-1],W[nt]-W[nt-1]));let St=nt?Gt((W[nt-1]-W[nt])/(Z[nt]-Z[nt-1]+1e-4)*.8-.12):0;St>.45?dt+=W[nt-1]-W[nt]:(dt>.5&&m.foam.push({x:F[nt][0],y:W[nt],z:F[nt][1],dx:(j[0]-Ft[0])/pt,dz:(j[1]-Ft[1])/pt,w:I.w,h:dt}),dt=0);for(let zt=0;zt<=6;zt++){let ke=zt/6*2-1;if(b.push(F[nt][0]+Ot*ke*I.w,W[nt]+(1-ke*ke)*.05,F[nt][1]+te*ke*I.w),L.push(ke,H),C.push(St),nt&&zt){let $t=tt+(nt-1)*7+zt-1,he=tt+nt*7+zt-1;U.push($t,he,$t+1,$t+1,he,he+1)}}}if(dt>.5){let nt=F[F.length-1];m.foam.push({x:nt[0],y:W[W.length-1],z:nt[1],dx:0,dz:0,w:I.w,h:dt})}for(let nt=0;nt<F.length;nt++)for(let Ft=0;Ft<7;Ft++){let j=tt+nt*7+Ft;C[j]=Math.max(C[j],(C[j-7]??0)*(nt?.72:0))}}let k=new ye;k.setAttribute("position",new qt(b,3)),k.setAttribute("uv",new qt(L,2)),k.setAttribute("aF",new qt(C,1)),k.setIndex(U),v.geometry.dispose(),v.geometry=k,v.visible=U.length>0},m.refresh(),m}function wg(n){let t=new Da,e=new gs(2,2);t.index=e.index,t.setAttribute("position",e.attributes.position);let i=new ms(new Float32Array(n*4),4),s=new ms(new Float32Array(n*4),4);t.setAttribute("aC",i),t.setAttribute("aK",s);let r={uAmb:{value:wi("#fff")}},a=new we(t,new We({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`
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
        `,fragmentShader:`
        varying vec2 vU;
        varying vec4 vK;
        uniform vec3 uAmb;
        void main(){
          float r=length(vU);
          float a=smoothstep(1.,.45,r)*vK.a;
          if(a<.01)discard;
          float l=.72+.28*smoothstep(-.8,.8,vU.y-vU.x*.3);
          gl_FragColor=vec4(vK.rgb*uAmb*l,a);
          ${rs}
        }
      `}));a.frustumCulled=!1,a.renderOrder=5;let o=[];return a.userData={u:r,spawn(l){o.length<n&&o.push({t:0,...l})},step(l){let c=0;for(let h=o.length-1;h>=0;h--){let d=o[h];d.t+=l,d.t>d.life?o.splice(h,1):(d.x+=d.vx*l,d.y+=d.vy*l,d.z+=(d.vz||0)*l,d.g&&(d.vy-=d.g*l))}for(let h of o){let d=h.t/h.life,f=Zt(h.s0,h.s1,d);i.setXYZW(c,h.x,h.y,h.z,f),s.setXYZW(c,h.c[0],h.c[1],h.c[2],h.a*Math.min(1,d*6)*(1-d)),c++}t.instanceCount=c,i.needsUpdate=s.needsUpdate=!0}},a}function Sg(n=3200){let t=Ut(3),e=new Float32Array(n*6),i=new Float32Array(n*2);for(let o=0;o<n;o++){let l=t()*66-33,c=t()*24,h=t()*66-33;e.set([l,c,h,l,c,h],o*6),i[o*2]=0,i[o*2+1]=1}let s=new ye;s.setAttribute("position",new sn(e,3)),s.setAttribute("aE",new sn(i,1));let r={...Cn,uAmt:{value:0},uAmb:{value:wi("#fff")}},a=new Co(s,new We({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`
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
      `,fragmentShader:`
        varying float vA;
        uniform vec3 uAmb;
        void main(){
          if(vA<.01)discard;
          gl_FragColor=vec4(vec3(.78,.88,1.)*(uAmb*.7+.35),vA);
          ${rs}
        }
      `}));return a.frustumCulled=!1,a.renderOrder=8,a.userData.u=r,a}function bg(n=2600){let t=Ut(8),e=new Float32Array(n*3);for(let a=0;a<n;a++)e.set([t()*66-33,t()*22,t()*66-33],a*3);let i=new ye;i.setAttribute("position",new sn(e,3));let s={...Cn,uAmt:{value:0},uPx:{value:1}},r=new Po(i,new We({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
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
      `,fragmentShader:`
        varying float vA;
        void main(){
          float a=smoothstep(.5,.2,length(gl_PointCoord-.5))*vA;
          if(a<.02)discard;
          gl_FragColor=vec4(vec3(.95,.97,1.),a*.9);
          ${rs}
        }
      `}));return r.frustumCulled=!1,r.renderOrder=8,r.userData.u=s,r}var xh=[[-14,"#0b2266","#3565bd","#6d6fc0",.05,"#9db9ff",1.35,"#6f94ea","#3b4270",1.45,"#7f9fe0","#2f4b94","#5c86d8"],[-5,"#1a3a8c","#7c7fc6","#ff9c66",.75,"#ffb08a",1.25,"#8593e6","#54426a",1.25,"#f3b7b4","#5a6cb4","#8f97dc"],[3,"#2f62c0","#f2a98c","#ffbd62",1,"#ffb072",2.5,"#a9b6f2","#7a5a58",1.25,"#ffd7b4","#a486b8","#e2bcb4"],[14,"#3f86dc","#cfe0ee","#ffe0a6",.5,"#ffe2b4",2.9,"#bcd6ff","#8a7a5c",1.25,"#fff4e2","#a9bfe0","#f4eadc"],[40,"#2f7bdc","#bfe3fb","#ffffff",0,"#fff3dc",3,"#c4e0ff","#8c8a64",1.3,"#ffffff","#a8c4e8","#ffffff"]].map(n=>n.map((t,e)=>typeof t=="string"?wi(t):t));function Tg(n){let t=0;for(;t<xh.length-2&&n>xh[t+1][0];)t++;let e=xh[t],i=xh[t+1],s=Gt((n-e[0])/(i[0]-e[0]));return e.map((r,a)=>r.isColor?r.clone().lerp(i[a],s):Zt(r,i[a],s))}var no=36e5,vh=864e5,Sw={rain:[65,95,26],storm:[97,100,40],snow:[75,90,12],fog:[45,70,4],clear:[0,0,8],cloud:[3,95,14]},Ag=new kt,io=(n,t,e=1)=>{let i=n.r*.3+n.g*.55+n.b*.15;return n.lerp(Ag.setRGB(i*.86*e,i*.95*e,i*1.08*e),t)};function Eg(n){let{view:t,world:e,place:i,st:s}=n,{cam:r,ctl:a,bloom:o}=t,{sky:l,clouds:c,sea:h,falls:d,puffs:f,rain:u,snow:g}=e,{key:v,hemi:m,fill:p}=e.lights,x={cloud:.4,rain:0,snow:0,fog:0,wind:.25,night:0,el:30,lit:0,blend:1},_=!0,M=0,S=4;function w(C){let{wx:U}=i,k=U&&U.days.find(G=>C>=G.t&&C<G.t+vh);if(k)return k;let I=U?U.off*1e3:-new Date().getTimezoneOffset()*6e4,F=Math.floor((C+I)/vh)*vh-I;return{t:F,sr:F+6*no,ss:F+18*no}}function y(){let C=Sw[s.set.demoWx];if(C)return ih(...C);let U=i.at();return U?ih(U.code,U.cloud,U.wind):ih(1,25,8)}function b(C){(x.rain>.7&&(i.at()||{}).code>=95||s.set.demoWx==="storm")&&(S-=C,S<0&&(M=1,S=3+Math.random()*7)),M=M>.02?M*Math.exp(-C*7):0}function L(C){let U=i.now(),k=w(U),I=y(),F=_?1:1-Math.exp(-C*1.2);_=!1;for(let he of["cloud","rain","snow","fog","wind"])x[he]=Zt(x[he],I[he],F);let G=(U-k.sr)/(k.ss-k.sr),H,V;if(G>=0&&G<=1)H=Math.sin(G*Math.PI)*58,V=Zt(.44,-.44,G);else{let he=G<0?(k.sr-U)/no:(U-k.ss)/no;H=-Math.min(35,he*13),V=G<0?.44:-.44}x.el=H;let Z=Tg(H),W=x.cloud,tt=se(.55,1,W)*(1-x.snow*.3),dt=1-.38*x.rain-(I.thunder?.16:0),nt=H*Math.PI/180;bn.uSun.value.set(Math.sin(V)*Math.cos(nt),Math.sin(nt),-Math.cos(V)*Math.cos(nt)).normalize();let Ft=Gt((G<0?(U-k.sr)/no+11:(U-k.ss)/no)/12.5);bn.uMoon.value.set(Math.sin(Zt(.2,.35,Ft)),.105+Math.sin(Ft*Math.PI)*.035,-.92).normalize(),x.night=se(5,-4,H);let j=Math.max(x.night,tt*x.rain*.55,x.fog*.3);Cn.uNight.value=j,o.threshold=Zt(1.5,.92,se(0,.5,j)),Cn.uWind.value=.15+x.wind*2.2,Cn.uSnow.value=Zt(Cn.uSnow.value,I.snow?1:0,F*.3+(F===1?.7:0));let pt=io(Z[1].clone(),tt*.82,dt),Ot=io(Z[2].clone(),tt*.74,dt);x.fog>.02&&pt.lerp(Ot,x.fog*.7),bn.uZen.value.copy(pt),bn.uHor.value.copy(Ot),bn.uGlow.value.copy(Z[3]),bn.uGlowK.value=Z[4]*(1-tt*.85)*(1-x.fog*.6),bn.uSunC.value.copy(Z[5]).multiplyScalar((1-tt*.96)*se(-7,-1,H)),bn.uMoonC.value.set("#e6ecff").multiplyScalar((1-tt*.8)*Math.max(.001,se(1,-7,H))),bn.uLit.value.copy(io(Z[10].clone(),tt*.7,dt*Zt(1,.84,tt))),bn.uShade.value.copy(io(Z[11].clone(),tt*.6,dt)),bn.uFog.value=x.fog*.85,bn.uFlash.value=M;let te=H>-4?Zt(-.95,.95,Gt((V+.44)/.88)):.8,St=Zt(.62,1.5,se(0,45,H));bn.uKey.value.set(te,St,.8).normalize(),v.position.copy(v.target.position).addScaledVector(bn.uKey.value,42),v.color.copy(Z[5]),v.intensity=Z[6]*(1-tt*.72)*(1-x.fog*.5)+M*5,m.color.copy(io(Z[7].clone(),tt*.5)),m.groundColor.copy(Z[8]);let zt=r.position,ke=se(.35,-.6,Math.cos(Math.atan2(zt.x-a.target.x,zt.z-a.target.z)));p.position.set(zt.x,26,zt.z),p.color.copy(Z[5]),p.intensity=v.intensity*.5*ke,m.intensity=Z[9]*(1.05+tt*.28)*dt*(n.isle.on?1+.7*x.night:1);let $t=Z[12].clone().multiplyScalar(Zt(1,.8,x.night)*Zt(1,.8,tt)*dt);io($t,tt*.4),$t.addScalar(M*.4),h.userData.u.uAmb.value.copy($t),d.userData.lu.uAmb.value.copy($t).multiplyScalar(1.05),f.userData.u.uAmb.value.copy($t).lerp(Ag.set("#fff"),.25),u.userData.u.uAmb.value.copy($t),l.userData.u.uStar.value=se(-2,-9,H)*(1-se(.35,.9,W))*(1-x.fog),l.userData.u.uPhase.value=(U/vh-10962.76)/29.530588%1,c.userData.u.uCover.value=.06+W*.98,h.userData.u.uWave.value=x.wind,u.userData.u.uAmt.value=x.rain,u.visible=x.rain>.02,g.userData.u.uAmt.value=x.snow,g.visible=x.snow>.02,x.lit=j,x.blend=F}return{env:x,step(C){b(C),L(C),c.userData.u.uDrift.value+=C*(.25+x.wind*2.2)}}}var li=(n=1)=>Math.random()*n,Cg=n=>n[Math.random()*n.length|0],bw=[[2.2,.7,.5],[2,1.6,.5],[.6,1.8,2.2],[2,.8,1.8],[.8,2.1,.9]],Rg=[.95,1,1.05];function Pg(n){let{theme:t,world:e,isle:i}=n,{env:s}=n.daylight,{waters:r,ship:a}=e,{spawn:o,step:l}=e.puffs.userData,c=t==="tet"||t==="newyear",h={lake:0,smoke:0,holiday:2,sparks:1},d=0;function f(x,_,M){let S=bw[Math.random()*5|0];for(let w=0;w<46;w++){let y=w*2.4,b=Math.acos(1-2*(w+.5)/46),L=4+Math.random();o({x,y:_,z:M,vx:Math.sin(b)*Math.cos(y)*L,vy:Math.cos(b)*L,vz:Math.sin(b)*Math.sin(y)*L,g:1.8,life:1.5+li(.5),s0:.16,s1:.05,a:1,c:S})}}function u(x){if(h.lake-=x,h.lake>=0||n.gauges.now.lake<=.04)return;h.lake=.035;let _=(Math.random()-.5)*1.7;o({x:8.6+_,y:.06,z:1.25+li(.4),vx:_*.5,vy:.5+li(.6),vz:.5+li(.5),g:1.1,life:.9+li(.5),s0:.1,s1:.36,a:.5,c:Rg})}function g(x){if(r.foam.length)for(d+=x*Math.min(70,r.foam.length*16);d>1;){d--;let _=Cg(r.foam),M=(Math.random()-.5)*2*_.w,S=Math.min(1.3,.55+_.h*.18);o({x:_.x-_.dz*M,y:_.y+.04,z:_.z+_.dx*M,vx:_.dx*.5-_.dz*M*.4,vy:(.4+li(.6))*S,vz:_.dz*.5+_.dx*M*.4,g:1.1,life:.8+li(.5),s0:.09,s1:.32*S,a:.5,c:Rg})}}function v(x){if(h.smoke-=x,h.smoke>=0)return;h.smoke=.3;let _=-.35-s.wind*2.4;for(let{x:y,y:b,z:L}of i.smokes.slice(0,8))o({x:y,y:b,z:L,vx:_,vy:.75,life:3.4,s0:.13,s1:.62,a:.38,c:[.9,.9,.95]});let{x:M,y:S,z:w}=a.userData.funnel.clone().applyMatrix4(a.matrixWorld);o({x:M,y:S,z:w,vx:_*1.2+.5,vy:.95,life:3.6,s0:.2,s1:.85,a:.6,c:[1,1,1]})}function m(x){for(let{x:_,y:M,z:S}of i.sprays.slice(0,4)){if(Math.random()>=x*26)continue;let w=li(6.28);o({x:_,y:M,z:S,vx:Math.cos(w)*.5,vy:1.1,vz:Math.sin(w)*.5,g:3,life:.75,s0:.05,s1:.1,a:.8,c:[.9,1,1.1]})}}function p(x){if(c&&s.night>.8&&s.rain<.1&&(h.holiday-=x,h.holiday<0&&(h.holiday=1.2+li(3),f(-12+li(28),11+li(6),-14))),i.sparks.length&&s.night>.5&&s.rain<.2&&!i.on&&(h.sparks-=x,h.sparks<0)){h.sparks=2.5+li(4);let _=Cg(i.sparks);f(_.x+li(2)-1,_.y+7+li(2),_.z)}}return{party(){for(let x=0;x<6;x++)setTimeout(()=>f(-6+li(18),12+li(5),-8),x*450)},step(x){u(x),g(x),v(x),m(x),p(x),l(x)}}}function Ig(n){let{st:t,world:e}=n,{falls:i,lake:s,ship:r,sea:a,robot:o,lights:l,lighthouse:c}=e,h={};function d(u,g){let v=t.set.mt||{},m=v[u]?Ja(n.usage,v[u]):null;return m&&m.ok?m:{left:g,lv:""}}let f=(u,g,v)=>h[u]=Zt(h[u]??g,g,v);return{now:h,step({lit:u,blend:g}){let v=Cn.uTime.value,m=d("light",1),p=f("light",m.left,g),x=f("lake",d("lake",1).left,g),_=m.lv==="r"?Math.sin(v*7)>-.2?1:.15:1,M=(.2+.8*p)*_;c.shine(Zt(.9,1+3.2*M,Math.max(u,.12)),M*Zt(.1,.85,u)),l.tower.userData.k=M,l.lamps[0].c.set("#ff9a3c").multiplyScalar(1.5*M),l.glow(u);let S=Zt(.42,1,Math.sqrt(x));s.position.y=qe.y-(1-x)*.5,s.scale.set(qe.rx*.97*S,1,qe.rz*.97*S),i.userData.wu.uFlow.value=x<.04?0:.15+x*.85;let w=Math.pow(f("ship",d("ship",.16).left,g),.9);r.position.set(Zt(16.9,27,w),Math.sin(v*.9)*.06,Zt(4.9,-48,w)),r.rotation.set(Math.sin(v*.8)*.018,Math.PI+Zt(.32,.75,w),Math.sin(v*.63)*.014),a.userData.u.uShip.value.set(r.position.x,r.position.z,r.rotation.y),l.ship.position.set(r.position.x-1,3.2,r.position.z+2.4),l.lamps[4].p.set(r.position.x,2.8,r.position.z+1);let{usage:y}=n,b=y&&y.five;o.userData.set(b&&b.left<=2?"sleep":y&&y.running?"work":"fish")}}}function Lg(n){let{st:t,view:e,world:i,isle:s}=n,{robot:r,ship:a,lake:o,lampAt:l}=i,c=new Bs,h=new R,d={light:l.clone().add(new R(.7,1.7,0)),lake:new R(qe.x,qe.y+1.1,qe.z-1.6),robot:new R(4.25,3.35,9),ship:new R},f=new WeakMap,u=0,g=p=>(f.has(p)||f.set(p,++u),"i"+f.get(p)),v=()=>s.marks().map(({i:p,m:x,p:_})=>({id:g(p),i:p,m:x,p:_}));function m(p){let x=jt[p.i.k].r*(p.i.c||1);for(let _=s.y(p.i)+x*.5;_<p.p.y;_+=x*.7)if(c.ray.distanceSqToPoint(h.set(p.i.x,_,p.i.z))<x*x*.5)return!0;return!1}return{pick(p){c.setFromCamera(e.pointer(p),e.cam);let x=v().find(m);if(x)return x.id;if(c.intersectObject(r,!0).length)return"robot";if(c.intersectObject(a,!0).length)return"ship";let{mesh:_,light:M}=i.landmarks,S=c.intersectObjects([_,o])[0];return S?S.object===o?"lake":Math.hypot(S.point.x-M.x,S.point.z-M.z)<1.3&&S.point.y>M.y?"light":null:null},labels(){d.ship.copy(a.position).y+=5.3;let p=t.set.mt||{},x=[];for(let _ in d){if(!p[_])continue;let[M,S,w]=e.toScreen(d[_]);x.push({id:_,m:p[_],x:M,y:S,ok:w,side:_==="light"})}for(let _ of v()){let[M,S,w]=e.toScreen(_.p);x.push({id:_.id,m:_.m,x:M,y:S,ok:w})}return x},selected:()=>s.sel?e.toScreen(h.set(s.sel.x,s.y(s.sel),s.sel.z)):null}}var Dg={type:"change"},Ld={type:"start"},Ug={type:"end"},yh=new Ds,Ng=new Ai,Tw=Math.cos(70*Uf.DEG2RAD),zn=new R,Si=2*Math.PI,$e={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Id=1e-6,_h=class extends Zo{constructor(t,e=null){super(t,e),this.state=$e.NONE,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Pi.ROTATE,MIDDLE:Pi.DOLLY,RIGHT:Pi.PAN},this.touches={ONE:ar.ROTATE,TWO:ar.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new Nn,this._lastTargetPosition=new R,this._quat=new Nn().setFromUnitVectors(t.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new rr,this._sphericalDelta=new rr,this._scale=1,this._panOffset=new R,this._rotateStart=new it,this._rotateEnd=new it,this._rotateDelta=new it,this._panStart=new it,this._panEnd=new it,this._panDelta=new it,this._dollyStart=new it,this._dollyEnd=new it,this._dollyDelta=new it,this._dollyDirection=new R,this._mouse=new it,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ew.bind(this),this._onPointerDown=Aw.bind(this),this._onPointerUp=Cw.bind(this),this._onContextMenu=Uw.bind(this),this._onMouseWheel=Iw.bind(this),this._onKeyDown=Lw.bind(this),this._onTouchStart=Dw.bind(this),this._onTouchMove=Nw.bind(this),this._onMouseDown=Rw.bind(this),this._onMouseMove=Pw.bind(this),this._interceptControlDown=Fw.bind(this),this._interceptControlUp=Ow.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=$e.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Dg),this.update(),this.state=$e.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;zn.copy(e).sub(this.target),zn.applyQuaternion(this._quat),this._spherical.setFromVector3(zn),this.autoRotate&&this.state===$e.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Si:i>Math.PI&&(i-=Si),s<-Math.PI?s+=Si:s>Math.PI&&(s-=Si),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(zn.setFromSpherical(this._spherical),zn.applyQuaternion(this._quatInverse),e.copy(this.target).add(zn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=zn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new R(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new R(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=zn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(yh.origin.copy(this.object.position),yh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(yh.direction))<Tw?this.object.lookAt(this.target):(Ng.setFromNormalAndCoplanarPoint(this.object.up,this.target),yh.intersectPlane(Ng,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Id||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Id||this._lastTargetPosition.distanceToSquared(this.target)>Id?(this.dispatchEvent(Dg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Si/60*this.autoRotateSpeed*t:Si/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){zn.setFromMatrixColumn(e,0),zn.multiplyScalar(-t),this._panOffset.add(zn)}_panUp(t,e){this.screenSpacePanning===!0?zn.setFromMatrixColumn(e,1):(zn.setFromMatrixColumn(e,0),zn.crossVectors(this.object.up,zn)),zn.multiplyScalar(t),this._panOffset.add(zn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;zn.copy(s).sub(this.target);let r=zn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Si*this._rotateDelta.x/e.clientHeight),this._rotateUp(Si*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Si*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Si*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Si*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Si*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Si*this._rotateDelta.x/e.clientHeight),this._rotateUp(Si*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new it,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Aw(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Ew(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Cw(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ug),this.state=$e.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Rw(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Pi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=$e.DOLLY;break;case Pi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=$e.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=$e.ROTATE}break;case Pi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=$e.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=$e.PAN}break;default:this.state=$e.NONE}this.state!==$e.NONE&&this.dispatchEvent(Ld)}function Pw(n){switch(this.state){case $e.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case $e.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case $e.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Iw(n){this.enabled===!1||this.enableZoom===!1||this.state!==$e.NONE||(n.preventDefault(),this.dispatchEvent(Ld),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Ug))}function Lw(n){this.enabled!==!1&&this._handleKeyDown(n)}function Dw(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ar.ROTATE:if(this.enableRotate===!1){this.state=$e.NONE;break}this._handleTouchStartRotate(n),this.state=$e.TOUCH_ROTATE;break;case ar.PAN:if(this.enablePan===!1){this.state=$e.NONE;break}this._handleTouchStartPan(n),this.state=$e.TOUCH_PAN;break;default:this.state=$e.NONE}break;case 2:switch(this.touches.TWO){case ar.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=$e.TOUCH_DOLLY_PAN;break;case ar.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=$e.TOUCH_DOLLY_ROTATE;break;default:this.state=$e.NONE}break;default:this.state=$e.NONE}this.state!==$e.NONE&&this.dispatchEvent(Ld)}function Nw(n){switch(this._trackPointer(n),this.state){case $e.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case $e.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case $e.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case $e.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=$e.NONE}}function Uw(n){this.enabled!==!1&&n.preventDefault()}function Fw(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ow(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var so={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Di=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},kw=new Dr(-1,1,1,-1,0,1),Dd=class extends ye{constructor(){super(),this.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new qt([0,2,0,0,2,0],2))}},Bw=new Dd,vr=class{constructor(t){this._mesh=new we(Bw,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,kw)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Mh=class extends Di{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof We?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Hs.clone(t.uniforms),this.material=new We({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new vr(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Cl=class extends Di{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},wh=class extends Di{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Sh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new it);this._width=i.width,this._height=i.height,e=new fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Qn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Mh(so),this.copyPass.material.blending=zs,this.timer=new Yo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Cl!==void 0&&(a instanceof Cl?i=!0:a instanceof wh&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new it);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Rl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var bh=class extends Di{constructor(){super(),this.isOutputPass=!0,this.uniforms=Hs.clone(Rl.uniforms),this.material=new Ia({name:Rl.name,uniforms:this.uniforms,vertexShader:Rl.vertexShader,fragmentShader:Rl.fragmentShader}),this._fsQuad=new vr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Le.getTransfer(this._outputColorSpace)===He&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ko?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===jo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Jo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Qo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===el?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Or?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===tl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Th=class extends Di{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new kt}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var Fg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new kt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var ro=class n extends Di{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new it(t.x,t.y):new it(256,256),this.clearColor=new kt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new fn(r,a,{type:Qn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new fn(r,a,{type:Qn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new fn(r,a,{type:Qn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Fg;this.highPassUniforms=Hs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new We({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new it(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Hs.clone(so.uniforms),this.blendMaterial=new We({uniforms:this.copyUniforms,vertexShader:so.vertexShader,fragmentShader:so.fragmentShader,premultipliedAlpha:!0,blending:Ur,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new kt,this._oldClearAlpha=1,this._basic=new Ei,this._fsQuad=new vr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new it(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new We({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new it(.5,.5)},direction:{value:new it(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new We({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};ro.BlurDirectionX=new it(1,0);ro.BlurDirectionY=new it(0,1);var Pl={eye:[5.2,11.4,33],look:[3.4,5.5,0]},Ah=37;function zw(n,t){let e=new _h(n,t);return e.target.set(...Pl.look),e.enableDamping=!0,e.dampingFactor=.06,e.enablePan=!0,e.screenSpacePanning=!1,e.minDistance=5,e.maxDistance=62,e.minPolarAngle=.12,e.maxPolarAngle=1.5,e.rotateSpeed=.6,e.update(),e}function Og(n){let t=document.getElementById("c"),e=new B0({canvas:t,antialias:!1,powerPreference:"high-performance"});e.toneMapping=Or,e.toneMappingExposure=1.02,e.shadowMap.enabled=!0,e.shadowMap.type=Nr,e.shadowMap.autoUpdate=!1;let i=new Cr,s=new Vn(Ah,16/9,.5,900);s.position.set(...Pl.eye);let r=zw(s,t),a=new fn(4,4,{format:rl,type:sl,samples:4,resolveDepthBuffer:!1}),o=new Sh(e,a);o.addPass(new Th(i,s));let l=new ro(new it(4,4),.42,.55,.92);o.addPass(l);let c=new bh;c.needsSwap=!1,o.addPass(c);let h=0,d=0;function f(){s.zoom=h>0?1-h*1.15:1,h?s.setViewOffset(innerWidth,innerHeight,-innerWidth*h,0,innerWidth,innerHeight):s.clearViewOffset(),s.updateProjectionMatrix()}function u(){let S=document.getElementById("dockp"),w=document.getElementById("side"),y=S.hidden?0:S.offsetLeft+S.offsetWidth,b=w.hidden?0:(innerWidth-w.offsetLeft)/innerWidth;document.documentElement.style.setProperty("--dl",y+"px"),y?d=Math.min(.3,y/innerWidth*.5):d=b<.7?-Math.min(.16,b*.5):0}function g(){let S=innerWidth,w=innerHeight,y=n.quality(),b=Math.min(devicePixelRatio||1,y==="cao"?2:y==="vua"?1.5:1);if(!S||!w)return;e.setPixelRatio(b),e.setSize(S,w,!1),o.setPixelRatio(b),o.setSize(S,w),l.enabled=y!=="nhe",n.world.land.grass&&(n.world.land.grass.visible=y!=="nhe"),n.world.snow.userData.u.uPx.value=b*w/720,u(),s.aspect=S/w;let L=2*Math.atan(Math.tan(Ah*Math.PI/360)*1.7/s.aspect)*180/Math.PI;s.fov=s.aspect>=1.7?Ah:Gt(L,Ah,62),f(),e.shadowMap.needsUpdate=!0}function v(S){n.quality()==="nhe"?e.render(i,s):o.render(S)}function m(S=264,w=165,y=.72){let{mark:b,ring:L,ghost:C}=n.isle,U=s.position.clone(),k=r.target.clone(),{aspect:I,fov:F}=s,G=[b.visible,L.visible,C&&C.visible];b.visible=L.visible=!1,C&&(C.visible=!1),s.clearViewOffset(),s.position.set(-1.5,20,32.5),s.lookAt(-3,1,3),s.fov=40,s.zoom=1,s.updateProjectionMatrix(),e.shadowMap.needsUpdate=!0,v(0);let H=document.createElement("canvas");H.width=S,H.height=w;let V=Math.max(S/t.width,w/t.height),Z=t.width*V,W=t.height*V;return H.getContext("2d").drawImage(t,(S-Z)/2,(w-W)/2,Z,W),b.visible=G[0],L.visible=G[1],C&&(C.visible=G[2]),s.fov=F,s.aspect=I,s.position.copy(U),r.target.copy(k),s.lookAt(k),f(),H.toDataURL("image/jpeg",y)}function p(){let S=[o.renderTarget1,o.renderTarget2,l.renderTargetBright,...l.renderTargetsHorizontal,...l.renderTargetsVertical];for(let y of S)y.dispose();let{shadow:w}=n.world.lights.key;w.map&&(w.map.dispose(),w.map=null),e.shadowMap.needsUpdate=!0,e.setRenderTarget(null),e.clear(),e.getContext().finish()}let x=new it,_=new R,M=0;return{canvas:t,R:e,scene:i,cam:s,ctl:r,bloom:l,home:new R(...Pl.look),fit:u,resize:g,render:v,shot:m,slim:p,goHome(){n.zoom.stop(),r.target.set(...Pl.look),s.position.set(...Pl.eye),r.update()},step(S){let w=r.target;w.x=Gt(w.x,-20,22),w.z=Gt(w.z,-17,17),w.y=Gt(w.y,1,9),Math.abs(d-h)>.002&&(h+=(d-h)*Math.min(1,S*6),Math.abs(d-h)<=.002&&(h=d),f()),r.update(),++M%4===1&&(e.shadowMap.needsUpdate=!0)},pointer(S){let w=t.getBoundingClientRect();return x.set((S.clientX-w.left)/w.width*2-1,1-(S.clientY-w.top)/w.height*2)},toScreen(S){return _.copy(S).project(s),[(_.x+1)/2*innerWidth,(1-_.y)/2*innerHeight,_.z<1]}}}function kg(n){let t=new nn,e="#f3f5fb",i="#ffffff",s="#1a2338",r="#59627c",a=new ti(1);a.add(new Ye(.42,24,18),e,{p:[0,.5,0],s:[1,1.12,.9],top:i}),a.add(new jn(.3,.05,8,24),r,{p:[0,.93,0],r:[Math.PI/2,0,0]}),a.add(Jt(.26,.16,.08,.04),"#dfe5f2",{p:[0,.56,.36],r:[-.12,0,0]}),a.ball(.045,"#ff9a4d",{p:[-.05,.57,.405],det:2,glow:3}),a.ball(.03,"#6fe0a0",{p:[.06,.57,.405],det:1,glow:3});for(let I of[-1,1])a.add(new Ki(.13,.34,6,12),e,{p:[I*.24,.17,.34],r:[Math.PI/2-.1,0,I*.12]}),a.add(new Ye(.17,14,10),r,{p:[I*.28,.14,.66],s:[1,.95,1.2]});t.add(a.mesh());let o=new nn,l=new ti(2);l.add(Jt(1.16,.92,.94,.4),e,{p:[0,0,0],top:i}),l.add(Jt(.92,.6,.2,.24),s,{p:[0,-.02,.41],top:"#2a3658"});for(let I of[-1,1])l.add(new Dt(.21,.21,.14,22),"#d5dcec",{p:[I*.6,0,0],r:[0,0,Math.PI/2]}),l.add(new Dt(.13,.13,.19,18),"#8fa0c4",{p:[I*.61,0,0],r:[0,0,Math.PI/2]});n==="noel"?(l.add(new Un(.42,.72,18),"#d8322c",{p:[-.05,.74,-.02],r:[0,0,.28],top:"#f0524a"}),l.add(new jn(.4,.1,10,26),"#ffffff",{p:[.04,.45,0],r:[Math.PI/2,.1,0]}),l.ball(.12,"#ffffff",{p:[-.2,1.08,-.02],det:2})):n==="tet"&&l.add(new Un(.78,.4,26),"#e6c98a",{p:[0,.6,0],top:"#f6e4b4"}),o.add(l.mesh());let c=new Ei({color:new kt("#9ff3ff").multiplyScalar(1.5)}),h=I=>{let F=new nn;for(let G of[-1,1]){let H=new we(I,c);H.position.set(G*.2,0,.522),F.add(H)}return o.add(F),F},d=h(new jn(.085,.026,8,18,Math.PI)),f=h(new Ki(.055,.07,6,12)),u=h(new Ki(.022,.12,4,8));u.children.forEach(I=>{I.rotation.z=Math.PI/2,I.position.y=-.03});let g=new we(new jn(.05,.017,6,14,Math.PI),c);g.rotation.z=Math.PI,g.position.set(0,-.13,.522),o.add(g),o.position.set(0,1.36,.02),t.add(o);let v=I=>{let F=new nn,G=new ti(3);return G.add(new Ki(.1,.26,6,12),e,{p:[0,-.18,0]}),G.add(new Ye(.125,14,10),r,{p:[0,-.4,0]}),F.add(G.mesh()),F.position.set(I*.42,.72,.05),t.add(F),F},m=v(-1),p=v(1),x=new nn,_=new ti(4),M=[[.18,.5,.5],[.75,1.1,.8],[1.4,1.55,1.05],[2.05,1.72,1.25],[2.5,1.66,1.38]];M.forEach((I,F)=>F&&_.bar(M[F-1],I,.036-F*.005,"#8a5a34",{seg:6})),_.add(new Dt(.09,.09,.1,12),"#c9ced9",{p:[.42,.72,.66],r:[Math.PI/2,0,0]}),x.add(_.mesh());let S=new Us(new ye().setAttribute("position",new qt(new Float32Array(6),3)),new Ns({color:"#eef4ff",transparent:!0,opacity:.8}));S.frustumCulled=!1,x.add(S);let w=new ti(5);w.add(new Ye(.15,16,8,0,6.283,0,Math.PI/2),"#e8412f"),w.add(new Ye(.15,16,8,0,6.283,Math.PI/2,Math.PI/2),"#ffffff"),w.cyl(.025,.025,.16,"#e8412f",{p:[0,.2,0]});let y=w.mesh();x.add(y),t.add(x);let b=new nn,L=new ti(6);L.add(Jt(.85,.44,.5,.04),"#b98253",{p:[0,.16,.98]}),L.add(Jt(.72,.04,.46,.015),"#c4cad8",{p:[0,.41,.95]}),L.push([0,.43,1.17],[.28,0,0]),L.add(Jt(.72,.5,.035,.015),"#aeb6c8",{p:[0,.24,0]}),L.box(.12,.12,.045,"#ff9a4d",{p:[0,.25,0],glow:3,r:[0,0,.785]}),L.pop(),b.add(L.mesh());let C=[],U=new Ei({color:new kt("#7fe9ff").multiplyScalar(1.4),transparent:!0,opacity:.9});for(let I=0;I<7;I++){let F=new we(new gn(.16+I%3*.07,.035,.01),U.clone());b.add(F),C.push(F)}t.add(b);let k="";return t.userData={head:o,set(I){I!==k&&(k=I,x.visible=I!=="work",b.visible=I==="work",d.visible=I==="fish",f.visible=I==="work",u.visible=I==="sleep",g.visible=I!=="sleep")},step(I,F){let G=Math.sin(I*1.7);if(t.scale.y=1+G*.008,k==="work")m.rotation.set(-1.15+Math.sin(I*15)*.1,0,.22),p.rotation.set(-1.15+Math.sin(I*15+2)*.1,0,-.22),o.rotation.set(.12+Math.sin(I*2.3)*.03,Math.sin(I*.9)*.1,0),f.scale.y=I%4.1<.12?.15:1,C.forEach((H,V)=>{let Z=(I*.45+V/7)%1;H.position.set(-.3+V*.37%1*.6,.75+Z*1.5,1.2),H.material.opacity=Math.sin(Z*Math.PI)*.9});else{let H=k==="sleep";m.rotation.set(H?-.5:-1,0,.42),p.rotation.set((H?-.5:-1.05)+G*.03,0,-.34),o.rotation.set(H?.22+G*.03:.04+G*.02,H?.1:.22+Math.sin(I*.37)*.22,H?.12:Math.sin(I*.6)*.03);let V=S.geometry.attributes.position,Z=I%13>12.2?-.12:0,W=3.05+F*.1,tt=2.6,dt=-1.02+Math.sin(I*1.5)*.05+Z;V.setXYZ(0,2.5,1.66,1.38),V.setXYZ(1,W,dt+.25,tt),V.needsUpdate=!0,y.position.set(W,dt,tt),y.rotation.z=Math.sin(I*1.3)*.15}}},t.userData.set("fish"),t}function Bg(){let n=new nn,t=new ti(11),e=7.2,i=34,s=10,r=p=>1.08*Math.pow(Math.min(1,p*5+.55),.8)*Math.pow(Math.max(0,1-Math.pow(Math.max(0,(p-.5)/.5),2.3)),.75),a=p=>1.32+Math.pow(Math.max(0,p-.45)/.55,2)*.62+Math.pow(Math.max(0,.22-p)/.22,2)*.2,o=[],l=[],c=[],h=(p,x,_)=>{let M=p/i,S=x/s,w=r(M)*Math.pow(Math.sin(Math.min(1,S*.72+.28)*Math.PI/2),.7)*(.8+.2*S);return[(M-.5)*e+Math.pow(S,1.4)*Math.max(0,M-.7)*1.35,Zt(-.75,a(M),S),_*w]},d=new kt,f=0;for(let p of[1,-1])for(let x=0;x<i;x++)for(let _=0;_<s;_++){let M=[h(x,_,p),h(x+1,_,p),h(x+1,_+1,p),h(x,_+1,p)],S=(M[0][1]+M[2][1])/2,w=(_+.5)/s;d.set(S<.34?"#c23a2b":w>.9?"#f2e8da":"#24304f"),S>.34&&S<.47&&w<.9&&d.set("#f2e8da");for(let y of p>0?M:[M[1],M[0],M[3],M[2]])o.push(...y),c.push(d.r,d.g,d.b);l.push(f,f+1,f+2,f,f+2,f+3),f+=4}for(let p=0;p<s;p++){let x=[h(0,p,-1),h(0,p,1),h(0,p+1,1),h(0,p+1,-1)];d.set((x[0][1]+x[2][1])/2<.34?"#c23a2b":"#24304f");for(let _ of x)o.push(..._),c.push(d.r,d.g,d.b);l.push(f,f+1,f+2,f,f+2,f+3),f+=4}d.set("#b98556");for(let p=0;p<i;p++){let x=h(p,s,1),_=h(p,s,-1),M=h(p+1,s,1),S=h(p+1,s,-1);for(let w of[x,M,S,_])o.push(w[0],w[1]-.2,w[2]*.97),c.push(d.r,d.g,d.b);l.push(f,f+1,f+2,f,f+2,f+3),f+=4}let u=new ye;u.setAttribute("position",new qt(o,3)),u.setAttribute("color",new qt(c,3));let g=new Float32Array(f);u.setAttribute("aGlow",new sn(g,1)),u.setAttribute("aSway",new sn(g,1)),u.setIndex(l),u.computeVertexNormals();let v=new we(u,Fi({side:Fn}));v.castShadow=v.receiveShadow=!0,n.add(v);let m="#fbf4ea";t.add(Jt(3.3,.85,1.5,.08),m,{p:[-.75,1.5,0]}),t.add(Jt(3.55,.08,1.72,.03),"#c98a5a",{p:[-.75,1.95,0]}),t.add(Jt(2.3,.72,1.25,.08),m,{p:[-.45,2.32,0]}),t.add(Jt(2.55,.08,1.5,.03),"#c98a5a",{p:[-.45,2.7,0]}),t.add(Jt(1.1,.58,1.05,.08),m,{p:[.12,3,0]}),t.add(Jt(1.3,.08,1.25,.03),"#a7402f",{p:[.12,3.32,0]});for(let p of[-1,1]){for(let x=0;x<6;x++)t.add(new Dt(.14,.14,.05,14),"#b98a5e",{p:[-2+x*.5,1.55,p*.75],r:[Math.PI/2,0,0]}),t.add(new Dt(.1,.1,.07,14),"#ffc45c",{p:[-2+x*.5,1.55,p*.755],r:[Math.PI/2,0,0],glow:3.2});for(let x=0;x<4;x++)t.box(.32,.3,.05,"#ffc45c",{p:[-1.25+x*.52,2.35,p*.62],glow:3});for(let x=0;x<2;x++)t.box(.36,.24,.05,"#ffd58a",{p:[-.12+x*.46,3.03,p*.52],glow:2.6});for(let x=0;x<9;x++)t.cyl(.018,.018,.3,"#e9dcc8",{p:[-2.45+x*.42,2.14,p*.82],seg:5});t.bar([-2.45,2.28,p*.82],[.95,2.28,p*.82],.02,"#e9dcc8",{seg:5}),t.add(new Ki(.15,.5,4,10),"#ee6a3c",{p:[-1.75,2.42,p*.7],r:[0,0,Math.PI/2],s:[1,1,.9]});for(let x=0;x<6;x++){let _=.72+x*.05,M=h(_*i,s,p);t.cyl(.018,.018,.32,"#e9dcc8",{p:[M[0],M[1]+.1,M[2]*.95],seg:5})}}t.box(.05,.26,.8,"#ffd58a",{p:[.68,3.03,0],glow:3}),t.cyl(.3,.34,1.2,"#d8452f",{p:[-.95,3.28,0],seg:22}),t.cyl(.315,.325,.2,"#fbf4ea",{p:[-.95,3.45,0],seg:22}),t.cyl(.31,.31,.3,"#23293c",{p:[-.95,3.85,0],seg:22}),t.cyl(.335,.335,.06,"#3a4258",{p:[-.95,4,0],seg:22}),t.cyl(.04,.055,2.4,"#8a5a34",{p:[1.75,2.6,0],seg:8}),t.bar([1.75,3.3,-.55],[1.75,3.3,.55],.03,"#8a5a34"),t.bar([1.75,3.7,0],[3.55,2,0],.012,"#5b4636",{seg:4}),t.bar([1.75,3.7,0],[.5,3.35,0],.012,"#5b4636",{seg:4}),t.ball(.13,"#ffd88a",{p:[1.75,3.05,.1],det:2,glow:5}),t.ball(.1,"#ffd88a",{p:[3.35,2.05,0],det:2,glow:5}),t.ball(.1,"#ffd88a",{p:[-3.3,1.75,0],det:2,glow:5});for(let[p,x,_,M]of[[1.5,.4,.5,"#c08c5c"],[2.1,-.3,.46,"#a9744a"],[2.05,.32,.4,"#5a8fb8"]])t.add(Jt(_,_,_,.04),M,{p:[p,1.28+_/2,x]});for(let p of[-1,1]){let x=h(.86*i,s*.62,p);t.add(new jn(.09,.028,6,14),"#c8b48c",{p:[x[0],x[1],x[2]*1.03]})}return n.add(t.mesh()),n.userData.funnel=new R(-.95,4.1,0),n}var Gw=`
varying float vT;
varying vec3 vN, vV;
void main() {
  vT = clamp(abs(position.x) / 19., 0., 1.);
  vec4 v = modelViewMatrix * vec4(position, 1.);
  vN = normalize(normalMatrix * normal);
  vV = normalize(-v.xyz);
  gl_Position = projectionMatrix * v;
}`,Vw=`
varying float vT;
varying vec3 vN, vV;
uniform float uA;
void main() {
  float f = pow(abs(dot(normalize(vN), normalize(vV))), 1.6);
  float a = f * pow(max(1. - vT, 0.), 1.7) * uA;
  gl_FragColor = vec4(vec3(1., .80, .46) * a, 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Hw(n){let t=new nn;for(let e of[1,-1]){let i=new Dt(2.7,.3,19,28,12,!0);i.translate(0,9.5,0),i.rotateZ(-e*Math.PI/2);let s=new We({uniforms:n,transparent:!0,depthWrite:!1,side:Fn,blending:Ur,vertexShader:Gw,fragmentShader:Vw}),r=new we(i,s);r.renderOrder=6,r.frustumCulled=!1,t.add(r)}return t}function Ww(){let n=document.createElement("canvas");n.width=192,n.height=128;let t=n.getContext("2d");t.fillStyle="#fff4e4",t.fillRect(0,0,192,128),t.fillStyle="#f0653f",t.beginPath(),t.arc(96,72,26,Math.PI,0),t.fill(),t.strokeStyle="#f0653f",t.lineWidth=7,t.lineCap="round";for(let i=0;i<5;i++){let s=Math.PI*(1+(i+.5)/5);t.beginPath(),t.moveTo(96+Math.cos(s)*36,72+Math.sin(s)*36),t.lineTo(96+Math.cos(s)*49,72+Math.sin(s)*49),t.stroke()}t.strokeStyle="#3a86c0";for(let i of[86,102]){t.beginPath();for(let s=0;s<=40;s++)t.lineTo(52+s*2.2,i+Math.sin(s*.47)*5);t.stroke()}let e=new Lo(n);return e.colorSpace=hi,e}function zg(n,t,e){let i=new we(new Dt(.46,.46,.8,20),new Ei({color:"#ffd27a"}));i.position.copy(e),n.add(i);let s={uA:{value:0}},r=Hw(s);r.position.copy(e),n.add(r);let a=Ww(),o=new gs(1.25,.82,14,4);o.translate(.625,0,0);let l=new we(o,new Os({map:a,side:Fn,roughness:.9,emissive:"#fff",emissiveMap:a,emissiveIntensity:.35}));return l.position.copy(t).add(new R(.03,7.98,0)),l.castShadow=!0,n.add(l),{shine(c,h){i.material.color.set("#ffc561").multiplyScalar(c),s.uA.value=h},step(c,h,d){r.rotation.y+=c*.42;let f=o.attributes.position;for(let u=0;u<f.count;u++){let g=f.getX(u)/1.25;f.setZ(u,Math.sin(g*5.5-h*(3.5+d*6))*.13*g)}f.needsUpdate=!0,o.computeVertexNormals()}}}var Gg=6;function Vg(n,t){let e=new ks("#fff",3);e.castShadow=!0,e.shadow.mapSize.set(2048,2048),Object.assign(e.shadow.camera,{left:-22,right:22,top:17,bottom:-14,near:1,far:90}),e.shadow.bias=-6e-4,e.shadow.normalBias=.05,e.shadow.radius=3,e.target.position.set(1,1,0);let i=new Lr("#fff","#888",1.2),s=new ks("#dfe8ff",0);n.add(e,e.target,i,s);let r=[],a=(f,u,g,v)=>{let m=new $o(u,0,v,1.7);return m.position.copy(f),m.userData.i=g,n.add(m),r.push(m),m},o=a(t.clone().add(new R(0,.1,0)),"#ffc873",38,20),l=Array.from({length:Gg},()=>a(new R(0,-9,0),"#ffb95e",0,8));a(new R(6.7,2.6,7.4),"#ffb95e",9,9);let c=a(new R,"#ffc06a",9,9),h=f=>new kt("#ff9a3c").multiplyScalar(f),d=[{p:t,c:h(1.5)},{p:new R(-5.6,2.6,1.4),c:h(.8)},{p:new R(6.75,2.2,7.45),c:h(.9)},{p:new R(13.7,2.1,7.2),c:h(.8)},{p:new R,c:h(1.1)}];return{key:e,hemi:i,fill:s,tower:o,ship:c,lamps:d,glow(f){for(let u of r)u.intensity=u.userData.i*f*(u.userData.k??1)},spread(f){let u=[];if(f.length)for(u.push(f.reduce((g,v)=>v.k>g.k?v:g));u.length<Math.min(Gg,f.length);){let g=null,v=-1;for(let m of f){let p=Math.min(...u.map(x=>x.p.distanceToSquared(m.p)))*m.k;p>v&&(v=p,g=m)}u.push(g)}l.forEach((g,v)=>{let m=u[v];g.userData.i=m?6*m.k:0,m&&g.position.copy(m.p)}),u[0]&&d[1].p.copy(u[0].p)}}}function Hg(n,t,e){let i=gg(),s=vg();n.add(i,xg(),s);let r=new q0(e);n.add(r.group);let a=cd(t);n.add(a.mesh);let o=_g(qe),l=Mg(r,o.userData.lu.uAmb);n.add(o,l.G);let c=kg(t);c.position.set(4.25,.86,9),c.rotation.y=.12,c.scale.setScalar(1.12),n.add(c);let h=Bg();n.add(h);let d=a.light.clone().add(new R(0,5.72,0)),f=Vg(n,d),u=yg(f.lamps,r);n.add(u);let g=zg(n,a.light,d),v=wg(420),m=Sg(),p=bg();return n.add(v,m,p),{sky:i,clouds:s,land:r,falls:o,lake:o.userData.lk,waters:l,robot:c,ship:h,lampAt:d,lights:f,sea:u,lighthouse:g,puffs:v,rain:m,snow:p,get landmarks(){return a},refreshWater(){(r.watery||l.G.children.some(x=>x.visible))&&l.refresh()},refreshGround(){this.refreshWater(),n.remove(a.mesh),a.mesh.geometry.dispose(),a=cd(t),n.add(a.mesh)}}}var Il=6e4;function Xw(n){let t=n.getMonth()+1,e=n.getDate();return t===12&&e>=20&&e<=26?"noel":t===12&&e===31||t===1&&e<=2?"newyear":""}function qw(n){return window.__manual==="plain"||n==="none"?"":n||Xw(new Date)}function $w(){let n=Date.now();return{five:{left:62,resetAt:n+157*Il},week:{left:68,resetAt:n+3060*Il},running:!1,okAt:n,source:"S\u1ED1 li\u1EC7u m\u1EABu",sample:!0}}function Yw(n,t){let{land:e,lights:i}=n.world,s=()=>n.hud&&n.hud.dock;return new ah(n.view.scene,e,km(t),{save:n.keep,level:r=>Ja(n.usage,r),say:r=>n.hud&&n.hud.toast(r),tool:()=>s()&&s().toolbar.showTool(),selected:r=>s()&&s().toolbar.showSelected(r),hist:()=>s()&&s().updateHistory(),lights:()=>n.isle&&i.spread(n.isle.lights),water:()=>n.world.refreshWater(),ground:()=>n.world.refreshGround()})}function Zw(n){let{api:t,hud:e,view:i,place:s,st:r}=n;ss("usage",a=>{let o=n.usage;n.usage=a,o&&o.five&&a.five&&a.five.left>o.five.left+15&&n.effects.party(),e.update()}),ss("history",a=>{t.hist=a.rows||[],e.settings.historyChanged()}),ss("host",a=>{let o=n.low();t.host=a,n.low()!==o&&i.resize(),t.topmost=!!a.topmost,t.autostart=!!a.autostart,e.settings.hostChanged()}),ss("visible",a=>{if(n.visible=a.value,n.visible){Date.now()-s.locatedAt>10*Il&&s.locate();return}r.set.demoWx&&(r.set.demoWx="",n.keep(),e.update(),e.settings.hostChanged()),n.flush(),i.slim()}),ss("focus",a=>{n.focus=a.value}),ss("full",a=>{n.full=!!a.value,e.fullState(n.full)}),ss("import",a=>n.saves.importIsle(a.data)),ss("toast",a=>e.toast(a.text)),ss("open",a=>{a.what==="set"&&e.settings.open()}),document.addEventListener("fullscreenchange",()=>e.fullState(!!document.fullscreenElement))}function Kw(n){let{view:t,world:e,isle:i,daylight:s,gauges:r}=n,{env:a}=s,{cam:o,ctl:l}=t;function c(h,d){if(n.idle<=6||i.on)return;let f=Math.min(1,Math.max(0,(o.position.distanceTo(l.target)-10)/18)),u=Math.sin(h*.11)*.0147*d*f;o.position.sub(l.target).applyAxisAngle(o.up,u).add(l.target)}return h=>{let d=Cn.uTime.value+=h;n.idle+=h,s.step(h),r.step(a),e.lighthouse.step(h,d,a.wind),e.robot.userData.step(d,Cn.uWind.value),i.step(h,a.wind),n.effects.step(h),c(d,h),n.zoom.step(h),t.step(h),t.render(h),n.hud.place(n.spots.labels(),n.spots.selected(),n.idle,innerWidth,innerHeight)}}var Wg=(n,t)=>t?{cao:62,vua:42}[n]||25:12;function jw(n,t){let e=r=>r>3?setTimeout(()=>requestAnimationFrame(s),r):requestAnimationFrame(s),i=performance.now();function s(r){let a=(r-i)/1e3,o=n.focus||n.idle<4,l=1/Wg(n.quality(),o);if(!n.visible||document.hidden){i=r,e(250);return}if(a<l*.92){e((l*.92-a)*1e3-5);return}i=r,t(Math.min(a,.1)),e(l*920-5-(performance.now()-r))}requestAnimationFrame(s)}async function Jw(){let n=await Mm(),t=n.state||{},e={theme:qw(n.theme),usage:Xs?null:$w(),visible:!0,focus:!0,full:!1,idle:0,low:()=>!!(e.api.host&&e.api.host.battery&&e.st.set.saver),quality:()=>e.low()?"nhe":e.st.set.quality};Object.assign(e,Km(e,t)),e.view=Og(e),e.world=Hg(e.view.scene,e.theme,t.land),e.isle=Yw(e,t),e.st.items=e.isle.items,e.world.lights.spread(e.isle.lights),e.isle.dress(),e.place=Im(e),e.saves=Xm(e),e.daylight=Eg(e),e.gauges=Ig(e),e.effects=Pg(e),e.spots=Lg(e),e.api=jm(e,n),e.hud=new gh(e.api),e.pointer=Ym(e),e.zoom=Zm(e),$m(e),Zw(e);let{api:i,hud:s,place:r,st:a,view:o}=e,{set:l}=a;l.city&&r.loadWeather(),l.auto?r.locate():l.city||s.settings.openCity(!0),l.mt||s.settings.openData(),setInterval(()=>e.visible&&r.loadWeather(),15*Il),setInterval(()=>e.visible&&r.locate(),30*Il),setInterval(()=>s.update(),1e3),addEventListener("resize",o.resize),o.resize();let c=Kw(e);if(s.update(),document.body.classList.add("ready"),!window.__manual){jw(e,c);return}window.__isle={api:i,hud:s,st:a,frame:c,fps:Wg,ITEMS:jt,TEMPLATES:Jr,isle:e.isle,land:e.world.land,cam:o.cam,ctl:o.ctl,R:o.R,Q:e.quality,setWx(h){r.wx=h,s.update()}}}Jw().catch(n=>{console.error(n);let t=document.getElementById("err");t.hidden=!1,t.textContent=`Kh\xF4ng d\u1EF1ng \u0111\u01B0\u1EE3c \u0111\u1EA3o: ${n.message||n}. H\xE3y c\u1EADp nh\u1EADt driver \u0111\u1ED3 h\u1ECDa ho\u1EB7c b\u1EADt t\u0103ng t\u1ED1c ph\u1EA7n c\u1EE9ng.`});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
