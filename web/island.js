(()=>{var Di={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},xr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Op=0,Tf=1,Bp=2;var Wr=1,kp=2,qa=3,vr=0,si=1,On=2,$s=0,$a=1,Xr=2,Af=3,Ef=4,zp=5;var qr=100,Gp=101,Vp=102,Hp=103,Wp=104,Xp=200,qp=201,$p=202,Yp=203,Cf=204,Rf=205,Zp=206,Kp=207,jp=208,Jp=209,Qp=210,t0=211,e0=212,n0=213,i0=214,Rc=0,Pc=1,Ic=2,Ia=3,Lc=4,Dc=5,Nc=6,Uc=7,Pf=0,s0=1,r0=2,bs=0,cl=1,hl=2,dl=3,fl=4,ul=5,pl=6,$r=7;var If=300,Ys=301,yr=302,ml=303,gl=304,Fc=1e3,gs=1001,Oc=1002,mn=1003,dh=1004;var Lf=1005;var ei=1006,a0=1007;var Yr=1008;var vi=1009,Df=1010,Nf=1011,Ya=1012,fh=1013,is=1014,mi=1015,ri=1016,uh=1017,ph=1018,Zr=1020,Uf=35902,xl=35899,Ff=1021,vl=1022,ss=1023,vs=1026,Ts=1027,Za=1028,mh=1029,_r=1030,gh=1031;var xh=1033,yl=33776,_l=33777,Ml=33778,wl=33779,vh=35840,yh=35841,_h=35842,Mh=35843,wh=36196,Sh=37492,bh=37496,Th=37488,Ah=37489,Sl=37490,Eh=37491,Ch=37808,Rh=37809,Ph=37810,Ih=37811,Lh=37812,Dh=37813,Nh=37814,Uh=37815,Fh=37816,Oh=37817,Bh=37818,kh=37819,zh=37820,Gh=37821,Vh=36492,Hh=36494,Wh=36495,Xh=36283,qh=36284,bl=36285,$h=36286;var Do=2300,Bc=2301,Ec=2302,df=2303,ff=2400,uf=2401,pf=2402;var o0=3200;var Yh=0,l0=1,Zs="",fi="srgb",No="srgb-linear",Uo="linear",Ye="srgb";var Cc=7680;var c0=519,h0=512,d0=513,f0=514,Of=515,u0=516,p0=517,Bf=518,kf=519,m0=35044;var zf="300 es",Vi=2e3,La=2001;function _g(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Mg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Mg.Float16Array=Float16Array);function wg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Fo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function g0(){let n=Fo("canvas");return n.style.display="block",n}var Yu={},Da=null;function Gf(...n){let t="THREE."+n.shift();Da?Da("log",t,...n):console.log(t,...n)}function x0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function me(...n){n=x0(n);let t="THREE."+n.shift();if(Da)Da("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ve(...n){n=x0(n);let t="THREE."+n.shift();if(Da)Da("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function xs(...n){let t=n.join(" ");t in Yu||(Yu[t]=!0,me(...n))}function v0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var y0={[Rc]:Rc,[Ic]:Nc,[Lc]:Lc,[Ia]:Dc,[Pc]:Pc,[Nc]:Ic,[Uc]:Uc,[Dc]:Ia},es=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},li=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zu=1234567,Ro=Math.PI/180,Na=180/Math.PI;function Kr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(li[n&255]+li[n>>8&255]+li[n>>16&255]+li[n>>24&255]+"-"+li[t&255]+li[t>>8&255]+"-"+li[t>>16&15|64]+li[t>>24&255]+"-"+li[e&63|128]+li[e>>8&255]+"-"+li[e>>16&255]+li[e>>24&255]+li[i&255]+li[i>>8&255]+li[i>>16&255]+li[i>>24&255]).toLowerCase()}function Ne(n,t,e){return Math.max(t,Math.min(e,n))}function Vf(n,t){return(n%t+t)%t}function Sg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function bg(n,t,e){return n!==t?(e-n)/(t-n):0}function Po(n,t,e){return(1-e)*n+e*t}function Tg(n,t,e,i){return Po(n,t,1-Math.exp(-e*i))}function Ag(n,t=1){return t-Math.abs(Vf(n,t*2)-t)}function Eg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Cg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Rg(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Pg(n,t){return n+Math.random()*(t-n)}function Ig(n){return n*(.5-Math.random())}function Lg(n){n!==void 0&&(Zu=n);let t=Zu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Dg(n){return n*Ro}function Ng(n){return n*Na}function Ug(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Fg(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Tl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Og(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),f=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*h,o*c);break;default:me("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Hf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function M0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Hf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Wf={DEG2RAD:Ro,RAD2DEG:Na,generateUUID:Kr,clamp:Ne,euclideanModulo:Vf,mapLinear:Sg,inverseLerp:bg,lerp:Po,damp:Tg,pingpong:Ag,smoothstep:Eg,smootherstep:Cg,randInt:Rg,randFloat:Pg,randFloatSpread:Ig,seededRandom:Lg,degToRad:Dg,radToDeg:Ng,isPowerOfTwo:Ug,ceilPowerOfTwo:Fg,floorPowerOfTwo:Tl,setQuaternionFromProperEuler:Og,normalize:M0,denormalize:_0},lt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==f||h!==g){let m=l*u+c*f+h*g+d*y;m<0&&(u=-u,f=-f,g=-g,y=-y,m=-m);let p=1-o;if(m<.9995){let x=Math.acos(m),_=Math.sin(x);p=Math.sin(p*x)/_,o=Math.sin(o*x)/_,l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+y*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+y*o;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-o*f,t[e+2]=c*g+h*f+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:me("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ku.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ku.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Bd.copy(this).projectOnVector(t),this.sub(Bd)}reflect(t){return this.sub(Bd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bd=new I,Ku=new Fn,_e=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],y=s[0],m=s[3],p=s[6],x=s[1],_=s[4],M=s[7],T=s[2],w=s[5],v=s[8];return r[0]=a*y+o*x+l*T,r[3]=a*m+o*_+l*w,r[6]=a*p+o*M+l*v,r[1]=c*y+h*x+d*T,r[4]=c*m+h*_+d*w,r[7]=c*p+h*M+d*v,r[2]=u*y+f*x+g*T,r[5]=u*m+f*_+g*w,r[8]=u*p+f*M+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=e*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=d*y,t[1]=(s*c-h*i)*y,t[2]=(o*i-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return xs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kd.makeScale(t,e)),this}rotate(t){return xs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kd.makeRotation(-t)),this}translate(t,e){return xs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},kd=new _e,ju=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ju=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bg(){let n={enabled:!0,workingColorSpace:No,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ye&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ye&&(s.r=Pa(s.r),s.g=Pa(s.g),s.b=Pa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zs?Uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[No]:{primaries:t,whitePoint:i,transfer:Uo,toXYZ:ju,fromXYZ:Ju,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fi},outputColorSpaceConfig:{drawingBufferColorSpace:fi}},[fi]:{primaries:t,whitePoint:i,transfer:Ye,toXYZ:ju,fromXYZ:Ju,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fi}}}),n}var ze=Bg();function ks(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Pa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ga,kc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ga===void 0&&(ga=Fo("canvas")),ga.width=t.width,ga.height=t.height;let s=ga.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ga}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ks(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ks(e[i]/255)*255):e[i]=ks(e[i]);return{data:e,width:t.width,height:t.height}}else return me("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kg=0,Ua=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Kr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(zd(s[a].image)):r.push(zd(s[a]))}else r=zd(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function zd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?kc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(me("Texture: Unable to serialize Texture."),{})}var zg=0,Gd=new I,ui=class n extends es{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=gs,s=gs,r=ei,a=Yr,o=ss,l=vi,c=n.DEFAULT_ANISOTROPY,h=Zs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Kr(),this.name="",this.source=new Ua(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gd).x}get height(){return this.source.getSize(Gd).y}get depth(){return this.source.getSize(Gd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){me(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){me(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==If)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fc:t.x=t.x-Math.floor(t.x);break;case gs:t.x=t.x<0?0:1;break;case Oc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fc:t.y=t.y-Math.floor(t.y);break;case gs:t.y=t.y<0?0:1;break;case Oc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ui.DEFAULT_IMAGE=null;ui.DEFAULT_MAPPING=If;ui.DEFAULT_ANISOTROPY=1;var ln=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ne(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,M=(f+1)/2,T=(p+1)/2,w=(h+u)/4,v=(d+y)/4,S=(g+m)/4;return _>M&&_>T?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=w/i,r=v/i):M>T?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=S/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=v/r,s=S/r),this.set(i,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-y)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this.w=Ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this.w=Ne(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zc=class extends es{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ln(0,0,t,e),this.scissorTest=!1,this.viewport=new ln(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ui({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ua(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends zc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Oo=class extends ui{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gc=class extends ui{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Be=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,d,u,f,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,f,g,y,m)}set(t,e,i,s,r,a,o,l,c,h,d,u,f,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/xa.setFromMatrixColumn(t,0).length(),r=1/xa.setFromMatrixColumn(t,1).length(),a=1/xa.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,g=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,y=c*d;e[0]=u+y*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,y=c*d;e[0]=u-y*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,g=o*h,y=o*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=y-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-y*d}else if(t.order==="XZY"){let u=a*l,f=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gg,t,Vg)}lookAt(t,e,i){let s=this.elements;return Ei.subVectors(t,e),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),ar.crossVectors(i,Ei),ar.lengthSq()===0&&(Math.abs(i.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),ar.crossVectors(i,Ei)),ar.normalize(),Zl.crossVectors(Ei,ar),s[0]=ar.x,s[4]=Zl.x,s[8]=Ei.x,s[1]=ar.y,s[5]=Zl.y,s[9]=Ei.y,s[2]=ar.z,s[6]=Zl.z,s[10]=Ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],y=i[6],m=i[10],p=i[14],x=i[3],_=i[7],M=i[11],T=i[15],w=s[0],v=s[4],S=s[8],L=s[12],C=s[1],B=s[5],G=s[9],P=s[13],O=s[2],V=s[6],Y=s[10],W=s[14],et=s[3],Z=s[7],nt=s[11],yt=s[15];return r[0]=a*w+o*C+l*O+c*et,r[4]=a*v+o*B+l*V+c*Z,r[8]=a*S+o*G+l*Y+c*nt,r[12]=a*L+o*P+l*W+c*yt,r[1]=h*w+d*C+u*O+f*et,r[5]=h*v+d*B+u*V+f*Z,r[9]=h*S+d*G+u*Y+f*nt,r[13]=h*L+d*P+u*W+f*yt,r[2]=g*w+y*C+m*O+p*et,r[6]=g*v+y*B+m*V+p*Z,r[10]=g*S+y*G+m*Y+p*nt,r[14]=g*L+y*P+m*W+p*yt,r[3]=x*w+_*C+M*O+T*et,r[7]=x*v+_*B+M*V+T*Z,r[11]=x*S+_*G+M*Y+T*nt,r[15]=x*L+_*P+M*W+T*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],y=t[7],m=t[11],p=t[15],x=l*f-c*u,_=o*f-c*d,M=o*u-l*d,T=a*f-c*h,w=a*u-l*h,v=a*d-o*h;return e*(y*x-m*_+p*M)-i*(g*x-m*T+p*w)+s*(g*_-y*T+p*v)-r*(g*M-y*w+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],y=t[13],m=t[14],p=t[15],x=e*o-i*a,_=e*l-s*a,M=e*c-r*a,T=i*l-s*o,w=i*c-r*o,v=s*c-r*l,S=h*y-d*g,L=h*m-u*g,C=h*p-f*g,B=d*m-u*y,G=d*p-f*y,P=u*p-f*m,O=x*P-_*G+M*B+T*C-w*L+v*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/O;return t[0]=(o*P-l*G+c*B)*V,t[1]=(s*G-i*P-r*B)*V,t[2]=(y*v-m*w+p*T)*V,t[3]=(u*w-d*v-f*T)*V,t[4]=(l*C-a*P-c*L)*V,t[5]=(e*P-s*C+r*L)*V,t[6]=(m*M-g*v-p*_)*V,t[7]=(h*v-u*M+f*_)*V,t[8]=(a*G-o*C+c*S)*V,t[9]=(i*C-e*G-r*S)*V,t[10]=(g*w-y*M+p*x)*V,t[11]=(d*M-h*w-f*x)*V,t[12]=(o*L-a*B-l*S)*V,t[13]=(e*B-i*L+s*S)*V,t[14]=(y*_-g*T-m*x)*V,t[15]=(h*T-d*_+u*x)*V,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,y=a*h,m=a*d,p=o*d,x=l*c,_=l*h,M=l*d,T=i.x,w=i.y,v=i.z;return s[0]=(1-(y+p))*T,s[1]=(f+M)*T,s[2]=(g-_)*T,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(u+p))*w,s[6]=(m+x)*w,s[7]=0,s[8]=(g+_)*v,s[9]=(m-x)*v,s[10]=(1-(u+y))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=xa.set(s[0],s[1],s[2]).length(),o=xa.set(s[4],s[5],s[6]).length(),l=xa.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ji.copy(this);let c=1/a,h=1/o,d=1/l;return ji.elements[0]*=c,ji.elements[1]*=c,ji.elements[2]*=c,ji.elements[4]*=h,ji.elements[5]*=h,ji.elements[6]*=h,ji.elements[8]*=d,ji.elements[9]*=d,ji.elements[10]*=d,e.setFromRotationMatrix(ji),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Vi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===Vi)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===La)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Vi,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===Vi)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===La)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},xa=new I,ji=new Be,Gg=new I(0,0,0),Vg=new I(1,1,1),ar=new I,Zl=new I,Ei=new I,Qu=new Be,tp=new Fn,pi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:me("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Qu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tp.setFromEuler(this),this.setFromQuaternion(tp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pi.DEFAULT_ORDER="XYZ";var Fa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hg=0,ep=new I,va=new Fn,Ns=new Be,Kl=new I,Mo=new I,Wg=new I,Xg=new Fn,np=new I(1,0,0),ip=new I(0,1,0),sp=new I(0,0,1),rp={type:"added"},qg={type:"removed"},ya={type:"childadded",child:null},Vd={type:"childremoved",child:null},Hd=!0,Wd=!0,qn=class n extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=Kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new I,e=new pi,i=new Fn,s=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new _e}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=Hd,this.matrixWorldAutoUpdate=Wd,this.matrixWorldNeedsUpdate=!1,this.layers=new Fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return va.setFromAxisAngle(t,e),this.quaternion.multiply(va),this}rotateOnWorldAxis(t,e){return va.setFromAxisAngle(t,e),this.quaternion.premultiply(va),this}rotateX(t){return this.rotateOnAxis(np,t)}rotateY(t){return this.rotateOnAxis(ip,t)}rotateZ(t){return this.rotateOnAxis(sp,t)}translateOnAxis(t,e){return ep.copy(t).applyQuaternion(this.quaternion),this.position.add(ep.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(np,t)}translateY(t){return this.translateOnAxis(ip,t)}translateZ(t){return this.translateOnAxis(sp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ns.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Kl.copy(t):Kl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ns.lookAt(Mo,Kl,this.up):Ns.lookAt(Kl,Mo,this.up),this.quaternion.setFromRotationMatrix(Ns),s&&(Ns.extractRotation(s.matrixWorld),va.setFromRotationMatrix(Ns),this.quaternion.premultiply(va.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rp),ya.child=t,this.dispatchEvent(ya),ya.child=null):ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qg),Vd.child=t,this.dispatchEvent(Vd),Vd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ns),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rp),ya.child=t,this.dispatchEvent(ya),ya.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,t,Wg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,Xg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){xs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){xs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wd=t}};qn.DEFAULT_UP=new I(0,1,0);var an=class extends qn{constructor(){super(),this.isGroup=!0,this.type="Group"}},$g={type:"move"},Oa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($g)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new an;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},w0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},Lr={h:0,s:0,l:0};function Xd(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var jt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ze.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ze.workingColorSpace){return this.r=t,this.g=e,this.b=i,ze.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ze.workingColorSpace){if(t=Vf(t,1),e=Ne(e,0,1),i=Ne(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Xd(a,r,t+1/3),this.g=Xd(a,r,t),this.b=Xd(a,r,t-1/3)}return ze.colorSpaceToWorking(this,s),this}setStyle(t,e=fi){function i(r){r!==void 0&&parseFloat(r)<1&&me("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:me("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);me("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fi){let i=w0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):me("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}copyLinearToSRGB(t){return this.r=Pa(t.r),this.g=Pa(t.g),this.b=Pa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fi){return ze.workingToColorSpace(ci.copy(this),t),Math.round(Ne(ci.r*255,0,255))*65536+Math.round(Ne(ci.g*255,0,255))*256+Math.round(Ne(ci.b*255,0,255))}getHexString(t=fi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ze.workingColorSpace){ze.workingToColorSpace(ci.copy(this),e);let i=ci.r,s=ci.g,r=ci.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ze.workingColorSpace){return ze.workingToColorSpace(ci.copy(this),e),t.r=ci.r,t.g=ci.g,t.b=ci.b,t}getStyle(t=fi){ze.workingToColorSpace(ci.copy(this),t);let e=ci.r,i=ci.g,s=ci.b;return t!==fi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ji),this.setHSL(Ji.h+t,Ji.s+e,Ji.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ji),t.getHSL(Lr),Ji.s===0&&(Ji.h=Lr.h),Lr.s===0&&(Lr.h=Ji.h);let i=Po(Ji.h,Lr.h,e),s=Po(Ji.s,Lr.s,e),r=Po(Ji.l,Lr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ci=new jt;jt.NAMES=w0;var Br=class extends qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qi=new I,Us=new I,qd=new I,Fs=new I,_a=new I,Ma=new I,ap=new I,$d=new I,Yd=new I,Zd=new I,Kd=new ln,jd=new ln,Jd=new ln,Bo=class n{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Qi.subVectors(t,e),s.cross(Qi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Qi.subVectors(s,e),Us.subVectors(i,e),qd.subVectors(t,e);let a=Qi.dot(Qi),o=Qi.dot(Us),l=Qi.dot(qd),c=Us.dot(Us),h=Us.dot(qd),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Fs)===null?!1:Fs.x>=0&&Fs.y>=0&&Fs.x+Fs.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fs.x),l.addScaledVector(a,Fs.y),l.addScaledVector(o,Fs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Kd.setScalar(0),jd.setScalar(0),Jd.setScalar(0),Kd.fromBufferAttribute(t,e),jd.fromBufferAttribute(t,i),Jd.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Kd,r.x),a.addScaledVector(jd,r.y),a.addScaledVector(Jd,r.z),a}static isFrontFacing(t,e,i,s){return Qi.subVectors(i,e),Us.subVectors(t,e),Qi.cross(Us).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qi.subVectors(this.c,this.b),Us.subVectors(this.a,this.b),Qi.cross(Us).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;_a.subVectors(s,i),Ma.subVectors(r,i),$d.subVectors(t,i);let l=_a.dot($d),c=Ma.dot($d);if(l<=0&&c<=0)return e.copy(i);Yd.subVectors(t,s);let h=_a.dot(Yd),d=Ma.dot(Yd);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(_a,a);Zd.subVectors(t,r);let f=_a.dot(Zd),g=Ma.dot(Zd);if(g>=0&&f<=g)return e.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Ma,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return ap.subVectors(r,s),o=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(ap,o);let p=1/(m+y+u);return a=y*p,o=u*p,e.copy(i).addScaledVector(_a,a).addScaledVector(Ma,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ys=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ts.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ts.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ts.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ts):ts.fromBufferAttribute(r,a),ts.applyMatrix4(t.matrixWorld),this.expandByPoint(ts);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jl.copy(i.boundingBox)),jl.applyMatrix4(t.matrixWorld),this.union(jl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ts),ts.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(wo),Jl.subVectors(this.max,wo),wa.subVectors(t.a,wo),Sa.subVectors(t.b,wo),ba.subVectors(t.c,wo),!Qd(Yg,wa,Sa,ba,Jl)))return!1;or.subVectors(Sa,wa),lr.subVectors(ba,Sa),Dr.subVectors(wa,ba);let e=[0,-or.z,or.y,0,-lr.z,lr.y,0,-Dr.z,Dr.y,or.z,0,-or.x,lr.z,0,-lr.x,Dr.z,0,-Dr.x,-or.y,or.x,0,-lr.y,lr.x,0,-Dr.y,Dr.x,0];return Qd(e,wa,Sa,ba,Jl)?(Ql.crossVectors(or,lr),e=[Ql.x,Ql.y,Ql.z],Qd(e,wa,Sa,ba,Jl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ts).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ts).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Os),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Os=[new I,new I,new I,new I,new I,new I,new I,new I],ts=new I,jl=new ys,wa=new I,Sa=new I,ba=new I,or=new I,lr=new I,Dr=new I,wo=new I,Jl=new I,Ql=new I,Nr=new I,Yg=[1,0,0,0,1,0,0,0,1];function Qd(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Nr.fromArray(n,r);let o=s.x*Math.abs(Nr.x)+s.y*Math.abs(Nr.y)+s.z*Math.abs(Nr.z),l=t.dot(Nr),c=e.dot(Nr),h=i.dot(Nr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Rn=new I,tc=new lt,Zg=0,on=class extends es{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=m0,this.updateRanges=[],this.gpuType=mi,this.version=0,this._normalizationScale=t!==void 0?Hf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)tc.fromBufferAttribute(this,e),tc.applyMatrix3(t),this.setXY(e,tc.x,tc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix3(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):M0(t,this.array)}};var ko=class extends on{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var zo=class extends on{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var te=class extends on{constructor(t,e,i){super(new Float32Array(t),e,i)}},Kg=new ys,So=new I,tf=new I,_s=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Kg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;So.subVectors(t,this.center);let e=So.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(So,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(So.copy(t.center).add(tf)),this.expandByPoint(So.copy(t.center).sub(tf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},jg=0,Gi=new Be,ef=new qn,Ta=new I,Ci=new ys,bo=new ys,ps=new I,ec=new I,nc=new I,Ce=class n extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=Kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_g(t)?zo:ko)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new _e().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gi.makeRotationFromQuaternion(t),this.applyMatrix4(Gi),this}rotateX(t){return Gi.makeRotationX(t),this.applyMatrix4(Gi),this}rotateY(t){return Gi.makeRotationY(t),this.applyMatrix4(Gi),this}rotateZ(t){return Gi.makeRotationZ(t),this.applyMatrix4(Gi),this}translate(t,e,i){return Gi.makeTranslation(t,e,i),this.applyMatrix4(Gi),this}scale(t,e,i){return Gi.makeScale(t,e,i),this.applyMatrix4(Gi),this}lookAt(t){return ef.lookAt(t),ef.updateMatrix(),this.applyMatrix4(ef.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ta).negate(),this.translate(Ta.x,Ta.y,Ta.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&me("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ci.setFromBufferAttribute(r),this.morphTargetsRelative?(ec.addVectors(this.boundingBox.min,Ci.min),nc.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(ec),this.boundingBox.expandByPoint(nc)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(Ci.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];bo.setFromBufferAttribute(o),this.morphTargetsRelative?(ec.addVectors(Ci.min,bo.min),nc.addVectors(Ci.max,bo.max),Ci.expandByPoint(ec),Ci.expandByPoint(nc)):(Ci.expandByPoint(bo.min),Ci.expandByPoint(bo.max))}Ci.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ps.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ps));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ps.fromBufferAttribute(o,c),l&&(Ta.fromBufferAttribute(t,c),ps.add(Ta)),s=Math.max(s,i.distanceToSquared(ps))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new on(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new I,l[L]=new I;let h=new I,d=new I,u=new I,f=new lt,g=new lt,y=new lt,m=new I,p=new I;function x(L,C,B){c[L]=c[C]=c[B]=1,h.fromBufferAttribute(i,L),d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,B),f.fromBufferAttribute(r,L),g.fromBufferAttribute(r,C),y.fromBufferAttribute(r,B),d.sub(h),u.sub(h),g.sub(f),y.sub(f);let G=1/(g.x*y.y-y.x*g.y);isFinite(G)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(G),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(G),o[L].add(m),o[C].add(m),o[B].add(m),l[L].add(p),l[C].add(p),l[B].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let L=0,C=_.length;L<C;++L){let B=_[L],G=B.start,P=B.count;for(let O=G,V=Math.min(t.count,G+P);O<V;O+=3)x(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new I,T=new I,w=new I,v=new I;function S(L){w.fromBufferAttribute(s,L),v.copy(w);let C=o[L];M.copy(C),M.sub(w.multiplyScalar(w.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),T.crossVectors(v,C);let G=T.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,G)}for(let L=0,C=i.count;L<C;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,d=new I;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),y=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ps.fromBufferAttribute(t,e),ps.normalize(),t.setXYZ(e,ps.x,ps.y,ps.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new on(u,h,d)}if(this.index===null)return me("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var nf=new I,Jg=new I,Qg=new _e,Ri=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=nf.subVectors(i,e).cross(Jg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(nf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Qg.getNormalMatrix(t),s=this.coplanarPoint(nf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},t2=0,Ms=class extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t2++}),this.uuid=Kr(),this.name="",this.type="Material",this.blending=$a,this.side=vr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cf,this.blendDst=Rf,this.blendEquation=qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=c0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cc,this.stencilZFail=Cc,this.stencilZPass=Cc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){me(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){me(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ri().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new lt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Bs=new I,sf=new I,ic=new I,sc=new I,zs=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bs.copy(this.origin).addScaledVector(this.direction,e),Bs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){sf.copy(t).add(e).multiplyScalar(.5),ic.copy(e).sub(t).normalize(),sc.copy(this.origin).sub(sf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ic),o=sc.dot(this.direction),l=-sc.dot(ic),c=sc.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(sf).addScaledVector(ic,u),f}intersectSphere(t,e){if(t.radius<0)return null;Bs.subVectors(t.center,this.origin);let i=Bs.dot(this.direction),s=Bs.dot(Bs)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Bs)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,g=e.x-a.x,y=e.y-a.y,m=e.z-a.z,p=i.x-a.x,x=i.y-a.y,_=i.z-a.z,M=Math.abs(l),T=Math.abs(c),w=Math.abs(h),v,S,L,C,B,G,P,O,V,Y,W,et;if(M>=T&&M>=w?(L=l,G=d,V=g,et=p,l>=0?(v=c,S=h,C=u,B=f,P=y,O=m,Y=x,W=_):(v=h,S=c,C=f,B=u,P=m,O=y,Y=_,W=x)):T>=w?(L=c,G=u,V=y,et=x,c>=0?(v=h,S=l,C=f,B=d,P=m,O=g,Y=_,W=p):(v=l,S=h,C=d,B=f,P=g,O=m,Y=p,W=_)):(L=h,G=f,V=m,et=_,h>=0?(v=l,S=c,C=d,B=u,P=g,O=y,Y=p,W=x):(v=c,S=l,C=u,B=d,P=y,O=g,Y=x,W=p)),L===0)return null;let Z=v/L,nt=S/L,yt=1/L,at=C-Z*G,Gt=B-nt*G,j=P-Z*V,_t=O-nt*V,Vt=Y-Z*et,re=W-nt*et,bt=Vt*_t-re*j,qt=at*re-Gt*Vt,Xe=j*Gt-_t*at;if(s){if(bt<0||qt<0||Xe<0)return null}else if((bt<0||qt<0||Xe<0)&&(bt>0||qt>0||Xe>0))return null;let ae=bt+qt+Xe;if(ae===0)return null;let se=yt*(bt*G+qt*V+Xe*et);return(ae>0?se<0:se>0)?null:this.at(se/ae,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pi=class extends Ms{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=Pf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},op=new Be,Ur=new zs,rc=new _s,lp=new I,ac=new I,oc=new I,lc=new I,cp=new I,hp=new I,dp=new I,cc=new lt,hc=new lt,dc=new lt,rf=new ln,fc=new ln,fp=new I,uc=new I,Ue=class extends qn{constructor(t=new Ce,e=new Pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){fc.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(rf.fromBufferAttribute(a[c],e),o?fc.addScaledVector(rf,d):fc.addScaledVector(rf.sub(i),d))}i.add(fc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rc.copy(i.boundingSphere),rc.applyMatrix4(r),Ur.copy(t.ray).recast(t.near),!(rc.containsPoint(Ur.origin)===!1&&(Ur.intersectSphere(rc,lp)===null||Ur.origin.distanceToSquared(lp)>(t.far-t.near)**2))&&(op.copy(r).invert(),Ur.copy(t.ray).applyMatrix4(op),!(i.boundingBox!==null&&Ur.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ur)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=x,T=_;M<T;M+=3){let w=o.getX(M),v=o.getX(M+1),S=o.getX(M+2);s=pc(this,p,t,i,c,h,d,w,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let x=o.getX(m),_=o.getX(m+1),M=o.getX(m+2);s=pc(this,a,t,i,c,h,d,x,_,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=x,T=_;M<T;M+=3){let w=M,v=M+1,S=M+2;s=pc(this,p,t,i,c,h,d,w,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let x=m,_=m+1,M=m+2;s=pc(this,a,t,i,c,h,d,x,_,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function e2(n,t,e,i,s,r,a,o){let l;if(t.side===si?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===vr,o),l===null)return null;uc.copy(o),uc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(uc);return c<e.near||c>e.far?null:{distance:c,point:uc.clone(),object:n}}function pc(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,ac),n.getVertexAttribute("position",l,oc),n.getVertexAttribute("position",c,lc);let h=e2(n,t,e,i,ac,oc,lc,fp);if(h){let d=new I;Bo.getBarycoord(fp,ac,oc,lc,d),s&&(n.getVertexAttribute("uv",o,cc),n.getVertexAttribute("uv",l,hc),n.getVertexAttribute("uv",c,dc),h.uv=new lt().addScaledVector(cc,d.x).addScaledVector(hc,d.y).addScaledVector(dc,d.z)),r&&(n.getVertexAttribute("uv1",o,cc),n.getVertexAttribute("uv1",l,hc),n.getVertexAttribute("uv1",c,dc),h.uv1=new lt().addScaledVector(cc,d.x).addScaledVector(hc,d.y).addScaledVector(dc,d.z)),a&&(n.getVertexAttribute("normal",o,cp),n.getVertexAttribute("normal",l,hp),n.getVertexAttribute("normal",c,dp),h.normal=new I().addScaledVector(cp,d.x).addScaledVector(hp,d.y).addScaledVector(dp,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new I,materialIndex:0};Bo.getNormal(ac,oc,lc,u.normal),h.face=u,h.barycoord=d}return h}var kr=class extends ui{constructor(t=null,e=1,i=1,s,r,a,o,l,c=mn,h=mn,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ws=class extends on{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Aa=new Be,up=new Be,mc=[],pp=new ys,n2=new Be,To=new Ue,Ao=new _s,hr=class extends Ue{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ws(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,n2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ys),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Aa),pp.copy(t.boundingBox).applyMatrix4(Aa),this.boundingBox.union(pp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _s),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Aa),Ao.copy(t.boundingSphere).applyMatrix4(Aa),this.boundingSphere.union(Ao)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(To.geometry=this.geometry,To.material=this.material,To.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ao.copy(this.boundingSphere),Ao.applyMatrix4(i),t.ray.intersectsSphere(Ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Aa),up.multiplyMatrices(i,Aa),To.matrixWorld=up,To.raycast(t,mc);for(let a=0,o=mc.length;a<o;a++){let l=mc[a];l.instanceId=r,l.object=this,e.push(l)}mc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new kr(new Float32Array(s*this.count),s,this.count,Za,mi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Fr=new _s,i2=new lt(.5,.5),gc=new I,dr=class{constructor(t=new Ri,e=new Ri,i=new Ri,s=new Ri,r=new Ri,a=new Ri){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Vi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],y=r[9],m=r[10],p=r[11],x=r[12],_=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,p-g,T-x).normalize(),s[1].setComponents(c+a,f+h,p+g,T+x).normalize(),s[2].setComponents(c+o,f+d,p+y,T+_).normalize(),s[3].setComponents(c-o,f-d,p-y,T-_).normalize(),i)s[4].setComponents(l,u,m,M).normalize(),s[5].setComponents(c-l,f-u,p-m,T-M).normalize();else if(s[4].setComponents(c-l,f-u,p-m,T-M).normalize(),e===Vi)s[5].setComponents(c+l,f+u,p+m,T+M).normalize();else if(e===La)s[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fr)}intersectsSprite(t){Fr.center.set(0,0,0);let e=i2.distanceTo(t.center);return Fr.radius=.7071067811865476+e,Fr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(gc.x=s.normal.x>0?t.max.x:t.min.x,gc.y=s.normal.y>0?t.max.y:t.min.y,gc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(gc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mp=new Be,Vc=class n{constructor(){this.coordinateSystem=Vi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];mp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new dr),i[s].setFromProjectionMatrix(mp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new dr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Gs=class extends Ms{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Hc=new I,Wc=new I,gp=new Be,Eo=new zs,xc=new _s,af=new I,xp=new I,Vs=class extends qn{constructor(t=new Ce,e=new Gs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Hc.fromBufferAttribute(e,s-1),Wc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Hc.distanceTo(Wc);t.setAttribute("lineDistance",new te(i,1))}else me("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xc.copy(i.boundingSphere),xc.applyMatrix4(s),xc.radius+=r,t.ray.intersectsSphere(xc)===!1)return;gp.copy(s).invert(),Eo.copy(t.ray).applyMatrix4(gp);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=f,m=g-1;y<m;y+=c){let p=h.getX(y),x=h.getX(y+1),_=vc(this,t,Eo,l,p,x,y);_&&e.push(_)}if(this.isLineLoop){let y=h.getX(g-1),m=h.getX(f),p=vc(this,t,Eo,l,y,m,g-1);p&&e.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=f,m=g-1;y<m;y+=c){let p=vc(this,t,Eo,l,y,y+1,y);p&&e.push(p)}if(this.isLineLoop){let y=vc(this,t,Eo,l,g-1,f,g-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vc(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(Hc.fromBufferAttribute(o,s),Wc.fromBufferAttribute(o,r),e.distanceSqToSegment(Hc,Wc,af,xp)>i)return;af.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(af);if(!(c<t.near||c>t.far))return{distance:c,point:xp.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var vp=new I,yp=new I,Go=class extends Vs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)vp.fromBufferAttribute(e,s),yp.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+vp.distanceTo(yp);t.setAttribute("lineDistance",new te(i,1))}else me("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Vo=class extends Vs{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Xc=class extends Ms{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_p=new Be,mf=new zs,yc=new _s,_c=new I,Ho=class extends qn{constructor(t=new Ce,e=new Xc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yc.copy(i.boundingSphere),yc.applyMatrix4(s),yc.radius+=r,t.ray.intersectsSphere(yc)===!1)return;_p.copy(s).invert(),mf.copy(t.ray).applyMatrix4(_p);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,y=f;g<y;g++){let m=c.getX(g);_c.fromBufferAttribute(d,m),Mp(_c,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,y=f;g<y;g++)_c.fromBufferAttribute(d,g),Mp(_c,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Mp(n,t,e,i,s,r,a){let o=mf.distanceSqToPoint(n);if(o<e){let l=new I;mf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Wo=class extends ui{constructor(t=[],e=Ys,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xo=class extends ui{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hs=class extends ui{constructor(t,e,i=is,s,r,a,o=mn,l=mn,c,h=vs,d=1){if(h!==vs&&h!==Ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ua(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qo=class extends Hs{constructor(t,e=is,i=Ys,s,r,a=mn,o=mn,l,c=vs){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},$o=class extends ui{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Mn=class n extends Ce{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(d,2));function g(y,m,p,x,_,M,T,w,v,S,L){let C=M/v,B=T/S,G=M/2,P=T/2,O=w/2,V=v+1,Y=S+1,W=0,et=0,Z=new I;for(let nt=0;nt<Y;nt++){let yt=nt*B-P;for(let at=0;at<V;at++){let Gt=at*C-G;Z[y]=Gt*x,Z[m]=yt*_,Z[p]=O,c.push(Z.x,Z.y,Z.z),Z[y]=0,Z[m]=0,Z[p]=w>0?1:-1,h.push(Z.x,Z.y,Z.z),d.push(at/v),d.push(1-nt/S),W+=1}}for(let nt=0;nt<S;nt++)for(let yt=0;yt<v;yt++){let at=u+yt+V*nt,Gt=u+yt+V*(nt+1),j=u+(yt+1)+V*(nt+1),_t=u+(yt+1)+V*nt;l.push(at,Gt,_t),l.push(Gt,j,_t),et+=6}o.addGroup(f,et,L),f+=et,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ns=class n extends Ce{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,g=i*2+r,y=s+1,m=new I,p=new I;for(let x=0;x<=g;x++){let _=0,M=0,T=0,w=0;if(x<=i){let L=x/i,C=L*Math.PI/2;M=-h-t*Math.cos(C),T=t*Math.sin(C),w=-t*Math.cos(C),_=L*d}else if(x<=i+r){let L=(x-i)/r;M=-h+L*e,T=t,w=0,_=d+L*u}else{let L=(x-i-r)/i,C=L*Math.PI/2;M=h+t*Math.sin(C),T=t*Math.cos(C),w=t*Math.sin(C),_=d+u+L*d}let v=Math.max(0,Math.min(1,_/f)),S=0;x===0?S=-.5/s:x===g&&(S=.5/s);for(let L=0;L<=s;L++){let C=L/s,B=C*Math.PI*2,G=Math.sin(B),P=Math.cos(B);p.x=-T*P,p.y=M,p.z=T*G,o.push(p.x,p.y,p.z),m.set(-T*P,w,T*G),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+S,v)}if(x>0){let L=(x-1)*y;for(let C=0;C<s;C++){let B=L+C,G=L+C+1,P=x*y+C,O=x*y+C+1;a.push(B,G,P),a.push(G,O,P)}}}this.setIndex(a),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Hi=class n extends Ce{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new lt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ee=class n extends Ce{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,y=[],m=i/2,p=0;x(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(f,2));function x(){let M=new I,T=new I,w=0,v=(e-t)/i;for(let S=0;S<=r;S++){let L=[],C=S/r,B=C*(e-t)+t;for(let G=0;G<=s;G++){let P=G/s,O=P*l+o,V=Math.sin(O),Y=Math.cos(O);T.x=B*V,T.y=-C*i+m,T.z=B*Y,d.push(T.x,T.y,T.z),M.set(V,v,Y).normalize(),u.push(M.x,M.y,M.z),f.push(P,1-C),L.push(g++)}y.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){let C=y[L][S],B=y[L+1][S],G=y[L+1][S+1],P=y[L][S+1];(t>0||L!==0)&&(h.push(C,B,P),w+=3),(e>0||L!==r-1)&&(h.push(B,G,P),w+=3)}c.addGroup(p,w,0),p+=w}function _(M){let T=g,w=new lt,v=new I,S=0,L=M===!0?t:e,C=M===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,m*C,0),u.push(0,C,0),f.push(.5,.5),g++;let B=g;for(let G=0;G<=s;G++){let O=G/s*l+o,V=Math.cos(O),Y=Math.sin(O);v.x=L*Y,v.y=m*C,v.z=L*V,d.push(v.x,v.y,v.z),u.push(0,C,0),w.x=V*.5+.5,w.y=Y*.5*C+.5,f.push(w.x,w.y),g++}for(let G=0;G<s;G++){let P=T+G,O=B+G;M===!0?h.push(O,O+1,P):h.push(O+1,O,P),S+=3}c.addGroup(p,S,M===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$n=class n extends ee{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ba=class n extends Ce{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let _=new I,M=new I,T=new I;for(let w=0;w<e.length;w+=3)f(e[w+0],_),f(e[w+1],M),f(e[w+2],T),l(_,M,T,x)}function l(x,_,M,T){let w=T+1,v=[];for(let S=0;S<=w;S++){v[S]=[];let L=x.clone().lerp(M,S/w),C=_.clone().lerp(M,S/w),B=w-S;for(let G=0;G<=B;G++)G===0&&S===w?v[S][G]=L:v[S][G]=L.clone().lerp(C,G/B)}for(let S=0;S<w;S++)for(let L=0;L<2*(w-S)-1;L++){let C=Math.floor(L/2);L%2===0?(u(v[S][C+1]),u(v[S+1][C]),u(v[S][C])):(u(v[S][C+1]),u(v[S+1][C+1]),u(v[S+1][C]))}}function c(x){let _=new I;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(x),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let x=new I;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let M=m(x)/2/Math.PI+.5,T=p(x)/Math.PI+.5;a.push(M,1-T)}g(),d()}function d(){for(let x=0;x<a.length;x+=6){let _=a[x+0],M=a[x+2],T=a[x+4],w=Math.max(_,M,T),v=Math.min(_,M,T);w>.9&&v<.1&&(_<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),T<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,_){let M=x*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function g(){let x=new I,_=new I,M=new I,T=new I,w=new lt,v=new lt,S=new lt;for(let L=0,C=0;L<r.length;L+=9,C+=6){x.set(r[L+0],r[L+1],r[L+2]),_.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),w.set(a[C+0],a[C+1]),v.set(a[C+2],a[C+3]),S.set(a[C+4],a[C+5]),T.copy(x).add(_).add(M).divideScalar(3);let B=m(T);y(w,C+0,x,B),y(v,C+2,_,B),y(S,C+4,M,B)}}function y(x,_,M,T){T<0&&x.x===1&&(a[_]=x.x-1),M.x===0&&M.z===0&&(a[_]=T/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},ka=class n extends Ba{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){me("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new lt:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new I,s=[],r=[],a=[],o=new I,l=new Be;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ne(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ne(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},za=class extends Ii{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new lt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},qc=class extends za{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Xf(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var wp=new I,Sp=new I,of=new Xf,lf=new Xf,cf=new Xf,$c=class extends Ii{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new I){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Sp.subVectors(s[0],s[1]).add(s[0]),c=Sp);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(wp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),of.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,y,m),lf.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,y,m),cf.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(of.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),lf.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),cf.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(of.calc(l),lf.calc(l),cf.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bp(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function s2(n,t){let e=1-n;return e*e*t}function r2(n,t){return 2*(1-n)*n*t}function a2(n,t){return n*n*t}function Io(n,t,e,i){return s2(n,t)+r2(n,e)+a2(n,i)}function o2(n,t){let e=1-n;return e*e*e*t}function l2(n,t){let e=1-n;return 3*e*e*n*t}function c2(n,t){return 3*(1-n)*n*n*t}function h2(n,t){return n*n*n*t}function Lo(n,t,e,i,s){return o2(n,t)+l2(n,e)+c2(n,i)+h2(n,s)}var Yo=class extends Ii{constructor(t=new lt,e=new lt,i=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new lt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Lo(t,s.x,r.x,a.x,o.x),Lo(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yc=class extends Ii{constructor(t=new I,e=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new I){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Lo(t,s.x,r.x,a.x,o.x),Lo(t,s.y,r.y,a.y,o.y),Lo(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zo=class extends Ii{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zc=class extends Ii{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends Ii{constructor(t=new lt,e=new lt,i=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new lt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Io(t,s.x,r.x,a.x),Io(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kc=class extends Ii{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Io(t,s.x,r.x,a.x),Io(t,s.y,r.y,a.y),Io(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends Ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(bp(o,l.x,c.x,h.x,d.x),bp(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new lt().fromArray(s))}return this}},gf=Object.freeze({__proto__:null,ArcCurve:qc,CatmullRomCurve3:$c,CubicBezierCurve:Yo,CubicBezierCurve3:Yc,EllipseCurve:za,LineCurve:Zo,LineCurve3:Zc,QuadraticBezierCurve:Ko,QuadraticBezierCurve3:Kc,SplineCurve:jo}),jc=class extends Ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gf[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new gf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Jo=class extends jc{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Zo(this.currentPoint.clone(),new lt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ko(this.currentPoint.clone(),new lt(t,e),new lt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Yo(this.currentPoint.clone(),new lt(t,e),new lt(i,s),new lt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new jo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new za(t,e,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},wn=class extends Jo{constructor(t){super(t),this.uuid=Kr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Jo().fromJSON(s))}return this}};function d2(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=S0(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=g2(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=n[u],g=n[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Qo(r,a,e,o,l,c,0),a}function S0(n,t,e,i,s){let r;if(s===E2(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Tp(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Tp(a/i|0,n[a],n[a+1],r);return r&&Ga(r,r.next)&&(el(r),r=r.next),r}function zr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ga(e,e.next)||pn(e.prev,e,e.next)===0)){if(el(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Qo(n,t,e,i,s,r,a){if(!n)return;!a&&r&&M2(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?u2(n,i,s,r):f2(n)){t.push(l.i,n.i,c.i),el(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=p2(zr(n),t),Qo(n,t,e,i,s,r,2)):a===2&&m2(n,t,e,i,s,r):Qo(zr(n),t,e,i,s,r,1);break}}}function f2(n){let t=n.prev,e=n,i=n.next;if(pn(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Co(s,o,r,l,a,c,g.x,g.y)&&pn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function u2(n,t,e,i){let s=n.prev,r=n,a=n.next;if(pn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),g=Math.min(h,d,u),y=Math.max(o,l,c),m=Math.max(h,d,u),p=xf(f,g,t,e,i),x=xf(y,m,t,e,i),_=n.prevZ,M=n.nextZ;for(;_&&_.z>=p&&M&&M.z<=x;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Co(o,h,l,d,c,u,_.x,_.y)&&pn(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=f&&M.x<=y&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Co(o,h,l,d,c,u,M.x,M.y)&&pn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Co(o,h,l,d,c,u,_.x,_.y)&&pn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=x;){if(M.x>=f&&M.x<=y&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&Co(o,h,l,d,c,u,M.x,M.y)&&pn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function p2(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Ga(i,s)&&T0(i,e,e.next,s)&&tl(i,s)&&tl(s,i)&&(t.push(i.i,e.i,s.i),el(e),el(e.next),e=n=s),e=e.next}while(e!==n);return zr(e)}function m2(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&b2(a,o)){let l=A0(a,o);a=zr(a,a.next),l=zr(l,l.next),Qo(a,t,e,i,s,r,0),Qo(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function g2(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=S0(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(S2(c))}s.sort(x2);for(let r=0;r<s.length;r++)e=v2(s[r],e);return e}function x2(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function v2(n,t){let e=y2(n,t);if(!e)return t;let i=A0(e,n);return zr(i,i.next),zr(e,e.next)}function y2(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Ga(n,e))return e;do{if(Ga(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&b0(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);tl(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&_2(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function _2(n,t){return pn(n.prev,n,t.prev)<0&&pn(t.next,n,n.next)<0}function M2(n,t,e,i){let s=n;do s.z===0&&(s.z=xf(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,w2(s)}function w2(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function xf(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function S2(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function b0(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Co(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&b0(n,t,e,i,s,r,a,o)}function b2(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!T2(n,t)&&(tl(n,t)&&tl(t,n)&&A2(n,t)&&(pn(n.prev,n,t.prev)||pn(n,t.prev,t))||Ga(n,t)&&pn(n.prev,n,n.next)>0&&pn(t.prev,t,t.next)>0)}function pn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ga(n,t){return n.x===t.x&&n.y===t.y}function T0(n,t,e,i){let s=wc(pn(n,t,e)),r=wc(pn(n,t,i)),a=wc(pn(e,i,n)),o=wc(pn(e,i,t));return!!(s!==r&&a!==o||s===0&&Mc(n,e,t)||r===0&&Mc(n,i,t)||a===0&&Mc(e,n,i)||o===0&&Mc(e,t,i))}function Mc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function wc(n){return n>0?1:n<0?-1:0}function T2(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&T0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function tl(n,t){return pn(n.prev,n,n.next)<0?pn(n,t,n.next)>=0&&pn(n,n.prev,t)>=0:pn(n,t,n.prev)<0||pn(n,n.next,t)<0}function A2(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function A0(n,t){let e=vf(n.i,n.x,n.y),i=vf(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Tp(n,t,e,i){let s=vf(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function el(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function vf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function E2(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var yf=class{static triangulate(t,e,i=2){return d2(t,e,i)}},Or=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Ap(t),Ep(i,t);let a=t.length;e.forEach(Ap);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Ep(i,e[l]);let o=yf.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ap(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ep(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Pn=class n extends Ce{constructor(t=new wn([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new te(s,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:C2,_,M=!1,T,w,v,S;if(p){_=p.getSpacedPoints(h),M=!0,u=!1;let ct=p.isCatmullRomCurve3?p.closed:!1;T=p.computeFrenetFrames(h,ct),w=new I,v=new I,S=new I}u||(m=0,f=0,g=0,y=0);let L=o.extractPoints(c),C=L.shape,B=L.holes;!Or.isClockWise(C)&&(C=C.reverse());for(let ct=0,Et=B.length;ct<Et;ct++){let Mt=B[ct];Or.isClockWise(Mt)&&(B[ct]=Mt.reverse())}function P(ct){let Mt=10000000000000001e-36,Wt=ct[0];for(let Lt=1;Lt<=ct.length;Lt++){let wt=Lt%ct.length,Qt=ct[wt],Ee=Qt.x-Wt.x,ye=Qt.y-Wt.y,He=Ee*Ee+ye*ye,k=Math.max(Math.abs(Qt.x),Math.abs(Qt.y),Math.abs(Wt.x),Math.abs(Wt.y)),rn=Mt*k*k;if(He<=rn){ct.splice(wt,1),Lt--;continue}Wt=Qt}}P(C),B.forEach(P);let O=B.length,V=C;for(let ct=0;ct<O;ct++){let Et=B[ct];C=C.concat(Et)}function Y(ct,Et,Mt){return Et||ve("ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(Et,Mt)}let W=C.length;function et(ct,Et,Mt){let Wt,Lt,wt,Qt=ct.x-Et.x,Ee=ct.y-Et.y,ye=Mt.x-ct.x,He=Mt.y-ct.y,k=Qt*Qt+Ee*Ee,rn=Qt*He-Ee*ye;if(Math.abs(rn)>Number.EPSILON){let Ie=Math.sqrt(k),Qe=Math.sqrt(ye*ye+He*He),X=Et.x-Ee/Ie,dn=Et.y+Qt/Ie,ce=Mt.x-He/Qe,ge=Mt.y+ye/Qe,R=((ce-X)*He-(ge-dn)*ye)/(Qt*He-Ee*ye);Wt=X+Qt*R-ct.x,Lt=dn+Ee*R-ct.y;let b=Wt*Wt+Lt*Lt;if(b<=2)return new lt(Wt,Lt);wt=Math.sqrt(b/2)}else{let Ie=!1;Qt>Number.EPSILON?ye>Number.EPSILON&&(Ie=!0):Qt<-Number.EPSILON?ye<-Number.EPSILON&&(Ie=!0):Math.sign(Ee)===Math.sign(He)&&(Ie=!0),Ie?(Wt=-Ee,Lt=Qt,wt=Math.sqrt(k)):(Wt=Qt,Lt=Ee,wt=Math.sqrt(k/2))}return new lt(Wt/wt,Lt/wt)}let Z=[];for(let ct=0,Et=V.length,Mt=Et-1,Wt=ct+1;ct<Et;ct++,Mt++,Wt++)Mt===Et&&(Mt=0),Wt===Et&&(Wt=0),Z[ct]=et(V[ct],V[Mt],V[Wt]);let nt=[],yt,at=Z.concat();for(let ct=0,Et=O;ct<Et;ct++){let Mt=B[ct];yt=[];for(let Wt=0,Lt=Mt.length,wt=Lt-1,Qt=Wt+1;Wt<Lt;Wt++,wt++,Qt++)wt===Lt&&(wt=0),Qt===Lt&&(Qt=0),yt[Wt]=et(Mt[Wt],Mt[wt],Mt[Qt]);nt.push(yt),at=at.concat(yt)}let Gt;if(m===0)Gt=Or.triangulateShape(V,B);else{let ct=[],Et=[];for(let Mt=0;Mt<m;Mt++){let Wt=Mt/m,Lt=f*Math.cos(Wt*Math.PI/2),wt=g*Math.sin(Wt*Math.PI/2)+y;for(let Qt=0,Ee=V.length;Qt<Ee;Qt++){let ye=Y(V[Qt],Z[Qt],wt);qt(ye.x,ye.y,-Lt),Wt===0&&ct.push(ye)}for(let Qt=0,Ee=O;Qt<Ee;Qt++){let ye=B[Qt];yt=nt[Qt];let He=[];for(let k=0,rn=ye.length;k<rn;k++){let Ie=Y(ye[k],yt[k],wt);qt(Ie.x,Ie.y,-Lt),Wt===0&&He.push(Ie)}Wt===0&&Et.push(He)}}Gt=Or.triangulateShape(ct,Et)}let j=Gt.length,_t=g+y;for(let ct=0;ct<W;ct++){let Et=u?Y(C[ct],at[ct],_t):C[ct];M?(v.copy(T.normals[0]).multiplyScalar(Et.x),w.copy(T.binormals[0]).multiplyScalar(Et.y),S.copy(_[0]).add(v).add(w),qt(S.x,S.y,S.z)):qt(Et.x,Et.y,0)}for(let ct=1;ct<=h;ct++)for(let Et=0;Et<W;Et++){let Mt=u?Y(C[Et],at[Et],_t):C[Et];M?(v.copy(T.normals[ct]).multiplyScalar(Mt.x),w.copy(T.binormals[ct]).multiplyScalar(Mt.y),S.copy(_[ct]).add(v).add(w),qt(S.x,S.y,S.z)):qt(Mt.x,Mt.y,d/h*ct)}for(let ct=m-1;ct>=0;ct--){let Et=ct/m,Mt=f*Math.cos(Et*Math.PI/2),Wt=g*Math.sin(Et*Math.PI/2)+y;for(let Lt=0,wt=V.length;Lt<wt;Lt++){let Qt=Y(V[Lt],Z[Lt],Wt);qt(Qt.x,Qt.y,d+Mt)}for(let Lt=0,wt=B.length;Lt<wt;Lt++){let Qt=B[Lt];yt=nt[Lt];for(let Ee=0,ye=Qt.length;Ee<ye;Ee++){let He=Y(Qt[Ee],yt[Ee],Wt);M?qt(He.x,He.y+_[h-1].y,_[h-1].x+Mt):qt(He.x,He.y,d+Mt)}}}Vt(),re();function Vt(){let ct=s.length/3;if(u){let Et=0,Mt=W*Et;for(let Wt=0;Wt<j;Wt++){let Lt=Gt[Wt];Xe(Lt[2]+Mt,Lt[1]+Mt,Lt[0]+Mt)}Et=h+m*2,Mt=W*Et;for(let Wt=0;Wt<j;Wt++){let Lt=Gt[Wt];Xe(Lt[0]+Mt,Lt[1]+Mt,Lt[2]+Mt)}}else{for(let Et=0;Et<j;Et++){let Mt=Gt[Et];Xe(Mt[2],Mt[1],Mt[0])}for(let Et=0;Et<j;Et++){let Mt=Gt[Et];Xe(Mt[0]+W*h,Mt[1]+W*h,Mt[2]+W*h)}}i.addGroup(ct,s.length/3-ct,0)}function re(){let ct=s.length/3,Et=0;bt(V,Et),Et+=V.length;for(let Mt=0,Wt=B.length;Mt<Wt;Mt++){let Lt=B[Mt];bt(Lt,Et),Et+=Lt.length}i.addGroup(ct,s.length/3-ct,1)}function bt(ct,Et){let Mt=ct.length;for(;--Mt>=0;){let Wt=Mt,Lt=Mt-1;Lt<0&&(Lt=ct.length-1);for(let wt=0,Qt=h+m*2;wt<Qt;wt++){let Ee=W*wt,ye=W*(wt+1),He=Et+Wt+Ee,k=Et+Lt+Ee,rn=Et+Lt+ye,Ie=Et+Wt+ye;ae(He,k,rn,Ie)}}}function qt(ct,Et,Mt){l.push(ct),l.push(Et),l.push(Mt)}function Xe(ct,Et,Mt){se(ct),se(Et),se(Mt);let Wt=s.length/3,Lt=x.generateTopUV(i,s,Wt-3,Wt-2,Wt-1);ke(Lt[0]),ke(Lt[1]),ke(Lt[2])}function ae(ct,Et,Mt,Wt){se(ct),se(Et),se(Wt),se(Et),se(Mt),se(Wt);let Lt=s.length/3,wt=x.generateSideWallUV(i,s,Lt-6,Lt-3,Lt-2,Lt-1);ke(wt[0]),ke(wt[1]),ke(wt[3]),ke(wt[1]),ke(wt[2]),ke(wt[3])}function se(ct){s.push(l[ct*3+0]),s.push(l[ct*3+1]),s.push(l[ct*3+2])}function ke(ct){r.push(ct.x),r.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return R2(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new gf[s.type]().fromJSON(s)),new n(i,t.options)}},C2={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new lt(r,a),new lt(o,l),new lt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],g=t[s*3+2],y=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new lt(a,1-l),new lt(c,1-d),new lt(u,1-g),new lt(y,1-p)]:[new lt(o,1-l),new lt(h,1-d),new lt(f,1-g),new lt(m,1-p)]}};function R2(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ni=class n extends Ba{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ws=class n extends Ce{constructor(t=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ne(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new I,u=new lt,f=new I,g=new I,y=new I,m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(g)}for(let x=0;x<=e;x++){let _=i+x*h*s,M=Math.sin(_),T=Math.cos(_);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*M,d.y=t[w].y,d.z=t[w].x*T,a.push(d.x,d.y,d.z),u.x=x/e,u.y=w/(t.length-1),o.push(u.x,u.y);let v=l[3*w+0]*M,S=l[3*w+1],L=l[3*w+0]*T;c.push(v,S,L)}}for(let x=0;x<e;x++)for(let _=0;_<t.length-1;_++){let M=_+x*t.length,T=M,w=M+t.length,v=M+t.length+1,S=M+1;r.push(T,w,S),r.push(v,S,w)}this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("uv",new te(o,2)),this.setAttribute("normal",new te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},fr=class n extends Ba{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ss=class n extends Ce{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let x=p*u-a;for(let _=0;_<c;_++){let M=_*d-r;g.push(M,-x,0),y.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let _=x+c*p,M=x+c*(p+1),T=x+1+c*(p+1),w=x+1+c*p;f.push(_,M,w),f.push(M,T,w)}this.setIndex(f),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(y,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},nl=class n extends Ce{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new I,g=new lt;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let p=r+m/i*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let y=0;y<s;y++){let m=y*(i+1);for(let p=0;p<i;p++){let x=p+m,_=x,M=x+i+1,T=x+i+2,w=x+1;o.push(_,M,w),o.push(M,T,w)}}this.setIndex(o),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var cn=class n extends Ce{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new I,u=new I,f=[],g=[],y=[],m=[];for(let p=0;p<=i;p++){let x=[],_=p/i,M=a+_*o,T=t*Math.cos(M),w=Math.sqrt(t*t-T*T),v=0;p===0&&a===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let L=S/e,C=s+L*r;d.x=-w*Math.cos(C),d.y=T,d.z=w*Math.sin(C),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),m.push(L+v,1-_),x.push(c++)}h.push(x)}for(let p=0;p<i;p++)for(let x=0;x<e;x++){let _=h[p][x+1],M=h[p][x],T=h[p+1][x],w=h[p+1][x+1];(p!==0||a>0)&&f.push(_,M,w),(p!==i-1||l<Math.PI)&&f.push(M,T,w)}this.setIndex(f),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(y,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ii=class n extends Ce{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new I,f=new I,g=new I;for(let y=0;y<=i;y++){let m=a+y/i*o;for(let p=0;p<=s;p++){let x=p/s*r;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/s),d.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,x=(s+1)*(y-1)+m-1,_=(s+1)*(y-1)+m,M=(s+1)*y+m;l.push(p,x,M),l.push(x,_,M)}this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function jr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Cp(s))s.isRenderTargetTexture?(me("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Cp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function hi(n){let t={};for(let e=0;e<n.length;e++){let i=jr(n[e]);for(let s in i)t[s]=i[s]}return t}function Cp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function P2(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function qf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ze.workingColorSpace}var Ks={clone:jr,merge:hi},I2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ze=class extends Ms{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I2,this.fragmentShader=L2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=jr(t.uniforms),this.uniformsGroups=P2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new jt().setHex(s.value);break;case"v2":this.uniforms[i].value=new lt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ln().fromArray(s.value);break;case"m3":this.uniforms[i].value=new _e().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Be().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Va=class extends Ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xs=class extends Ms{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yh,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Jc=class extends Ms{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=o0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qc=class extends Ms{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ea(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Sc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ur=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},th=class extends ur{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ff,endingEnd:ff}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case uf:r=t,o=2*e-i;break;case pf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case uf:a=t,l=2*i-e;break;case pf:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),y=g*g,m=y*g,p=-u*m+2*u*y-u*g,x=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,_=(-1-f)*m+(1.5+f)*y+.5*g,M=f*m-f*y;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+x*a[c+T]+_*a[l+T]+M*a[d+T];return r}},eh=class extends ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},nh=class extends ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ih=class extends ur{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-e)/(s-e),y=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*g;return r}let u=o*2,f=t-1;for(let g=0;g!==o;++g){let y=a[c+g],m=a[l+g],p=f*u+g*2,x=d[p],_=d[p+1],M=t*u+g*2,T=h[M],w=h[M+1],v=N2(i,e,x,T,s);r[g]=E0(v,y,_,w,m)}return r}};function E0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function D2(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function N2(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=E0(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=D2(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Li=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ea(e,this.TimeBufferType),this.values=Ea(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ea(t.times,Array),values:Ea(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Sc(t.settings)&&(i.settings={inTangents:Ea(t.settings.inTangents,Array),outTangents:Ea(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new nh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new eh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ih(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Do:e=this.InterpolantFactoryMethodDiscrete;break;case Bc:e=this.InterpolantFactoryMethodLinear;break;case Ec:e=this.InterpolantFactoryMethodSmooth;break;case df:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return me("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Do;case this.InterpolantFactoryMethodLinear:return Bc;case this.InterpolantFactoryMethodSmooth:return Ec;case this.InterpolantFactoryMethodBezier:return df}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Sc(this.settings)&&(Rp(this.settings.inTangents,t),Rp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Sc(this.settings)&&(Pp(this.settings.inTangents,t),Pp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ve("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ve("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ve("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ve("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&wg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ve("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ec,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let y=e[d+g];if(y!==e[u+g]||y!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Sc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Rp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Pp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=Bc;var pr=class extends Li{constructor(t,e,i){super(t,e,i)}};pr.prototype.ValueTypeName="bool";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=Do;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;var sh=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}};sh.prototype.ValueTypeName="color";var rh=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}};rh.prototype.ValueTypeName="number";var ah=class extends ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Fn.slerpFlat(r,0,a,c-o,a,c,l);return r}},il=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ah(this.times,this.values,this.getValueSize(),t)}};il.prototype.ValueTypeName="quaternion";il.prototype.InterpolantFactoryMethodSmooth=void 0;var mr=class extends Li{constructor(t,e,i){super(t,e,i)}};mr.prototype.ValueTypeName="string";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=Do;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var oh=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}};oh.prototype.ValueTypeName="vector";var lh=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},C0=new lh,ch=class{constructor(t){this.manager=t!==void 0?t:C0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ch.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ha=class extends qn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Gr=class extends Ha{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},hf=new Be,Ip=new I,Lp=new I,sl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ip.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ip),Lp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){hf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(hf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===La||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(hf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},bc=new I,Tc=new Fn,ms=new I,rl=class extends qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(bc,Tc,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bc,Tc,ms.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(bc,Tc,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bc,Tc,ms.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},cr=new I,Dp=new lt,Np=new lt,Xn=class extends rl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Na*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ro*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Na*2*Math.atan(Math.tan(Ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cr.x,cr.y).multiplyScalar(-t/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cr.x,cr.y).multiplyScalar(-t/cr.z)}getViewSize(t,e){return this.getViewBounds(t,Dp,Np),e.subVectors(Np,Dp)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ro*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var _f=class extends sl{constructor(){super(new Xn(90,1,.5,500)),this.isPointLightShadow=!0}},al=class extends Ha{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new _f}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Vr=class extends rl{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mf=class extends sl{constructor(){super(new Vr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qs=class extends Ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qn.DEFAULT_UP),this.updateMatrix(),this.target=new qn,this.shadow=new Mf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Wa=class extends Ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ca=-90,Ra=1,Xa=class extends qn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xn(Ca,Ra,t,e);s.layers=this.layers,this.add(s);let r=new Xn(Ca,Ra,t,e);r.layers=this.layers,this.add(r);let a=new Xn(Ca,Ra,t,e);a.layers=this.layers,this.add(a);let o=new Xn(Ca,Ra,t,e);o.layers=this.layers,this.add(o);let l=new Xn(Ca,Ra,t,e);l.layers=this.layers,this.add(l);let c=new Xn(Ca,Ra,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===La)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},hh=class extends Xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ol=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=U2.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function U2(){this._document.hidden===!1&&this.reset()}var $f="\\[\\]\\.:\\/",F2=new RegExp("["+$f+"]","g"),Yf="[^"+$f+"]",O2="[^"+$f.replace("\\.","")+"]",B2=/((?:WC+[\/:])*)/.source.replace("WC",Yf),k2=/(WCOD+)?/.source.replace("WCOD",O2),z2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yf),G2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yf),V2=new RegExp("^"+B2+k2+z2+G2+"$"),H2=["material","materials","bones","map"],Ac=["__proto__","constructor","prototype"],wf=class{constructor(t,e,i){let s=i||hn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},hn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(F2,"")}static parseTrackName(t){let e=V2.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);H2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){me("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ac.includes(i)||Ac.includes(e.objectIndex)||Ac.includes(s)||Ac.includes(r)){ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hn.Composite=wf;hn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};hn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};hn.prototype.GetterByBindingType=[hn.prototype._getValue_direct,hn.prototype._getValue_array,hn.prototype._getValue_arrayElement,hn.prototype._getValue_toArray];hn.prototype.SetterByBindingTypeAndVersioning=[[hn.prototype._setValue_direct,hn.prototype._setValue_direct_setNeedsUpdate,hn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_array,hn.prototype._setValue_array_setNeedsUpdate,hn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_arrayElement,hn.prototype._setValue_arrayElement_setNeedsUpdate,hn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_fromArray,hn.prototype._setValue_fromArray_setNeedsUpdate,hn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var L5=new Float32Array(1);var Up=new Be,Hr=class{constructor(t,e,i=0,s=1/0){this.ray=new zs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Fa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ve("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Up.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Up),this}intersectObject(t,e=!0,i=[]){return Sf(t,this,i,e),i.sort(Fp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Sf(t[s],this,i,e);return i.sort(Fp),i}};function Fp(n,t){return n.distance-t.distance}function Sf(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Sf(r[a],t,e,!0)}}var gr=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ne(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Ne(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var bf=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var ll=class extends es{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Zf(n,t,e,i){let s=W2(i);switch(e){case Ff:return n*t;case Za:return n*t/s.components*s.byteLength;case mh:return n*t/s.components*s.byteLength;case _r:return n*t*2/s.components*s.byteLength;case gh:return n*t*2/s.components*s.byteLength;case vl:return n*t*3/s.components*s.byteLength;case ss:return n*t*4/s.components*s.byteLength;case xh:return n*t*4/s.components*s.byteLength;case yl:case _l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ml:case wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yh:case Mh:return Math.max(n,16)*Math.max(t,8)/4;case vh:case _h:return Math.max(n,8)*Math.max(t,8)/2;case wh:case Sh:case Th:case Ah:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bh:case Sl:case Eh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ch:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ph:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Lh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Dh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Nh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Uh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Fh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Oh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Bh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case kh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case zh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Gh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Vh:case Hh:case Wh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Xh:case qh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case bl:case $h:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function W2(n){switch(n){case vi:case Df:return{byteLength:1,components:1};case Ya:case Nf:case ri:return{byteLength:2,components:1};case uh:case ph:return{byteLength:2,components:4};case is:case fh:case mi:return{byteLength:4,components:1};case Uf:case xl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?me("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function K0(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function q2(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let g=1;g<u.length;g++){let y=u[f],m=u[g];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++f,u[f]=m)}u.length=f+1;for(let g=0,y=u.length;g<y;g++){let m=u[g];n.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var $2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y2=`#ifdef USE_ALPHAHASH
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
#endif`,Z2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,K2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Q2=`#ifdef USE_AOMAP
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
#endif`,tx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ex=`#ifdef USE_BATCHING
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
#endif`,nx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ax=`#ifdef USE_IRIDESCENCE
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
#endif`,ox=`#ifdef USE_BUMPMAP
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
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gx=`#define PI 3.141592653589793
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
} // validated`,xx=`vec3 transformedNormal = objectNormal;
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
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_x=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bx=`#ifdef USE_ENVMAP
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
#endif`,Tx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ax=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Rx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Px=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ix=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dx=`#ifdef USE_GRADIENTMAP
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
}`,Nx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ox=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bx=`#ifdef USE_ANISOTROPY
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
#endif`,kx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hx=`PhysicalMaterial material;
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
#endif`,Wx=`uniform sampler2D dfgLUT;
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
}`,Xx=`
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
#endif`,qx=`#if defined( RE_IndirectDiffuse )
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
#endif`,$x=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ev=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nv=`#if defined( USE_POINTS_UV )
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
#endif`,iv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,av=`#if defined( USE_MORPHCOLORS )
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
#endif`,ov=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lv=`#ifdef USE_MORPHTARGETS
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
#endif`,cv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mv=`#ifdef USE_NORMALMAP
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
#endif`,gv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_v=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Av=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ev=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Iv=`float getShadowMask() {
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
}`,Lv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dv=`#ifdef USE_SKINNING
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
#endif`,Nv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Uv=`#ifdef USE_SKINNING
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
#endif`,Fv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ov=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zv=`#ifdef USE_TRANSMISSION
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
#endif`,Gv=`#ifdef USE_TRANSMISSION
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
#endif`,Vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$v=`uniform sampler2D t2D;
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
}`,Yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zv=`uniform float backgroundBlurriness;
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
}`,Kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jv=`#include <common>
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
}`,Qv=`#if DEPTH_PACKING == 3200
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
}`,ty=`#define DISTANCE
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
}`,ey=`#define DISTANCE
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
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`uniform float scale;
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
}`,ry=`uniform vec3 diffuse;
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
}`,ay=`#include <common>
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
}`,oy=`uniform vec3 diffuse;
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
}`,ly=`#define LAMBERT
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
}`,cy=`#define LAMBERT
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
}`,hy=`#define MATCAP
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
}`,dy=`#define MATCAP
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
}`,fy=`#define NORMAL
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
}`,uy=`#define NORMAL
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
}`,py=`#define PHONG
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
}`,my=`#define PHONG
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
}`,gy=`#define STANDARD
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
}`,xy=`#define STANDARD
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
}`,vy=`#define TOON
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
}`,yy=`#define TOON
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
}`,_y=`uniform float size;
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
}`,My=`uniform vec3 diffuse;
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
}`,wy=`#include <common>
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
}`,Sy=`uniform vec3 color;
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
}`,by=`uniform float rotation;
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
}`,Ty=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:$2,alphahash_pars_fragment:Y2,alphamap_fragment:Z2,alphamap_pars_fragment:K2,alphatest_fragment:j2,alphatest_pars_fragment:J2,aomap_fragment:Q2,aomap_pars_fragment:tx,batching_pars_vertex:ex,batching_vertex:nx,begin_vertex:ix,beginnormal_vertex:sx,bsdfs:rx,iridescence_fragment:ax,bumpmap_pars_fragment:ox,clipping_planes_fragment:lx,clipping_planes_pars_fragment:cx,clipping_planes_pars_vertex:hx,clipping_planes_vertex:dx,color_fragment:fx,color_pars_fragment:ux,color_pars_vertex:px,color_vertex:mx,common:gx,defaultnormal_vertex:xx,displacementmap_pars_vertex:vx,displacementmap_vertex:yx,emissivemap_fragment:_x,emissivemap_pars_fragment:Mx,colorspace_fragment:wx,colorspace_pars_fragment:Sx,envmap_fragment:bx,envmap_common_pars_fragment:Tx,envmap_pars_fragment:Ax,envmap_pars_vertex:Ex,envmap_physical_pars_fragment:Bx,envmap_vertex:Cx,fog_vertex:Rx,fog_pars_vertex:Px,fog_fragment:Ix,fog_pars_fragment:Lx,gradientmap_pars_fragment:Dx,lightmap_pars_fragment:Nx,lights_lambert_fragment:Ux,lights_lambert_pars_fragment:Fx,lights_pars_begin:Ox,lights_toon_fragment:kx,lights_toon_pars_fragment:zx,lights_phong_fragment:Gx,lights_phong_pars_fragment:Vx,lights_physical_fragment:Hx,lights_physical_pars_fragment:Wx,lights_fragment_begin:Xx,lights_fragment_maps:qx,lights_fragment_end:$x,lightprobes_pars_fragment:Yx,logdepthbuf_fragment:Zx,logdepthbuf_pars_fragment:Kx,logdepthbuf_pars_vertex:jx,logdepthbuf_vertex:Jx,map_fragment:Qx,map_pars_fragment:tv,map_particle_fragment:ev,map_particle_pars_fragment:nv,metalnessmap_fragment:iv,metalnessmap_pars_fragment:sv,morphinstance_vertex:rv,morphcolor_vertex:av,morphnormal_vertex:ov,morphtarget_pars_vertex:lv,morphtarget_vertex:cv,normal_fragment_begin:hv,normal_fragment_maps:dv,normal_pars_fragment:fv,normal_pars_vertex:uv,normal_vertex:pv,normalmap_pars_fragment:mv,clearcoat_normal_fragment_begin:gv,clearcoat_normal_fragment_maps:xv,clearcoat_pars_fragment:vv,iridescence_pars_fragment:yv,opaque_fragment:_v,packing:Mv,premultiplied_alpha_fragment:wv,project_vertex:Sv,dithering_fragment:bv,dithering_pars_fragment:Tv,roughnessmap_fragment:Av,roughnessmap_pars_fragment:Ev,shadowmap_pars_fragment:Cv,shadowmap_pars_vertex:Rv,shadowmap_vertex:Pv,shadowmask_pars_fragment:Iv,skinbase_vertex:Lv,skinning_pars_vertex:Dv,skinning_vertex:Nv,skinnormal_vertex:Uv,specularmap_fragment:Fv,specularmap_pars_fragment:Ov,tonemapping_fragment:Bv,tonemapping_pars_fragment:kv,transmission_fragment:zv,transmission_pars_fragment:Gv,uv_pars_fragment:Vv,uv_pars_vertex:Hv,uv_vertex:Wv,worldpos_vertex:Xv,background_vert:qv,background_frag:$v,backgroundCube_vert:Yv,backgroundCube_frag:Zv,cube_vert:Kv,cube_frag:jv,depth_vert:Jv,depth_frag:Qv,distance_vert:ty,distance_frag:ey,equirect_vert:ny,equirect_frag:iy,linedashed_vert:sy,linedashed_frag:ry,meshbasic_vert:ay,meshbasic_frag:oy,meshlambert_vert:ly,meshlambert_frag:cy,meshmatcap_vert:hy,meshmatcap_frag:dy,meshnormal_vert:fy,meshnormal_frag:uy,meshphong_vert:py,meshphong_frag:my,meshphysical_vert:gy,meshphysical_frag:xy,meshtoon_vert:vy,meshtoon_frag:yy,points_vert:_y,points_frag:My,shadow_vert:wy,shadow_frag:Sy,sprite_vert:by,sprite_frag:Ty},Cl=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Wo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mn(5,5,5),r=new Ze({name:"CubemapFromEquirect",uniforms:jr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:$s});r.uniforms.tEquirect.value=e;let a=new Ue(s,r),o=e.minFilter;return e.minFilter===Yr&&(e.minFilter=ei),new Xa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},jh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Xa(1,10,null),this._boxMesh=new Ue(new Mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ys||t.mapping===yr?(this._cubemapMaterial===null&&(this._cubemapMaterial=P0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=R0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=P0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=R0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Jh(n,t,e){return new Cl(n,{minFilter:Yr,generateMipmaps:t,type:ri,colorSpace:No,depthBuffer:e})}function ja(n,t,e){return new Ze({name:n,uniforms:t,vertexShader:Fe.cube_vert,fragmentShader:e,side:si,blending:$s,depthTest:!1,depthWrite:!1})}function R0(n){return ja(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function P0(n){return ja(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ay=256,I0=256,Ey=512,Jf=class{constructor(t){this._cubeMapGenerator=new jh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Tl(6/r),16),Ay),o=Math.min(2*a,I0),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Jh(a,!1,!1),i.texture.minFilter=ei);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Cy());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ys||t.mapping===yr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Tl(s),I0),Ey);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Jh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Cy(){return ja("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var zt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},Es={basic:{uniforms:hi([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:hi([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:hi([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:hi([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:hi([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:hi([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:hi([zt.points,zt.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:hi([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:hi([zt.common,zt.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:hi([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:hi([zt.sprite,zt.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distance:{uniforms:hi([zt.common,zt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distance_vert,fragmentShader:Fe.distance_frag},shadow:{uniforms:hi([zt.lights,zt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};Es.physical={uniforms:hi([Es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var Zh={r:0,b:0,g:0},Ry=new Be,j0=new _e;j0.set(-1,0,0,0,1,0,0,0,1);function Py(n,t,e,i,s,r){let a=new jt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,g=null;function y(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let v=w.mapping;(v===Ys||v===yr||v===ml||v===gl)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(T):w=t.get(w)}return w}function m(T){let w=T.background,v=f.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(T,v));let S=T.backgroundBlurriness;if(v.texture!==w||v.version!==w.pmremVersion||v.blurriness!==S){let L=w.image;if(!(L&&(w.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new Jf(n)),v.renderTarget=g.fromTexture(w,S,v.renderTarget),v.texture!==w&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),w.addEventListener("dispose",v.onTextureDispose),v.texture=w),v.version=w.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function p(T){let w=!1,v=y(T);v===null?_(a,o):v&&v.isColor&&(_(v,1),w=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(T,w){let v=y(w);v&&v.isCubeTexture?(c===void 0&&(c=new Ue(new Mn(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:jr(Es.backgroundCube.uniforms),vertexShader:Es.backgroundCube.vertexShader,fragmentShader:Es.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(j0),c.material.toneMapped=ze.getTransfer(v.colorSpace)!==Ye,(h!==v||d!==v.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=n.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ue(new Ss(2,2),new Ze({name:"BackgroundMaterial",uniforms:jr(Es.background.uniforms),vertexShader:Es.background.vertexShader,fragmentShader:Es.background.fragmentShader,side:vr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ze.getTransfer(v.colorSpace)!==Ye,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function _(T,w){T.getRGB(Zh,qf(n)),e.buffers.color.setClear(Zh.r,Zh.g,Zh.b,w,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),o=w,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,_(a,o)},render:p,addToRenderList:x,dispose:M}}function Iy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(B,G,P,O,V){let Y=!1,W=d(B,O,P,G);r!==W&&(r=W,c(r.object)),Y=f(B,O,P,V),Y&&g(B,O,P,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(B,G,P,O),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function h(B){return n.deleteVertexArray(B)}function d(B,G,P,O){let V=O.wireframe===!0,Y=i[G.id];Y===void 0&&(Y={},i[G.id]=Y);let W=B.isInstancedMesh===!0?B.id:0,et=Y[W];et===void 0&&(et={},Y[W]=et);let Z=et[P.id];Z===void 0&&(Z={},et[P.id]=Z);let nt=Z[V];return nt===void 0&&(nt=u(l()),Z[V]=nt),nt}function u(B){let G=[],P=[],O=[];for(let V=0;V<e;V++)G[V]=0,P[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:P,attributeDivisors:O,object:B,attributes:{},index:null}}function f(B,G,P,O){let V=r.attributes,Y=G.attributes,W=0,et=P.getAttributes();for(let Z in et)if(et[Z].location>=0){let yt=V[Z],at=Y[Z];if(at===void 0&&(Z==="instanceMatrix"&&B.instanceMatrix&&(at=B.instanceMatrix),Z==="instanceColor"&&B.instanceColor&&(at=B.instanceColor)),yt===void 0||yt.attribute!==at||at&&yt.data!==at.data)return!0;W++}return r.attributesNum!==W||r.index!==O}function g(B,G,P,O){let V={},Y=G.attributes,W=0,et=P.getAttributes();for(let Z in et)if(et[Z].location>=0){let yt=Y[Z];yt===void 0&&(Z==="instanceMatrix"&&B.instanceMatrix&&(yt=B.instanceMatrix),Z==="instanceColor"&&B.instanceColor&&(yt=B.instanceColor));let at={};at.attribute=yt,yt&&yt.data&&(at.data=yt.data),V[Z]=at,W++}r.attributes=V,r.attributesNum=W,r.index=O}function y(){let B=r.newAttributes;for(let G=0,P=B.length;G<P;G++)B[G]=0}function m(B){p(B,0)}function p(B,G){let P=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;P[B]=1,O[B]===0&&(n.enableVertexAttribArray(B),O[B]=1),V[B]!==G&&(n.vertexAttribDivisor(B,G),V[B]=G)}function x(){let B=r.newAttributes,G=r.enabledAttributes;for(let P=0,O=G.length;P<O;P++)G[P]!==B[P]&&(n.disableVertexAttribArray(P),G[P]=0)}function _(B,G,P,O,V,Y,W){W===!0?n.vertexAttribIPointer(B,G,P,V,Y):n.vertexAttribPointer(B,G,P,O,V,Y)}function M(B,G,P,O){y();let V=O.attributes,Y=P.getAttributes(),W=G.defaultAttributeValues;for(let et in Y){let Z=Y[et];if(Z.location>=0){let nt=V[et];if(nt===void 0&&(et==="instanceMatrix"&&B.instanceMatrix&&(nt=B.instanceMatrix),et==="instanceColor"&&B.instanceColor&&(nt=B.instanceColor)),nt!==void 0){let yt=nt.normalized,at=nt.itemSize,Gt=t.get(nt);if(Gt===void 0)continue;let j=Gt.buffer,_t=Gt.type,Vt=Gt.bytesPerElement,re=_t===n.INT||_t===n.UNSIGNED_INT||nt.gpuType===fh;if(nt.isInterleavedBufferAttribute){let bt=nt.data,qt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,Xe=nt.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let ae=0;ae<Z.locationSize;ae++)p(Z.location+ae,bt.meshPerAttribute);B.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let ae=0;ae<Z.locationSize;ae++)m(Z.location+ae);n.bindBuffer(n.ARRAY_BUFFER,j);for(let ae=0;ae<Z.locationSize;ae++)_(Z.location+ae,at/Z.locationSize,_t,yt,qt*Vt,(Xe+at/Z.locationSize*ae)*Vt,re)}else{if(nt.isInstancedBufferAttribute){for(let bt=0;bt<Z.locationSize;bt++)p(Z.location+bt,nt.meshPerAttribute);B.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let bt=0;bt<Z.locationSize;bt++)m(Z.location+bt);n.bindBuffer(n.ARRAY_BUFFER,j);for(let bt=0;bt<Z.locationSize;bt++)_(Z.location+bt,at/Z.locationSize,_t,yt,at*Vt,at/Z.locationSize*bt*Vt,re)}}else if(W!==void 0){let yt=W[et];if(yt!==void 0)switch(yt.length){case 2:n.vertexAttrib2fv(Z.location,yt);break;case 3:n.vertexAttrib3fv(Z.location,yt);break;case 4:n.vertexAttrib4fv(Z.location,yt);break;default:n.vertexAttrib1fv(Z.location,yt)}}}}x()}function T(){L();for(let B in i){let G=i[B];for(let P in G){let O=G[P];for(let V in O){let Y=O[V];for(let W in Y)h(Y[W].object),delete Y[W];delete O[V]}}delete i[B]}}function w(B){if(i[B.id]===void 0)return;let G=i[B.id];for(let P in G){let O=G[P];for(let V in O){let Y=O[V];for(let W in Y)h(Y[W].object),delete Y[W];delete O[V]}}delete i[B.id]}function v(B){for(let G in i){let P=i[G];for(let O in P){let V=P[O];if(V[B.id]===void 0)continue;let Y=V[B.id];for(let W in Y)h(Y[W].object),delete Y[W];delete V[B.id]}}}function S(B){for(let G in i){let P=i[G],O=B.isInstancedMesh===!0?B.id:0,V=P[O];if(V!==void 0){for(let Y in V){let W=V[Y];for(let et in W)h(W[et].object),delete W[et];delete V[Y]}delete P[O],Object.keys(P).length===0&&delete i[G]}}}function L(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:m,disableUnusedAttributes:x}}function Ly(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Dy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==ss&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==vi&&v!==mi&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(me("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&me("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&me("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:M,maxSamples:T,samples:w}}function Ny(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Ri,o=new _e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let x=r?0:i,_=x*4,M=p.clippingState||null;l.value=M,M=h(g,u,_,f);for(let T=0;T!==_;++T)M[T]=e[T];p.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=f+y*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,M=f;_!==y;++_,M+=4)a.copy(d[_]).applyMatrix4(x,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var L0=256,Uy=3,Fy=20,J0=256,Q0=16,Oy=3,By=new I,ky=new jt,Qh=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=By}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(ky));let m=new Xa(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(L0,Tl(t))}_fromTexture(t,e){t.mapping===Ys||t.mapping===yr?this._setSize(t.image.length===0?L0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Jh(t,!1,!1),i=Math.log2(t)-Uy;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Jh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zy(),this._integrationMaterial=Gy());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Q0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Oy)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(J0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Vy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function zy(){return ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${J0}u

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
	`)}function Gy(){return ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Q0}},`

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
	`)}function Vy(){return ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Fy}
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
	`)}function Hy(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===ml||f===gl)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new Cl(g.height);return y.fromEquirectangularTexture(n,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===ml||f===gl,y=f===Ys||f===yr;if(g||y){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Qh(n)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let x=u.image;return g&&x&&x.height>0||y&&x&&l(x)?(i===null&&(i=new Qh(n)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===ml?u.mapping=Ys:f===gl&&(u.mapping=yr),u}function l(u){let f=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Wy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&xs("WebGLRenderer: "+i+" extension not supported."),s}}}function Xy(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let m in y)t.update(y[m],n.ARRAY_BUFFER)}function d(g){let y=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let x=y!==null?y.count:m.count-1,_=m.count>=65535?zo:ko,M=new _(Math.ceil(x/3)*6,1),T=M.array;if(y!==null){let v=y.array;p=y.version;for(let S=0,L=0;S<x;S+=3){let C=v[S+0],B=v[S+1],G=v[S+2];T[L++]=C,T[L++]=B,T[L++]=B,T[L++]=G,T[L++]=G,T[L++]=C}}else{p=m.version;for(let v=0,S=0;v<x;v+=3){let L=v+0,C=v+1,B=v+2;T[S++]=L,T[S++]=C,T[S++]=C,T[S++]=B,T[S++]=B,T[S++]=L}}M.version=p;let w=r.get(g);w&&t.remove(w),r.set(g,M)}function u(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function qy(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let y=0;for(let m=0;m<f;m++)y+=u[m];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $y(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Yy(n,t,e){let i=new WeakMap,s=new ln;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let L=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),y===!0&&(_=3);let M=o.attributes.position.count*_,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*T*4*d),v=new Oo(w,M,T,d);v.type=mi,v.needsUpdate=!0;let S=_*4;for(let C=0;C<d;C++){let B=m[C],G=p[C],P=x[C],O=M*T*4*C;for(let V=0;V<B.count;V++){let Y=V*S;f===!0&&(s.fromBufferAttribute(B,V),w[O+Y+0]=s.x,w[O+Y+1]=s.y,w[O+Y+2]=s.z,w[O+Y+3]=0),g===!0&&(s.fromBufferAttribute(G,V),w[O+Y+4]=s.x,w[O+Y+5]=s.y,w[O+Y+6]=s.z,w[O+Y+7]=0),y===!0&&(s.fromBufferAttribute(P,V),w[O+Y+8]=s.x,w[O+Y+9]=s.y,w[O+Y+10]=s.z,w[O+Y+11]=P.itemSize===4?s.w:1)}}u={count:d,texture:v,size:new lt(M,T)},i.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Zy(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Ky={[cl]:"LINEAR_TONE_MAPPING",[hl]:"REINHARD_TONE_MAPPING",[dl]:"CINEON_TONE_MAPPING",[fl]:"ACES_FILMIC_TONE_MAPPING",[pl]:"AGX_TONE_MAPPING",[$r]:"NEUTRAL_TONE_MAPPING",[ul]:"CUSTOM_TONE_MAPPING"};function jy(n,t,e,i,s,r){let a=new gn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ce;h.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new te([0,2,0,0,2,0],2));let d=new Va({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ue(h,d),f=new Vr(-1,1,1,-1,0,1),g=null,y=null,m=!1,p,x=null,_=[],M=!1,T=performance.now();this.setSize=function(w,v){a.setSize(w,v),o!==null&&o.setSize(w,v),l!==null&&l.setSize(w,v);for(let S=0;S<_.length;S++){let L=_[S];L.setSize&&L.setSize(w,v)}},this.setEffects=function(w){_=w,M=_.length>0&&_[0].isRenderPass===!0;let v=a.width,S=a.height;_.length>0&&o===null&&(o=new gn(v,S,{type:ri,depthBuffer:!1,stencilBuffer:!1}),l=new gn(v,S,{type:ri,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&_.some(C=>C.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new Hs(v,S),r===!0&&(c.format=Ts,c.type=Zr)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let C=0;C<_.length;C++){let B=_[C];B.setSize&&B.setSize(v,S),L&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(w,v){if(m||w.toneMapping===bs&&_.length===0)return!1;if(x=v,v!==null){let S=v.width,L=v.height;(a.width!==S||a.height!==L)&&this.setSize(S,L)}return M===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=bs,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=p,m=!0;let v=performance.now(),S=(v-T)/1e3;T=v;let L=a,C=o;for(let B=0;B<_.length;B++){let G=_[B];G.enabled!==!1&&(G.render(w,C,L,S),G.needsSwap!==!1&&(L=C,C=C===o?l:o))}if(g!==w.outputColorSpace||y!==w.toneMapping){g=w.outputColorSpace,y=w.toneMapping,d.defines={},ze.getTransfer(g)===Ye&&(d.defines.SRGB_TRANSFER="");let B=Ky[y];B&&(d.defines[B]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,w.setRenderTarget(x),w.render(u,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var tm=new ui,em=new Hs(1,1),nm=new qo(1),im=new Oo,sm=new Gc,rm=new Wo,D0=[],N0=[],U0=new Float32Array(16),F0=new Float32Array(9),O0=new Float32Array(4);function Ja(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=D0[s];if(r===void 0&&(r=new Float32Array(s),D0[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Bn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function kn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ed(n,t){let e=N0[t];e===void 0&&(e=new Int32Array(t),N0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Jy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Qy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Bn(e,t))return;n.uniform2fv(this.addr,t),kn(e,t)}}function t_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Bn(e,t))return;n.uniform3fv(this.addr,t),kn(e,t)}}function e_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Bn(e,t))return;n.uniform4fv(this.addr,t),kn(e,t)}}function n_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Bn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),kn(e,t)}else{if(Bn(e,i))return;O0.set(i),n.uniformMatrix2fv(this.addr,!1,O0),kn(e,i)}}function i_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Bn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),kn(e,t)}else{if(Bn(e,i))return;F0.set(i),n.uniformMatrix3fv(this.addr,!1,F0),kn(e,i)}}function s_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Bn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),kn(e,t)}else{if(Bn(e,i))return;U0.set(i),n.uniformMatrix4fv(this.addr,!1,U0),kn(e,i)}}function r_(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function a_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Bn(e,t))return;n.uniform2iv(this.addr,t),kn(e,t)}}function o_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Bn(e,t))return;n.uniform3iv(this.addr,t),kn(e,t)}}function l_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Bn(e,t))return;n.uniform4iv(this.addr,t),kn(e,t)}}function c_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function h_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Bn(e,t))return;n.uniform2uiv(this.addr,t),kn(e,t)}}function d_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Bn(e,t))return;n.uniform3uiv(this.addr,t),kn(e,t)}}function f_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Bn(e,t))return;n.uniform4uiv(this.addr,t),kn(e,t)}}function nd(n){return n.version===0&&(n.compareFunction=kf,n.needsUpdate=!0),n}function u_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=nd(em):r=tm,e.setTexture2D(t||r,s)}function p_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||sm,s)}function m_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=nd(nm):r=rm,e.setTextureCube(t||r,s)}function g_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||im,s)}function x_(n){switch(n){case 5126:return Jy;case 35664:return Qy;case 35665:return t_;case 35666:return e_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return a_;case 35668:case 35672:return o_;case 35669:case 35673:return l_;case 5125:return c_;case 36294:return h_;case 36295:return d_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}function v_(n,t){n.uniform1fv(this.addr,t)}function y_(n,t){let e=Ja(t,this.size,2);n.uniform2fv(this.addr,e)}function __(n,t){let e=Ja(t,this.size,3);n.uniform3fv(this.addr,e)}function M_(n,t){let e=Ja(t,this.size,4);n.uniform4fv(this.addr,e)}function w_(n,t){let e=Ja(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function S_(n,t){let e=Ja(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function b_(n,t){let e=Ja(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function T_(n,t){n.uniform1iv(this.addr,t)}function A_(n,t){n.uniform2iv(this.addr,t)}function E_(n,t){n.uniform3iv(this.addr,t)}function C_(n,t){n.uniform4iv(this.addr,t)}function R_(n,t){n.uniform1uiv(this.addr,t)}function P_(n,t){n.uniform2uiv(this.addr,t)}function I_(n,t){n.uniform3uiv(this.addr,t)}function L_(n,t){n.uniform4uiv(this.addr,t)}function D_(n,t,e){let i=this.cache,s=t.length,r=ed(e,s);Bn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=nd(em):a=tm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function N_(n,t,e){let i=this.cache,s=t.length,r=ed(e,s);Bn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||sm,r[a])}function U_(n,t,e){let i=this.cache,s=t.length,r=ed(e,s);Bn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=nd(nm):a=rm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function F_(n,t,e){let i=this.cache,s=t.length,r=ed(e,s);Bn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||im,r[a])}function O_(n){switch(n){case 5126:return v_;case 35664:return y_;case 35665:return __;case 35666:return M_;case 35674:return w_;case 35675:return S_;case 35676:return b_;case 5124:case 35670:return T_;case 35667:case 35671:return A_;case 35668:case 35672:return E_;case 35669:case 35673:return C_;case 5125:return R_;case 36294:return P_;case 36295:return I_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return F_}}var Qf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=x_(e.type)}},tu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=O_(e.type)}},eu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Kf=/(\w+)(\])?(\[|\.)?/g;function B0(n,t){n.seq.push(t),n.map[t.id]=t}function B_(n,t,e){let i=n.name,s=i.length;for(Kf.lastIndex=0;;){let r=Kf.exec(i),a=Kf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){B0(e,c===void 0?new Qf(o,n,t):new tu(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new eu(o),B0(e,d)),e=d}}}var Ka=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);B_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function k0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var k_=37297,z_=0;function G_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var z0=new _e;function V_(n){ze._getMatrix(z0,ze.workingColorSpace,n);let t=`mat3( ${z0.elements.map(e=>e.toFixed(4))} )`;switch(ze.getTransfer(n)){case Uo:return[t,"LinearTransferOETF"];case Ye:return[t,"sRGBTransferOETF"];default:return me("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function G0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+G_(n.getShaderSource(t),o)}else return r}function H_(n,t){let e=V_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var W_={[cl]:"Linear",[hl]:"Reinhard",[dl]:"Cineon",[fl]:"ACESFilmic",[pl]:"AgX",[$r]:"Neutral",[ul]:"Custom"};function X_(n,t){let e=W_[t];return e===void 0?(me("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kh=new I;function q_(){ze.getLuminanceCoefficients(Kh);let n=Kh.x.toFixed(4),t=Kh.y.toFixed(4),e=Kh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(El).join(`
`)}function Y_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Z_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function El(n){return n!==""}function V0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function H0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var K_=/^[ \t]*#include +<([\w\d./]+)>/gm;function nu(n){return n.replace(K_,j_)}function j_(n,t){let e=Fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return nu(e)}var J_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function W0(n){return n.replace(J_,Q_)}function Q_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function X0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var t3={[Wr]:"SHADOWMAP_TYPE_PCF",[qa]:"SHADOWMAP_TYPE_VSM"};function e3(n){return t3[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var n3={[yr]:"ENVMAP_MODE_REFRACTION"};function i3(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":n3[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var s3={[Pf]:"ENVMAP_BLENDING_MULTIPLY",[s0]:"ENVMAP_BLENDING_MIX",[r0]:"ENVMAP_BLENDING_ADD"};function r3(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":s3[n.combine]||"ENVMAP_BLENDING_NONE"}function a3(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=e3(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=i3(e),d=r3(e),u=$_(e),f=Y_(r),g=s.createProgram(),y,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(El).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(El).join(`
`),m.length>0&&(m+=`
`)):(y=[X0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(El).join(`
`),m=[X0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bs?"#define TONE_MAPPING":"",e.toneMapping!==bs?Fe.tonemapping_pars_fragment:"",e.toneMapping!==bs?X_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,H_("linearToOutputTexel",e.outputColorSpace),q_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(El).join(`
`)),a=nu(a),a=V0(a,e),a=H0(a,e),o=nu(o),o=V0(o,e),o=H0(o,e),a=W0(a),o=W0(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===zf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=p+y+a,_=p+m+o,M=k0(s,s.VERTEX_SHADER,x),T=k0(s,s.FRAGMENT_SHADER,_);s.attachShader(g,M),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(C){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(g)||"",G=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(T)||"",O=B.trim(),V=G.trim(),Y=P.trim(),W=!0,et=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,T);else{let Z=G0(s,M,"vertex"),nt=G0(s,T,"fragment");ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+Z+`
`+nt)}else O!==""?me("WebGLProgram: Program Info Log:",O):(V===""||Y==="")&&(et=!1);et&&(C.diagnostics={runnable:W,programLog:O,vertexShader:{log:V,prefix:y},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(M),s.deleteShader(T),v=new Ka(s,g),S=Z_(s,g)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,k_)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=z_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}var o3=0,iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new su(t),e.set(t,i)),i}},su=class{constructor(t){this.id=o3++,this.code=t,this.usedTimes=0}};function l3(n){return n===_r||n===Sl||n===bl}function c3(n,t,e,i,s,r){let a=new Fa,o=new iu,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,S,L,C,B,G){let P=C.fog,O=B.geometry,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,W=t.get(v.envMap||V,Y),et=u[v.type],Z=i.precision;v.precision!==null&&(Z=i.getMaxPrecision(v.precision),Z!==v.precision&&me("WebGLProgram.getParameters:",v.precision,"not supported, using",Z,"instead."));let nt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,yt=nt!==void 0?nt.length:0,at=0;O.morphAttributes.position!==void 0&&(at=1),O.morphAttributes.normal!==void 0&&(at=2),O.morphAttributes.color!==void 0&&(at=3);let Gt,j,_t,Vt;if(et){let Ft=Es[et];Gt=Ft.vertexShader,j=Ft.fragmentShader}else{Gt=v.vertexShader,j=v.fragmentShader;let Ft=o.getVertexShaderStage(v),Le=o.getFragmentShaderStage(v);o.update(v,Ft,Le),_t=Ft.id,Vt=Le.id}let re=n.getRenderTarget(),bt=n.state.buffers.depth.getReversed(),qt=B.isInstancedMesh===!0,Xe=B.isBatchedMesh===!0,ae=!!v.map,se=!!v.matcap,ke=!!W,ct=ke&&W.isPMREMTexture===!0,Et=!!v.aoMap,Mt=!!v.lightMap,Wt=!!v.bumpMap&&v.wireframe===!1,Lt=!!v.normalMap,wt=!!v.displacementMap,Qt=!!v.emissiveMap,Ee=!!v.metalnessMap,ye=!!v.roughnessMap,He=v.anisotropy>0,k=v.clearcoat>0,rn=v.diffuseRoughness>0,Ie=v.dispersion>0,Qe=v.retroreflectivity>0,X=v.iridescence>0,dn=v.sheen>0,ce=v.transmission>0,ge=He&&!!v.anisotropyMap,R=k&&!!v.clearcoatMap,b=k&&!!v.clearcoatNormalMap,$=k&&!!v.clearcoatRoughnessMap,pt=rn&&!!v.diffuseRoughnessMap,ht=X&&!!v.iridescenceMap,Tt=X&&!!v.iridescenceThicknessMap,Ct=dn&&!!v.sheenColorMap,st=dn&&!!v.sheenRoughnessMap,ot=!!v.specularMap,Rt=!!v.specularColorMap,$t=!!v.specularIntensityMap,U=ce&&!!v.transmissionMap,it=ce&&!!v.thicknessMap,ut=!!v.gradientMap,xt=!!v.alphaMap,At=v.alphaTest>0,Ut=!!v.alphaHash,xe=!!v.extensions,mt=bs;v.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(mt=n.toneMapping);let St=ct?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Yt={shaderID:et,shaderType:v.type,shaderName:v.name,vertexShader:Gt,fragmentShader:j,defines:v.defines,customVertexShaderID:_t,customFragmentShaderID:Vt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Z,batching:Xe,batchingColor:Xe&&B._colorsTexture!==null,instancing:qt,instancingColor:qt&&B.instanceColor!==null,instancingMorph:qt&&B.morphTexture!==null,outputColorSpace:re===null?n.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:ze.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ae,matcap:se,envMap:ke,envMapMode:ke&&W.mapping,envMapPMREM:ct,envMapMaxLod:ct?St.length-1:null,envMapSize:ct?St[0].width:null,aoMap:Et,lightMap:Mt,bumpMap:Wt,normalMap:Lt,displacementMap:wt,emissiveMap:Qt,normalMapObjectSpace:Lt&&v.normalMapType===l0,normalMapTangentSpace:Lt&&v.normalMapType===Yh,packedNormalMap:Lt&&v.normalMapType===Yh&&l3(v.normalMap.format),metalnessMap:Ee,roughnessMap:ye,anisotropy:He,anisotropyMap:ge,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:$,diffuseRoughness:rn,diffuseRoughnessMap:pt,dispersion:Ie,retroreflection:Qe,iridescence:X,iridescenceMap:ht,iridescenceThicknessMap:Tt,sheen:dn,sheenColorMap:Ct,sheenRoughnessMap:st,specularMap:ot,specularColorMap:Rt,specularIntensityMap:$t,transmission:ce,transmissionMap:U,thicknessMap:it,gradientMap:ut,opaque:v.transparent===!1&&v.blending===$a&&v.alphaToCoverage===!1,alphaMap:xt,alphaTest:At,alphaHash:Ut,combine:v.combine,mapUv:ae&&f(v.map.channel),aoMapUv:Et&&f(v.aoMap.channel),lightMapUv:Mt&&f(v.lightMap.channel),bumpMapUv:Wt&&f(v.bumpMap.channel),normalMapUv:Lt&&f(v.normalMap.channel),displacementMapUv:wt&&f(v.displacementMap.channel),emissiveMapUv:Qt&&f(v.emissiveMap.channel),metalnessMapUv:Ee&&f(v.metalnessMap.channel),roughnessMapUv:ye&&f(v.roughnessMap.channel),anisotropyMapUv:ge&&f(v.anisotropyMap.channel),clearcoatMapUv:R&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:st&&f(v.sheenRoughnessMap.channel),specularMapUv:ot&&f(v.specularMap.channel),specularColorMapUv:Rt&&f(v.specularColorMap.channel),specularIntensityMapUv:$t&&f(v.specularIntensityMap.channel),transmissionMapUv:U&&f(v.transmissionMap.channel),thicknessMapUv:it&&f(v.thicknessMap.channel),alphaMapUv:xt&&f(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Lt||He),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!O.attributes.uv&&(ae||xt),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&Lt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:bt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:at,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:mt,decodeVideoTexture:ae&&v.map.isVideoTexture===!0&&ze.getTransfer(v.map.colorSpace)===Ye,decodeVideoTextureEmissive:Qt&&v.emissiveMap.isVideoTexture===!0&&ze.getTransfer(v.emissiveMap.colorSpace)===Ye,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===On,flipSided:v.side===si,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:xe&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&v.extensions.multiDraw===!0||Xe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function y(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)S.push(L),S.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(m(S,v),p(S,v)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function p(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){let S=u[v.type],L;if(S){let C=Es[S];L=Ks.clone(C.uniforms)}else L=v.uniforms;return L}function _(v,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new a3(n,S,v,s),c.push(L),h.set(S,L)),L}function M(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:x,acquireProgram:_,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:w}}function h3(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function d3(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function q0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function $0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,y,m,p){let x=n[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:p},n[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=g,x.materialVariant=a(u),x.groupOrder=y,x.renderOrder=u.renderOrder,x.z=m,x.group=p),t++,x}function l(u,f,g,y,m,p,x){x.reversedDepth===!0&&(m=-m);let _=o(u,f,g,y,m,p);g.transmission>0?i.push(_):g.transparent===!0?s.push(_):e.push(_)}function c(u,f,g,y,m,p){let x=o(u,f,g,y,m,p);g.transmission>0?i.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,f){e.length>1&&e.sort(u||d3),i.length>1&&i.sort(f||q0),s.length>1&&s.sort(f||q0)}function d(){for(let u=t,f=n.length;u<f;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function f3(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new $0,n.set(i,[a])):s>=r.length?(a=new $0,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function u3(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new jt};break;case"SpotLight":e={position:new I,direction:new I,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function p3(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var m3=0;function g3(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function x3(n){let t=new u3,e=p3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new Be,a=new Be;function o(c){let h=0,d=0,u=0,f=0,g=0,y=0,m=0,p=0,x=0,_=0,M=0,T=0,w=0,v=0,S=0,L=0;c.sort(g3);for(let B=0,G=c.length;B<G;B++){let P=c[B],O=P.color,V=P.intensity,Y=P.distance,W=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===_r?W=P.shadow.map.texture:W=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=O.r*V,d+=O.g*V,u+=O.b*V;else if(P.isSunLight){let et=t.get(P);if(et.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,nt=e.get(P);nt.shadowIntensity=Z.intensity,nt.shadowBias=Z.bias,nt.shadowNormalBias=Z.normalBias,nt.shadowRadius=Z.radius,nt.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[g]=nt,i.sunShadowMap[g]=W;let yt=Z.getViewportCount();for(let at=0;at<yt;at++)i.sunShadowMatrix[y+at]=Z.getMatrix(at),i.sunShadowCascade[y+at]=Z._cascadeData[at];y+=yt,g++}i.sun[f]=et,f++}else if(P.isDirectionalLight){let et=t.get(P);if(et.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,nt=e.get(P);nt.shadowIntensity=Z.intensity,nt.shadowBias=Z.bias,nt.shadowNormalBias=Z.normalBias,nt.shadowRadius=Z.radius,nt.shadowMapSize=Z.mapSize,i.directionalShadow[m]=nt,i.directionalShadowMap[m]=W,i.directionalShadowMatrix[m]=P.shadow.matrix,T++}i.directional[m]=et,m++}else if(P.isSpotLight){let et=t.get(P);et.position.setFromMatrixPosition(P.matrixWorld),et.color.copy(O).multiplyScalar(V),et.distance=Y,et.coneCos=Math.cos(P.angle),et.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),et.decay=P.decay,i.spot[x]=et;let Z=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,Z.updateMatrices(P),P.castShadow&&L++),i.spotLightMatrix[x]=Z.matrix,P.castShadow){let nt=e.get(P);nt.shadowIntensity=Z.intensity,nt.shadowBias=Z.bias,nt.shadowNormalBias=Z.normalBias,nt.shadowRadius=Z.radius,nt.shadowMapSize=Z.mapSize,i.spotShadow[x]=nt,i.spotShadowMap[x]=W,v++}x++}else if(P.isRectAreaLight){let et=t.get(P);et.color.copy(O).multiplyScalar(V),et.halfWidth.set(P.width*.5,0,0),et.halfHeight.set(0,P.height*.5,0),i.rectArea[_]=et,_++}else if(P.isPointLight){let et=t.get(P);if(et.color.copy(P.color).multiplyScalar(P.intensity),et.distance=P.distance,et.decay=P.decay,P.castShadow){let Z=P.shadow,nt=e.get(P);nt.shadowIntensity=Z.intensity,nt.shadowBias=Z.bias,nt.shadowNormalBias=Z.normalBias,nt.shadowRadius=Z.radius,nt.shadowMapSize=Z.mapSize,nt.shadowCameraNear=Z.camera.near,nt.shadowCameraFar=Z.camera.far,i.pointShadow[p]=nt,i.pointShadowMap[p]=W,i.pointShadowMatrix[p]=P.shadow.matrix,w++}i.point[p]=et,p++}else if(P.isHemisphereLight){let et=t.get(P);et.skyColor.copy(P.color).multiplyScalar(V),et.groundColor.copy(P.groundColor).multiplyScalar(V),i.hemi[M]=et,M++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=zt.LTC_FLOAT_1,i.rectAreaLTC2=zt.LTC_FLOAT_2):(i.rectAreaLTC1=zt.LTC_HALF_1,i.rectAreaLTC2=zt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==x||C.rectAreaLength!==_||C.hemiLength!==M||C.numSunShadows!==g||C.numDirectionalShadows!==T||C.numPointShadows!==w||C.numSpotShadows!==v||C.numSpotMaps!==S)&&(i.sun.length=f,i.directional.length=m,i.spot.length=x,i.rectArea.length=_,i.point.length=p,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,C.sunLength=f,C.directionalLength=m,C.pointLength=p,C.spotLength=x,C.rectAreaLength=_,C.hemiLength=M,C.numSunShadows=g,C.numDirectionalShadows=T,C.numPointShadows=w,C.numSpotShadows=v,C.numSpotMaps=S,i.version=m3++)}function l(c,h){let d=0,u=0,f=0,g=0,y=0,m=0,p=h.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){let M=c[x];if(M.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),d++}else if(M.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),u++}else if(M.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function Y0(n){let t=new x3(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function v3(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Y0(n),t.set(s,[o])):r>=a.length?(o=new Y0(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var y3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_3=`uniform sampler2D shadow_pass;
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
}`,M3=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],w3=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Z0=new Be,Al=new I,jf=new I;function S3(n,t,e){let i=new dr,s=new lt,r=new lt,a=new ln,o=new Jc,l=new Qc,c={},h=e.maxTextureSize,d={[vr]:si,[si]:vr,[On]:On},u=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:y3,fragmentShader:_3}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ce;g.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ue(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wr;let p=this.type;this.render=function(w,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===kp&&(me("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wr);let L=n.getRenderTarget(),C=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),G=n.state;G.setBlending($s),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let P=p!==this.type;P&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(V=>V.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,V=w.length;O<V;O++){let Y=w[O],W=Y.shadow;if(W===void 0){me("WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let et=W.getFrameExtents();s.multiply(et),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,W.mapSize.y=r.y));let Z=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Z,W.map===null||P===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===qa){if(Y.isPointLight){me("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new gn(s.x,s.y,{format:_r,type:ri,minFilter:ei,magFilter:ei,generateMipmaps:!1}),W.map.texture.name=Y.name+".shadowMap",W.map.depthTexture=new Hs(s.x,s.y,mi),W.map.depthTexture.name=Y.name+".shadowMapDepth",W.map.depthTexture.format=vs,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=mn,W.map.depthTexture.magFilter=mn}else Y.isPointLight?(W.map=new Cl(s.x),W.map.depthTexture=new qo(s.x,is)):(W.map=new gn(s.x,s.y),W.map.depthTexture=new Hs(s.x,s.y,is)),W.map.depthTexture.name=Y.name+".shadowMap",W.map.depthTexture.format=vs,this.type===Wr?(W.map.depthTexture.compareFunction=Z?Bf:Of,W.map.depthTexture.minFilter=ei,W.map.depthTexture.magFilter=ei):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=mn,W.map.depthTexture.magFilter=mn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let nt=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Y.isPointLight!==!0&&W.updateMatrices(Y,S);let yt=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:S.layers;for(let at=0;at<nt;at++){let Gt=W.getCamera(at);if(Y.isPointLight){let j=W.camera,_t=W.matrix,Vt=Y.distance||j.far;Vt!==j.far&&(j.far=Vt,j.updateProjectionMatrix()),Al.setFromMatrixPosition(Y.matrixWorld),j.position.copy(Al),jf.copy(j.position),jf.add(M3[at]),j.up.copy(w3[at]),j.lookAt(jf),j.updateMatrixWorld(),_t.makeTranslation(-Al.x,-Al.y,-Al.z),Z0.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Z0,j.coordinateSystem,j.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,at),n.clear();else{at===0&&(n.setRenderTarget(W.map),n.clear());let j=W.getViewport(at);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),G.viewport(a)}i=W.getFrustum(at),M(v,S,Gt,Y,yt,this.type)}W.isPointLightShadow!==!0&&this.type===qa&&x(W,S),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(L,C,B)};function x(w,v){let S=t.update(y);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new gn(s.x,s.y,{format:_r,type:ri}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(v,null,S,u,y,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(v,null,S,f,y,null)}function _(w,v,S,L){let C=null,B=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(B!==void 0)C=B;else if(C=S.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let G=C.uuid,P=v.uuid,O=c[G];O===void 0&&(O={},c[G]=O);let V=O[P];V===void 0&&(V=C.clone(),O[P]=V,v.addEventListener("dispose",T)),C=V}if(C.visible=v.visible,C.wireframe=v.wireframe,L===qa?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:d[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let G=n.properties.get(C);G.light=S}return C}function M(w,v,S,L,C,B){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&B===qa)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let O=t.update(w),V=w.material;if(Array.isArray(V)){let Y=O.groups;for(let W=0,et=Y.length;W<et;W++){let Z=Y[W],nt=V[Z.materialIndex];if(nt&&nt.visible){let yt=_(w,nt,L,B);w.onBeforeShadow(n,w,v,S,O,yt,Z),n.renderBufferDirect(S,null,O,yt,w,Z),w.onAfterShadow(n,w,v,S,O,yt,Z)}}}else if(V.visible){let Y=_(w,V,L,B);w.onBeforeShadow(n,w,v,S,O,Y,null),n.renderBufferDirect(S,null,O,Y,w,null),w.onAfterShadow(n,w,v,S,O,Y,null)}}let P=w.children;for(let O=0,V=P.length;O<V;O++)M(P[O],v,S,L,C,B)}function T(w){w.target.removeEventListener("dispose",T);for(let S in c){let L=c[S],C=w.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function b3(n,t){function e(){let U=!1,it=new ln,ut=null,xt=new ln(0,0,0,0);return{setMask:function(At){ut!==At&&!U&&(n.colorMask(At,At,At,At),ut=At)},setLocked:function(At){U=At},setClear:function(At,Ut,xe,mt,St){St===!0&&(At*=mt,Ut*=mt,xe*=mt),it.set(At,Ut,xe,mt),xt.equals(it)===!1&&(n.clearColor(At,Ut,xe,mt),xt.copy(it))},reset:function(){U=!1,ut=null,xt.set(-1,0,0,0)}}}function i(){let U=!1,it=!1,ut=null,xt=null,At=null;return{setReversed:function(Ut){if(it!==Ut){let xe=t.get("EXT_clip_control");Ut?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),it=Ut;let mt=At;At=null,this.setClear(mt)}},getReversed:function(){return it},setTest:function(Ut){Ut?bt(n.DEPTH_TEST):qt(n.DEPTH_TEST)},setMask:function(Ut){ut!==Ut&&!U&&(n.depthMask(Ut),ut=Ut)},setFunc:function(Ut){if(it&&(Ut=y0[Ut]),xt!==Ut){switch(Ut){case Rc:n.depthFunc(n.NEVER);break;case Pc:n.depthFunc(n.ALWAYS);break;case Ic:n.depthFunc(n.LESS);break;case Ia:n.depthFunc(n.LEQUAL);break;case Lc:n.depthFunc(n.EQUAL);break;case Dc:n.depthFunc(n.GEQUAL);break;case Nc:n.depthFunc(n.GREATER);break;case Uc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xt=Ut}},setLocked:function(Ut){U=Ut},setClear:function(Ut){At!==Ut&&(At=Ut,it&&(Ut=1-Ut),n.clearDepth(Ut))},reset:function(){U=!1,ut=null,xt=null,At=null,it=!1}}}function s(){let U=!1,it=null,ut=null,xt=null,At=null,Ut=null,xe=null,mt=null,St=null;return{setTest:function(Yt){U||(Yt?bt(n.STENCIL_TEST):qt(n.STENCIL_TEST))},setMask:function(Yt){it!==Yt&&!U&&(n.stencilMask(Yt),it=Yt)},setFunc:function(Yt,Ft,Le){(ut!==Yt||xt!==Ft||At!==Le)&&(n.stencilFunc(Yt,Ft,Le),ut=Yt,xt=Ft,At=Le)},setOp:function(Yt,Ft,Le){(Ut!==Yt||xe!==Ft||mt!==Le)&&(n.stencilOp(Yt,Ft,Le),Ut=Yt,xe=Ft,mt=Le)},setLocked:function(Yt){U=Yt},setClear:function(Yt){St!==Yt&&(n.clearStencil(Yt),St=Yt)},reset:function(){U=!1,it=null,ut=null,xt=null,At=null,Ut=null,xe=null,mt=null,St=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],y=null,m=!1,p=null,x=null,_=null,M=null,T=null,w=null,v=null,S=new jt(0,0,0),L=0,C=!1,B=null,G=null,P=null,O=null,V=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,et=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(Z)[1]),W=et>=1):Z.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),W=et>=2);let nt=null,yt={},at=n.getParameter(n.SCISSOR_BOX),Gt=n.getParameter(n.VIEWPORT),j=new ln().fromArray(at),_t=new ln().fromArray(Gt);function Vt(U,it,ut,xt){let At=new Uint8Array(4),Ut=n.createTexture();n.bindTexture(U,Ut),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let xe=0;xe<ut;xe++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(it,0,n.RGBA,1,1,xt,0,n.RGBA,n.UNSIGNED_BYTE,At):n.texImage2D(it+xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,At);return Ut}let re={};re[n.TEXTURE_2D]=Vt(n.TEXTURE_2D,n.TEXTURE_2D,1),re[n.TEXTURE_CUBE_MAP]=Vt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[n.TEXTURE_2D_ARRAY]=Vt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),re[n.TEXTURE_3D]=Vt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(n.DEPTH_TEST),a.setFunc(Ia),Lt(!1),wt(Tf),bt(n.CULL_FACE),Mt($s);function bt(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function qt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function Xe(U,it){return U===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===it&&u[n.READ_FRAMEBUFFER]===it?!1:(n.bindFramebuffer(n.FRAMEBUFFER,it),u[n.DRAW_FRAMEBUFFER]=it,u[n.READ_FRAMEBUFFER]=it,!0):u[U]===it?!1:(n.bindFramebuffer(U,it),u[U]=it,!0)}function ae(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),u[U]||null}function se(U,it){let ut=g,xt=!1;if(U){ut=f.get(it),ut===void 0&&(ut=[],f.set(it,ut));let At=U.textures;if(ut.length!==At.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let Ut=0,xe=At.length;Ut<xe;Ut++)ut[Ut]=n.COLOR_ATTACHMENT0+Ut;ut.length=At.length,xt=!0}}else ut[0]!==n.BACK&&(ut[0]=n.BACK,xt=!0);xt&&n.drawBuffers(ut)}function ke(U){return y!==U?(n.useProgram(U),y=U,!0):!1}let ct={[qr]:n.FUNC_ADD,[Gp]:n.FUNC_SUBTRACT,[Vp]:n.FUNC_REVERSE_SUBTRACT};ct[Hp]=n.MIN,ct[Wp]=n.MAX;let Et={[Xp]:n.ZERO,[qp]:n.ONE,[$p]:n.SRC_COLOR,[Cf]:n.SRC_ALPHA,[Qp]:n.SRC_ALPHA_SATURATE,[jp]:n.DST_COLOR,[Zp]:n.DST_ALPHA,[Yp]:n.ONE_MINUS_SRC_COLOR,[Rf]:n.ONE_MINUS_SRC_ALPHA,[Jp]:n.ONE_MINUS_DST_COLOR,[Kp]:n.ONE_MINUS_DST_ALPHA,[t0]:n.CONSTANT_COLOR,[e0]:n.ONE_MINUS_CONSTANT_COLOR,[n0]:n.CONSTANT_ALPHA,[i0]:n.ONE_MINUS_CONSTANT_ALPHA};function Mt(U,it,ut,xt,At,Ut,xe,mt,St,Yt){if(U===$s){m===!0&&(qt(n.BLEND),m=!1);return}if(m===!1&&(bt(n.BLEND),m=!0),U!==zp){if(U!==p||Yt!==C){if((x!==qr||T!==qr)&&(n.blendEquation(n.FUNC_ADD),x=qr,T=qr),Yt)switch(U){case $a:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xr:n.blendFunc(n.ONE,n.ONE);break;case Af:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ef:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ve("WebGLState: Invalid blending: ",U);break}else switch(U){case $a:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Af:ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ef:ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ve("WebGLState: Invalid blending: ",U);break}_=null,M=null,w=null,v=null,S.set(0,0,0),L=0,p=U,C=Yt}return}At=At||it,Ut=Ut||ut,xe=xe||xt,(it!==x||At!==T)&&(n.blendEquationSeparate(ct[it],ct[At]),x=it,T=At),(ut!==_||xt!==M||Ut!==w||xe!==v)&&(n.blendFuncSeparate(Et[ut],Et[xt],Et[Ut],Et[xe]),_=ut,M=xt,w=Ut,v=xe),(mt.equals(S)===!1||St!==L)&&(n.blendColor(mt.r,mt.g,mt.b,St),S.copy(mt),L=St),p=U,C=!1}function Wt(U,it){U.side===On?qt(n.CULL_FACE):bt(n.CULL_FACE);let ut=U.side===si;it&&(ut=!ut),Lt(ut),U.blending===$a&&U.transparent===!1?Mt($s):Mt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let xt=U.stencilWrite;o.setTest(xt),xt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ee(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?bt(n.SAMPLE_ALPHA_TO_COVERAGE):qt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(U){B!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),B=U)}function wt(U){U!==Op?(bt(n.CULL_FACE),U!==G&&(U===Tf?n.cullFace(n.BACK):U===Bp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qt(n.CULL_FACE),G=U}function Qt(U){U!==P&&(W&&n.lineWidth(U),P=U)}function Ee(U,it,ut){U?(bt(n.POLYGON_OFFSET_FILL),(O!==it||V!==ut)&&(O=it,V=ut,a.getReversed()&&(it=-it,ut=-ut),n.polygonOffset(it,ut))):qt(n.POLYGON_OFFSET_FILL)}function ye(U){U?bt(n.SCISSOR_TEST):qt(n.SCISSOR_TEST)}function He(U){U===void 0&&(U=n.TEXTURE0+Y-1),nt!==U&&(n.activeTexture(U),nt=U)}function k(U,it,ut){ut===void 0&&(nt===null?ut=n.TEXTURE0+Y-1:ut=nt);let xt=yt[ut];xt===void 0&&(xt={type:void 0,texture:void 0},yt[ut]=xt),(xt.type!==U||xt.texture!==it)&&(nt!==ut&&(n.activeTexture(ut),nt=ut),n.bindTexture(U,it||re[U]),xt.type=U,xt.texture=it)}function rn(){let U=yt[nt];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ie(){try{n.compressedTexImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function Qe(){try{n.compressedTexImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function X(){try{n.texSubImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function dn(){try{n.texSubImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function ce(){try{n.compressedTexSubImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function ge(){try{n.compressedTexSubImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function R(){try{n.texStorage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function b(){try{n.texStorage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function $(){try{n.texImage2D(...arguments)}catch(U){ve("WebGLState:",U)}}function pt(){try{n.texImage3D(...arguments)}catch(U){ve("WebGLState:",U)}}function ht(U){return d[U]!==void 0?d[U]:n.getParameter(U)}function Tt(U,it){d[U]!==it&&(n.pixelStorei(U,it),d[U]=it)}function Ct(U){j.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),j.copy(U))}function st(U){_t.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),_t.copy(U))}function ot(U,it){let ut=c.get(it);ut===void 0&&(ut=new WeakMap,c.set(it,ut));let xt=ut.get(U);xt===void 0&&(xt=n.getUniformBlockIndex(it,U.name),n.uniformBlockBinding(it,xt,xt),ut.set(U,xt))}function Rt(U,it,ut){let At=c.get(it).get(U);l[At]!==ut&&(n.bindBufferBase(n.UNIFORM_BUFFER,At,ut),l[At]=ut)}function $t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},nt=null,yt={},u={},l={},f=new WeakMap,g=[],y=null,m=!1,p=null,x=null,_=null,M=null,T=null,w=null,v=null,S=new jt(0,0,0),L=0,C=!1,B=null,G=null,P=null,O=null,V=null,j.set(0,0,n.canvas.width,n.canvas.height),_t.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:qt,bindFramebuffer:Xe,getBoundFramebuffer:ae,drawBuffers:se,useProgram:ke,setBlending:Mt,setMaterial:Wt,setFlipSided:Lt,setCullFace:wt,setLineWidth:Qt,setPolygonOffset:Ee,setScissorTest:ye,activeTexture:He,bindTexture:k,unbindTexture:rn,compressedTexImage2D:Ie,compressedTexImage3D:Qe,texImage2D:$,texImage3D:pt,pixelStorei:Tt,getParameter:ht,updateUBOMapping:ot,uniformBlockBinding:Rt,texStorage2D:R,texStorage3D:b,texSubImage2D:X,texSubImage3D:dn,compressedTexSubImage2D:ce,compressedTexSubImage3D:ge,scissor:Ct,viewport:st,reset:$t}}function T3(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,y=new FinalizationRegistry(R=>g.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,b){return m?new OffscreenCanvas(R,b):Fo("canvas")}function x(R,b,$){let pt=1,ht=ge(R);if((ht.width>$||ht.height>$)&&(pt=$/Math.max(ht.width,ht.height)),pt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Tt=Math.floor(pt*ht.width),Ct=Math.floor(pt*ht.height);u===void 0&&(u=p(Tt,Ct));let st=b?p(Tt,Ct):u;return st.width=Tt,st.height=Ct,st.getContext("2d").drawImage(R,0,0,Tt,Ct),me("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+Tt+"x"+Ct+")."),st}else return"data"in R&&me("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),R;return R}function _(R){return R.type===mi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){n.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(R,b,$,pt,ht,Tt=!1){if(R!==null){if(n[R]!==void 0)return n[R];me("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Ct;pt&&(Ct=t.get("EXT_texture_norm16"),Ct||me("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=b;if(b===n.RED&&($===n.FLOAT&&(st=n.R32F),$===n.HALF_FLOAT&&(st=n.R16F),$===n.UNSIGNED_BYTE&&(st=n.R8),$===n.UNSIGNED_SHORT&&Ct&&(st=Ct.R16_EXT),$===n.SHORT&&Ct&&(st=Ct.R16_SNORM_EXT)),b===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(st=n.R8UI),$===n.UNSIGNED_SHORT&&(st=n.R16UI),$===n.UNSIGNED_INT&&(st=n.R32UI),$===n.BYTE&&(st=n.R8I),$===n.SHORT&&(st=n.R16I),$===n.INT&&(st=n.R32I)),b===n.RG&&($===n.FLOAT&&(st=n.RG32F),$===n.HALF_FLOAT&&(st=n.RG16F),$===n.UNSIGNED_BYTE&&(st=n.RG8),$===n.UNSIGNED_SHORT&&Ct&&(st=Ct.RG16_EXT),$===n.SHORT&&Ct&&(st=Ct.RG16_SNORM_EXT)),b===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(st=n.RG8UI),$===n.UNSIGNED_SHORT&&(st=n.RG16UI),$===n.UNSIGNED_INT&&(st=n.RG32UI),$===n.BYTE&&(st=n.RG8I),$===n.SHORT&&(st=n.RG16I),$===n.INT&&(st=n.RG32I)),b===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(st=n.RGB8UI),$===n.UNSIGNED_SHORT&&(st=n.RGB16UI),$===n.UNSIGNED_INT&&(st=n.RGB32UI),$===n.BYTE&&(st=n.RGB8I),$===n.SHORT&&(st=n.RGB16I),$===n.INT&&(st=n.RGB32I)),b===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(st=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(st=n.RGBA16UI),$===n.UNSIGNED_INT&&(st=n.RGBA32UI),$===n.BYTE&&(st=n.RGBA8I),$===n.SHORT&&(st=n.RGBA16I),$===n.INT&&(st=n.RGBA32I)),b===n.RGB&&($===n.UNSIGNED_SHORT&&Ct&&(st=Ct.RGB16_EXT),$===n.SHORT&&Ct&&(st=Ct.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(st=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(st=n.R11F_G11F_B10F)),b===n.RGBA){let ot=Tt?Uo:ze.getTransfer(ht);$===n.FLOAT&&(st=n.RGBA32F),$===n.HALF_FLOAT&&(st=n.RGBA16F),$===n.UNSIGNED_BYTE&&(st=ot===Ye?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&Ct&&(st=Ct.RGBA16_EXT),$===n.SHORT&&Ct&&(st=Ct.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(st=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(st=n.RGB5_A1)}return(st===n.R16F||st===n.R32F||st===n.RG16F||st===n.RG32F||st===n.RGBA16F||st===n.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function v(R,b){let $;return R?b===null||b===is||b===Zr?$=n.DEPTH24_STENCIL8:b===mi?$=n.DEPTH32F_STENCIL8:b===Ya&&($=n.DEPTH24_STENCIL8,me("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===is||b===Zr?$=n.DEPTH_COMPONENT24:b===mi?$=n.DEPTH_COMPONENT32F:b===Ya&&($=n.DEPTH_COMPONENT16),$}function S(R,b){return _(R)===!0||R.isFramebufferTexture&&R.minFilter!==mn&&R.minFilter!==ei?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function L(R){let b=new WeakRef(R);i.get(R).__ref=b,g.add(b),y.register(R,b,b)}function C(R){let b=i.get(R).__ref;b!==void 0&&(g.delete(b),y.unregister(b))}function B(R){P(R.target)}function G(R){O(R.target)}function P(R){R.removeEventListener("dispose",B),C(R),Y(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function O(R){R.removeEventListener("dispose",G),C(R),et(R)}function V(){for(let R of g){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?O(b):P(b))}g.clear(),d.clear()}function Y(R){let b=i.get(R);if(b.__webglInit===void 0)return;let $=R.source,pt=f.get($);if(pt){let ht=pt[b.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&W(R),Object.keys(pt).length===0&&f.delete($)}i.remove(R)}function W(R){let b=i.get(R);n.deleteTexture(b.__webglTexture);let $=R.source,pt=f.get($);delete pt[b.__cacheKey],a.memory.textures--}function et(R){let b=i.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let $=R.depthTexture;if($&&$.renderTarget===R&&P($),R.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(b.__webglFramebuffer[ht]))for(let Tt=0;Tt<b.__webglFramebuffer[ht].length;Tt++)n.deleteFramebuffer(b.__webglFramebuffer[ht][Tt]);else n.deleteFramebuffer(b.__webglFramebuffer[ht]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[ht])}else{if(Array.isArray(b.__webglFramebuffer))for(let ht=0;ht<b.__webglFramebuffer.length;ht++)n.deleteFramebuffer(b.__webglFramebuffer[ht]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ht=0;ht<b.__webglColorRenderbuffer.length;ht++)b.__webglColorRenderbuffer[ht]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[ht]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let pt=R.textures;for(let ht=0,Tt=pt.length;ht<Tt;ht++){let Ct=i.get(pt[ht]);Ct.__webglTexture&&(n.deleteTexture(Ct.__webglTexture),a.memory.textures--),i.remove(pt[ht])}i.remove(R)}let Z=0;function nt(){Z=0}function yt(){return Z}function at(R){Z=R}function Gt(){let R=Z;return R>=s.maxTextures&&me("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,R}function j(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function _t(R,b){let $=i.get(R);if(R.isVideoTexture&&dn(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&$.__version!==R.version){let pt=R.image;if(pt===null)me("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)me("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt($,R,b);return}}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+b)}function Vt(R,b){let $=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){Mt($,R,b);return}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+b)}function re(R,b){let $=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){Mt($,R,b);return}e.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+b)}function bt(R,b){let $=i.get(R);if(R.version>0&&$.__version!==R.version){Wt($,R,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+b)}let qt={[Fc]:n.REPEAT,[gs]:n.CLAMP_TO_EDGE,[Oc]:n.MIRRORED_REPEAT},Xe={[mn]:n.NEAREST,[dh]:n.NEAREST_MIPMAP_NEAREST,[Lf]:n.NEAREST_MIPMAP_LINEAR,[ei]:n.LINEAR,[a0]:n.LINEAR_MIPMAP_NEAREST,[Yr]:n.LINEAR_MIPMAP_LINEAR},ae={[h0]:n.NEVER,[kf]:n.ALWAYS,[d0]:n.LESS,[Of]:n.LEQUAL,[f0]:n.EQUAL,[Bf]:n.GEQUAL,[u0]:n.GREATER,[p0]:n.NOTEQUAL};function se(R,b){let $=b.magFilter,pt=b.minFilter;if(b.type===mi&&b.format!==vs&&b.format!==Ts&&t.has("OES_texture_float_linear")===!1&&(($!==mn||pt!==mn&&pt!==dh)&&xs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=mn,pt=pt!==mn&&pt!==ei&&b.mipmaps.length>0?dh:mn),n.texParameteri(R,n.TEXTURE_WRAP_S,qt[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,qt[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,qt[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Xe[$]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Xe[pt]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ae[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===mn||b.minFilter!==Lf&&b.minFilter!==Yr||b.type===mi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ke(R,b){let $=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",B),L(b));let pt=b.source,ht=f.get(pt);ht===void 0&&(ht={},f.set(pt,ht));let Tt=j(b);if(Tt!==R.__cacheKey){ht[Tt]===void 0&&(ht[Tt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ht[Tt].usedTimes++;let Ct=ht[R.__cacheKey];Ct!==void 0&&(ht[R.__cacheKey].usedTimes--,Ct.usedTimes===0&&W(b)),R.__cacheKey=Tt,R.__webglTexture=ht[Tt].texture}return $}function ct(R,b,$){return Math.floor(Math.floor(R/$)/b)}function Et(R,b,$,pt){let Tt=R.updateRanges;if(Tt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,$,pt,b.data);else{Tt.sort(($t,U)=>$t.start-U.start);let Ct=0;for(let $t=1;$t<Tt.length;$t++){let U=Tt[Ct],it=Tt[$t],ut=U.start+U.count,xt=ct(it.start,b.width,4),At=ct(U.start,b.width,4);it.start<=ut+1&&xt===At&&ct(it.start+it.count-1,b.width,4)===xt?U.count=Math.max(U.count,it.start+it.count-U.start):(++Ct,Tt[Ct]=it)}Tt.length=Ct+1;let st=e.getParameter(n.UNPACK_ROW_LENGTH),ot=e.getParameter(n.UNPACK_SKIP_PIXELS),Rt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let $t=0,U=Tt.length;$t<U;$t++){let it=Tt[$t],ut=Math.floor(it.start/4),xt=Math.ceil(it.count/4),At=ut%b.width,Ut=Math.floor(ut/b.width),xe=xt,mt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,At),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(n.TEXTURE_2D,0,At,Ut,xe,mt,$,pt,b.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,st),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(n.UNPACK_SKIP_ROWS,Rt)}}function Mt(R,b,$){let pt=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(pt=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(pt=n.TEXTURE_3D);let ht=ke(R,b),Tt=b.source;e.bindTexture(pt,R.__webglTexture,n.TEXTURE0+$);let Ct=i.get(Tt);if(Tt.version!==Ct.__version||ht===!0){if(e.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let mt=ze.getPrimaries(ze.workingColorSpace),St=b.colorSpace===Zs?null:ze.getPrimaries(b.colorSpace),Yt=b.colorSpace===Zs||mt===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let ot=x(b.image,!1,s.maxTextureSize);ot=ce(b,ot);let Rt=r.convert(b.format,b.colorSpace),$t=r.convert(b.type),U=w(b.internalFormat,Rt,$t,b.normalized,b.colorSpace,b.isVideoTexture);se(pt,b);let it,ut=b.mipmaps,xt=b.isVideoTexture!==!0,At=Ct.__version===void 0||ht===!0,Ut=Tt.dataReady,xe=S(b,ot);if(b.isDepthTexture)U=v(b.format===Ts,b.type),At&&(xt?e.texStorage2D(n.TEXTURE_2D,1,U,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,U,ot.width,ot.height,0,Rt,$t,null));else if(b.isDataTexture)if(ut.length>0){xt&&At&&e.texStorage2D(n.TEXTURE_2D,xe,U,ut[0].width,ut[0].height);for(let mt=0,St=ut.length;mt<St;mt++)it=ut[mt],xt?Ut&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,it.width,it.height,Rt,$t,it.data):e.texImage2D(n.TEXTURE_2D,mt,U,it.width,it.height,0,Rt,$t,it.data);b.generateMipmaps=!1}else xt?(At&&e.texStorage2D(n.TEXTURE_2D,xe,U,ot.width,ot.height),Ut&&Et(b,ot,Rt,$t)):e.texImage2D(n.TEXTURE_2D,0,U,ot.width,ot.height,0,Rt,$t,ot.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){xt&&At&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xe,U,ut[0].width,ut[0].height,ot.depth);for(let mt=0,St=ut.length;mt<St;mt++)if(it=ut[mt],b.format!==ss)if(Rt!==null)if(xt){if(Ut)if(b.layerUpdates.size>0){let Yt=Zf(it.width,it.height,b.format,b.type);for(let Ft of b.layerUpdates){let Le=it.data.subarray(Ft*Yt/it.data.BYTES_PER_ELEMENT,(Ft+1)*Yt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,Ft,it.width,it.height,1,Rt,Le)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,it.width,it.height,ot.depth,Rt,it.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,mt,U,it.width,it.height,ot.depth,0,it.data,0,0);else me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,it.width,it.height,ot.depth,Rt,$t,it.data):e.texImage3D(n.TEXTURE_2D_ARRAY,mt,U,it.width,it.height,ot.depth,0,Rt,$t,it.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{xt&&At&&e.texStorage2D(n.TEXTURE_2D,xe,U,ut[0].width,ut[0].height);for(let mt=0,St=ut.length;mt<St;mt++)it=ut[mt],b.format!==ss?Rt!==null?xt?Ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,mt,0,0,it.width,it.height,Rt,it.data):e.compressedTexImage2D(n.TEXTURE_2D,mt,U,it.width,it.height,0,it.data):me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Ut&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,it.width,it.height,Rt,$t,it.data):e.texImage2D(n.TEXTURE_2D,mt,U,it.width,it.height,0,Rt,$t,it.data)}else if(b.isDataArrayTexture)if(xt){if(At&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xe,U,ot.width,ot.height,ot.depth),Ut)if(b.layerUpdates.size>0){let mt=Zf(ot.width,ot.height,b.format,b.type);for(let St of b.layerUpdates){let Yt=ot.data.subarray(St*mt/ot.data.BYTES_PER_ELEMENT,(St+1)*mt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,St,ot.width,ot.height,1,Rt,$t,Yt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Rt,$t,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,U,ot.width,ot.height,ot.depth,0,Rt,$t,ot.data);else if(b.isData3DTexture)xt?(At&&e.texStorage3D(n.TEXTURE_3D,xe,U,ot.width,ot.height,ot.depth),Ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Rt,$t,ot.data)):e.texImage3D(n.TEXTURE_3D,0,U,ot.width,ot.height,ot.depth,0,Rt,$t,ot.data);else if(b.isFramebufferTexture){if(At)if(xt)e.texStorage2D(n.TEXTURE_2D,xe,U,ot.width,ot.height);else{let mt=ot.width,St=ot.height;for(let Yt=0;Yt<xe;Yt++)e.texImage2D(n.TEXTURE_2D,Yt,U,mt,St,0,Rt,$t,null),mt>>=1,St>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let mt=n.canvas;if(mt.getAttribute("content")!=="drawable"&&mt.setAttribute("content","drawable"),ot.hasAttribute("drawable")||ot.setAttribute("drawable",""),ot.parentNode!==mt){mt.appendChild(ot),d.add(b),mt.onpaint=Le=>{let vn=Le.changedElements;for(let Wn of d)vn.includes(Wn.image)&&(Wn.needsUpdate=!0)},mt.requestPaint();return}let St;try{St=mt.getElementImageDefaultSize(ot)}catch(Le){if(Le.name!=="InvalidStateError")throw Le;mt.requestPaint();return}let Yt=Math.ceil(St.width),Ft=Math.ceil(St.height);if(Yt===0||Ft===0)return;(At||R.__width!==Yt||R.__height!==Ft)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Yt,Ft,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Yt,R.__height=Ft),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ot,{width:Yt,height:Ft}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ut.length>0){if(xt&&At){let mt=ge(ut[0]);e.texStorage2D(n.TEXTURE_2D,xe,U,mt.width,mt.height)}for(let mt=0,St=ut.length;mt<St;mt++)it=ut[mt],xt?Ut&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,Rt,$t,it):e.texImage2D(n.TEXTURE_2D,mt,U,Rt,$t,it);b.generateMipmaps=!1}else if(xt){if(At){let mt=ge(ot);e.texStorage2D(n.TEXTURE_2D,xe,U,mt.width,mt.height)}Ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Rt,$t,ot)}else e.texImage2D(n.TEXTURE_2D,0,U,Rt,$t,ot);_(b)&&b.mipmapsAutoUpdate===!0&&M(pt),Ct.__version=Tt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Wt(R,b,$){if(b.image.length!==6)return;let pt=ke(R,b),ht=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+$);let Tt=i.get(ht);if(ht.version!==Tt.__version||pt===!0){e.activeTexture(n.TEXTURE0+$);let Ct=ze.getPrimaries(ze.workingColorSpace),st=b.colorSpace===Zs?null:ze.getPrimaries(b.colorSpace),ot=b.colorSpace===Zs||Ct===st?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Rt=b.isCompressedTexture||b.image[0].isCompressedTexture,$t=b.image[0]&&b.image[0].isDataTexture,U=[];for(let Ft=0;Ft<6;Ft++)!Rt&&!$t?U[Ft]=x(b.image[Ft],!0,s.maxCubemapSize):U[Ft]=$t?b.image[Ft].image:b.image[Ft],U[Ft]=ce(b,U[Ft]);let it=U[0],ut=r.convert(b.format,b.colorSpace),xt=r.convert(b.type),At=w(b.internalFormat,ut,xt,b.normalized,b.colorSpace),Ut=b.isVideoTexture!==!0,xe=Tt.__version===void 0||pt===!0,mt=ht.dataReady,St=S(b,it);se(n.TEXTURE_CUBE_MAP,b);let Yt;if(b.isDepthTexture){if(At=v(b.format===Ts,b.type),xe)if(Ut)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,At,it.width,it.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,At,it.width,it.height,0,ut,xt,null)}else if(Rt){Ut&&xe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,St,At,it.width,it.height);for(let Ft=0;Ft<6;Ft++){Yt=U[Ft].mipmaps;for(let Le=0;Le<Yt.length;Le++){let vn=Yt[Le];b.format!==ss?ut!==null?Ut?mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Le,0,0,vn.width,vn.height,ut,vn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Le,At,vn.width,vn.height,0,vn.data):me("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Le,0,0,vn.width,vn.height,ut,xt,vn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Le,At,vn.width,vn.height,0,ut,xt,vn.data)}}}else{if(Yt=b.mipmaps,Ut&&xe){Yt.length>0&&St++;let Ft=ge(U[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,St,At,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if($t){Ut?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,U[Ft].width,U[Ft].height,ut,xt,U[Ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,At,U[Ft].width,U[Ft].height,0,ut,xt,U[Ft].data);for(let Le=0;Le<Yt.length;Le++){let Wn=Yt[Le].image[Ft].image;Ut?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Le+1,0,0,Wn.width,Wn.height,ut,xt,Wn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Le+1,At,Wn.width,Wn.height,0,ut,xt,Wn.data)}}else{Ut?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,ut,xt,U[Ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,At,ut,xt,U[Ft]);for(let Le=0;Le<Yt.length;Le++){let vn=Yt[Le];Ut?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Le+1,0,0,ut,xt,vn.image[Ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,Le+1,At,ut,xt,vn.image[Ft])}}}_(b)&&b.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Tt.__version=ht.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Lt(R,b,$,pt,ht,Tt){let Ct=r.convert($.format,$.colorSpace),st=r.convert($.type),ot=w($.internalFormat,Ct,st,$.normalized,$.colorSpace),Rt=i.get(b),$t=i.get($);if($t.__renderTarget=b,!Rt.__hasExternalTextures){let U=Math.max(1,b.width>>Tt),it=Math.max(1,b.height>>Tt);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,Tt,ot,U,it,b.depth,0,Ct,st,null):e.texImage2D(ht,Tt,ot,U,it,0,Ct,st,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),X(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,ht,$t.__webglTexture,0,Qe(b)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pt,ht,$t.__webglTexture,Tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function wt(R,b,$){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){let pt=b.depthTexture,ht=pt&&pt.isDepthTexture?pt.type:null,Tt=v(b.stencilBuffer,ht),Ct=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;X(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe(b),Tt,b.width,b.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe(b),Tt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Tt,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,R)}else{let pt=b.textures;for(let ht=0;ht<pt.length;ht++){let Tt=pt[ht],Ct=r.convert(Tt.format,Tt.colorSpace),st=r.convert(Tt.type),ot=w(Tt.internalFormat,Ct,st,Tt.normalized,Tt.colorSpace);X(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe(b),ot,b.width,b.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe(b),ot,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ot,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Qt(R,b,$){let pt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=i.get(b.depthTexture);ht.__renderTarget=b;let Tt=pt?b.depthTexture.image[0]:b.depthTexture.image;(!ht.__webglTexture||Tt.width!==b.width||Tt.height!==b.height)&&(Tt.width=b.width,Tt.height=b.height,b.depthTexture.needsUpdate=!0),pt?bt(b.depthTexture,0):_t(b.depthTexture,0);let Ct=ht.__webglTexture,st=Qe(b),ot=pt?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,Rt=b.depthTexture.format===Ts?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===vs)X(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Rt,ot,Ct,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,Rt,ot,Ct,0);else if(b.depthTexture.format===Ts)X(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Rt,ot,Ct,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,Rt,ot,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ee(R){let b=i.get(R),$=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let pt=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),pt){let ht=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,pt.removeEventListener("dispose",ht)};pt.addEventListener("dispose",ht),b.__depthDisposeCallback=ht}b.__boundDepthTexture=pt}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if($)for(let pt=0;pt<6;pt++)Qt(b.__webglFramebuffer[pt],R,pt);else R.texture.mipmaps.length>0?Qt(b.__webglFramebuffer[0],R,0):Qt(b.__webglFramebuffer,R,0);else if($){b.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[pt]),b.__webglDepthbuffer[pt]===void 0)b.__webglDepthbuffer[pt]=n.createRenderbuffer(),wt(b.__webglDepthbuffer[pt],R,!1);else{let ht=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=b.__webglDepthbuffer[pt];n.bindRenderbuffer(n.RENDERBUFFER,Tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,Tt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),wt(b.__webglDepthbuffer,R,!1);else{let ht=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,Tt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(R,b,$){let pt=i.get(R);b!==void 0&&Lt(pt.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&Ee(R)}function He(R){let b=R.texture,$=i.get(R),pt=i.get(b);R.addEventListener("dispose",G),L(R);let ht=R.textures,Tt=R.isWebGLCubeRenderTarget===!0,Ct=ht.length>1;if(Ct||(pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture()),pt.__version=b.version,a.memory.textures++),Tt){$.__webglFramebuffer=[];for(let st=0;st<6;st++)if(b.mipmaps.length>0){$.__webglFramebuffer[st]=[];for(let ot=0;ot<b.mipmaps.length;ot++)$.__webglFramebuffer[st][ot]=n.createFramebuffer()}else $.__webglFramebuffer[st]=n.createFramebuffer()}else{if(b.mipmaps.length>0){$.__webglFramebuffer=[];for(let st=0;st<b.mipmaps.length;st++)$.__webglFramebuffer[st]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Ct)for(let st=0,ot=ht.length;st<ot;st++){let Rt=i.get(ht[st]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&X(R)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let st=0;st<ht.length;st++){let ot=ht[st];$.__webglColorRenderbuffer[st]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[st]);let Rt=r.convert(ot.format,ot.colorSpace),$t=r.convert(ot.type),U=w(ot.internalFormat,Rt,$t,ot.normalized,ot.colorSpace,R.isXRRenderTarget===!0),it=Qe(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,it,U,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,$.__webglColorRenderbuffer[st])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),wt($.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(n.TEXTURE_CUBE_MAP,pt.__webglTexture),se(n.TEXTURE_CUBE_MAP,b);for(let st=0;st<6;st++)if(b.mipmaps.length>0)for(let ot=0;ot<b.mipmaps.length;ot++)Lt($.__webglFramebuffer[st][ot],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,ot);else Lt($.__webglFramebuffer[st],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);_(b)?M(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let st=0,ot=ht.length;st<ot;st++){let Rt=ht[st],$t=i.get(Rt),U=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(U=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(U,$t.__webglTexture),se(U,Rt),Lt($.__webglFramebuffer,R,Rt,n.COLOR_ATTACHMENT0+st,U,0),_(Rt)&&M(U)}e.unbindTexture()}else{let st=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(st=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,pt.__webglTexture),se(st,b),b.mipmaps.length>0)for(let ot=0;ot<b.mipmaps.length;ot++)Lt($.__webglFramebuffer[ot],R,b,n.COLOR_ATTACHMENT0,st,ot);else Lt($.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,st,0);_(b)?M(st):b.mipmaps.length>0&&n.texParameteri(st,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Ee(R)}function k(R){let b=R.textures;for(let $=0,pt=b.length;$<pt;$++){let ht=b[$];if(_(ht)&&ht.mipmapsAutoUpdate===!0){let Tt=T(R),Ct=i.get(ht).__webglTexture;e.bindTexture(Tt,Ct),M(Tt),e.unbindTexture()}}}let rn=[];function Ie(R){if(R.samples>0){if(X(R)===!1){let b=R.textures,$=R.width,pt=R.height,ht=n.COLOR_BUFFER_BIT,Tt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=i.get(R),st=b.length>1;if(st)for(let Rt=0;Rt<b.length;Rt++)e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Rt=0;Rt<b.length;Rt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),st){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[Rt]);let $t=i.get(b[Rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$t,0)}n.blitFramebuffer(0,0,$,pt,0,0,$,pt,ht,n.NEAREST),l===!0&&(rn.length=0,rn.push(n.COLOR_ATTACHMENT0+Rt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&rn.push(Tt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,rn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),st)for(let Rt=0;Rt<b.length;Rt++){e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[Rt]);let $t=i.get(b[Rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,$t,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Qe(R){return Math.min(s.maxSamples,R.samples)}function X(R){let b=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function dn(R){let b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function ce(R,b){let $=R.colorSpace,pt=R.format,ht=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||$!==No&&$!==Zs&&(ze.getTransfer($)===Ye?(pt!==ss||ht!==vi)&&me("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ve("WebGLTextures: Unsupported texture color space:",$)),b}function ge(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=nt,this.getTextureUnits=yt,this.setTextureUnits=at,this.setTexture2D=_t,this.setTexture2DArray=Vt,this.setTexture3D=re,this.setTextureCube=bt,this.rebindTextures=ye,this.setupRenderTarget=He,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=X,this.dispose=V}function A3(n,t){function e(i,s=Zs){let r,a=ze.getTransfer(s);if(i===vi)return n.UNSIGNED_BYTE;if(i===uh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ph)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Uf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Df)return n.BYTE;if(i===Nf)return n.SHORT;if(i===Ya)return n.UNSIGNED_SHORT;if(i===fh)return n.INT;if(i===is)return n.UNSIGNED_INT;if(i===mi)return n.FLOAT;if(i===ri)return n.HALF_FLOAT;if(i===Ff)return n.ALPHA;if(i===vl)return n.RGB;if(i===ss)return n.RGBA;if(i===vs)return n.DEPTH_COMPONENT;if(i===Ts)return n.DEPTH_STENCIL;if(i===Za)return n.RED;if(i===mh)return n.RED_INTEGER;if(i===_r)return n.RG;if(i===gh)return n.RG_INTEGER;if(i===xh)return n.RGBA_INTEGER;if(i===yl||i===_l||i===Ml||i===wl)if(a===Ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===yl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===yl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_l)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ml)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vh||i===yh||i===_h||i===Mh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_h)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wh||i===Sh||i===bh||i===Th||i===Ah||i===Sl||i===Eh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wh||i===Sh)return a===Ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bh)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Th)return r.COMPRESSED_R11_EAC;if(i===Ah)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Sl)return r.COMPRESSED_RG11_EAC;if(i===Eh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ch||i===Rh||i===Ph||i===Ih||i===Lh||i===Dh||i===Nh||i===Uh||i===Fh||i===Oh||i===Bh||i===kh||i===zh||i===Gh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ch)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rh)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ph)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ih)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lh)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dh)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nh)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uh)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fh)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oh)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bh)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kh)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zh)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gh)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vh||i===Hh||i===Wh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Vh)return a===Ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xh||i===qh||i===bl||i===$h)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===qh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$h)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var E3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C3=`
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

}`,ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new $o(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ze({vertexShader:E3,fragmentShader:C3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ue(new Ss(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},au=class extends es{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,y=typeof XRWebGLBinding<"u",m=new ru,p={},x=e.getContextAttributes(),_=null,M=null,T=[],w=[],v=new lt,S=null,L=null,C=new Xn;C.viewport=new ln;let B=new Xn;B.viewport=new ln;let G=[C,B],P=new hh,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let _t=T[j];return _t===void 0&&(_t=new Oa,T[j]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(j){let _t=T[j];return _t===void 0&&(_t=new Oa,T[j]=_t),_t.getGripSpace()},this.getHand=function(j){let _t=T[j];return _t===void 0&&(_t=new Oa,T[j]=_t),_t.getHandSpace()};function Y(j){let _t=w.indexOf(j.inputSource);if(_t===-1)return;let Vt=T[_t];Vt!==void 0&&(Vt.update(j.inputSource,j.frame,c||a),Vt.dispatchEvent({type:j.type,data:j.inputSource}))}function W(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",et);for(let j=0;j<T.length;j++){let _t=w[j];_t!==null&&(w[j]=null,T[j].disconnect(_t))}O=null,V=null,m.reset();for(let j in p)delete p[j];if(t.setRenderTarget(_),f=null,u=null,d=null,s=null,M=null,Gt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),L!==null){let j=L.camera;j.fov=L.fov,j.zoom=L.zoom,j.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&me("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&me("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",W),s.addEventListener("inputsourceschange",et),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Vt=null,re=null,bt=null;x.depth&&(bt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Vt=x.stencil?Ts:vs,re=x.stencil?Zr:is);let qt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(qt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new gn(u.textureWidth,u.textureHeight,{format:ss,type:vi,depthTexture:new Hs(u.textureWidth,u.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,Vt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Vt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Vt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new gn(f.framebufferWidth,f.framebufferHeight,{format:ss,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Gt.setContext(s),Gt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(j){for(let _t=0;_t<j.removed.length;_t++){let Vt=j.removed[_t],re=w.indexOf(Vt);re>=0&&(w[re]=null,T[re].disconnect(Vt))}for(let _t=0;_t<j.added.length;_t++){let Vt=j.added[_t],re=w.indexOf(Vt);if(re===-1){for(let qt=0;qt<T.length;qt++)if(qt>=w.length){w.push(Vt),re=qt;break}else if(w[qt]===null){w[qt]=Vt,re=qt;break}if(re===-1)break}let bt=T[re];bt&&bt.connect(Vt)}}function Z(j,_t){_t===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(_t.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let _t=j.near,Vt=j.far;m.texture!==null&&(m.depthNear>0&&(_t=m.depthNear),m.depthFar>0&&(Vt=m.depthFar)),P.near=B.near=C.near=_t,P.far=B.far=C.far=Vt,(O!==P.near||V!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,V=P.far),P.layers.mask=j.layers.mask|6,C.layers.mask=P.layers.mask&-5,B.layers.mask=P.layers.mask&-3;let re=j.parent,bt=P.cameras;Z(P,re);for(let qt=0;qt<bt.length;qt++)Z(bt[qt],re);P.projectionMatrix.copy(C.projectionMatrix),P.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&j.isPerspectiveCamera&&(L={camera:j,fov:j.fov,zoom:j.zoom}),nt(j,P,re)};function nt(j,_t,Vt){Vt===null?j.matrix.copy(_t.matrixWorld):(j.matrix.copy(Vt.matrixWorld),j.matrix.invert(),j.matrix.multiply(_t.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(_t.projectionMatrix),j.projectionMatrixInverse.copy(_t.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Na*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(j){return p[j]};let yt=null;function at(j,_t){if(h=_t.getViewerPose(c||a),g=_t,h!==null){let Vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let re=!1;Vt.length!==P.cameras.length&&(P.cameras.length=0,re=!0);for(let ae=0;ae<Vt.length;ae++){let se=Vt[ae],ke=null;if(f!==null)ke=f.getViewport(se);else{let Et=d.getViewSubImage(u,se);ke=Et.viewport,ae===0&&(t.setRenderTargetTextures(M,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(M))}let ct=G[ae];ct===void 0&&(ct=new Xn,ct.layers.enable(ae),ct.viewport=new ln,G[ae]=ct),ct.matrix.fromArray(se.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(se.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(ke.x,ke.y,ke.width,ke.height),ae===0&&(P.matrix.copy(ct.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),re===!0&&P.cameras.push(ct)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let ae=d.getDepthInformation(Vt[0]);ae&&ae.isValid&&ae.texture&&m.init(ae,s.renderState)}if(bt&&bt.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let ae=0;ae<Vt.length;ae++){let se=Vt[ae].camera;if(se){let ke=p[se];ke||(ke=new $o,p[se]=ke);let ct=d.getCameraImage(se);ke.sourceTexture=ct}}}}for(let Vt=0;Vt<T.length;Vt++){let re=w[Vt],bt=T[Vt];re!==null&&bt!==void 0&&bt.update(re,_t,c||a)}yt&&yt(j,_t),_t.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_t}),g=null}let Gt=new K0;Gt.setAnimationLoop(at),this.setAnimationLoop=function(j){yt=j},this.dispose=function(){}}},R3=new Be,am=new _e;am.set(-1,0,0,0,1,0,0,0,1);function P3(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,qf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,_,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===si&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===si&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p),_=x.envMap,M=x.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(R3.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(am),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===si&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function I3(n,t,e,i){let s={},r={};function a(x,_){let M=_.program;i.uniformBlockBinding(x,M,s[x.id])}function o(x,_){let M=s[x.id];M===void 0&&(g(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",m));let T=_.program;i.updateUBOMapping(x,T);let w=t.render.frame;r[x.id]!==w&&(c(x),r[x.id]=w)}function l(x){let _=n.createBuffer(),M=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function c(x){let _=s[x.id],M=x.uniforms,T=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let w=0,v=M.length;w<v;w++){let S=M[w];if(Array.isArray(S))for(let L=0,C=S.length;L<C;L++)h(S[L],w,L,T);else h(S,w,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,_,M,T){if(u(x,_,M,T)===!0){let w=x.__offset,v=x.value;if(Array.isArray(v)){let S=0;for(let L=0;L<v.length;L++){let C=v[L],B=y(C,!0);d(C,x.__data,S),S+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,x.__data)}}function d(x,_,M){typeof x=="number"||typeof x=="boolean"?_[M]=x:x.isMatrix3?(_[M]=x.elements[0],_[M+1]=x.elements[1],_[M+2]=x.elements[2],_[M+3]=0,_[M+4]=x.elements[3],_[M+5]=x.elements[4],_[M+6]=x.elements[5],_[M+7]=0,_[M+8]=x.elements[6],_[M+9]=x.elements[7],_[M+10]=x.elements[8],_[M+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-M),M):x.toArray(_,M)}function u(x,_,M,T){let w=x.value,v=_+"_"+M;if(Array.isArray(w)){T[v]===void 0&&(T[v]=[]);let S=T[v],L=!1;for(let C=0;C<w.length;C++)f(w[C],S,C)===!0&&(L=!0);return L}return f(w,T,v)}function f(x,_,M){if(_[M]===void 0)return typeof x=="number"||typeof x=="boolean"?_[M]=x:ArrayBuffer.isView(x)?_[M]=x.slice():_[M]=x.clone(),!0;{let T=_[M];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return _[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function g(x){let _=x.uniforms,M=0,T=16;for(let v=0,S=_.length;v<S;v++){let L=Array.isArray(_[v])?_[v]:[_[v]];for(let C=0,B=L.length;C<B;C++){let G=L[C],P=Array.isArray(G.value)?G.value:[G.value],O=Array.isArray(_[v])||Array.isArray(G.value),V=M;for(let W=0,et=P.length;W<et;W++){let Z=P[W],nt=y(Z,O),yt=M%T,at=yt%nt.boundary,Gt=yt+at;M+=at,Gt!==0&&T-Gt<nt.storage&&(M+=T-Gt),W===0&&(V=M),M+=nt.storage}let Y=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new Y((M-V)/Float32Array.BYTES_PER_ELEMENT),G.__offset=V}}let w=M%T;return w>0&&(M+=T-w),x.__size=M,x.__cache={},this}function y(x,_){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?me("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):me("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(x){let _=x.target;_.removeEventListener("dispose",m),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}var L3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),As=null;function D3(){return As===null&&(As=new kr(L3,16,16,_r,ri),As.name="DFG_LUT",As.minFilter=ei,As.magFilter=ei,As.wrapS=gs,As.wrapT=gs,As.generateMipmaps=!1,As.needsUpdate=!0),As}var td=class{constructor(t={}){let{canvas:e=g0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=vi}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let y=f,m=new Set([xh,gh,mh]),p=new Set([vi,is,Ya,Zr,uh,ph]),x=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,w=null,v=[],S=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,B=!1,G=null,P=null,O=null,V=null;this._outputColorSpace=fi;let Y=0,W=0,et=null,Z=-1,nt=null,yt=new ln,at=new ln,Gt=null,j=new jt(0),_t=0,Vt=e.width,re=e.height,bt=1,qt=null,Xe=null,ae=new ln(0,0,Vt,re),se=new ln(0,0,Vt,re),ke=!1,ct=new dr,Et=new Vc,Mt=!1,Wt=!1,Lt=new Be,wt=new I,Qt=new ln,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function He(){return et===null?bt:1}let k=i;function rn(A,z){return e.getContext(A,z)}let Ie,Qe,X,dn,ce,ge,R,b,$,pt,ht,Tt,Ct,st,ot,Rt,$t,U,it,ut,xt,At,Ut;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),k===null){let z="webgl2";if(k=rn(z,A),k===null)throw rn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xe()}catch(A){throw e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),ve("WebGLRenderer: "+A.message),A}function xe(){Ie=new Wy(k),Ie.init(),xt=new A3(k,Ie),Qe=new Dy(k,Ie,t,xt),X=new b3(k,Ie),Qe.reversedDepthBuffer&&u&&X.buffers.depth.setReversed(!0),P=k.createFramebuffer(),O=k.createFramebuffer(),V=k.createFramebuffer(),dn=new $y(k),ce=new h3,ge=new T3(k,Ie,X,ce,Qe,xt,dn),R=new Hy(C),b=new q2(k),At=new Iy(k,b),$=new Xy(k,b,dn,At),pt=new Zy(k,$,b,At,dn),U=new Yy(k,Qe,ge),ot=new Ny(ce),ht=new c3(C,R,Ie,Qe,At,ot),Tt=new P3(C,ce),Ct=new f3,st=new v3(Ie),$t=new Py(C,R,X,pt,g,l),Rt=new S3(C,pt,Qe),Ut=new I3(k,dn,Qe,X),it=new Ly(k,Ie,dn),ut=new qy(k,Ie,dn),dn.programs=ht.programs,C.capabilities=Qe,C.extensions=Ie,C.properties=ce,C.renderLists=Ct,C.shadowMap=Rt,C.state=X,C.info=dn}y!==vi&&(L=new jy(y,e.width,e.height,o,s,r));let mt=new au(C,k);this.xr=mt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=Ie.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ie.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(A){A===void 0||A===bt||(bt=A,this.setSize(Vt,re,!1))},this.getSize=function(A){return A.set(Vt,re)},this.setSize=function(A,z,J=!0){if(mt.isPresenting){me("WebGLRenderer: Can't change size while VR device is presenting.");return}Vt=A,re=z,e.width=Math.floor(A*bt),e.height=Math.floor(z*bt),J===!0&&(e.style.width=A+"px",e.style.height=z+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(Vt*bt,re*bt).floor()},this.setDrawingBufferSize=function(A,z,J){Vt=A,re=z,bt=J,e.width=Math.floor(A*J),e.height=Math.floor(z*J),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(y===vi){ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){me("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(yt)},this.getViewport=function(A){return A.copy(ae)},this.setViewport=function(A,z,J,q){A.isVector4?ae.set(A.x,A.y,A.z,A.w):ae.set(A,z,J,q),X.viewport(yt.copy(ae).multiplyScalar(He()).round())},this.getScissor=function(A){return A.copy(se)},this.setScissor=function(A,z,J,q){A.isVector4?se.set(A.x,A.y,A.z,A.w):se.set(A,z,J,q),X.scissor(at.copy(se).multiplyScalar(He()).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(A){X.setScissorTest(ke=A)},this.setOpaqueSort=function(A){qt=A},this.setTransparentSort=function(A){Xe=A},this.getClearColor=function(A){return A.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor(...arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,J=!0){let q=0;if(A){let K=!1;if(et!==null){let Pt=et.texture.format;K=m.has(Pt)}if(K){let Pt=et.texture.type,Jt=p.has(Pt),Dt=$t.getClearColor(),kt=$t.getClearAlpha(),le=Dt.r,pe=Dt.g,Oe=Dt.b;Jt?(x[0]=le,x[1]=pe,x[2]=Oe,x[3]=kt,k.clearBufferuiv(k.COLOR,0,x)):(_[0]=le,_[1]=pe,_[2]=Oe,_[3]=kt,k.clearBufferiv(k.COLOR,0,_))}else q|=k.COLOR_BUFFER_BIT}z&&(q|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&k.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),G=A},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),L!==null&&L.dispose(),$t.dispose(),Ct.dispose(),st.dispose(),ge.dispose(),ce.dispose(),R.dispose(),pt.dispose(),$.dispose(),At.dispose(),Ut.dispose(),ht.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",mo),mt.removeEventListener("sessionend",Wl),Ai.stop()};function St(A){A.preventDefault(),Gf("WebGLRenderer: Context Lost."),B=!0}function Yt(){Gf("WebGLRenderer: Context Restored."),B=!1;let A=dn.autoReset,z=Rt.enabled,J=Rt.autoUpdate,q=Rt.needsUpdate,K=Rt.type;xe(),dn.autoReset=A,Rt.enabled=z,Rt.autoUpdate=J,Rt.needsUpdate=q,Rt.type=K}function Ft(A){ve("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Le(A){let z=A.target;z.removeEventListener("dispose",Le),vn(z)}function vn(A){Wn(A),ce.remove(A)}function Wn(A){let z=ce.get(A).programs;z!==void 0&&(z.forEach(function(J){ht.releaseProgram(J)}),(A.isShaderMaterial||A.isNodeMaterial)&&ht.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,J,q,K,Pt){z===null&&(z=Ee);let Jt=K.isMesh&&K.matrixWorld.determinantAffine()<0,Dt=Ir(A,z,J,q,K);X.setMaterial(q,Jt);let kt=J.index,le=1;if(q.wireframe===!0){if(kt=$.getWireframeAttribute(J),kt===void 0)return;le=2}let pe=J.drawRange,Oe=J.attributes.position,Zt=pe.start*le,De=(pe.start+pe.count)*le;Pt!==null&&(Zt=Math.max(Zt,Pt.start*le),De=Math.min(De,(Pt.start+Pt.count)*le)),kt!==null?(Zt=Math.max(Zt,0),De=Math.min(De,kt.count)):Oe!=null&&(Zt=Math.max(Zt,0),De=Math.min(De,Oe.count));let fn=De-Zt;if(fn<0||fn===1/0)return;At.setup(K,q,Dt,J,kt);let tn,je=it;if(kt!==null&&(tn=b.get(kt),je=ut,je.setIndex(tn)),K.isMesh)q.wireframe===!0?(X.setLineWidth(q.wireframeLinewidth*He()),je.setMode(k.LINES)):je.setMode(k.TRIANGLES);else if(K.isLine){let En=q.linewidth;En===void 0&&(En=1),X.setLineWidth(En*He()),K.isLineSegments?je.setMode(k.LINES):K.isLineLoop?je.setMode(k.LINE_LOOP):je.setMode(k.LINE_STRIP)}else K.isPoints?je.setMode(k.POINTS):K.isSprite&&je.setMode(k.TRIANGLES);if(K.isBatchedMesh)if(Ie.get("WEBGL_multi_draw"))je.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let En=K._multiDrawStarts,Kt=K._multiDrawCounts,Un=K._multiDrawCount,We=kt?b.get(kt).bytesPerElement:1,us=ce.get(q).currentProgram.getUniforms();for(let Cn=0;Cn<Un;Cn++)us.setValue(k,"_gl_DrawID",Cn),je.render(En[Cn]/We,Kt[Cn])}else if(K.isInstancedMesh)je.renderInstances(Zt,fn,K.count);else if(J.isInstancedBufferGeometry){let En=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Kt=Math.min(J.instanceCount,En);je.renderInstances(Zt,fn,Kt)}else je.render(Zt,fn)};function Hl(A,z,J,q){G!==null&&A.isNodeMaterial&&G.setObject(q,A),Mt===!0&&ot.setState(A,J,!1),A.transparent===!0&&A.side===On&&A.forceSinglePass===!1?(A.side=si,A.needsUpdate=!0,sr(A,z,q),A.side=vr,A.needsUpdate=!0,sr(A,z,q),A.side=On):sr(A,z,q)}this.compile=function(A,z,J=null){J===null&&(J=A),G!==null&&G.renderStart(A,z,J),w=st.get(J),w.init(z),S.push(w),J.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),A!==J&&A.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),w.setupLights(),G!==null&&G.updateLights(w.state.lightsArray),Wt=this.localClippingEnabled,Mt=ot.init(this.clippingPlanes,Wt),Mt===!0&&ot.setGlobalState(this.clippingPlanes,z),G!==null&&Rt.render(w.state.shadowsArray,J,z);let q=new Set;return A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Pt=K.material;if(Pt)if(Array.isArray(Pt))for(let Jt=0;Jt<Pt.length;Jt++){let Dt=Pt[Jt];Hl(Dt,J,z,K),q.add(Dt)}else Hl(Pt,J,z,K),q.add(Pt)}),w=S.pop(),G!==null&&G.renderEnd(),q},this.compileAsync=function(A,z,J=null){let q=this.compile(A,z,J);return new Promise(K=>{function Pt(){if(q.forEach(function(Jt){let kt=ce.get(Jt).currentProgram;(kt===void 0||kt.isReady())&&q.delete(Jt)}),q.size===0){K(A);return}setTimeout(Pt,10)}Ie.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let fs=null;function po(A){fs&&fs(A)}function mo(){Ai.stop()}function Wl(){Ai.start()}let Ai=new K0;Ai.setAnimationLoop(po),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(A){fs=A,mt.setAnimationLoop(A),A===null?Ai.stop():Ai.start()},mt.addEventListener("sessionstart",mo),mt.addEventListener("sessionend",Wl),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;G!==null&&G.renderStart(A,z);let J=mt.enabled===!0&&mt.isPresenting===!0,q=L!==null&&(et===null||J)&&L.begin(C,et);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(z),z=mt.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,z,et),w=st.get(A,S.length),w.init(z),w.state.textureUnits=ge.getTextureUnits(),S.push(w),Lt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Et.setFromArrayCamera(z):ct.setFromProjectionMatrix(Lt,Vi,z.reversedDepth),Wt=this.localClippingEnabled,Mt=ot.init(this.clippingPlanes,Wt),T=Ct.get(A,v.length),T.init(),v.push(T),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let Jt=C.xr.getDepthSensingMesh();Jt!==null&&ir(Jt,z,-1/0,C.sortObjects)}ir(A,z,0,C.sortObjects),T.finish(),G!==null&&G.updateLights(w.state.lightsArray),C.sortObjects===!0&&T.sort(qt,Xe),ye=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,ye&&$t.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&ot.beginShadows();let K=w.state.shadowsArray;if(Rt.render(K,A,z),Mt===!0&&ot.endShadows(),(q&&L.hasRenderPass())===!1){let Jt=T.opaque,Dt=T.transmissive;if(w.setupLights(),z.isArrayCamera){let kt=z.cameras;if(Dt.length>0)for(let le=0,pe=kt.length;le<pe;le++){let Oe=kt[le];gi(Jt,Dt,A,Oe)}ye&&$t.render(A);for(let le=0,pe=kt.length;le<pe;le++){let Oe=kt[le];Zi(T,A,Oe,Oe.viewport)}}else Dt.length>0&&gi(Jt,Dt,A,z),ye&&$t.render(A),Zi(T,A,z)}et!==null&&W===0&&(ge.updateMultisampleRenderTarget(et),ge.updateRenderTargetMipmap(et)),q&&L.end(C),A.isScene===!0&&A.onAfterRender(C,A,z),At.resetDefaultState(),Z=-1,nt=null,S.pop(),S.length>0?(w=S[S.length-1],ge.setTextureUnits(w.state.textureUnits),Mt===!0&&ot.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,G!==null&&G.renderEnd()};function ir(A,z,J,q){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let Jt=z.isArrayCamera?Et:ct;if(!A.frustumCulled||A.intersectsFrustum(Jt)){q&&Qt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Lt);let Dt=pt.update(A),kt=A.material;kt.visible&&T.push(A,Dt,kt,J,Qt.z,null,z)}}else if(A.isMesh||A.isLine||A.isPoints){let Jt=z.isArrayCamera?Et:ct;if(!A.frustumCulled||A.intersectsFrustum(Jt)){let Dt=pt.update(A),kt=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Qt.copy(A.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Qt.copy(Dt.boundingSphere.center)),Qt.applyMatrix4(A.matrixWorld).applyMatrix4(Lt)),Array.isArray(kt)){let le=Dt.groups;for(let pe=0,Oe=le.length;pe<Oe;pe++){let Zt=le[pe],De=kt[Zt.materialIndex];De&&De.visible&&T.push(A,Dt,De,J,Qt.z,Zt,z)}}else kt.visible&&T.push(A,Dt,kt,J,Qt.z,null,z)}}}let Pt=A.children;for(let Jt=0,Dt=Pt.length;Jt<Dt;Jt++)ir(Pt[Jt],z,J,q)}function Zi(A,z,J,q){let{opaque:K,transmissive:Pt,transparent:Jt}=A;w.setupLightsView(J),Mt===!0&&ot.setGlobalState(C.clippingPlanes,J),q&&X.viewport(yt.copy(q)),K.length>0&&fa(K,z,J),Pt.length>0&&fa(Pt,z,J),Jt.length>0&&fa(Jt,z,J),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function gi(A,z,J,q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){let Zt=Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new gn(1,1,{generateMipmaps:!0,type:Zt?ri:vi,minFilter:Yr,samples:Math.max(4,Qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ze.workingColorSpace})}let Pt=w.state.transmissionRenderTarget[q.id],Jt=q.viewport||yt;Pt.setSize(Jt.z*C.transmissionResolutionScale,Jt.w*C.transmissionResolutionScale);let Dt=C.getRenderTarget(),kt=C.getActiveCubeFace(),le=C.getActiveMipmapLevel();C.setRenderTarget(Pt),C.getClearColor(j),_t=C.getClearAlpha(),_t<1&&C.setClearColor(16777215,.5),C.clear(),ye&&$t.render(J);let pe=C.toneMapping;C.toneMapping=bs;let Oe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),Mt===!0&&ot.setGlobalState(C.clippingPlanes,q),fa(A,J,q),ge.updateMultisampleRenderTarget(Pt),ge.updateRenderTargetMipmap(Pt),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let De=0,fn=z.length;De<fn;De++){let tn=z[De],{object:je,geometry:En,material:Kt,group:Un}=tn;if(Kt.side===On&&je.layers.test(q.layers)){let We=Kt.side;Kt.side=si,Kt.needsUpdate=!0,go(je,J,q,En,Kt,Un),Kt.side=We,Kt.needsUpdate=!0,Zt=!0}}Zt===!0&&(ge.updateMultisampleRenderTarget(Pt),ge.updateRenderTargetMipmap(Pt))}C.setRenderTarget(Dt,kt,le),C.setClearColor(j,_t),Oe!==void 0&&(q.viewport=Oe),C.toneMapping=pe}function fa(A,z,J){let q=z.isScene===!0?z.overrideMaterial:null;for(let K=0,Pt=A.length;K<Pt;K++){let Jt=A[K],{object:Dt,geometry:kt,group:le}=Jt,pe=Jt.material;pe.allowOverride===!0&&q!==null&&(pe=q),Dt.layers.test(J.layers)&&go(Dt,z,J,kt,pe,le)}}function go(A,z,J,q,K,Pt){G!==null&&K.isNodeMaterial&&G.setObject(A,K),A.onBeforeRender(C,z,J,q,K,Pt),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(C,z,J,q,A,Pt),K.transparent===!0&&K.side===On&&K.forceSinglePass===!1?(K.side=si,K.needsUpdate=!0,C.renderBufferDirect(J,z,q,K,A,Pt),K.side=vr,K.needsUpdate=!0,C.renderBufferDirect(J,z,q,K,A,Pt),K.side=On):C.renderBufferDirect(J,z,q,K,A,Pt),A.onAfterRender(C,z,J,q,K,Pt)}function xo(A){let z=0;for(let J of A)J.texture!==null&&z++;return z}function sr(A,z,J){z.isScene!==!0&&(z=Ee);let q=ce.get(A),K=w.state.lights,Pt=w.state.shadowsArray,Jt=K.state.version,Dt=ht.getParameters(A,K.state,Pt,z,J,w.state.lightProbeGridArray),kt=ht.getProgramCacheKey(Dt),le=q.programs;q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;let pe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;q.envMap=R.get(A.envMap||q.environment,pe),q.envMapRotation=q.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,le===void 0&&(A.addEventListener("dispose",Le),le=new Map,q.programs=le,q.programVariants=new Map);let Oe=le.get(kt);if(Oe!==void 0){if(q.currentProgram===Oe&&q.lightsStateVersion===Jt)return vo(A,Dt),Oe}else Dt.uniforms=ht.getUniforms(A),G!==null&&A.isNodeMaterial&&G.build(A,J,Dt),A.onBeforeCompile(Dt,C),Oe=ht.acquireProgram(Dt,kt),le.set(kt,Oe),q.uniforms=Dt.uniforms;let Zt=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Zt.clippingPlanes=ot.uniform),vo(A,Dt),q.needsLights=ql(A),q.lightsStateVersion=Jt,q.needsLights&&(Zt.ambientLightColor.value=K.state.ambient,Zt.sunLights.value=K.state.sun,Zt.sunLightShadows.value=K.state.sunShadow,Zt.directionalLights.value=K.state.directional,Zt.directionalLightShadows.value=K.state.directionalShadow,Zt.spotLights.value=K.state.spot,Zt.spotLightShadows.value=K.state.spotShadow,Zt.rectAreaLights.value=K.state.rectArea,Zt.ltc_1.value=K.state.rectAreaLTC1,Zt.ltc_2.value=K.state.rectAreaLTC2,Zt.pointLights.value=K.state.point,Zt.pointLightShadows.value=K.state.pointShadow,Zt.hemisphereLights.value=K.state.hemi,Zt.sunShadowMatrix.value=K.state.sunShadowMatrix,Zt.sunShadowCascade.value=K.state.sunShadowCascade,Zt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Zt.spotLightMatrix.value=K.state.spotLightMatrix,Zt.spotLightMap.value=K.state.spotLightMap,Zt.pointShadowMatrix.value=K.state.pointShadowMatrix),q.numLightProbeGrids=xo(w.state.lightProbeGridArray),q.currentProgram=Oe,q.uniformsList=null,Oe}function Xl(A,z,J,q,K){let Pt=ce.get(A),Jt=Pt.currentProgram.id+","+q+","+K,Dt=Pt.programVariants.get(Jt);return Dt===void 0?(Dt=sr(A,z,J),Pt.programVariants.set(Jt,Dt)):(Pt.currentProgram=Dt,Pt.uniformsList=null,Pt.outputColorSpace=q,Pt.toneMapping=K),Dt}function Ki(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=Ka.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function vo(A,z){let J=ce.get(A);J.outputColorSpace=z.outputColorSpace,J.batching=z.batching,J.batchingColor=z.batchingColor,J.instancing=z.instancing,J.instancingColor=z.instancingColor,J.instancingMorph=z.instancingMorph,J.skinning=z.skinning,J.morphTargets=z.morphTargets,J.morphNormals=z.morphNormals,J.morphColors=z.morphColors,J.morphTargetsCount=z.morphTargetsCount,J.numClippingPlanes=z.numClippingPlanes,J.numIntersection=z.numClipIntersection,J.vertexAlphas=z.vertexAlphas,J.vertexTangents=z.vertexTangents,J.toneMapping=z.toneMapping}function Ir(A,z,J,q,K){z.isScene!==!0&&(z=Ee),ge.resetTextureUnits();let Pt=z.fog,Jt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,Dt=et===null?C.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:ze.workingColorSpace,kt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,le=R.get(q.envMap||Jt,kt),pe=q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Oe=!!J.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Zt=!!J.morphAttributes.position,De=!!J.morphAttributes.normal,fn=!!J.morphAttributes.color,tn=bs;q.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(tn=C.toneMapping);let je=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,En=je!==void 0?je.length:0,Kt=ce.get(q),Un=w.state.lights;if(Mt===!0&&(Wt===!0||A!==nt)){let ft=A===nt&&q.id===Z;ot.setState(q,A,ft)}let We=!1,us=!1;q.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==Un.state.version||K.isBatchedMesh&&Kt.batching===!1||!K.isBatchedMesh&&Kt.batching===!0||K.isBatchedMesh&&Kt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Kt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Kt.instancing===!1||!K.isInstancedMesh&&Kt.instancing===!0||K.isSkinnedMesh&&Kt.skinning===!1||!K.isSkinnedMesh&&Kt.skinning===!0||K.isInstancedMesh&&Kt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Kt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Kt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Kt.instancingMorph===!1&&K.morphTexture!==null||Kt.envMap!==le||q.fog===!0&&Kt.fog!==Pt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==ot.numPlanes||Kt.numIntersection!==ot.numIntersection)||Kt.vertexAlphas!==pe||Kt.vertexTangents!==Oe||Kt.morphTargets!==Zt||Kt.morphNormals!==De||Kt.morphColors!==fn||Kt.morphTargetsCount!==En||Kt.numLightProbeGrids!==xo(w.state.lightProbeGridArray)?We=!0:(Kt.outputColorSpace!==Dt||Kt.toneMapping!==tn)&&(us=!0):(We=!0,Kt.__version=q.version);let Cn=Kt.currentProgram;(We===!0||us===!0)&&(Cn=us===!0?Xl(q,z,K,Dt,tn):sr(q,z,K),G&&q.isNodeMaterial&&G.onUpdateProgram(q,Cn,Kt));let rr=!1,zi=!1,D=!1,H=Cn.getUniforms(),dt=Kt.uniforms;if(X.useProgram(Cn.program)&&(rr=!0,zi=!0,D=!0),q.id!==Z&&(Z=q.id,zi=!0),rr||nt!==A){X.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),H.setValue(k,"projectionMatrix",A.projectionMatrix),H.setValue(k,"viewMatrix",A.matrixWorldInverse);let gt=H.map.cameraPosition;gt!==void 0&&gt.setValue(k,wt.setFromMatrixPosition(A.matrixWorld)),Qe.logarithmicDepthBuffer&&H.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&H.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),nt!==A&&(nt=A,zi=!0,D=!0)}if(Kt.needsLights&&(Un.state.sunShadowMap.length>0&&H.setValue(k,"sunShadowMap",Un.state.sunShadowMap,ge),Un.state.directionalShadowMap.length>0&&H.setValue(k,"directionalShadowMap",Un.state.directionalShadowMap,ge),Un.state.spotShadowMap.length>0&&H.setValue(k,"spotShadowMap",Un.state.spotShadowMap,ge),Un.state.pointShadowMap.length>0&&H.setValue(k,"pointShadowMap",Un.state.pointShadowMap,ge)),K.isSkinnedMesh){H.setOptional(k,K,"bindMatrix"),H.setOptional(k,K,"bindMatrixInverse");let ft=K.skeleton;ft&&(ft.boneTexture===null&&ft.computeBoneTexture(),H.setValue(k,"boneTexture",ft.boneTexture,ge))}K.isBatchedMesh&&(H.setOptional(k,K,"batchingTexture"),H.setValue(k,"batchingTexture",K._matricesTexture,ge),H.setOptional(k,K,"batchingIdTexture"),H.setValue(k,"batchingIdTexture",K._indirectTexture,ge),H.setOptional(k,K,"batchingColorTexture"),K._colorsTexture!==null&&H.setValue(k,"batchingColorTexture",K._colorsTexture,ge));let Bt=J.morphAttributes;if((Bt.position!==void 0||Bt.normal!==void 0||Bt.color!==void 0)&&U.update(K,J,Cn),(zi||Kt.receiveShadow!==K.receiveShadow)&&(Kt.receiveShadow=K.receiveShadow,H.setValue(k,"receiveShadow",K.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(dt.envMapIntensity.value=z.environmentIntensity),dt.dfgLUT!==void 0&&(dt.dfgLUT.value=D3()),zi){if(H.setValue(k,"toneMappingExposure",C.toneMappingExposure),Kt.needsLights&&Dd(dt,D),Pt&&q.fog===!0&&Tt.refreshFogUniforms(dt,Pt),Tt.refreshMaterialUniforms(dt,q,bt,re,w.state.transmissionRenderTarget[A.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){let ft=M,gt=0;for(let fe of w.state.lightProbeGridArray)fe.texture!==null&&(ft.textures[gt]=fe.texture,ft.min[gt]=fe.boundingBox.min,ft.max[gt]=fe.boundingBox.max,ft.resolution[gt]=fe.resolution,ft.intensity[gt]=fe.intensity,gt++);for(let fe in ft)ft[fe].length=gt;dt.probesSH.value=ft.textures,dt.probesMin.value=ft.min,dt.probesMax.value=ft.max,dt.probesResolution.value=ft.resolution,dt.probesIntensity.value=ft.intensity}Ka.upload(k,Ki(Kt),dt,ge)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ka.upload(k,Ki(Kt),dt,ge),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&H.setValue(k,"center",K.center),H.setValue(k,"modelViewMatrix",K.modelViewMatrix),H.setValue(k,"normalMatrix",K.normalMatrix),H.setValue(k,"modelMatrix",K.matrixWorld),q.uniformsGroups!==void 0){let ft=q.uniformsGroups;for(let gt=0,fe=ft.length;gt<fe;gt++){let qe=ft[gt];Ut.update(qe,Cn),Ut.bind(qe,Cn)}}return Cn}function Dd(A,z){A.ambientLightColor.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function ql(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(A,z,J){let q=ce.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ce.get(A.texture).__webglTexture=z,ce.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:J,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let J=ce.get(A);J.__webglFramebuffer=z,J.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,J=0){et=A,Y=z,W=J;let q=null,K=!1,Pt=!1;if(A){let Dt=ce.get(A);if(Dt.__useDefaultFramebuffer!==void 0){X.bindFramebuffer(k.FRAMEBUFFER,Dt.__webglFramebuffer),yt.copy(A.viewport),at.copy(A.scissor),Gt=A.scissorTest,X.viewport(yt),X.scissor(at),X.setScissorTest(Gt),Z=-1;return}else if(Dt.__webglFramebuffer===void 0)ge.setupRenderTarget(A);else if(Dt.__hasExternalTextures)ge.rebindTextures(A,ce.get(A.texture).__webglTexture,ce.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let pe=A.depthTexture;if(Dt.__boundDepthTexture!==pe){if(pe!==null&&ce.has(pe)&&(A.width!==pe.image.width||A.height!==pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(A)}}let kt=A.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Pt=!0);let le=ce.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(le[z])?q=le[z][J]:q=le[z],K=!0):A.samples>0&&ge.useMultisampledRTT(A)===!1?q=ce.get(A).__webglMultisampledFramebuffer:Array.isArray(le)?q=le[J]:q=le,yt.copy(A.viewport),at.copy(A.scissor),Gt=A.scissorTest}else yt.copy(ae).multiplyScalar(bt).round(),at.copy(se).multiplyScalar(bt).round(),Gt=ke;if(J!==0&&(q=P),X.bindFramebuffer(k.FRAMEBUFFER,q)&&X.drawBuffers(A,q),X.viewport(yt),X.scissor(at),X.setScissorTest(Gt),K){let Dt=ce.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,Dt.__webglTexture,J)}else if(Pt){let Dt=z;for(let kt=0;kt<A.textures.length;kt++){let le=ce.get(A.textures[kt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+kt,le.__webglTexture,J,Dt)}}else if(A!==null&&J!==0){let Dt=ce.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Dt.__webglTexture,J)}Z=-1};function yo(A){let z=ce.get(A);return(z.__readFormat!==A.format||z.__readType!==A.type)&&(z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=Qe.textureFormatReadable(A.format),z.__typeReadable=Qe.textureTypeReadable(A.type)),z}this.readRenderTargetPixels=function(A,z,J,q,K,Pt,Jt,Dt=0){if(!(A&&A.isWebGLRenderTarget)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=ce.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Jt!==void 0&&(kt=kt[Jt]),Array.isArray(kt)&&(kt=kt[0]),kt){let le=X.getBoundFramebuffer(k.READ_FRAMEBUFFER);X.bindFramebuffer(k.READ_FRAMEBUFFER,kt);try{let pe=A.textures[Dt],Oe=pe.format,Zt=pe.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Dt);let De=yo(pe);if(De.__formatReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-q&&J>=0&&J<=A.height-K&&k.readPixels(z,J,q,K,xt.convert(Oe),xt.convert(Zt),Pt)}finally{X.bindFramebuffer(k.READ_FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(A,z,J,q,K,Pt,Jt,Dt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=ce.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Jt!==void 0&&(kt=kt[Jt]),Array.isArray(kt)&&(kt=kt[0]),kt)if(z>=0&&z<=A.width-q&&J>=0&&J<=A.height-K){let le=X.getBoundFramebuffer(k.READ_FRAMEBUFFER);X.bindFramebuffer(k.READ_FRAMEBUFFER,kt);let pe=A.textures[Dt],Oe=pe.format,Zt=pe.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Dt);let De=yo(pe);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fn=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,fn),k.bufferData(k.PIXEL_PACK_BUFFER,Pt.byteLength,k.STREAM_READ),k.readPixels(z,J,q,K,xt.convert(Oe),xt.convert(Zt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),X.bindFramebuffer(k.READ_FRAMEBUFFER,le);let tn=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await v0(k,tn,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,fn),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Pt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(fn),k.deleteSync(tn),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,J=0){let q=Math.pow(2,-J),K=Math.floor(A.image.width*q),Pt=Math.floor(A.image.height*q),Jt=z!==null?z.x:0,Dt=z!==null?z.y:0;ge.setTexture2D(A,0),X.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,J,0,0,Jt,Dt,K,Pt),X.unbindTexture()},this.copyTextureToTexture=function(A,z,J=null,q=null,K=0,Pt=0){let Jt,Dt,kt,le,pe,Oe,Zt,De,fn,tn=A.isCompressedTexture?A.mipmaps[Pt]:A.image;if(J!==null)Jt=J.max.x-J.min.x,Dt=J.max.y-J.min.y,kt=J.isBox3?J.max.z-J.min.z:1,le=J.min.x,pe=J.min.y,Oe=J.isBox3?J.min.z:0;else{let H=Math.pow(2,-K);Jt=Math.floor(A.width*H),Dt=Math.floor(A.height*H),A.isDataArrayTexture?kt=tn.depth:A.isData3DTexture?kt=Math.floor(tn.depth*H):kt=1,le=0,pe=0,Oe=0}q!==null?(Zt=q.x,De=q.y,fn=q.z):(Zt=0,De=0,fn=0);let je=xt.convert(z.format),En=xt.convert(z.type),Kt;z.isData3DTexture?(ge.setTexture3D(z,0),Kt=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ge.setTexture2DArray(z,0),Kt=k.TEXTURE_2D_ARRAY):(ge.setTexture2D(z,0),Kt=k.TEXTURE_2D),X.activeTexture(k.TEXTURE0),X.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),X.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),X.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let Un=X.getParameter(k.UNPACK_ROW_LENGTH),We=X.getParameter(k.UNPACK_IMAGE_HEIGHT),us=X.getParameter(k.UNPACK_SKIP_PIXELS),Cn=X.getParameter(k.UNPACK_SKIP_ROWS),rr=X.getParameter(k.UNPACK_SKIP_IMAGES);X.pixelStorei(k.UNPACK_ROW_LENGTH,tn.width),X.pixelStorei(k.UNPACK_IMAGE_HEIGHT,tn.height),X.pixelStorei(k.UNPACK_SKIP_PIXELS,le),X.pixelStorei(k.UNPACK_SKIP_ROWS,pe),X.pixelStorei(k.UNPACK_SKIP_IMAGES,Oe);let zi=A.isDataArrayTexture||A.isData3DTexture,D=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let H=ce.get(A),dt=ce.get(z),Bt=ce.get(H.__renderTarget),ft=ce.get(dt.__renderTarget);X.bindFramebuffer(k.READ_FRAMEBUFFER,Bt.__webglFramebuffer),X.bindFramebuffer(k.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let gt=0;gt<kt;gt++)zi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ce.get(A).__webglTexture,K,Oe+gt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ce.get(z).__webglTexture,Pt,fn+gt)),k.blitFramebuffer(le,pe,le+Jt,pe+Dt,Zt,De,Zt+Jt,De+Dt,k.DEPTH_BUFFER_BIT,k.NEAREST);X.bindFramebuffer(k.READ_FRAMEBUFFER,null),X.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||ce.has(A)){let H=ce.get(A),dt=ce.get(z);X.bindFramebuffer(k.READ_FRAMEBUFFER,O),X.bindFramebuffer(k.DRAW_FRAMEBUFFER,V);for(let Bt=0;Bt<kt;Bt++)zi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,H.__webglTexture,K,Oe+Bt):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,H.__webglTexture,K),D?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,dt.__webglTexture,Pt,fn+Bt):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,dt.__webglTexture,Pt),K!==0?k.blitFramebuffer(le,pe,le+Jt,pe+Dt,Zt,De,Zt+Jt,De+Dt,k.COLOR_BUFFER_BIT,k.NEAREST):D?k.copyTexSubImage3D(Kt,Pt,Zt,De,fn+Bt,le,pe,Jt,Dt):k.copyTexSubImage2D(Kt,Pt,Zt,De,le,pe,Jt,Dt);X.bindFramebuffer(k.READ_FRAMEBUFFER,null),X.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else D?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Kt,Pt,Zt,De,fn,Jt,Dt,kt,je,En,tn.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(Kt,Pt,Zt,De,fn,tn.width,tn.height,kt,je,tn.data):k.texSubImage3D(Kt,Pt,Zt,De,fn,Jt,Dt,kt,je,En,tn):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Pt,Zt,De,Jt,Dt,je,En,tn.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Pt,Zt,De,tn.width,tn.height,je,tn.data):k.texSubImage2D(k.TEXTURE_2D,Pt,Zt,De,Jt,Dt,je,En,tn);X.pixelStorei(k.UNPACK_ROW_LENGTH,Un),X.pixelStorei(k.UNPACK_IMAGE_HEIGHT,We),X.pixelStorei(k.UNPACK_SKIP_PIXELS,us),X.pixelStorei(k.UNPACK_SKIP_ROWS,Cn),X.pixelStorei(k.UNPACK_SKIP_IMAGES,rr),Pt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&k.generateMipmap(Kt),X.unbindTexture()},this.initRenderTarget=function(A){ce.get(A).__webglFramebuffer===void 0&&ge.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ge.setTextureCube(A,0):A.isData3DTexture?ge.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ge.setTexture2DArray(A,0):ge.setTexture2D(A,0),X.unbindTexture()},this.resetState=function(){Y=0,W=0,et=null,X.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(t),e.unpackColorSpace=ze._getUnpackColorSpace()}};var om={type:"change"},lu={type:"start"},cm={type:"end"},id=new zs,lm=new Ri,N3=Math.cos(70*Wf.DEG2RAD),zn=new I,yi=2*Math.PI,Je={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ou=1e-6,sd=class extends ll{constructor(t,e=null){super(t,e),this.state=Je.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Di.ROTATE,MIDDLE:Di.DOLLY,RIGHT:Di.PAN},this.touches={ONE:xr.ROTATE,TWO:xr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new Fn,this._lastTargetPosition=new I,this._quat=new Fn().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new gr,this._sphericalDelta=new gr,this._scale=1,this._panOffset=new I,this._rotateStart=new lt,this._rotateEnd=new lt,this._rotateDelta=new lt,this._panStart=new lt,this._panEnd=new lt,this._panDelta=new lt,this._dollyStart=new lt,this._dollyEnd=new lt,this._dollyDelta=new lt,this._dollyDirection=new I,this._mouse=new lt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=F3.bind(this),this._onPointerDown=U3.bind(this),this._onPointerUp=O3.bind(this),this._onContextMenu=W3.bind(this),this._onMouseWheel=z3.bind(this),this._onKeyDown=G3.bind(this),this._onTouchStart=V3.bind(this),this._onTouchMove=H3.bind(this),this._onMouseDown=B3.bind(this),this._onMouseMove=k3.bind(this),this._interceptControlDown=X3.bind(this),this._interceptControlUp=q3.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Je.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(om),this.update(),this.state=Je.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;zn.copy(e).sub(this.target),zn.applyQuaternion(this._quat),this._spherical.setFromVector3(zn),this.autoRotate&&this.state===Je.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=yi:i>Math.PI&&(i-=yi),s<-Math.PI?s+=yi:s>Math.PI&&(s-=yi),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(zn.setFromSpherical(this._spherical),zn.applyQuaternion(this._quatInverse),e.copy(this.target).add(zn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=zn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=zn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(id.origin.copy(this.object.position),id.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(id.direction))<N3?this.object.lookAt(this.target):(lm.setFromNormalAndCoplanarPoint(this.object.up,this.target),id.intersectPlane(lm,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ou||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ou||this._lastTargetPosition.distanceToSquared(this.target)>ou?(this.dispatchEvent(om),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?yi/60*this.autoRotateSpeed*t:yi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){zn.setFromMatrixColumn(e,0),zn.multiplyScalar(-t),this._panOffset.add(zn)}_panUp(t,e){this.screenSpacePanning===!0?zn.setFromMatrixColumn(e,1):(zn.setFromMatrixColumn(e,0),zn.crossVectors(this.object.up,zn)),zn.multiplyScalar(t),this._panOffset.add(zn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;zn.copy(s).sub(this.target);let r=zn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(yi*this._rotateDelta.x/e.clientHeight),this._rotateUp(yi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(yi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-yi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(yi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-yi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(yi*this._rotateDelta.x/e.clientHeight),this._rotateUp(yi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new lt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function U3(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function F3(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function O3(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(cm),this.state=Je.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function B3(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Di.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Je.DOLLY;break;case Di.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Je.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Je.ROTATE}break;case Di.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Je.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Je.PAN}break;default:this.state=Je.NONE}this.state!==Je.NONE&&this.dispatchEvent(lu)}function k3(n){switch(this.state){case Je.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Je.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Je.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function z3(n){this.enabled===!1||this.enableZoom===!1||this.state!==Je.NONE||(n.preventDefault(),this.dispatchEvent(lu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(cm))}function G3(n){this.enabled!==!1&&this._handleKeyDown(n)}function V3(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case xr.ROTATE:if(this.enableRotate===!1){this.state=Je.NONE;break}this._handleTouchStartRotate(n),this.state=Je.TOUCH_ROTATE;break;case xr.PAN:if(this.enablePan===!1){this.state=Je.NONE;break}this._handleTouchStartPan(n),this.state=Je.TOUCH_PAN;break;default:this.state=Je.NONE}break;case 2:switch(this.touches.TWO){case xr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Je.TOUCH_DOLLY_PAN;break;case xr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Je.TOUCH_DOLLY_ROTATE;break;default:this.state=Je.NONE}break;default:this.state=Je.NONE}this.state!==Je.NONE&&this.dispatchEvent(lu)}function H3(n){switch(this._trackPointer(n),this.state){case Je.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Je.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Je.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Je.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Je.NONE}}function W3(n){this.enabled!==!1&&n.preventDefault()}function X3(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function q3(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Qa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ni=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},$3=new Vr(-1,1,1,-1,0,1),cu=class extends Ce{constructor(){super(),this.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new te([0,2,0,0,2,0],2))}},Y3=new cu,Mr=class{constructor(t){this._mesh=new Ue(Y3,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,$3)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var rd=class extends Ni{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ze?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ks.clone(t.uniforms),this.material=new Ze({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Mr(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Rl=class extends Ni{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ad=class extends Ni{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var od=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new lt);this._width=i.width,this._height=i.height,e=new gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ri}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new rd(Qa),this.copyPass.material.blending=$s,this.timer=new ol}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Rl!==void 0&&(a instanceof Rl?i=!0:a instanceof ad&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new lt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ld=class extends Ni{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new jt}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var hm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new jt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var to=class n extends Ni{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new lt(t.x,t.y):new lt(256,256),this.clearColor=new jt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new gn(r,a,{type:ri,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new gn(r,a,{type:ri,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new gn(r,a,{type:ri,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=hm;this.highPassUniforms=Ks.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ze({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new lt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ks.clone(Qa.uniforms),this.blendMaterial=new Ze({uniforms:this.copyUniforms,vertexShader:Qa.vertexShader,fragmentShader:Qa.fragmentShader,premultipliedAlpha:!0,blending:Xr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new jt,this._oldClearAlpha=1,this._basic=new Pi,this._fsQuad=new Mr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new lt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Ze({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new lt(.5,.5)},direction:{value:new lt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Ze({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};to.BlurDirectionX=new lt(1,0);to.BlurDirectionY=new lt(0,1);var Pl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var cd=class extends Ni{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ks.clone(Pl.uniforms),this.material=new Va({name:Pl.name,uniforms:this.uniforms,vertexShader:Pl.vertexShader,fragmentShader:Pl.fragmentShader}),this._fsQuad=new Mr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ze.getTransfer(this._outputColorSpace)===Ye&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===cl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===hl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===dl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===fl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===pl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===$r?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ul&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ie=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),ne=(n,t,e)=>n+(t-n)*e,he=(n,t,e)=>(e=ie((e-n)/(t-n)),e*e*(3-2*e));function Ht(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function hd(n,t){let e=Math.imul(n,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function wr(n,t){let e=Math.floor(n),i=Math.floor(t),s=he(0,1,n-e),r=he(0,1,t-i);return ne(ne(hd(e,i),hd(e+1,i),s),ne(hd(e,i+1),hd(e+1,i+1),s),r)}var Sr=(n,t)=>wr(n,t)*.55+wr(n*2.1+5,t*2.1+9)*.3+wr(n*4.3+1,t*4.3+3)*.15,Sn={uTime:{value:0},uNight:{value:0},uWind:{value:.3},uSnow:{value:0}},hu=new Be,dm=new _e,Cs=new I,Z3=new pi,K3=new Fn,j3=new I,J3=new I,eo=new jt,fm=new jt,ai=class{constructor(t=1){this.pos=[],this.nor=[],this.col=[],this.glow=[],this.sway=[],this.idx=[],this.stack=[new Be],this.r=Ht(t)}push(t=[0,0,0],e=[0,0,0],i=1){let s=Array.isArray(i)?i:[i,i,i],r=new Be().compose(new I(...t),new Fn().setFromEuler(new pi(...e)),new I(...s));return this.stack.push(this.stack[this.stack.length-1].clone().multiply(r)),this}pop(){return this.stack.pop(),this}add(t,e,i={}){let s=i.flat?t.index?t.toNonIndexed():t.clone():t;i.flat&&s.computeVertexNormals();let r=i.s===void 0?1:i.s,a=Array.isArray(r)?r:[r,r,r];hu.compose(j3.set(...i.p||[0,0,0]),K3.setFromEuler(Z3.set(...i.r||[0,0,0])),J3.set(...a)).premultiply(this.stack[this.stack.length-1]),dm.getNormalMatrix(hu);let o=s.attributes.position,l=s.attributes.normal,c=this.pos.length/3;s.computeBoundingBox();let h=s.boundingBox.min.y,d=Math.max(1e-4,s.boundingBox.max.y-h),u=1+(this.r()-.5)*2*(i.var||0);for(let f=0;f<o.count;f++){let g=o.getY(f);Cs.fromBufferAttribute(o,f).applyMatrix4(hu),this.pos.push(Cs.x,Cs.y,Cs.z),Cs.fromBufferAttribute(l,f).applyMatrix3(dm).normalize(),this.nor.push(Cs.x,Cs.y,Cs.z),eo.set(e),i.top&&eo.lerp(fm.set(i.top),(g-h)/d),i.moss&&Cs.y>.62&&eo.lerp(fm.set(i.moss),he(.62,.85,Cs.y)),this.col.push(eo.r*u,eo.g*u,eo.b*u),this.glow.push(i.glow||0),this.sway.push(i.sway?i.sway*(g-h)/d+(i.sway0||0):i.sway0||0)}if(s.index)for(let f=0;f<s.index.count;f++)this.idx.push(c+s.index.getX(f));else for(let f=0;f<o.count;f++)this.idx.push(c+f);return this}box(t,e,i,s,r){return this.add(new Mn(t,e,i),s,r)}cyl(t,e,i,s,r={}){return this.add(new ee(t,e,i,r.seg||14,1,!!r.open),s,r)}ball(t,e,i={}){return this.add(new ni(t,i.det??3),e,i)}bar(t,e,i,s,r={}){let a=new I(...t),o=new I(...e),l=o.clone().sub(a),c=l.length(),h=new pi().setFromQuaternion(new Fn().setFromUnitVectors(new I(0,1,0),l.normalize())),d=a.add(o).multiplyScalar(.5);return this.add(r.square?new Mn(i*2,c,i*2):new ee(i,i,c,r.seg||7),s,{...r,p:[d.x,d.y,d.z],r:[h.x,h.y,h.z]})}geometry(){let t=new Ce;return t.setAttribute("position",new te(this.pos,3)),t.setAttribute("normal",new te(this.nor,3)),t.setAttribute("color",new te(this.col,3)),t.setAttribute("aGlow",new te(this.glow,1)),t.setAttribute("aSway",new te(this.sway,1)),t.setIndex(this.idx),t}mesh(t=rs()){let e=new Ue(this.geometry(),t);return e.castShadow=e.receiveShadow=!0,e}},du;function rs(n){if(!n&&du)return du;let t=new Xs({vertexColors:!0,roughness:.82,metalness:0,...n||{}});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,Sn),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float aGlow; attribute float aSway; varying float vGlow; varying vec3 vWN; varying float vWY; uniform float uTime, uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        mat4 mI = modelMatrix;
        #ifdef USE_INSTANCING
          mI = modelMatrix * instanceMatrix;
        #endif
        vec4 w0 = mI * vec4(position, 1.);
        float sw = sin(uTime*1.6 + w0.x*.55 + w0.z*.45)*.5 + sin(uTime*2.9 + w0.x*1.2)*.22 + .25;
        transformed.x -= aSway*uWind*sw; transformed.z += aSway*uWind*sw*.3;
        vGlow = aGlow; vWN = normalize(mat3(mI)*normal); vWY = w0.y;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow; varying vec3 vWN; varying float vWY; uniform float uNight, uSnow;`).replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.88,.93,1.), smoothstep(.35,.75,vWN.y)*uSnow*step(vGlow,.01)*smoothstep(.1,.5,vWY));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vColor.rgb*vGlow*uNight;`)},n||(du=t),t}var en={x:7.8,z:-3.3,rx:3.7,rz:2.15,y:3.15},br={x:0,z:-3.4},pu=n=>8.6+Math.sin(n*.55)*.35,Q3=(n,t)=>Math.hypot(n/14.6,t/(t<0?8.6:8.2))+(Sr(n*.32+7,t*.32)-.5)*.17,um=(n,t)=>he(-9.5,-6.5,n)*(1-he(.6,2.6,n))*he(2.6,4.6,t);function tM(n,t){let e=Q3(n,t),i=um(n,t),s=ne(1.25,-1.5,he(ne(.93,.66,i),1.06+i*.03,e));s+=(Sr(n*.5,t*.5+3)-.5)*.35*(1-he(.8,1,e)),s+=he(4,-7,t)*.55*(1-he(.78,.98,e)),s-=he(1.06,1.35,e)*.7;let r=Sr(n*.7+31,t*.7+11)-.5,a=1-he(.84,1,Math.hypot((n+.2)/4.7,(t+3.5)/3.3)+r*.22),o=1-he(.86,1,Math.hypot((n-7.6)/5.5,(t+3)/3.55)+r*.16);s+=Math.max(a*2.5,o*1.75);let l=Math.hypot((n-en.x)/en.rx,(t-en.z)/en.rz);if(s=ne(s,en.y-1+l*l*.55,1-he(.92,1.12,l)),t>-1.6&&t<.7&&(s=Math.min(s,ne(s,en.y-.32,1-he(.45,.75,Math.abs(n-8.6))))),t>.45){let c=ne(1.15,1.7,he(.5,7,t));s=ne(s,Math.min(s,-.5),(1-he(c*.62,c,Math.abs(n-pu(t))))*he(.45,.8,t))}return s}var eM=[[[-4.6,2],[-3,2.7],[-1,2.6],[1,2.3],[3,2.1],[5,3.2],[6.4,5.2],[6.2,7]],[[1,2.3],[.4,1.1],[.1,0]],[[-3,2.7],[-3.4,4.5],[-3.4,6.5]],[[-4.6,2],[-7,.6],[-9,-1.6]],[[.4,-1.4],[2.4,-2.2],[4.2,-3.5]]];function nM(n,t){let e=9;for(let i of eM)for(let s=0;s<i.length-1;s++){let[r,a]=i[s],[o,l]=i[s+1],c=o-r,h=l-a,d=ie(((n-r)*c+(t-a)*h)/(c*c+h*h));e=Math.min(e,Math.hypot(n-r-c*d,t-a-h*d))}return e}var $e=.2,Zn=-27,Kn=-21,Se=271,bn=211,Mi=Se*bn,ro=-2.2,no=9,Jr=new Float32Array(Mi),Re=new Float32Array(Mi),In=new Uint8Array(Mi),fu=new Float32Array(Mi),dd=new Float32Array(Mi),Il=new Float32Array(Mi),uu=new Float32Array(Mi),fd=new Float32Array(Mi),Yn=-99,yn=new Float32Array(Mi).fill(Yn),io=new Uint8Array(Mi);function wi(n,t){let e=he(1.75,2.35,Math.hypot(n-br.x,t-br.z));e=Math.min(e,he(1.12,1.3,Math.hypot((n-en.x)/en.rx,(t-en.z)/en.rz))),t>-1.8&&t<7.6&&(e=Math.min(e,he(1.7,2.3,Math.abs(n-pu(Math.max(t,.4))))));let i=Math.max(2.7-n,n-14.4,0),s=Math.max(6.7-t,t-9.9,0);return e=Math.min(e,he(.05,.8,Math.hypot(i,s))),e}for(let n=0;n<bn;n++)for(let t=0;t<Se;t++){let e=n*Se+t,i=Zn+t*$e,s=Kn+n*$e;Jr[e]=Re[e]=Math.max(ro,tM(i,s)),fu[e]=nM(i,s),dd[e]=um(i,s),Il[e]=Sr(i*.8+50,s*.8+50),uu[e]=wr(i*3.3+90,s*3.3+90),fd[e]=wi(i,s)}function be(n,t){let e=(n-Zn)/$e,i=(t-Kn)/$e;if(e<0||i<0||e>=Se-1||i>=bn-1)return ro;let s=e|0,r=i|0,a=e-s,o=i-r,l=r*Se+s;return(Re[l]*(1-a)+Re[l+1]*a)*(1-o)+(Re[l+Se]*(1-a)+Re[l+Se+1]*a)*o}var so=(n,t,e)=>{let i=Math.round((t-Zn)/$e),s=Math.round((e-Kn)/$e);return i<0||s<0||i>=Se||s>=bn?0:n[s*Se+i]},_i=(n,t)=>{let e=Math.round((n-Zn)/$e),i=Math.round((t-Kn)/$e);if(e<0||i<0||e>=Se||i>=bn)return null;let s=yn[i*Se+e];return s>Yn&&s>be(n,t)-.03?s:null},Tr=(n,t)=>{let e=_i(n,t);return e!==null?e:be(n,t)<0?0:null},Qr=(n,t,e=.15)=>Math.hypot(be(n+e,t)-be(n-e,t),be(n,t+e)-be(n,t-e))/(2*e),mu=[null,{n:"C\u1ECF",c:"#7db043"},{n:"C\xE1t",c:"#f0cf98"},{n:"\u0110\xE1",c:"#a8978c"},{n:"\u0110\u01B0\u1EDDng \u0111\u1EA5t",c:"#d6b083"},{n:"Tuy\u1EBFt",c:"#cfdbee"},{n:"\u0110\u1EA5t ru\u1ED9ng",c:"#6b4731"},{n:"L\xE1t \u0111\xE1",c:"#b9b2ae"},{n:"C\u1ECF v\xE0ng",c:"#d9b545"},{n:"\u0110\u1ED3ng hoa",c:"#c98bd0"}],Ln=Object.fromEntries(Object.entries({G1:"#5f9e34",G2:"#8dbb45",G3:"#4a8434",SA:"#f3d3a0",SW:"#c99f6c",RK:"#a08f88",R2:"#c4aa94",PA:"#dcb98a",SB:"#3fa7a3",SN:"#f3f7ff",SO:"#5e3d2a",S2:"#7a5238",CB:"#c2bab5",C2:"#8f8782",Y1:"#cda63a",Y2:"#ecd062"}).map(([n,t])=>[n,new jt(t)])),ud=class{constructor(t){Object.assign(this,{S:$e,X0:Zn,Z0:Kn,NX:Se,NZ:bn,HG:Re,WG:yn,DRY:Yn,streams:[]}),this.edited=!1,this.load(t);let e=new Float32Array(Mi*3),i=[];this.col=new Float32Array(Mi*3),this.nor=new Float32Array(Mi*3),this.pos=e;for(let a=0;a<bn;a++)for(let o=0;o<Se;o++){let l=a*Se+o;e[l*3]=Zn+o*$e,e[l*3+1]=Re[l],e[l*3+2]=Kn+a*$e,o<Se-1&&a<bn-1&&i.push(l,l+Se,l+1,l+1,l+Se,l+Se+1)}let s=this.g=new Ce,r=new Float32Array(Mi);s.setAttribute("position",new on(e,3)),s.setAttribute("normal",new on(this.nor,3)),s.setAttribute("color",new on(this.col,3)),s.setAttribute("aGlow",new on(r,1)),s.setAttribute("aSway",new on(r,1)),s.setIndex(i),this.mesh=new Ue(s,rs()),this.mesh.receiveShadow=this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.paintRect(0,0,Se-1,bn-1),this.group=new an,this.group.add(this.mesh)}paintRect(t,e,i,s){let r=new jt,a=new jt,{col:o,nor:l,pos:c}=this,h=(d,u,f)=>a.copy(d).lerp(u,f);t=Math.max(0,t-1),e=Math.max(0,e-1),i=Math.min(Se-1,i+1),s=Math.min(bn-1,s+1);for(let d=e;d<=s;d++)for(let u=t;u<=i;u++){let f=d*Se+u,g=Re[f],y=Il[f],m=uu[f],p=(Re[d*Se+Math.min(Se-1,u+1)]-Re[d*Se+Math.max(0,u-1)])/(2*$e),x=(Re[Math.min(bn-1,d+1)*Se+u]-Re[Math.max(0,d-1)*Se+u])/(2*$e),_=Math.hypot(p,x),M=1/Math.hypot(p,1,x);l[f*3]=-p*M,l[f*3+1]=M,l[f*3+2]=-x*M,c[f*3+1]=g;let T=()=>r.copy(Ln.G1).lerp(Ln.G2,he(.35,.7,y)).lerp(Ln.G3,he(.6,.95,m)*.45),w=In[f],v=he(.9,1.5,_),S=0;w===0?(T(),r.lerp(Ln.PA,(1-he(.3,.5,fu[f]+(m-.5)*.28))*.92),S=Math.max(dd[f]*he(1.35,1,g+(y-.5)*.5),he(.42,.2,g))):w===1?T():w===2?S=1:w===3?r.copy(Ln.RK).lerp(Ln.R2,m):w===4?r.copy(Ln.PA).multiplyScalar(.93+y*.14):w===5?(r.copy(Ln.SN).multiplyScalar(.95+y*.08),v*=.55):w===6?r.copy(Ln.SO).lerp(Ln.S2,Math.floor(d/2)%2*.8):w===7?r.copy(Ln.CB).lerp(Ln.C2,u%3===0||(d+Math.floor(u/3)%2)%3===0?.55:m*.25):w===8?r.copy(Ln.Y1).lerp(Ln.Y2,m):w===9&&(T(),r.lerp(a.set(m>.5?"#d58fd6":"#f3a9bf"),he(.45,.8,m)*.55)),S&&r.lerp(h(Ln.SA,Ln.SW,he(.22,-.02,g)),S),w!==3&&r.lerp(h(Ln.RK,Ln.R2,m),v*(1-S*.8)),w&&w!==2&&g<.2&&r.lerp(Ln.SW,he(.2,-.1,g)),r.lerp(Ln.SB,he(-.15,-1.2,g)*.8);let L=.93+m*.14;o[f*3]=r.r*L,o[f*3+1]=r.g*L,o[f*3+2]=r.b*L}for(let d of["position","normal","color"])this.g.attributes[d].needsUpdate=!0;this.tex&&(this.tex.needsUpdate=!0)}brush(t,e,i,s,r,a,o){if(t==="lake")return this.lake(e,i,s,r,o);if(t==="dry")return this.dry(e,i,s);let l=Math.max(0,Math.floor((e-s-Zn)/$e)),c=Math.min(Se-1,Math.ceil((e+s-Zn)/$e)),h=Math.max(0,Math.floor((i-s-Kn)/$e)),d=Math.min(bn-1,Math.ceil((i+s-Kn)/$e)),u=!1;if(c<l||d<h)return!1;let f=t==="smooth"?Re.slice():Re,g=ie(a*(1.2+r*5));for(let y=h;y<=d;y++)for(let m=l;m<=c;m++){let p=y*Se+m,x=Math.hypot(Zn+m*$e-e,Kn+y*$e-i)/s;if(x>1)continue;let _=fd[p];if(_<.5&&(u=!0),typeof t=="number"){x+(uu[p]-.5)*.22<.93&&(In[p]=t);continue}let M=(1-he(.15,1,x))*_,T=Re[p];if(t==="up")T+=M*a*(1.2+r*5);else if(t==="down")T-=M*a*(1.2+r*5);else if(t==="flat")T=ne(T,o,(1-he(.7,1,x))*_*g);else if(t==="step")T=ne(T,o+.5+r*2.2,(1-he(.84,1,x+(Il[p]-.5)*.12))*_*ie(g*1.6));else if(t==="smooth"){let w=0,v=0;for(let S=-2;S<=2;S++)for(let L=-2;L<=2;L++){let C=ie(y+S,0,bn-1)*Se+ie(m+L,0,Se-1);w+=f[C],v++}T=ne(T,w/v,(1-he(.5,1,x))*_*g)}else t==="orig"&&(T=ne(T,Jr[p],(1-he(.6,1,x))*g),x<.9&&(In[p]=0));Re[p]=ie(T,ro,no)}return this.edited=!0,typeof t!="number"&&this.guard(l,h,c,d),this.paintRect(l,h,c,d),u}guard(t,e,i,s){for(let r=Math.max(1,e-2);r<=Math.min(bn-2,s+2);r++)for(let a=Math.max(1,t-2);a<=Math.min(Se-2,i+2);a++){let o=r*Se+a;if(yn[o]>Yn)if(Re[o]>yn[o]+.02)yn[o]=Yn;else continue;if(io[o])continue;let l=Yn;for(let c=-1;c<=1;c++)for(let h=-1;h<=1;h++)l=Math.max(l,yn[o+c*Se+h]);l>Yn&&Re[o]<l+.06&&(Re[o]=l+.06)}}box(t,e,i){return[Math.max(1,Math.floor((t-i-Zn)/$e)),Math.max(1,Math.floor((e-i-Kn)/$e)),Math.min(Se-2,Math.ceil((t+i-Zn)/$e)),Math.min(bn-2,Math.ceil((e+i-Kn)/$e))]}lake(t,e,i,s,r){let[a,o,l,c]=this.box(t,e,i*1.6+.6),h=.45+s*.9,d=!1;for(let u=o;u<=c;u++)for(let f=a;f<=l;f++){let g=u*Se+f,y=Math.hypot(Zn+f*$e-t,Kn+u*$e-e),m=y/i+(Il[g]-.5)*.22;if(!(m>1.6)){if(fd[g]<.75){m<1&&(d=!0);continue}if(m<.92){let p=r-.16-h*Math.pow(Math.max(0,1-m/.92),.55);Re[g]=ie(Math.max(Math.min(Re[g],p),r-h-.3),ro,no),yn[g]=r,(In[g]===0||In[g]===1)&&(In[g]=2)}else if(yn[g]===Yn&&!io[g]){let p=(m-.92)*i;Re[g]=Math.min(Math.max(Re[g],r+.1-Math.max(0,p-.35)*1.5),Math.max(r+.12+p*1.5,Jr[g]>Re[g]?Re[g]:0))}}}return this.edited=!0,this.guard(a,o,l,c),this.paintRect(a,o,l,c),d}dry(t,e,i){let[s,r,a,o]=this.box(t,e,i);for(let c=r;c<=o;c++)for(let h=s;h<=a;h++){let d=c*Se+h;Math.hypot(Zn+h*$e-t,Kn+c*$e-e)>i||yn[d]===Yn||(Re[d]=Math.max(Re[d],yn[d]+.03),yn[d]=Yn,In[d]===2&&(In[d]=0))}let l=this.streams.length;return this.streams=this.streams.filter(c=>!c.p.some(h=>Math.hypot(h[0]-t,h[1]-e)<i)),this.streams.length!==l&&this.mask(),this.edited=!0,this.paintRect(s,r,a,o),!1}at(t,e){return be(t,e)}waterAt(t,e){return Tr(t,e)}get watery(){return this.streams.length>0||yn.some(t=>t>Yn)}mask(){io.fill(0);for(let t of this.streams)for(let[e,i]of t.p){let[s,r,a,o]=this.box(e,i,t.w*1.15);for(let l=r;l<=o;l++)for(let c=s;c<=a;c++)Math.hypot(Zn+c*$e-e,Kn+l*$e-i)<t.w*1.15&&(io[l*Se+c]=1)}}descend(t,e,i=0,s=0,r=170){let a=[[t,e]],o=0,l=_i(t,e);if(l!==null&&!i&&!s){let h=1e9;for(let d=0;d<48;d++){let u=d/48*6.283,f=Math.cos(u),g=Math.sin(u),y=0;for(;y<14&&_i(t+f*y,e+g*y)!==null;)y+=.2;let m=be(t+f*(y+1.3),e+g*(y+1.3))+y*.06;m<h&&wi(t+f*(y+1),e+g*(y+1))>.8&&(h=m,i=f,s=g)}}let c=l;for(let h=0;h<r;h++){let d=_i(t,e);if(c!==null&&d===null){c=null;for(let u=0;u<3;u++)t+=i*.25,e+=s*.25,a.push([t,e])}if(c===null){let f=(be(t+.45,e)-be(t-.45,e))/.9,g=(be(t,e+.45)-be(t,e-.45))/(2*.45),y=Math.hypot(f,g);if(y<.035){if(++o>14)break}else{o=0;let p=ie(y*1.6,.18,.7);i=i*(1-p)-f/y*p,s=s*(1-p)-g/y*p}let m=Math.hypot(i,s)||1;i/=m,s/=m}if(t+=i*.25,e+=s*.25,wi(t,e)<.75)break;if(a.push([t,e]),be(t,e)<-.25||c===null&&_i(t,e)!==null&&h>8){t+=i*.4,e+=s*.4,a.push([t,e]);break}}return a}stream(t,e){let i=[],s=null;for(let x of t){if(!s){i.push([...x]),s=[...x];continue}let _;for(;(_=Math.hypot(x[0]-s[0],x[1]-s[1]))>=.22;)s=[s[0]+(x[0]-s[0])/_*.22,s[1]+(x[1]-s[1])/_*.22],i.push(s)}for(let x=0;x<3;x++)for(let _=1;_<i.length-1;_++)i[_]=[(i[_-1][0]+i[_][0]*2+i[_+1][0])/4,(i[_-1][1]+i[_][1]*2+i[_+1][1])/4];if(i.length<6)return"K\xE9o d\xE0i th\xEAm m\u1ED9t ch\xFAt, t\u1EEB ch\u1ED7 cao xu\u1ED1ng ch\u1ED7 th\u1EA5p";let r=_i(...i[0]);if(r===null&&be(...i[0])<.25)return"H\xE3y b\u1EAFt \u0111\u1EA7u t\u1EEB h\u1ED3 ho\u1EB7c ch\u1ED7 \u0111\u1EA5t cao";let a=[],o=[],l=r!==null?r:be(...i[0])-.1,c=r===null,h="",d=r===null;for(let x of i){if(wi(...x)<.75){h="fixed";break}let _=_i(...x),M=be(...x);if(!c){if(_!==null&&Math.abs(_-r)<.05){o.push(x),a.push(r);continue}c=!0}if(_!==null&&_<l+.05&&(o.push(x),a.push(Math.min(l,_)),h="lake",o.length>4))break;if(M<-.25){o.push(x),a.push(Math.min(l,0)),h="sea";break}if(M>l+1.1){h="up";break}l=Math.min(l-.003,M-.1),M<.12&&(l=Math.min(l,Math.max(M,0))),o.push(x),a.push(l)}if(o.length<6)return h==="up"?"N\u01B0\u1EDBc ch\u1EC9 ch\u1EA3y t\u1EEB cao xu\u1ED1ng th\u1EA5p":"\u0110o\u1EA1n n\xE0y qu\xE1 ng\u1EAFn ho\u1EB7c ch\u1EA1m v\xF9ng c\u1ED1 \u0111\u1ECBnh";let u=[1e9,1e9,-1e9,-1e9];for(let[x,_]of o)u=[Math.min(u[0],x),Math.min(u[1],_),Math.max(u[2],x),Math.max(u[3],_)];let f=e*1.8+.3,[g,y]=this.box(u[0]-f,u[1]-f,0),[,,m,p]=this.box(u[2]+f,u[3]+f,0);for(let x=y;x<=p;x++)for(let _=g;_<=m;_++){let M=x*Se+_,T=Zn+_*$e,w=Kn+x*$e,v=1e9,S=0;for(let C=0;C<o.length;C++){let B=(o[C][0]-T)**2+(o[C][1]-w)**2;B<v&&(v=B,S=C)}if(v=Math.sqrt(v),v>e*1.8+.2||fd[M]<.7||yn[M]>Yn)continue;let L=a[S]-.24;v<e*1.05?Re[M]=Math.min(Re[M],L+he(e*.55,e*1.05,v)*.3):(Re[M]=Math.min(Re[M],Math.max(a[S]+.1+(v-e)*1.7,L)),Re[M]<a[S]+.05&&Re[M]>a[S]-.45&&(Re[M]=a[S]+.05)),v<e*.9&&In[M]===0&&(In[M]=3)}if(this.streams.push({w:+e.toFixed(2),p:o.map(x=>x.map(_=>+_.toFixed(2)))}),this.mask(),this.edited=!0,d&&this.lake(o[0][0],o[0][1],e*1.35+.25,.2,a[0]+.02),h!=="sea"&&h!=="lake"){let x=o[o.length-1];be(...x)>.2&&this.lake(x[0],x[1],e*1.6+.45,.3,a[a.length-1])}return this.guard(g,y,m,p),this.paintRect(g,y,m,p),null}mount(t,e,i,s,r,a){let o=Math.max(1.7,i),l=o*1.6;for(let _=0;_<24;_++)for(let M of[.5,1])if(wi(t+Math.cos(_/24*6.283)*l*M,e+Math.sin(_/24*6.283)*l*M)<.75)return"Ch\u1ECDn ch\u1ED7 c\xE1ch xa h\u1EA3i \u0111\u0103ng, h\u1ED3 ch\xEDnh v\xE0 b\u1EBFn t\xE0u h\u01A1n m\u1ED9t ch\xFAt";let c=Math.max(be(t,e),.5),h=Math.min(no-.6,c+1.5+s*2.4),[d,u,f,g]=this.box(t,e,l*1.3);for(let _=u;_<=g;_++)for(let M=d;M<=f;M++){let T=_*Se+M,w=Math.hypot(Zn+M*$e-t,Kn+_*$e-e)/l+(Il[T]-.5)*.3;yn[T]>Yn&&w<1.05&&(yn[T]=Yn),Re[T]=Math.max(Re[T],ne(h,Re[T],he(.86,1.04,w)),c*.8*(1-he(1,1.3,w))+Re[T]*he(1,1.3,w)),w<1&&In[T]!==5&&(In[T]=0)}this.edited=!0;let y=Math.hypot(r,a)||1;r/=y,a/=y,this.lake(t-r*o*.12,e-a*o*.12,o*.98,.5,h-.14);let m=[];for(let _=0;_<l*1.18;_+=.22)m.push([t+r*_,e+a*_]);let p=m[m.length-1],x=this.stream([...m,...this.descend(p[0],p[1],r,a)],ie(o*.3,.42,1.1));return this.guard(d,u,f,g),this.paintRect(d,u,f,g),x}open(t){this.load(t),t||(this.edited=!1),this.mask(),this.paintRect(0,0,Se-1,bn-1)}snap(){return{h:Re.slice(),p:In.slice(),w:yn.slice(),s:this.streams.slice(),e:this.edited}}restore(t){Re.set(t.h),In.set(t.p),yn.set(t.w),this.streams=t.s.slice(),this.mask(),this.edited=t.e,this.paintRect(0,0,Se-1,bn-1)}reset(){Re.set(Jr),In.fill(0),yn.fill(Yn),io.fill(0),this.streams=[],this.edited=!1,this.paintRect(0,0,Se-1,bn-1)}hit(t,e=!0){let i=t.origin,s=t.direction,r=new I,a=s.y<0&&i.y>no+.2?(no+.2-i.y)/s.y:0,o=a,l=e?0:ro;for(let c=0;c<900&&a<150;c++){r.copy(i).addScaledVector(s,a);let h=Math.max(be(r.x,r.z),l,e?_i(r.x,r.z)??l:l),d=r.y-h;if(d<=0){let u=o,f=a;for(let g=0;g<12;g++){let y=(u+f)/2;r.copy(i).addScaledVector(s,y),r.y>Math.max(be(r.x,r.z),l,e?_i(r.x,r.z)??l:l)?u=y:f=y}return r.y=Math.max(be(r.x,r.z),l,e?_i(r.x,r.z)??l:l),r}o=a,a+=Math.max(.06,d*.3)}return null}save(){if(!this.edited)return null;let t={h:{},p:{},w:{},s:this.streams},e=i=>{let s="";for(let r=0;r<i.length;r++)s+=String.fromCharCode(i[r]);return btoa(s)};for(let i=0;i*16<bn;i++)for(let s=0;s*16<Se;s++){let r=new Int16Array(256),a=new Uint8Array(256),o=new Int16Array(256),l=0,c=0,h=0;for(let u=0;u<16;u++)for(let f=0;f<16;f++){let g=s*16+f,y=i*16+u;if(g>=Se||y>=bn)continue;let m=y*Se+g;l|=r[u*16+f]=Math.round((Re[m]-Jr[m])*200),c|=a[u*16+f]=In[m],yn[m]>Yn&&(h|=o[u*16+f]=Math.max(1,Math.round(yn[m]*200)))}let d=s+"_"+i;l&&(t.h[d]=e(new Uint8Array(r.buffer))),c&&(t.p[d]=e(a)),h&&(t.w[d]=e(new Uint8Array(o.buffer)))}return t}load(t){if(Re.set(Jr),In.fill(0),yn.fill(Yn),this.streams=[],!t)return;let e=s=>{let r=atob(s),a=new Uint8Array(r.length);for(let o=0;o<r.length;o++)a[o]=r.charCodeAt(o);return a},i=(s,r)=>{for(let a in s||{})try{let[o,l]=a.split("_").map(Number),c=e(s[a]);for(let h=0;h<16;h++)for(let d=0;d<16;d++){let u=o*16+d,f=l*16+h;u<Se&&f<bn&&r(f*Se+u,c,h*16+d)}}catch{}};i(t.h,(s,r,a)=>{let o=r[a*2]|r[a*2+1]<<8;Re[s]=ie(Jr[s]+(o>32767?o-65536:o)/200,ro,no)}),i(t.p,(s,r,a)=>{In[s]=r[a]<mu.length?r[a]:0}),i(t.w,(s,r,a)=>{let o=r[a*2]|r[a*2+1]<<8;yn[s]=o?o/200:Yn}),this.streams=(Array.isArray(t.s)?t.s:[]).filter(s=>s&&s.w>0&&Array.isArray(s.p)&&s.p.length>3),this.mask(),this.edited=!0}dress(t,e=6500){if(!this.rocks){this.rocks=[],this.dressG=new an,this.group.add(this.dressG);for(let p=0;p<12;p++){let x=new ai(p);x.add(Ll(p*13+3),"#ffffff",{moss:p<6?"#9fd45a":null});let _=new hr(x.geometry(),rs(),260);_.castShadow=_.receiveShadow=!0,_.frustumCulled=!1,this.rocks.push(_),this.dressG.add(_)}let m=new ai(2);for(let p=0;p<4;p++){let x=p*1.7;m.add(new $n(.034,.2+p%2*.07,3,1,!0),"#ffffff",{p:[Math.cos(x)*.05,.1,Math.sin(x)*.05],r:[Math.sin(x)*.35,x,-Math.cos(x)*.35],sway:.1})}this.grass=new hr(m.geometry(),rs(),e),this.grass.receiveShadow=!0,this.grass.frustumCulled=!1,this.dressG.add(this.grass)}let i=new qn,s=new jt,r=new Array(12).fill(0),a=["#a8998f","#b8a596","#c9b19a","#9b8f8c","#b09f92"],o=[],l=new Map,c=(m,p)=>Math.round(m/1.1)+"_"+Math.round(p/1.1),h=(m,p,x)=>{if(so(io,m,p)||_i(m,p)!==null)return!0;for(let _ of t)if(Math.hypot(_.x-m,_.z-p)<_.r+x)return!0;return!1};for(let m=0;m<92;m++)for(let p=0;p<118;p++){let x=Ht(p*7919+m*104729+17),_=Zn+.6+(p+x())*.45,M=Kn+.4+(m+x())*.45,T=be(_,M);if(T<-.5)continue;let w=Qr(_,M),v=x(),S=so(In,_,M),L=0,C=0,B=!0,G=M>.2&&M<7.5?Math.abs(_-pu(M)):9;if(Math.abs(_-8.6)<1&&M>-1.8&&M<1.4||G<1.05||Math.hypot(_-br.x,M-br.z)<1.55||_>2.6&&_<14.4&&M>6.6&&M<9.9||(w>1.3&&T>1&&v<.62?(L=.42+x()*.42,C=T-.14):T>-.45&&T<.75&&w>.3&&v<.3&&so(dd,_,M)<.35&&S!==2?(L=.32+x()*.6,C=T-.08,B=T>.3):S===3&&w<1.3&&v<.1&&(L=.2+x()*.3,C=T-.05,B=!1),!L||h(_,M,-.1)))continue;let P=c(_,M),O=!1;for(let Y=-1;Y<=1&&!O;Y++)for(let W=-1;W<=1&&!O;W++)for(let et of l.get(Math.round(_/1.1)+Y+"_"+(Math.round(M/1.1)+W))||[])if(Math.hypot(et[0]-_,et[1]-M)<(et[2]+L)*.47){O=!0;break}if(O)continue;l.has(P)||l.set(P,[]),l.get(P).push([_,M,L]);let V=(B&&S!==5?0:6)+(x()*6|0);r[V]>=260||(i.position.set(_,C,M),i.rotation.set((x()-.5)*.5,x()*6,(x()-.5)*.5),i.scale.set(L*(.9+x()*.4),L*(.8+x()*.5),L*(.85+x()*.3)),i.updateMatrix(),this.rocks[V].setMatrixAt(r[V],i.matrix),s.set(a[x()*5|0]),S===5&&s.lerp(new jt("#fff"),.5),s.multiplyScalar(.92+x()*.16),this.rocks[V].setColorAt(r[V]++,s))}this.rocks.forEach((m,p)=>{m.count=r[p],m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0)});let d=[],u=262,f=202;for(let m=0;m<f;m++)for(let p=0;p<u;p++){let x=Ht(p*6151+m*49157+5),_=Zn+(p+x())*.206,M=Kn+(m+x())*.207,T=be(_,M),w=so(In,_,M);T<.6||!(w===0||w===1||w>=8)||w===0&&(so(fu,_,M)<.5||so(dd,_,M)*he(1.25,.9,T)>.5)||x()>.2+Sr(_*.9+40,M*.9+40)*(w?1.25:1.05)||Qr(_,M)>.75||h(_,M,.05)||Math.hypot((_-en.x)/(en.rx+.3),(M-en.z)/(en.rz+.3))<1||Math.hypot(_-br.x,M-br.z)<1.6||d.push([_,M,T,x(),x(),x(),x(),w])}let g=Math.max(1,d.length/e),y=0;for(let m=0;m<d.length&&y<e;m+=g){let[p,x,_,M,T,w,v,S]=d[m|0];i.position.set(p,_-.02,x),i.rotation.set(0,M*6,0),i.scale.setScalar(.75+T*.9),i.updateMatrix(),this.grass.setMatrixAt(y,i.matrix);let L=w<(S===9?.45:.02);s.set(L?["#ffffff","#ffd84a","#ff9fc0","#c79bff"][v*4|0]:S===8?["#e0bb45","#c99f33","#f0d56a"][v*3|0]:["#79ad3d","#94c24b","#5f9a37","#a9cf5a"][v*4|0]),this.grass.setColorAt(y++,s)}this.grass.count=y,this.grass.instanceMatrix.needsUpdate=!0,this.grass.instanceColor&&(this.grass.instanceColor.needsUpdate=!0)}};function Ll(n,t=1){let e=new ni(1,t),i=e.attributes.position,s=Ht(n),r=[...Array(7)].map(()=>[new I(s()-.5,s()*.9-.35,s()-.5).normalize(),.62+s()*.3]),a=new I;for(let o=0;o<i.count;o++){a.fromBufferAttribute(i,o);for(let[l,c]of r){let h=a.dot(l);h>c&&a.addScaledVector(l,c-h)}i.setXYZ(o,a.x,a.y,a.z)}return e.computeVertexNormals(),e}var Si=n=>new jt(n),Tn={uZen:{value:Si("#2f7fdc")},uHor:{value:Si("#bfe2fb")},uGlow:{value:Si("#ffb45e")},uGlowK:{value:0},uSun:{value:new I(0,1,0)},uSunC:{value:Si("#fff")},uMoon:{value:new I},uMoonC:{value:Si("#cfe0ff")},uLit:{value:Si("#fff")},uShade:{value:Si("#9db7da")},uKey:{value:new I(0,1,0)},uFog:{value:0},uFlash:{value:0}},ao=`
uniform vec3 uZen,uHor,uGlow,uSun,uSunC,uMoon,uMoonC; uniform float uGlowK,uFlash,uFog;
vec3 skyCol(vec3 d){
  float h=max(d.y,0.); vec3 c=mix(uHor,uZen,pow(smoothstep(0.,.5,h),.62));
  float ca=dot(d.xz,uSun.xz)/max(length(d.xz)*length(uSun.xz),1e-4);
  float g=(exp(-(1.-ca)*5.)+.12*(1.+ca))*exp(-h*3.4)*uGlowK;
  c=mix(c,uGlow,clamp(g,0.,.95)); return c+uFlash*vec3(.5,.55,.7);
}`,ta=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`,as=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;function pm(){let n={...Tn,...Sn,uStar:{value:0},uPhase:{value:.2}},t=new Ue(new cn(400,48,32),new Ze({uniforms:n,side:si,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vD; uniform float uStar,uPhase,uTime; ${ta}${ao}
    void main(){
      vec3 d=normalize(vD), c=skyCol(d);
      vec2 q=vec2(atan(d.x,-d.z),asin(d.y))*46.; vec2 id=floor(q),f=fract(q)-.5; float r=h21(id);
      vec2 o=vec2(h21(id+3.)-.5,h21(id+7.)-.5)*.7; float sz=.03+.05*h21(id+11.);
      float s=step(.86,r)*smoothstep(sz,0.,length(f-o))*(.55+.45*sin(uTime*(1.+r*2.)+r*90.));
      c+=s*uStar*vec3(1.,.96,.85)*1.6*smoothstep(.02,.2,d.y);
      float sd=dot(d,uSun); c+=uSunC*(smoothstep(.9982,.9986,sd)*2.2+pow(max(sd,0.),260.)*.5+pow(max(sd,0.),40.)*.12);
      vec3 mu=normalize(cross(vec3(0,1,0),uMoon)),mv=cross(uMoon,mu); vec2 p=vec2(dot(d,mu),dot(d,mv))/.034; float pr=length(p);
      if(dot(d,uMoon)>0.){
        float disc=smoothstep(1.,.95,pr); vec3 n=vec3(p,sqrt(max(0.,1.-pr*pr))); float ph=uPhase*6.28318;
        vec3 sl=vec3(-sin(ph),.12,-cos(ph)); float lit=smoothstep(-.06,.12,dot(n,normalize(sl)));
        float cr=vn(p*2.7+4.)*.22;
        c=mix(c,uMoonC*(1.25-cr),disc*lit*uStar); c+=uMoonC*exp(-pr*.62)*.22*uStar*(.35+.65*(1.-abs(uPhase*2.-1.)));
      }
      gl_FragColor=vec4(c,1.);${as}}`}));return t.frustumCulled=!1,t.renderOrder=-10,t.userData.u=n,t}function mm(){let n=new an;for(let[t,e,i,s]of[[-190,17,4,.16],[-150,12,9,.34],[-112,6.5,21,.55]]){let a=[],o=[],l=[];for(let d=0;d<=520;d++){let u=d/520*Math.PI*2,f=Math.cos(u),g=Math.sin(u),y=g*t,m=f*t,p=Math.pow(Sr(f*6.2+i+20,g*6.2+i*3.1+20),1.6)*e*1.9+wr(f*40+90,g*40+90+i)*e*.09;if(p*=i===21?he(.5,.74,wr(f*3.4+42,g*3.4+40)):ne(1,.4,Math.exp(-Math.pow(((u+.06+Math.PI)%(2*Math.PI)-Math.PI)/.26,2))),a.push(y,-.5,m,y,p,m),o.push(0,p/e),d){let x=d*2-2;l.push(x,x+2,x+1,x+1,x+2,x+3)}}let c=new Ce;c.setAttribute("position",new te(a,3)),c.setAttribute("aT",new te(o,1)),c.setIndex(l);let h=new Ue(c,new Ze({uniforms:{...Tn,uK:{value:s}},side:On,vertexShader:"attribute float aT; varying float vT; varying vec3 vP; void main(){vT=aT;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying float vT; varying vec3 vP; uniform float uK; uniform vec3 uShade; ${ao}
      void main(){ vec3 d=normalize(vP-cameraPosition); vec3 s=skyCol(vec3(d.x,max(d.y,.02),d.z)); vec3 c=mix(s,uZen*.55+uShade*.22,uK*(.55+.75*smoothstep(0.,.6,vT))*(1.-uFog));
      gl_FragColor=vec4(c,1.);${as}}`}));h.renderOrder=-8,h.frustumCulled=!1,n.add(h)}return n}function gm(){let n=Ht(31),t=[],e=[];for(let o=0;o<64;o++)e.push({a:o*2.39996,d:82+n()*58,y:17+n()*34,s:.75+n()*.85,k:o*23%64/64});e.sort((o,l)=>l.d-o.d);for(let o of e){let l=15+(n()*8|0),c=[];for(let h=0;h<l;h++){let d=h/(l-1)*2-1,u=1-d*d,f=n(),g=d*11*o.s+(n()-.5)*2,y=o.d+(n()-.5)*3,m=Math.cos(o.a),p=Math.sin(o.a);c.push([p*y+m*g,o.y+f*f*6.2*u*o.s-.4,-m*y+p*g,(2.3+u*2.4*(1.1-f*.55)+n())*o.s,n()*40,o.k])}c.sort((h,d)=>d[1]-h[1]),t.push(...c)}let i=new Wa,s=new Ss(2,2);i.index=s.index,i.setAttribute("position",s.attributes.position),i.setAttribute("aC",new ws(new Float32Array(t.flatMap(o=>o.slice(0,4))),4)),i.setAttribute("aS",new ws(new Float32Array(t.flatMap(o=>o.slice(4))),2)),i.instanceCount=t.length;let r={...Tn,...Sn,uCover:{value:.4},uDrift:{value:0}},a=new Ue(i,new Ze({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aC; attribute vec2 aS; uniform float uCover,uDrift; uniform vec3 uKey; varying vec3 vL; varying vec2 vU; varying float vS,vA; varying vec3 vP;
    void main(){ vU=position.xy; vS=aS.x; float on=smoothstep(aS.y-.02,aS.y+.05,uCover); vA=on;
      vec3 c=aC.xyz; float dr=uDrift*.0085, cd=cos(dr), sd=sin(dr); c.xz=vec2(cd*c.x-sd*c.z,sd*c.x+cd*c.z); vP=c; vL=normalize((viewMatrix*vec4(uKey.x*1.1,.75,uKey.z*.5,0.)).xyz); vec4 v=viewMatrix*vec4(c,1.); v.xy+=position.xy*aC.w*(.5+.5*on)*1.12; gl_Position=projectionMatrix*v; if(on<=0.)gl_Position=vec4(2.); }`,fragmentShader:`varying vec2 vU; varying vec3 vL; varying float vS,vA; varying vec3 vP; uniform vec3 uLit,uShade; uniform float uTime; ${ta}${ao}
    void main(){ float r=length(vU); float w=vn(vU*2.6+vS+uTime*.015)*.6+vn(vU*6.+vS)*.4; float a=smoothstep(1.,.52,r+(w-.5)*.34); if(a<.01)discard;
      vec3 n=normalize(vec3(vU+(w-.5)*.4,sqrt(max(.02,1.-min(r*r,1.)))));
      float l=smoothstep(-.35,.95,dot(n,normalize(vec3(vL.x,max(vL.y,.3),max(vL.z,.2)))));
      vec3 c=mix(uShade,uLit,l); vec3 d=normalize(vP-cameraPosition); vec3 s=skyCol(d);
      c=mix(c,s,.12+.55*uFog+.2*smoothstep(95.,140.,length(vP.xz))); c+=uFlash*.6;
      gl_FragColor=vec4(c,a*vA*.96);${as}}`}));return a.frustumCulled=!1,a.renderOrder=-6,a.userData.u=r,a}function xm(n,t){let e=new kr(t.HG,t.NX,t.NZ,Za,mi);t.tex=e,e.magFilter=e.minFilter=ei,e.needsUpdate=!0;let i={...Tn,...Sn,uH:{value:e},uBox:{value:new I(t.X0,t.Z0,t.S)},uGrid:{value:new lt(t.NX,t.NZ)},uDeep:{value:Si("#0f55a4")},uShal:{value:Si("#34c0c4")},uAmb:{value:Si("#fff")},uWave:{value:.5},uLamp:{value:n.map(a=>a.p)},uLampC:{value:n.map(a=>a.c)},uShip:{value:new I(17,5,0)}},s=new Hi(380,96);s.rotateX(-Math.PI/2);let r=new Ue(s,new Ze({uniforms:i,transparent:!0,vertexShader:"varying vec3 vP; void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vP; uniform sampler2D uH; uniform vec3 uBox; uniform vec2 uGrid; uniform vec3 uDeep,uShal,uAmb,uShip; uniform float uTime,uWave,uNight; uniform vec3 uLamp[${n.length}],uLampC[${n.length}]; ${ta}${ao}
    float wv(vec2 p){ float t=uTime*.55; vec2 q=p*vec2(.55,1.15); return vn(q*.55+vec2(t*.35,t*.5))*1.1+vn(q*1.25+vec2(-t*.6,t*.42))*.55+vn(q*2.9+vec2(t*.8,-t*.9))*.22; }
    void main(){
      vec2 p=vP.xz; vec3 V=cameraPosition-vP; float dist=length(V); V/=dist;
      float e=.09+dist*.0035, h0=wv(p); vec2 gr=vec2(wv(p+vec2(e,0))-h0,wv(p+vec2(0,e))-h0)/e;
      float k=(.09+uWave*.2)/(1.+dist*.012); vec3 n=normalize(vec3(-gr.x*k,1.,-gr.y*k));
      vec3 R=reflect(-V,n); R.y=abs(R.y)+.015; R=normalize(R);
      float fr=.05+.5*pow(1.-max(dot(V,n),0.),3.4);
      vec2 uv=((p-uBox.xy)/uBox.z+.5)/uGrid; float inb=step(0.,uv.x)*step(uv.x,1.)*step(0.,uv.y)*step(uv.y,1.);
      float gh=texture2D(uH,clamp(uv,0.,1.)).r; gh=gh<-1.?-1.+(gh+1.)*2.4:gh; float ground=mix(-6.,gh,inb), dep=-ground;
      vec3 body=mix(uShal,uDeep,smoothstep(.15,3.4,dep))*uAmb*(.86+.3*(h0-.8));
      vec3 c=mix(body,skyCol(R),fr);
      c+=uSunC*pow(max(dot(R,uSun),0.),700.)*2.*step(.0,uSun.y+.06); c+=uSunC*uGlowK*pow(max(dot(normalize(R*vec3(1.,.35,1.)),normalize(uSun*vec3(1.,.35,1.))),0.),90.)*.35;
      c+=uMoonC*uNight*pow(max(dot(normalize(R*vec3(1.,.4,1.)),normalize(uMoon*vec3(1.,.4,1.))),0.),420.)*.75;
      for(int i=0;i<${n.length};i++){ vec3 L=uLamp[i]-vP; float ld=length(L); L/=ld; vec3 a=normalize(R*vec3(1.,.38,1.)),b=normalize(L*vec3(1.,.38,1.)); c+=uLampC[i]*uNight*pow(max(dot(a,b),0.),620.)*1.7/(1.+ld*.06); }
      float ns=vn(p*1.7+uTime*.12)*.6+vn(p*4.6-uTime*.2)*.4;
      float f=smoothstep(.34,.1,dep+(ns-.5)*.55);
      float rg=fract(dep*.95-uTime*.13+ns*.35); f=max(f,smoothstep(.82,.93,rg)*smoothstep(1.,.96,rg)*smoothstep(1.55,.3,dep)*step(.42,ns));
      vec2 s=p-uShip.xy; float ca=cos(uShip.z),sa=sin(uShip.z); s=vec2(ca*s.x-sa*s.y,sa*s.x+ca*s.y); float se=length(s/vec2(3.75,1.18))+(ns-.5)*.22;
      f=max(f,smoothstep(1.16,1.02,se)*.9);
      float cap=smoothstep(.8,1.05,vn(p*vec2(.9,2.6)+uTime*.3)*ns*1.75)*smoothstep(.45,1.,uWave); f=max(f,cap*.7);
      c=mix(c,vec3(.93,.97,1.)*(uAmb*.85+.1),f*inb*.92+cap*(1.-inb)*.5);
      float far=1.-exp(-max(dist-55.,0.)*.0085); vec3 hz=skyCol(normalize(vec3(-V.x,.015,-V.z))); c=mix(c,hz,clamp(far*.85+uFog*smoothstep(20.,90.,dist),0.,1.));
      gl_FragColor=vec4(c,mix(.62,1.,smoothstep(-.05,1.1,dep)));${as}}`}));return r.renderOrder=1,r.userData.u=i,r}function vm(n){let t=new an,e=new Hi(1,48);e.rotateX(-Math.PI/2);let i={...Tn,...Sn,uAmb:{value:Si("#fff")}},s=new Ue(e,new Ze({uniforms:i,transparent:!0,vertexShader:"varying vec3 vP; varying vec2 vU; void main(){vU=position.xz;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vP; varying vec2 vU; uniform vec3 uAmb; uniform float uTime; ${ta}${ao}
    void main(){ vec2 p=vP.xz; float w=vn(p*2.2+uTime*.35)+vn(p*4.5-uTime*.5)*.5; vec3 V=normalize(cameraPosition-vP); vec3 R=reflect(-V,normalize(vec3((w-.75)*.12,1.,(w-.7)*.12)));
      vec3 c=mix(vec3(.10,.52,.80),vec3(.30,.80,.90),smoothstep(.4,1.,length(vU)))*uAmb; c=mix(c,skyCol(R),.28);
      c+=smoothstep(1.02,1.18,w)*.35*uAmb; float e=smoothstep(.93,1.,length(vU)+(w-.75)*.05); c=mix(c,vec3(.9,.97,1.)*uAmb,e*.8);
      gl_FragColor=vec4(c,.95);${as}}`}));s.scale.set(n.rx*.97,1,n.rz*.97),s.position.set(n.x,n.y,n.z),s.renderOrder=2,t.add(s);let r=26,a=[],o=[],l=[];for(let u=0;u<=r;u++){let f=u/r,g,y;if(f<.3)g=n.y-.02,y=ne(-1.55,.45,f/.3);else{let p=(f-.3)/.7;g=n.y-.02-Math.pow(p,1.75)*(n.y+.02),y=.45+Math.sqrt(p)*.75}let m=ne(.52,.82,f);for(let p=0;p<=6;p++){let x=p/6*2-1;if(a.push(8.6+x*m,g+(1-x*x)*.07,y+(1-x*x)*.1),o.push(x,f),u&&p){let _=(u-1)*7+p-1,M=u*7+p-1;l.push(_,M,_+1,_+1,M,M+1)}}}let c=new Ce;c.setAttribute("position",new te(a,3)),c.setAttribute("uv",new te(o,2)),c.setIndex(l);let h={...Sn,uAmb:i.uAmb,uFlow:{value:1}},d=new Ue(c,new Ze({uniforms:h,transparent:!0,side:On,depthWrite:!1,vertexShader:"varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vU; uniform vec3 uAmb; uniform float uTime,uFlow; ${ta}
    void main(){ float w=.35+.65*uFlow; float x=vU.x/w; if(abs(x)>1.||uFlow<.02)discard; float s=vn(vec2(vU.x*9.,vU.y*5.-uTime*2.6))*.6+vn(vec2(vU.x*22.,vU.y*9.-uTime*4.2))*.4;
      vec3 c=mix(vec3(.25,.66,.92),vec3(.95,.99,1.),smoothstep(.35,.72,s+vU.y*.16)); c*=uAmb;
      gl_FragColor=vec4(c,smoothstep(1.,.82,abs(x)+(s-.5)*.2)*(.75+.2*s));${as}}`}));return d.renderOrder=3,t.add(d),t.userData={lk:s,wu:h,lu:i},t}function ym(n,t){let e=new an,{NX:i,NZ:s,S:r,X0:a,Z0:o,HG:l,WG:c,DRY:h}=n,d={...Tn,...Sn,uAmb:t},u=new Ze({uniforms:d,transparent:!0,vertexShader:"attribute float aD; varying float vD; varying vec3 vP; void main(){vD=aD;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vP; varying float vD; uniform vec3 uAmb; uniform float uTime; ${ta}${ao}
    void main(){ if(vD<-.12)discard; vec2 p=vP.xz; float w=vn(p*2.2+uTime*.35)+vn(p*4.5-uTime*.5)*.5; vec3 V=normalize(cameraPosition-vP); vec3 R=reflect(-V,normalize(vec3((w-.75)*.12,1.,(w-.7)*.12)));
      vec3 c=mix(vec3(.32,.80,.88),vec3(.08,.46,.76),smoothstep(.1,.9,vD))*uAmb; c=mix(c,skyCol(R),.27); c+=smoothstep(1.02,1.18,w)*.32*uAmb;
      c=mix(c,vec3(.92,.98,1.)*uAmb,smoothstep(.13,.02,vD+(w-.75)*.09)*.8); gl_FragColor=vec4(c,mix(.72,.95,smoothstep(.0,.4,vD)));${as}}`}),f=new Ze({uniforms:d,transparent:!0,side:On,depthWrite:!1,vertexShader:"attribute float aF; varying float vF; varying vec2 vU; void main(){vF=aF;vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vU; varying float vF; uniform vec3 uAmb; uniform float uTime; ${ta}
    void main(){ float x=vU.x,sp=1.1+vF*2.2; float s=vn(vec2(x*5.,vU.y*mix(2.6,1.5,vF)-uTime*sp))*.6+vn(vec2(x*12.,vU.y*mix(5.,2.8,vF)-uTime*sp*1.6))*.4;
      vec3 c=mix(vec3(.14,.55,.84),vec3(.94,.99,1.),smoothstep(mix(.62,.34,vF),mix(.95,.72,vF),s+smoothstep(.72,1.,abs(x))*.16)); c*=uAmb; float a=smoothstep(1.,.8,abs(x)+(s-.5)*.22)*mix(.86,.8+.2*s,vF); gl_FragColor=vec4(c,a);${as}}`}),g=new Ue(new Ce,u),y=new Ue(new Ce,f);g.renderOrder=2,y.renderOrder=3,g.frustumCulled=y.frustumCulled=!1,e.add(g,y);let m={G:e,foam:[]};return m.refresh=()=>{let p=new Map,x=[],_=[],M=[],T=(P,O)=>{let V=c[O*i+P];if(V>h)return V;for(let Y=-1;Y<=1;Y++)for(let W=-1;W<=1;W++){let et=P+W,Z=O+Y;et>=0&&Z>=0&&et<i&&Z<s&&(V=Math.max(V,c[Z*i+et]))}return V},w=(P,O,V)=>{let Y=O*i+P;return p.has(Y)||(p.set(Y,x.length/3),x.push(a+P*r,V,o+O*r),_.push(V-l[Y])),p.get(Y)};for(let P=0;P<s-1;P++)for(let O=0;O<i-1;O++){let V=P*i+O;if(c[V]===h&&c[V+1]===h&&c[V+i]===h&&c[V+i+1]===h)continue;let Y=Math.max(c[V],c[V+1],c[V+i],c[V+i+1]);if([T(O,P),T(O+1,P),T(O,P+1),T(O+1,P+1)].some(at=>Math.abs(at-Y)>.06))continue;let et=w(O,P,Y),Z=w(O+1,P,Y),nt=w(O,P+1,Y),yt=w(O+1,P+1,Y);M.push(et,nt,Z,Z,nt,yt)}let v=new Ce;v.setAttribute("position",new te(x,3)),v.setAttribute("aD",new te(_,1)),v.setIndex(M),g.geometry.dispose(),g.geometry=v,g.visible=M.length>0;let S=[],L=[],C=[],B=[];m.foam=[];for(let P of n.streams){let O=[];for(let at=0;at<P.p.length-1;at++)for(let Gt=0;Gt<1;Gt+=.5)O.push([ne(P.p[at][0],P.p[at+1][0],Gt),ne(P.p[at][1],P.p[at+1][1],Gt)]);O.push(P.p[P.p.length-1]);let V=1e9,Y=0,W=O.map(([at,Gt])=>{let j=n.waterAt(at,Gt),_t=n.at(at,Gt);return V=Math.min(V,j!==null?j+.02:_t+.2)}),et=[0];for(let at=1;at<O.length;at++)et.push(et[at-1]+Math.hypot(O[at][0]-O[at-1][0],O[at][1]-O[at-1][1]));let Z=W.map((at,Gt)=>{let j=at;for(let _t=Gt-1;_t>=0&&et[Gt]-et[_t]<2.2;_t--)j=Math.max(j,W[_t]-2.1*(et[Gt]-et[_t])**2);return j}),nt=S.length/3,yt=0;for(let at=0;at<O.length;at++){let Gt=O[Math.max(0,at-2)],j=O[Math.min(O.length-1,at+2)],_t=Math.hypot(j[0]-Gt[0],j[1]-Gt[1])||1,Vt=-(j[1]-Gt[1])/_t,re=(j[0]-Gt[0])/_t;at&&(Y+=Math.hypot(et[at]-et[at-1],Z[at]-Z[at-1]));let bt=at?ie((Z[at-1]-Z[at])/(et[at]-et[at-1]+1e-4)*.8-.12):0;bt>.45?yt+=Z[at-1]-Z[at]:(yt>.5&&m.foam.push({x:O[at][0],y:Z[at],z:O[at][1],dx:(j[0]-Gt[0])/_t,dz:(j[1]-Gt[1])/_t,w:P.w,h:yt}),yt=0);for(let qt=0;qt<=6;qt++){let Xe=qt/6*2-1;if(S.push(O[at][0]+Vt*Xe*P.w,Z[at]+(1-Xe*Xe)*.05,O[at][1]+re*Xe*P.w),L.push(Xe,Y),C.push(bt),at&&qt){let ae=nt+(at-1)*7+qt-1,se=nt+at*7+qt-1;B.push(ae,se,ae+1,ae+1,se,se+1)}}}if(yt>.5){let at=O[O.length-1];m.foam.push({x:at[0],y:Z[Z.length-1],z:at[1],dx:0,dz:0,w:P.w,h:yt})}for(let at=0;at<O.length;at++)for(let Gt=0;Gt<7;Gt++){let j=nt+at*7+Gt;C[j]=Math.max(C[j],(C[j-7]??0)*(at?.72:0))}}let G=new Ce;G.setAttribute("position",new te(S,3)),G.setAttribute("uv",new te(L,2)),G.setAttribute("aF",new te(C,1)),G.setIndex(B),y.geometry.dispose(),y.geometry=G,y.visible=B.length>0},m.refresh(),m}function _m(n){let t=new Wa,e=new Ss(2,2);t.index=e.index,t.setAttribute("position",e.attributes.position);let i=new ws(new Float32Array(n*4),4),s=new ws(new Float32Array(n*4),4);t.setAttribute("aC",i),t.setAttribute("aK",s);let r={uAmb:{value:Si("#fff")}},a=new Ue(t,new Ze({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 aC,aK; varying vec2 vU; varying vec4 vK; void main(){vU=position.xy;vK=aK;vec4 v=viewMatrix*vec4(aC.xyz,1.);v.xy+=position.xy*aC.w;gl_Position=projectionMatrix*v;}",fragmentShader:`varying vec2 vU; varying vec4 vK; uniform vec3 uAmb; void main(){float r=length(vU);float a=smoothstep(1.,.45,r)*vK.a;if(a<.01)discard;float l=.72+.28*smoothstep(-.8,.8,vU.y-vU.x*.3);gl_FragColor=vec4(vK.rgb*uAmb*l,a);${as}}`}));a.frustumCulled=!1,a.renderOrder=5;let o=[],l=0;return a.userData={u:r,spawn(c){o.length<n&&o.push({t:0,...c})},step(c){let h=0;for(let d=o.length-1;d>=0;d--){let u=o[d];u.t+=c,u.t>u.life?o.splice(d,1):(u.x+=u.vx*c,u.y+=u.vy*c,u.z+=(u.vz||0)*c,u.g&&(u.vy-=u.g*c))}for(let d of o){let u=d.t/d.life,f=ne(d.s0,d.s1,u);i.setXYZW(h,d.x,d.y,d.z,f),s.setXYZW(h,d.c[0],d.c[1],d.c[2],d.a*Math.min(1,u*6)*(1-u)),h++}t.instanceCount=h,i.needsUpdate=s.needsUpdate=!0}},a}function Mm(n=3200){let t=Ht(3),e=new Float32Array(n*6),i=new Float32Array(n*2);for(let o=0;o<n;o++){let l=t()*66-33,c=t()*24,h=t()*66-33;e.set([l,c,h,l,c,h],o*6),i[o*2]=0,i[o*2+1]=1}let s=new Ce;s.setAttribute("position",new on(e,3)),s.setAttribute("aE",new on(i,1));let r={...Sn,uAmt:{value:0},uAmb:{value:Si("#fff")}},a=new Go(s,new Ze({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`attribute float aE; uniform float uTime,uWind,uAmt; varying float vA; void main(){ vec3 p=position; float id=fract(p.x*7.13+p.z*3.7); vA=step(id,uAmt)*(.16+.2*aE);
      p.y=mod(p.y-uTime*(19.+id*6.),24.)-.3; p.y+=aE*.62; p.x+=p.y*uWind*.22; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`varying float vA; uniform vec3 uAmb; void main(){ if(vA<.01)discard; gl_FragColor=vec4(vec3(.78,.88,1.)*(uAmb*.7+.35),vA);${as}}`}));return a.frustumCulled=!1,a.renderOrder=8,a.userData.u=r,a}function wm(n=2600){let t=Ht(8),e=new Float32Array(n*3);for(let a=0;a<n;a++)e.set([t()*66-33,t()*22,t()*66-33],a*3);let i=new Ce;i.setAttribute("position",new on(e,3));let s={...Sn,uAmt:{value:0},uPx:{value:1}},r=new Ho(i,new Ze({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:"uniform float uTime,uWind,uAmt,uPx; varying float vA; void main(){ vec3 p=position; float id=fract(p.x*7.13+p.z*3.7); vA=step(id,uAmt); p.y=mod(p.y-uTime*(1.1+id),22.)-.2; p.x+=sin(uTime*.8+id*30.)*.5+p.y*uWind*.3; vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=uPx*(70.+60.*id)/-v.z; }",fragmentShader:`varying float vA; void main(){ float a=smoothstep(.5,.2,length(gl_PointCoord-.5))*vA; if(a<.02)discard; gl_FragColor=vec4(vec3(.95,.97,1.),a*.9);${as}}`}));return r.frustumCulled=!1,r.renderOrder=8,r.userData.u=s,r}var pd=[[-14,"#0b2266","#3565bd","#6d6fc0",.05,"#9db9ff",1.35,"#6f94ea","#3b4270",1.45,"#7f9fe0","#2f4b94","#5c86d8"],[-5,"#1a3a8c","#7c7fc6","#ff9c66",.75,"#ffb08a",1.25,"#8593e6","#54426a",1.25,"#f3b7b4","#5a6cb4","#8f97dc"],[3,"#2f62c0","#f2a98c","#ffbd62",1,"#ffb072",2.5,"#a9b6f2","#7a5a58",1.25,"#ffd7b4","#a486b8","#e2bcb4"],[14,"#3f86dc","#cfe0ee","#ffe0a6",.5,"#ffe2b4",2.9,"#bcd6ff","#8a7a5c",1.25,"#fff4e2","#a9bfe0","#f4eadc"],[40,"#2f7bdc","#bfe3fb","#ffffff",0,"#fff3dc",3,"#c4e0ff","#8c8a64",1.3,"#ffffff","#a8c4e8","#ffffff"]].map(n=>n.map((t,e)=>typeof t=="string"?Si(t):t));function Sm(n){let t=0;for(;t<pd.length-2&&n>pd[t+1][0];)t++;let e=pd[t],i=pd[t+1],s=ie((n-e[0])/(i[0]-e[0]));return e.map((r,a)=>r.isColor?r.clone().lerp(i[a],s):ne(r,i[a],s))}var Dl=new I;function Wi(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Dl.copy(t),Dl[i]=0,Dl.normalize();let c=.5*a/(a+o),h=1-Dl.angleTo(n)/l;return Math.sign(Dl[e])===1?h*c:o/(a+o)+c+c*(1-h)}var md=class n extends Mn{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new I,c=new I,h=new I(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,g=d.length/6,y=new I,m=.5/a;for(let p=0,x=0;p<d.length;p+=3,x+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[p+0]=h.x*Math.sign(l.x)+c.x*r,d[p+1]=h.y*Math.sign(l.y)+c.y*r,d[p+2]=h.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/g)){case 0:y.set(1,0,0),f[x+0]=Wi(y,c,"z","y",r,i),f[x+1]=1-Wi(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),f[x+0]=1-Wi(y,c,"z","y",r,i),f[x+1]=1-Wi(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),f[x+0]=1-Wi(y,c,"x","z",r,t),f[x+1]=Wi(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),f[x+0]=1-Wi(y,c,"x","z",r,t),f[x+1]=1-Wi(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),f[x+0]=1-Wi(y,c,"x","y",r,t),f[x+1]=1-Wi(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),f[x+0]=Wi(y,c,"x","y",r,t),f[x+1]=1-Wi(y,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var _n="#ffbe55",os="#8a5a34",ls="#a8713f",cs="#5b3a24",oe=(n,t,e,i=.06)=>new md(n,t,e,2,Math.min(i,n/2.01,t/2.01,e/2.01));function gd(n,t,e){let i=new $n(n,t,14,2,!1),s=i.attributes.position,r=Ht(e),a=[...Array(15)].map((o,l)=>(l%2?.8:1.06)+(r()-.5)*.16);a[14]=a[0];for(let o=0;o<s.count;o++){let l=s.getX(o),c=s.getY(o),h=s.getZ(o),d=(t/2-c)/t;if(d<.1)continue;let u=Math.round((Math.atan2(l,h)/(2*Math.PI)+1)%1*14)%14,f=ne(1,a[u],d);s.setXYZ(o,l*f,c-(a[u]-.9)*.5*t*(d>.9?1:0),h*f)}return i.computeVertexNormals(),i}var iM=[...Array(4)].map((n,t)=>[gd(1,1,t*5+1),gd(1,1,t*5+2),gd(1,1,t*5+3),gd(1,1,t*5+4)]);function xu(n,t=1,e=0){let i=["#1f5a34","#256238","#2d6a35","#1c5238"][e%4],s=["#5fa04a","#6fae4c","#7bb552","#569a4e"][e%4];return n.cyl(.075*t,.12*t,.7*t,cs,{p:[0,.3*t,0],seg:8}),[[.92,1,.95],[.76,.95,1.5],[.58,.85,2.02],[.38,.75,2.5]].forEach(([a,o,l],c)=>n.add(iM[e%4][c],i,{p:[0,l*t,0],r:[0,c*1.1+e,0],s:[a*t,o*t,a*t],top:s,sway:.035*t,sway0:.03*t*c,var:.06})),n}function gu(n){let t=new ni(1,3),e=t.attributes.position,i=Ht(n),s=new I,r=i()*9,a=i()*9;for(let o=0;o<e.count;o++){s.fromBufferAttribute(e,o);let l=1+Math.sin(s.x*5+r)*Math.sin(s.y*5+a)*Math.sin(s.z*5)*.13+Math.sin(s.x*11+a)*Math.sin(s.z*11+r)*.05;e.setXYZ(o,s.x*l,s.y*l,s.z*l)}return t.computeVertexNormals(),t}var sM=[gu(1),gu(2),gu(3)];function bi(n,t=1,e="#3d7a2e",i="#8cc04a",s=!0,r=1){let a=Ht(r*7+1),o=s?1.05*t:.12*t;s&&(n.cyl(.08*t,.14*t,1*t,cs,{p:[0,.45*t,0],seg:8}),n.bar([0,.7*t,0],[.3*t,1.1*t,.1*t],.045*t,cs));let l=s?6:4;for(let c=0;c<l;c++){let h=c/l*6.28+a(),d=c===0?0:.38*t,u=(.42+a()*.16)*t*(c===0?1.2:1);n.add(sM[c%3],e,{p:[Math.cos(h)*d,o+(c===0?.32*t:a()*.2*t),Math.sin(h)*d],r:[a(),a()*6,0],s:[u,u*.86,u],top:i,sway0:.05*t,var:.07})}return n}function vu(n,t=1,e="pink",i=2){let s={pink:["#d9779b","#ffd0df"],mai:["#d99a1c","#ffe25e"]}[e];bi(n,t,s[0],s[1],!0,i);let r=Ht(i);for(let a=0;a<26;a++){let o=r()*6.28,l=r()*1.4-.2,c=.74*t;n.add(new fr(.045*t),e==="mai"?"#fff3a0":"#fff0f5",{p:[Math.cos(o)*Math.cos(l)*c,1.25*t+Math.sin(l)*c*.8,Math.sin(o)*Math.cos(l)*c],sway0:.05*t})}}function Ar(n,t,e,i=2.6){n.add(oe(t+.12,e+.12,.09,.02),ls,{p:[0,0,0]}),n.box(t,e,.1,_n,{p:[0,0,.012],glow:i,top:"#ffd98a"}),n.box(.035,e,.12,os,{p:[0,0,.014]}),n.box(t,.035,.12,os,{p:[0,0,.014]}),n.add(oe(t+.2,.06,.16,.02),os,{p:[0,-e/2-.08,.03]})}function xd(n,t,e,i,s){let r=Ht(s),a=Math.max(4,Math.round(e/.24)),o=Math.round(t/.26);n.box(t,.07,e,"#7a2c22",{p:[0,-.05,e/2]});for(let l=0;l<a;l++)for(let c=0;c<o;c++)n.add(new Mn(t/o*.95,.055,e/a*1.25),i[r()*i.length|0],{p:[(c+.5)/o*t-t/2+(l%2-.5)*.03,.015+r()*.012,(l+.5)/a*e],r:[.09,0,0],var:.07})}function yu(n,t={}){let{w:e=3,h:i=1.45,d:s=2.2,roof:r=["#b8402f","#c94b35","#a8382c","#d35a3e"],wall:a="#fbeedd",dorm:o=!0,chimney:l=!0,seed:c=1}=t,h=s*.56,d=Math.hypot(s/2+.28,h*(s/2+.28)/(s/2)),u=Math.atan2(h,s/2);n.add(oe(e+.24,1.3,s+.24,.06),"#94888c",{p:[0,-.38,0],var:.05}),n.add(oe(e,i,s,.05),a,{p:[0,.25+i/2,0],top:"#fff8ee"});let f=.25+i;for(let m of[-1,1]){let p=new wn;p.moveTo(-s/2,0),p.lineTo(s/2,0),p.lineTo(0,h);let x=new Pn(p,{depth:.06,bevelEnabled:!1});n.add(x,a,{p:[m*(e/2-.03)-.03,f-.01,0],r:[0,Math.PI/2,0]})}for(let m of[-e/2,e/2])for(let p of[-s/2,s/2])n.add(oe(.15,i,.15,.03),ls,{p:[m,.25+i/2,p]});for(let m of[-s/2,s/2])n.box(e,.12,.12,os,{p:[0,f-.05,m]}),n.box(e,.1,.1,ls,{p:[0,.3,m]});n.push([0,f+h+.02,0]),n.push([0,0,0],[u,0,0]),xd(n,e+.5,d,r,c),n.pop(),n.push([0,0,0],[0,Math.PI,0]),n.push([0,0,0],[u,0,0]),xd(n,e+.5,d,r,c+1),n.pop(),n.pop(),n.add(oe(e+.56,.13,.17,.05),"#8f3026",{p:[0,.06,0]}),n.pop();for(let m of[-1,1])for(let p of[-1,1])n.bar([m*(e/2+.26),f+h-.03,0],[m*(e/2+.26),f-h*.56/(s/2)*.5,p*(s/2+.28)],.05,ls,{square:!0});let g=e>2.4?-e*.12:0;n.push([g,.25,s/2]),n.add(oe(.62,1,.1,.04),os,{p:[0,.5,.01]}),n.add(oe(.46,.88,.12,.03),"#a3602f",{p:[0,.45,.02],top:"#bd7a42"}),n.box(.2,.2,.14,_n,{p:[0,.66,.02],glow:2.6}),n.ball(.035,"#ffd56b",{p:[.16,.44,.1],det:1}),n.add(oe(.86,.14,.36,.04),"#a89a98",{p:[0,-.16,.2]}),n.pop();let y=e>2.4?[-e*.37,e*.14,e*.36]:[-e*.33,e*.33];for(let m of y){n.push([m,.25+i*.55,s/2+.01]),Ar(n,e>2.4?.42:.34,.5),n.pop();let p=Ht(m*99+5);for(let x=0;x<6;x++)n.ball(.06,["#ff7f8f","#ffd34f","#ffffff","#6fae3c"][p()*4|0],{p:[m+(x/5-.5)*.46,.25+i*.55-.33,s/2+.13],det:1})}for(let m of[-1,1])n.push([m*(e/2+.01),.25+i*.55,0],[0,m*Math.PI/2,0]),Ar(n,.5,.5),n.pop(),n.push([m*(e/2+.01),f+h*.4,0],[0,m*Math.PI/2,0]),Ar(n,.24,.28),n.pop();if(o){n.push([e*.2,f+h*.48,s*.27]),n.box(.72,.62,.8,a,{p:[0,0,0]}),n.push([0,0,.41]),Ar(n,.36,.36),n.pop();for(let m of[-1,1]){n.push([0,.62,0],[0,0,-m*.72]);for(let p=0;p<4;p++)n.box(.62,.06,.27,r[(p+1)%r.length],{p:[m*.3,0,-.36+p*.27],var:.06});n.pop()}n.pop()}return l&&(n.add(oe(.36,1,.36,.04),"#b06a55",{p:[-e*.3,f+h*.85,-s*.14],var:.05}),n.add(oe(.46,.12,.46,.03),"#7d4a3e",{p:[-e*.3,f+h*.85+.52,-s*.14]})),n}function vd(n,t=1.5){n.add(oe(.24,.14,.24,.04),"#7d757a",{p:[0,.05,0]}),n.add(oe(.1,t,.1,.03),os,{p:[0,t/2,0]}),n.add(oe(.32,.05,.32,.02),cs,{p:[0,t,0]}),n.box(.22,.3,.22,"#ffb743",{p:[0,t+.18,0],glow:5,top:"#ffe08a"});for(let e of[-.12,.12])for(let i of[-.12,.12])n.box(.03,.32,.03,cs,{p:[e,t+.18,i]});n.add(new $n(.27,.2,4),"#6b3a26",{p:[0,t+.43,0],r:[0,Math.PI/4,0]})}function _u(n,t,e,i,s,r){let a=["#e8543f","#ffc94d","#4fb3c9","#fff2dd","#7cc05a"],o=null;for(let l=0;l<=s;l++){let c=l/s,h=[ne(t[0],e[0],c),ne(t[1],e[1],c)-Math.sin(c*Math.PI)*i,ne(t[2],e[2],c)];if(o&&n.bar(o,h,.014,"#6d4a34",{seg:4}),l&&l<s)if(r)n.ball(.055,["#ff5a4d","#ffd24d","#5fe08a","#5fb8ff"][l%4],{p:[h[0],h[1]-.06,h[2]],det:1,glow:5});else{let d=new wn;d.moveTo(-.12,0),d.lineTo(.12,0),d.lineTo(0,-.28),n.add(new Pn(d,{depth:.015,bevelEnabled:!1}),a[l%5],{p:h,r:[0,Math.atan2(-(e[2]-t[2]),e[0]-t[0]),0]})}o=h}}function ea(n,t=.5){n.add(oe(t,t,t,.03),ls,{p:[0,t/2,0],var:.08});for(let e of[.08,t-.08])n.box(t*1.05,.08,t*1.05,os,{p:[0,e,0]})}function rM(n){let e=null;for(let i=0;i<=30;i++){let s=i/30*Math.PI*2,r=en.x+Math.cos(s)*(en.rx+.28),a=en.z+Math.sin(s)*(en.rz+.28);if(Math.abs(r-8.6)<.85&&a>en.z){e=null;continue}let o=Math.max(be(r,a),en.y-.1);if(i<30&&n.add(oe(.13,.62,.13,.03),os,{p:[r,o+.26,a],r:[0,s,0],var:.08}),e)for(let l of[.24,.45])n.bar([e[0],e[1]+l,e[2]],[r,o+l,a],.035,ls,{square:!0});e=[r,o,a]}}function na(n,t,e,i="#6e4a33"){n.add(oe(t,.9,e,.05),"#5b3b2a",{p:[0,-.3,0],top:i});for(let s of[-1,1])n.add(oe(t+.2,.95,.13,.03),ls,{p:[0,-.27,s*(e/2+.04)],var:.06}),n.add(oe(.13,.95,e+.1,.03),ls,{p:[s*(t/2+.04),-.27,0],var:.06})}function bm(n,t,e){let r=Ht(e);na(n,3.3,1.35);for(let a=0;a<4;a++)for(let o=0;o<9;o++){let l=(o+.5)/9*3.3-1.65+(r()-.5)*.08,c=(a+.5)/4*1.35-1.35/2;for(let h=0;h<5;h++){let d=h*1.256+r();n.add(new cn(.1,6,4),"#3f8a36",{p:[l+Math.cos(d)*.07,.2+r()*.05,c+Math.sin(d)*.07],r:[Math.sin(d)*.7,d,0],s:[.55,1.35,.3],top:"#8fcc55",sway:.02})}t&&r()<.5&&n.ball(.055,t,{p:[l+.06,.27,c+.06],det:1})}}function aM(n){let{x:t,z:e}=br,i=be(t,e)-.1;n.push([t,i,e]);for(let a=0;a<12;a++){let o=a/12*6.28;n.add(Ll(a+60),["#9a8d92","#aa9a94","#87798a"][a%3],{p:[Math.cos(o)*1.35,.1,Math.sin(o)*1.35],r:[0,o,0],s:[.42,.34,.36],var:.08})}n.cyl(1.38,1.5,.42,"#a59a9c",{p:[0,.2,0],seg:28}),n.cyl(1.24,1.3,.16,"#c3b8b4",{p:[0,.46,0],seg:28});let s=[.5,1.5,2.45,3.35,4.2,4.95],r=a=>1-.34*a;for(let a=0;a<5;a++){let o=a/5,l=(a+1)/5;n.cyl(r(l),r(o),s[a+1]-s[a],a%2?"#d8382f":"#fbf6ef",{p:[0,(s[a]+s[a+1])/2,0],seg:36,top:a%2?"#e84a3c":"#ffffff"})}n.push([0,.5,1]),n.add(oe(.66,1,.16,.05),"#a7999a",{p:[0,.48,0]}),n.add(oe(.46,.84,.2,.04),"#99592d",{p:[0,.42,.02]}),n.box(.18,.18,.22,_n,{p:[0,.62,.02],glow:2.8}),n.add(oe(.95,.13,.4,.04),"#b4a8a6",{p:[0,-.02,.24]}),n.pop();for(let[a,o]of[[0,2.9],[.55,3.9],[-.6,2]]){let l=r((o-.5)/4.4);n.push([Math.sin(a)*l,o,Math.cos(a)*l],[0,a,0]),Ar(n,.2,.32),n.pop()}for(let a=0;a<14;a++){let o=a/14*6.28;n.add(oe(.09,.22,.36,.02),cs,{p:[Math.sin(o)*.74,4.9,Math.cos(o)*.74],r:[0,o,0]})}n.cyl(1.04,.96,.16,"#8b4a34",{p:[0,5.05,0],seg:36}),n.cyl(1,1,.05,"#c98a5a",{p:[0,5.15,0],seg:36});for(let a=0;a<18;a++){let o=a/18*6.28;n.cyl(.022,.022,.42,"#6b3d2c",{p:[Math.sin(o)*.97,5.36,Math.cos(o)*.97],seg:5})}for(let a of[5.36,5.57])n.add(new ii(.97,.028,6,40),"#7c4632",{p:[0,a,0],r:[Math.PI/2,0,0]});n.cyl(.58,.62,.18,"#d8382f",{p:[0,5.24,0],seg:24});for(let a=0;a<8;a++){let o=a/8*6.28+.2;n.cyl(.03,.03,.85,"#7c4632",{p:[Math.sin(o)*.56,5.74,Math.cos(o)*.56],seg:6})}return n.add(new ii(.56,.03,6,32),"#7c4632",{p:[0,5.74,0],r:[Math.PI/2,0,0]}),n.cyl(.76,.78,.1,"#a92d26",{p:[0,6.2,0],seg:32}),n.add(new cn(.72,28,12,0,6.283,0,Math.PI/2),"#cf3a2f",{p:[0,6.24,0],s:[1,.92,1],top:"#f0604a"}),n.cyl(.09,.14,.2,"#a92d26",{p:[0,6.95,0]}),n.cyl(.028,.032,1.5,"#7c4632",{p:[0,7.7,0],seg:6}),n.ball(.07,"#ffcf5c",{p:[0,8.46,0],det:2}),n.pop(),new I(t,i,e)}function Tm(n){n.cyl(1.28,1.3,1.2,"#8a7f85",{p:[0,-.55,0],seg:20}),n.cyl(1.16,1.28,.4,"#93878d",{p:[0,.15,0],seg:20}),n.cyl(.74,1.08,3.5,"#f1e4d3",{p:[0,2.05,0],seg:20,top:"#fff7ea"});let t=Ht(4);for(let e=0;e<24;e++){let i=t()*6.28,s=t(),r=ne(1.07,.76,s);n.add(oe(.26,.12,.06,.02),"#cbb9a8",{p:[Math.sin(i)*r,.35+s*3.2,Math.cos(i)*r],r:[0,i,0],var:.1})}n.push([.2,.32,1.03]),n.add(oe(.56,.95,.14,.05),os,{p:[0,.45,0]}),n.add(oe(.42,.8,.18,.04),"#a3602f",{p:[0,.4,.02]}),n.pop();for(let[e,i,s]of[[.35,2.1,.93],[-.45,1.5,.98],[.1,3,.85]])n.push([Math.sin(e)*s,i,Math.cos(e)*s],[0,e,0]),Ar(n,.26,.34),n.pop();n.cyl(.92,.92,.1,os,{p:[0,3.82,0],seg:20}),n.add(new $n(.98,.95,20),"#8d4a33",{p:[0,4.32,0],top:"#b8664a"}),n.ball(.08,"#ffcf5c",{p:[0,4.84,0],det:2}),n.bar([0,4.02,.3],[0,4.1,1.24],.1,cs)}function Am(n){n.add(new ee(.2,.2,.22,14),cs,{r:[Math.PI/2,0,0]}),n.ball(.13,"#c98a5a",{p:[0,0,.12],det:2});for(let t=0;t<4;t++){n.push([0,0,0],[0,0,t*Math.PI/2+.5]),n.add(oe(.1,2.45,.08,.02),os,{p:[0,1.22,0]}),n.push([.26,1.5,0],[0,.16,0]),n.box(.56,1.75,.025,"#d9b78c",{top:"#ecd2a8"});for(let e=0;e<=6;e++)n.box(.62,.05,.06,ls,{p:[0,-.87+e*.29,.01]});for(let e of[-.3,0,.3])n.box(.045,1.8,.06,ls,{p:[e,0,.01]});n.pop(),n.pop()}}function oM(n){let e=Ht(12),i=(r,a,o,l,c)=>{let h=c?a-r:l-o,d=Math.round(h/.3);for(let u=0;u<d;u++){let f=(u+.5)/d,g=["#a9744a","#b98253","#99683f","#c08c5c"][e()*4|0];c?n.add(oe(h/d*.93,.11,l-o+(e()-.5)*.1,.02),g,{p:[ne(r,a,f),.78+(e()-.5)*.02,(o+l)/2],var:.07}):n.add(oe(a-r+(e()-.5)*.1,.11,h/d*.93,.02),g,{p:[(r+a)/2,.78+(e()-.5)*.02,ne(o,l,f)],var:.07})}for(let u of c?[o+.16,l-.16]:[])n.box(a-r,.14,.13,cs,{p:[(r+a)/2,.78-.12,u]});for(let u of c?[]:[r+.16,a-.16])n.box(.13,.14,l-o,cs,{p:[u,.78-.12,(o+l)/2]})},s=(r,a,o=.55)=>{n.cyl(.16,.18,o+2.6,"#7c5033",{p:[r,.78+o-(o+2.6)/2,a],seg:10,top:"#9c6a42"}),n.cyl(.19,.19,.09,cs,{p:[r,.78+o+.02,a],seg:10})};i(3,7.2,7.1,9.5,!0),i(7.2,14.1,6.9,8.2,!0),i(5.5,6.9,5.6,7.1,!1);for(let[r,a,o]of[[3,9.5,.42],[5.1,9.5,.3],[7.2,9.5,.62],[3,7.3,.5],[7.2,6.9,.55],[9.4,8.2,.5],[11.7,8.2,.5],[14.1,8.2,.7],[9.4,6.9,.5],[11.7,6.9,.5],[14.1,6.9,.7],[5.5,5.8,.5],[6.9,5.8,.5]])s(r,a,o);for(let[r,a]of[[[7.2,6.9],[9.4,6.9]],[[9.4,6.9],[11.7,6.9]],[[11.7,6.9],[14.1,6.9]]]){let l=null;for(let c=0;c<=8;c++){let h=c/8,d=[ne(r[0],a[0],h),.78+.46-Math.sin(h*Math.PI)*.18,r[1]];l&&n.bar(l,d,.028,"#d8b98a",{seg:5}),l=d}}n.push([6.75,.78+.05,7.45]),vd(n,1.15),n.pop(),n.push([13.7,.78+.05,7.2]),vd(n,1.05),n.pop(),n.push([12.5,.78+.05,7.3],[0,.3,0]),ea(n,.52),n.pop(),n.push([11.95,.78+.05,7.22],[0,-.2,0]),ea(n,.42),n.pop(),n.push([12.45,.78+.57,7.3],[0,.8,0]),ea(n,.36),n.pop(),n.push([4.1,.78-.12,9.66],[0,0,.3]);for(let r=0;r<8;r++)n.add(new ii(.3,.095,8,7,Math.PI/4),r%2?"#fdf6ee":"#ee5a37",{r:[0,0,r*Math.PI/4]});n.pop()}function Mu(n){let t=new ai(3),e={light:aM(t)},i=Ht(55);rM(t),oM(t);for(let a=0;a<7;a++){let o=ne(.55,-1.7,a/6);Math.abs(be(.12,o)-be(.12,o-.4))<.02||t.add(oe(.95,.2,.42,.06),"#bdaea6",{p:[.12,Math.max(be(.12,o),be(.12,o-.2))-.02,o],r:[0,(i()-.5)*.1,0],var:.06})}let s=n==="noel"||n==="newyear"||n==="tet";for(let[a,o,l,c,h]of[[-3.1,-.6,1.7,.4,11],[3.7,-1.2,1.5,.35,11]]){let d=be(a,o);d<.3||(t.cyl(.05,.07,l+.8,ls,{p:[a,d+l/2-.4,o],seg:8}),t.ball(.08,"#ffcf5c",{p:[a,d+l+.03,o],det:1}),_u(t,[a,d+l-.05,o],[Math.sign(a)*.85,e.light.y+2.6,e.light.z+.6],c,h,s))}let r=t.mesh();return r.name="landmarks",e.mesh=r,e}function Em(n){xu(n,1.15,0);let t=Ht(6);for(let i=0;i<34;i++){let s=i/34,r=i*2.4,a=ne(.98,.1,s)*1.05,o=ne(.75,3.15,s);n.ball(.065,["#ff4d42","#ffd24d","#5fc4ff","#ff9ad0"][i%4],{p:[Math.cos(r)*a,o,Math.sin(r)*a],det:1,glow:4.5})}let e=new wn;for(let i=0;i<10;i++){let s=i*Math.PI/5+Math.PI/2,r=i%2?.1:.24;e[i?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}n.add(new Pn(e,{depth:.06,bevelEnabled:!1}),"#ffd23f",{p:[0,3.5,-.03],glow:5})}function Cm(n){let t=new an,e="#f3f5fb",i="#ffffff",s="#1a2338",r="#59627c",a=new ai(1);a.add(new cn(.42,24,18),e,{p:[0,.5,0],s:[1,1.12,.9],top:i}),a.add(new ii(.3,.05,8,24),r,{p:[0,.93,0],r:[Math.PI/2,0,0]}),a.add(oe(.26,.16,.08,.04),"#dfe5f2",{p:[0,.56,.36],r:[-.12,0,0]}),a.ball(.045,"#ff9a4d",{p:[-.05,.57,.405],det:2,glow:3}),a.ball(.03,"#6fe0a0",{p:[.06,.57,.405],det:1,glow:3});for(let P of[-1,1])a.add(new ns(.13,.34,6,12),e,{p:[P*.24,.17,.34],r:[Math.PI/2-.1,0,P*.12]}),a.add(new cn(.17,14,10),r,{p:[P*.28,.14,.66],s:[1,.95,1.2]});t.add(a.mesh());let o=new an,l=new ai(2);l.add(oe(1.16,.92,.94,.4),e,{p:[0,0,0],top:i}),l.add(oe(.92,.6,.2,.24),s,{p:[0,-.02,.41],top:"#2a3658"});for(let P of[-1,1])l.add(new ee(.21,.21,.14,22),"#d5dcec",{p:[P*.6,0,0],r:[0,0,Math.PI/2]}),l.add(new ee(.13,.13,.19,18),"#8fa0c4",{p:[P*.61,0,0],r:[0,0,Math.PI/2]});n==="noel"?(l.add(new $n(.42,.72,18),"#d8322c",{p:[-.05,.74,-.02],r:[0,0,.28],top:"#f0524a"}),l.add(new ii(.4,.1,10,26),"#ffffff",{p:[.04,.45,0],r:[Math.PI/2,.1,0]}),l.ball(.12,"#ffffff",{p:[-.2,1.08,-.02],det:2})):n==="tet"&&l.add(new $n(.78,.4,26),"#e6c98a",{p:[0,.6,0],top:"#f6e4b4"}),o.add(l.mesh());let c=new Pi({color:new jt("#9ff3ff").multiplyScalar(1.5)}),h=P=>{let O=new an;for(let V of[-1,1]){let Y=new Ue(P,c);Y.position.set(V*.2,0,.522),O.add(Y)}return o.add(O),O},d=h(new ii(.085,.026,8,18,Math.PI)),u=h(new ns(.055,.07,6,12)),f=h(new ns(.022,.12,4,8));f.children.forEach(P=>{P.rotation.z=Math.PI/2,P.position.y=-.03});let g=new Ue(new ii(.05,.017,6,14,Math.PI),c);g.rotation.z=Math.PI,g.position.set(0,-.13,.522),o.add(g),o.position.set(0,1.36,.02),t.add(o);let y=P=>{let O=new an,V=new ai(3);return V.add(new ns(.1,.26,6,12),e,{p:[0,-.18,0]}),V.add(new cn(.125,14,10),r,{p:[0,-.4,0]}),O.add(V.mesh()),O.position.set(P*.42,.72,.05),t.add(O),O},m=y(-1),p=y(1),x=new an,_=new ai(4),M=[[.18,.5,.5],[.75,1.1,.8],[1.4,1.55,1.05],[2.05,1.72,1.25],[2.5,1.66,1.38]];M.forEach((P,O)=>O&&_.bar(M[O-1],P,.036-O*.005,"#8a5a34",{seg:6})),_.add(new ee(.09,.09,.1,12),"#c9ced9",{p:[.42,.72,.66],r:[Math.PI/2,0,0]}),x.add(_.mesh());let T=new Vs(new Ce().setAttribute("position",new te(new Float32Array(6),3)),new Gs({color:"#eef4ff",transparent:!0,opacity:.8}));T.frustumCulled=!1,x.add(T);let w=new ai(5);w.add(new cn(.15,16,8,0,6.283,0,Math.PI/2),"#e8412f"),w.add(new cn(.15,16,8,0,6.283,Math.PI/2,Math.PI/2),"#ffffff"),w.cyl(.025,.025,.16,"#e8412f",{p:[0,.2,0]});let v=w.mesh();x.add(v),t.add(x);let S=new an,L=new ai(6);L.add(oe(.85,.44,.5,.04),"#b98253",{p:[0,.16,.98]}),L.add(oe(.72,.04,.46,.015),"#c4cad8",{p:[0,.41,.95]}),L.push([0,.43,1.17],[.28,0,0]),L.add(oe(.72,.5,.035,.015),"#aeb6c8",{p:[0,.24,0]}),L.box(.12,.12,.045,"#ff9a4d",{p:[0,.25,0],glow:3,r:[0,0,.785]}),L.pop(),S.add(L.mesh());let C=[],B=new Pi({color:new jt("#7fe9ff").multiplyScalar(1.4),transparent:!0,opacity:.9});for(let P=0;P<7;P++){let O=new Ue(new Mn(.16+P%3*.07,.035,.01),B.clone());S.add(O),C.push(O)}t.add(S);let G="";return t.userData={head:o,set(P){P!==G&&(G=P,x.visible=P!=="work",S.visible=P==="work",d.visible=P==="fish",u.visible=P==="work",f.visible=P==="sleep",g.visible=P!=="sleep")},step(P,O){let V=Math.sin(P*1.7);if(t.scale.y=1+V*.008,G==="work")m.rotation.set(-1.15+Math.sin(P*15)*.1,0,.22),p.rotation.set(-1.15+Math.sin(P*15+2)*.1,0,-.22),o.rotation.set(.12+Math.sin(P*2.3)*.03,Math.sin(P*.9)*.1,0),u.scale.y=P%4.1<.12?.15:1,C.forEach((Y,W)=>{let et=(P*.45+W/7)%1;Y.position.set(-.3+W*.37%1*.6,.75+et*1.5,1.2),Y.material.opacity=Math.sin(et*Math.PI)*.9});else{let Y=G==="sleep";m.rotation.set(Y?-.5:-1,0,.42),p.rotation.set((Y?-.5:-1.05)+V*.03,0,-.34),o.rotation.set(Y?.22+V*.03:.04+V*.02,Y?.1:.22+Math.sin(P*.37)*.22,Y?.12:Math.sin(P*.6)*.03);let W=T.geometry.attributes.position,et=P%13>12.2?-.12:0,Z=3.05+O*.1,nt=2.6,yt=-1.02+Math.sin(P*1.5)*.05+et;W.setXYZ(0,2.5,1.66,1.38),W.setXYZ(1,Z,yt+.25,nt),W.needsUpdate=!0,v.position.set(Z,yt,nt),v.rotation.z=Math.sin(P*1.3)*.15}}},t.userData.set("fish"),t}function Rm(){let n=new an,t=new ai(11),e=7.2,i=34,s=10,r=p=>1.08*Math.pow(Math.min(1,p*5+.55),.8)*Math.pow(Math.max(0,1-Math.pow(Math.max(0,(p-.5)/.5),2.3)),.75),a=p=>1.32+Math.pow(Math.max(0,p-.45)/.55,2)*.62+Math.pow(Math.max(0,.22-p)/.22,2)*.2,o=[],l=[],c=[],h=(p,x,_)=>{let M=p/i,T=x/s,w=r(M)*Math.pow(Math.sin(Math.min(1,T*.72+.28)*Math.PI/2),.7)*(.8+.2*T);return[(M-.5)*e+Math.pow(T,1.4)*Math.max(0,M-.7)*1.35,ne(-.75,a(M),T),_*w]},d=new jt,u=0;for(let p of[1,-1])for(let x=0;x<i;x++)for(let _=0;_<s;_++){let M=[h(x,_,p),h(x+1,_,p),h(x+1,_+1,p),h(x,_+1,p)],T=(M[0][1]+M[2][1])/2,w=(_+.5)/s;d.set(T<.34?"#c23a2b":w>.9?"#f2e8da":"#24304f"),T>.34&&T<.47&&w<.9&&d.set("#f2e8da");for(let v of p>0?M:[M[1],M[0],M[3],M[2]])o.push(...v),c.push(d.r,d.g,d.b);l.push(u,u+1,u+2,u,u+2,u+3),u+=4}for(let p=0;p<s;p++){let x=[h(0,p,-1),h(0,p,1),h(0,p+1,1),h(0,p+1,-1)];d.set((x[0][1]+x[2][1])/2<.34?"#c23a2b":"#24304f");for(let _ of x)o.push(..._),c.push(d.r,d.g,d.b);l.push(u,u+1,u+2,u,u+2,u+3),u+=4}d.set("#b98556");for(let p=0;p<i;p++){let x=h(p,s,1),_=h(p,s,-1),M=h(p+1,s,1),T=h(p+1,s,-1);for(let w of[x,M,T,_])o.push(w[0],w[1]-.2,w[2]*.97),c.push(d.r,d.g,d.b);l.push(u,u+1,u+2,u,u+2,u+3),u+=4}let f=new Ce;f.setAttribute("position",new te(o,3)),f.setAttribute("color",new te(c,3));let g=new Float32Array(u);f.setAttribute("aGlow",new on(g,1)),f.setAttribute("aSway",new on(g,1)),f.setIndex(l),f.computeVertexNormals();let y=new Ue(f,rs({side:On}));y.castShadow=y.receiveShadow=!0,n.add(y);let m="#fbf4ea";t.add(oe(3.3,.85,1.5,.08),m,{p:[-.75,1.5,0]}),t.add(oe(3.55,.08,1.72,.03),"#c98a5a",{p:[-.75,1.95,0]}),t.add(oe(2.3,.72,1.25,.08),m,{p:[-.45,2.32,0]}),t.add(oe(2.55,.08,1.5,.03),"#c98a5a",{p:[-.45,2.7,0]}),t.add(oe(1.1,.58,1.05,.08),m,{p:[.12,3,0]}),t.add(oe(1.3,.08,1.25,.03),"#a7402f",{p:[.12,3.32,0]});for(let p of[-1,1]){for(let x=0;x<6;x++)t.add(new ee(.14,.14,.05,14),"#b98a5e",{p:[-2+x*.5,1.55,p*.75],r:[Math.PI/2,0,0]}),t.add(new ee(.1,.1,.07,14),"#ffc45c",{p:[-2+x*.5,1.55,p*.755],r:[Math.PI/2,0,0],glow:3.2});for(let x=0;x<4;x++)t.box(.32,.3,.05,"#ffc45c",{p:[-1.25+x*.52,2.35,p*.62],glow:3});for(let x=0;x<2;x++)t.box(.36,.24,.05,"#ffd58a",{p:[-.12+x*.46,3.03,p*.52],glow:2.6});for(let x=0;x<9;x++)t.cyl(.018,.018,.3,"#e9dcc8",{p:[-2.45+x*.42,2.14,p*.82],seg:5});t.bar([-2.45,2.28,p*.82],[.95,2.28,p*.82],.02,"#e9dcc8",{seg:5}),t.add(new ns(.15,.5,4,10),"#ee6a3c",{p:[-1.75,2.42,p*.7],r:[0,0,Math.PI/2],s:[1,1,.9]});for(let x=0;x<6;x++){let _=.72+x*.05,M=h(_*i,s,p);t.cyl(.018,.018,.32,"#e9dcc8",{p:[M[0],M[1]+.1,M[2]*.95],seg:5})}}t.box(.05,.26,.8,"#ffd58a",{p:[.68,3.03,0],glow:3}),t.cyl(.3,.34,1.2,"#d8452f",{p:[-.95,3.28,0],seg:22}),t.cyl(.315,.325,.2,"#fbf4ea",{p:[-.95,3.45,0],seg:22}),t.cyl(.31,.31,.3,"#23293c",{p:[-.95,3.85,0],seg:22}),t.cyl(.335,.335,.06,"#3a4258",{p:[-.95,4,0],seg:22}),t.cyl(.04,.055,2.4,"#8a5a34",{p:[1.75,2.6,0],seg:8}),t.bar([1.75,3.3,-.55],[1.75,3.3,.55],.03,"#8a5a34"),t.bar([1.75,3.7,0],[3.55,2,0],.012,"#5b4636",{seg:4}),t.bar([1.75,3.7,0],[.5,3.35,0],.012,"#5b4636",{seg:4}),t.ball(.13,"#ffd88a",{p:[1.75,3.05,.1],det:2,glow:5}),t.ball(.1,"#ffd88a",{p:[3.35,2.05,0],det:2,glow:5}),t.ball(.1,"#ffd88a",{p:[-3.3,1.75,0],det:2,glow:5});for(let[p,x,_,M]of[[1.5,.4,.5,"#c08c5c"],[2.1,-.3,.46,"#a9744a"],[2.05,.32,.4,"#5a8fb8"]])t.add(oe(_,_,_,.04),M,{p:[p,1.28+_/2,x]});for(let p of[-1,1]){let x=h(.86*i,s*.62,p);t.add(new ii(.09,.028,6,14),"#c8b48c",{p:[x[0],x[1],x[2]*1.03]})}return n.add(t.mesh()),n.userData.funnel=new I(-.95,4.1,0),n}var Nt="#8a5a34",Te="#a8713f",nn="#c08c5c",Ti="#5b3a24",yd="#a89c98",Nl="#c3b8b4",rt=Math.PI,F=(n,t)=>{for(let e=0;e<n;e++)t(e,e/n*rt*2)},Ot=(n,t,e=14)=>new $n(n,t,e),Xt=(n,t)=>new ns(n,t,5,12),Q=(n,t=16,e=10)=>new cn(n,t,e),de=(n,t,e=8,i=24,s=rt*2)=>new ii(n,t,e,i,s),N=(n,t,e,i,s,r,a={})=>n.add(oe(t,e,i,a.q??.04),s,{p:r,var:.05,...a});function Ke(n,t,e,i,s,r={}){t.forEach((a,o)=>o&&n.bar(t[o-1],a,ne(e,i,o/t.length),s,{seg:7,...r,sway0:(r.sw||0)*o/t.length}))}function Pe(n,t,e,i,s,r=.035){for(let a of[-1,1])n.ball(r,"#1d2230",{p:[t+a*s,e,i],det:1})}function Ui(n,t,e,i,s,r,a=.16){let o=Math.atan2(i,e/2),l=Math.hypot(e/2+a,i*(e/2+a)/(e/2));for(let h of[0,rt])n.push([0,s+i,0],[0,h,0]),n.push([0,0,0],[o,0,0]),n.add(oe(t+a*2,.1,l,.03),r,{p:[0,.02,l/2],var:.04}),n.pop(),n.pop();let c=new wn;return c.moveTo(-e/2,0),c.lineTo(e/2,0),c.lineTo(0,i),new Pn(c,{depth:t,bevelEnabled:!1})}var hs=(n,t,e,i,s)=>n.add(t,s,{p:[-e/2,i,0],r:[0,rt/2,0]});function Dn(n,t,e,i,s=.42,r=.8,a="#99592d"){N(n,s+.12,r+.08,.1,Nt,[t,e+r/2,i]),N(n,s,r,.13,a,[t,e+r/2-.02,i+.01]),n.ball(.03,"#ffd56b",{p:[t+s*.33,e+r*.45,i+.09],det:1})}function Gn(n,t,e,i,s=.34,r=.4,a=0){n.push([t,e,i],[0,a,0]),Ar(n,s,r),n.pop()}function jn(n,t,e,i="#94888c"){n.add(oe(t,1.2,e,.05),i,{p:[0,-.45,0],var:.05})}function Rs(n,t,e="#94888c"){n.cyl(t,t*1.03,1.2,e,{p:[0,-.45,0],seg:24})}var An=[["#b8402f","#c94b35","#a8382c","#d35a3e"],["#3f7fb5","#4a8dc4","#356fa0"],["#4f9070","#5ca07e","#437f62"],["#d08a3a","#dc9a4a","#bf7b2f"]],Fi=["#ff7fa0","#ffd34f","#ffffff","#b48cff","#ff9a4d"];function bu(n,t,e,i,s,r={}){n.cyl(.012,.016,i,"#4f8f35",{p:[t,i/2,e],seg:4,sway:.06}),n.ball(r.r||.07,s,{p:[t,i,e],s:[1,r.f||.6,1],det:1,sway0:.06})}function Hn(n,t,e){let{l:i=.5,r:s=.2,y:r=.34,leg:a=t,lr:o=.05,belly:l}=e;n.add(Xt(s,i),t,{p:[0,r,0],r:[rt/2,0,0],top:e.top}),l&&n.add(Xt(s*.85,i*.8),l,{p:[0,r-s*.25,0],r:[rt/2,0,0]});for(let c of[-1,1])for(let h of[-1,1])n.cyl(o,o*.9,r-s*.4,a,{p:[c*s*.6,(r-s*.4)/2,h*i*.48],seg:8})}var Er={},E=(n,t,e,i,s,r={})=>{Er[t]={cat:n,n:e,r:i,f:s,v:4,...r}};E("tree","pine","C\xE2y th\xF4ng",.7,(n,t)=>xu(n,1,t));E("tree","tree","C\xE2y t\xE1n tr\xF2n",.7,(n,t)=>bi(n,1,"#437f2c","#a3c94c",!0,t+1));E("tree","apple","C\xE2y t\xE1o",.7,(n,t)=>{bi(n,1.05,"#3c7a2e","#8cc04a",!0,t+3);let e=Ht(t+9);F(13,i=>{let s=e()*6.28,r=e()*1.3-.3;n.ball(.075,"#e23b30",{p:[Math.cos(s)*Math.cos(r)*.76,1.3+Math.sin(r)*.6,Math.sin(s)*Math.cos(r)*.76],det:2,sway0:.05})})});E("tree","orange","C\xE2y qu\u1EA5t",.55,(n,t)=>{N(n,.55,.4,.55,"#3f7fb5",[0,.18,0]),n.push([0,.2,0]),bi(n,.72,"#2f7030","#6fae3c",!0,t+5);let e=Ht(t+2);F(20,i=>{let s=e()*6.28,r=e()*1.5-.4;n.ball(.055,"#ff9a1f",{p:[Math.cos(s)*Math.cos(r)*.55,.93+Math.sin(r)*.45,Math.sin(s)*Math.cos(r)*.55],det:1,sway0:.04})}),n.pop()});E("tree","blossom","Hoa anh \u0111\xE0o",.7,(n,t)=>vu(n,1,"pink",t+2));E("tree","mai","C\xE2y mai v\xE0ng",.7,(n,t)=>vu(n,.95,"mai",t+4));E("tree","maple","C\xE2y phong",.7,(n,t)=>bi(n,1.08,["#b8371d","#c8641c","#a82a1f","#c98a1c"][t],["#ff9a3c","#ffc34a","#f0603a","#ffe06a"][t],!0,t+7));E("tree","birch","C\xE2y b\u1EA1ch d\u01B0\u01A1ng",.55,(n,t)=>{n.cyl(.06,.1,2.2,"#f1efe8",{p:[0,1,0],seg:8}),F(6,i=>n.box(.14,.035,.03,"#3a3a40",{p:[0,.35+i*.26,.08-i*.004]}));let e=Ht(t);F(6,(i,s)=>n.add(new ni(1,2),"#7fae3a",{p:[Math.cos(s)*.24,1.75+i*.16,Math.sin(s)*.24],s:[.42-i*.03,.36,.42-i*.03],top:"#d3e06a",sway0:.07}))});E("tree","cypress","C\xE2y b\xE1ch",.4,(n,t)=>{n.cyl(.06,.08,.4,Ti,{p:[0,.15,0],seg:7}),F(6,e=>n.add(new ni(1,2),"#245c36",{p:[0,.55+e*.42,0],r:[0,e,0],s:[.36-Math.abs(e-1.6)*.055,.42,.36-Math.abs(e-1.6)*.055],top:"#4f8f45",sway0:.02*e}))});E("tree","palm","C\xE2y d\u1EEBa",.5,(n,t)=>{let e=[0,-.1,0];for(let i=1;i<=8;i++){let s=[Math.pow(i/8,1.8)*.75,i*.36,0];n.bar(e,s,.115-i*.006,i%2?"#a87b4d":"#946a40",{seg:8,sway0:i*.008}),e=s}F(10,(i,s)=>{let r=e;for(let a=1;a<=6;a++){let o=a/6,l=[e[0]+Math.cos(s)*o*1.3,e[1]+Math.sin(o*2.6)*.36-o*o*.42,e[2]+Math.sin(s)*o*1.3],c=l.map((h,d)=>(h+r[d])/2);n.box(.25,.025,.34*(1.12-o*.8),a%2?"#4f9a3a":"#74b84a",{p:c,r:[0,-s,Math.atan2(l[1]-r[1],.217)],sway0:.06+o*.1}),r=l}}),F(3,(i,s)=>n.ball(.11,"#7a4f2c",{p:[e[0]+Math.cos(s)*.14,e[1]-.1,Math.sin(s)*.14],det:2,sway0:.06}))});E("tree","banana","C\xE2y chu\u1ED1i",.5,(n,t)=>{n.cyl(.09,.14,1.2,"#8fb35a",{p:[0,.55,0],seg:10,top:"#b9cf7a"}),F(8,(e,i)=>{let s=[0,1.1,0];for(let r=1;r<=5;r++){let a=r/5,o=[Math.cos(i)*a*.95,1.1+Math.sin(a*2.3)*.62-a*.1,Math.sin(i)*a*.95];n.box(.21,.022,.36*Math.sin(.5+a*2.4),r%2?"#4c9a3c":"#62ae48",{p:o.map((l,c)=>(l+s[c])/2),r:[0,-i,Math.atan2(o[1]-s[1],.19)],sway0:.05+a*.08}),s=o}}),F(3,e=>n.add(de(.13,.035,6,8,1.8),"#ffd83f",{p:[.18,.92-e*.09,.05],r:[0,e,1.2]}))});E("tree","bamboo","B\u1EE5i tre",.55,(n,t)=>{let e=Ht(t+1);F(9,(i,s)=>{let r=Math.cos(s)*.32*e(),a=Math.sin(s)*.32*e(),o=2+e()*1.1,l=Math.cos(s)*.4,c=Math.sin(s)*.4;for(let h=0;h<7;h++){let d=h/7,u=(h+1)/7;n.bar([r+l*d*d,o*d,a+c*d*d],[r+l*u*u,o*u,a+c*u*u],.042,h%2?"#7fae3f":"#94c04c",{seg:7,sway0:d*.1}),h>2&&F(3,(f,g)=>n.add(Q(.2,6,4),"#5f9f36",{p:[r+l*u*u+Math.cos(g+i)*.2,o*u,a+c*u*u+Math.sin(g+i)*.2],r:[0,-g-i,-.4],s:[1.1,.1,.28],top:"#a5d05c",sway0:u*.13}))}})});E("tree","willow","C\xE2y li\u1EC5u",.8,(n,t)=>{n.cyl(.1,.19,1.7,Ti,{p:[0,.75,0],seg:9}),n.add(new ni(1,3),"#5f9a3a",{p:[0,1.95,0],s:[.8,.5,.8],top:"#a8d05a",sway0:.03}),F(26,(e,i)=>{let s=.55+e%3*.14,r=1+e*7%5*.13;n.add(new ee(.055,.015,r,5),"#79b045",{p:[Math.cos(i)*s,1.95-r/2,Math.sin(i)*s],top:"#a8d05a",sway0:.13})})});E("tree","cactus","X\u01B0\u01A1ng r\u1ED3ng",.4,(n,t)=>{n.add(Xt(.2,.95),"#4f9a4a",{p:[0,.6,0],top:"#7cc05f"});for(let[e,i,s]of[[-1,.65,.35],[1,.9,.3]])n.add(Xt(.1,.2),"#4f9a4a",{p:[e*.27,i,0],r:[0,0,rt/2]}),n.add(Xt(.1,s),"#5aa552",{p:[e*.42,i+s/2+.05,0],top:"#7cc05f"});n.ball(.09,"#ff6f9c",{p:[0,1.32,0],det:1})});E("tree","bonsai","Bonsai",.4,(n,t)=>{N(n,.75,.22,.5,"#7a4a3a",[0,.1,0]),Ke(n,[[0,.2,0],[.13,.45,0],[-.05,.7,.03],[.15,.95,0]],.08,.04,Ti);for(let[e,i,s]of[[.2,1,.34],[-.24,.78,.27],[.34,.68,.22]])n.add(new ni(1,2),"#2f7038",{p:[e,i,0],s:[s,s*.5,s*.85],top:"#7cb84c"})});E("tree","dead","C\xE2y kh\xF4",.45,(n,t)=>{let e=Ht(t+3);Ke(n,[[0,-.1,0],[.05,.6,0],[-.04,1.1,.03],[.06,1.7,0]],.13,.05,"#7d6a5c"),F(6,(i,s)=>Ke(n,[[0,.7+i*.16,0],[Math.cos(s)*.32,.95+i*.17,Math.sin(s)*.32],[Math.cos(s+.4)*.5,1.3+i*.16,Math.sin(s+.4)*.5]],.045,.015,"#8a7668"))});E("tree","stump","G\u1ED1c c\xE2y",.35,(n,t)=>{n.cyl(.3,.38,.45,"#7a5434",{p:[0,.16,0],seg:12}),n.cyl(.28,.28,.03,"#e0bb88",{p:[0,.4,0],seg:12}),n.add(de(.15,.012,4,16),"#b98a5a",{p:[0,.42,0],r:[rt/2,0,0]}),F(3,(e,i)=>{n.cyl(.025,.03,.12,"#fff0dc",{p:[.3+e*.04,.2+e*.1,.12-e*.13],seg:6}),n.add(Q(.07,10,6),"#e2563f",{p:[.3+e*.04,.28+e*.1,.12-e*.13],s:[1,.6,1]})})});E("tree","mush","N\u1EA5m kh\u1ED5ng l\u1ED3",.55,(n,t)=>{let e=["#e2463a","#5f8fe0","#b46fd8","#f0a03c"][t];n.cyl(.17,.26,1,"#fff3e0",{p:[0,.45,0],seg:14}),n.add(new cn(.78,24,12,0,rt*2,0,rt/2),e,{p:[0,.88,0],s:[1,.8,1]}),n.cyl(.76,.5,.1,"#ffe6cc",{p:[0,.86,0],seg:24}),F(9,(i,s)=>{let r=i%3*.35+.3,a=Math.sin(r),o=Math.cos(r);n.ball(.1,"#fffdf5",{p:[Math.cos(s)*o*.77,.88+a*.61,Math.sin(s)*o*.77],s:[1,.6,1],det:1})})});E("tree","bush","B\u1EE5i c\xE2y",.4,(n,t)=>bi(n,.62,"#3f7a2f","#93c44c",!1,t+1));E("tree","berry","B\u1EE5i qu\u1EA3 m\u1ECDng",.4,(n,t)=>{bi(n,.66,"#36702e","#7db548",!1,t+2);let e=Ht(t),i=["#e23b4a","#5a62d8","#ff8a3c","#c23bd0"][t];F(16,()=>{let s=e()*6.28,r=e()*1.2;n.ball(.05,i,{p:[Math.cos(s)*Math.cos(r)*.55,.15+Math.sin(r)*.4,Math.sin(s)*Math.cos(r)*.55],det:1})})});E("tree","hedge","H\xE0ng r\xE0o c\xE2y",.45,(n,t)=>{N(n,1.02,.8,.42,"#3f7a30",[0,.3,0],{top:"#8cc04a",q:.14});let e=Ht(t);F(16,()=>n.ball(.1,"#6fa83e",{p:[(e()-.5)*.9,.2+e()*.5,(e()<.5?-1:1)*.2],det:1,s:[1,.8,.5]}))},{line:1});E("garden","flowers","Kh\xF3m hoa d\u1EA1i",.35,(n,t)=>{let e=Ht(t+1);F(16,i=>{let s=e()*6.28,r=Math.sqrt(e())*.38;bu(n,Math.cos(s)*r,Math.sin(s)*r,.2+e()*.18,Fi[i%5])})});E("garden","tulip","Hoa tulip",.4,(n,t)=>{let e=Ht(t);F(14,i=>{let s=(i%5-2)*.16+(e()-.5)*.05,r=(Math.floor(i/5)-1)*.2,a=.3+e()*.08;n.cyl(.013,.016,a,"#4f8f35",{p:[s,a/2,r],seg:4,sway:.05}),n.add(Q(.06,8,6),["#e8364a","#ffcf3a","#ff7fb0","#a86be0"][(t+i%2)%4],{p:[s,a+.04,r],s:[.85,1.35,.85],sway0:.05}),n.add(Q(.09,5,4),"#5fa040",{p:[s+.04,.1,r],s:[.3,1.3,.7],r:[0,i,.3]})})});E("garden","sunflower","Hoa h\u01B0\u1EDBng d\u01B0\u01A1ng",.45,(n,t)=>{let e=Ht(t+4);F(5,(i,s)=>{let r=i?Math.cos(s)*.3:0,a=i?Math.sin(s)*.3:0,o=.95+e()*.4;n.cyl(.025,.032,o,"#5a9a38",{p:[r,o/2,a],seg:6,sway:.08}),n.push([r,o,a+.04],[-.25,(e()-.5)*.5,0]),F(12,(l,c)=>n.add(Q(.075,6,4),"#ffc928",{p:[Math.cos(c)*.16,Math.sin(c)*.16,0],r:[0,0,c],s:[1.25,.55,.3],sway0:.08})),n.add(Q(.115,12,8),"#6b3f1f",{s:[1,1,.45],p:[0,0,.02],sway0:.08}),n.pop(),F(2,l=>n.add(Q(.13,6,4),"#4f9438",{p:[r+(l?.1:-.1),o*.5+l*.12,a],s:[1.1,.14,.65],sway0:.04}))})});E("garden","lavender","O\u1EA3i h\u01B0\u01A1ng",.45,(n,t)=>{let e=Ht(t+2);F(30,()=>{let i=(e()-.5)*.85,s=(e()-.5)*.5,r=.26+e()*.12;n.cyl(.009,.012,r,"#6f9a58",{p:[i,r/2,s],seg:4,sway:.06}),n.add(Xt(.026,.13),"#8a63d2",{p:[i,r+.06,s],top:"#c3a5f5",sway0:.06})})},{line:.85});E("garden","rose","B\u1EE5i h\u1ED3ng",.4,(n,t)=>{bi(n,.6,"#2f6a30","#5f9f3c",!1,t+5);let e=Ht(t+1),i=["#e8304a","#ffb3c7","#fff4e6","#ffb84a"][t];F(14,()=>{let s=e()*6.28,r=e()*1.3;n.add(new ka(.085),i,{p:[Math.cos(s)*Math.cos(r)*.52,.14+Math.sin(r)*.4,Math.sin(s)*Math.cos(r)*.52],flat:!0})})});E("garden","garden","V\u01B0\u1EDDn rau",1.5,(n,t)=>bm(n,[null,"#ff7a45","#e23b4a","#ffd34f"][t],t+5),{oval:[1.85,.85]});E("garden","pumpkin","V\u01B0\u1EDDn b\xED ng\xF4",1.1,(n,t)=>{na(n,2.3,1.35);let e=Ht(t+3);F(7,i=>{let s=(i%4-1.5)*.55+(e()-.5)*.12,r=i<4?-.32:.32,a=.15+e()*.07;F(6,(o,l)=>n.add(Q(a,10,8),"#ee7a22",{p:[s+Math.cos(l)*a*.45,.15+a*.75,r+Math.sin(l)*a*.45],s:[.75,.9,.75],top:"#ff9c3f"})),n.cyl(.02,.03,.1,"#5f8f35",{p:[s,.17+a*1.6,r],seg:5}),F(3,o=>n.add(Q(.13,6,4),"#4f9a3a",{p:[s+(e()-.5)*.5,.2,r+(e()-.5)*.3],s:[1,.25,.8]}))})},{oval:[1.35,.85]});E("garden","corn","Ru\u1ED9ng ng\xF4",1.1,(n,t)=>{na(n,2.3,1.35);let e=Ht(t+1);for(let i=0;i<6;i++)for(let s=0;s<3;s++){let r=(i-2.5)*.37,a=(s-1)*.42,o=.95+e()*.2;n.cyl(.025,.035,o,"#6fa83c",{p:[r,.15+o/2,a],seg:5,sway:.08}),F(4,(l,c)=>n.add(Q(.22,6,4),"#5c9c38",{p:[r+Math.cos(c+i)*.15,.4+l*.17,a+Math.sin(c+i)*.15],r:[0,-c-i,.55],s:[1,.09,.22],top:"#9ccc54",sway0:.05})),n.add(Xt(.05,.13),"#ffd23f",{p:[r+.07,.75,a+.04],r:[0,0,-.25],sway0:.05})}},{oval:[1.35,.85]});E("garden","rice","Ru\u1ED9ng l\xFAa",1.1,(n,t)=>{n.add(oe(2.5,.8,1.6,.06),"#7a5a3a",{p:[0,-.28,0],top:"#8f6d46"}),n.add(oe(2.25,.1,1.35,.03),"#5aa0b8",{p:[0,.1,0],top:"#86c8d8"});let e=Ht(t),i=t%2?["#d6a82e","#f4d766"]:["#5fa83a","#a8dc5a"];for(let s=0;s<11;s++)for(let r=0;r<6;r++)F(3,(a,o)=>n.add(Ot(.028,.42,4),i[0],{p:[(s-5)*.2+Math.cos(o)*.03,.3,(r-2.5)*.22+Math.sin(o)*.03],r:[Math.sin(o)*.22,0,-Math.cos(o)*.22],top:i[1],sway:.07}))},{oval:[1.45,1]});E("garden","greenhouse","Nh\xE0 k\xEDnh",1.1,(n,t)=>{jn(n,2.1,1.5,"#b8aca6");for(let[e,i,s,r]of[[0,.7,2,.05],[0,-.7,2,.05],[1,0,.05,1.4],[-1,0,.05,1.4]])n.box(s,.95,r,"#bfe8ee",{p:[e,.6,i],glow:.25});for(let e=0;e<=5;e++)for(let i of[-.72,.72])n.box(.045,1,.05,"#f6fbff",{p:[e*.4-1,.62,i]});for(let e of[0,rt]){n.push([0,1.65,0],[0,e,0]),n.push([0,0,0],[.72,0,0]),n.box(2.1,.03,1,"#cfeff3",{p:[0,0,.48],glow:.25});for(let i=0;i<=5;i++)n.box(.045,.06,1.02,"#f6fbff",{p:[i*.4-1,.01,.48]});n.pop(),n.pop()}Dn(n,0,.12,.74,.4,.78,"#f6fbff")},{oval:[1.2,.9]});E("garden","scarecrow","B\xF9 nh\xECn",.35,(n,t)=>{n.cyl(.035,.04,1.5,Nt,{p:[0,.65,0],seg:6}),n.bar([-.5,1.02,0],[.5,1.02,0],.032,Nt),N(n,.42,.5,.24,["#d8453a","#3f7fb5","#4f9070","#b46fd8"][t],[0,.92,0],{q:.08});for(let e of[-1,1])N(n,.32,.16,.18,"#d8a04a",[e*.34,1.02,0]),F(4,(i,s)=>n.bar([e*.5,1.02,0],[e*.62,1.02+Math.cos(s)*.06,Math.sin(s)*.06],.012,"#f0d27a"));n.ball(.17,"#f2d29a",{p:[0,1.36,0],det:2}),Pe(n,0,1.38,.16,.06,.022),n.cyl(.3,.3,.03,"#d9a94a",{p:[0,1.48,0],seg:18}),n.add(Ot(.17,.26,14),"#e6bb5c",{p:[0,1.61,0]})});E("garden","hay","Cu\u1ED9n r\u01A1m",.45,(n,t)=>{n.add(new ee(.4,.4,.62,20),"#e0b54c",{p:[0,.36,0],r:[0,0,rt/2],var:.04});for(let e of[-1,1])F(3,i=>n.add(de(.1+i*.11,.014,4,18),"#b98a2f",{p:[e*.315,.36,0],r:[0,rt/2,0]}));for(let e of[-.17,.17])n.add(de(.405,.014,4,24),"#a57a2a",{p:[e,.36,0],r:[0,rt/2,0]})});E("garden","well","Gi\u1EBFng n\u01B0\u1EDBc",.6,(n,t)=>{n.cyl(.52,.55,.95,"#a89a94",{p:[0,.12,0],seg:18}),n.cyl(.42,.42,.02,"#3f9fc8",{p:[0,.6,0],seg:18}),n.add(de(.47,.07,8,22),"#c3b6ae",{p:[0,.6,0],r:[rt/2,0,0]});for(let e of[-1,1])N(n,.09,1.05,.09,Nt,[e*.46,1.05,0]);n.bar([-.46,1.25,0],[.46,1.25,0],.05,Te),n.bar([0,1.25,0],[0,.85,0],.014,"#d8c08a"),n.cyl(.1,.08,.16,Te,{p:[0,.8,0],seg:10}),Ui(n,1.05,.8,.38,1.5,["#b8402f","#3f7fb5","#4f9070","#d08a3a"][t])});E("garden","pots","Ch\u1EADu hoa",.35,(n,t)=>{F(3,(e,i)=>{let s=Math.cos(i)*.22,r=Math.sin(i)*.2,a=.8+e*.15;n.cyl(.13*a,.09*a,.22*a,["#c9683c","#e8e0d4","#5f8fb8"][e],{p:[s,.11*a,r],seg:14}),bi(n.push([s,.2*a,r]),.2*a,"#3f7a2f","#7db548",!1,e+1),F(6,(o,l)=>n.ball(.04,Fi[(e+t)%5],{p:[Math.cos(l)*.1*a,.13*a+o%2*.04,Math.sin(l)*.1*a],det:1})),n.pop()})});E("garden","arbor","Gi\xE0n hoa",.8,(n,t)=>{for(let s of[-.7,.7])for(let r of[-.4,.4])N(n,.1,2.4,.1,"#f6efe4",[s,.7,r]);for(let s of[-.4,.4])N(n,1.7,.1,.08,"#f6efe4",[0,1.92,s]);F(6,s=>N(n,.07,.07,1.1,"#f6efe4",[s*.3-.75,2,0]));let e=Ht(t+1),i=["#e86fae","#b48cff","#ff9a4d","#ffffff"][t];F(46,()=>{let s=e()<.6,r=s?(e()-.5)*1.7:e()<.5?-.7:.7,a=s?2.05+e()*.12:.4+e()*1.6,o=(e()-.5)*(s?1.1:.95);n.ball(.1+e()*.05,e()<.45?i:"#5f9f3c",{p:[r,a,o],det:1,sway0:.02})})});E("garden","lotus","Hoa sen",.5,(n,t)=>{let e=Ht(t+6);F(5,(i,s)=>{let r=Math.cos(s)*.4*e(),a=Math.sin(s)*.4*e();n.add(new ee(.22,.2,.025,18,1,!1,.3,5.7),"#3f9a55",{p:[r*1.5,.03+i*.006,a*1.5],r:[0,s,0],top:"#6fc06a"})});for(let[i,s,r]of[[.05,.05,1],[-.35,.2,.7]])for(let a=0;a<2;a++)F(7,(o,l)=>n.add(Q(.09*r,8,6),"#ff8fbe",{p:[i+Math.cos(l+a*.4)*(.1-a*.05)*r,.11+a*.04,s+Math.sin(l+a*.4)*(.1-a*.05)*r],r:[0,-l-a*.4,.9+a*.3],s:[1.15,.3,.6],top:"#ffe3ef"}))},{water:!0,land:!1});E("house","cottage","Nh\xE0 m\xE1i ng\xF3i",2,(n,t)=>yu(n,{w:3.5,h:1.45,d:2.4,roof:An[t],seed:t+1}),{oval:[2.15,1.6],light:[.1,1.6,2.4],smoke:[-1.05,3.95,-.34]});E("house","house","Nh\xE0 nh\u1ECF",1.2,(n,t)=>{n.push([0,0,0],[0,0,0],.72),yu(n,{w:2.2,h:1.25,d:1.9,dorm:!1,roof:An[t],seed:t+4}),n.pop()},{oval:[1.1,1],light:[0,1.1,1.5],smoke:[-.48,2.55,-.2]});E("house","tall","Nh\xE0 hai t\u1EA7ng",1.4,(n,t)=>{jn(n,2.1,1.9),N(n,1.9,1.3,1.7,["#f6e3c8","#f3d3cf","#d5e6ee","#e5ecd2"][t],[0,.75,0]),N(n,2.15,1.15,1.9,"#fff6ea",[0,1.95,0]);for(let i of[-1.02,-.35,.35,1.02])N(n,.1,1.15,.08,Nt,[i,1.95,.95]);for(let i of[1.42,2.5])N(n,2.2,.1,.08,Nt,[0,i,.96]);n.push([0,2.5,0]);let e=Ui(n,2.15,1.9,.95,0,An[t][0],.25);hs(n,e,2.15,0,"#fff6ea"),n.pop(),Dn(n,-.45,.15,.86,.46,.86),Gn(n,.4,.85,.87,.5,.46);for(let i of[-.68,0,.68])Gn(n,i,1.98,.97,.34,.5);for(let i of[-1,1])Gn(n,i*1.09,1.98,0,.4,.5,i*rt/2),Gn(n,i*.97,.85,0,.4,.46,i*rt/2);N(n,.3,.9,.3,"#b06a55",[.6,3.25,-.3]),N(n,.38,.1,.38,"#7d4a3e",[.6,3.7,-.3])},{light:[0,1.4,2],smoke:[.6,3.8,-.3]});E("house","cabin","Nh\xE0 g\u1ED7",1.35,(n,t)=>{jn(n,2.4,1.9);for(let i=0;i<7;i++){for(let s of[-.8,.8])n.add(Xt(.1,2.15),i%2?"#a06a3c":"#8f5c33",{p:[0,.26+i*.18,s],r:[0,0,rt/2]});for(let s of[-1,1])n.add(Xt(.1,1.75),i%2?"#8f5c33":"#a06a3c",{p:[s,.26+i*.18,0],r:[rt/2,0,0]})}N(n,1.9,1.2,1.5,"#7a4d2b",[0,.8,0]);let e=Ui(n,2.2,1.8,.85,1.45,["#5f7a4a","#7a4a3a","#4f6a80","#8a6a3a"][t],.3);hs(n,e,2,1.45,"#8f5c33"),Dn(n,-.35,.16,.88,.46,.84,"#6b4226"),Gn(n,.5,.85,.91,.46,.42);for(let i of[-1,1])Gn(n,i*1.11,.85,0,.42,.42,i*rt/2);N(n,.36,1.5,.36,yd,[.75,1.9,-.4])},{oval:[1.35,1.1],light:[0,1.1,1.8],smoke:[.75,2.8,-.4]});E("house","viet","Nh\xE0 ng\xF3i ba gian",1.9,(n,t)=>{jn(n,3.6,2,"#b5a59a"),N(n,3.2,1.05,1.5,"#f3e2bd",[0,.66,-.1]);for(let i=0;i<5;i++)n.cyl(.07,.08,1.1,"#7a4a2a",{p:[i*.8-1.6,.7,.85],seg:10});for(let i of[-1.15,0,1.15])for(let s=0;s<4;s++)N(n,.19,.85,.07,s%2?"#8f5430":"#a3632f",[i+(s-1.5)*.2,.58,.67]);n.box(.3,.3,.06,_n,{p:[-.57,.85,.66],glow:2.6}),n.box(.3,.3,.06,_n,{p:[.57,.85,.66],glow:2.6}),n.push([0,2.05,0]);for(let i of[0,rt])n.push([0,0,0],[0,i,0]),n.push([0,0,0],[.6,0,0]),xd(n,3.7,1.42,["#a8452f","#b9532f","#96392a","#c2633a"],t+3+i),n.pop(),n.pop();N(n,3.8,.13,.16,"#8a3526",[0,.06,0]);for(let i of[-1,1])n.add(de(.13,.045,6,10,3.6),"#8a3526",{p:[i*1.88,.15,0],r:[0,0,i>0?-.6:.6]});n.pop();let e=new wn;e.moveTo(-.95,0),e.lineTo(.95,0),e.lineTo(0,.72),hs(n,new Pn(e,{depth:3.2,bevelEnabled:!1}),3.2,1.18,"#ecd9b0"),F(3,i=>N(n,.9-i*.1,.12,.3,"#cbbcb0",[0,.06-i*.1,1.05+i*.24]))},{oval:[2,1.3],light:[0,1.1,1.8]});E("house","stilt","Nh\xE0 s\xE0n",1.4,(n,t)=>{for(let i of[-.95,0,.95])for(let s of[-.7,.7])n.cyl(.07,.08,2.2,Nt,{p:[i,-.05,s],seg:8});N(n,2.5,.12,2,nn,[0,1.02,.1]),N(n,1.9,.95,1.3,"#c99a5c",[0,1.55,-.1]),F(8,i=>n.box(.03,.95,.02,Nt,{p:[i*.25-.87,1.55,.56]}));let e=Ui(n,2.1,1.6,1,2,["#b8934a","#a88040","#c4a055","#9a7a3c"][t],.32);hs(n,e,1.9,2,"#b88a4c"),Dn(n,-.3,1.08,.56,.4,.74),Gn(n,.45,1.6,.57,.36,.36);for(let i of[-1.2,1.2])N(n,.05,.4,.05,Nt,[i,1.25,1.05]);n.bar([-.7,1.42,1.05],[1.2,1.42,1.05],.025,Te),F(6,i=>N(n,.5,.06,.16,Te,[-.95,.95-i*.17,1.16+i*.14]))},{light:[0,1.8,1.7]});E("house","windmill","C\u1ED1i xay gi\xF3",1.4,(n,t)=>Tm(n),{v:1,part:{f:Am,off:[0,4.2,1.36],tilt:-.08}});E("house","barn","Nh\xE0 kho",1.6,(n,t)=>{jn(n,2.5,2.1);let e=["#b83a2e","#3f6f9a","#4f7a4a","#8a5a34"][t];N(n,2.3,1.4,1.9,e,[0,.85,0]),F(12,s=>n.box(.025,1.4,.02,"#3a2424",{p:[s*.19-1.05,.85,.955]}));let i=Ui(n,2.3,1.9,.95,1.5,"#5a5058",.2);hs(n,i,2.3,1.5,e);for(let s of[-1,1])N(n,.55,1.1,.08,"#f6efe4",[s*.29,.7,.97]),N(n,.43,.98,.1,e,[s*.29,.7,.98]),n.bar([s*.5,.22,1.04],[s*.08,1.18,1.04],.03,"#f6efe4",{square:!0});Gn(n,0,1.75,.97,.34,.34)},{light:[0,1.4,2]});E("house","tent","L\u1EC1u tr\u1EA1i",.9,(n,t)=>{let e=[["#ee8a3c","#ffb05c"],["#3f8fc4","#7fc0e8"],["#4f9a5a","#8fcf7f"],["#c95a8a","#f0a0c0"]][t],i=new wn;i.moveTo(-.85,0),i.lineTo(.85,0),i.lineTo(0,1.2),n.add(new Pn(i,{depth:1.7,bevelEnabled:!1}),e[0],{p:[0,-.02,-.85],top:e[1]});let s=new wn;s.moveTo(-.34,0),s.lineTo(.34,0),s.lineTo(0,.92),n.add(new Pn(s,{depth:.03,bevelEnabled:!1}),"#ffd98a",{p:[0,0,.84],glow:1.6});for(let r of[-.9,.9])n.bar([0,1.28,r],[0,.9,r],.03,Nt);for(let r of[-1,1])for(let a of[-1,1])n.bar([r*.45,.6,a*.85],[r*1.05,0,a*1.15],.01,"#efe6d4",{seg:4})},{light:[0,.8,1.5]});E("house","igloo","Nh\xE0 tuy\u1EBFt",1,(n,t)=>{n.add(new cn(1,24,12,0,rt*2,0,rt/2),"#e4eefb",{p:[0,-.05,0],top:"#ffffff"});for(let e=1;e<4;e++)n.add(de(Math.cos(e*.38)*1.005,.012,4,36),"#b7cbe6",{p:[0,Math.sin(e*.38)-.05,0],r:[rt/2,0,0]});n.add(new ee(.42,.42,.6,18,1,!1,0,rt),"#dbe8f8",{p:[0,0,1.1],r:[rt/2,rt/2,0],top:"#fff"}),n.add(new Hi(.3,16,0,rt),"#ffcf7a",{p:[0,.02,1.42],glow:2})},{light:[0,.8,1.9]});E("house","castle","L\xE2u \u0111\xE0i nh\u1ECF",1.8,(n,t)=>{jn(n,2.6,2.2,"#8f868a"),N(n,2.2,1.5,1.8,"#c9c0bd",[0,.85,0]),((i,s,r,a,o)=>{let l=Math.round(a/.28);for(let c=0;c<l;c++)if(c%2===0)for(let h of[-1,1])N(n,a/l,.18,.12,"#d8d0cc",[i+(c+.5)*a/l-a/2,s,r+h*o/2])})(0,1.68,0,2.2,1.7);for(let i of[-1.15,1.15])for(let s of[-.95,.95])n.cyl(.38,.42,3.4,"#bdb3b0",{p:[i,.85,s],seg:18,top:"#d8d0cc"}),n.cyl(.46,.42,.16,"#d8d0cc",{p:[i,2.55,s],seg:18}),n.add(Ot(.5,.95,18),An[t][0],{p:[i,3.1,s],top:An[t][1]}),n.bar([i,3.5,s],[i,3.95,s],.015,Nt),n.box(.26,.16,.015,"#ffcf5c",{p:[i+.14,3.85,s]}),n.box(.1,.3,.05,_n,{p:[i,1.9,s+Math.sign(s)*.39],glow:2.6});N(n,.8,1.1,.1,"#7a6f70",[0,.6,.92]),N(n,.62,.95,.14,"#6b4226",[0,.55,.93]);for(let i of[-.7,.7])n.box(.14,.4,.06,_n,{p:[i,1.05,.91],glow:2.6})},{light:[0,1.4,2.2]});E("house","pagoda","Ch\xF9a th\xE1p",1.4,(n,t)=>{jn(n,2.3,2.3,"#a89c98");for(let e=0;e<3;e++){let i=1.5-e*.34,s=.15+e*1.02;N(n,i,.72,i,"#e6c48a",[0,s+.36,0]);for(let r of[-1,1])for(let a of[-1,1])n.cyl(.05,.05,.74,"#b0382c",{p:[r*i/2,s+.37,a*i/2],seg:8});for(let r=0;r<4;r++)n.push([0,0,0],[0,r*rt/2,0]),n.box(.26,.34,.05,_n,{p:[0,s+.36,i/2+.01],glow:2.6}),n.pop();n.add(new ee(i*.5,i*1.02,.3,4),["#a8382c","#3f7a5a","#4a5f8f","#8a4a2a"][t],{p:[0,s+.87,0],r:[0,rt/4,0],top:"#d8663f"});for(let r=0;r<4;r++){let a=r*rt/2+rt/4;n.ball(.06,"#ffcf5c",{p:[Math.cos(a)*i*1.02,s+.78,Math.sin(a)*i*1.02],det:1})}}n.cyl(.03,.06,.7,"#ffcf5c",{p:[0,3.45,0],seg:8}),n.ball(.09,"#ffcf5c",{p:[0,3.6,0],det:1})},{light:[0,1.2,1.9]});E("house","gazebo","Ch\xF2i ngh\u1EC9",1.1,(n,t)=>{Rs(n,1.05,"#b9ada6"),F(6,(e,i)=>{if(n.cyl(.055,.06,1.35,"#f3ebdf",{p:[Math.cos(i)*.88,.8,Math.sin(i)*.88],seg:8}),e!==1){let s=(e+1)/6*rt*2,r=[Math.cos(i)*.88,0,Math.sin(i)*.88],a=[Math.cos(s)*.88,0,Math.sin(s)*.88];for(let o of[.35,.55])n.bar([r[0],o,r[2]],[a[0],o,a[2]],.03,"#f3ebdf")}}),n.add(Ot(1.25,.75,6),An[t][0],{p:[0,1.83,0],r:[0,rt/6,0],top:An[t][1]}),n.ball(.09,"#ffcf5c",{p:[0,2.24,0],det:1}),n.box(.16,.2,.16,"#ffb743",{p:[0,1.32,0],glow:5})},{light:[0,1.4,.2]});E("house","treehouse","Nh\xE0 tr\xEAn c\xE2y",1.1,(n,t)=>{n.cyl(.24,.36,2,"#7a5434",{p:[0,.8,0],seg:12}),N(n,1.7,.1,1.5,nn,[0,1.62,.1]),N(n,1.05,.85,.95,"#b98253",[0,2.08,0]),Ui(n,1.15,1.05,.5,2.5,An[t][0],.2),Dn(n,-.2,1.68,.49,.32,.58),Gn(n,.3,2.12,.5,.24,.28);for(let[e,i,s,r]of[[-.75,2.75,-.35,.55],[.8,2.6,-.3,.5],[0,3.15,-.5,.6]])n.add(new ni(1,2),"#4a8a34",{p:[e,i,s],s:[r,r*.8,r],top:"#a3c94c",sway0:.02});for(let e of[-.65,-.42])n.bar([e,1.62,.85],[e,-.05,1.15],.025,Nt);F(8,e=>n.bar([-.65,1.45-e*.19,.88+e*.033],[-.42,1.45-e*.19,.88+e*.033],.02,Te))},{light:[0,2.1,1.3]});E("house","stall","Qu\u1EA7y h\xE0ng",.8,(n,t)=>{N(n,1.4,.6,.6,Te,[0,.28,0]),N(n,1.5,.07,.72,nn,[0,.62,0]);for(let s of[-.7,.7])for(let r of[-.32,.32])n.cyl(.035,.035,1.6,Nt,{p:[s,.75,r],seg:6});let e=["#e2463a","#3f8fc4","#4f9a5a","#e8963a"][t];F(8,s=>{n.box(.2,.04,.95,s%2?"#fff6ea":e,{p:[s*.2-.7,1.6,.05],r:[.25,0,0]}),n.add(new ee(.1,.1,.04,10,1,!1,0,rt),s%2?"#fff6ea":e,{p:[s*.2-.7,1.48,.51],r:[rt/2,rt/2,0]})});let i=Ht(t);F(3,s=>{N(n,.38,.1,.4,"#8a5a34",[s*.45-.45,.7,0]),F(8,()=>n.ball(.06,["#e23b30","#ff9a1f","#8cc04a"][s],{p:[s*.45-.45+(i()-.5)*.28,.78,(i()-.5)*.28],det:1}))})});E("house","tower","Th\xE1p \u0111\u1ED3ng h\u1ED3",.9,(n,t)=>{jn(n,1.35,1.35),N(n,1.1,3.1,1.1,"#d8b08a",[0,1.6,0],{top:"#ecc9a4"});for(let e of[.35,2,3.1])N(n,1.22,.12,1.22,"#f6efe4",[0,e,0]);for(let e=0;e<4;e++)n.push([0,2.55,0],[0,e*rt/2,0]),n.add(new ee(.38,.38,.06,24),"#fffaf0",{p:[0,0,.56],r:[rt/2,0,0],glow:1.1}),n.add(de(.38,.035,6,26),"#8a5a34",{p:[0,0,.59]}),n.box(.03,.26,.02,"#2a2f45",{p:[0,.1,.61]}),n.box(.2,.03,.02,"#2a2f45",{p:[.08,0,.61]}),n.pop();n.add(Ot(.95,1.1,4),An[t][0],{p:[0,3.7,0],r:[0,rt/4,0],top:An[t][1]}),n.ball(.08,"#ffcf5c",{p:[0,4.3,0],det:1}),Dn(n,0,.1,.56,.42,.8)},{light:[0,1.4,1.5]});E("road","fence","R\xE0o g\u1ED7",.4,(n,t)=>{for(let e of[-.5,.5])N(n,.12,1.3,.12,Nt,[e,.15,0]);for(let e of[.32,.58])n.bar([-.5,e,0],[.5,e,0],.04,Te,{square:!0})},{line:1,v:1});E("road","picket","R\xE0o tr\u1EAFng",.4,(n,t)=>{F(5,e=>{let i=e*.2-.4;N(n,.12,1.15,.05,"#fdf8ef",[i,.02,0],{q:.02}),n.add(Ot(.085,.1,4),"#fdf8ef",{p:[i,.64,0],r:[0,rt/4,0],s:[1,1,.5]})});for(let e of[.2,.44])n.box(1,.06,.04,"#efe6d8",{p:[0,e,-.04]})},{line:1,v:1});E("road","wall","T\u01B0\u1EDDng \u0111\xE1",.45,(n,t)=>{let e=Ht(t+1);n.box(1,1.2,.26,"#867c7e",{p:[0,0,0]});for(let i=0;i<3;i++)for(let s=0;s<4;s++)N(n,.25,.2,.36,["#a89c98","#b8aca6","#978c8c"][e()*3|0],[(s+.5)*.25-.5+(i%2?.06:-.02),.12+i*.21,0],{q:.05,var:.1});N(n,1.04,.1,.42,"#c3b8b4",[0,.72,0])},{line:1});E("road","gate","C\u1ED5ng v\xF2m",.7,(n,t)=>{for(let e of[-1,1])N(n,.3,2.4,.32,"#b8aca6",[e*.7,.6,0]),N(n,.4,.12,.42,"#d8cec8",[e*.7,1.8,0]),n.box(.18,.22,.18,"#ffb743",{p:[e*.7,1.98,0],glow:5});n.add(de(.62,.1,8,20,rt),"#c3b8b4",{p:[0,1.5,0]});for(let e of[-1,1])N(n,.5,1.15,.07,Te,[e*.28,.62,.02])});E("road","torii","C\u1ED5ng g\u1ED7 \u0111\u1ECF",.9,(n,t)=>{for(let e of[-1,1])n.cyl(.1,.12,2.7,"#d2402e",{p:[e*.75,.9,0],seg:12});N(n,2.3,.14,.22,"#b8321f",[0,2.2,0]),N(n,2.55,.12,.3,"#3a2f36",[0,2.33,0]),N(n,1.8,.12,.14,"#d2402e",[0,1.75,0]),N(n,.2,.32,.1,"#3a2f36",[0,1.98,0])},{v:1,water:!0});E("road","bridge","C\u1EA7u v\xF2m g\u1ED7",1.3,(n,t)=>{let i=s=>Math.sin(s*rt)*.75+.22;F(15,s=>{let r=(s+.5)/15;N(n,3.2/15*1.04,.09,1.05,s%2?nn:Te,[r*3.2-1.6,i(r),0],{r:[0,0,Math.cos(r*rt)*.62]})});for(let s of[-.5,.5])for(let r=0;r<=6;r++){let a=r/6;if(N(n,.08,.62,.08,["#d2402e",Nt,"#f6efe4","#3f7fb5"][t],[a*3.2-1.6,i(a)+.3,s]),r){let o=(r-1)/6;n.bar([o*3.2-1.6,i(o)+.56,s],[a*3.2-1.6,i(a)+.56,s],.04,["#d2402e",Nt,"#f6efe4","#3f7fb5"][t])}}},{water:!0,over:!0,oval:[1.6,.6]});E("road","plank","C\u1EA7u v\xE1n",.6,(n,t)=>{F(5,e=>N(n,.19,.09,1,e%2?nn:Te,[e*.2-.4,.45,0]));for(let e of[-.42,.42])n.box(1,.1,.1,Ti,{p:[0,.37,e]}),n.cyl(.07,.08,2.6,Nt,{p:[0,-.75,e],seg:8})},{water:!0,over:!0,line:1,v:1});E("road","steps","\u0110\xE1 l\xF3t \u0111\u01B0\u1EDDng",.3,(n,t)=>{let e=Ht(t+2);F(3,i=>n.add(new ee(.17+e()*.05,.2,.5,7),"#c3b8b4",{p:[i*.3-.3+(e()-.5)*.06,-.19,(e()-.5)*.2],r:[0,e()*3,0],var:.08}))},{line:.9});E("road","stairs","B\u1EADc thang \u0111\xE1",.6,(n,t)=>F(6,e=>N(n,1.05,.8,.34,"#bdb0a8",[0,e*.22-.25,.85-e*.3],{var:.06})),{v:1});E("road","sign","Bi\u1EC3n ch\u1EC9 \u0111\u01B0\u1EDDng",.3,(n,t)=>{n.cyl(.045,.055,1.7,Nt,{p:[0,.6,0],seg:8});for(let[e,i,s]of[[1.25,1,"#d8a45c"],[.98,-1,"#c98f4a"]]){let r=new wn;r.moveTo(-.32,-.1),r.lineTo(.28,-.1),r.lineTo(.42,0),r.lineTo(.28,.1),r.lineTo(-.32,.1),n.add(new Pn(r,{depth:.05,bevelEnabled:!1}),s,{p:[0,e,i>0?.03:.08],r:[0,i>0?.15:rt-.2,0]})}});E("road","post","\u0110\xE8n \u0111\u01B0\u1EDDng",.3,(n,t)=>{n.cyl(.13,.16,.5,"#3a4258",{p:[0,0,0],seg:12}),n.cyl(.04,.055,2.1,"#3a4258",{p:[0,1.15,0],seg:8}),n.bar([0,2.15,0],[.35,2.25,0],.03,"#3a4258"),n.add(Ot(.2,.14,12),"#2a3044",{p:[.35,2.2,0]}),n.ball(.12,"#ffdd8a",{p:[.35,2.08,0],det:2,glow:6})},{v:1,light:[.35,1.9,.3]});E("deco","lantern","\u0110\xE8n l\u1ED3ng g\u1ED7",.35,(n,t)=>vd(n,[1.25,1.45,1.1,1.6][t]),{light:[0,1.6,0]});E("deco","redlan","\u0110\xE8n l\u1ED3ng \u0111\u1ECF",.35,(n,t)=>{n.cyl(.045,.055,2.1,Nt,{p:[0,.85,0],seg:8}),n.bar([0,1.85,0],[.42,1.85,0],.03,Nt),n.ball(.2,["#e2382c","#ffb42e","#e2382c","#ff7f9c"][t],{p:[.38,1.5,0],s:[1,.85,1],glow:3.4});for(let e of[1.68,1.32])n.cyl(.08,.08,.05,"#ffcf5c",{p:[.38,e,0]});n.cyl(.015,.05,.2,"#ffcf5c",{p:[.38,1.2,0]})},{light:[.38,1.4,.2]});E("deco","fire","L\u1EEDa tr\u1EA1i",.55,(n,t)=>{F(9,(e,i)=>n.add(new ka(.12),"#8b8088",{p:[Math.cos(i)*.4,.05,Math.sin(i)*.4],r:[i,i,0],flat:!0,var:.1})),F(4,(e,i)=>n.bar([Math.cos(i)*.3,.05,Math.sin(i)*.3],[0,.34,0],.055,"#6b4428")),n.add(Ot(.17,.5,7),"#ff7a1f",{p:[0,.36,0],top:"#ffd24d",glow:4,flat:!0}),n.add(Ot(.1,.32,6),"#ffd24d",{p:[.09,.28,.05],top:"#fff2a8",glow:4,flat:!0})},{v:1,light:[0,.9,0],smoke:[0,.8,0]});E("deco","bench","Gh\u1EBF d\xE0i",.5,(n,t)=>{F(3,e=>N(n,1.15,.06,.13,nn,[0,.4,e*.15-.12])),F(2,e=>N(n,1.15,.12,.05,nn,[0,.6+e*.17,-.24],{r:[-.15,0,0]}));for(let e of[-.45,.45])N(n,.07,.5,.4,"#3a4258",[e,.16,.02]),N(n,.06,.5,.06,"#3a4258",[e,.6,-.26])},{v:1});E("deco","picnic","B\xE0n picnic",.7,(n,t)=>{F(4,e=>N(n,1.3,.07,.17,nn,[0,.66,e*.19-.285]));for(let e of[-1,1]){N(n,1.3,.07,.24,Te,[0,.38,e*.68]);for(let i of[-.45,.45])n.bar([i,-.05,e*.6],[i,.62,e*.15],.05,Nt,{square:!0})}N(n,.3,.16,.22,"#d8a45c",[.25,.77,0]),n.ball(.07,"#e23b30",{p:[-.2,.76,.05],det:1}),n.ball(.07,"#ffb42e",{p:[-.33,.76,-.05],det:1})},{v:1});E("deco","umbrella","D\xF9 v\xE0 gh\u1EBF bi\u1EC3n",.8,(n,t)=>{let e=["#e2463a","#3f8fc4","#ffb42e","#4fb08a"][t];n.cyl(.03,.035,2,"#f6efe4",{p:[-.35,.85,-.1],seg:7}),F(8,(i,s)=>n.add(new $n(.95,.42,3,1,!1,s,rt/4),i%2?"#fff8ee":e,{p:[-.35,1.85,-.1]})),N(n,.52,.07,1,"#f6efe4",[.35,.25,.12]),N(n,.52,.07,.55,e,[.35,.42,-.55],{r:[.75,0,0]});for(let i of[.13,.57])for(let s of[-.25,.5])N(n,.05,.3,.05,Te,[i,.1,s])});E("deco","hammock","V\xF5ng",.9,(n,t)=>{for(let i of[-1,1])n.cyl(.07,.09,1.6,Nt,{p:[i*1,.6,0],seg:8});let e=["#e2463a","#3f8fc4","#ffb42e","#4fb08a"][t];F(12,i=>{let s=i/11,r=s*1.5-.75,a=.95-Math.sin(s*rt)*.45;n.box(.145,.03,.55*Math.sin(.35+s*2.44),i%2?"#fff6ea":e,{p:[r,a,0],r:[0,0,-Math.cos(s*rt)*.75]})});for(let i of[-1,1])n.bar([i*1,1.2,0],[i*.75,.95,0],.015,"#d8c08a")},{oval:[1.05,.4]});E("deco","swing","X\xEDch \u0111u",.7,(n,t)=>{for(let e of[-1,1])for(let i of[-.45,.45])n.bar([e*.65,1.75,0],[e*.75,-.05,i],.05,Nt);n.bar([-.7,1.75,0],[.7,1.75,0],.055,Te);for(let e of[-.28,.28])n.bar([e,1.75,0],[e,.5,.12],.014,"#e8dcc0");N(n,.7,.06,.26,["#e2463a","#3f8fc4","#ffb42e","#4fb08a"][t],[0,.48,.12])});E("deco","fountain","\u0110\xE0i phun n\u01B0\u1EDBc",.9,(n,t)=>{Rs(n,.95,"#b8aca6"),n.add(de(.82,.12,10,32),"#d8cec8",{p:[0,.28,0],r:[rt/2,0,0]}),n.cyl(.76,.76,.04,"#4fb4dc",{p:[0,.26,0],seg:28}),n.cyl(.12,.2,.8,"#c9beb8",{p:[0,.55,0],seg:14}),n.cyl(.46,.16,.16,"#d8cec8",{p:[0,.92,0],seg:22}),n.cyl(.4,.4,.03,"#6fc8e8",{p:[0,.99,0],seg:22}),n.cyl(.06,.09,.35,"#c9beb8",{p:[0,1.15,0],seg:10}),F(12,(e,i)=>{for(let s=0;s<4;s++){let r=s/4;n.ball(.045,"#d6f2ff",{p:[Math.cos(i)*(.05+r*.42),1.36+Math.sin(r*2.6)*.16-r*r*.4,Math.sin(i)*(.05+r*.42)],det:1})}})},{v:1,spray:[0,1.4,0]});E("deco","statue","T\u01B0\u1EE3ng \u0111\xE1",.45,(n,t)=>{N(n,.75,1,.75,"#b0a5a2",[0,-.15,0]),N(n,.62,.2,.62,"#c9beb8",[0,.44,0]),n.add(Xt(.17,.4),"#ddd5cf",{p:[0,.92,0]}),n.ball(.16,"#e6dfd9",{p:[0,1.4,0],det:2}),n.add(Xt(.055,.4),"#ddd5cf",{p:[.24,1.3,.06],r:[.2,0,-.5]}),n.add(Xt(.055,.35),"#ddd5cf",{p:[-.2,.95,.08],r:[.2,0,-.2]}),n.ball(.1,"#ffcf5c",{p:[.36,1.62,.1],det:2,glow:1.2})},{v:1});E("deco","crates","Th\xF9ng g\u1ED7",.4,(n,t)=>{ea(n,.5),n.push([.45,0,.12],[0,.4,0]),ea(n,.36),n.pop(),t%2&&(n.push([.05,.5,0],[0,.5,0]),ea(n,.34),n.pop())});E("deco","barrel","Th\xF9ng r\u01B0\u1EE3u",.3,(n,t)=>{let e=new Ws([[0,0],[.22,0],[.29,.18],[.3,.3],[.29,.42],[.22,.6],[0,.6]].map(i=>new lt(...i)),18);n.add(e,Te,{var:.06});for(let i of[.12,.48])n.add(de(.265,.02,5,20),"#4a4f63",{p:[0,i,0],r:[rt/2,0,0]})},{v:1});E("deco","cart","Xe \u0111\u1EA9y",.7,(n,t)=>{N(n,1.2,.1,.7,nn,[0,.48,0]);for(let i of[-.36,.36]){N(n,1.2,.26,.06,Te,[0,.62,i]),n.add(de(.3,.045,7,20),Nt,{p:[-.1,.3,i*1.2]});for(let s=0;s<4;s++)n.bar([-.1+Math.cos(s*.785)*.29,.3+Math.sin(s*.785)*.29,i*1.2],[-.1-Math.cos(s*.785)*.29,.3-Math.sin(s*.785)*.29,i*1.2],.02,Nt);n.bar([.55,.5,i*.8],[1.15,.62,i*.8],.03,Nt)}let e=Ht(t);F(14,i=>n.ball(.11,[["#e23b30","#ff9a1f"],["#8cc04a","#ffd34f"],["#ff7fa0","#ffffff"],["#ee7a22","#ffb45c"]][t][i%2],{p:[(e()-.5)*.95,.7+e()*.1,(e()-.5)*.5],det:1}))});E("deco","flag","C\u1ED9t c\u1EDD",.3,(n,t)=>{n.cyl(.14,.18,.4,yd,{p:[0,0,0],seg:12}),n.cyl(.03,.04,3,"#f6efe4",{p:[0,1.5,0],seg:8}),n.ball(.07,"#ffcf5c",{p:[0,3.02,0],det:1}),F(8,e=>n.box(.115,.55,.02,["#e2463a","#3f8fc4","#ffb42e","#4fb08a"][t],{p:[.08+e*.11,2.65,Math.sin(e*.9)*.06],r:[0,-Math.cos(e*.9)*.45,0],sway0:.02*e}))});E("deco","bunt","D\xE2y c\u1EDD",.8,(n,t)=>{for(let e of[-1,1])n.cyl(.045,.055,2,Nt,{p:[e*1.4,.75,0],seg:8});_u(n,[-1.4,1.7,0],[1.4,1.7,0],.32,11,t%2===1)},{v:2,oval:[1.45,.25]});E("deco","xmas","C\xE2y th\xF4ng Noel",.8,(n,t)=>Em(n),{v:1,light:[0,1.6,1]});E("deco","gifts","H\u1ED9p qu\xE0",.4,(n,t)=>{let e=Ht(t+1);for(let[i,s,r,a,o]of[[0,0,"#d8382f","#ffe08a",.38],[.36,.16,"#3c8f5a","#ffffff",.28],[-.3,.22,"#4f8fd6","#ffd24d",.3]]){n.push([i,0,s],[0,e(),0]),N(n,o,o,o,r,[0,o/2,0]),n.box(o*1.03,o*1.03,.06,a,{p:[0,o/2,0]}),n.box(.06,o*1.03,o*1.03,a,{p:[0,o/2,0]});for(let l of[-1,1])n.add(de(.06,.018,5,10),a,{p:[l*.06,o+.05,0],r:[0,.5*l,0]});n.pop()}});E("deco","snowman","Ng\u01B0\u1EDDi tuy\u1EBFt",.45,(n,t)=>{n.ball(.42,"#e8f0fc",{p:[0,.32,0],top:"#fff"}),n.ball(.3,"#eef4ff",{p:[0,.87,0],top:"#fff"}),n.ball(.22,"#f4f8ff",{p:[0,1.28,0],top:"#fff"}),Pe(n,0,1.33,.2,.07,.024),n.add(Ot(.04,.24,8),"#ff8a2a",{p:[0,1.27,.3],r:[rt/2,0,0]}),n.cyl(.24,.24,.03,"#2a2f45",{p:[0,1.46,0]}),n.cyl(.15,.15,.24,"#2a2f45",{p:[0,1.58,0]}),n.add(de(.22,.05,7,18),["#e2463a","#3f8fc4","#4fb08a","#ffb42e"][t],{p:[0,1.1,0],r:[rt/2,0,0]});for(let e of[-1,1])n.bar([e*.26,.95,0],[e*.62,1.15,.05],.022,Ti)});E("deco","balloon","Khinh kh\xED c\u1EA7u",.8,(n,t)=>{let e=[["#e2463a","#fff6ea"],["#3f8fc4","#ffd34f"],["#8a63d2","#ffb3c7"],["#4fb08a","#fff6ea"]][t];F(10,(i,s)=>n.add(new cn(1,4,16,s,rt/5+.01,0,2.55),e[i%2],{p:[0,3.4,0],s:[1,1.15,1],glow:.5})),n.cyl(.55,.3,.12,Te,{p:[0,2.42,0],seg:14,open:!0}),F(4,(i,s)=>n.bar([Math.cos(s)*.5,2.42,Math.sin(s)*.5],[Math.cos(s)*.24,1.75,Math.sin(s)*.24],.012,"#e8dcc0",{seg:4})),N(n,.55,.42,.55,"#b98253",[0,1.55,0],{q:.08}),N(n,.62,.07,.62,Nt,[0,1.76,0])},{float:.22,water:!0});E("deco","telescope","K\xEDnh thi\xEAn v\u0103n",.4,(n,t)=>{F(3,(e,i)=>n.bar([0,.95,0],[Math.cos(i)*.4,-.03,Math.sin(i)*.4],.03,Nt)),n.push([0,1.05,0],[0,0,0]),n.add(new ee(.12,.09,.95,16),"#3f5f9a",{p:[0,.14,.1],r:[.95,0,0]}),n.add(new ee(.14,.14,.12,16),"#ffcf5c",{p:[0,.4,.46],r:[.95,0,0]}),n.pop()},{v:1});E("deco","mail","H\u1ED9p th\u01B0",.25,(n,t)=>{N(n,.09,1.1,.09,Nt,[0,.4,0]),n.add(new ee(.15,.15,.45,16,1,!1,-rt/2,rt),["#e2463a","#3f8fc4","#4fb08a","#ffb42e"][t],{p:[0,1.08,0],r:[rt/2,0,0]}),N(n,.3,.16,.45,["#c93a30","#357fb0","#419a78","#e59f22"][t],[0,1,0]),n.box(.02,.18,.05,"#ffcf5c",{p:[.17,1.2,.08]})});var Vn=(n,t,e,i,s,r,a="#a8998f",o="#7dac48")=>n.add(Ll(t),a,{p:[e,i,s],r:[0,t,0],s:r,moss:o,var:.06});E("nature","rock","T\u1EA3ng \u0111\xE1",.45,(n,t)=>{Vn(n,t*7+3,0,.15,0,[.55,.48,.5]),Vn(n,t+30,.5,.05,.15,[.24,.2,.22])});E("nature","boulder","\u0110\xE1 l\u1EDBn",.9,(n,t)=>{Vn(n,t*5+8,0,.35,0,[1.1,.95,.95],"#b09f92"),Vn(n,t+40,-.85,.1,.4,[.5,.42,.45],"#9b8f8c"),Vn(n,t+50,.8,.05,.45,[.38,.33,.35])});E("nature","cliff","V\xE1ch \u0111\xE1",1,(n,t)=>{Vn(n,t*3+21,0,.7,0,[.95,1.6,.8],"#a8998f"),Vn(n,t+60,.8,.3,.1,[.6,1.1,.6],"#b8a596"),Vn(n,t+70,-.75,.2,.15,[.65,.85,.6],"#9b8f8c")});E("nature","arch","V\xF2m \u0111\xE1",1.3,(n,t)=>{F(9,e=>{let i=e/8*rt;Vn(n,e+t*9+80,Math.cos(i)*1.15,Math.sin(i)*1.55-.1,0,[.5,.46,.5],e%2?"#b09f92":"#a08f88",e>2&&e<6?"#7dac48":null)})},{water:!0,oval:[1.5,.5]});E("nature","crystal","Pha l\xEA",.5,(n,t)=>{let e=[["#7a5fe8","#d0c0ff"],["#2fa8e0","#c0f0ff"],["#e85fa8","#ffd0ea"],["#3fc88a","#c8ffe0"]][t];F(7,(i,s)=>{let r=i?.5+i*5%4*.13:1.25,a=i?Math.cos(s)*.26:0,o=i?Math.sin(s)*.26:0;n.push([a,0,o],[Math.sin(s)*.35*(i?1:0),0,-Math.cos(s)*.35*(i?1:0)]),n.add(new ee(.11,.13,r,6),e[0],{p:[0,r/2-.1,0],top:e[1],glow:1.3,flat:!0}),n.add(Ot(.11,.2,6),e[1],{p:[0,r,0],glow:1.5,flat:!0}),n.pop()}),Vn(n,91,.1,0,.15,[.4,.16,.35],"#8b7f8c",null)});E("nature","driftwood","Kh\xFAc g\u1ED7",.5,(n,t)=>{n.add(new ee(.16,.2,1.3,12),"#8a6a4c",{p:[0,.16,0],r:[0,0,rt/2],var:.05});for(let e of[-1,1])n.add(new ee(e>0?.13:.17,e>0?.13:.17,.02,12),"#e0c094",{p:[e*.655,.16,0],r:[0,0,rt/2]});n.bar([.2,.25,0],[.35,.6,.1],.05,"#8a6a4c"),n.add(Q(.12,8,6),"#7dac48",{p:[-.2,.33,0],s:[1.8,.4,1]})},{oval:[.7,.25]});E("nature","star","Sao bi\u1EC3n v\xE0 v\u1ECF \u1ED1c",.3,(n,t)=>{n.push([-.12,.05,0],[0,t,0],.9),F(5,(e,i)=>{n.push([0,0,0],[0,i,0]),n.add(Ot(.09,.36,6),["#ef5b4a","#ff9a3c","#c96fd8","#ffcf4a"][t],{p:[0,0,.16],r:[rt/2,0,0],s:[1,1,.5]}),n.pop()}),n.ball(.1,["#ff7f66","#ffb45c","#dc92e8","#ffe07a"][t],{s:[1,.5,1],det:1}),n.pop(),n.push([.3,.06,.12],[0,1,0]),F(5,e=>n.add(Q(.1-e*.017,10,8),"#ffe6cc",{p:[0,e*.01,e*.075],top:"#ffc9a8"})),n.pop()});E("nature","coral","San h\xF4",.45,(n,t)=>{let e=["#ff6f7f","#ff9a4d","#c96fd8","#ffd34f"][t],i=Ht(t+1);F(7,(s,r)=>{let a=.5+i()*.5,o=Math.cos(r)*.18,l=Math.sin(r)*.18;Ke(n,[[o,-.3,l],[o*1.6,a*.4,l*1.6],[o*1.9+.06,a,l*1.9]],.075,.05,e),n.ball(.065,e,{p:[o*1.9+.06,a,l*1.9],det:1})})},{water:!0});E("nature","boat","Thuy\u1EC1n g\u1ED7",.9,(n,t)=>{let e=["#c23a2b","#3f7fb5","#4f9070","#e8963a"][t];for(let i=0;i<12;i++){let s=(i+.5)/12,r=Math.sin(.35+s*2.44)*.42,a=s*2.2-1.1,o=.1+Math.pow(Math.abs(s-.5)*2,3)*.28;for(let l of[-1,1])n.box(.2,.3,.06,e,{p:[a,o+.08,l*r],r:[l*.35,-l*Math.cos(.35+s*2.44)*.55,0]}),n.box(.2,.05,.09,"#f6efe4",{p:[a,o+.25,l*(r+.05)],r:[0,-l*Math.cos(.35+s*2.44)*.55,0]});n.box(.2,.06,r*2,Te,{p:[a,o-.06,0]})}for(let i of[-.4,.35])N(n,.2,.05,.82,nn,[i,.26,0]);for(let i of[-1,1])n.bar([.1,.3,i*.3],[-.5,.42,i*1],.025,nn)},{water:!0,bob:!0,oval:[1.2,.5]});E("nature","sail","Thuy\u1EC1n bu\u1ED3m",1.1,(n,t)=>{let e=["#c23a2b","#3f7fb5","#4f9070","#e8963a"][t];for(let r=0;r<14;r++){let a=(r+.5)/14,o=Math.sin(.25+a*2.3)*.46,l=a*2.6-1.3,c=.16+Math.pow(Math.max(0,a-.5)*2,3)*.25;N(n,.2,.5,o*2,e,[l,c,0],{q:.06}),n.box(.2,.06,o*2+.06,"#f6efe4",{p:[l,c+.26,0]})}n.cyl(.04,.05,2.6,Nt,{p:[.1,1.6,0],seg:8});let i=new wn;i.moveTo(0,0),i.lineTo(-1.15,.05),i.lineTo(0,2.1),n.add(new Pn(i,{depth:.03,bevelEnabled:!1}),"#fff8ee",{p:[.05,.65,0],top:"#ffffff"});let s=new wn;s.moveTo(0,0),s.lineTo(.95,0),s.lineTo(0,1.8),n.add(new Pn(s,{depth:.03,bevelEnabled:!1}),e,{p:[.17,.65,0],top:"#fff0dc"})},{water:!0,bob:!0,land:!1,oval:[1.4,.5]});E("nature","buoy","Phao ti\xEAu",.35,(n,t)=>{n.cyl(.3,.22,.35,"#e2463a",{p:[0,.08,0],seg:16}),n.add(Ot(.24,.7,14),"#fff6ea",{p:[0,.6,0]}),n.cyl(.13,.17,.2,"#e2463a",{p:[0,.62,0],seg:14}),n.ball(.09,"#ffd24d",{p:[0,1,0],det:2,glow:6})},{water:!0,bob:!0,land:!1,v:1});var Ge={animal:!0};E("animal","cat","M\xE8o",.3,(n,t)=>{let e=["#f0a04a","#8b8f9c","#fff2e2","#3a3a44"][t];Hn(n,e,{l:.3,r:.13,y:.22,lr:.035}),n.add(Q(.15),e,{p:[0,.42,.24],s:[1.05,.92,.95]});for(let i of[-1,1])n.add(Ot(.055,.12,4),e,{p:[i*.09,.55,.23],r:[0,rt/4,0]});Pe(n,0,.43,.375,.055,.02),n.ball(.018,"#ff8f9c",{p:[0,.4,.39],det:1}),Ke(n,[[0,.28,-.24],[0,.4,-.38],[.05,.56,-.36]],.035,.025,e)},Ge);E("animal","dog","Ch\xF3",.35,(n,t)=>{let e=["#d9995a","#f6efe4","#6b4a34","#2f3240"][t];Hn(n,e,{l:.38,r:.155,y:.28,lr:.045,belly:"#fff2e2"}),n.add(Q(.17),e,{p:[0,.54,.3]}),n.add(Q(.085),"#fff2e2",{p:[0,.49,.44],s:[1,.8,1]}),n.ball(.03,"#22242e",{p:[0,.52,.525],det:1}),Pe(n,0,.59,.44,.065,.022);for(let i of[-1,1])n.add(Q(.075),t===1?"#c98f5a":"#5b3a24",{p:[i*.16,.53,.28],s:[.5,1.35,.8]});Ke(n,[[0,.36,-.32],[0,.52,-.45]],.035,.03,e),n.add(de(.12,.02,5,16),"#e2463a",{p:[0,.42,.24],r:[1.1,0,0]})},Ge);E("animal","cow","B\xF2 s\u1EEFa",.6,(n,t)=>{Hn(n,"#fdf8f0",{l:.62,r:.28,y:.56,lr:.075,leg:"#3a3a44"});let e=Ht(t+1);F(5,()=>{let i=e()*2.4-1.2;n.add(Q(.15,10,8),t%2?"#8a5a3a":"#33343f",{p:[Math.sin(i)*.235,.56+Math.cos(i)*.235,(e()-.5)*.75],s:[1,.8,1.2]})}),N(n,.27,.27,.32,"#fdf8f0",[0,.8,.56],{q:.1}),N(n,.23,.14,.12,"#ffb7b7",[0,.72,.72],{q:.05}),Pe(n,0,.85,.71,.1,.026);for(let i of[-1,1])n.add(Ot(.03,.12,6),"#e8dcc0",{p:[i*.1,.98,.52]}),n.add(Q(.07,8,6),"#33343f",{p:[i*.2,.86,.5],s:[1.2,.5,.7]})},Ge);E("animal","sheep","C\u1EEBu",.45,(n,t)=>{let e=Ht(t+2),i=["#fffaf2","#f3e6d4","#fffaf2","#5a5560"][t];for(let s of[-1,1])for(let r of[-1,1])n.cyl(.04,.04,.28,"#3a3a44",{p:[s*.13,.13,r*.18],seg:7});F(22,()=>{let s=e()*6.28,r=e()*rt-rt/2;n.ball(.13,i,{p:[Math.cos(s)*Math.cos(r)*.17,.42+Math.sin(r)*.13,Math.sin(s)*Math.cos(r)*.27],det:1})}),n.add(Q(.12),"#3a3a44",{p:[0,.52,.38],s:[.85,1.1,.95]}),n.ball(.1,i,{p:[0,.63,.33],det:1});for(let s of[-1,1])n.ball(.022,"#ffffff",{p:[s*.05,.55,.485],det:1}),n.add(Q(.05,8,5),"#3a3a44",{p:[s*.13,.55,.34],s:[1.3,.5,.7]})},Ge);E("animal","pig","Heo",.4,(n,t)=>{Hn(n,"#f7a8b0",{l:.34,r:.2,y:.3,lr:.05,top:"#ffc4c9"}),n.add(Q(.17),"#f7a8b0",{p:[0,.4,.32]}),n.add(new ee(.075,.075,.07,14),"#f28a96",{p:[0,.38,.48],r:[rt/2,0,0]}),Pe(n,0,.46,.455,.075,.02);for(let e of[-1,1])n.add(Ot(.055,.1,4),"#f28a96",{p:[e*.1,.56,.28],r:[.4,0,0]});n.add(de(.045,.015,5,12,5),"#f28a96",{p:[0,.36,-.38],r:[0,rt/2,0]})},{...Ge,v:1});E("animal","rabbit","Th\u1ECF",.25,(n,t)=>{let e=["#fffaf2","#c9a27a","#9a96a4","#f3d6c0"][t];n.add(Q(.15),e,{p:[0,.16,-.03],s:[.9,1,1.2]}),n.add(Q(.11),e,{p:[0,.33,.11]});for(let i of[-1,1])n.add(Xt(.032,.17),e,{p:[i*.05,.51,.07],r:[-.15,0,-i*.14]}),n.add(Xt(.016,.13),"#ffb7b7",{p:[i*.05,.51,.1],r:[-.15,0,-i*.14]}),n.add(Q(.06),e,{p:[i*.08,.05,.12],s:[.8,.6,1.4]});Pe(n,0,.35,.205,.045,.018),n.ball(.055,"#ffffff",{p:[0,.17,-.21],det:1})},Ge);E("animal","duck","V\u1ECBt",.3,(n,t)=>{let e=["#ffd83f","#fffaf2","#b98a5a","#ffd83f"][t];n.add(Q(.17),e,{p:[0,.14,0],s:[.9,.8,1.3]}),n.add(Ot(.07,.14,6),e,{p:[0,.22,-.23],r:[-1,0,0]}),n.add(Q(.105),t===2?"#2f7a55":e,{p:[0,.35,.14]}),n.add(Q(.05,10,6),"#ff8a2a",{p:[0,.33,.26],s:[1,.4,1.3]}),Pe(n,0,.38,.22,.055,.016);for(let i of[-1,1])n.add(Q(.1,10,6),e,{p:[i*.14,.16,-.02],s:[.35,.7,1.25],top:"#fff2b0"})},{...Ge,water:!0,bob:!0});E("animal","chicken","G\xE0",.28,(n,t)=>{let e=["#fffaf2","#c9683c","#fffaf2","#3a3a44"][t];n.add(Q(.16),e,{p:[0,.25,0],s:[.85,.95,1.1]}),n.add(Q(.09),e,{p:[0,.43,.12]}),F(3,i=>n.ball(.032,"#e2382c",{p:[0,.53-i*.012,.15-i*.05],det:1})),n.add(Ot(.03,.08,5),"#ffb42e",{p:[0,.42,.23],r:[rt/2,0,0]}),n.ball(.025,"#e2382c",{p:[0,.37,.2],det:1}),Pe(n,0,.455,.185,.045,.014),F(4,i=>n.add(Q(.07,6,4),t===1?"#2f5a4a":e,{p:[0,.32+i*.045,-.17-i*.012],r:[-.6-i*.2,0,0],s:[.3,1.5,.5]}));for(let i of[-1,1])n.cyl(.014,.014,.14,"#ffb42e",{p:[i*.06,.06,.02],seg:5})},Ge);E("animal","fox","C\xE1o",.35,(n,t)=>{Hn(n,"#e8762a",{l:.36,r:.13,y:.26,lr:.035,leg:"#4a2f24",belly:"#fff2e2"}),n.add(Q(.15),"#e8762a",{p:[0,.46,.3],s:[1.1,.9,.95]}),n.add(Ot(.075,.18,10),"#fff2e2",{p:[0,.42,.46],r:[rt/2,0,0]}),n.ball(.025,"#22242e",{p:[0,.42,.55],det:1}),Pe(n,0,.49,.425,.06,.019);for(let e of[-1,1])n.add(Ot(.06,.15,4),"#e8762a",{p:[e*.1,.62,.27],r:[0,rt/4,0],top:"#4a2f24"});n.add(Xt(.085,.25),"#e8762a",{p:[0,.34,-.42],r:[1.1,0,0]}),n.ball(.085,"#fff2e2",{p:[0,.42,-.6],det:2})},{...Ge,v:1});E("animal","panda","G\u1EA5u tr\xFAc",.4,(n,t)=>{n.add(Q(.27),"#fffaf2",{p:[0,.28,0],s:[1,1.05,.95]}),n.add(Q(.21),"#fffaf2",{p:[0,.68,.04],s:[1.1,.95,1]});let e="#2a2c38";for(let i of[-1,1])n.ball(.075,e,{p:[i*.17,.86,.02],det:2}),n.add(Q(.06),e,{p:[i*.085,.7,.21],s:[.85,1.1,.5]}),n.ball(.018,"#ffffff",{p:[i*.08,.715,.245],det:1}),n.add(Xt(.08,.15),e,{p:[i*.25,.42,.1],r:[.6,0,i*.5]}),n.add(Xt(.09,.12),e,{p:[i*.16,.09,.23],r:[1.4,0,0]});n.ball(.028,e,{p:[0,.645,.245],det:1}),n.bar([-.05,.35,.3],[.2,.62,.3],.022,"#7fae3f")},{...Ge,v:1});E("animal","penguin","C\xE1nh c\u1EE5t",.3,(n,t)=>{n.add(Q(.2),"#2a3048",{p:[0,.3,0],s:[1,1.45,.95]}),n.add(Q(.17),"#fffaf2",{p:[0,.26,.06],s:[.95,1.35,.9]}),Pe(n,0,.48,.165,.06,.02),n.add(Ot(.035,.1,6),"#ff9a2a",{p:[0,.42,.22],r:[rt/2,0,0]});for(let e of[-1,1])n.add(Q(.1,10,8),"#2a3048",{p:[e*.2,.29,0],r:[0,0,e*.35],s:[.3,1.5,.8]}),n.add(Q(.07,8,5),"#ff9a2a",{p:[e*.08,.02,.1],s:[1,.4,1.4]})},{...Ge,v:1});E("animal","crab","Cua",.3,(n,t)=>{n.add(Q(.19),"#e8472f",{p:[0,.16,0],s:[1.25,.6,.9],top:"#ff7a55"});for(let e of[-1,1])F(3,i=>Ke(n,[[e*.18,.14,i*.1-.1],[e*.34,.2,i*.14-.14],[e*.4,0,i*.16-.16]],.025,.018,"#d23f2a")),n.bar([e*.18,.17,.1],[e*.3,.22,.24],.03,"#d23f2a"),n.add(Q(.085,10,8),"#ff6a45",{p:[e*.3,.26,.3],s:[.8,.7,1.2]}),n.bar([e*.06,.22,.12],[e*.06,.33,.15],.012,"#d23f2a"),n.ball(.03,"#1d2230",{p:[e*.06,.34,.155],det:1})},{...Ge,v:1});var Ae=Er,_d=[["tree","C\xE2y"],["garden","Hoa v\xE0 v\u01B0\u1EDDn"],["house","Nh\xE0"],["city","Ph\u1ED1 v\xE0 xe"],["road","\u0110\u01B0\u1EDDng v\xE0 r\xE0o"],["deco","Trang tr\xED"],["fun","Vui ch\u01A1i"],["fest","L\u1EC5 h\u1ED9i"],["nature","\u0110\xE1 v\xE0 bi\u1EC3n"],["animal","Con v\u1EADt"],["folk","Nh\xE2n v\u1EADt"],["gauge","B\u1EA3ng s\u1ED1 li\u1EC7u"]],wu=new Map,Su={};function Pm(n){if(!(n in Su)){let t=Js(n,0);t.computeBoundingBox();let e=t.boundingBox.max.y,i=Er[n].part;if(i){let s=Js(n,0,!0);s.computeBoundingBox(),e=Math.max(e,i.off[1]+s.boundingBox.max.y)}Su[n]=e+(Er[n].lift||0)+(Er[n].float?.35:0)}return Su[n]}function Js(n,t,e){let i=n+"|"+t+(e?"p":"");if(!wu.has(i)){let s=new ai(t*31+7);e?Er[n].part.f(s):Er[n].f(s,t),wu.set(i,s.geometry())}return wu.get(i)}function Ul(n,t){let e=[],i=Ht(55),s=(a,o,l,c={})=>e.push({k:a,x:o,z:l,r:c.r||0,v:c.v||0,c:c.c||1});s("cottage",-5.7,.1,{r:.1}),s("house",4.3,-4.9,{r:-.15,v:3}),s("windmill",-9.3,-4),s("garden",-5.6,4.3,{v:1}),s("garden",1.5,4.5);for(let[a,o,l]of[[-2.9,1.7,1],[12.6,-.8,2],[3.9,.3,2],[6,4.1,0],[11.2,3.6,2],[-7.7,2.3,0]])s("lantern",a,o,{v:l});let r=0;for(let[a,o,l]of[[-8.2,-2.6,1.15],[-7,-3,1.35],[-6,-3.6,1.1],[-10.9,-2.8,1],[-11.4,-1.2,1.1],[-10.6,.4,1.2],[-9.2,.9,1],[-10.1,2.4,1.05],[-8.9,3.4,.8],[-2.7,-3,1.05],[-3.2,-4.2,1.15],[-1.9,-5.4,1.2],[1.8,-5.4,1],[2.5,-3.6,.85],[5.9,-6.2,1],[7.3,-6.4,1.1],[2.9,-6.2,1.15],[9.2,-6.3,.95],[11.6,-5.4,1.1],[12.7,-3.7,1],[13,-2.1,.85],[12.3,1.4,.95],[13,2.7,.85],[-3.9,-1.4,.9],[-7.9,-1.3,.95],[-4.8,-3.9,1],[11.6,2.4,.7]])n(a,o)>.5&&s("pine",a,o,{r:i()*6,v:r++%4,c:l});for(let[a,o,l]of[[-2.3,.9,.95],[5.4,.2,.8],[11,4.6,.8],[-9.6,-1.7,.8]])s("tree",a,o,{c:l,v:r++%4});for(let a=0,o=0;a<900&&o<38;a++){let l=-13.5+i()*27,c=-7.5+i()*15;n(l,c)<.85||!t(l,c)||e.some(h=>Math.hypot(h.x-l,h.z-c)<Er[h.k].r+.3)||(o++,s("bush",l,c,{v:a%4,c:+(.6+i()*.65).toFixed(2),r:i()*6}))}return s("crates",-8.3,1.9,{r:.3}),s("crates",.9,5.9,{r:.5,v:1}),s("star",-2.4,7.1),s("cat",-3.6,3.4,{r:.6}),s("duck",8.5,4.4,{r:.4}),e.map(a=>({...a,r:+a.r.toFixed(2)}))}var tt=(n,...t)=>t[n%t.length],lM=(n=2)=>new ni(1,n),It=rt/2,Me="#ffcf5c",xn="#fff6ea",ue="#3a4258",Qs="#bfe4f2",Im="#262a36",we="#e2463a",Ve="#3f8fc4",oi="#4f9a5a",Nn=(n,t,e,i,s,r={})=>n.add(new ee(t,t,e,r.seg||20),i,{p:s,r:[It,0,0],...r}),Xi=(n,t,e,i,s=.16,r=.1)=>{Nn(n,s,r,Im,[t,e,i]),Nn(n,s*.5,r*1.15,"#d5dae6",[t,e,i])},tr=(n,t=24,e=12)=>new cn(n,t,e,0,rt*2,0,It),oo=(n,t,e=5,i=.05)=>{let s=new wn;for(let r=0;r<e*2;r++){let a=r*rt/e+It,o=r%2?t:n;s[r?"lineTo":"moveTo"](Math.cos(a)*o,Math.sin(a)*o)}return new Pn(s,{depth:i,bevelEnabled:!1})},Lm=(n,t=.1)=>{let e=new wn;return e.moveTo(0,-.5*n),e.bezierCurveTo(-.75*n,0,-.5*n,.55*n,0,.22*n),e.bezierCurveTo(.5*n,.55*n,.75*n,0,0,-.5*n),new Pn(e,{depth:t,bevelEnabled:!1,curveSegments:10})},sn=(n,t)=>{let e=new wn;return n.forEach((i,s)=>e[s?"lineTo":"moveTo"](...i)),new Pn(e,{depth:t,bevelEnabled:!1})},Fl=(n,t,e,i,s,r,a,o={})=>n.add(lM(3),r,{p:[t,e,i],s:Array.isArray(s)?s:[s,s*.85,s],top:a,sway0:.04,...o}),Md=(n,t,e,i,s,r,a={})=>{for(let o=0;o<4;o++){let l=o%2?e:t,c=o%2?t:e,h=o%2?Math.max(1,Math.round(r*e/t)):r;n.push([0,0,0],[0,o*It,0]);for(let d=0;d<s;d++)for(let u=0;u<h;u++)n.box(a.w||.24,a.h||.3,.04,(u*7+d*3+o)%4?_n:"#9fc9e0",{p:[(u+.5)/h*l*.88-l*.44,i+d*(a.s||.52),c/2+.01],glow:(u*7+d*3+o)%4?1.2:.2});n.pop()}},wd=(n,t,e,i,s,r=8)=>F(r,a=>n.box(t/r,.04,.5,a%2?xn:s,{p:[(a+.5)/r*t-t/2,e,i+.22],r:[.45,0,0]}));E("tree","phuong","C\xE2y ph\u01B0\u1EE3ng",.8,(n,t)=>{n.cyl(.11,.2,1.4,Ti,{p:[0,.6,0],seg:9}),F(3,(e,i)=>n.bar([0,1.1,0],[Math.cos(i)*.6,1.75,Math.sin(i)*.6],.06,Ti)),F(7,(e,i)=>Fl(n,e?Math.cos(i)*.62:0,1.85+(e?0:.22),e?Math.sin(i)*.62:0,[.56,.28,.56],"#4d8a34",tt(t,"#f2502c","#ff7a2e","#e8364a","#ffb02e")))});E("tree","banglang","C\xE2y b\u1EB1ng l\u0103ng",.7,(n,t)=>{bi(n,1.05,tt(t,"#7a4fb0","#9a5fc0","#c25a9a","#5f62c0"),tt(t,"#d2a8f5","#e8b8ff","#ffb8dc","#b8c0ff"),!0,t+11)});E("tree","banyan","C\xE2y \u0111a",1.2,(n,t)=>{n.cyl(.34,.55,1.6,"#6b4c34",{p:[0,.7,0],seg:12}),F(9,(e,i)=>n.bar([Math.cos(i)*.75,1.75,Math.sin(i)*.75],[Math.cos(i)*.72,-.1,Math.sin(i)*.72],.035,"#7d5f45")),F(6,(e,i)=>n.bar([0,1.2,0],[Math.cos(i)*.95,1.9,Math.sin(i)*.95],.1,"#6b4c34")),F(9,(e,i)=>Fl(n,e?Math.cos(i)*1:0,2.15+(e?e%2*.16:.35),e?Math.sin(i)*1:0,[.68,.5,.68],"#2f6a2c","#7fb84a"))});E("tree","cau","C\xE2y cau",.4,(n,t)=>{n.cyl(.06,.08,2.9,"#b9ad98",{p:[0,1.35,0],seg:9}),F(9,e=>n.cyl(.075,.075,.025,"#8f8470",{p:[0,.3+e*.28,0],seg:9})),n.cyl(.08,.06,.4,"#7fae4a",{p:[0,2.95,0],seg:9}),F(8,(e,i)=>{let s=[0,3.1,0];for(let r=1;r<=4;r++){let a=r/4,o=[Math.cos(i)*a*.75,3.1+Math.sin(a*2.5)*.32-a*a*.3,Math.sin(i)*a*.75];n.box(.2,.02,.26*(1.15-a*.7),r%2?"#4f9a3a":"#74b84a",{p:o.map((l,c)=>(l+s[c])/2),r:[0,-i,Math.atan2(o[1]-s[1],.1875)],sway0:.08+a*.1}),s=o}}),F(7,(e,i)=>n.ball(.055,"#e8a03a",{p:[Math.cos(i)*.12,2.68,Math.sin(i)*.12],det:1}))},{v:1});E("tree","baobab","C\xE2y bao b\xE1p",1,(n,t)=>{n.add(new Ws([[.62,-.1],[.6,.3],[.56,.9],[.42,1.6],[.26,1.95],[0,2]].map(e=>new lt(...e)),16),"#a8876a",{top:"#c4a484"}),F(7,(e,i)=>{let s=Math.cos(i)*.75,r=Math.sin(i)*.75;n.bar([0,1.8,0],[s,2.35,r],.07,"#a8876a"),Fl(n,s,2.45,r,[.36,.18,.36],"#4f8a34","#a8cc55")})},{v:1});E("tree","ginkgo","C\xE2y b\u1EA1ch qu\u1EA3",.7,(n,t)=>bi(n,1.1,"#d8a020","#ffe26a",!0,t+17));E("tree","snowpine","Th\xF4ng ph\u1EE7 tuy\u1EBFt",.7,(n,t)=>{n.cyl(.08,.12,.6,Ti,{p:[0,.2,0],seg:8}),F(4,e=>{let i=.9-e*.2,s=.75+e*.55;n.add(Ot(i,.85,14),"#2c6350",{p:[0,s,0],sway0:.02*e}),n.add(Ot(i*.86,.62,14),"#f4f9ff",{p:[0,s+.15,0],sway0:.02*e})})},{v:1});E("tree","topiary","C\xE2y c\u1EAFt t\u1EC9a",.4,(n,t)=>{N(n,.5,.36,.5,tt(t,"#c9683c","#e8e0d4","#5f8fb8","#7a4a3a"),[0,.16,0]),t%2?F(3,e=>Fl(n,0,.58+e*.42,0,.34-e*.08,"#2f7030","#7cb84c")):F(5,e=>n.add(de(.3-e*.055,.13-e*.015,8,16),"#2f7030",{p:[0,.5+e*.24,0],r:[It+.15,0,0],top:"#7cb84c"}))});E("tree","fern","D\u01B0\u01A1ng x\u1EC9",.4,(n,t)=>{F(10,(e,i)=>{let s=[0,.05,0];for(let r=1;r<=5;r++){let a=r/5,o=[Math.cos(i)*a*.55,.05+Math.sin(a*2.3)*.42-a*.12,Math.sin(i)*a*.55];n.box(.13,.015,.22*(1.1-a*.8),r%2?"#3f8a3a":"#6fb04a",{p:o.map((l,c)=>(l+s[c])/2),r:[0,-i,Math.atan2(o[1]-s[1],.11)],sway0:a*.06}),s=o}})},{v:1});E("tree","reeds","Lau s\u1EADy",.45,(n,t)=>{let e=Ht(t+2);F(20,()=>{let i=e()*6.28,s=Math.sqrt(e())*.4,r=.8+e()*.5,a=Math.cos(i)*s,o=Math.sin(i)*s;n.cyl(.01,.015,r+.4,"#7fa04a",{p:[a,r/2-.2,o],seg:4,sway:.14}),n.add(Xt(.035,.16),t%2?"#e8d8b4":"#7a4f2c",{p:[a,r,o],sway0:.14})})},{water:!0,v:2});E("tree","pampas","C\u1ECF b\xF4ng lau",.5,(n,t)=>{let e=Ht(t+5);F(26,(i,s)=>n.add(Ot(.03,.7,4),"#9fae5a",{p:[Math.cos(s)*.18,.3,Math.sin(s)*.18],r:[Math.sin(s)*.5,0,-Math.cos(s)*.5],sway:.08})),F(8,(i,s)=>{let r=Math.cos(s)*.25*e(),a=Math.sin(s)*.25*e(),o=1.05+e()*.4;n.cyl(.012,.015,o,"#c9b77a",{p:[r,o/2,a],seg:4,sway:.12}),n.add(Q(.08,8,8),tt(t,"#fff3dc","#f5c8d2"),{p:[r,o+.1,a],s:[1,2.8,1],sway0:.13})})},{v:2});E("tree","logs","\u0110\u1ED1ng g\u1ED7",.55,(n,t)=>{for(let[e,i]of[[4,.14],[3,.37],[2,.6]])for(let s=0;s<e;s++){let r=(s-(e-1)/2)*.27;n.add(new ee(.135,.135,1.05,12),"#7a5434",{p:[0,i,r],r:[0,0,It],var:.08});for(let a of[-1,1])n.add(new ee(.11,.11,.01,12),"#e0bb88",{p:[a*.528,i,r],r:[0,0,It]})}},{v:1});E("garden","ringbed","B\u1ED3n hoa tr\xF2n",.8,(n,t)=>{n.cyl(.75,.78,.7,"#c3b8b4",{p:[0,-.1,0],seg:24}),n.cyl(.66,.66,.04,"#6b4731",{p:[0,.25,0],seg:24}),n.push([0,.24,0]),F(3,e=>F(6+e*6,(i,s)=>bu(n,Math.cos(s)*(.12+e*.22),Math.sin(s)*(.12+e*.22),.34-e*.08,Fi[(e+t)%5],{r:.065}))),n.pop()});E("garden","hydrangea","C\u1EA9m t\xFA c\u1EA7u",.45,(n,t)=>{bi(n,.6,"#2f6a30","#5f9f3c",!1,t+3),F(9,(e,i)=>n.ball(.15,tt(t+e%2,"#7f9cf5","#b48cff","#ff9fc8","#8fd0ff","#d0a8ff"),{p:[e?Math.cos(i)*.36:0,.3+(e?e%3*.1:.28),e?Math.sin(i)*.36:0],det:1,var:.06}))});E("garden","flowerarch","C\u1ED5ng hoa",.8,(n,t)=>{let e=tt(t,"#ff7fa0","#ffffff","#b48cff","#ffb84a"),i=Ht(t+1);n.add(de(.72,.05,6,24,rt),"#f6efe4",{p:[0,1.25,0]});for(let s of[-1,1])n.cyl(.05,.05,1.5,"#f6efe4",{p:[s*.72,.5,0],seg:7});F(54,s=>{let r=s/53,a,o;if(r<.28)a=-.72,o=r/.28*1.25;else if(r>.72)a=.72,o=(1-r)/.28*1.25;else{let l=rt*(1-(r-.28)/.44);a=Math.cos(l)*.72,o=1.25+Math.sin(l)*.72}n.ball(.09+i()*.05,s%3?e:"#5f9f3c",{p:[a+(i()-.5)*.12,o+(i()-.5)*.1,(i()-.5)*.22],det:1})})});E("garden","beehive","T\u1ED5 ong",.4,(n,t)=>{N(n,.6,.08,.6,Nt,[0,.3,0]);for(let e of[-.22,.22])for(let i of[-.22,.22])N(n,.06,.5,.06,Nt,[e,.05,i]);F(5,e=>n.add(de(.24-Math.abs(e-1.4)*.045,.075,8,18),e%2?"#e8b03a":"#f0c455",{p:[0,.42+e*.11,0],r:[It,0,0]})),n.cyl(.2,.22,.5,"#d89a2a",{p:[0,.6,0],seg:16}),n.ball(.06,"#4a2f18",{p:[0,.5,.27],det:1}),F(4,(e,i)=>n.ball(.03,"#ffd23f",{p:[Math.cos(i+1)*.42,.65+e*.12,Math.sin(i+1)*.42],det:1}))},{v:1});E("garden","grape","Gi\xE0n nho",.9,(n,t)=>{let e=Ht(t+3),i=t%2?"#a8c84a":"#6b3f98";for(let s of[-.75,0,.75])N(n,.08,1.7,.08,Nt,[s,.5,0]);for(let s of[.7,1.2])n.bar([-.8,s,0],[.8,s,0],.015,"#8a8f9c");F(34,()=>n.add(Q(.15,7,5),"#5a9a3a",{p:[(e()-.5)*1.6,.6+e()*.75,(e()-.5)*.3],s:[1,.8,.35],r:[e(),e()*3,0],top:"#9ccc54"})),F(8,s=>{let r=(s-3.5)*.2,a=.62+s%2*.4;F(6,o=>n.ball(.045,i,{p:[r+(o%3-1)*.05,a-Math.floor(o/3)*.07,.17],det:1}))})},{v:2,line:1.6});E("garden","cabbage","Lu\u1ED1ng b\u1EAFp c\u1EA3i",1,(n,t)=>{na(n,2.1,1.3);for(let e=0;e<5;e++)for(let i=0;i<3;i++){let s=(e-2)*.4,r=(i-1)*.4,a=t%2?"#8a4f98":"#8cc860";n.ball(.12,a,{p:[s,.25,r],det:2,top:t%2?"#c48ad0":"#d5f0a0"}),F(5,(o,l)=>n.add(Q(.12,7,5),t%2?"#6f8f7a":"#5fa848",{p:[s+Math.cos(l)*.1,.2,r+Math.sin(l)*.1],r:[Math.sin(l)*.6,0,-Math.cos(l)*.6],s:[1,.25,1]}))}},{v:2,oval:[1.25,.85]});E("garden","melon","Ru\u1ED9ng d\u01B0a h\u1EA5u",1,(n,t)=>{na(n,2.1,1.3);let e=Ht(t+8);F(7,i=>{let s=(i%4-1.5)*.48,r=i<4?-.3:.3;n.add(Q(.17),"#3f8a3a",{p:[s,.3,r],s:[1.25,.95,1]}),F(4,(a,o)=>n.add(de(.172,.014,4,18),"#a8d870",{p:[s,.3,r],r:[o/2,0,0],s:[1.25,1,1]})),F(3,()=>n.add(Q(.12,6,4),"#5fa848",{p:[s+(e()-.5)*.5,.2,r+(e()-.5)*.35],s:[1,.25,.8]}))}),n.push([.85,.2,.38],[0,0,.3]),n.add(new ee(.17,.17,.06,16,1,!1,0,rt),"#ff5a5f",{r:[It,0,0]}),n.add(new ee(.19,.19,.055,16,1,!1,0,rt),"#3f8a3a",{r:[It,0,0],p:[0,0,-.004]}),n.pop()},{v:1,oval:[1.25,.85]});E("garden","wheat","Ru\u1ED9ng l\xFAa m\xEC",1.1,(n,t)=>{n.add(oe(2.3,.7,1.5,.05),"#8a6238",{p:[0,-.25,0]});let e=Ht(t+4);for(let i=0;i<15;i++)for(let s=0;s<9;s++){let r=.5+e()*.12,a=(i-7)*.15,o=(s-4)*.16;n.cyl(.01,.014,r,"#d8b048",{p:[a,.1+r/2,o],seg:4,sway:.1}),n.add(Xt(.028,.1),"#f2d060",{p:[a,.1+r,o],sway0:.1})}},{v:1,oval:[1.35,.9]});E("garden","barrow","Xe c\xFAt k\xEDt",.5,(n,t)=>{n.add(new ee(.42,.26,.3,4,1),tt(t,oi,we,Ve,"#e8963a"),{p:[0,.42,0],r:[0,rt/4,0],s:[1.2,1,.85]}),Xi(n,.5,.16,0,.16,.08);for(let e of[-.2,.2])n.bar([.5,.18,e*.4],[-.75,.5,e],.025,Te),n.bar([-.25,.38,e],[-.32,0,e],.022,Te);F(9,(e,i)=>n.ball(.1,e%3?"#6b4731":"#7db548",{p:[Math.cos(i)*.2,.58,Math.sin(i)*.15],det:1}))});E("garden","gnome","Ch\xFA l\xF9n v\u01B0\u1EDDn",.25,(n,t)=>{n.add(Xt(.15,.14),tt(t,Ve,we,oi,"#8a63d2"),{p:[0,.22,0]}),n.ball(.12,"#f5cba7",{p:[0,.48,.02],det:2}),n.add(Ot(.13,.26,12),"#ffffff",{p:[0,.36,.08],r:[rt,0,0]}),n.add(Ot(.15,.42,14),tt(t,we,oi,"#8a63d2","#ffb42e"),{p:[0,.74,0],r:[-.08,0,0]}),n.ball(.03,"#f0a888",{p:[0,.47,.14],det:1}),Pe(n,0,.51,.125,.045,.014);for(let e of[-1,1])n.add(Q(.07,8,5),Ti,{p:[e*.08,.03,.06],s:[1,.6,1.4]})});E("garden","birdhouse","Nh\xE0 chim",.25,(n,t)=>{n.cyl(.035,.045,1.5,Nt,{p:[0,.6,0],seg:7}),N(n,.34,.36,.3,tt(t,"#fff0dc","#9fd0e8","#ffc4c9","#d5e6a8"),[0,1.45,0]);for(let e of[-1,1])N(n,.32,.04,.42,tt(t,we,Ve,"#d05a78",oi),[e*.11,1.71,0],{r:[0,0,-e*.7]});Nn(n,.07,.02,"#3a2a20",[0,1.48,.15]),n.bar([0,1.36,.15],[0,1.36,.26],.014,Nt)});E("garden","trellis","Gi\xE0n b\u1EA7u",.9,(n,t)=>{for(let i of[-.7,.7])for(let s of[-.4,.4])n.cyl(.04,.05,1.7,"#b99a5a",{p:[i,.6,s],seg:6});for(let i=0;i<6;i++)n.bar([i*.28-.7,1.42,-.5],[i*.28-.7,1.42,.5],.02,"#c9aa6a");let e=Ht(t);F(30,()=>n.add(Q(.16,7,5),"#4f9a3a",{p:[(e()-.5)*1.6,1.48+e()*.06,(e()-.5)*1.05],s:[1,.3,1],top:"#9ccc54"})),F(6,i=>{let s=(i%3-1)*.45,r=i<3?-.22:.22,a=.24+e()*.14;n.add(Xt(.07,a),t%2?"#d8a03a":"#a8d878",{p:[s,1.3-a/2,r]})})},{v:2});E("garden","strawberry","Ch\u1EADu d\xE2u t\xE2y",.5,(n,t)=>{N(n,.95,.3,.42,Te,[0,.12,0]);let e=Ht(t+5);F(14,()=>n.add(Q(.1,7,5),"#4f9a3a",{p:[(e()-.5)*.85,.32+e()*.06,(e()-.5)*.35],s:[1,.4,1],r:[e(),0,e()],top:"#8fcc55"})),F(11,()=>n.add(Ot(.05,.1,8),"#e8303a",{p:[(e()-.5)*.85,.27+e()*.06,.2+e()*.06],r:[rt,0,0]})),F(4,()=>n.ball(.03,"#ffffff",{p:[(e()-.5)*.8,.42,(e()-.5)*.3],det:1}))},{v:1,line:1});var ia=(n,t,e,i,s,r=.1)=>{jn(n,t+.2,e+.2,"#9a94a0"),N(n,t,i,e,s,[0,r+i/2,0])};E("house","tubehouse","Nh\xE0 \u1ED1ng ph\u1ED1",1,(n,t)=>{ia(n,1.15,1.8,3.2,tt(t,"#f5d98a","#a8d5c8","#f0b8a0","#c8d0ee")),N(n,.9,.72,.06,"#6b7a8a",[0,.5,.92]),F(5,e=>n.box(.86,.02,.02,"#94a4b4",{p:[0,.24+e*.13,.96]})),wd(n,1.15,.98,.9,tt(t,we,Ve,oi,"#e8963a"),6);for(let e of[1.7,2.6])Gn(n,-.22,e,.91,.28,.5),Gn(n,.25,e,.91,.28,.5),N(n,1.1,.06,.32,xn,[0,e-.42,1.02]),F(7,i=>n.cyl(.012,.012,.24,ue,{p:[i*.17-.51,e-.28,1.15],seg:4})),n.box(1.06,.02,.02,ue,{p:[0,e-.16,1.15]});N(n,1.25,.1,1.9,xn,[0,3.32,0]),N(n,.6,.5,.6,"#e8e0d4",[0,3.6,-.45]),n.cyl(.2,.2,.4,"#c8d2de",{p:[.3,3.62,.2],r:[0,0,It],seg:14})},{light:[0,1,1.6]});E("house","shop","Ti\u1EC7m t\u1EA1p h\xF3a",1.2,(n,t)=>{ia(n,2,1.5,1.35,tt(t,xn,"#ffe2b8","#e2eef5","#f5dfe4"));for(let i of[-.55,.55])n.box(.7,.7,.05,_n,{p:[i,.62,.76],glow:1.8});Dn(n,0,.12,.76,.36,.82,Nt),wd(n,2.1,1.22,.74,tt(t,we,oi,Ve,"#d05a98"),10),N(n,1.5,.38,.12,tt(t,"#b8321f","#2f7a4a","#2f6fa0","#a8407a"),[0,1.66,.7]),F(5,i=>n.box(.16,.16,.03,"#fff3c8",{p:[i*.26-.52,1.66,.77],glow:2})),N(n,2.1,.08,1.6,"#c9beb8",[0,1.5,0]);let e=Ht(t);F(10,i=>n.ball(.06,Fi[i%5],{p:[(i%5-2)*.1-.6,.24+e()*.04,.98+(i>4?.1:0)],det:1})),N(n,.6,.16,.3,Te,[-.6,.12,1.02])},{light:[0,.9,1.5]});E("house","cafe","Qu\xE1n c\xE0 ph\xEA",1.3,(n,t)=>{ia(n,1.9,1.5,1.4,tt(t,"#6b4a3a","#3f5a4a","#8a5a6a","#4a5a7a")),n.box(1,.72,.05,_n,{p:[.3,.72,.76],glow:2}),Dn(n,-.55,.12,.76,.4,.86,xn),wd(n,1.9,1.28,.74,tt(t,"#c98a4a","#e8c06a","#ff9fb8","#9fd0e8"),9),N(n,2.05,.1,1.65,"#e8dccb",[0,1.55,0]),n.push([.45,1.95,.3]),n.cyl(.24,.17,.4,"#ffffff",{p:[0,0,0],seg:18}),n.cyl(.2,.2,.02,"#5b3a24",{p:[0,.2,0],seg:18}),n.add(de(.12,.035,6,14),"#ffffff",{p:[.27,0,0]}),n.pop();for(let e of[.1,.75])n.cyl(.2,.2,.03,nn,{p:[e,.42,1.25],seg:14}),n.cyl(.025,.025,.45,ue,{p:[e,.2,1.25],seg:6}),n.cyl(.04,.035,.07,"#ffffff",{p:[e,.47,1.25],seg:8})},{light:[.2,.9,1.4],smoke:[.45,2.25,.3]});E("house","school","Tr\u01B0\u1EDDng h\u1ECDc",2,(n,t)=>{ia(n,3.6,1.5,1.7,tt(t,"#f5d078","#f2e0c0","#e8b8a0","#c5dce8"));for(let e of[-1.45,-1,-.55,.55,1,1.45])for(let i of[.55,1.35])Gn(n,e,i,.76,.26,.38);N(n,.9,2.3,.4,xn,[0,1.25,.68]),Dn(n,0,.12,.89,.5,.8,"#8a3526"),Nn(n,.22,.04,"#fffdf5",[0,1.95,.89],{glow:1}),n.box(.02,.15,.02,"#2a2f45",{p:[0,2.01,.92]}),n.box(.11,.02,.02,"#2a2f45",{p:[.04,1.95,.92]}),n.add(new ee(.35,.7,.35,4),An[t][0],{p:[0,2.55,.68],r:[0,rt/4,0],s:[1,1,.7]}),N(n,3.75,.12,1.65,An[t][1],[0,1.86,0]),n.cyl(.02,.025,1.1,Nl,{p:[0,3.1,.68],seg:6}),n.box(.36,.24,.02,"#e2382c",{p:[.19,3.5,.68]}),n.add(oo(.075,.03,5,.01),"#ffde4a",{p:[.19,3.5,.69]})},{oval:[2,.95],light:[0,1,1.8]});E("house","clinic","Tr\u1EA1m y t\u1EBF",1.4,(n,t)=>{ia(n,2.3,1.5,1.5,"#f6fafc"),N(n,2.4,.1,1.6,"#7fc4d8",[0,1.64,0]);for(let e of[-.8,.8])for(let i of[.55,1.2])Gn(n,e,i,.76,.34,.3);n.box(.7,.85,.05,Qs,{p:[0,.55,.76],glow:1}),N(n,1,.08,.5,"#7fc4d8",[0,1.06,.95]),N(n,.56,.56,.1,"#ffffff",[0,1.98,.55]),n.box(.4,.13,.03,"#e2382c",{p:[0,1.98,.62],glow:1.5}),n.box(.13,.4,.03,"#e2382c",{p:[0,1.98,.62],glow:1.5})},{v:1,light:[0,.9,1.4]});E("house","church","Nh\xE0 th\u1EDD",1.5,(n,t)=>{jn(n,1.9,2.6);let e=tt(t,"#fbf4ea","#e8c8a0","#d8d5dc","#f5dfe0");N(n,1.6,1.5,2.2,e,[0,.85,-.1]),n.push([0,0,-.1],[0,It,0]);let i=Ui(n,2.2,1.6,.95,1.6,An[t][0],.14);hs(n,i,2.2,1.6,e),n.pop(),N(n,.8,3,.7,e,[0,1.6,1]),n.add(Ot(.62,1.35,4),An[t][0],{p:[0,3.75,1],r:[0,rt/4,0],top:An[t][1]}),n.box(.05,.42,.05,Me,{p:[0,4.6,1]}),n.box(.24,.05,.05,Me,{p:[0,4.66,1]}),Dn(n,0,.12,1.36,.44,.8),Nn(n,.2,.04,"#ff9fc0",[0,1.75,1.36],{glow:2}),Nn(n,.1,.05,"#8fd0ff",[0,1.75,1.36],{glow:2}),n.box(.34,.5,.05,"#4a3a34",{p:[0,2.6,1.34]}),n.ball(.12,Me,{p:[0,2.55,1.36],det:2});for(let s of[-1,1])for(let r of[-.85,-.3,.25])n.box(.04,.6,.24,tt(Math.round(r*9+9),"#8fd0ff","#ffc86a","#ff9fc0"),{p:[s*.81,.95,r],glow:2})},{oval:[1.45,1.1],light:[0,1.1,2.1]});E("house","onepillar","Ch\xF9a M\u1ED9t C\u1ED9t",1.1,(n,t)=>{n.cyl(.24,.28,1.5,"#b0a59c",{p:[0,.5,0],seg:14});for(let e of[0,1,2,3])n.push([0,0,0],[0,e*It+rt/4,0]),n.bar([.2,.7,0],[.85,1.25,0],.05,Nt),n.pop();N(n,1.5,.1,1.5,Te,[0,1.3,0]),N(n,.95,.7,.95,"#a8432c",[0,1.7,0]);for(let e of[-.6,.6])for(let i of[-.6,.6])n.cyl(.04,.04,.75,"#7a2f1f",{p:[e,1.7,i],seg:7});for(let e=0;e<4;e++)n.push([0,0,0],[0,e*It,0]),n.box(.3,.4,.04,_n,{p:[0,1.7,.48],glow:2.4}),n.bar([-.68,1.52,.68],[.68,1.52,.68],.022,Nt),n.pop();n.add(new ee(.2,1.3,.62,4),"#8a3a26",{p:[0,2.35,0],r:[0,rt/4,0],top:"#c2633a"});for(let e=0;e<4;e++){let i=e*It+rt/4;n.add(Ot(.07,.3,6),"#c2633a",{p:[Math.cos(i)*1.3,2.13,Math.sin(i)*1.3],r:[0,-i,-.9]})}N(n,.5,.1,.1,Me,[0,2.7,0]),F(7,e=>N(n,.5,.07,.2,"#c3b8b4",[0,1.18-e*.19,.92+e*.19]))},{v:1,water:!0,light:[0,1.5,1.2]});E("house","rong","Nh\xE0 r\xF4ng",1.5,(n,t)=>{for(let i of[-.85,0,.85])for(let s of[-.5,.5])n.cyl(.07,.08,1.6,Nt,{p:[i,.2,s],seg:8});N(n,2.3,.1,1.5,nn,[0,.95,.05]),N(n,1.8,.6,1.05,"#b98a52",[0,1.3,-.05]),Dn(n,0,1,.48,.36,.5);let e=sn([[-1.15,0],[1.15,0],[.95,2.5],[-.95,2.5]],.06);for(let i of[-1,1])n.add(e,tt(t,"#b8934a","#a07a3a"),{p:[0,1.5,i*.85-.03],r:[-i*.32,0,0],top:"#dcc07a"});for(let i of[-1,1])n.add(sn([[-.8,0],[.8,0],[0,2.35]],.05),"#a8803f",{p:[i*.98-.025,1.5,0],r:[0,It,0]});F(9,i=>n.add(Ot(.05,.22,4),"#e2563f",{p:[i*.24-.96,3.98,0]})),F(6,i=>N(n,.5,.06,.15,Te,[0,.85-i*.16,.9+i*.13]))},{v:2,light:[0,1.2,1.3]});E("house","hut","L\u1EC1u tranh",.9,(n,t)=>{jn(n,1.4,1.3,"#a08a6a"),N(n,1.2,.8,1.1,tt(t,"#d8b478","#c9a068"),[0,.5,0]),F(7,e=>n.box(.02,.8,.02,"#8a6238",{p:[e*.18-.54,.5,.56]})),n.add(Ot(1.15,1.05,16),"#b08a40",{p:[0,1.38,0],top:"#e8cc80",var:.05}),n.add(Ot(1.22,.4,16),"#a07a34",{p:[0,1.02,0],top:"#d0ac5a"}),Dn(n,0,.1,.56,.36,.66)},{v:2,light:[0,.8,1.2]});E("house","villa","Bi\u1EC7t th\u1EF1 hi\u1EC7n \u0111\u1EA1i",1.8,(n,t)=>{jn(n,3.1,2.1,"#b8b4b8"),N(n,2,1.1,1.7,"#f4f1ec",[-.45,.65,0]),N(n,2.3,1,1.4,tt(t,"#8a5a3c","#4a5a6a","#c9beb0","#6a7a5a"),[.3,1.75,-.1]),n.box(1.3,.85,.05,_n,{p:[-.45,.62,.86],glow:1.8}),n.box(1.5,.62,.05,_n,{p:[.4,1.78,.61],glow:1.8});for(let e of[-.05,.85])n.box(.03,.64,.07,"#f4f1ec",{p:[e,1.78,.62]});N(n,2.5,.1,1.65,"#f4f1ec",[.3,2.3,-.05]);for(let e of[-.5,.5])n.cyl(.04,.04,1.2,"#f4f1ec",{p:[1.3,.65,e],seg:8});N(n,1,.5,.2,"#6fae3c",[1,.3,.85],{q:.1}),F(3,e=>n.box(.6,.02,.3,"#2f4a7a",{p:[e*.65-.35,2.4,-.1],r:[-.25,0,0]}))},{oval:[1.7,1.1],light:[0,1,1.7]});E("house","flats","Chung c\u01B0",1.4,(n,t)=>{ia(n,2,1.6,4.4,tt(t,"#f0c8a0","#b8d5e0","#f2e4c8","#d0c8e0")),Md(n,2,1.6,.95,7,4);for(let e=0;e<7;e++)N(n,2.06,.04,1.66,"#ffffff",[0,.68+e*.52,0]);N(n,2.15,.12,1.75,xn,[0,4.54,0]),n.box(.6,.5,.06,Qs,{p:[0,.38,.81],glow:1.5}),N(n,.9,.07,.4,tt(t,we,Ve,oi,"#8a63d2"),[0,.68,.95]),n.cyl(.24,.24,.5,"#c8d2de",{p:[-.5,4.85,-.2],seg:14}),n.cyl(.015,.015,.8,ue,{p:[.6,5,.1],seg:5})});E("house","sky","T\xF2a nh\xE0 cao t\u1EA7ng",1.3,(n,t)=>{let e=tt(t,"#5f8fb8","#4a5f8a","#7a8a9a","#5aa098");jn(n,2,2,"#9a94a0"),N(n,1.8,1.2,1.8,e,[0,.7,0]),N(n,1.45,3.4,1.45,e,[0,3,0],{top:"#cfe6f2"}),N(n,1,1.1,1,e,[0,5.2,0],{top:"#e8f6ff"}),Md(n,1.8,1.8,.5,2,5,{w:.22,h:.3}),Md(n,1.45,1.45,1.7,7,4,{w:.24,h:.32,s:.44}),Md(n,1,1,5,2,3,{w:.2,h:.3,s:.44}),n.cyl(.02,.05,1.1,"#d5dce8",{p:[0,6.3,0],seg:6}),n.ball(.06,"#ff5a4d",{p:[0,6.88,0],det:1,glow:6})});E("house","factory","Nh\xE0 x\u01B0\u1EDFng",1.7,(n,t)=>{ia(n,2.6,1.7,1.3,tt(t,"#b87a5a","#8a96a4","#c9b088")),F(3,e=>n.add(sn([[-.43,0],[.43,0],[-.43,.5]],1.7),"#7a6f78",{p:[e*.86-.86,1.4,-.85]})),F(4,e=>Gn(n,e*.6-.9,.8,.86,.36,.36)),n.box(.6,.6,.06,"#6b7a8a",{p:[.9,.4,.87]});for(let[e,i]of[[-1,2.6],[-.6,2.2]])n.cyl(.13,.17,i,"#c9b8b0",{p:[e,i/2+.3,-.6],seg:12}),n.cyl(.14,.14,.14,we,{p:[e,i+.1,-.6],seg:12})},{v:3,oval:[1.5,1],light:[0,1,1.6],smoke:[-1,3,-.6]});E("house","silo","Th\xE1p ch\u1EE9a th\xF3c",.7,(n,t)=>{Rs(n,.62),n.cyl(.55,.55,2.3,tt(t,"#c8ced8","#b8402f"),{p:[0,1.2,0],seg:22,top:"#eef2f6"}),F(5,e=>n.add(de(.555,.02,5,26),"#8a94a4",{p:[0,.4+e*.45,0],r:[It,0,0]})),n.add(tr(.57),tt(t,"#8a94a4","#f4f1ec"),{p:[0,2.34,0],s:[1,.8,1]}),F(9,e=>n.bar([-.1,.25+e*.24,.58],[.1,.25+e*.24,.58],.014,ue))},{v:2});E("house","watertower","Th\xE1p n\u01B0\u1EDBc",.8,(n,t)=>{F(4,(e,i)=>n.bar([Math.cos(i+.785)*.62,-.1,Math.sin(i+.785)*.62],[Math.cos(i+.785)*.42,2.1,Math.sin(i+.785)*.42],.05,Nt));for(let e of[.7,1.4])F(4,(i,s)=>{let r=.6-e*.09,a=s+.785,o=a+It;n.bar([Math.cos(a)*r,e,Math.sin(a)*r],[Math.cos(o)*r,e,Math.sin(o)*r],.025,Te)});n.cyl(.62,.62,.08,Nt,{p:[0,2.12,0],seg:20}),n.cyl(.55,.55,.95,tt(t,"#b98253","#8fb8cc"),{p:[0,2.62,0],seg:20});for(let e of[2.35,2.85])n.add(de(.56,.02,5,26),ue,{p:[0,e,0],r:[It,0,0]});n.add(Ot(.68,.5,20),tt(t,"#7d4a3e",Ve),{p:[0,3.34,0]})},{v:2});E("house","observatory","\u0110\xE0i thi\xEAn v\u0103n",1.1,(n,t)=>{Rs(n,1.05),n.cyl(.95,1,1.1,"#f4f1ec",{p:[0,.65,0],seg:28}),n.add(tr(.98,28,14),tt(t,"#5f7fa8","#8a9aa8"),{p:[0,1.2,0],top:"#d5e2ee"}),n.push([0,1.2,0],[-.75,.3,0]),n.box(.34,.1,.95,"#1d2740",{p:[0,.72,.3],r:[.35,0,0]}),n.pop(),n.push([.22,1.85,.62],[.85,.3,0]),n.add(new ee(.13,.16,.8,16),"#ffffff",{}),n.add(new ee(.15,.15,.08,16),Me,{p:[0,.4,0]}),n.pop(),Dn(n,0,.12,.96,.4,.72,"#4a6a8a")},{v:2,light:[0,1,1.5]});E("house","watch","Ch\xF2i canh",.8,(n,t)=>{for(let e of[-.45,.45])for(let i of[-.45,.45])n.bar([e*1.25,-.1,i*1.25],[e,2,i],.055,Nt);for(let e of[-1,1])n.bar([-.52,.4,e*.52],[.48,1.6,e*.47],.03,Te),n.bar([e*.52,.4,-.52],[e*.47,1.6,.48],.03,Te);N(n,1.25,.1,1.25,nn,[0,2.03,0]);for(let e=0;e<4;e++)n.push([0,0,0],[0,e*It,0]),N(n,1.2,.36,.06,Te,[0,2.26,.58]),n.pop();for(let e of[-.55,.55])for(let i of[-.55,.55])N(n,.07,1,.07,Nt,[e,2.55,i]);n.add(Ot(1.05,.6,4),tt(t,"#b8934a",An[0][0],An[1][0]),{p:[0,3.33,0],r:[0,rt/4,0]}),F(9,e=>n.bar([-.16,.1+e*.21,.72-e*.012],[.16,.1+e*.21,.72-e*.012],.02,nn))},{v:3});E("house","minilight","H\u1EA3i \u0111\u0103ng nh\u1ECF",.7,(n,t)=>{let e=tt(t,"#d8382f",Ve,"#2f8a6a","#e8963a");Rs(n,.6,"#a59a9c"),F(4,i=>n.cyl(.44-i*.05,.49-i*.05,.58,i%2?"#fbf6ef":e,{p:[0,.44+i*.58,0],seg:22})),n.cyl(.46,.4,.08,ue,{p:[0,2.52,0],seg:22}),n.cyl(.19,.19,.36,"#ffd27a",{p:[0,2.75,0],seg:14,glow:6}),F(6,(i,s)=>n.cyl(.018,.018,.36,ue,{p:[Math.cos(s)*.24,2.75,Math.sin(s)*.24],seg:5})),n.add(tr(.32),e,{p:[0,2.93,0]}),n.ball(.05,Me,{p:[0,3.28,0],det:1}),Dn(n,0,.12,.47,.28,.5)},{water:!0,light:[0,2.75,.4]});E("house","doghouse","Chu\u1ED3ng ch\xF3",.45,(n,t)=>{N(n,.7,.5,.75,tt(t,"#d8a45c","#e8e0d4","#8fb8cc","#c98a7a"),[0,.26,0]),n.push([0,0,0],[0,It,0]);let e=Ui(n,.75,.7,.35,.5,An[t][0],.1);hs(n,e,.75,.5,tt(t,"#d8a45c","#e8e0d4","#8fb8cc","#c98a7a")),n.pop(),n.box(.3,.3,.02,"#2a1f1a",{p:[0,.2,.38]}),Nn(n,.15,.02,"#2a1f1a",[0,.35,.38]),n.cyl(.12,.1,.08,we,{p:[.5,.04,.45],seg:12})});E("house","coop","Chu\u1ED3ng g\xE0",.8,(n,t)=>{for(let i of[-.55,.55])for(let s of[-.35,.35])N(n,.07,.6,.07,Nt,[i,.15,s]);N(n,1.25,.62,.85,tt(t,"#c9683c","#8fae5a"),[0,.72,0]);let e=Ui(n,1.25,.85,.42,1.03,"#6a5a50",.14);hs(n,e,1.25,1.03,tt(t,"#c9683c","#8fae5a")),n.box(.26,.34,.03,"#2a1f1a",{p:[-.3,.66,.43]}),Gn(n,.3,.76,.43,.28,.24),n.box(.26,.03,.75,nn,{p:[-.3,.26,.74],r:[.72,0,0]}),F(5,i=>n.box(.26,.03,.03,Nt,{p:[-.3,.42-i*.1,.6+i*.1]}))},{v:2});E("house","stable","Chu\u1ED3ng ng\u1EF1a",1.5,(n,t)=>{jn(n,2.6,1.5),N(n,2.5,1.2,.1,Te,[0,.7,-.6]);for(let e of[-1.2,0,1.2])N(n,.1,1.2,1.25,Te,[e,.7,0]);for(let e of[-.6,.6])N(n,1.1,.55,.07,Nt,[e,.4,.58]),n.bar([e-.5,.2,.63],[e+.5,.62,.63],.03,xn,{square:!0});n.add(oe(2.9,.1,1.9,.03),An[t][0],{p:[0,1.5,.05],r:[.22,0,0]}),n.add(new ee(.25,.25,.5,14),"#e0b54c",{p:[.6,.3,-.2],r:[0,0,It]})},{oval:[1.5,.9]});E("house","yurt","L\u1EC1u M\xF4ng C\u1ED5",1.1,(n,t)=>{let e=tt(t,we,Ve,oi,"#e8963a");Rs(n,1.02,"#b8a888"),n.cyl(.98,.98,.95,"#fbf4e4",{p:[0,.58,0],seg:26});for(let i of[.3,.92])n.add(de(.985,.03,5,32),e,{p:[0,i,0],r:[It,0,0]});n.add(new ee(.2,1.1,.6,26),"#f0e4cc",{p:[0,1.34,0],top:"#fffaf0"}),n.cyl(.2,.22,.12,e,{p:[0,1.68,0],seg:16}),Dn(n,0,.12,.96,.42,.7,e)},{light:[0,.9,1.5],smoke:[0,1.9,0]});E("house","wizard","Th\xE1p ph\xF9 th\u1EE7y",1,(n,t)=>{Rs(n,.85,"#7a7488"),n.cyl(.6,.75,2.6,"#9a92a8",{p:[0,1.35,0],seg:18,var:.05}),n.cyl(.85,.6,.35,"#8a7f98",{p:[0,2.8,0],seg:18}),n.cyl(.85,.85,.7,"#b0a8bc",{p:[0,3.3,0],seg:18});let e=tt(t,"#5a3fa0","#2f5f9a","#8a2f5a","#2f7a6a");n.push([0,3.6,0],[0,0,.06]),n.add(Ot(1.1,1.7,18),e,{p:[0,.85,0],top:"#c0a8f0"}),n.ball(.1,Me,{p:[0,1.75,0],det:2,glow:4}),n.pop(),F(5,(i,s)=>n.box(.2,.34,.05,"#c9a0ff",{p:[Math.sin(s)*.85,3.3,Math.cos(s)*.85],r:[0,s,0],glow:3})),Gn(n,.3,1.7,.62,.2,.34,.4),Dn(n,0,.12,.72,.4,.76,e)},{light:[0,3.3,1.2]});E("house","temple","\u0110\u1EC1n th\u1EDD c\u1ED5",1.6,(n,t)=>{F(3,i=>N(n,2.8-i*.2,.16,2-i*.2,"#ddd2c4",[0,.02+i*.14,0])),n.add(oe(2.6,.8,1.8,.03),"#c9bdae",{p:[0,-.3,0]});for(let i of[-1,-.5,0,.5,1])for(let s of[-.6,.6])n.cyl(.1,.12,1.4,"#f4ece0",{p:[i,1.08,s],seg:12}),N(n,.28,.08,.28,"#e8dccb",[i,1.8,s]);N(n,2.5,.18,1.65,"#ece0d0",[0,1.92,0]),n.push([0,0,0],[0,It,0]);let e=sn([[-1.28,0],[1.28,0],[0,.62]],1.65);n.pop(),n.add(e,"#ddd0be",{p:[0,2,-.825],top:"#f8f0e4"}),N(n,1.6,1.2,.8,"#d5c8b8",[0,1,0])},{v:1,oval:[1.6,1.1],light:[0,1,1.4]});E("house","container","Nh\xE0 container",1.2,(n,t)=>{let e=tt(t,"#e8963a",Ve,oi,"#c94b5a"),i=tt(t,"#4a8ab0","#e8b03a","#e0e0e0","#5a6a8a");jn(n,2.2,1.1),N(n,2.1,.85,.95,e,[0,.58,0]),n.push([.25,1.46,0],[0,.35,0]),N(n,2.1,.85,.95,i,[0,0,0]),F(9,s=>n.box(.04,.75,.02,i,{p:[s*.22-.9,0,.485]})),n.box(.8,.5,.04,_n,{p:[-.2,0,.49],glow:2}),n.pop(),n.box(.9,.5,.04,_n,{p:[.4,.6,.49],glow:2}),Dn(n,-.6,.18,.48,.36,.68,xn)},{light:[0,.9,1.3]});E("house","bungalow","Bungalow tr\xEAn n\u01B0\u1EDBc",1.3,(n,t)=>{for(let e of[-.85,.85])for(let i of[-.8,.8])n.cyl(.07,.08,2.6,Nt,{p:[e,-.7,i],seg:8});N(n,2.1,.1,2,nn,[0,.55,0]),N(n,1.5,.85,1.2,"#e8cfa0",[0,1.02,-.25]),n.add(Ot(1.35,.95,4),"#b08a40",{p:[0,1.9,-.25],r:[0,rt/4,0],top:"#e8cc80"}),Dn(n,-.3,.6,.36,.4,.7),Gn(n,.35,1.05,.36,.4,.4);for(let e of[-1,1])n.bar([e,.85,.95],[e,.85,-.95],.025,Te);n.bar([-1,.85,.95],[.3,.85,.95],.025,Te);for(let e of[-1,-.35,.3])N(n,.06,.35,.06,Nt,[e,.72,.95]);F(4,e=>N(n,.5,.05,.14,Te,[.65,.42-e*.18,1.08+e*.12]))},{water:!0,v:1,light:[0,1,1.2]});var Ol=(n,t,e,i)=>{for(let s of[-1,1])n.ball(.055,"#fff0b8",{p:[t,e,s*i],det:1,glow:5}),n.ball(.05,"#ff4a3a",{p:[-t,e,s*i],det:1,glow:3})};function Tu(n,t,e={}){let{l:i=1.5,w:s=.74,cab:r=.82,cx:a=-.08,ch:o=.3}=e;N(n,i,.28,s,t,[0,.34,0],{q:.11}),N(n,r,o,s*.86,Qs,[a,.34+.14+o/2,0],{q:.1}),N(n,r*.82,.07,s*.8,t,[a,.5+o,0],{q:.03});for(let l of[-i*.31,i*.31])for(let c of[-1,1])Xi(n,l,.18,c*s*.48);Ol(n,i/2-.01,.36,s*.32)}E("city","car","\xD4 t\xF4",.7,(n,t)=>Tu(n,tt(t,"#e2463a","#3f8fc4","#ffd23f","#f4f1ec")),{oval:[.8,.4]});E("city","taxi","Taxi",.7,(n,t)=>{Tu(n,tt(t,"#ffce2e","#2fa86a")),N(n,.26,.1,.16,"#fff6c8",[-.08,.92,0],{glow:4}),F(8,e=>n.box(.08,.06,.76,e%2?"#22242e":"#ffffff",{p:[e*.08-.28,.36,0]}))},{v:2,oval:[.8,.4]});E("city","police","Xe c\u1EA3nh s\xE1t",.7,(n,t)=>{Tu(n,"#f4f6fa"),n.box(.7,.16,.76,"#2f5fb0",{p:[0,.34,0]}),n.box(.12,.09,.22,"#ff3a3a",{p:[-.08,.92,.13],glow:6}),n.box(.12,.09,.22,"#3a7aff",{p:[-.08,.92,-.13],glow:6})},{v:1,oval:[.8,.4]});E("city","truck","Xe t\u1EA3i",.9,(n,t)=>{N(n,2.1,.16,.72,ue,[0,.28,0]),N(n,1.35,.85,.82,tt(t,xn,"#8fc0d8","#e8b87a","#a8cc8a"),[-.35,.78,0]),N(n,.55,.66,.78,tt(t,Ve,we,oi,"#e8963a"),[.72,.64,0],{q:.1}),n.box(.05,.28,.62,Qs,{p:[.99,.78,0]});for(let e of[-.75,-.4,.7])for(let i of[-1,1])Xi(n,e,.19,i*.36,.18);Ol(n,1,.42,.28)},{oval:[1.1,.45]});E("city","bus","Xe bu\xFDt",1,(n,t)=>{let e=tt(t,"#ffb42e",we,Ve,oi);N(n,2.5,.95,.82,e,[0,.72,0],{q:.1});for(let i of[-1,1])F(5,s=>n.box(.36,.34,.03,"#ffe2a0",{p:[s*.44-.88,.88,i*.41],glow:1.8}));n.box(.03,.42,.66,Qs,{p:[1.25,.85,0]}),n.box(2.42,.06,.84,xn,{p:[0,.56,0]});for(let i of[-.8,.8])for(let s of[-1,1])Xi(n,i,.2,s*.38,.2);Ol(n,1.24,.42,.3)},{oval:[1.3,.5]});E("city","firetruck","Xe c\u1EE9u h\u1ECFa",1,(n,t)=>{N(n,2.3,.6,.8,"#d8322c",[0,.58,0],{q:.07}),N(n,.6,.45,.78,"#d8322c",[.8,.98,0],{q:.08}),n.box(.05,.26,.62,Qs,{p:[1.1,1,0]}),n.box(2.32,.08,.82,"#ffffff",{p:[0,.5,0]}),n.push([-.3,1.05,0],[0,0,.1]);for(let e of[-.13,.13])n.bar([-.95,0,e],[.95,0,e],.025,"#e8ecf2");F(9,e=>n.bar([e*.21-.84,0,-.13],[e*.21-.84,0,.13],.016,"#e8ecf2")),n.pop(),n.box(.12,.1,.5,"#3a7aff",{p:[.75,1.25,0],glow:6});for(let e of[-.7,-.3,.75])for(let i of[-1,1])Xi(n,e,.2,i*.37,.2);Ol(n,1.13,.44,.3)},{v:1,oval:[1.2,.5]});E("city","moto","Xe m\xE1y",.45,(n,t)=>{let e=tt(t,we,Ve,"#ffb42e","#2f3a4a");for(let i of[-.36,.36])Xi(n,i,.17,0,.17,.08);N(n,.5,.16,.18,e,[-.12,.36,0],{q:.07}),N(n,.46,.07,.18,"#2a2f3d",[-.18,.48,0],{q:.03}),n.bar([.36,.2,0],[.24,.68,0],.03,e),n.bar([.24,.68,-.17],[.24,.68,.17],.02,"#2a2f3d"),N(n,.1,.3,.22,e,[.24,.42,0],{q:.04}),n.ball(.06,"#fff0b8",{p:[.31,.6,0],det:1,glow:5}),n.box(.2,.04,.18,"#2a2f3d",{p:[.08,.22,0]})},{oval:[.55,.2]});E("city","bike","Xe \u0111\u1EA1p",.45,(n,t)=>{let e=tt(t,"#2f8a6a",we,Ve,"#d05a98");for(let i of[-.34,.34])n.add(de(.2,.022,6,22),Im,{p:[i,.22,0]}),F(6,(s,r)=>n.bar([i,.22,0],[i+Math.cos(r)*.19,.22+Math.sin(r)*.19,0],.005,"#c8ced8",{seg:4}));for(let[i,s]of[[[-.34,.22,0],[-.12,.5,0]],[[-.12,.5,0],[.2,.48,0]],[[.2,.48,0],[0,.2,0]],[[0,.2,0],[-.12,.5,0]],[[0,.2,0],[-.34,.22,0]],[[.34,.22,0],[.18,.62,0]]])n.bar(i,s,.018,e);n.bar([.18,.62,-.13],[.18,.62,.13],.014,ue),N(n,.18,.05,.1,"#3a2a20",[-.13,.55,0]),N(n,.18,.13,.2,"#c98f4a",[.34,.55,0]),F(4,i=>n.ball(.045,Fi[(i+t)%5],{p:[.3+i%2*.08,.64,i<2?-.05:.05],det:1}))},{oval:[.55,.2]});E("city","cyclo","X\xEDch l\xF4",.6,(n,t)=>{let e=tt(t,"#c23a2b","#2f6fa0","#2f7a4a","#d8962a");for(let i of[-.3,.3])Xi(n,.35,.22,i,.22,.05);Xi(n,-.6,.22,0,.22,.05),N(n,.5,.1,.55,e,[.3,.4,0]),N(n,.1,.45,.55,e,[.05,.62,0],{q:.04}),n.box(.45,.05,.5,"#ffd98a",{p:[.32,.47,0]}),F(6,i=>{let s=rt*.98-i*.34;n.box(.17,.035,.58,i%2?xn:e,{p:[.38+Math.cos(s)*.38,.84+Math.sin(s)*.34,0],r:[0,0,s+It]})}),n.bar([.05,.35,0],[-.6,.24,0],.025,ue),n.bar([-.4,.28,0],[-.42,.72,0],.022,ue),N(n,.18,.05,.12,"#3a2a20",[-.42,.75,0])},{oval:[.7,.35]});E("city","tractor","M\xE1y c\xE0y",.8,(n,t)=>{let e=tt(t,"#d8382f","#3f8a3a",Ve,"#e8a02e");N(n,.85,.34,.42,e,[.32,.55,0],{q:.08}),N(n,.5,.3,.5,e,[-.32,.5,0]);for(let i of[-.52,-.1])for(let s of[-.22,.22])n.cyl(.02,.02,.6,ue,{p:[i,.92,s],seg:5});N(n,.62,.06,.62,e,[-.3,1.24,0]);for(let i of[-1,1])Xi(n,-.35,.36,i*.38,.36,.18),Xi(n,.52,.2,i*.28,.2,.12);n.cyl(.03,.03,.4,ue,{p:[.5,.9,.1],seg:7}),Ol(n,.74,.55,.14)},{oval:[.85,.5],smoke:[.5,1.2,.1]});E("city","train","\u0110\u1EA7u t\xE0u h\u1ECFa",.9,(n,t)=>{let e=tt(t,"#2f3a52","#a82f2a","#2f6a4a","#3a5f9a");N(n,1.8,.16,.62,ue,[0,.3,0]),n.add(new ee(.3,.3,1.1,20),e,{p:[.3,.68,0],r:[0,0,It]});for(let i of[0,.4,.8])n.add(de(.305,.02,5,22),Me,{p:[i,.68,0],r:[0,It,0]});N(n,.62,.85,.7,e,[-.55,.82,0]),N(n,.75,.08,.82,"#22283a",[-.55,1.28,0]);for(let i of[-1,1]){n.box(.3,.28,.03,_n,{p:[-.55,.98,i*.35],glow:2.6});for(let s of[-.6,-.15,.3,.68])Nn(n,s<0?.2:.16,.06,"#c23a2b",[s,s<0?.22:.18,i*.32])}n.cyl(.13,.09,.36,"#22283a",{p:[.65,1.12,0],seg:14}),n.ball(.1,Me,{p:[.2,1,0],det:2}),n.add(Ot(.3,.35,4),we,{p:[1,.2,0],r:[0,0,-It],s:[.6,1,1]}),n.ball(.09,"#fff0b8",{p:[.88,.8,0],det:1,glow:6})},{oval:[1.05,.45],smoke:[.65,1.4,0]});E("city","wagon","Toa t\xE0u",.9,(n,t)=>{let e=tt(t,"#c94b35","#3f7fb5","#4f9070","#e8a83a");N(n,1.7,.14,.6,ue,[0,.3,0]),N(n,1.6,.72,.72,e,[0,.74,0],{q:.06}),N(n,1.7,.09,.8,xn,[0,1.13,0]);for(let i of[-1,1]){F(4,s=>n.box(.26,.28,.03,_n,{p:[s*.37-.55,.85,i*.36],glow:2.4}));for(let s of[-.55,-.2,.2,.55])Nn(n,.15,.06,"#6a7284",[s,.17,i*.3])}n.bar([.85,.3,0],[1.05,.3,0],.035,ue)},{oval:[.95,.42]});E("city","foodtruck","Xe \u0111\u1ED3 \u0103n",.8,(n,t)=>{let e=tt(t,"#ff9f4a","#7fc4b8","#ff9fb8","#ffd23f");N(n,1.8,.95,.82,e,[0,.78,0],{q:.1}),n.box(1,.42,.04,_n,{p:[-.2,.95,.41],glow:2.4}),N(n,1.1,.05,.24,nn,[-.2,.72,.52]),wd(n,1.1,1.2,.38,we,7),n.box(.04,.36,.62,Qs,{p:[.9,.9,0]});for(let i of[-.55,.55])for(let s of[-1,1])Xi(n,i,.2,s*.37,.2);n.push([-.1,1.42,0],[0,0,.2]),n.add(Xt(.1,.4),"#d8964a",{r:[0,0,It]}),n.add(Xt(.07,.5),"#c23a2b",{p:[0,.06,0],r:[0,0,It]}),n.pop()},{oval:[.95,.45],light:[-.2,.9,1]});E("city","heli","Tr\u1EF1c th\u0103ng",.9,(n,t)=>{let e=tt(t,we,Ve,"#ffb42e","#3f7a4a");n.add(Q(.42),e,{p:[.1,.62,0],s:[1.35,1,1]}),n.add(Q(.36),Qs,{p:[.36,.68,0],s:[1,.85,.95]}),n.bar([-.3,.7,0],[-1.25,.85,0],.08,e),N(n,.2,.34,.04,e,[-1.25,.98,0]);for(let i of[-1,1]){n.bar([-.4,.08,i*.34],[.65,.08,i*.34],.03,ue);for(let s of[-.15,.35])n.bar([s,.1,i*.34],[s,.4,i*.2],.022,ue)}n.cyl(.04,.05,.22,ue,{p:[.05,1.12,0],seg:8})},{oval:[1.1,.5],part:{off:[.05,1.22,0],ax:"y",sp:9,f:n=>{for(let t of[0,1])n.push([0,0,0],[0,t*It,0]),n.box(2.3,.025,.12,"#4a5368"),n.pop();n.cyl(.07,.07,.07,ue,{})}}});E("city","plane","M\xE1y bay c\xE1nh qu\u1EA1t",1,(n,t)=>{let e=tt(t,"#e2463a","#ffb42e",Ve,"#4fb08a");n.add(Xt(.24,1.2),e,{r:[0,0,It],s:[1,1,1]}),N(n,.46,.05,2.5,xn,[.15,.28,0]),N(n,.46,.05,2.3,xn,[.15,-.18,0]);for(let i of[-.9,-.4,.4,.9])n.cyl(.015,.015,.46,Nt,{p:[.15,.05,i],seg:5});N(n,.28,.04,.8,xn,[-.78,.08,0]),N(n,.28,.36,.04,e,[-.8,.28,0]),n.ball(.13,"#4a3a2c",{p:[-.15,.3,0],det:2});for(let i of[-1,1])Xi(n,.3,-.42,i*.26,.1,.06)},{float:.2,lift:2.4,water:!0,oval:[1,1],part:{off:[.92,0,0],ax:"x",sp:12,f:n=>{n.box(.03,.95,.1,Nt),n.ball(.07,Me,{det:1})}}});E("city","kayak","Thuy\u1EC1n kayak",.7,(n,t)=>{let e=tt(t,"#ff8a2a",we,"#2fa8c0","#8cc04a");n.add(Q(1,20,10),e,{p:[0,.08,0],s:[1.05,.16,.24]}),n.add(Q(.2,12,8),"#2a2f3d",{p:[0,.2,0],s:[1.3,.4,.7]}),n.bar([-.1,.4,-.6],[.1,.4,.6],.018,nn);for(let i of[-1,1])n.add(Q(.1,8,6),e,{p:[i*.11,.4,i*.66],s:[.6,.15,1.3]})},{water:!0,bob:!0,oval:[1.05,.35]});E("city","basket","Thuy\u1EC1n th\xFAng",.55,(n,t)=>{n.add(new cn(.5,22,10,0,rt*2,It,It),"#9a6f3a",{p:[0,.32,0],s:[1,.75,1],top:"#c9984f"}),n.add(de(.5,.045,7,26),"#d8a85c",{p:[0,.32,0],r:[It,0,0]}),n.cyl(.46,.4,.02,"#7a5428",{p:[0,.16,0],seg:20}),n.bar([.1,.25,0],[.75,.55,.1],.022,Te),n.add(Q(.09,8,6),Te,{p:[.8,.57,.11],s:[1.2,.2,.7]})},{v:1,water:!0,bob:!0});E("city","yacht","Du thuy\u1EC1n",1.4,(n,t)=>{let e=tt(t,"#ffffff","#2f4a7a"),i=(s,r)=>{let a=new wn;return a.moveTo(-1.5,-.5*s),a.lineTo(.35,-.52*s),a.quadraticCurveTo(1.15,-.42*s,1.6*s,0),a.quadraticCurveTo(1.15,.42*s,.35,.52*s),a.lineTo(-1.5,.5*s),new Pn(a,{depth:r,bevelEnabled:!1,curveSegments:10})};n.add(i(.9,.45),e,{p:[0,-.12,0],r:[-It,0,0]}),n.add(i(1,.2),e,{p:[0,.3,0],r:[-It,0,0]}),n.add(i(.95,.03),nn,{p:[0,.49,0],r:[-It,0,0]}),n.add(i(1.008,.05),t?Me:"#3f8fc4",{p:[0,.36,0],r:[-It,0,0]}),N(n,1.3,.42,.72,"#fdfdfd",[-.35,.8,0],{q:.1}),n.box(1,.18,.74,"#3a5a7a",{p:[-.3,.84,0],glow:.6}),N(n,.8,.06,.7,"#fdfdfd",[-.5,1.24,0]);for(let s of[-.8,-.2])for(let r of[-.28,.28])n.cyl(.018,.018,.28,Nl,{p:[s,1.1,r],seg:5});n.box(.3,.2,.015,we,{p:[-1.5,.95,0]}),n.cyl(.012,.012,.6,Nl,{p:[-1.36,.8,0],seg:5})},{v:2,water:!0,land:!1,bob:!0,oval:[1.6,.55]});E("city","raft","B\xE8 g\u1ED7",.7,(n,t)=>{F(6,e=>n.add(new ee(.11,.11,1.5,9),e%2?"#a8713f":"#8f5c33",{p:[0,.08,e*.2-.5],r:[0,0,It]}));for(let e of[-.5,.5])n.bar([e,.2,-.6],[e,.2,.6],.035,"#d8c08a");n.cyl(.03,.035,1.5,Nt,{p:[0,.9,0],seg:7}),n.add(sn([[0,0],[.75,.1],[0,1.05]],.02),xn,{p:[.03,.5,0]})},{v:1,water:!0,bob:!0,oval:[.8,.6]});E("city","sub","T\xE0u ng\u1EA7m",.9,(n,t)=>{let e=tt(t,"#ffc72e","#e2563f","#4a8ab0");n.add(Xt(.38,1.1),e,{p:[0,.12,0],r:[0,0,It]}),N(n,.5,.4,.36,e,[.05,.62,0],{q:.12});for(let i of[-.45,0,.45])for(let s of[-1,1])Nn(n,.13,.05,"#d5dae6",[i,.18,s*.36]),Nn(n,.09,.07,"#ffe2a0",[i,.18,s*.36],{glow:3});n.bar([.1,.8,0],[.1,1.15,0],.035,ue),n.bar([.1,1.15,0],[.27,1.15,0],.035,ue);for(let i of[0,1])n.push([-1,.12,0],[i*It,0,0]),n.box(.05,.6,.12,ue,{}),n.pop()},{v:3,water:!0,land:!1,bob:!0,oval:[1.1,.5]});E("city","rocket","T\xEAn l\u1EEDa",.7,(n,t)=>{let e=tt(t,we,Ve,"#e8963a","#8a63d2");n.add(new Ws([[0,.35],[.3,.38],[.4,.9],[.4,1.6],[.28,2.2],[0,2.8]].map(i=>new lt(...i)),22),"#f4f6fa"),n.add(Ot(.29,.65,22),e,{p:[0,2.5,0]}),Nn(n,.17,.06,"#c8ced8",[0,1.6,.38]),Nn(n,.12,.08,"#8fd8ff",[0,1.6,.38],{glow:2}),F(3,(i,s)=>{n.push([0,0,0],[0,s,0]),n.add(sn([[.3,.35],[.75,-.05],[.75,.4],[.38,1.05]],.06),e,{p:[0,0,-.03]}),n.pop()}),n.cyl(.2,.28,.25,ue,{p:[0,.25,0],seg:16}),n.cyl(.75,.8,.25,"#8a909c",{p:[0,-.05,0],seg:20})});E("city","ufo","\u0110\u0129a bay",.8,(n,t)=>{let e=tt(t,"#b8c2d2","#8a9ad0");n.add(Q(.85,28,10),e,{s:[1,.22,1],top:"#eef2fa"}),n.add(tr(.4),"#a8f0d8",{p:[0,.1,0],glow:1.2}),n.ball(.16,"#7fd05a",{p:[0,.22,0],det:2}),F(8,(i,s)=>n.ball(.065,["#ff6a5a","#ffd24d","#5fe08a","#5fb8ff"][i%4],{p:[Math.cos(s)*.68,-.07,Math.sin(s)*.68],det:1,glow:6})),n.add(new ee(.24,.6,1.5,18,1,!0),"#c8fff0",{p:[0,-.95,0],glow:.15})},{v:2,float:.16,lift:1.5,water:!0});var Dm=(n,t=1)=>{n.add(new Mn(1.02,.5,t*1.7),"#565b6a",{p:[0,-.17,0],top:"#656b7b"})};E("city","asphalt","\u0110\u01B0\u1EDDng nh\u1EF1a",.5,(n,t)=>{Dm(n),n.box(.5,.02,.07,"#ffe08a",{p:[0,.085,0]});for(let e of[-1,1])n.add(new Mn(1.02,.56,.14),"#c3b8b4",{p:[0,-.16,e*.85]})},{v:1,line:1,flat:!0});E("city","cross","V\u1EA1ch sang \u0111\u01B0\u1EDDng",.5,(n,t)=>{Dm(n),F(6,e=>n.box(.7,.02,.14,"#ffffff",{p:[0,.085,e*.27-.675]}))},{v:1,line:1,flat:!0});E("city","junction","Ng\xE3 t\u01B0",.85,(n,t)=>{n.add(new Mn(1.72,.5,1.72),"#565b6a",{p:[0,-.168,0],top:"#656b7b"});for(let e=0;e<4;e++)n.push([0,0,0],[0,e*It,0]),n.box(.9,.02,.06,"#ffffff",{p:[0,.088,.76]}),n.pop()},{v:1,flat:!0});E("city","rail","\u0110\u01B0\u1EDDng ray",.5,(n,t)=>{F(4,e=>N(n,.12,.14,.85,Nt,[e*.25-.375,0,0]));for(let e of[-.28,.28])n.box(1.02,.08,.06,"#a8b0c0",{p:[0,.1,e]})},{v:1,line:1,flat:!0});E("city","signal","\u0110\xE8n giao th\xF4ng",.3,(n,t)=>{n.cyl(.04,.05,2,ue,{p:[0,.85,0],seg:8}),N(n,.24,.64,.2,"#22283a",[0,2,.02]),F(3,e=>n.ball(.075,["#ff4a3a","#ffc93c","#4fe08a"][e],{p:[0,2.2-e*.2,.12],det:2,glow:e===t?7:.4}))},{v:3});E("city","lamp2","\u0110\xE8n \u0111\u01B0\u1EDDng \u0111\xF4i",.3,(n,t)=>{n.cyl(.12,.16,.4,ue,{p:[0,0,0],seg:12}),n.cyl(.04,.055,2.4,ue,{p:[0,1.2,0],seg:8});for(let e of[-1,1])n.bar([0,2.3,0],[e*.45,2.45,0],.03,ue),n.ball(.15,"#fff0c0",{p:[e*.45,2.3,0],det:2,glow:5})},{v:1,light:[0,2.1,.3]});E("city","busstop","Tr\u1EA1m xe bu\xFDt",.8,(n,t)=>{N(n,1.6,.5,.75,"#b8b4b8",[0,-.18,0]);for(let e of[-.7,.7])n.cyl(.035,.035,1.5,ue,{p:[e,.8,-.25],seg:7});n.box(1.4,1,.03,Qs,{p:[0,.85,-.27]}),N(n,1.65,.07,.8,tt(t,Ve,oi,"#e8963a",we),[0,1.56,0]),N(n,1,.05,.25,nn,[-.1,.42,-.08]),n.cyl(.025,.025,1.7,ue,{p:[.72,.85,.3],seg:6}),Nn(n,.17,.03,tt(t,Ve,oi,"#e8963a",we),[.72,1.75,.3])},{oval:[.85,.45]});E("city","phone","B\u1ED1t \u0111i\u1EC7n tho\u1EA1i",.4,(n,t)=>{let e=tt(t,"#d8322c","#2f6fa0","#2f8a5a");N(n,.62,1.6,.62,e,[0,.82,0]);for(let i=0;i<4;i++){n.push([0,0,0],[0,i*It,0]);for(let s=0;s<2;s++)for(let r=0;r<4;r++)n.box(.19,.24,.02,"#ffeab8",{p:[s*.23-.115,.45+r*.28,.31],glow:1.8});n.pop()}N(n,.72,.14,.72,e,[0,1.68,0]),n.add(tr(.3),e,{p:[0,1.74,0],s:[1,.5,1]})},{v:3});E("city","vending","M\xE1y b\xE1n n\u01B0\u1EDBc",.4,(n,t)=>{let e=tt(t,we,Ve,oi);N(n,.7,1.4,.5,e,[0,.7,0]),n.box(.5,.75,.02,"#eaf6ff",{p:[-.06,.9,.255],glow:2});for(let i=0;i<4;i++)for(let s=0;s<3;s++)n.cyl(.04,.04,.15,Fi[(i+s)%5],{p:[i*.12-.24,.66+s*.24,.27],seg:8,glow:.8});n.box(.4,.12,.02,"#22283a",{p:[-.06,.28,.26]})},{v:3});E("city","bin","Th\xF9ng r\xE1c",.25,(n,t)=>{let e=tt(t,oi,Ve,"#e8963a","#6a7284");n.cyl(.2,.16,.5,e,{p:[0,.26,0],seg:14}),n.cyl(.23,.23,.06,e,{p:[0,.54,0],seg:14}),n.add(tr(.21),e,{p:[0,.56,0],s:[1,.5,1]}),n.box(.2,.1,.02,"#ffffff",{p:[0,.3,.185]})});E("city","billboard","Bi\u1EC3n qu\u1EA3ng c\xE1o",.9,(n,t)=>{for(let i of[-.6,.6])n.cyl(.05,.06,1.6,ue,{p:[i,.6,0],seg:8});N(n,1.9,1.05,.12,"#f4f1ec",[0,1.85,0]);let e=tt(t,["#ff9a4d","#ffd98a"],["#3f8fc4","#bfe4f2"],["#4fb08a","#d5f0c0"],["#d05a98","#ffc8e0"]);n.box(1.76,.92,.03,e[0],{p:[0,1.85,.06],glow:.9}),n.add(new Hi(.26,20),"#fff3c0",{p:[-.42,1.98,.085],glow:2}),n.add(sn([[-.85,-.45],[.85,-.45],[.5,.1],[.2,-.15],[-.1,.02]],.01),e[1],{p:[0,1.85,.08],glow:.8}),F(3,i=>n.ball(.05,"#fff0b8",{p:[i*.6-.6,2.48,.2],det:1,glow:5}))});E("city","solar","Pin m\u1EB7t tr\u1EDDi",.7,(n,t)=>{n.cyl(.05,.07,.8,"#8a909c",{p:[0,.3,0],seg:8}),n.push([0,.78,0],[.6,0,0]),N(n,1.4,.06,.9,"#d5dae6",[0,0,0]);for(let e=0;e<5;e++)for(let i=0;i<3;i++)n.box(.25,.02,.27,"#24407a",{p:[e*.27-.54,.035,i*.29-.29],top:"#3f6fc0"});n.pop()},{v:1,line:1.45});E("city","turbine","Tua bin gi\xF3",.7,(n,t)=>{n.cyl(.3,.35,.4,"#b8b4b8",{p:[0,0,0],seg:16}),n.cyl(.06,.14,4.2,"#f6f8fc",{p:[0,2.1,0],seg:16}),n.add(Xt(.13,.34),"#f6f8fc",{p:[0,4.25,.04],r:[It,0,0]})},{v:1,part:{off:[0,4.25,.36],tilt:0,f:n=>{n.ball(.13,"#e8edf6",{det:2}),F(3,(t,e)=>{n.push([0,0,0],[0,0,e]),n.add(sn([[-.06,0],[.09,.25],[.05,1.75],[-.02,1.8]],.03),"#ffffff",{}),n.pop()})}}});E("city","dish","Ch\u1EA3o \u0103ng ten",.5,(n,t)=>{n.cyl(.1,.22,.6,"#8a909c",{p:[0,.25,0],seg:12}),n.push([0,.75,0],[-.7,0,0]),n.add(new cn(.75,24,8,0,rt*2,0,.85),"#eef2f8",{p:[0,.62,0],r:[rt,0,0]}),n.add(new cn(.73,24,8,0,rt*2,0,.85),"#d5dce8",{p:[0,.65,0],r:[rt,0,0],s:[-1,1,1]}),n.bar([0,0,0],[0,.62,0],.02,ue),n.ball(.06,we,{p:[0,.64,0],det:1,glow:3}),n.pop()},{v:1});E("city","cone","C\u1ECDc ti\xEAu",.2,(n,t)=>{N(n,.32,.05,.32,"#e8662a",[0,.02,0]),n.add(Ot(.13,.46,14),"#ff7a2e",{p:[0,.26,0]}),n.cyl(.065,.09,.1,"#ffffff",{p:[0,.26,0],seg:14})},{v:1,line:.7});E("road","plaza","S\xE2n l\xE1t g\u1EA1ch",.7,(n,t)=>{let e=tt(t,["#d8cabb","#c9b8a6"],["#c98a6a","#b8765a"],["#c8cdd6","#b4bac6"],["#e8dcc0","#8fa8a0"]);n.add(new Mn(1.52,.5,1.52),e[1],{p:[0,-.19,0]});for(let i=0;i<4;i++)for(let s=0;s<4;s++)n.box(.355,.06,.355,e[(i+s)%2],{p:[(i-1.5)*.38,.05,(s-1.5)*.38],var:.05})},{line:1.5,flat:!0});E("road","brickpath","L\u1ED1i \u0111i g\u1EA1ch",.5,(n,t)=>{let e=tt(t,"#c9785a","#d8cabb","#a8b0bc"),i=Ht(t+1);n.add(new Mn(1.02,.4,.86),"#8f7a6a",{p:[0,-.15,0]});for(let s=0;s<4;s++)for(let r=0;r<4;r++)n.box(.23,.06,.19,e,{p:[(s+.5)*.255-.51+(r%2?.06:-.06),.05,(r-1.5)*.21],var:.1})},{v:3,line:1,flat:!0});E("road","boardwalk","L\u1ED1i \u0111i v\xE1n g\u1ED7",.5,(n,t)=>{F(5,e=>N(n,.185,.08,1,e%2?nn:Te,[e*.2-.4,.08,0]));for(let e of[-.4,.4])n.box(1.02,.3,.09,Ti,{p:[0,-.08,e]})},{v:1,line:1,flat:!0,water:!0,over:!0});E("road","ironfence","R\xE0o s\u1EAFt",.4,(n,t)=>{let e=tt(t,"#2f3a4e","#f4f1ec","#3f7a5a");for(let i of[.2,.78])n.box(1.02,.035,.035,e,{p:[0,i,0]});F(7,i=>{n.cyl(.014,.014,.95,e,{p:[i*.145-.435,.42,0],seg:5}),n.add(Ot(.03,.09,5),Me,{p:[i*.145-.435,.94,0]})}),n.cyl(.035,.035,1.4,e,{p:[-.5,.35,0],seg:8}),n.ball(.055,Me,{p:[-.5,1.08,0],det:1})},{v:3,line:1});E("road","bamboofence","R\xE0o tre",.4,(n,t)=>{F(8,e=>n.cyl(.045,.05,1.2+e%3*.08,e%2?"#b8b85a":"#a8a84a",{p:[e*.125-.4375,.32,0],seg:7}));for(let e of[.35,.7])n.bar([-.51,e,.05],[.51,e,.05],.025,"#8f8a3a")},{v:1,line:1});E("road","ropefence","C\u1ECDc d\xE2y th\u1EEBng",.4,(n,t)=>{n.cyl(.06,.07,1.2,Nt,{p:[-.5,.2,0],seg:9}),n.cyl(.06,.07,1.2,Nt,{p:[.5,.2,0],seg:9}),F(6,e=>{let i=s=>.68-Math.sin(s*rt)*.16;n.bar([e/6-.5,i(e/6),0],[(e+1)/6-.5,i((e+1)/6),0],.022,"#d8c08a",{seg:5})})},{v:1,line:1});E("road","rampart","T\u01B0\u1EDDng th\xE0nh",.55,(n,t)=>{let e=tt(t,"#b8aca6","#d0b890"),i=Ht(t+2);n.box(1.02,2.2,.5,e,{p:[0,.5,0]});for(let s=0;s<6;s++)for(let r=0;r<3;r++)for(let a of[-1,1])i()<.5&&N(n,.3,.2,.05,i()<.5?"#c9beb8":"#a89c98",[(r-1)*.33,.15+s*.25,a*.25],{var:.08});N(n,1.04,.1,.66,"#c9beb8",[0,1.62,0]);for(let s of[-.32,.18])N(n,.28,.26,.16,e,[s,1.8,.24])},{v:2,line:1});E("road","rampgate","C\u1ED5ng th\xE0nh",1,(n,t)=>{let e=tt(t,"#b8aca6","#d0b890");for(let i of[-1,1])n.cyl(.38,.44,2.9,e,{p:[i*.85,.95,0],seg:16}),n.cyl(.46,.4,.14,"#c9beb8",{p:[i*.85,2.45,0],seg:16}),F(6,(s,r)=>N(n,.16,.2,.14,e,[i*.85+Math.cos(r)*.38,2.6,Math.sin(r)*.38],{r:[0,-r,0]})),n.box(.08,.3,.04,_n,{p:[i*.85,1.6,.4],glow:2.4});N(n,1.1,.7,.55,e,[0,1.85,0]),F(3,i=>N(n,.2,.2,.14,e,[i*.36-.36,2.28,.2]));for(let i of[-1,1])N(n,.44,1.5,.1,Nt,[i*.5,.72,.2],{r:[0,i*.8,0]});n.box(.3,.55,.02,tt(t,we,Ve),{p:[0,1.75,.29]}),n.add(oo(.1,.045,5,.01),Me,{p:[0,1.8,.3]})},{v:2,light:[0,1.4,.8]});E("road","stonebridge","C\u1EA7u \u0111\xE1",1.5,(n,t)=>{let i=s=>Math.sin(s*rt)*.7+.15;F(13,s=>{let r=(s+.5)/13;N(n,3.4/13*1.06,.34,1.15,s%2?"#b8aca6":"#a89c98",[r*3.4-1.7,i(r),0],{r:[0,0,Math.cos(r*rt)*.56],var:.06});for(let a of[-.52,.52])N(n,3.4/13*1.08,.32,.14,"#c9beb8",[r*3.4-1.7,i(r)+.3,a],{r:[0,0,Math.cos(r*rt)*.56]})});for(let s of[-1,1])for(let r of[-.52,.52])N(n,.24,.8,.24,"#a89c98",[s*1.62,.35,r]),n.ball(.12,"#c9beb8",{p:[s*1.62,.85,r],det:2})},{v:1,water:!0,over:!0,oval:[1.7,.65]});E("road","hedgearch","C\u1ED5ng c\xE2y xanh",.7,(n,t)=>{for(let i of[-1,1])N(n,.36,1.9,.42,"#3f7a30",[i*.62,.8,0],{top:"#7db548",q:.12});n.add(de(.62,.2,9,20,rt),"#4a8a36",{p:[0,1.6,0],top:"#9ccc54"});let e=Ht(t);F(18,()=>{let i=e()*rt;n.ball(.055,Fi[e()*5|0],{p:[Math.cos(i)*.62,1.6+Math.sin(i)*.66,.2*(e()<.5?-1:1)],det:1})})});E("road","pillar","Tr\u1EE5 \u0111\xE1",.3,(n,t)=>{N(n,.5,.9,.5,"#a89c98",[0,-.1,0]),t%2?(n.cyl(.15,.18,.7,"#d8cec8",{p:[0,.68,0],seg:14}),n.cyl(.17,.15,.16,"#c9beb8",{p:[.02,1.06,0],r:[0,0,.2],seg:9})):(n.cyl(.16,.19,1.5,"#d8cec8",{p:[0,1.08,0],seg:14}),N(n,.46,.12,.46,"#c9beb8",[0,1.88,0]))},{v:2});E("deco","chest","R\u01B0\u01A1ng b\xE1u",.4,(n,t)=>{N(n,.75,.36,.48,Nt,[0,.18,0]),n.push([0,.36,-.22],[-.7,0,0]),n.add(new ee(.24,.24,.75,16,1,!1,0,rt),Te,{p:[0,0,.24],r:[0,0,It]}),n.pop();for(let i of[-.3,.3])n.box(.06,.38,.5,Me,{p:[i,.18,0]});let e=Ht(3);F(20,()=>n.cyl(.05,.05,.018,"#ffd23f",{p:[(e()-.5)*.6,.37+e()*.08,(e()-.5)*.34],r:[e()*2,0,e()],seg:9,glow:.5})),n.add(new fr(.07),"#e8364a",{p:[.12,.46,.08],glow:.8}),n.add(new fr(.06),"#3fd0a0",{p:[-.15,.45,.05],glow:.8})},{v:1});E("deco","anchor","M\u1ECF neo",.5,(n,t)=>{let e=tt(t,"#3a4a64","#c9a24a");n.push([0,.1,0],[0,0,.12]),n.bar([0,0,0],[0,1.25,0],.06,e),n.add(de(.12,.035,7,16),e,{p:[0,1.38,0]}),n.bar([-.3,1.05,0],[.3,1.05,0],.05,e),n.add(de(.45,.06,8,20,rt),e,{p:[0,.48,0],r:[rt,0,0]});for(let i of[-1,1])n.add(Ot(.12,.24,4),e,{p:[i*.46,.55,0]});n.pop(),Vn(n,12,.35,.02,.1,[.25,.2,.22])},{v:2});E("deco","cannon","S\xFAng th\u1EA7n c\xF4ng",.5,(n,t)=>{n.push([0,.42,0],[0,0,.18]),n.add(new ee(.12,.19,1.1,18),"#2f3646",{p:[.15,0,0],r:[0,0,-It]}),n.add(de(.13,.035,6,18),"#4a5368",{p:[.7,0,0],r:[0,It,0]}),n.ball(.1,"#2f3646",{p:[-.45,0,0],det:2}),n.pop(),N(n,.75,.16,.34,Te,[-.1,.24,0]);for(let e of[-.32,.18])for(let i of[-1,1])Nn(n,.16,.07,Nt,[e,.16,i*.22]);F(3,e=>n.ball(.09,"#2f3646",{p:[-.6+e%2*.19,.08,.42+(e>1?.16:0)],det:2}))},{v:1});E("deco","grill","B\u1EBFp n\u01B0\u1EDBng",.4,(n,t)=>{F(3,(e,i)=>n.bar([0,.5,0],[Math.cos(i)*.3,0,Math.sin(i)*.3],.022,ue)),n.add(new cn(.32,20,10,0,rt*2,It,It),tt(t,"#2f3646",we),{p:[0,.66,0],s:[1,.8,1]}),n.cyl(.3,.3,.02,"#ff8a3a",{p:[0,.64,0],seg:20,glow:3}),F(6,e=>n.bar([-.28,.67,e*.1-.25],[.28,.67,e*.1-.25],.008,"#c8ced8",{seg:4}));for(let[e,i]of[[-.1,.05],[.12,-.08]])n.add(Xt(.045,.16),"#a8502c",{p:[e,.71,i],r:[0,.4,It]});n.cyl(.07,.07,.035,"#7a3f24",{p:[.05,.7,.15],seg:10})},{v:2,smoke:[0,.9,0],light:[0,1,.3]});E("deco","cafeset","B\xE0n c\xE0 ph\xEA \xF4",.7,(n,t)=>{let e=tt(t,we,oi,Ve,"#e8963a");n.cyl(.36,.36,.04,"#f4f1ec",{p:[0,.55,0],seg:20}),n.cyl(.03,.03,2,"#e8dccb",{p:[0,.95,0],seg:7}),F(8,(i,s)=>n.add(new $n(.85,.35,3,1,!1,s,rt/4),i%2?xn:e,{p:[0,1.85,0]})),F(3,(i,s)=>{let r=Math.cos(s+.4)*.62,a=Math.sin(s+.4)*.62;n.cyl(.15,.15,.05,nn,{p:[r,.32,a],seg:12}),n.cyl(.02,.02,.35,ue,{p:[r,.15,a],seg:5})}),n.cyl(.04,.035,.07,"#fff",{p:[.16,.6,.1],seg:8}),n.cyl(.05,.03,.1,"#d8964a",{p:[-.15,.62,-.05],seg:8})});E("deco","laundry","D\xE2y ph\u01A1i \u0111\u1ED3",.8,(n,t)=>{for(let i of[-1,1])n.cyl(.035,.045,1.5,Nt,{p:[i*.9,.6,0],seg:7}),n.bar([i*.9,1.25,-.2],[i*.9,1.25,.2],.025,Nt);n.bar([-.9,1.27,0],[.9,1.27,0],.01,"#e8dcc0",{seg:4});let e=["#ff8f9c","#8fd0ff","#fff6ea","#ffd34f","#a8e0a0"];F(5,i=>{let s=i*.33-.66,r=.34+i%2*.16;if(n.box(.26,r,.02,e[(i+t)%5],{p:[s,1.25-r/2,0],r:[.08,0,0],sway:-.05,sway0:.05}),i%2===0)for(let a of[-1,1])n.box(.1,.12,.02,e[(i+t)%5],{p:[s+a*.16,1.17,0],r:[0,0,a*.5]})})},{oval:[.95,.25]});E("deco","sundial","\u0110\u1ED3ng h\u1ED3 m\u1EB7t tr\u1EDDi",.5,(n,t)=>{n.cyl(.2,.32,.7,"#c9beb8",{p:[0,.3,0],seg:14}),n.cyl(.46,.4,.1,"#ddd2c4",{p:[0,.7,0],seg:24}),F(12,(e,i)=>n.box(.08,.012,.02,Nt,{p:[Math.cos(i)*.37,.757,Math.sin(i)*.37],r:[0,-i,0]})),n.add(sn([[-.25,0],[.25,0],[-.25,.34]],.03),"#c9a24a",{p:[0,.75,0],r:[0,It,0]})},{v:1});E("deco","stonelamp","\u0110\xE8n \u0111\xE1",.35,(n,t)=>{N(n,.5,.3,.5,"#a0989a",[0,.02,0]),n.cyl(.11,.15,.6,"#b8b0ae",{p:[0,.45,0],seg:10}),N(n,.46,.1,.46,"#a8a09e",[0,.78,0]),n.box(.26,.26,.26,"#ffcf7a",{p:[0,.96,0],glow:4});for(let e of[-.15,.15])for(let i of[-.15,.15])N(n,.06,.28,.06,"#a8a09e",[e,.96,i]);n.add(new ee(.08,.48,.24,4),"#8f8789",{p:[0,1.2,0],r:[0,rt/4,0],top:"#b8b0ae"}),n.ball(.08,"#a8a09e",{p:[0,1.38,0],det:1})},{v:1,light:[0,1,.4]});E("deco","zen","V\u01B0\u1EDDn thi\u1EC1n",.9,(n,t)=>{N(n,1.8,.4,1.2,Nt,[0,-.1,0]),n.box(1.65,.06,1.05,"#efe4d0",{p:[0,.09,0]}),F(6,e=>n.box(1.6,.015,.025,"#d8c8ac",{p:[0,.125,e*.17-.43]}));for(let[e,i,s]of[[-.45,.12,.22],[.35,-.18,.16],[.55,.2,.1]]){Vn(n,5+(e*9|0),e,.16,i,[s,s*.85,s],"#8f8789","#7dac48");for(let r of[1.35,1.7])n.add(de(s*r,.012,4,26),"#d8c8ac",{p:[e,.125,i],r:[It,0,0]})}},{v:1,oval:[.95,.65]});E("deco","lionstone","S\u01B0 t\u1EED \u0111\xE1",.4,(n,t)=>{N(n,.6,.8,.8,"#a89c98",[0,.05,0]),n.add(Xt(.17,.3),"#d5ccc4",{p:[0,.72,-.05],r:[.5,0,0]}),n.ball(.22,"#d5ccc4",{p:[0,1.08,.1],det:2}),F(9,(e,i)=>n.ball(.09,"#c3b8ae",{p:[Math.cos(i)*.2,1.1+Math.sin(i)*.2,.02],det:1})),Pe(n,0,1.12,.29,.08,.024),n.add(Q(.1,10,6),"#d5ccc4",{p:[0,1.02,.28],s:[1.1,.7,.8]});for(let e of[-1,1])n.cyl(.06,.07,.36,"#d5ccc4",{p:[e*.12,.62,.2],seg:9});n.ball(.1,Me,{p:[.14,.53,.32],det:2})},{v:1});E("deco","obelisk","Bia \u0111\xE1",.4,(n,t)=>{N(n,.8,.6,.8,"#a89c98",[0,0,0]),n.add(new ee(.17,.3,2.2,4),"#cfc4ba",{p:[0,1.4,0],r:[0,rt/4,0]}),n.add(Ot(.17,.25,4),Me,{p:[0,2.62,0],r:[0,rt/4,0]})},{v:1});E("deco","heartart","T\u01B0\u1EE3ng tr\xE1i tim",.5,(n,t)=>{N(n,.7,.4,.4,"#c9beb8",[0,.05,0]),n.add(Lm(1.1,.22),tt(t,"#ff4a6a","#ff9fc0","#ff7a4a","#c96fd8"),{p:[0,.85,-.11],glow:.8})});E("deco","torch","\u0110u\u1ED1c",.25,(n,t)=>{n.cyl(.04,.055,1.3,Nt,{p:[0,.5,0],seg:7}),n.cyl(.11,.06,.2,ue,{p:[0,1.2,0],seg:10}),n.add(Ot(.1,.36,7),"#ff7a1f",{p:[0,1.46,0],top:"#ffd24d",glow:5,flat:!0}),n.add(Ot(.06,.22,6),"#ffd24d",{p:[.03,1.42,.03],top:"#fff2a8",glow:5,flat:!0})},{v:1,light:[0,1.6,0]});E("deco","fishrack","Gi\xE0n ph\u01A1i c\xE1",.7,(n,t)=>{for(let e of[-1,1])for(let i of[-.25,.25])n.bar([e*.7,1.2,0],[e*.7,0,i],.035,Nt);n.bar([-.75,1.2,0],[.75,1.2,0],.035,Te),F(6,e=>{let i=e*.23-.57;n.add(Q(.08,10,8),tt(e,"#8fb8cc","#e8a07a","#a8b8c8"),{p:[i,.92,0],s:[.5,2.1,.9]}),n.add(Ot(.07,.12,4),"#7fa0b8",{p:[i,.7,0],s:[.5,1,1]}),n.bar([i,1.08,0],[i,1.2,0],.008,"#d8c08a",{seg:4})})},{v:1,oval:[.8,.3]});E("deco","easel","Gi\xE1 v\u1EBD",.4,(n,t)=>{for(let i of[-.25,.25])n.bar([i*.4,1.3,0],[i*1.4,0,.15],.025,Nt);n.bar([0,1.25,0],[0,0,-.35],.025,Nt),n.push([0,.85,.12],[-.12,0,0]),N(n,.75,.6,.04,"#fffdf5",[0,0,0]);let e=tt(t,["#8fd0ff","#6fae3c","#ffd23f"],["#ffb08a","#3a6fa0","#ff6a4a"]);n.box(.67,.3,.01,e[0],{p:[0,.11,.025]}),n.box(.67,.22,.01,e[1],{p:[0,-.15,.025]}),n.add(new Hi(.08,14),e[2],{p:[.16,.12,.035]}),n.pop()},{v:2});E("deco","piano","\u0110\xE0n piano",.6,(n,t)=>{let e=tt(t,"#1f2330","#f4f1ec","#6b3a24");n.add(sn([[-.55,-.45],[.55,-.45],[.55,.1],[.2,.3],[-.1,.75],[-.55,.75]],.22),e,{p:[0,.5,0],r:[-It,0,0]}),n.push([-.55,.74,-.1],[0,0,.7]),n.add(sn([[0,-.45],[1.05,-.45],[1.05,.1],[.7,.3],[.4,.7],[0,.7]],.03),e,{r:[-It,0,0]}),n.pop(),n.box(1,.05,.18,"#ffffff",{p:[0,.6,.5]}),F(7,i=>n.box(.05,.04,.1,"#1f2330",{p:[i*.14-.42,.64,.46]}));for(let[i,s]of[[-.45,.35],[.45,.35],[-.4,-.6]])n.cyl(.035,.03,.5,e,{p:[i,.25,s],seg:8});N(n,.55,.08,.24,"#3a2a20",[0,.34,.85]);for(let i of[-.22,.22])n.cyl(.02,.02,.32,"#3a2a20",{p:[i,.16,.85],seg:5})},{v:3});E("deco","kite","Di\u1EC1u",.5,(n,t)=>{let e=tt(t,["#e2463a","#ffd34f"],["#3f8fc4","#ffffff"],["#8a63d2","#ff9fc0"],["#4fb08a","#ffb42e"]);n.push([0,0,0],[-.5,0,.15]),n.add(sn([[0,.75],[.5,.1],[0,0]],.02),e[0]),n.add(sn([[0,.75],[0,0],[-.5,.1]],.02),e[1]),n.add(sn([[0,.02],[.5,.1],[0,-.8]],.02),e[1]),n.add(sn([[0,.02],[0,-.8],[-.5,.1]],.02),e[0]),F(5,i=>n.box(.16,.07,.02,e[i%2],{p:[Math.sin(i*1.3)*.1,-.95-i*.2,0],r:[0,0,i],sway0:.08*i})),n.pop()},{float:.3,lift:3,water:!0});E("deco","bookcase","K\u1EC7 s\xE1ch ngo\xE0i tr\u1EDDi",.4,(n,t)=>{n.cyl(.06,.07,.8,Nt,{p:[0,.3,0],seg:8}),N(n,.85,.75,.4,tt(t,"#3f7fb5","#c94b5a","#4f9070"),[0,1,0]),n.box(.72,.62,.02,"#fff0d0",{p:[0,1,.2],glow:1});for(let i=0;i<2;i++)F(8,s=>n.box(.07,.2+s%3*.03,.06,Fi[(s+i*2)%5],{p:[s*.085-.3,.82+i*.31,.215]}));let e=Ui(n,.95,.45,.2,1.38,Te,.06);hs(n,e,.95,1.38,nn)},{v:3});E("deco","waterwheel","Gu\u1ED3ng n\u01B0\u1EDBc",.9,(n,t)=>{for(let e of[-.35,.35])for(let i of[-1,1])n.bar([0,1.05,e],[i*.5,-.4,e],.055,Nt);n.bar([0,1.05,-.42],[0,1.05,.42],.06,Ti)},{v:1,water:!0,part:{off:[0,1.05,0],sp:.8,f:n=>{for(let t of[-.22,.22])n.add(de(.85,.045,6,28),Te,{p:[0,0,t]}),F(4,(e,i)=>n.bar([Math.cos(i/2)*.85,Math.sin(i/2)*.85,t],[-Math.cos(i/2)*.85,-Math.sin(i/2)*.85,t],.03,Nt));F(12,(t,e)=>n.box(.2,.04,.46,nn,{p:[Math.cos(e)*.88,Math.sin(e)*.88,0],r:[0,0,e]}))}}});E("deco","lampstring","D\xE2y \u0111\xE8n trang tr\xED",.8,(n,t)=>{for(let i of[-1,1])n.cyl(.035,.045,2.2,Nt,{p:[i*1.2,.9,0],seg:7});let e=i=>1.95-Math.sin(i*rt)*.35;F(12,i=>{n.bar([i/12*2.4-1.2,e(i/12),0],[(i+1)/12*2.4-1.2,e((i+1)/12),0],.01,"#4a3a30",{seg:4}),i&&n.ball(.065,t%2?["#ff6a5a","#ffd24d","#5fe08a","#5fb8ff"][i%4]:"#ffd98a",{p:[i/12*2.4-1.2,e(i/12)-.08,0],det:1,glow:6})})},{v:2,oval:[1.3,.2],light:[0,1.5,.2]});E("fun","ferris","V\xF2ng quay m\u1EB7t tr\u1EDDi",1.7,(n,t)=>{jn(n,2.4,1.3,"#b8b4b8");for(let e of[-.45,.45])for(let i of[-1,1])n.bar([0,2.7,e],[i*1,.1,e],.08,tt(t,"#e8ecf4","#ffd34f"));n.bar([0,2.7,-.55],[0,2.7,.55],.1,ue),N(n,.7,.5,.5,we,[.75,.4,.75])},{v:2,oval:[1.5,.8],light:[0,2.7,1],part:{off:[0,2.7,0],sp:.35,f:n=>{for(let t of[-.28,.28]){for(let e of[2,1.2])n.add(de(e,.035,6,40),e>1.5?"#ff7a8a":"#ffffff",{p:[0,0,t]});F(10,(e,i)=>n.bar([0,0,t],[Math.cos(i)*2,Math.sin(i)*2,t],.02,"#ffffff",{seg:5})),F(20,(e,i)=>n.ball(.045,["#ffd24d","#7fe0ff","#ff9fc0"][e%3],{p:[Math.cos(i)*2,Math.sin(i)*2,t+Math.sign(t)*.05],det:1,glow:6}))}F(10,(t,e)=>n.add(Q(.25,14,10),["#ff6a5a","#ffd24d","#5fc88a","#5fa8ff","#c98aff"][t%5],{p:[Math.cos(e)*2,Math.sin(e)*2,0]})),n.ball(.22,Me,{det:2,s:[1,1,1.6]})}}});E("fun","carousel","V\xF2ng ng\u1EF1a g\u1ED7",1.4,(n,t)=>{Rs(n,1.4,"#d8cec8"),n.cyl(1.3,1.3,.1,"#ffd9a0",{p:[0,.18,0],seg:30}),n.cyl(.28,.28,1.8,xn,{p:[0,1,0],seg:16}),F(12,(e,i)=>n.add(new $n(1.45,.75,3,1,!1,i,rt/6),e%2?xn:tt(t,we,Ve,"#d05a98","#4fb08a"),{p:[0,2.25,0]})),F(12,(e,i)=>n.ball(.05,"#ffe08a",{p:[Math.cos(i)*1.4,1.86,Math.sin(i)*1.4],det:1,glow:6})),n.ball(.12,Me,{p:[0,2.68,0],det:2})},{light:[0,1.4,1.3],part:{off:[0,.22,0],ax:"y",sp:.7,f:n=>F(6,(t,e)=>{n.push([Math.cos(e)*.92,t%2*.16,Math.sin(e)*.92],[0,-e,0]),n.cyl(.02,.02,1.65,Me,{p:[0,.8-t%2*.16,0],seg:6});let i=["#ffffff","#ffc4c9","#c8e0ff"][t%3];n.push([0,.1,0],[0,0,0],.9),Hn(n,i,{l:.3,r:.1,y:.42,lr:.025}),n.add(Xt(.06,.16),i,{p:[0,.58,.24],r:[.5,0,0]}),n.add(Xt(.055,.1),i,{p:[0,.68,.35],r:[1.3,0,0]}),n.box(.16,.06,.2,["#e2463a","#8a63d2","#ffb42e"][t%3],{p:[0,.55,0]}),n.pop(),n.pop()})}});E("fun","slide","C\u1EA7u tr\u01B0\u1EE3t",.9,(n,t)=>{let e=tt(t,we,Ve,"#ffb42e","#4fb08a");for(let s of[-.75,-.25])for(let r of[-.25,.25])n.cyl(.04,.04,1.4,"#f4f1ec",{p:[s,.6,r],seg:7});N(n,.6,.07,.6,nn,[-.5,1.1,0]);let i=[-.22,1.13];F(8,s=>{let r=(s+1)/8,a=[-.22+r*1.3,1.13-Math.sin(Math.min(1,r*1.12)*It)*1],o=[(i[0]+a[0])/2,(i[1]+a[1])/2],l=Math.hypot(a[0]-i[0],a[1]-i[1]);n.box(l*1.1,.04,.46,e,{p:[...o,0],r:[0,0,Math.atan2(a[1]-i[1],a[0]-i[0])]});for(let c of[-1,1])n.box(l*1.1,.14,.04,e,{p:[o[0],o[1]+.06,c*.24],r:[0,0,Math.atan2(a[1]-i[1],a[0]-i[0])]});i=a}),F(5,s=>n.bar([-.85-(4-s)*.04,.2+s*.2,-.2],[-.85-(4-s)*.04,.2+s*.2,.2],.02,"#ffd34f"));for(let s of[-.2,.2])n.bar([-1.05,0,s],[-.8,1.45,s],.025,"#ffd34f")},{oval:[1.05,.4]});E("fun","seesaw","B\u1EADp b\xEAnh",.8,(n,t)=>{n.add(Ot(.24,.42,4),ue,{p:[0,.18,0],r:[0,rt/4,0]}),n.push([0,.42,0],[0,0,.16]),N(n,1.9,.07,.24,tt(t,"#ffb42e","#4fb08a","#ff8f9c",Ve),[0,0,0]);for(let e of[-1,1])n.bar([e*.62,.02,-.12],[e*.62,.24,-.12],.02,ue),n.bar([e*.62,.02,.12],[e*.62,.24,.12],.02,ue),n.bar([e*.62,.24,-.14],[e*.62,.24,.14],.024,we);n.pop()},{oval:[1,.25]});E("fun","sandbox","H\u1ED1 c\xE1t",.8,(n,t)=>{n.cyl(.74,.74,.5,"#f0d49a",{p:[0,-.13,0],seg:6}),F(6,(e,i)=>{let s=i+rt/3;n.bar([Math.sin(i)*.78,.1,Math.cos(i)*.78],[Math.sin(s)*.78,.1,Math.cos(s)*.78],.07,["#e2463a","#ffb42e","#4fb08a","#3f8fc4","#ff9fc0","#8a63d2"][e],{square:!0})}),n.cyl(.09,.13,.2,"#e8c888",{p:[-.25,.2,0],seg:12}),n.cyl(.06,.09,.16,"#e8c888",{p:[-.25,.38,0],seg:12}),n.cyl(.09,.13,.2,"#e8c888",{p:[0,.2,-.2],seg:12}),n.cyl(.1,.08,.15,we,{p:[.3,.2,.15],seg:12}),n.add(Q(.07,8,5),Ve,{p:[.1,.14,.35],s:[.8,.3,1.2]}),n.bar([.1,.16,.28],[.02,.3,.1],.014,Ve)},{v:1});E("fun","trampoline","B\u1EA1t nh\xFAn",.7,(n,t)=>{F(6,(e,i)=>n.cyl(.025,.025,.4,ue,{p:[Math.cos(i)*.62,.18,Math.sin(i)*.62],seg:6})),n.add(de(.66,.06,8,28),tt(t,Ve,we,"#4fb08a"),{p:[0,.38,0],r:[It,0,0]}),n.cyl(.62,.62,.02,"#2a3044",{p:[0,.38,0],seg:28})},{v:3});E("fun","goal","Khung th\xE0nh",.8,(n,t)=>{for(let e of[-1,1])n.cyl(.035,.035,1,"#ffffff",{p:[e*.8,.45,.25],seg:7}),n.bar([e*.8,.93,.25],[e*.8,0,-.35],.02,"#ffffff");n.bar([-.8,.95,.25],[.8,.95,.25],.035,"#ffffff"),F(9,e=>n.bar([e*.2-.8,.93,.24],[e*.2-.8,0,-.34],.006,"#e8ecf4",{seg:4})),F(5,e=>{let i=e/5;n.bar([-.8,.93*(1-i),.25-i*.6],[.8,.93*(1-i),.25-i*.6],.006,"#e8ecf4",{seg:4})}),n.ball(.13,"#ffffff",{p:[.25,.12,.6],det:2}),F(5,(e,i)=>n.ball(.04,"#22242e",{p:[.25+Math.cos(i)*.1,.14+Math.sin(i)*.08,.68],det:1}))},{v:1,oval:[.9,.45]});E("fun","hoop","C\u1ED9t b\xF3ng r\u1ED5",.4,(n,t)=>{N(n,.5,.16,.5,ue,[0,.04,-.3]),n.cyl(.045,.055,1.9,ue,{p:[0,.95,-.3],seg:8}),n.bar([0,1.8,-.3],[0,1.95,0],.035,ue),N(n,.95,.62,.05,"#ffffff",[0,2.05,.02]),n.box(.38,.28,.01,we,{p:[0,1.98,.05]}),n.box(.31,.21,.012,"#ffffff",{p:[0,1.98,.052]}),n.add(de(.17,.018,6,18),"#ff7a2e",{p:[0,1.82,.24],r:[It,0,0]}),F(8,(e,i)=>n.bar([Math.cos(i)*.17,1.82,.24+Math.sin(i)*.17],[Math.cos(i)*.1,1.6,.24+Math.sin(i)*.1],.006,"#ffffff",{seg:4})),n.ball(.12,"#e8762a",{p:[.42,.11,.3],det:2})},{v:1});E("fun","circus","R\u1EA1p xi\u1EBFc",1.7,(n,t)=>{let e=tt(t,we,Ve,"#8a63d2","#4fb08a");Rs(n,1.55,"#b8a888"),F(16,(i,s)=>{n.add(new ee(1.5,1.5,1,2,1,!0,s,rt/8),i%2?xn:e,{p:[0,.62,0]}),n.add(new ee(.12,1.65,1.25,2,1,!0,s,rt/8),i%2?xn:e,{p:[0,1.72,0]})}),n.add(Ot(.16,.3,12),Me,{p:[0,2.45,0]}),n.cyl(.015,.015,.7,ue,{p:[0,2.7,0],seg:5}),n.box(.4,.22,.015,Me,{p:[.2,2.95,0]}),n.add(sn([[-.4,0],[.4,0],[0,.9]],.06),"#3a1f28",{p:[0,.12,1.48]}),F(16,(i,s)=>n.ball(.05,"#ffe08a",{p:[Math.sin(s)*1.62,1.08,Math.cos(s)*1.62],det:1,glow:6}))},{light:[0,1,2.1]});E("fun","stage","S\xE2n kh\u1EA5u",1.4,(n,t)=>{N(n,2.6,.9,1.6,"#3a3044",[0,-.05,0]),n.box(2.5,.04,1.5,nn,{p:[0,.41,0]});for(let e of[-1,1])N(n,.1,2,.1,ue,[e*1.2,1.35,-.6]),N(n,.35,.75,.32,"#22242e",[e*1,.8,.45]),Nn(n,.12,.02,"#5a6072",[e*1,.95,.62]),Nn(n,.09,.02,"#5a6072",[e*1,.65,.62]);N(n,2.6,.12,.14,ue,[0,2.35,-.6]),n.box(2.3,1.7,.04,tt(t,"#8a2f4a","#2f3f8a","#2f6a5a"),{p:[0,1.4,-.68]}),F(5,e=>n.ball(.085,["#ff5a8a","#5fd0ff","#ffd24d","#8aff9a","#c98aff"][e],{p:[e*.5-1,2.22,-.5],det:2,glow:7})),n.cyl(.012,.012,.7,"#c8ced8",{p:[0,.77,.3],seg:5}),n.ball(.045,"#22242e",{p:[0,1.14,.31],det:1})},{v:3,oval:[1.45,.95],light:[0,1.6,.5]});E("fun","pool","H\u1ED3 b\u01A1i",1.5,(n,t)=>{n.add(oe(2.9,.6,1.8,.05),"#e8dcc8",{p:[0,-.2,0],top:"#f6eee0"}),n.box(2.4,.02,1.3,"#3fc0dc",{p:[0,.105,0],glow:.5});for(let e of[-.32,.32])n.box(2.3,.01,.035,"#c8f4ff",{p:[0,.12,e],glow:.4});for(let e of[-.12,.12])n.add(de(.14,.02,6,14,rt),"#d5dae6",{p:[1.22,.12,e]});n.push([-.5,.16,.2]),F(8,e=>n.add(new ii(.2,.065,8,6,rt/4),e%2?"#ffffff":tt(t,"#ff5a6a","#ffb42e","#5fb8ff"),{r:[It,0,e*rt/4]})),n.pop(),N(n,.7,.06,.3,"#8fc0d8",[-1.3,.4,0]),N(n,.1,.35,.25,Nl,[-1.4,.22,0])},{v:3,oval:[1.5,.95]});E("fun","chess","B\xE0n c\u1EDD",.55,(n,t)=>{n.cyl(.12,.2,.5,"#b8aca6",{p:[0,.22,0],seg:12}),N(n,.8,.07,.8,Nt,[0,.5,0]);for(let e=0;e<8;e++)for(let i=0;i<8;i++)n.box(.085,.015,.085,(e+i)%2?"#5b3a24":"#f4e4c4",{p:[e*.085-.2975,.54,i*.085-.2975]});for(let[e,i,s]of[[-2,-3,0],[1,-3,0],[2,-2,0],[-1,2,1],[0,3,1],[3,3,1]])n.cyl(.018,.032,.1,s?"#fffaf0":"#2a2530",{p:[e*.085+.04,.6,i*.085+.04],seg:8}),n.ball(.025,s?"#fffaf0":"#2a2530",{p:[e*.085+.04,.66,i*.085+.04],det:1});for(let e of[-1,1])n.cyl(.17,.15,.32,"#c3b8b4",{p:[0,.15,e*.68],seg:12})},{v:1});E("fun","target","Bia b\u1EAFn cung",.4,(n,t)=>{for(let e of[-.3,.3])n.bar([0,1.3,-.08],[e,0,.1],.03,Nt);n.bar([0,1.3,-.08],[0,0,-.45],.03,Nt),n.push([0,.85,.1],[-.12,0,0]),[["#f4f1ec",.42],["#2a2f3d",.34],["#3f8fc4",.26],["#e2463a",.18],["#ffd23f",.09]].forEach(([e,i],s)=>Nn(n,i,.06+s*.012,e,[0,0,0])),n.bar([.08,.05,.05],[.14,.1,.5],.01,Te,{seg:4}),n.box(.05,.05,.1,we,{p:[.145,.105,.5]}),n.pop()},{v:1});E("fun","bouncy","Nh\xE0 h\u01A1i",1.2,(n,t)=>{let e=tt(t,["#ff6a7a","#ffd34f","#5fb8ff"],["#8a63d2","#ff9fc0","#8fe0b0"]);N(n,1.9,.4,1.6,e[0],[0,.14,0],{q:.18});for(let i of[-.8,.8])for(let s of[-.65,.65])n.add(Xt(.17,1.1),e[1],{p:[i,.85,s]}),n.add(Ot(.24,.4,12),e[2],{p:[i,1.7,s]});for(let i of[-.8,.8])n.add(Xt(.12,1),e[2],{p:[i,.55,0],r:[It,0,0]});n.add(Xt(.12,1.3),e[2],{p:[0,.55,-.65],r:[0,0,It]}),n.add(Xt(.14,1.3),e[0],{p:[0,1.4,.65],r:[0,0,It]})},{v:2});E("fun","golf","L\u1ED7 golf mini",.7,(n,t)=>{n.add(oe(1.6,.4,.8,.15),Te,{p:[0,-.1,0]}),n.add(oe(1.48,.03,.68,.01),"#5fc06a",{p:[0,.1,0]}),n.cyl(.06,.06,.02,"#1d2230",{p:[.5,.115,0],seg:12}),n.cyl(.012,.012,.8,"#ffffff",{p:[.5,.5,0],seg:5}),n.add(sn([[0,0],[.3,.1],[0,.2]],.01),we,{p:[.5,.7,0]}),n.ball(.04,"#ffffff",{p:[-.4,.15,.1],det:1}),n.add(new ee(.16,.16,.1,14,1,!1,0,rt),"#ffb42e",{p:[.05,.12,0],r:[0,0,0],s:[1,1,1]})},{v:1,oval:[.85,.45]});E("fun","ball","B\xF3ng b\xE3i bi\u1EC3n",.25,(n,t)=>{F(6,(e,i)=>n.add(new cn(.24,5,12,i,rt/3+.01),e%2?"#ffffff":[we,"#ffd34f",Ve][(e/2+t)%3],{p:[0,.23,0],r:[.4,0,.3]}))},{v:3,water:!0,bob:!0});E("fest","lion","\u0110\u1EA7u l\xE2n",.5,(n,t)=>{let e=tt(t,we,"#ffb42e","#4fb08a","#ff7fb0");n.add(Q(.42),e,{p:[0,.62,0],s:[1.1,.9,1]});for(let i of[-1,1])n.ball(.13,"#ffffff",{p:[i*.2,.78,.32],det:2}),n.ball(.07,"#1d2230",{p:[i*.2,.78,.43],det:1}),n.add(Ot(.09,.24,8),Me,{p:[i*.36,1,-.05],r:[0,0,-i*.5]}),n.add(de(.15,.03,5,14),Me,{p:[i*.2,.78,.36]});n.box(.62,.1,.3,"#ffffff",{p:[0,.48,.34]}),n.box(.66,.08,.34,e,{p:[0,.36,.36]}),n.add(Ot(.07,.2,8),Me,{p:[0,1.08,.1]}),F(11,i=>n.ball(.05,"#fff6ea",{p:[i*.075-.375,.55,.5-Math.abs(i-5)*.025],det:1})),n.add(Xt(.3,.5),Me,{p:[0,.42,-.6],r:[It,0,0]}),F(4,i=>n.add(de(.31,.03,5,20),e,{p:[0,.42,-.4-i*.16]}));for(let i of[-1,1])for(let s of[-.75,-.1])n.cyl(.07,.08,.3,"#ffe08a",{p:[i*.17,.12,s],seg:8})});E("fest","neu","C\xE2y n\xEAu ng\xE0y T\u1EBFt",.4,(n,t)=>{Ke(n,[[0,-.1,0],[.02,1.4,0],[.12,2.7,0],[.4,3.6,0],[.75,3.9,0]],.05,.02,"#94c04c",{sw:.1}),F(7,e=>n.add(Q(.18,6,4),"#5f9f36",{p:[.35+e*.07,3.55+e%3*.12,(e%2-.5)*.24],s:[1.1,.1,.3],r:[0,e,.3],sway0:.1})),n.box(.2,.9,.02,"#e2382c",{p:[.55,3.2,0],sway:-.08,sway0:.1}),n.ball(.12,"#e2382c",{p:[.76,3.65,0],det:2,glow:3}),F(4,(e,i)=>n.box(.1,.1,.02,Me,{p:[Math.cos(i)*.12+.1,2.4-e*.18,.06]}))},{v:1,light:[.7,3.5,.1]});E("fest","banhchung","B\xE1nh ch\u01B0ng, d\u01B0a h\u1EA5u",.45,(n,t)=>{N(n,1,.1,.7,"#b8321f",[0,.26,0]);for(let i of[-.4,.4])for(let s of[-.25,.25])N(n,.07,.26,.07,"#8a2618",[i,.1,s]);let e=(i,s,r,a)=>{n.push([i,s,r],[0,a,0]),N(n,.27,.13,.27,"#3f7a34",[0,0,0]),n.box(.28,.135,.03,"#e8d8a0"),n.box(.03,.135,.28,"#e8d8a0"),n.pop()};e(-.28,.38,-.08,0),e(-.02,.38,-.1,.1),e(-.15,.51,-.08,.3),n.ball(.17,"#3f8a3a",{p:[.32,.47,0],det:2}),n.box(.16,.16,.01,"#e2382c",{p:[.32,.47,.17],r:[0,0,.785]});for(let i of[-.3,.1])n.cyl(.03,.04,.16,"#e2382c",{p:[i,.39,.22],seg:8,glow:1})},{v:1});E("fest","fruit","M\xE2m ng\u0169 qu\u1EA3",.35,(n,t)=>{n.cyl(.14,.22,.28,Me,{p:[0,.12,0],seg:16}),n.cyl(.4,.3,.08,"#c9a24a",{p:[0,.28,0],seg:22}),F(6,(e,i)=>n.add(de(.18,.045,6,8,1.9),"#9ccc3a",{p:[Math.cos(i)*.1,.4,Math.sin(i)*.1-.05],r:[0,-i,.8]})),F(7,(e,i)=>n.ball(.095,["#ff9a1f","#e8364a","#ffd23f"][e%3],{p:[Math.cos(i)*.24,.4,Math.sin(i)*.24],det:2})),n.ball(.15,"#e8c03a",{p:[0,.56,0],det:2}),n.add(Q(.1,10,8),"#e85a8a",{p:[.13,.56,.12],s:[.8,1.3,.8]})},{v:1});E("fest","cracker","D\xE2y ph\xE1o \u0111\u1ECF",.3,(n,t)=>{n.cyl(.04,.05,1.9,Nt,{p:[0,.8,0],seg:7}),n.bar([0,1.65,0],[.42,1.65,0],.03,Nt),F(9,e=>{for(let i of[-1,1])n.add(new ee(.04,.04,.16,8),"#e2382c",{p:[.38+i*.07,1.5-e*.13,0],r:[0,0,i*.7]})}),n.cyl(.05,.05,.1,Me,{p:[.38,1.6,0],seg:8}),n.cyl(.015,.05,.2,Me,{p:[.38,.28,0],seg:8})},{v:1});E("fest","starlan","\u0110\xE8n \xF4ng sao",.35,(n,t)=>{n.bar([0,-.1,0],[0,1.3,0],.025,"#c9a24a"),n.add(oo(.46,.2,5,.08),tt(t,"#ff4a3a","#ffb42e","#4fc0ff","#8ae05a"),{p:[0,1.55,-.04],glow:3}),n.add(de(.47,.02,5,32),Me,{p:[0,1.55,0]}),n.add(oo(.2,.09,5,.1),"#fff0a0",{p:[0,1.55,-.05],glow:4})},{light:[0,1.5,.3]});E("fest","jack","B\xED ng\xF4 ma qu\xE1i",.35,(n,t)=>{F(8,(e,i)=>n.add(Q(.24,12,10),"#ee7a22",{p:[Math.cos(i)*.13,.27,Math.sin(i)*.13],s:[.75,1,.75],top:"#ff9c3f"})),n.cyl(.03,.05,.16,"#5f8f35",{p:[0,.56,0],r:[0,0,.2],seg:6});for(let e of[-1,1])n.add(sn([[-.06,0],[.06,0],[0,.1]],.03),"#ffd23f",{p:[e*.12,.32,.28],glow:6});n.add(sn([[-.17,.05],[-.09,.02],[-.05,.06],[0,.01],[.05,.06],[.09,.02],[.17,.05],[.08,-.07],[-.08,-.07]],.03),"#ffd23f",{p:[0,.2,.29],glow:6})},{v:1,light:[0,.5,.6]});E("fest","ghost","Con ma nh\u1ECF",.3,(n,t)=>{n.add(Xt(.24,.3),"#fbfbff",{p:[0,.48,0],glow:.6}),F(6,(e,i)=>n.ball(.1,"#fbfbff",{p:[Math.cos(i)*.15,.17,Math.sin(i)*.15],det:2,glow:.6})),Pe(n,0,.62,.22,.08,.04),n.add(Q(.045,8,6),"#1d2230",{p:[0,.49,.235],s:[1,1.3,.4]});for(let e of[-1,1])n.ball(.03,"#ffb7c5",{p:[e*.14,.54,.19],det:1}),n.add(Xt(.06,.1),"#fbfbff",{p:[e*.26,.48,.06],r:[0,0,e*1],glow:.6})},{v:1,float:.12,lift:.2,water:!0});E("fest","ginger","Nh\xE0 b\xE1nh g\u1EEBng",.9,(n,t)=>{jn(n,1.6,1.4,"#fff6f0"),N(n,1.3,.85,1.1,"#b8703a",[0,.55,0]);let e=Ui(n,1.3,1.1,.7,.97,"#8a4a24",.16);hs(n,e,1.3,.97,"#b8703a");for(let i of[-1,1])F(8,s=>n.ball(.065,["#ff5a6a","#ffd34f","#5fd08a","#ffffff"][s%4],{p:[s*.2-.7,1.12,i*.72],det:1}));F(9,i=>n.ball(.06,"#ffffff",{p:[i*.2-.8,1.76,0],det:1})),Dn(n,0,.12,.56,.34,.62,"#e2463a");for(let i of[-.42,.42])Gn(n,i,.62,.56,.2,.22),n.add(Xt(.035,.7),"#ffffff",{p:[i*1.75,.4,.62]}),F(4,s=>n.add(de(.036,.015,4,10),we,{p:[i*1.75,.12+s*.17,.62],r:[It+.5,0,0]}))},{v:1,light:[0,.8,1.2]});E("fest","candy","K\u1EB9o g\u1EADy",.3,(n,t)=>{let e=tt(t,"#e2382c","#3fa85a","#ff7fb0"),i=[[0,-.1,0],[0,.3,0],[0,.7,0],[0,1.1,0]];for(let s=0;s<=6;s++){let r=rt-s/6*rt;i.push([.22+Math.cos(r)*.22,1.15+Math.sin(r)*.24,0])}for(let s=1;s<i.length;s++){let r=s<4?4:1;for(let a=0;a<r;a++){let o=l=>i[s-1].map((c,h)=>ne(c,i[s][h],l));n.bar(o(a/r),o((a+1)/r),.075,(a+s)%2?e:"#ffffff",{seg:10})}}n.ball(.074,"#ffffff",{p:i[i.length-1],det:2})},{v:3});E("fest","sleigh","Xe tr\u01B0\u1EE3t tuy\u1EBFt",.8,(n,t)=>{let e=tt(t,"#c8281f","#2f7a4a");for(let i of[-.3,.3]){n.bar([-.7,.06,i],[.6,.06,i],.03,Me),n.add(de(.18,.03,6,12,2.2),Me,{p:[.6,.24,i],r:[0,0,-It]});for(let s of[-.4,.25])n.bar([s,.06,i],[s,.28,i],.025,Me)}n.add(sn([[-.75,0],[.55,0],[.75,.32],[.45,.18],[-.2,.2],[-.5,.75],[-.85,.8]],.62),e,{p:[0,.26,-.31]}),n.box(.4,.1,.54,"#fff6ea",{p:[-.3,.5,0]}),n.ball(.32,"#a8713f",{p:[-.62,.95,0],det:2});for(let[i,s,r,a]of[[-.5,1.22,.1,"#5fb8ff"],[-.75,1.2,-.1,"#ffd24d"]])N(n,.2,.2,.2,a,[i,s,r])},{v:2,oval:[.95,.4]});E("fest","reindeer","Tu\u1EA7n l\u1ED9c",.4,(n,t)=>{Hn(n,"#a8713f",{l:.42,r:.15,y:.5,lr:.035,belly:"#e8cfa8"}),n.add(Xt(.075,.24),"#a8713f",{p:[0,.74,.32],r:[.5,0,0]}),n.add(Q(.12),"#b98253",{p:[0,.94,.44],s:[.9,.85,1.3]}),n.ball(.045,"#ff3a3a",{p:[0,.93,.6],det:1,glow:5}),Pe(n,0,.99,.52,.07,.018);for(let e of[-1,1])n.bar([e*.06,1.02,.4],[e*.2,1.28,.34],.018,"#7a5434"),n.bar([e*.14,1.17,.37],[e*.26,1.18,.42],.014,"#7a5434"),n.bar([e*.2,1.28,.34],[e*.16,1.42,.36],.014,"#7a5434");n.add(de(.11,.025,5,16),"#e2382c",{p:[0,.72,.3],r:[1.1,0,0]})},{...Ge,v:1});E("fest","cake","B\xE1nh sinh nh\u1EADt",.55,(n,t)=>{let e=tt(t,"#ffb3c7","#fff0dc","#8a5a3a","#b8e0f5");n.cyl(.6,.6,.06,"#ffffff",{p:[0,.05,0],seg:28}),F(3,i=>{let s=.5-i*.14;n.cyl(s,s,.3,i%2?"#ffffff":e,{p:[0,.22+i*.3,0],seg:26}),F(Math.round(s*24),(r,a)=>n.ball(.045,i%2?e:"#ffffff",{p:[Math.cos(a)*s,.37+i*.3,Math.sin(a)*s],det:1}))}),F(5,(i,s)=>{n.cyl(.018,.018,.18,Fi[i],{p:[Math.cos(s)*.12,1.06,Math.sin(s)*.12],seg:6}),n.add(Ot(.022,.07,6),"#ffd24d",{p:[Math.cos(s)*.12,1.19,Math.sin(s)*.12],glow:7})})},{light:[0,1.4,0]});E("fest","heartarch","C\u1ED5ng c\u01B0\u1EDBi",.9,(n,t)=>{let e=Ht(t+2),i=tt(t,["#ffc4d5","#ffffff"],["#ffffff","#ffe8b0"],["#d5b8ff","#ffffff"]);for(let s of[-1,1])N(n,.08,2.1,.08,"#ffffff",[s*.8,.85,0]);N(n,1.8,.08,.08,"#ffffff",[0,1.9,0]),F(44,s=>{let r=s/43,a=r<.3?-.8:r>.7?.8:(r-.5)*4,o=r<.3?.2+r/.3*1.7:r>.7?.2+(1-r)/.3*1.7:1.92;n.ball(.09+e()*.06,s%4===0?"#7db548":i[s%2],{p:[a+(e()-.5)*.14,o+(e()-.5)*.12,(e()-.5)*.2],det:1})}),n.add(Lm(.6,.06),"#ff5a7a",{p:[0,1.5,0],glow:1.5});for(let s of[-1,1])n.box(.3,1.4,.02,"#fffafc",{p:[s*.62,1.15,-.06],r:[0,0,s*.12],sway:-.05,sway0:.05})},{v:3});E("fest","fwbox","D\xE0n ph\xE1o hoa",.4,(n,t)=>{N(n,.7,.3,.5,we,[0,.15,0]),n.box(.72,.06,.52,Me,{p:[0,.2,0]});for(let e=0;e<4;e++)for(let i=0;i<2;i++)n.cyl(.06,.06,.3,Fi[(e+i)%5],{p:[e*.16-.24,.4,i*.2-.1],seg:9}),n.add(Ot(.07,.12,9),["#ffd34f","#5fb8ff"][(e+i)%2],{p:[e*.16-.24,.6,i*.2-.1]})},{v:1,spark:!0});E("fest","skylan","\u0110\xE8n tr\u1EDDi",.3,(n,t)=>{let e=tt(t,"#ffb84a","#ff8f5a","#ffd98a");n.cyl(.24,.17,.5,e,{p:[0,0,0],seg:16,glow:3.5,top:"#fff0c8"}),n.add(tr(.24),e,{p:[0,.25,0],s:[1,.5,1],glow:2.5}),n.ball(.05,"#fff2a8",{p:[0,-.26,0],det:1,glow:8})},{v:3,float:.35,lift:2.8,water:!0,light:[0,0,0]});E("nature","iceberg","T\u1EA3ng b\u0103ng",1,(n,t)=>{Vn(n,t*5+4,0,.25,0,[1,1,.8],"#cfe8f8","#ffffff"),Vn(n,t+33,.75,0,.3,[.45,.5,.4],"#bfe0f5","#ffffff"),Vn(n,t+44,-.7,.05,-.1,[.5,.7,.45],"#d8eefa","#ffffff")},{water:!0,bob:!0});E("nature","volcano","N\xFAi l\u1EEDa nh\u1ECF",1.6,(n,t)=>{let e=Ht(4),i=new Ws([[1.75,-.4],[1.35,.3],[.85,1.3],[.5,2.1],[.4,2.15],[.3,1.9]].map(r=>new lt(...r)),16),s=i.attributes.position;for(let r=0;r<s.count;r++){let a=.92+r*7919%17/17*.16;s.setX(r,s.getX(r)*a),s.setZ(r,s.getZ(r)*a)}i.computeVertexNormals(),n.add(i,"#5a4a4c",{top:"#7a5f58"}),n.cyl(.4,.4,.05,"#ff6a1f",{p:[0,2,0],seg:16,glow:5}),F(5,(r,a)=>{let o=[Math.cos(a)*.45,2.12,Math.sin(a)*.45];for(let l=1;l<5;l++){let c=.45+l*.2,h=[Math.cos(a+(e()-.5)*.3)*c,2.12-l*.42,Math.sin(a+(e()-.5)*.3)*c];n.bar(o,h,.09-l*.012,"#ff7a1f",{glow:4}),o=h}})},{v:1,water:!0,smoke:[0,2.3,0],light:[0,2.8,0]});E("nature","geyser","Su\u1ED1i n\u01B0\u1EDBc n\xF3ng",.8,(n,t)=>{F(11,(e,i)=>Vn(n,e+3,Math.cos(i)*.65,.02,Math.sin(i)*.65,[.22,.2,.2],e%2?"#b8a596":"#a08f88",null)),n.cyl(.6,.6,.06,"#6fd8d0",{p:[0,.06,0],seg:22,glow:.5}),n.cyl(.3,.3,.062,"#a8f0e8",{p:[0,.062,0],seg:18,glow:.5})},{v:1,spray:[0,.15,0],smoke:[0,.3,0]});E("nature","cave","Hang \u0111\xE1",1.4,(n,t)=>{F(9,e=>{let i=e/8*rt;Vn(n,e+21,Math.cos(i)*.95,Math.sin(i)*1.15-.05,.3,[.5,.46,.5],e%2?"#a08f88":"#8f7f7a",e>2&&e<6?"#7dac48":null)}),Vn(n,41,0,.6,-.5,[1.35,1.2,.8],"#8f7f7a"),n.add(new Hi(.85,22),"#1a1620",{p:[0,.35,.32]}),n.ball(.05,"#ffd24d",{p:[-.2,.5,.36],det:1,glow:5}),n.ball(.05,"#ffd24d",{p:[.02,.5,.36],det:1,glow:5})},{v:1});E("nature","stones","V\xF2ng \u0111\xE1 c\u1ED5",1.4,(n,t)=>{F(8,(e,i)=>{if(n.push([Math.cos(i)*1.15,0,Math.sin(i)*1.15],[0,-i,0]),N(n,.28,1.7,.48,e%2?"#a89c98":"#978c8c",[0,.6,0],{var:.06}),n.pop(),e%2===0){let s=i+rt/8;n.push([Math.cos(s)*1.08,1.52,Math.sin(s)*1.08],[0,-s,0]),N(n,.32,.22,1.25,"#b8aca6",[0,0,0]),n.pop()}})},{v:1});E("nature","totem","T\u01B0\u1EE3ng \u0111\u1EA3o Ph\u1EE5c Sinh",.5,(n,t)=>{N(n,.6,1.9,.5,"#8f8789",[0,.7,0],{q:.12,top:"#b0a8a4"}),N(n,.66,.16,.3,"#9a9290",[0,1.35,.2]),N(n,.16,.5,.22,"#a39b98",[0,1.1,.32]),N(n,.34,.08,.12,"#7a7274",[0,.72,.26]);for(let e of[-1,1])N(n,.1,.5,.2,"#9a9290",[e*.33,1.1,0]),n.box(.14,.08,.04,"#4a4448",{p:[e*.17,1.24,.25]})},{v:1});E("nature","fossil","X\u01B0\u01A1ng kh\u1EE7ng long",.9,(n,t)=>{let e="#f0e6d0";Ke(n,[[-1.1,.15,0],[-.6,.4,0],[0,.62,0],[.5,.55,0],[.85,.8,0]],.045,.06,e),F(6,i=>{let s=i*.17-.4;for(let r of[-1,1])Ke(n,[[s,.58,0],[s,.5,r*.28],[s,.12,r*.3]],.028,.018,e)}),n.add(Q(.2),e,{p:[1,.88,0],s:[1.4,.8,.8]}),n.ball(.055,"#3a3038",{p:[.98,.94,.14],det:1}),F(5,i=>n.add(Ot(.02,.07,4),"#ffffff",{p:[1.02+i*.05,.73,.1],r:[rt,0,0]}))},{v:1,oval:[1.15,.4]});E("nature","seaweed","Rong bi\u1EC3n",.4,(n,t)=>{F(9,(e,i)=>{let s=.6+e%3*.25,r=Math.cos(i)*.22,a=Math.sin(i)*.22,o=tt(t,"#3f9a5a","#a8503f");Ke(n,[[r,-.5,a],[r+.08,s*.3-.3,a],[r-.08,s*.65-.2,a],[r+.05,s,a]],.045,.015,o,{sw:.14})})},{v:2,water:!0,land:!1});E("nature","lily","L\xE1 s\xFAng",.5,(n,t)=>{let e=Ht(t+3);F(8,(i,s)=>{let r=i?.28+e()*.25:0;n.add(new ee(.17,.16,.02,16,1,!1,.3,5.7),"#4fa85a",{p:[Math.cos(s)*r,.03+i*.004,Math.sin(s)*r],r:[0,s*2,0],top:"#7fcc6a"}),i%4===1&&F(6,(a,o)=>n.add(Q(.05,6,4),tt(t,"#ffffff","#ffb3d0","#d5b8ff","#ffe08a"),{p:[Math.cos(s)*r+Math.cos(o)*.05,.08,Math.sin(s)*r+Math.sin(o)*.05],s:[1,.8,1]}))})},{water:!0,land:!1});E("nature","bottle","Th\u01B0 trong chai",.3,(n,t)=>{n.push([0,.09,0],[0,.5,It-.15]),n.cyl(.09,.09,.3,"#8fd0b0",{seg:14}),n.cyl(.035,.08,.1,"#8fd0b0",{p:[0,.2,0],seg:12}),n.cyl(.04,.035,.09,"#c98f5a",{p:[0,.28,0],seg:9}),n.cyl(.05,.05,.24,"#fff3d0",{p:[0,0,.045],seg:9}),n.pop()},{v:1,water:!0,bob:!0});E("nature","wreck","X\xE1c t\xE0u \u0111\u1EAFm",1.4,(n,t)=>{n.push([0,.1,0],[.25,0,.16]);for(let e=0;e<9;e++){let i=e/8,s=i*2.6-1.3,r=Math.sin(.3+i*2.3)*.55;for(let a of[-1,1])Ke(n,[[s,-.3,0],[s,.05,a*r],[s,.65+e%3*.1,a*r*1.1]],.05,.035,e%2?"#6b4c34":"#5b3f2a");if(e<8&&e!==4)for(let a of[-1,1])for(let o of[.1,.35])(e+(o>.2?1:0))%3&&n.box(.34,.2,.05,"#7a5838",{p:[s+.16,o,a*(r*1.02+.02)],var:.1})}n.bar([-1.4,-.3,0],[1.4,-.25,0],.07,"#5b3f2a"),n.bar([.1,0,0],[.35,1.9,.1],.06,"#6b4c34"),n.bar([0,1.4,-.4],[.55,1.35,.5],.035,"#6b4c34"),n.add(sn([[0,0],[.7,-.1],[.5,-.7],[.1,-.5]],.02),"#d8ccb4",{p:[0,1.4,.1],sway0:.04}),n.pop()},{v:1,water:!0,oval:[1.5,.7]});var Au={...Ge,water:!0,land:!1,bob:!0},qi=(n,t,e,i,s,r=.06,a={})=>{for(let o of[-1,1])n.add(a.cone?Ot(r,r*2.4,a.cone):Q(r,10,8),t,{p:[o*e,i,s],...a.r?{r:[0,0,-o*a.r]}:{},...a.s?{s:a.s}:{}})};E("animal","horse","Ng\u1EF1a",.5,(n,t)=>{let e=tt(t,"#9a5f34","#f4efe6","#3a3038","#d8a868"),i=tt(t,"#3a2418","#d8d0c8","#1d1820","#fff0d8");Hn(n,e,{l:.52,r:.19,y:.62,lr:.045}),n.add(Xt(.1,.34),e,{p:[0,.95,.44],r:[.55,0,0]}),n.add(Xt(.09,.2),e,{p:[0,1.18,.66],r:[1.15,0,0]}),F(5,s=>n.ball(.06,i,{p:[0,1.28-s*.1,.46-s*.055],det:1})),qi(n,e,.06,1.33,.56,.03,{cone:5}),Pe(n,0,1.24,.62,.09,.02),Ke(n,[[0,.72,-.44],[0,.6,-.58],[0,.32,-.6]],.055,.03,i)},Ge);E("animal","buffalo","Tr\xE2u",.6,(n,t)=>{let e=tt(t,"#4a4650","#8a7a78");Hn(n,e,{l:.66,r:.28,y:.55,lr:.07}),N(n,.28,.3,.36,e,[0,.72,.6],{q:.11}),n.add(Q(.1,10,8),"#2f2b34",{p:[0,.64,.8],s:[1.1,.8,.7]}),Pe(n,0,.8,.74,.12,.024);for(let i of[-1,1])Ke(n,[[i*.12,.88,.52],[i*.36,.95,.45],[i*.42,1.12,.32]],.05,.02,"#d8d0c0");qi(n,e,.2,.78,.5,.07,{s:[1.3,.5,.7]})},{...Ge,v:2});E("animal","goat","D\xEA",.35,(n,t)=>{let e=tt(t,"#f4efe6","#a87848","#5a545c");Hn(n,e,{l:.34,r:.15,y:.38,lr:.035}),n.add(Xt(.06,.12),e,{p:[0,.56,.26],r:[.4,0,0]}),n.add(Q(.1),e,{p:[0,.7,.36],s:[.9,.95,1.25]}),n.add(Ot(.03,.12,6),"#e8e0d4",{p:[0,.56,.44],r:[rt,0,0]});for(let i of[-1,1])Ke(n,[[i*.04,.78,.32],[i*.07,.9,.24],[i*.09,.92,.12]],.022,.01,"#8a7a68");qi(n,e,.12,.72,.32,.05,{s:[1.3,.4,.7]}),Pe(n,0,.73,.43,.065,.016)},{...Ge,v:3});E("animal","deer","H\u01B0\u01A1u",.4,(n,t)=>{Hn(n,"#c98a4a",{l:.4,r:.15,y:.52,lr:.032,belly:"#fff0dc"});let e=Ht(t);if(F(9,()=>n.ball(.025,"#fff6e4",{p:[(e()<.5?-1:1)*.11,.6+e()*.05,(e()-.5)*.5],det:1})),n.add(Xt(.07,.22),"#c98a4a",{p:[0,.76,.3],r:[.4,0,0]}),n.add(Q(.11),"#d89a5a",{p:[0,.96,.4],s:[.85,.85,1.3]}),n.ball(.028,"#2a2024",{p:[0,.94,.54],det:1}),Pe(n,0,1,.47,.07,.018),t%2===0)for(let i of[-1,1])Ke(n,[[i*.05,1.04,.36],[i*.16,1.26,.3],[i*.12,1.46,.34]],.02,.012,"#8a6238"),n.bar([i*.14,1.22,.31],[i*.27,1.34,.38],.013,"#8a6238");qi(n,"#c98a4a",.13,1.04,.34,.05,{s:[1.4,.5,.6]})},{...Ge,v:2});E("animal","bear","G\u1EA5u",.5,(n,t)=>{let e=tt(t,"#7a4f30","#f4f2ee","#3a3438"),i=tt(t,"#c99a6a","#e0dcd4","#8a7460");Hn(n,e,{l:.42,r:.28,y:.42,lr:.09}),n.add(Q(.24),e,{p:[0,.74,.42]}),n.add(Q(.11),i,{p:[0,.68,.61],s:[1,.8,.9]}),n.ball(.035,"#1d1a20",{p:[0,.72,.7],det:1}),Pe(n,0,.8,.62,.1,.024),qi(n,e,.17,.93,.38,.075)},{...Ge,v:3});E("animal","lionking","S\u01B0 t\u1EED",.5,(n,t)=>{Hn(n,"#e0a850",{l:.46,r:.19,y:.42,lr:.055}),F(12,(e,i)=>n.ball(.12,"#9a5524",{p:[Math.cos(i)*.2,.74+Math.sin(i)*.2,.32],det:1,var:.08})),n.add(Q(.2),"#e8b660",{p:[0,.74,.4]}),n.add(Q(.09),"#fff0d5",{p:[0,.67,.56],s:[1.2,.8,.8]}),n.ball(.035,"#5a3024",{p:[0,.72,.63],det:1}),Pe(n,0,.8,.57,.085,.022),Ke(n,[[0,.5,-.4],[0,.62,-.62],[0,.5,-.76]],.03,.022,"#e0a850"),n.ball(.06,"#9a5524",{p:[0,.47,-.78],det:1})},{...Ge,v:1});E("animal","tiger","H\u1ED5",.5,(n,t)=>{let e=tt(t,"#f09030","#f4f2ee");Hn(n,e,{l:.48,r:.19,y:.4,lr:.055,belly:"#fff6ea"}),F(5,i=>n.add(de(.185,.018,5,16,rt),"#2a2024",{p:[0,.42,i*.13-.28],r:[0,0,0]})),n.add(Q(.2),e,{p:[0,.68,.42]}),n.add(Q(.09),"#fff6ea",{p:[0,.61,.58],s:[1.25,.8,.8]}),n.ball(.032,"#e07a7a",{p:[0,.66,.655],det:1}),Pe(n,0,.74,.59,.085,.022),qi(n,e,.14,.85,.38,.06);for(let i of[-.06,0,.06])n.box(.02,.09,.02,"#2a2024",{p:[i,.85,.5],r:[-.6,0,0]});Ke(n,[[0,.46,-.4],[0,.56,-.6],[0,.76,-.68]],.035,.03,e)},{...Ge,v:2});E("animal","elephant","Voi",.75,(n,t)=>{let e=tt(t,"#9aa2b0","#c8a8b0");Hn(n,e,{l:.55,r:.4,y:.75,lr:.13}),n.add(Q(.3),e,{p:[0,1.05,.68]}),Ke(n,[[0,.98,.92],[0,.7,1.08],[0,.4,1.08],[0,.26,1.2]],.11,.055,e);for(let i of[-1,1])n.add(Q(.28,16,10),e,{p:[i*.36,1.05,.56],s:[.85,1.05,.22],r:[0,i*.5,0]}),n.add(Ot(.04,.3,8),"#fff8e8",{p:[i*.14,.78,1],r:[2.2,0,0]});Pe(n,0,1.12,.93,.15,.028),n.bar([0,.85,-.68],[0,.5,-.76],.025,e),t%2&&n.box(.62,.04,.5,"#e2463a",{p:[0,1.15,0]})},{...Ge,v:2});E("animal","giraffe","H\u01B0\u01A1u cao c\u1ED5",.55,(n,t)=>{let e="#f0c468";Hn(n,e,{l:.42,r:.19,y:.88,lr:.045}),n.bar([0,.98,.3],[0,2,.58],.09,e),n.add(Q(.13),e,{p:[0,2.08,.68],s:[.85,.8,1.5]});let i=Ht(5);F(14,s=>n.ball(.06,"#a8602c",{p:s<7?[(i()<.5?-1:1)*.15,.85+i()*.2,(i()-.5)*.5]:[(s%2?1:-1)*.065,1.05+(s-7)*.13,.33+(s-7)*.037],det:1,s:[.6,1,1]}));for(let s of[-1,1])n.bar([s*.05,2.16,.6],[s*.06,2.32,.56],.014,e),n.ball(.03,"#6b3f1f",{p:[s*.06,2.33,.56],det:1});Pe(n,0,2.13,.72,.095,.02),qi(n,e,.13,2.14,.58,.05,{s:[1.4,.4,.6]})},{...Ge,v:1});E("animal","monkey","Kh\u1EC9",.3,(n,t)=>{let e=tt(t,"#8a5a34","#5a4a48"),i="#f0cca0";n.add(Q(.17),e,{p:[0,.22,0],s:[1,1.15,.9]}),n.add(Q(.12),i,{p:[0,.22,.08],s:[.9,1.1,.6]}),n.add(Q(.16),e,{p:[0,.52,.03]}),n.add(Q(.115),i,{p:[0,.49,.11],s:[1.05,.9,.6]}),qi(n,i,.17,.53,.02,.055),Pe(n,0,.54,.17,.05,.02);for(let s of[-1,1])n.add(Xt(.04,.18),e,{p:[s*.19,.26,.08],r:[.6,0,s*.4]}),n.add(Xt(.045,.12),e,{p:[s*.12,.06,.14],r:[1.3,0,0]});Ke(n,[[0,.12,-.15],[.1,.14,-.34],[.2,.34,-.38],[.12,.46,-.34]],.025,.02,e),n.add(de(.09,.028,5,8,1.9),"#ffd83f",{p:[.18,.34,.2],r:[0,0,1]})},{...Ge,v:2});E("animal","frog","\u1EBEch",.22,(n,t)=>{let e=tt(t,"#6fc04a","#e8963a","#4aa8d8");n.add(Q(.15),e,{p:[0,.12,0],s:[1.1,.8,1.1]}),n.add(Q(.12),"#f4f8d8",{p:[0,.09,.05],s:[1,.7,1]});for(let i of[-1,1])n.ball(.05,e,{p:[i*.08,.23,.06],det:2}),n.ball(.03,"#ffffff",{p:[i*.08,.24,.09],det:1}),n.ball(.018,"#1d2230",{p:[i*.08,.245,.112],det:1}),n.add(Xt(.04,.1),e,{p:[i*.15,.06,-.05],r:[It,0,i*.5]}),n.add(Q(.045,8,5),e,{p:[i*.12,.02,.13],s:[1,.4,1.4]})},{...Ge,v:3,water:!0,bob:!0});E("animal","turtle","R\xF9a",.35,(n,t)=>{let e=tt(t,"#8aa84a","#7ab0a0");n.add(tr(.27,18,10),tt(t,"#5a7a34","#8a6a3a"),{p:[0,.1,0],s:[1,.75,1.15],top:"#a8b85a"}),n.add(de(.27,.035,6,22),"#c9b06a",{p:[0,.1,0],r:[It,0,0],s:[1,1.15,1]}),F(6,(i,s)=>n.ball(.055,"#c8cc7a",{p:[Math.cos(s)*.15,.25,Math.sin(s)*.17],s:[1,.5,1],det:1})),n.add(Q(.09),e,{p:[0,.17,.39],s:[.9,.9,1.1]}),Pe(n,0,.2,.45,.05,.016);for(let i of[-1,1])for(let s of[-1,1])n.add(Q(.08,8,6),e,{p:[i*.22,.05,s*.2],s:[1,.6,1.2]})},{...Ge,v:2,water:!0});E("animal","swan","Thi\xEAn nga",.4,(n,t)=>{let e=tt(t,"#ffffff","#2f2f3a");n.add(Q(.25),e,{p:[0,.16,0],s:[.85,.7,1.35]}),Ke(n,[[0,.22,.26],[0,.45,.38],[0,.66,.3],[0,.78,.36]],.06,.045,e),n.add(Q(.075),e,{p:[0,.8,.4],s:[.9,.85,1.2]}),n.add(Ot(.035,.13,7),"#ff7a2a",{p:[0,.78,.52],r:[It,0,0]}),Pe(n,0,.82,.44,.05,.013);for(let i of[-1,1])n.add(Q(.2,12,8),e,{p:[i*.16,.26,-.08],s:[.35,.8,1.35],r:[-.25,0,0]})},{...Ge,v:2,water:!0,bob:!0});E("animal","flamingo","H\u1ED3ng h\u1EA1c",.3,(n,t)=>{let e=tt(t,"#ff8fae","#ffb0a0");n.cyl(.014,.014,.6,"#e8708a",{p:[.05,.28,0],seg:5}),n.bar([-.05,.55,0],[-.05,.36,.12],.014,"#e8708a"),n.bar([-.05,.36,.12],[-.03,.42,-.04],.014,"#e8708a"),n.add(Q(.17),e,{p:[0,.68,0],s:[.8,.8,1.3],top:"#ffd0dc"}),Ke(n,[[0,.74,.18],[0,.95,.3],[0,1.15,.2],[0,1.26,.28]],.04,.03,e),n.add(Q(.06),e,{p:[0,1.27,.31]}),n.add(Ot(.028,.13,6),"#2a2024",{p:[0,1.22,.39],r:[2.2,0,0]}),Pe(n,0,1.29,.345,.04,.011)},{...Ge,v:2,water:!0});E("animal","owl","C\xFA m\xE8o",.25,(n,t)=>{let e=tt(t,"#8a6238","#e8e4dc","#6a5a70");n.cyl(.04,.05,.7,Ti,{p:[0,.25,0],seg:7}),n.bar([-.2,.6,0],[.2,.6,0],.03,Ti),n.add(Q(.17),e,{p:[0,.8,0],s:[1,1.2,.9]}),n.add(Q(.12),"#f4e4c4",{p:[0,.75,.07],s:[.9,1.1,.65]});for(let i of[-1,1])n.ball(.065,"#ffe08a",{p:[i*.07,.9,.12],det:2,glow:2}),n.ball(.032,"#1d1a20",{p:[i*.07,.9,.175],det:1}),n.add(Ot(.04,.1,4),e,{p:[i*.1,1.03,.02],r:[0,0,-i*.3]}),n.add(Q(.1,10,8),e,{p:[i*.16,.78,-.01],s:[.35,1.3,.8]});n.add(Ot(.022,.07,5),"#ffa02e",{p:[0,.85,.18],r:[2.4,0,0]})},{v:3});E("animal","parrot","V\u1EB9t",.3,(n,t)=>{let e=tt(t,["#e2382c","#ffd23f","#3f8fe0"],["#3fae4a","#ffd23f","#e2382c"],["#2f7fe0","#ffc02e","#ffc02e"]);n.cyl(.035,.05,.9,Nt,{p:[0,.4,0],seg:7}),n.bar([-.22,.86,0],[.22,.86,0],.025,Nt),n.add(Q(.12),e[0],{p:[0,1.02,0],s:[.9,1.35,.9]}),n.ball(.095,e[0],{p:[0,1.23,.03],det:2}),n.add(Ot(.035,.1,6),"#2a2a34",{p:[0,1.2,.14],r:[2.3,0,0]}),Pe(n,0,1.25,.1,.055,.015);for(let i of[-1,1])n.add(Q(.09,10,8),e[2],{p:[i*.1,1,-.03],s:[.35,1.5,.8]});n.add(Xt(.03,.28),e[1],{p:[0,.75,-.1],r:[.25,0,0]})},{v:3});E("animal","butterfly","\u0110\xE0n b\u01B0\u1EDBm",.4,(n,t)=>{F(5,(e,i)=>{n.push([Math.cos(i)*.32,e*.14,Math.sin(i)*.32],[-.5,i*2,0]);let s=tt(e+t,"#ff9a3c","#5fb8ff","#ffd34f","#ff8fc8","#c98aff");for(let r of[-1,1])n.add(Q(.08,8,5),s,{p:[r*.07,.03,0],s:[1,1.1,.12],r:[0,r*.5,r*.4],glow:.5,sway0:.05}),n.add(Q(.055,8,5),s,{p:[r*.055,-.06,0],s:[1,1,.12],r:[0,r*.5,0],glow:.5,sway0:.05});n.add(Xt(.012,.1),"#2a2024"),n.pop()})},{float:.18,lift:.6,water:!0,v:3});E("animal","gull","H\u1EA3i \xE2u bay",.5,(n,t)=>{F(3,(e,i)=>{n.push([Math.cos(i)*.6,e*.3,Math.sin(i)*.5],[0,i+1,.1]),n.add(Xt(.07,.24),"#ffffff",{r:[It,0,0]}),n.ball(.07,"#ffffff",{p:[0,.03,.22],det:2}),n.add(Ot(.02,.08,5),"#ffb02e",{p:[0,.02,.31],r:[It,0,0]});for(let s of[-1,1])n.box(.34,.02,.15,"#f0f4fa",{p:[s*.2,.07,0],r:[0,0,s*.3]}),n.box(.28,.02,.11,"#8a96a8",{p:[s*.49,.09,-.03],r:[0,s*.2,-s*.15]});n.pop()})},{v:1,float:.3,lift:3,water:!0});E("animal","eagle","\u0110\u1EA1i b\xE0ng",.5,(n,t)=>{n.add(Xt(.11,.32),"#5a3a24",{r:[It,0,0]}),n.ball(.11,"#ffffff",{p:[0,.06,.3],det:2}),n.add(Ot(.035,.13,6),"#ffb02e",{p:[0,.04,.42],r:[It+.3,0,0]}),Pe(n,0,.1,.37,.06,.015);for(let e of[-1,1])n.box(.5,.03,.28,"#6b4630",{p:[e*.32,.08,.02],r:[0,0,e*.22]}),n.box(.42,.025,.22,"#4a2f1e",{p:[e*.74,.15,-.02],r:[0,e*.15,e*.08]});n.box(.2,.02,.24,"#ffffff",{p:[0,0,-.34]})},{v:1,float:.3,lift:3.6,water:!0});E("animal","squirrel","S\xF3c",.22,(n,t)=>{let e=tt(t,"#b8602c","#7a7480");n.add(Q(.1),e,{p:[0,.13,0],s:[.9,1.3,1]}),n.add(Q(.07),"#fff0dc",{p:[0,.13,.05],s:[.8,1.2,.7]}),n.add(Q(.085),e,{p:[0,.32,.04]}),qi(n,e,.05,.42,.02,.022,{cone:6}),Pe(n,0,.34,.11,.04,.014),Ke(n,[[0,.06,-.1],[0,.22,-.24],[0,.42,-.2],[0,.5,-.3]],.07,.08,e),n.ball(.08,e,{p:[0,.5,-.28],det:2}),n.ball(.04,"#8a5a30",{p:[0,.2,.14],det:1})},{...Ge,v:2});E("animal","hedgehog","Nh\xEDm",.22,(n,t)=>{n.add(Q(.14),"#e8c8a0",{p:[0,.11,.04],s:[.95,.8,1.2]});let e=Ht(4);F(46,()=>{let i=e()*rt*2,s=e()*It,r=Math.cos(i)*Math.cos(s),a=Math.sin(s),o=Math.sin(i)*Math.cos(s);o>.55||n.add(Ot(.022,.12,4),e()<.5?"#6b4a34":"#8a6a4c",{p:[r*.15,.13+a*.12,o*.17-.02],r:[o*1.3,0,-r*1.3]})}),n.ball(.025,"#1d1a20",{p:[0,.12,.24],det:1}),Pe(n,0,.16,.185,.045,.013)},{...Ge,v:1});E("animal","koala","G\u1EA5u koala",.35,(n,t)=>{n.cyl(.09,.12,1.4,"#8a6a4c",{p:[0,.6,-.1],seg:9}),Fl(n,0,1.5,-.1,[.42,.3,.42],"#4a8a50","#9cc870"),n.add(Q(.17),"#9aa0ae",{p:[0,.62,.1],s:[1,1.15,.9]}),n.add(Q(.15),"#a8aebc",{p:[0,.9,.1]}),qi(n,"#a8aebc",.16,.99,.08,.08),qi(n,"#ffd0d5",.16,.99,.12,.05),n.add(Q(.045,8,6),"#2a2a34",{p:[0,.89,.245],s:[.8,1.2,.6]}),Pe(n,0,.94,.22,.065,.018);for(let e of[-1,1])n.add(Xt(.045,.16),"#9aa0ae",{p:[e*.13,.72,0],r:[It,0,0]}),n.add(Xt(.05,.14),"#9aa0ae",{p:[e*.12,.48,0],r:[It,0,0]})},{v:1});E("animal","camel","L\u1EA1c \u0111\xE0",.55,(n,t)=>{let e="#d8a868";Hn(n,e,{l:.5,r:.2,y:.72,lr:.045});for(let i of[-.17,.17])n.add(Q(.15),"#c99858",{p:[0,.95,i],s:[.9,1.1,.9]});Ke(n,[[0,.75,.4],[0,.72,.62],[0,1,.74],[0,1.2,.74]],.085,.065,e),n.add(Q(.1),e,{p:[0,1.24,.83],s:[.85,.8,1.5]}),Pe(n,0,1.29,.84,.075,.018),qi(n,e,.08,1.34,.74,.03),n.box(.44,.03,.16,tt(t,we,Ve),{p:[0,.93,0]})},{...Ge,v:2});E("animal","dino","Kh\u1EE7ng long b\u1EA1o ch\xFAa",.7,(n,t)=>{let e=tt(t,"#6fae4a","#c9683c","#5a8ac0"),i="#e8e0a8";n.add(Xt(.27,.35),e,{p:[0,.85,0],r:[.9,0,0]}),n.add(Xt(.19,.3),i,{p:[0,.8,.1],r:[.9,0,0]}),N(n,.36,.32,.55,e,[0,1.42,.45],{q:.12}),N(n,.3,.08,.42,i,[0,1.24,.48]),F(5,s=>n.add(Ot(.02,.07,4),"#ffffff",{p:[.15,1.28,.3+s*.1],r:[rt,0,0]})),F(5,s=>n.add(Ot(.02,.07,4),"#ffffff",{p:[-.15,1.28,.3+s*.1],r:[rt,0,0]})),Pe(n,0,1.53,.45,.18,.035),Ke(n,[[0,.75,-.25],[0,.5,-.6],[0,.35,-.95],[0,.4,-1.2]],.19,.04,e);for(let s of[-1,1])n.add(Xt(.13,.25),e,{p:[s*.2,.5,-.05]}),n.add(Xt(.08,.24),e,{p:[s*.2,.22,-.02]}),n.add(Q(.12,8,6),e,{p:[s*.2,.07,.06],s:[1,.6,1.5]}),n.bar([s*.22,1.02,.28],[s*.24,.9,.46],.035,e);F(6,s=>n.add(Ot(.06,.15,4),"#ffb42e",{p:[0,1.32-s*.2,.1-s*.13],r:[-.8,0,0]}))},{...Ge,v:3});E("animal","longneck","Kh\u1EE7ng long c\u1ED5 d\xE0i",1,(n,t)=>{let e=tt(t,"#5fa8a0","#8a9a5a","#9a7ab8");Hn(n,e,{l:.7,r:.4,y:.75,lr:.13,belly:"#e8ecc8"}),Ke(n,[[0,.95,.6],[0,1.4,.95],[0,2,1.05],[0,2.4,1.2]],.2,.1,e),n.add(Q(.17),e,{p:[0,2.45,1.32],s:[.85,.8,1.35]}),Pe(n,0,2.52,1.38,.13,.028),Ke(n,[[0,.8,-.65],[0,.6,-1.1],[0,.4,-1.5],[0,.45,-1.8]],.2,.04,e)},{...Ge,v:3,oval:[.6,1.2]});E("animal","dragon","R\u1ED3ng nh\u1ECF",.8,(n,t)=>{let e=tt(t,"#d8382f","#3f9a6a","#7a5fd8","#e8a02e"),i=tt(t,"#ffd98a","#e8f0a0","#ffd0f0","#fff0c0");n.add(Xt(.24,.4),e,{p:[0,.62,0],r:[1,0,0]}),n.add(Xt(.17,.36),i,{p:[0,.57,.08],r:[1,0,0]}),Ke(n,[[0,.8,.28],[0,1.05,.4],[0,1.25,.42]],.13,.11,e),n.add(Q(.2),e,{p:[0,1.36,.48],s:[.95,.85,1.25]}),Pe(n,0,1.44,.62,.12,.03);for(let s of[-1,1])n.add(Ot(.045,.24,6),Me,{p:[s*.1,1.58,.34],r:[-.5,0,0]}),n.add(sn([[0,0],[.95,.55],[.85,.1],[.6,.12],[.5,-.12],[.28,-.02]],.03),i,{p:[s*.16,.85,-.08],r:[0,s>0?.3:rt-.3,0],sway0:.02}),n.add(Xt(.09,.15),e,{p:[s*.2,.25,.02]}),n.add(Q(.09,8,6),e,{p:[s*.2,.06,.1],s:[1,.6,1.5]});Ke(n,[[0,.5,-.35],[0,.3,-.7],[.1,.25,-1],[.2,.4,-1.2]],.15,.04,e),n.add(Ot(.1,.2,4),Me,{p:[.22,.5,-1.26],r:[-.4,0,0]}),F(5,s=>n.add(Ot(.05,.13,4),Me,{p:[0,1.12-s*.13,.2-s*.14],r:[-.7,0,0]}))},Ge);var Nm=(n,t,e,i=.55,s=.2)=>{n.add(Q(1,22,14),t,{p:[0,.12,0],s:[s,s*.95,i]}),n.add(Q(1,18,12),e,{p:[0,.06,.02],s:[s*.88,s*.8,i*.9]})};E("animal","dolphin","C\xE1 heo",.6,(n,t)=>{n.push([0,.1,0],[-.45,0,0]),Nm(n,"#5a8ab8","#e8f2fa",.6,.19),n.add(Xt(.05,.14),"#5a8ab8",{p:[0,.1,.64],r:[It,0,0]}),Pe(n,0,.17,.46,.13,.02),n.add(sn([[-.14,0],[.14,0],[-.12,.26]],.03),"#4a7aa8",{p:[.015,.27,0],r:[0,It,0]});for(let e of[-1,1])n.add(Q(.12,8,5),"#4a7aa8",{p:[e*.2,.02,.15],s:[1.2,.2,.6],r:[0,0,-e*.5]}),n.add(Q(.13,8,5),"#4a7aa8",{p:[e*.11,.14,-.66],s:[1.2,.2,.7],r:[0,e*.5,0]});n.pop()},{...Au,v:1});E("animal","whale","C\xE1 voi",1.2,(n,t)=>{let e=tt(t,"#3f6fa8","#5a6a80");n.add(Q(1,26,16),e,{p:[0,.25,0],s:[.62,.55,1.15]}),n.add(Q(1,22,12),"#dfeaf4",{p:[0,.12,.06],s:[.57,.46,1.05]}),Pe(n,0,.3,.78,.44,.04),Ke(n,[[0,.25,-.95],[0,.45,-1.3],[0,.85,-1.45]],.24,.1,e);for(let i of[-1,1])n.add(Q(.28,10,6),e,{p:[i*.24,.95,-1.5],s:[1.3,.22,.7],r:[0,i*.4,i*.3]}),n.add(Q(.26,10,6),e,{p:[i*.66,.05,.2],s:[1.2,.2,.6],r:[0,0,-i*.4]})},{...Au,v:2,spray:[0,.85,.3],oval:[.8,1.4]});E("animal","shark","C\xE1 m\u1EADp",.7,(n,t)=>{n.push([0,-.06,0]),Nm(n,"#6a7a90","#f0f4f8",.75,.22),n.add(sn([[-.2,0],[.2,0],[-.2,.4]],.04),"#5a6a80",{p:[.02,.28,0],r:[0,It,0]}),n.add(sn([[-.14,-.2],[.1,0],[-.18,.36]],.04),"#5a6a80",{p:[.02,.14,-.78],r:[0,It,0]}),Pe(n,0,.2,.55,.13,.022);for(let e of[-1,1])n.add(Q(.17,8,5),"#5a6a80",{p:[e*.24,.04,.15],s:[1.2,.18,.6],r:[0,0,-e*.3]});n.pop()},{...Au,v:1});E("animal","koi","\u0110\xE0n c\xE1 koi",.5,(n,t)=>{F(5,(e,i)=>{n.push([Math.cos(i)*.3,0,Math.sin(i)*.3],[0,-i+.4,0],.8);let s=tt(e+t,"#ff7a2e","#ffffff","#e8364a","#ffc02e","#ffffff");n.add(Q(1,14,8),s,{p:[0,.02,0],s:[.065,.06,.2]}),n.ball(.04,"#ff5a2e",{p:[0,.06,.05],det:1,s:[1,.5,1.3]}),n.add(Ot(.07,.14,4),s,{p:[0,.02,-.24],r:[It,0,0],s:[1,1,.25]}),n.pop()})},{water:!0,land:!1,bob:!0,v:3});E("animal","octopus","B\u1EA1ch tu\u1ED9c",.5,(n,t)=>{let e=tt(t,"#e0608a","#8a63d2","#ff8a4a");n.add(Q(.28),e,{p:[0,.48,0],s:[1,1.15,1],top:"#ffc4d8"}),Pe(n,0,.44,.26,.1,.045);for(let i of[-1,1])n.ball(.018,"#ffffff",{p:[i*.1+.015,.46,.3],det:1});F(8,(i,s)=>Ke(n,[[Math.cos(s)*.16,.22,Math.sin(s)*.16],[Math.cos(s)*.38,.06,Math.sin(s)*.38],[Math.cos(s+.3)*.55,.08,Math.sin(s+.3)*.55],[Math.cos(s+.5)*.58,.24,Math.sin(s+.5)*.58]],.07,.03,e))},{...Ge,v:3,water:!0,bob:!0});E("animal","seal","H\u1EA3i c\u1EA9u",.4,(n,t)=>{let e=tt(t,"#7a8498","#e8ecf2");n.add(Q(1,20,12),e,{p:[0,.16,-.08],s:[.2,.17,.46]}),n.add(Xt(.12,.16),e,{p:[0,.32,.24],r:[.3,0,0]}),n.add(Q(.13),e,{p:[0,.48,.3]}),n.add(Q(.06),"#f4f6fa",{p:[0,.44,.41],s:[1.2,.8,.8]}),n.ball(.022,"#1d2230",{p:[0,.47,.46],det:1}),Pe(n,0,.51,.4,.06,.022);for(let i of[-1,1])n.add(Q(.11,8,5),e,{p:[i*.22,.05,.15],s:[1.2,.3,.6]}),n.add(Q(.09,8,5),e,{p:[i*.08,.14,-.56],s:[.8,.3,1.3],r:[0,i*.4,0]});n.ball(.11,we,{p:[0,.7,.36],det:2})},{...Ge,v:2,water:!0});var Cr=["#f5cba7","#e0a878","#b87a50","#ffdcc0"];function $i(n,t={}){let{shirt:e=Ve,pants:i="#3a4a6a",skin:s=Cr[0],hair:r="#3a2a20",dress:a,armL:o=.25,armR:l=-.25,fwdL:c=0,fwdR:h=0,long:d}=t;if(a)n.add(Ot(.23,.46,16),a,{p:[0,.25,0]});else for(let u of[-1,1])n.add(Xt(.06,.18),i,{p:[u*.08,.16,0]}),n.add(Q(.07,8,5),"#3a3038",{p:[u*.08,.03,.03],s:[.9,.6,1.3]});n.add(Xt(.13,.17),e,{p:[0,.46,0]});for(let[u,f,g]of[[-1,o,c],[1,l,h]])n.push([u*.15,.55,0],[-g,0,-f]),n.add(Xt(.042,.16),e,{p:[0,-.09,0]}),n.ball(.045,s,{p:[0,-.22,0],det:1}),n.pop();n.ball(.15,s,{p:[0,.76,.01],det:2}),Pe(n,0,.77,.145,.055,.017);for(let u of[-1,1])n.ball(.022,"#ff9f9a",{p:[u*.09,.725,.12],det:1});r&&(n.add(tr(.163,16,10),r,{p:[0,.77,-.015],r:[-.25,0,0]}),d&&n.add(Xt(.1,.16),r,{p:[0,.66,-.09]}))}var Um=n=>n.add(Ot(.29,.18,20),"#f0d898",{p:[0,.93,0],top:"#fff0c4"}),Oi={...Ge};E("folk","farmer","B\xE1c n\xF4ng d\xE2n",.28,(n,t)=>{$i(n,{shirt:tt(t,"#6b4a34","#3f5f8a","#7a7f5a","#8a3f4a"),skin:Cr[1],armR:-.5,fwdR:.5}),Um(n),n.bar([.26,0,.16],[.24,1.05,.1],.018,Te),n.box(.16,.04,.1,"#8a909c",{p:[.26,.03,.2]})},Oi);E("folk","aodai","C\xF4 g\xE1i \xE1o d\xE0i",.28,(n,t)=>{let e=tt(t,"#ffffff","#ff8fb0","#8fc8e8","#ffd34f");$i(n,{shirt:e,pants:"#ffffff",skin:Cr[3],long:!0}),n.add(new ee(.13,.2,.42,14,1,!0),e,{p:[0,.27,0]}),Um(n)},Oi);E("folk","fisher","Ng\u01B0\u1EDDi c\xE2u c\xE1",.3,(n,t)=>{$i(n,{shirt:tt(t,"#ffc02e",Ve,we,oi),pants:"#4a5a4a",fwdL:1.1,fwdR:1.1}),n.cyl(.21,.21,.025,"#c9a868",{p:[0,.86,0],seg:16}),n.cyl(.13,.14,.1,"#d8b878",{p:[0,.9,0],seg:14}),n.bar([.1,.48,.2],[.2,1.3,1],.014,"#8a5a34"),n.bar([.2,1.3,1],[.2,.05,1.1],.004,"#ffffff",{seg:3}),n.cyl(.08,.07,.14,Ve,{p:[-.3,.07,.05],seg:10})},{...Oi,water:!1});E("folk","kid","Em b\xE9 th\u1EA3 b\xF3ng",.28,(n,t)=>{n.push([0,0,0],[0,0,0],.8),$i(n,{shirt:tt(t,"#ffd34f","#ff8fb0","#7fd0a0","#8fc8ff"),pants:tt(t,Ve,"#8a63d2",we,"#e8963a"),skin:Cr[t%4],armR:-2.5,long:t%2===1}),n.pop(),n.bar([.24,.62,0],[.34,1.4,0],.005,"#ffffff",{seg:3}),F(3,e=>n.add(Q(.14,14,10),Fi[(e+t)%5]==="#ffffff"?"#5fb8ff":Fi[(e+t)%5],{p:[.34+(e-1)*.16,1.5+(e===1?.14:0),0],s:[1,1.2,1],glow:.3,sway0:.05}))},Oi);E("folk","chef","\u0110\u1EA7u b\u1EBFp",.28,(n,t)=>{$i(n,{shirt:"#ffffff",pants:"#3a3f52",skin:Cr[t%4],fwdR:1.2,hair:null}),n.cyl(.14,.13,.14,"#ffffff",{p:[0,.92,0],seg:14}),F(5,(e,i)=>n.ball(.09,"#ffffff",{p:[Math.cos(i)*.08,1.03,Math.sin(i)*.08],det:1})),n.box(.1,.05,.02,we,{p:[0,.62,.11]}),n.cyl(.14,.1,.03,"#4a5060",{p:[.17,.5,.3],seg:14}),n.add(Q(.05,8,5),"#ffd23f",{p:[.17,.53,.3],s:[1.2,.4,1.2]})},Oi);E("folk","knight","Hi\u1EC7p s\u0129",.3,(n,t)=>{let e=tt(t,we,Ve,"#8a63d2","#e8a02e");$i(n,{shirt:"#b8c0ce",pants:"#8a94a6",armR:-.6,hair:null}),n.ball(.17,"#c8d0dc",{p:[0,.77,0],det:2}),n.box(.22,.035,.06,"#22283a",{p:[0,.78,.145]}),n.add(Xt(.03,.14),e,{p:[0,1,-.04],r:[.6,0,0]}),n.add(sn([[-.14,.17],[.14,.17],[.14,-.05],[0,-.2],[-.14,-.05]],.03),e,{p:[-.24,.42,.12]}),n.add(oo(.07,.03,5,.01),Me,{p:[-.24,.45,.15]}),n.box(.035,.62,.015,"#e8eef6",{p:[.32,.68,.08]}),n.box(.16,.03,.03,Me,{p:[.32,.38,.08]})},Oi);E("folk","santa","\xD4ng gi\xE0 Noel",.35,(n,t)=>{$i(n,{shirt:"#d8322c",pants:"#d8322c",hair:null,armR:-2.2}),n.add(Q(.2),"#d8322c",{p:[0,.44,.02],s:[1,.95,.95]}),n.add(de(.195,.025,6,20),"#2a2024",{p:[0,.42,.02],r:[It,0,0]}),n.box(.07,.06,.02,Me,{p:[0,.42,.22]}),n.add(Q(.13),"#ffffff",{p:[0,.66,.1],s:[1,1.1,.6]}),n.ball(.025,"#ff8f8a",{p:[0,.755,.165],det:1}),n.add(de(.14,.04,7,18),"#ffffff",{p:[0,.86,0],r:[It,0,0]}),n.add(Ot(.14,.3,12),"#d8322c",{p:[.03,1,-.02],r:[0,0,-.3]}),n.ball(.05,"#ffffff",{p:[.09,1.15,-.02],det:1}),n.ball(.2,"#8a5a34",{p:[-.3,.3,-.12],det:2})},{...Oi,v:1});E("folk","astro","Phi h\xE0nh gia",.3,(n,t)=>{$i(n,{shirt:"#f4f6fa",pants:"#f4f6fa",hair:null,armR:-2.4}),N(n,.28,.34,.14,"#c8d0dc",[0,.48,-.17]),n.ball(.2,"#f4f6fa",{p:[0,.78,0],det:3}),n.add(Q(.16,16,10),tt(t,"#ffb84a","#3a5a9a"),{p:[0,.78,.07],s:[1,.8,.9],glow:.4}),n.box(.12,.08,.03,we,{p:[0,.5,.13]})},{...Oi,v:2});E("folk","pirate","C\u01B0\u1EDBp bi\u1EC3n",.3,(n,t)=>{$i(n,{shirt:tt(t,"#8a2f3a","#2f4a7a"),pants:"#3a3038",skin:Cr[1],armR:-.9}),n.box(.3,.07,.24,Me,{p:[0,.36,0]}),n.add(Q(.17,14,8),"#22242e",{p:[0,.9,0],s:[1,.62,.9]}),n.add(sn([[-.3,.02],[-.16,-.05],[.16,-.05],[.3,.02],[.13,.17],[0,.2],[-.13,.17]],.04),"#22242e",{p:[0,.9,.11],r:[-.12,0,0]}),n.ball(.04,"#ffffff",{p:[0,.97,.15],det:1}),n.add(Q(.04,8,6),"#22242e",{p:[.055,.775,.14],s:[1,1,.5]}),n.add(de(.24,.018,5,14,1.7),"#d5dce8",{p:[.28,.62,.05],r:[0,0,-.4]})},{...Oi,v:2});E("folk","wizardman","Ph\xE1p s\u01B0",.3,(n,t)=>{let e=tt(t,"#5a3fa0","#2f5f9a","#2f7a5a");$i(n,{shirt:e,dress:e,hair:null,armR:-.5}),n.add(Ot(.11,.34,12),"#f0f0f4",{p:[0,.56,.1],r:[rt,0,0]}),n.cyl(.24,.24,.025,e,{p:[0,.87,0],seg:18}),n.add(Ot(.15,.42,14),e,{p:[0,1.08,0],r:[-.12,0,.1]}),n.add(oo(.05,.02,5,.01),Me,{p:[0,1,.13]}),n.bar([.27,0,.06],[.27,1.05,.06],.02,Nt),n.ball(.07,"#8ff0ff",{p:[.27,1.1,.06],det:2,glow:6})},{...Oi,v:3,light:[.27,1.1,.2]});E("folk","princess","C\xF4ng ch\xFAa",.3,(n,t)=>{let e=tt(t,"#ff9fc8","#8fc8ff","#ffe08a","#c8a8ff");$i(n,{shirt:e,dress:e,skin:Cr[3],hair:tt(t,"#f0c050","#5a3424","#2a2024","#c8602c"),long:!0}),F(5,(i,s)=>n.add(Ot(.025,.08,5),Me,{p:[Math.cos(s)*.08,.95,Math.sin(s)*.08]})),n.add(de(.08,.015,5,16),Me,{p:[0,.91,0],r:[It,0,0]})},Oi);E("folk","guitar","Ng\u01B0\u1EDDi ch\u01A1i \u0111\xE0n",.35,(n,t)=>{$i(n,{shirt:tt(t,"#4a5a6a","#c9683c","#4f9070"),skin:Cr[t%4],fwdL:1,fwdR:.9,armL:-.3,armR:.2}),n.push([0,.42,.2],[0,0,.45]),n.add(Q(.12,14,8),"#c98a3a",{p:[-.08,0,0],s:[1.1,1,.4]}),n.add(Q(.09,12,8),"#c98a3a",{p:[.06,0,0],s:[1,1,.5]}),Nn(n,.035,.01,"#3a2418",[0,0,.045]),n.box(.42,.035,.025,"#5b3a24",{p:[.3,0,.02]}),n.box(.09,.06,.03,"#3a2418",{p:[.53,0,.02]}),n.pop()},{...Oi,v:3});E("folk","minibot","Robot nh\u1ECF",.3,(n,t)=>{let e=tt(t,"#8fd0e8","#ffb06a","#b8e08a","#ffa8c0");N(n,.32,.32,.26,e,[0,.32,0],{q:.07}),N(n,.36,.28,.28,"#f4f6fa",[0,.64,0],{q:.1}),n.box(.28,.17,.02,"#1a2338",{p:[0,.64,.14]});for(let i of[-1,1])n.ball(.03,"#8ff3ff",{p:[i*.065,.65,.15],det:1,glow:4}),n.cyl(.05,.06,.16,"#59627c",{p:[i*.09,.08,0],seg:9}),n.add(Xt(.035,.13),"#59627c",{p:[i*.21,.33,.03],r:[.3,0,i*.3]});n.cyl(.01,.01,.13,"#59627c",{p:[0,.83,0],seg:5}),n.ball(.035,"#ff6a5a",{p:[0,.91,0],det:1,glow:5})},Oi);var lo="#e8f0ec";E("gauge","battery","C\u1ED9t pin",.5,(n,t)=>{n.cyl(.48,.52,.5,"#8a909c",{p:[0,-.05,0],seg:24}),n.cyl(.46,.46,.1,ue,{p:[0,.25,0],seg:24}),n.cyl(.46,.46,.1,ue,{p:[0,1.95,0],seg:24}),n.cyl(.18,.18,.14,"#c8ced8",{p:[0,2.06,0],seg:16}),F(6,(e,i)=>n.cyl(.03,.03,1.6,"#d5dae6",{p:[Math.cos(i)*.43,1.1,Math.sin(i)*.43],seg:6})),F(3,e=>n.add(de(.43,.016,5,26),"#d5dae6",{p:[0,.7+e*.4,0],r:[It,0,0]}))},{v:1,gauge:"y",part:{off:[0,.3,0],f:n=>n.add(new ee(.36,.36,1.6,24),lo,{p:[0,.8,0],glow:1.6})}});E("gauge","thermo","C\u1ED9t nhi\u1EC7t k\u1EBF",.45,(n,t)=>{N(n,.8,.5,.5,"#a89c98",[0,-.05,0]),N(n,.62,2.5,.14,xn,[0,1.4,0],{q:.06}),F(9,e=>n.box(e%4===0?.16:.1,.02,.02,"#5a6072",{p:[.2,.75+e*.2,.08]})),n.cyl(.075,.075,1.8,"#d5dae6",{p:[-.03,1.55,.06],seg:14}),n.ball(.17,"#ff5a4a",{p:[-.03,.5,.1],det:2,glow:1.5})},{v:1,gauge:"y",inv:!0,part:{off:[-.03,.62,.1],f:n=>n.add(new ee(.07,.07,1.8,14),lo,{p:[0,.9,0],glow:1.6})}});E("gauge","board","B\u1EA3ng g\u1ED7 c\xF3 thanh",.7,(n,t)=>{for(let e of[-.6,.6])N(n,.12,1.9,.12,Nt,[e,.7,0]);N(n,1.6,.8,.1,Te,[0,1.3,.04]),N(n,1.5,.7,.1,tt(t,"#fff0d8","#2f4a3f","#24305a"),[0,1.3,.06]),n.box(1.24,.22,.03,"#2a3044",{p:[0,1.2,.115]}),Nn(n,.09,.03,Me,[-.52,1.5,.115],{glow:1});for(let e of[1.54,1.46])n.box(.7,.035,.02,tt(t,"#8a6a4a","#e8f0e0","#d5e0ff"),{p:[.05,e,.115]});Ui(n,1.7,.4,.22,1.7,An[0][0],.06)},{v:3,gauge:"x",oval:[.8,.25],part:{off:[-.6,1.2,.13],f:n=>n.box(1.2,.17,.03,lo,{p:[.6,0,0],glow:1.6})}});E("gauge","hourglass","\u0110\u1ED3ng h\u1ED3 c\xE1t",.5,(n,t)=>{for(let e of[.12,1.72])n.cyl(.5,.5,.14,Nt,{p:[0,e,0],seg:22});F(4,(e,i)=>n.cyl(.04,.04,1.55,Te,{p:[Math.cos(i)*.42,.92,Math.sin(i)*.42],seg:7})),n.add(de(.09,.04,6,14),Me,{p:[0,.92,0],r:[It,0,0]});for(let e of[0,rt])F(8,(i,s)=>n.bar([Math.cos(s)*.34,e?.2:1.64,Math.sin(s)*.34],[Math.cos(s)*.07,.92,Math.sin(s)*.07],.008,"#d8eef5",{seg:4}));n.add(Ot(.3,.3,18),"#f0c868",{p:[0,.35,0]})},{v:1,gauge:"y",part:{off:[0,.94,0],f:n=>n.add(new ee(.33,.05,.62,18),lo,{p:[0,.31,0],glow:.8})}});E("gauge","flagpole","C\u1EDD b\xE1o m\u1EE9c",.35,(n,t)=>{n.cyl(.2,.26,.4,yd,{p:[0,0,0],seg:14}),n.cyl(.035,.045,3.1,"#f6efe4",{p:[0,1.55,0],seg:8}),n.ball(.08,Me,{p:[0,3.14,0],det:1}),F(4,e=>n.box(.14,.02,.03,"#8a909c",{p:[0,.7+e*.6,0]}))},{v:1,gauge:"up",travel:2,part:{off:[.05,.75,0],f:n=>n.add(sn([[0,-.25],[.85,-.12],[.65,0],[.85,.16],[0,.28]],.03),lo,{p:[0,0,-.015],glow:.8,sway0:0})}});E("gauge","beacon","Th\xE1p \u0111\xE8n m\xE0u",.5,(n,t)=>{n.cyl(.4,.48,.5,"#8a909c",{p:[0,0,0],seg:20}),n.cyl(.13,.2,1.5,ue,{p:[0,.95,0],seg:14}),n.cyl(.36,.28,.1,ue,{p:[0,1.7,0],seg:20}),F(6,(e,i)=>n.cyl(.02,.02,.55,ue,{p:[Math.cos(i)*.31,2,Math.sin(i)*.31],seg:5})),n.add(Ot(.42,.34,20),ue,{p:[0,2.45,0]})},{v:1,gauge:"c",light:[0,2,.4],part:{off:[0,2,0],f:n=>n.add(Q(.26,20,14),lo,{glow:5})}});var Fm=n=>String(n).padStart(2,"0"),cM=n=>{if(n<=0)return"\u0111ang \u0111\u1EB7t l\u1EA1i";let t=Math.ceil(n/6e4),e=Math.floor(t/1440),i=Math.floor(t%1440/60),s=t%60;return e?`${e} ng\xE0y ${i} gi\u1EDD`:i?`${i} gi\u1EDD ${Fm(s)} ph\xFAt`:`${s} ph\xFAt`},hM=n=>{let t=Math.max(0,Math.ceil(n/6e4));return t>=1440?`${Math.floor(t/1440)} ng\xE0y ${Math.floor(t%1440/60)}h`:t>=60?`${Math.floor(t/60)}h ${Fm(t%60)}m`:t+"m"},Rr={five:"Phi\xEAn 5 gi\u1EDD",week:"Quota tu\u1EA7n",fiveReset:"Gi\u1EDD \u0111\u1EB7t l\u1EA1i phi\xEAn",weekReset:"Gi\u1EDD \u0111\u1EB7t l\u1EA1i tu\u1EA7n",status:"Claude \u0111ang l\xE0m g\xEC"},Eu=[["light","H\u1EA3i \u0111\u0103ng","\u0111\xE8n s\xE1ng t\u1ED1i theo m\u1EE9c c\xF2n l\u1EA1i"],["lake","H\u1ED3 n\u01B0\u1EDBc","n\u01B0\u1EDBc \u0111\u1EA7y v\u01A1i theo m\u1EE9c c\xF2n l\u1EA1i"],["ship","Con t\xE0u","c\xE0ng g\u1EA7n b\u1EBFn l\xE0 c\xE0ng s\u1EAFp h\u1EBFt"],["robot","Robot","n\xF3i s\u1ED1 li\u1EC7u b\u1EB1ng l\u1EDDi"]],Cu=[["Ki\u1EC3u quen thu\u1ED9c",{light:"five",lake:"week",ship:"weekReset",robot:"status"}],["G\u1ECDn: robot v\xE0 t\xE0u",{robot:"five",ship:"week"}],["Kh\xF4ng hi\u1EC7n g\xEC",{}]],Ru=n=>n&&typeof n=="object"?Object.fromEntries(Eu.map(([t])=>[t,Object.hasOwn(Rr,n[t])?n[t]:""])):null,sa={ok:"#41dc9c",wk:"#47a8ff",o:"#ffb13d",r:"#ff6352",off:"#93a4c4"};function Bl(n,t,e=Date.now()){let i=n&&n.five,s=n&&n.week,r=n&&n.error?"ch\u01B0a c\xF3 s\u1ED1 li\u1EC7u":"\u0111ang ch\u1EDD s\u1ED1 li\u1EC7u",a={title:Rr[t]||"",text:r,used:null,left:.7,lv:"",hue:sa.off,ok:!1};if(t==="five"||t==="week"){let o=t==="five"?i:s;if(!o)return a;let l=o.left<=10?"r":o.left<=25?"o":"",c=Math.round(100-o.left);return{title:Rr[t],text:`\u0111\xE3 d\xF9ng ${c}%${o.resetAt&&t==="five"?" \xB7 \u0111\u1EB7t l\u1EA1i sau "+hM(o.resetAt-e):""}`,used:c,left:ie(o.left/100),lv:l,hue:l?sa[l]:t==="five"?sa.ok:sa.wk,ok:!0}}if(t==="fiveReset"||t==="weekReset"){let o=t==="fiveReset"?i:s,l=t==="fiveReset"?5:168;return!o||!o.resetAt?a:{title:t==="fiveReset"?"\u0110\u1EB7t l\u1EA1i phi\xEAn":"\u0110\u1EB7t l\u1EA1i tu\u1EA7n",text:o.resetAt<=e?"\u0111ang \u0111\u1EB7t l\u1EA1i":"sau "+cM(o.resetAt-e),used:null,left:ie((o.resetAt-e)/36e5/l),lv:"",hue:"#c9b2ff",ok:!0}}if(t==="status"){let o=i&&i.left<=2,l=n&&n.running;return{title:"",text:o?"H\u1EBFt quota phi\xEAn, ngh\u1EC9 ch\xFAt":l?"Claude \u0111ang l\xE0m vi\u1EC7c\u2026":"Claude \u0111ang r\u1EA3nh",used:null,left:o?0:l?1:.3,lv:o?"r":l?"on":"",hue:o?sa.r:l?sa.ok:sa.off,ok:!0}}return a}var Om=900,dM=new I(0,1,0),fM={tree:1,garden:1,nature:1,animal:1},Vm=(n,t)=>wi(n,t)>.9&&Qr(n,t)<.75&&be(n,t)>.75,Bm=n=>n.map(({pop:t,...e})=>e),Hm=n=>n&&Object.hasOwn(Ae,n.k)&&isFinite(n.x)&&isFinite(n.z),kl=n=>(Array.isArray(n)?n:[]).filter(Hm).map(t=>({...t,r:+t.r||0,v:((t.v|0)%Ae[t.k].v+Ae[t.k].v)%Ae[t.k].v,m:Object.hasOwn(Rr,t.m)?t.m:void 0}));function Wm(n){return n.v===2?kl(n.items):[...Ul(be,Vm),...(n.items||[]).filter(Hm).map(t=>({k:t.k,x:t.x,z:t.z,r:t.r||0,v:(t.s||0)%Ae[t.k].v,c:1}))]}var Td=class{constructor(t,e,i,s){this.land=e,this.items=i,this.cb=s,this.g=new an,t.add(this.g),this.groups=new Map,this.anim=[],this.lights=[],this.smokes=[],this.sprays=[],this.sparks=[],this.tool=null,this.sel=null,this.undoL=[],this.redoL=[],this.brush={t:"up",r:2,s:.5},this.on=!1,this.ray=new Hr,this.rot=0,this.next=0,this.size=1,this.t=0,this.force=!1,this.gm=new Xs({vertexColors:!0,transparent:!0,opacity:.75,emissive:"#2fbf6a",emissiveIntensity:.25}),this.ring=new Vo(new Ce().setAttribute("position",new on(new Float32Array(216),3)),new Gs({color:"#ffffff",depthTest:!1,transparent:!0})),this.ring.renderOrder=20,this.ring.frustumCulled=!1,this.ring.visible=!1,t.add(this.ring);let r=new nl(.93,1,48);r.rotateX(-Math.PI/2),this.mark=new Ue(r,new Pi({color:"#ffd24d",depthTest:!1,transparent:!0,opacity:.95})),this.mark.renderOrder=20,this.mark.visible=!1,t.add(this.mark),this.rebuild()}key(t){return t.k+"|"+(t.v||0)%Ae[t.k].v}rebuild(){for(let t of this.groups.keys())this.dirty(t);for(let t of this.items)this.dirty(this.key(t));this.flush()}dirty(t){(this.dq||=new Set).add(t)}flush(){if(!this.dq)return;let t=new Map;for(let e of this.items){let i=this.key(e);this.dq.has(i)&&(t.has(i)?t.get(i).push(e):t.set(i,[e]))}for(let e of this.dq){let i=t.get(e)||[],[s,r]=e.split("|"),a=Ae[s],o=this.groups.get(e);if(!(!i.length&&!o)){if(!o||o.cap<i.length){o&&this.kill(o);let l=Math.max(8,Math.ceil(i.length*1.6));o={cap:l,D:a,mesh:this.inst(Js(s,+r),l)},a.part&&(o.part=this.inst(Js(s,0,!0),l)),this.groups.set(e,o)}o.list=o.mesh.userData.list=i,o.mesh.count=i.length,o.mesh.visible=i.length>0,o.part&&(o.part.count=i.length,o.part.userData.list=i,o.part.visible=i.length>0),i.forEach((l,c)=>this.put(o,l,c)),this.done(o)}}this.dq=null,this.anim=[...this.groups.values()].filter(e=>e.list.length&&(e.D.part||e.D.animal||e.D.bob||e.D.float)),this.emit()}inst(t,e){let i=new hr(t,rs(),e);return i.castShadow=i.receiveShadow=!0,i.frustumCulled=!1,this.g.add(i),i}kill(t){for(let e of[t.mesh,t.part])e&&(this.g.remove(e),e.dispose())}done(t){for(let e of[t.mesh,t.part])e&&(e.instanceMatrix.needsUpdate=!0,e.boundingSphere=null,e.instanceColor&&(e.instanceColor.needsUpdate=!0))}y(t){let e=be(t.x,t.z),i=Ae[t.k],s=i.water?Tr(t.x,t.z):null;return(s!==null?s+(i.over?.12:-.02):e-.04)+(t.y||0)}put(t,e,i){let s=t.D,r=this.t,a=e.x*3.1+e.z*1.7,o=uM,l=km.set(0,e.r,0),c=zm.set(e.x,this.y(e),e.z),h=e.c||1,d=h;if(e.pop!==void 0&&(h*=1+Math.pow(2,-9*e.pop)*Math.sin((e.pop*9-.75)*2.1)),s.float&&(c.y+=(s.lift||0)*d+.35+Math.sin(r*.7+a)*s.float,l.y+=Math.sin(r*.2+a)*.3),s.bob&&Tr(e.x,e.z)!==null&&(c.y+=Math.sin(r*1.1+a)*.05,l.x=Math.sin(r*.9+a)*.05,l.z=Math.sin(r*.75+a*1.3)*.06),s.animal){let f=(r*.16+a)%1+(r*.16+a<0?1:0),g=f>.82?Math.abs(Math.sin((f-.82)/.18*Math.PI*3)):0;(!s.bob||Tr(e.x,e.z)===null)&&(c.y+=g*.07*d),l.y+=Math.sin(r*.35+a)*(s.cat==="folk"?.18:.45)}if(Gm.setFromEuler(l),o.compose(c,Gm,pM.setScalar(h)),t.mesh.setMatrixAt(i,o),!t.part)return;let u=s.part;if(s.gauge){let f=this.cb.level?this.cb.level(e.m):{left:.7,hue:"#93a4c4"},g=ie(s.inv?1-f.left:f.left);Sd.makeScale(s.gauge==="x"?Math.max(.012,g):1,s.gauge==="y"?Math.max(.012,g):1,1).setPosition(u.off[0],u.off[1]+(s.gauge==="up"?g*s.travel:0),u.off[2]),t.part.setColorAt(i,mM.set(f.hue))}else{let f=-(u.sp?r*u.sp:this.spin||0)-a;Sd.makeRotationFromEuler(km.set(u.tilt||0,0,0)),u.ax==="y"?bd.makeRotationY(f):u.ax==="x"?bd.makeRotationX(f):bd.makeRotationZ(f),Sd.multiply(bd).setPosition(...u.off)}o.multiply(Sd),t.part.setMatrixAt(i,o)}step(t,e){this.t+=t,this.spin=(this.spin||0)+t*(.25+e*3.2);let i=null;for(let s of this.items)s.pop!==void 0&&(s.pop+=t*2.4,s.pop>=1&&delete s.pop,(i||=new Set).add(this.key(s)));for(let s of new Set([...this.anim,...i?[...i].map(r=>this.groups.get(r)):[]]))s&&(s.list.forEach((r,a)=>this.put(s,r,a)),this.done(s));this.painting&&!this.hold&&this.stroke(t),this.dressAt&&this.t>this.dressAt&&(this.dressAt=0,this.dress())}foot(){return this.items.filter(t=>{let e=Ae[t.k];return!e.lift&&(e.r>.55&&e.cat!=="tree"||e.oval||e.flat)}).flatMap(t=>{let e=Ae[t.k],i=t.c||1;if(!e.oval)return[{x:t.x,z:t.z,r:e.r*(e.flat?1.15:.85)*i}];let[s,r]=e.oval,a=Math.max(1,Math.round(s/r)),o=[];for(let l=0;l<a;l++){let c=a===1?0:(l/(a-1)*2-1)*(s-r);o.push({x:t.x+Math.cos(t.r)*c*i,z:t.z-Math.sin(t.r)*c*i,r:r*i*(a===1?s/r:1)})}return o})}dress(){this.land.dress(this.foot())}soon(){this.dressAt=this.t+.18}emit(){let t=(e,i)=>new I(...i).multiplyScalar(e.c||1).applyAxisAngle(dM,e.r).add(new I(e.x,this.y(e)+(Ae[e.k].lift||0)*(e.c||1),e.z));this.lights=[],this.smokes=[],this.sprays=[],this.sparks=[];for(let e of this.items){let i=Ae[e.k];i.light&&this.lights.push({p:t(e,i.light),k:i.cat==="house"?1.2:e.k==="fire"||e.k==="volcano"?1.3:1}),i.smoke&&this.smokes.push(t(e,i.smoke)),i.spray&&this.sprays.push(t(e,i.spray)),i.spark&&this.sparks.push(t(e,[0,.7,0]))}this.cb.lights&&this.cb.lights()}marks(){let t=[];for(let e of this.items)e.m&&t.push({i:e,m:e.m,p:new I(e.x,this.y(e)+Pm(e.k)*(e.c||1),e.z)});return t}before(t){return{it:Bm(this.items),land:t?this.land.snap():null}}commit(t,e){let i=performance.now();e&&e===this.tag&&i-this.tagAt<900||(this.undoL.push(t),this.undoL.length>40&&this.undoL.shift()),this.tag=e,this.tagAt=i,this.redoL.length=0,this.soon(),this.cb.save(),this.cb.hist&&this.cb.hist()}swap(t,e){let i=t.pop();return i?(e.push(this.before(!!i.land)),this.tag=null,this.select(null),this.items.splice(0,this.items.length,...Bm(i.it)),i.land&&(this.land.restore(i.land),this.cb.ground()),this.rebuild(),this.soon(),this.cb.save(),this.cb.hist&&this.cb.hist(),!0):!1}undo(){return this.swap(this.undoL,this.redoL)}redo(){return this.swap(this.redoL,this.undoL)}enter(){this.on=!0}leave(){this.on=!1,this.pick(null),this.select(null),this.setTerrain(!1),this.setErase(!1)}setTerrain(t){this.terrain=t,this.ring.visible=!1,t&&(this.pick(null),this.select(null),this.erase=!1)}setErase(t){this.erase=t,t&&(this.pick(null),this.select(null),this.terrain=!1,this.ring.visible=!1)}ghostGeo(){this.ghost.geometry=Js(this.tool,this.next%Ae[this.tool].v),this.ghost.scale.setScalar(this.size),this.cb.tool&&this.cb.tool()}pick(t){this.ghost&&(this.g.remove(this.ghost),this.ghost=null),this.tool=t,t&&(this.select(null),this.terrain=this.erase=!1,this.ring.visible=!1,this.size=1,this.cycle=!!fM[Ae[t].cat],this.cycle||(this.next=0),this.ghost=new Ue(Js(t,this.next%Ae[t].v),this.gm),this.ghost.visible=!1,this.ghost.rotation.y=this.rot,this.g.add(this.ghost)),this.cb.tool&&this.cb.tool()}tune(t){this.tool&&(t==="rl"||t==="rr"?(this.rot+=(t==="rl"?1:-1)*Math.PI/12,this.ghost.rotation.y=this.rot):t==="look"?(this.next++,this.cycle=!1):t==="big"?this.size=+ie(this.size*1.12,.4,3).toFixed(2):t==="small"&&(this.size=+ie(this.size/1.12,.4,3).toFixed(2)),this.ghostGeo())}why(t,e,i,s){let r=Ae[t],a=be(e,i),o=Tr(e,i);return o!==null&&!r.water?"M\xF3n n\xE0y c\u1EA7n \u0111\u1EB7t tr\xEAn \u0111\u1EA5t":o===null&&a>=.15&&r.land===!1?"M\xF3n n\xE0y \u0111\u1EB7t tr\xEAn m\u1EB7t n\u01B0\u1EDBc":Math.hypot(e,i)>40?"Xa qu\xE1, \u0111\u1EB7t g\u1EA7n \u0111\u1EA3o h\u01A1n nh\xE9":r.lift?null:wi(e,i)<.35&&!(r.water&&a<0)&&!r.over?"Ch\u1ED7 n\xE0y d\xE0nh cho h\u1EA3i \u0111\u0103ng, h\u1ED3 v\xE0 b\u1EBFn t\xE0u":wi(e,i)<.5&&e>2.4&&e<14.6&&i>6.4?"Ch\u1ED7 n\xE0y d\xE0nh cho b\u1EBFn t\xE0u":!this.force&&!r.line&&!r.flat&&this.items.some(l=>{let c=Ae[l.k];return l!==s&&!c.line&&!c.flat&&!c.lift&&Math.hypot(l.x-e,l.z-i)<(c.r+r.r)*.36})?"Ch\u1ED7 n\xE0y \u0111\xE3 c\xF3 \u0111\u1ED3. Gi\u1EEF Shift \u0111\u1EC3 \u0111\u1EB7t ch\u1ED3ng l\xEAn":null}at(t,e){return this.ray.setFromCamera(e,t),this.land.hit(this.ray.ray)}itemAt(t,e,i){this.ray.setFromCamera(e,t);let s=[];for(let o of this.groups.values())o.list.length&&(s.push(o.mesh),o.part&&s.push(o.part));let r=this.ray.intersectObjects(s,!1)[0],a=this.land.hit(this.ray.ray,!1);if(r&&!(a&&a.distanceTo(this.ray.ray.origin)<r.distance-.25))return r.object.userData.list[r.instanceId];if(i&&a){let o=null,l=.45;for(let c of this.items){let h=Math.hypot(c.x-a.x,c.z-a.z);h<l&&(l=h,o=c)}return o}return null}add(t,e,i,s,r,a=1,o){if(this.items.length>=Om)return this.cb.say("\u0110\u1EA3o \u0111\xE3 c\xF3 "+Om+" m\xF3n, h\xE3y x\xF3a b\u1EDBt"),null;let l=o?null:this.before(),c={k:t,x:+e.toFixed(2),z:+i.toFixed(2),r:+s.toFixed(2),v:r%Ae[t].v,c:a,pop:0};return this.items.push(c),this.dirty(this.key(c)),this.flush(),l&&this.commit(l),c}remove(t,e){let i=this.items.indexOf(t);if(i<0)return;let s=e?null:this.before();this.sel===t&&this.select(null),this.items.splice(i,1),this.dirty(this.key(t)),this.flush(),s&&this.commit(s)}edit(t,e,i){let s=this.before();this.dirty(this.key(t)),Object.assign(t,e),t.r=+t.r.toFixed(2),this.dirty(this.key(t)),this.flush(),this.place(),this.commit(s,i)}select(t){this.sel=t,this.mark.visible=!!t,this.mark.material.color.set("#ffd24d"),this.place(),this.cb.selected(t)}place(){let t=this.sel;if(!t)return;let e=Ae[t.k];this.mark.position.set(t.x,Math.max(this.y(t),0)+.1,t.z),this.mark.rotation.y=t.r;let i=t.c||1,[s,r]=e.oval||[e.r,e.r];this.mark.scale.set((s+.15)*i,1,(r+.15)*i)}act(t){let e=this.sel;if(!e)return;let i=e.c||1;if(t==="rl")this.edit(e,{r:e.r+Math.PI/12},"r");else if(t==="rr")this.edit(e,{r:e.r-Math.PI/12},"r");else if(t==="big")this.edit(e,{c:+ie(i*1.12,.4,3).toFixed(2)},"c");else if(t==="small")this.edit(e,{c:+ie(i/1.12,.4,3).toFixed(2)},"c");else if(t==="up")this.edit(e,{y:+ie((e.y||0)+.15,-2,6).toFixed(2)},"y");else if(t==="dn")this.edit(e,{y:+ie((e.y||0)-.15,-2,6).toFixed(2)},"y");else if(t==="look")this.edit(e,{v:((e.v||0)+1)%Ae[e.k].v},"v");else if(t==="del")this.remove(e);else if(t==="dup"){for(let s=0;s<24;s++){let r=s*1.05,a=Ae[e.k].r*(1.5+s*.1)*i,o=e.x+Math.cos(r)*a,l=e.z+Math.sin(r)*a;if(!this.why(e.k,o,l)){let c=this.add(e.k,o,l,e.r,e.v||0,i);c&&(e.y&&(c.y=e.y),this.dirty(this.key(c)),this.flush(),this.select(c));return}}this.cb.say("Kh\xF4ng c\xF2n ch\u1ED7 tr\u1ED1ng b\xEAn c\u1EA1nh")}}nudge(t,e){let i=this.sel;if(!i)return;let s=+(i.x+t).toFixed(2),r=+(i.z+e).toFixed(2),a=this.force;this.force=!0;let o=this.why(i.k,s,r,i);this.force=a,o?this.cb.say(o):this.edit(i,{x:s,z:r},"n")}replace(t,e=!0){let i=this.before(e);this.select(null),this.pick(null);let s=t(this.land);this.items.splice(0,this.items.length,...kl(s)),e&&this.cb.ground(),this.rebuild(),this.commit(i)}resetAll(){this.replace(t=>(t.reset(),Ul(be,Vm)))}clearItems(){this.replace(()=>[],!1)}down(t,e){if(this.terrain){let r=this.at(t,e);if(!r)return!1;let a=this.brush.t,o=be(r.x,r.z)<.2&&_i(r.x,r.z)===null;if((a==="lake"||a==="river")&&o)return this.cb.say("Ch\u1ED7 n\xE0y l\xE0 bi\u1EC3n, h\xE3y b\u1EAFt \u0111\u1EA7u tr\xEAn \u0111\u1EA5t"),!0;if(this.snap=this.before(!0),a==="river")return this.route=[[r.x,r.z]],this.trace(),!0;if(a==="mount"){let l=this.land.mount(r.x,r.z,this.brush.r,this.brush.s,t.position.x-r.x,t.position.z-r.z);return l?(this.land.restore(this.snap.land),this.cb.water(),this.cb.say(l)):(this.finish(this.snap),this.cb.say("\u0110\xE3 d\u1EF1ng h\u1ED3 tr\xEAn n\xFAi v\xE0 th\xE1c. Ctrl+Z \u0111\u1EC3 b\u1ECF")),!0}return this.painting=r,this.ref=a==="lake"?_i(r.x,r.z)??be(r.x,r.z)-.1:be(r.x,r.z),this.fixedHit=!1,this.stroke(.03),!0}if(this.erase)return this.wiped={b:this.before(),n:0},this.wipe(t,e),!0;if(this.tool){let r=this.at(t,e);if(!r||!Ae[this.tool].line)return!1;let o=this.before();return this.placeAt(r,!0)&&(this.line={x:r.x,z:r.z,n:1,b:o}),!0}let i=this.itemAt(t,e);if(!i)return!1;this.select(i);let s=zm.set(i.x,this.y(i),i.z).project(t);return this.drag={i,x:i.x,z:i.z,ok:[i.x,i.z],ox:s.x-e.x,oy:s.y-e.y,sx:e.x,sy:e.y,moved:!1,b:this.before()},!0}wipe(t,e){let i=this.itemAt(t,e);i&&(this.remove(i,!0),this.wiped.n++)}move(t,e,i){if(this.terrain){let s=this.at(t,e);if(this.ringAt(s),this.painting&&s&&(this.painting=s),this.route&&s&&i){let r=this.route[this.route.length-1];Math.hypot(r[0]-s.x,r[1]-s.z)>.3&&(this.route.push([s.x,s.z]),this.trace())}return}if(this.erase){this.wiped&&i&&this.wipe(t,e);return}if(this.tool){let s=this.at(t,e);if(this.ghost.visible=!!s,!s)return;this.line&&i&&this.lineTo(s);let r=this.why(this.tool,s.x,s.z),a=Ae[this.tool];this.ghost.position.set(s.x,this.y({k:this.tool,x:s.x,z:s.z})+(a.float?(a.lift||0)*this.size+.35:0),s.z),this.ghost.rotation.y=this.rot,this.gm.emissive.set(r?"#e8412f":"#2fbf6a"),this.gm.emissiveIntensity=r?.8:.22;return}if(this.drag&&i){let s=this.drag,r=s.i;if(!s.moved&&Math.hypot((e.x-s.sx)*t.aspect,e.y-s.sy)<.012)return;let a=this.at(t,gM.set(e.x+s.ox,e.y+s.oy));if(!a||Math.hypot(a.x,a.z)>40)return;s.moved=!0,r.x=+a.x.toFixed(2),r.z=+a.z.toFixed(2),s.bad=this.why(r.k,r.x,r.z,r),s.bad||(s.ok=[r.x,r.z]),this.mark.material.color.set(s.bad?"#ff5a45":"#ffd24d"),this.dirty(this.key(r)),this.flush(),this.place()}}finish(t){this.rebuild(),this.place(),this.cb.ground(),this.commit(t)}trace(){this.wire||(this.wire=new Vs(new Ce,new Gs({color:"#7fe3ff",depthTest:!1,transparent:!0})),this.wire.renderOrder=20,this.wire.frustumCulled=!1,this.ring.parent.add(this.wire)),this.wire.visible=!!this.route,this.route&&(this.wire.geometry.setFromPoints(this.route.map(([t,e])=>new I(t,Math.max(be(t,e),0)+.15,e))),this.wire.geometry.attributes.position.needsUpdate=!0)}up(){if(this.route){let t=this.route,e=this.snap;this.route=null,this.wire.geometry.dispose(),this.wire.geometry=new Ce,this.trace();let i=0;for(let r=1;r<t.length;r++)i+=Math.hypot(t[r][0]-t[r-1][0],t[r][1]-t[r-1][1]);let s=this.land.stream(i<.9?this.land.descend(t[0][0],t[0][1]):t,ie(this.brush.r*.3,.3,1.5));s?(this.land.restore(e.land),this.cb.water(),this.cb.say(s)):this.finish(e);return}if(this.painting&&(this.painting=null,this.finish(this.snap),this.fixedHit&&this.cb.say("\u0110\u1EA5t quanh h\u1EA3i \u0111\u0103ng, h\u1ED3 v\xE0 b\u1EBFn t\xE0u \u0111\u01B0\u1EE3c gi\u1EEF nguy\xEAn")),this.wiped){let t=this.wiped;this.wiped=null,t.n&&(this.commit(t.b),this.cb.say(`\u0110\xE3 x\xF3a ${t.n} m\xF3n. Ctrl+Z \u0111\u1EC3 l\u1EA5y l\u1EA1i`))}if(this.drag){let t=this.drag,e=t.i;this.drag=null,t.moved&&(t.bad&&([e.x,e.z]=t.ok,this.cb.say(t.bad),this.dirty(this.key(e)),this.flush()),this.mark.material.color.set("#ffd24d"),this.place(),(e.x!==t.x||e.z!==t.z)&&this.commit(t.b))}if(this.line){let t=this.line.b;this.line=null,this.commit(t)}}click(t,e){if(this.tool&&!Ae[this.tool].line){let i=this.at(t,e);i&&this.placeAt(i)}else!this.tool&&!this.terrain&&!this.erase&&this.select(this.itemAt(t,e,!0))}placeAt(t,e){let i=this.why(this.tool,t.x,t.z);return i?(this.cb.say(i),!1):this.add(this.tool,t.x,t.z,this.rot,this.next,this.size,e)?(!e&&this.cycle&&(this.next++,this.ghostGeo()),!0):!1}lineTo(t){let e=Ae[this.tool].line*this.size,i=this.line;for(let s=0;s<40;s++){let r=t.x-i.x,a=t.z-i.z,o=Math.hypot(r,a);if(o<e)return;let l=Math.atan2(-a,r),c=this.items[this.items.length-1];if(i.n===1&&c&&c.k===this.tool){c.r=+l.toFixed(2),c.x=+(i.x+r/o*e/2).toFixed(2),c.z=+(i.z+a/o*e/2).toFixed(2),this.rot=l,i.x+=r/o*e,i.z+=a/o*e,i.n=2,this.dirty(this.key(c)),this.flush();continue}let h=i.x+r/o*e/2,d=i.z+a/o*e/2;i.x+=r/o*e,i.z+=a/o*e,this.rot=l,this.why(this.tool,h,d)||this.add(this.tool,h,d,l,this.next,this.size,!0)}}ringAt(t){if(this.ring.visible=!!t,!t)return;let e=this.ring.geometry.attributes.position,i=this.brush.r;for(let s=0;s<72;s++){let r=s/72*Math.PI*2,a=t.x+Math.cos(r)*i,o=t.z+Math.sin(r)*i;e.setXYZ(s,a,Math.max(be(a,o),0)+.06,o)}e.needsUpdate=!0}stroke(t){let e=this.painting,i=this.brush;this.land.brush(i.t,e.x,e.z,i.r,i.s,t,this.ref)&&(this.fixedHit=!0),this.cb.water(),this.ringAt(e);let s=0;for(let r of this.items)Math.hypot(r.x-e.x,r.z-e.z)<i.r*1.6+.6&&(this.dirty(this.key(r)),s++);s&&this.flush()}},uM=new Be,Sd=new Be,bd=new Be,km=new pi,zm=new I,Gm=new Fn,pM=new I,mM=new jt,gM=new lt,Ad=class{constructor(t){this.R=t,this.c=new Map,this.S=new Br,this.cam=new Xn(24,1,.1,100);let e=new qs("#fff4e0",3.1);e.position.set(-2.5,4,4);let i=new qs("#bcd4ff",1);i.position.set(4,1,-1),this.S.add(e,i,new Gr("#dfeaff","#8d8a70",1.5)),this.m=new Ue(new Ce,rs()),this.p=new Ue(new Ce,rs()),this.S.add(this.m,this.p),this.rt=new gn(168,168,{samples:4})}get(t,e=0){let i=t+e;if(this.c.has(i))return this.c.get(i);let s=Ae[t],r=168,a=this.R,o=s.float?-99:s.water?-.35:-.05,l=Js(t,e).clone(),c=l.attributes.position;for(let v=0;v<c.count;v++)c.getY(v)<o&&c.setY(v,o);this.m.geometry=l,l.computeBoundingBox();let h=l.boundingBox.clone();this.p.visible=!!s.part,s.part&&(this.p.geometry=Js(t,0,!0),this.p.position.set(...s.part.off),this.p.geometry.computeBoundingBox(),h.union(this.p.geometry.boundingBox.clone().translate(this.p.position))),s.float||(h.min.y=Math.max(h.min.y,-.12));let d=h.getCenter(new I),u=h.getSize(new I),f=Math.max(u.y*.56,Math.hypot(u.x,u.z)*.46,.18),g=f/Math.sin(12*Math.PI/180);this.cam.position.set(d.x+g*.5,d.y+g*.36,d.z+g*.8),this.cam.lookAt(d);let y=new Uint8Array(r*r*4),m=a.getRenderTarget(),p=a.getClearAlpha(),x=a.getClearColor(new jt);a.setClearColor(0,0),a.setRenderTarget(this.rt),a.clear(),a.render(this.S,this.cam),a.readRenderTargetPixels(this.rt,0,0,r,r,y),a.setRenderTarget(m),a.setClearColor(x,p);let _=document.createElement("canvas");_.width=_.height=r;let M=_.getContext("2d"),T=M.createImageData(r,r);for(let v=0;v<r;v++)for(let S=0;S<r;S++){let L=((r-1-v)*r+S)*4,C=(v*r+S)*4,B=y[L+3];for(let G=0;G<3;G++)T.data[C+G]=B?255*Math.pow(Math.min(1,y[L+G]/B),1/2.2):0;T.data[C+3]=B}M.putImageData(T,0,0),l.dispose();let w=_.toDataURL("image/png");return this.c.set(i,w),w}};var er=Math.PI,nr=1,Pu=2,Xm=3,ra=4,xM=5;var Ps=7,vM=8,Iu=9,yM=(n,t)=>wi(n,t)>.9&&Qr(n,t)<.75&&be(n,t)>.75;function _M(n,t){let e=[],i=Ht(t),s=(a,o,l,c=1)=>e.some(h=>{let d=Ae[h.k];return!d.line&&!d.flat&&!d.lift&&Math.hypot(h.x-o,h.z-l)<(d.r*h.c+Ae[a].r*c)*.8}),r={L:e,r:i,land:n,add(a,o,l,c=0,h=0,d=1,u={}){return e.push({k:a,x:+o.toFixed(2),z:+l.toFixed(2),r:+c.toFixed(2),v:h%Ae[a].v,c:d,...u}),r},ext(a,o,l,c=1.25){return n.brush("flat",a,o,l,1,1,c),r},soft(a,o,l,c=2){for(let h=0;h<c;h++)n.brush("smooth",a,o,l,1,.4);return r},paint(a,o,l,c){return n.brush(a,o,l,c),r},all(a){return n.brush(a,0,0,40),r},trail(a,o,l=.7){for(let c=1;c<o.length;c++){let[h,d]=o[c-1],[u,f]=o[c],g=Math.ceil(Math.hypot(u-h,f-d)/(l*.6));for(let y=0;y<=g;y++)n.brush(a,h+(u-h)*y/g,d+(f-d)*y/g,l)}return r},line(a,o,l=0){let c=Ae[a].line;for(let h=1;h<o.length;h++){let[d,u]=o[h-1],[f,g]=o[h],y=Math.hypot(f-d,g-u),m=Math.max(1,Math.round(y/c)),p=Math.atan2(-(g-u),f-d);for(let x=0;x<m;x++){let _=d+(f-d)*(x+.5)/m,M=u+(g-u)*(x+.5)/m;wi(_,M)>.5&&r.add(a,_,M,p,l)}}return r},strew(a,o,[l,c,h,d],u={}){for(let f=0,g=0;f<o*40&&g<o;f++){let y=a[i()*a.length|0],m=Ae[y],p=l+i()*(h-l),x=c+i()*(d-c),_=+((u.c||.85)+i()*(u.dc??.35)).toFixed(2),M=Tr(p,x)!==null;(u.sea?!(be(p,x)<(u.deep??-.5))||wi(p,x)<.9||p>14.5&&x<7:M||wi(p,x)<.85||Qr(p,x)>.8||be(p,x)<(u.min??.5))||s(y,p,x,_)||(u.avoid||[]).some(([T,w,v])=>Math.hypot(T-p,w-x)<v)||e.some(T=>(Ae[T.k].flat||Ae[T.k].line)&&Math.hypot(T.x-p,T.z-x)<.75+m.r*_*.6)||(r.add(y,p,x,i()*6.28,i()*4|0,_),g++)}return r}};return r}var MM=[-13.5,-6.5,-2.8,6.5];var wM=[10.8,-.4,13.6,5.5],Is=[-14,-8,14,8],aa=[{id:"goc",n:"\u0110\u1EA3o ban \u0111\u1EA7u",d:"Ng\xF4i nh\xE0 m\xE1i ng\xF3i, c\u1ED1i xay gi\xF3 v\xE0 r\u1EEBng th\xF4ng",f:()=>Ul(be,yM)},{id:"trong",n:"\u0110\u1ED3ng c\u1ECF tr\u1ED1ng",d:"\u0110\u1EA5t r\u1ED9ng, b\u1EB1ng ph\u1EB3ng, t\u1EF1 x\xE2y t\u1EEB \u0111\u1EA7u",f(n){return n.ext(-9,1,10).ext(-4,9,8).ext(-13,8,8).soft(-9,5,14,2).all(nr),n.L}},{id:"lang",n:"L\xE0ng qu\xEA Vi\u1EC7t",d:"Nh\xE0 ng\xF3i, c\xE2y \u0111a, \u0111\u1ED3ng l\xFAa, tr\xE2u v\xE0 ao sen",f(n){n.ext(-9,0,8,1.2).ext(-8,9,8.5,1.1).ext(-2,6,5,1.1).soft(-8,5,13).all(nr),n.land.brush("lake",-4.2,10.2,1.9,.3,.02,.9),n.trail(ra,[[-13,3.2],[-8,3],[-3,2.7],[2.6,2.4],[5.4,4.8]]).trail(ra,[[-8,3],[-8.4,8],[-8,14]]).trail(ra,[[-3,2.7],[-2.6,7]],.5),n.add("viet",-10.6,.2,.1).add("viet",-5.6,-.2,-.12,2).add("hut",-12.6,5.2,.7).add("viet",1,4.7,-.2,1,.85).add("onepillar",-4.2,10.2,0).add("banyan",-5.5,5.5,0,0,1.1).add("well",-3.1,4.6).add("stall",-7,4.9,.2,2).add("neu",-8,.9,0);for(let[t,e,i]of[[-11.2,8.6,0],[-11.2,10.6,1],[-13.6,9.6,0],[-11,12.7,1]])n.add("rice",t,e,0,i);n.add("buffalo",-9.2,11.6,.8).add("buffalo",-13.9,11.9,2,1).add("farmer",-9.4,9.4,.5).add("farmer",-12.6,7.4,-.6,1).add("aodai",-6.3,2.3,.4).add("kid",-4.3,4,0,2).add("aodai",-1,2.1,-.4,1).add("cyclo",-9.5,2.9,.05,1).add("moto",-1.6,3.6,.2);for(let[t,e]of[[-13.3,-.8],[-8.1,-1.8],[-3.2,-1.2],[-13.4,2],[3.2,5]])n.add("cau",t,e);for(let[t,e]of[[-13.2,-2.6],[-11.2,-3],[-9.4,-3.6],[-6,-3.4],[-14,6.6]])n.add("bamboo",t,e,t,1,1.1);for(let[t,e]of[[-7.8,-.2],[-12.9,-.1],[-3.4,.6]])n.add("banana",t,e,t);for(let t=0;t<5;t++){let e=t*1.257;n.add("lotus",-4.2+Math.cos(e)*1.35,10.2+Math.sin(e)*1.35,e,t)}return n.add("duck",-5.3,11.3,1).add("duck",-3.2,9,2,1).add("hay",-7.2,7).add("hay",-6.4,7.9,1).add("chicken",-6.9,1.4).add("chicken",-7.5,1.7,2,1).add("dog",-11.6,2.4,1).add("basket",-15.9,13.4).add("basket",.4,11.2,1).add("fishrack",-2,8.2,.3).add("phuong",1.7,2.4+.9,0,0,.8).add("mai",-9.1,1.7,0,0,.7).add("redlan",-3.9,1.5).add("redlan",-7.3,1.7).add("laundry",-10.7,-2.1,.1).add("redlan",4,3.1),n.strew(["tree","bush","banana","flowers"],22,Is).strew(["lantern"],3,wM).strew(["cau","bush"],6,[-14,7,-1,15]),n.L}},{id:"tuyet",n:"L\xE0ng tuy\u1EBFt",d:"Nh\xE0 g\u1ED7, c\xE2y th\xF4ng Noel, tu\u1EA7n l\u1ED9c v\xE0 ng\u01B0\u1EDDi tuy\u1EBFt",f(n){n.ext(-9,1,8,1.3).ext(-10,9,7,1.2).soft(-9,5,12).all(xM).trail(Xm,[[-12.5,3],[-7,3.1],[-1,2.8],[3,2.3],[5.6,4.8]],.6),n.add("xmas",-7.4,1.2,0,0,1.35).add("cabin",-11,.3,.3).add("cabin",-4.4,.1,-.25,1).add("cottage",-10.8,6.6,.35,1).add("ginger",-5.6,5.6,-.4).add("igloo",-13,11,.5).add("igloo",-10.4,12.2,-.2,0,.8).add("cabin",1.8,4.5,-.3,2,.9),n.add("sleigh",-8,4.2,.2).add("reindeer",-6.4,3.9,1.77).add("reindeer",-6.2,4.7,1.77).add("santa",-8.6,2.9,.3).add("snowman",-3,4.2,.2).add("snowman",-12.8,3.9,.7,1).add("gifts",-7.9,2.3).add("gifts",-6.7,2.2,1,1).add("gifts",-4.5,2.3,0,2).add("penguin",-11.7,10.4,.4).add("penguin",-11.2,10.9,.1).add("penguin",-8.6,11.4,-.4).add("fire",-7.9,8.9).add("logs",-9.3,8.7,.6).add("kid",-2.2,3.6,-.8,0).add("bear",-13.4,7.4,1,1);for(let[t,e]of[[-9.3,3.9],[-5.4,2.4],[-1.2,1.9],[3.9,3.2],[-9.2,5.2]])n.add("candy",t,e,0,t<-6?1:0);for(let[t,e]of[[-9,-.6],[-5.8,-1.5],[-2.4,1.3],[.2,3.7]])n.add("lamp2",t,e);return n.add("lampstring",-2.7,5.4,.2,1),n.strew(["snowpine"],34,Is,{c:.8,dc:.5}).strew(["snowpine","rock"],12,[-16,7,-5,15],{c:.8}).strew(["iceberg"],6,[-24,9,0,19],{sea:!0,deep:-1,c:.9,dc:.8}).add("seal",-14.9,13.6,1,0,1).add("seal",-7.6,14.2,0,1),n.L}},{id:"bien",n:"Khu ngh\u1EC9 d\u01B0\u1EE1ng bi\u1EC3n",d:"Bungalow tr\xEAn n\u01B0\u1EDBc, d\u1EEBa, h\u1ED3 b\u01A1i v\xE0 du thuy\u1EC1n",f(n){n.ext(-9,1,7.5,1.1).ext(-6,8,8,.75).soft(-7,5,12,3),n.paint(Pu,-7,9,7.5).paint(Pu,-13,3,4).paint(nr,-8,-1,5).trail(Ps,[[-10,2.6],[-5,2.8],[0,2.4],[5,3.4]],.6),n.add("villa",-8.3,-.4,.05,0).add("pool",-8,4.4,0).add("stilt",-12.4,.4,.4,1).add("minilight",-3.6,1.1,0,1).add("cafe",1.6,4.4,-.2,0,.95).add("ball",-3.4,7.8).add("cafeset",-.8,4.2,0,2).add("cafeset",-3.4,4.7,0,1),n.line("boardwalk",[[-12.6,8.4],[-17.5,8.4]]);for(let[t,e,i]of[[-19.3,6.6,1.57],[-19.3,10.4,1.57],[-16.4,5.4,.3],[-16.4,11.7,.2]])n.add("bungalow",t,e,i);n.line("plank",[[-17.6,8.4],[-20.6,8.4]]);for(let[t,e,i]of[[-10.6,7.6,0],[-8.2,8.8,1],[-5.8,7.6,2],[-3.6,9.4,3],[-9.6,11.2,2],[-6.4,11.4,0],[-1.4,7.7,1]])n.add("umbrella",t,e,.1*i,i);n.add("hammock",-11.7,5.4,.3,1).add("kid",-7.2,10,.3,2).add("kid",-5,9.3,-.3,1).add("guitar",-2.6,8.5,.1).add("sandbox",-4.6,11.4).add("crab",-8.6,12.7,.4).add("crab",-2.9,11.3,1).add("star",-7.6,13.3).add("star",-4.7,13,0,2).add("turtle",-10.9,12.7,.6).add("grill",-.2,5.3,0,1).add("chef",.3,5.9,0,1).add("flamingo",-11.8,11.2,1).add("flamingo",-12.3,11.8,2),n.add("yacht",-11,17.8,.3).add("kayak",-4,16.4,-.4,0).add("kayak",-1.6,14.8,.5,2).add("sail",1.8,17.9,.7,1).add("dolphin",-7.2,17.6,.8).add("dolphin",-5.6,18.5,.9).add("gull",-14,14.6,.4).add("kite",-2.4,10.4,.2,1).add("torch",-11.2,9.4).add("torch",-7,10.4).add("torch",-4.7,8.5).add("torch",-2.2,6.1);for(let[t,e]of[[-11.9,6.2],[-9.5,6.4],[-11.4,9.8],[-7.3,7],[-4.4,6.8],[-.6,6.6],[-5.6,3.5],[-10.8,3.3],[3,3.4],[-1.9,5.7]])n.add("palm",t,e,t*2,0,1+t*7%3*.05);return n.strew(["palm","hydrangea","fern","bush"],26,Is).strew(["flowers","fern"],8,MM),n.L}},{id:"nhat",n:"V\u01B0\u1EDDn Nh\u1EADt",d:"Hoa anh \u0111\xE0o, c\u1ED5ng \u0111\u1ECF, ch\xF9a th\xE1p v\xE0 h\u1ED3 c\xE1 koi",f(n){n.ext(-9,1,8,1.25).ext(-8,9,7,1.1).soft(-9,5,12).all(nr).paint(Iu,-12,6,3).paint(Iu,-3,5,2.4),n.land.brush("lake",-8.2,8.4,2.4,.35,.02,.95),n.trail(Ps,[[-13,2.6],[-8,2.9],[-3,2.8],[2,2.3],[5.6,4.7]],.55).trail(Ps,[[-8,2.9],[-8.2,5.2]],.5),n.add("pagoda",-11.2,-.2,.1,0,1.15).add("viet",-5.7,-.4,0,1,.9).add("onepillar",-8.2,8.4,0).add("torii",-8.1,4.3,0).add("torii",-8.05,3.5,0,0,.85).add("torii",-2.2,2.7,1.5,0,.8).add("torii",-18,9,.5,0,1.3).add("zen",-3.4,5.4,0).add("zen",-12.4,4.6,1.2).add("gazebo",1.6,4.4,.2,2).add("stonebridge",-6.2,11.6,-.6,0,.8);for(let t=0;t<4;t++){let e=t*1.57+.6;n.add("koi",-8.2+Math.cos(e)*1.65,8.4+Math.sin(e)*1.65,e,t)}n.add("lily",-9.7,9.6).add("lily",-6.7,7.3,1,1).add("swan",-6.6,9.3,1);for(let[t,e]of[[-10,3.7],[-6.2,3.8],[-3.6,3.7],[-11.6,7.4],[-4.9,8.2],[.2,3.3],[-9.6,1.6],[-6.4,1.7]])n.add("stonelamp",t,e);for(let[t,e]of[[-13,1.2],[-8.4,.4],[-3,.6],[-13.2,7.6],[-11.4,10.8],[-5,5.8],[-3.6,9.4],[3.3,3.8],[-9.6,12.4],[-.4,5.3],[-7,-2.7]])n.add("blossom",t,e,t*3,0,1.05);for(let[t,e]of[[-12.6,-3],[-10,-3.2],[-4,-2.4]])n.add("bamboo",t,e,t,0,1.1);for(let[t,e]of[[-4.6,4.2],[-11.2,5.5],[.4,4.6]])n.add("bonsai",t,e,t);return n.add("panda",-10.8,-2.1,.4).add("lionstone",-12.4,1.8,0).add("lionstone",-10,1.9,0).add("skylan",-14,10).add("skylan",-4.6,12.6,0,1).add("skylan",-11,13.6,0,2),n.strew(["maple","blossom","topiary","bush"],20,Is).strew(["blossom","fern"],8,[-14,8,-2,15]),n.L}},{id:"nongtrai",n:"N\xF4ng tr\u1EA1i",d:"Nh\xE0 kho \u0111\u1ECF, ru\u1ED9ng ng\xF4, b\xF2 c\u1EEBu v\xE0 m\xE1y c\xE0y",f(n){n.ext(-9,1,8.5,1.25).ext(-8,10,8.5,1.15).ext(0,6,4,1.1).soft(-8,5,13).all(nr).paint(vM,-12,11,3).trail(ra,[[-13,3.4],[-7,3.5],[-1,2.8],[3,2.4],[5.6,4.8]],.75).trail(ra,[[-7,3.5],[-7,14]],.7),n.add("barn",-10.6,.3,.1,0,1.15).add("silo",-12.9,-.4).add("silo",-13.4,1.3,0,1,.9).add("stable",-6.2,.2,-.05,0).add("windmill",-2.9,.2,.2,0,.8).add("cottage",1.4,4.9,-.2,0,.8).add("coop",-3.3,4.9,-.3).add("watertower",-8.4,-1.4,0,0,.9).add("greenhouse",-4.2,7.6,.1).add("tractor",-8.6,4.2,.2).add("truck",-4.6,3.2,-.05,3),n.add("corn",-10.4,6.6,0).add("corn",-10.4,8.4,0).add("wheat",-10.5,10.5,0).add("wheat",-10.5,12.4,0).add("cabbage",-13.4,6.6,0).add("melon",-13.4,8.6).add("pumpkin",-4.4,10.1).add("sunflower",-13.2,10.6,0,0,1.2).add("sunflower",-13.3,11.8,1,0,1.2).add("scarecrow",-12,7.6,.3).add("beehive",-1.4,7.7).add("beehive",-.5,8,.4),n.line("fence",[[-6,11.2],[-2.8,11.2],[-2.8,14],[-6,14],[-6,11.2]]);for(let[t,e,i]of[["cow",-5,12.6],["cow",-3.6,13.3],["sheep",-3.1,12.4],["sheep",-4.5,13.5],["goat",-5.4,13.5]])n.add(t,e,i,e*2,(e*-3|0)%4,1);return n.add("horse",-7.7,1.9,.8).add("horse",-5,1.7,-.6,1).add("pig",-12,3).add("pig",-11.4,2.5,2).add("chicken",-3,6).add("chicken",-2.4,5.7,1,1).add("chicken",-3.9,6.1,2).add("dog",-.6,3.6,.4).add("farmer",-8.9,5.4,.4).add("farmer",-8.3,10.2,1.4,2).add("hay",-9,2.4,.4).add("hay",-8.5,1.9,1).add("hay",-12.4,13.4,.5).add("hay",-7.9,12.9,1).add("barrow",-5.9,5.4,.5,1).add("cart",-5.8,8.2,1.4,3).add("laundry",.2,6.9,.1).add("mail",-.2,4.1),n.strew(["apple","tree","bush","flowers"],30,Is).strew(["tree","bush"],8,[-15,6,0,16]),n.L}},{id:"thanh",n:"V\u01B0\u01A1ng qu\u1ED1c trung c\u1ED5",d:"L\xE2u \u0111\xE0i, t\u01B0\u1EDDng th\xE0nh, hi\u1EC7p s\u0129 v\xE0 th\xE1p ph\xF9 th\u1EE7y",f(n){n.ext(-9,2,9,1.4).ext(-8,9,8.5,1.3).soft(-9,6,12,1).ext(-9,.2,4.4,2.1).all(nr).trail(Ps,[[-9,3.4],[-8.4,7],[-8,13.2]],.75).trail(Ps,[[-8.4,6.2],[-3,3.4],[2.4,2.4],[5.6,4.8]],.6).paint(Ps,-9,1.2,3.2),n.add("castle",-9,.1,0,0,1.35),n.line("rampart",[[-14.2,11.8],[-9.3,11.8]]).line("rampart",[[-6.7,11.8],[-1.6,11.8]]).line("rampart",[[-14.2,5.6],[-14.2,11.8]]).line("rampart",[[-1.6,7.8],[-1.6,11.8]]),n.add("rampgate",-8,11.8,0,0,1.1);for(let[t,e]of[[-14.2,11.8],[-1.6,11.8],[-14.2,5.2],[-1.6,7.4]])n.add("watch",t,e,0,1,1,{y:.3});return n.add("wizard",-3.6,.2,0,0,.95).add("church",-11.9,7.6,.25,1,.85).add("stall",-5.9,6.4,-.3,0).add("stall",-5,8.6,-.5,1).add("tent",-3.8,9.9,-.4,0).add("tent",-10.8,10.2,.4,1).add("stable",1.7,4.8,-.2,1,.85).add("well",-8.2+1.9,9.9).add("fountain",-9.4,9,0,0,.8),n.add("knight",-8.9,12.7,0).add("knight",-7.1,12.7,0,1).add("knight",-9.9,3.7,.1).add("knight",-7.6,3.7,-.1,1).add("princess",-8.7,4.6,0).add("wizardman",-4.3,2.1,.3).add("horse",-6.9,7.7,1.2,1).add("dragon",-2.9,13.6,.5,0,1.25).add("cannon",-11.4,12.9,-1.57).add("cannon",-4.6,12.9,-1.57).add("target",-12.9,9.9,.8).add("statue",-11,4.6,.3).add("chest",-10.4,1.9+1,.4).add("torch",-9.7,11).add("torch",-6.3,11).add("torch",-10,5.4).add("torch",-7,5.2).add("flag",-11.8,3,0,0).add("flag",-6.3,3.1,0,1).add("barrel",-4.6,6.9).add("barrel",-4.2,7.2,1).add("crates",-6.7,5.5).add("eagle",-13,2.6),n.strew(["tree","pine","cypress","bush"],36,Is,{avoid:[[-9,1,4.6]]}).strew(["pine","rock"],8,[-15,12.4,0,17]),n.L}},{id:"pho",n:"Ph\u1ED1 nh\u1ECF",d:"\u0110\u01B0\u1EDDng nh\u1EF1a, chung c\u01B0, c\u1EEDa h\xE0ng v\xE0 xe c\u1ED9",f(n){n.ext(-9,1,9,1.2).ext(-8,9,9,1.2).ext(-1,5.5,4.5,1.2).soft(-8,5,13,1).ext(-8.5,5,9,1.2).all(nr),n.line("asphalt",[[-15,4],[-8.9,4]]).line("asphalt",[[-7.1,4],[1.9,4]]).line("asphalt",[[-8,4.9],[-8,10.1]]).line("asphalt",[[-8,11.9],[-8,14.9]]).line("asphalt",[[-14,11],[-8.9,11]]).line("asphalt",[[-7.1,11],[-2,11]]),n.add("junction",-8,4).add("junction",-8,11),n.add("cross",-9.6,4,0,0,1,{y:.02}).add("cross",-6.4,4,0,0,1,{y:.02}),n.add("flats",-12.9,1.2,0,0).add("sky",-10.4,1.1,0,0,.95).add("flats",-5.5,.9,0,1,.95).add("tubehouse",-8.3,1.4,0,1).add("tubehouse",-7.1,1.4,0,0).add("school",-12.2,7.4,0,0,.95).add("shop",-5.4,7.2,0,1).add("cafe",-2.9,7.1,0,0).add("clinic",-5,13.7,0).add("tubehouse",-12.9,13.9,0,2).add("tubehouse",-11.6,13.9,0,3).add("shop",-10.2,13.8+.3,0,0,.75).add("church",-2.9,.8,0,0,.8);for(let[t,e,i,s,r]of[["car",-13,3.6,er,0],["taxi",-11,4.4,0,0],["bus",-4.4,3.6,er,0],["car",-2,4.4,0,1],["police",-5.4,11.4,0,0],["truck",-11.6,10.6,er,1],["car",-7.6,7.6,er/2,3],["firetruck",-8.4,13.4,-er/2,0]])n.add(t,e,i,s,r);n.add("moto",.2,3.6,er,1).add("cyclo",-8.4,8.8,-er/2,0).add("foodtruck",-1.1,9.5,.2,1).add("busstop",-10.6,5.6,er,0);for(let[t,e]of[[-14.4,5.4],[-11.8,5.4],[-5.2,5.4],[-1.6,5.4],[-9.4,7.6],[-9.4,9.4],[-6.6,9.4],[-13.4,12.4],[-3,12.4]])n.add("lamp2",t,e);return n.add("signal",-9.3,5.3,0,0).add("signal",-6.7,2.7,er,2).add("signal",-9.3,12.3,0,2).add("phone",-4,5.6,0).add("vending",-4.2,7.9,0,1).add("bin",-3.5,5.6).add("billboard",1.4,5.8,-.2,0).add("cafeset",-2.2,8.7,0,0,.8).add("bench",-10.9,9.5,0).add("fountain",-4.6,9.3,0,0,.8).add("bike",-6.6,6,.3).add("kid",-12.6,9.2,.2).add("kid",-11.8,9.4,-.3,1).add("goal",-14.2,9.4,1.57).add("plane",-3,15.5,.5,1).add("cat",-3.2,9.9).add("dog",-6.1,12.6,1),n.strew(["tree","ginkgo","topiary","bush"],28,Is).strew(["tree","ginkgo","banglang"],10,[-15,5,0,16]),n.L}},{id:"congvien",n:"C\xF4ng vi\xEAn gi\u1EA3i tr\xED",d:"V\xF2ng quay, ng\u1EF1a g\u1ED7, r\u1EA1p xi\u1EBFc v\xE0 khinh kh\xED c\u1EA7u",f(n){n.ext(-9,1,8.5,1.2).ext(-8,9,8.5,1.2).ext(0,5.5,4,1.15).soft(-8,5,13,1).all(nr).paint(Ps,-8,6.4,3.2).trail(Ps,[[-8,6.4],[-3,3.6],[2.6,2.5],[5.6,4.8]],.7).trail(Ps,[[-8,6.4],[-8,14]],.75).trail(Ps,[[-13,4.6],[-8,6.4]],.6),n.add("ferris",-10.6,.4,.1,1,1.25).add("carousel",-8,6.4,0,0,1.05).add("circus",-12.6,9.6,.4,0).add("bouncy",-4.4,8.2,-.4,0).add("stage",-4.2,12.4,-.25,0).add("slide",-12.6,5.4,.3,1).add("trampoline",-5,5,0,0).add("seesaw",-10.9,5.9,.4).add("sandbox",-10.4,12.4).add("swing",-11.6,13.8,.2,1).add("pool",1.5,5,-.15,0,.8),n.add("foodtruck",-5.6,.8,-.1,2).add("stall",-3.4,1.2,-.1,0).add("stall",-7.6,1.6,0,1).add("heartarch",-8,14,0,0,1.05).add("balloon",-14.4,13.6,0,0,1.1,{y:2.5}).add("balloon",-2,15.6,0,1,1,{y:3.4}).add("balloon",-17.6,5,0,2,1,{y:4}).add("lampstring",-8.2,3.2,0,1).add("lampstring",-5.6,6.9,-.7,1).add("fwbox",-14.6,7.2).add("fwbox",-1.3,9.6).add("train",-6.4,10.4,.1,1,.8).add("wagon",-8.1+.1,10.55,.1,3,.8);for(let[t,e,i,s]of[["kid",-6.2,4.4,0],["kid",-10,4.2,1],["kid",-3.4,6.6,2],["kid",-9.6,9,3],["guitar",-4.4,12.4,1],["chef",-4.9,2.4,0],["princess",-6.6,8.6,0],["minibot",-9.8,7.9,1]])n.add(t,e,i,.1,s,1,t==="guitar"?{y:.45}:{});n.add("lionking",-13.4,7.2,.9).add("elephant",-13.8,12.2+.4,.9,1,.8);for(let[t,e]of[[-10.6,7.8],[-5.6,9.7],[-6.8,12.6],[-9.2,12.6],[-2.6,4.4],[-1,2]])n.add("lamp2",t,e);for(let[t,e]of[[-9.4,14.6],[-6.6,14.6],[-12.5,3.2]])n.add("ringbed",t,e,0,1,.8);return n.strew(["tree","blossom","topiary","flowers"],28,Is).strew(["tree","topiary","hydrangea"],10,[-15,7,0,16]),n.L}},{id:"phep",n:"R\u1EEBng ph\xE9p thu\u1EADt",d:"N\u1EA5m kh\u1ED5ng l\u1ED3, pha l\xEA, r\u1ED3ng v\xE0 th\xE1p ph\xF9 th\u1EE7y",f(n){n.ext(-9,1,8,1.4).ext(-8,9,7.5,1.1).soft(-9,5,12).all(Iu).ext(-11.5,.2,3.2,3).ext(-5.5,11.4,2.4,2),n.land.brush("lake",-8.6,7.2,1.9,.3,.02,.95),n.trail(ra,[[-13,4.6],[-9,4],[-3,3],[2.6,2.4],[5.6,4.8]],.5),n.add("wizard",-11.5,.1,.2,0,1.2).add("treehouse",-5.8,.4,.2,0,1.15).add("mush",-8.4,1.2,0,0,1.5).add("mush",-3.4,4.8,0,2,1.3).add("mush",-13,7.2,0,1,1.6).add("mush",-11.6,9.8,0,3,1.1).add("mush",-2.7,.9,0,1,.9).add("mush",1.2,4.9,0,0,1.4).add("mush",2.7,3.7,0,2,.8).add("stones",-9.6,12.2,0,0,.9).add("dragon",-5.5,11.4,.3,2,1.4).add("gazebo",-4.6,7.6,0,1,.9);for(let[t,e,i,s]of[[-10.9,5.6,0,1.2],[-6.4,5.4,1,1],[-13.7,2.7,2,1.1],[-3.6,9.9,0,1.2],[-7.4,9.9,3,1],[-.6,3.8,1,1],[3.6,4.5,2,.8],[-12.9,11.6,1,1.3],[-9.6,12.2,0,1.1],[-9,2.9,2,.7]])n.add("crystal",t,e,t,i,s);return n.add("wizardman",-9.6,3.2,.3).add("wizardman",-10.6,11.1,.4,1).add("princess",-4.6,7.6,0,3).add("gnome",-7.4,2.5,.3).add("gnome",-6.9,2.7,0,1).add("gnome",-2.4,4.1,.2,2).add("ghost",-12.4,5.9,.4).add("ghost",-1.6,1.9,.2).add("owl",-7,3.8,.3).add("frog",-10.4,7.8,1).add("frog",-6.9,6.7,2,1).add("lily",-8.2,7.6,0,2).add("lily",-9.4,6.6,1,1).add("swan",-8.4,6.4,1).add("butterfly",-5.4,4).add("butterfly",-11.4,7.6,1,1).add("butterfly",-.4,5.2,2,2).add("deer",-4,6.2,.8).add("fox",-12.2,3.6,1).add("chest",-6.6,12.6,.6).add("ufo",-16,12,0,1),n.strew(["tree","banglang","fern","mush","bush"],40,Is,{c:.8,dc:.5}).strew(["banglang","fern","tree","flowers"],14,[-15,6,-1,15]),n.L}},{id:"khunglong",n:"\u0110\u1EA3o kh\u1EE7ng long",d:"N\xFAi l\u1EEDa, kh\u1EE7ng long, d\u1EEBa v\xE0 l\u1EC1u th\xE1m hi\u1EC3m",f(n){n.ext(-9,1,8.5,1.3).ext(-8,9.5,8,1.1).soft(-9,5,13).all(nr).paint(Xm,-11,-.4,3.6).paint(Pu,-7,14,4).trail(ra,[[-12.5,6],[-7,5],[-2,3.2],[2.6,2.4],[5.6,4.8]],.7),n.land.brush("lake",-12,9.4,1.8,.3,.02,.9),n.add("volcano",-10.8,-.6,0,0,1.45).add("dino",-7.2,2.6,.5,0,2).add("dino",-2.8,8.2,-.5,1,1.6).add("longneck",-9.6,11.9,.9,0,1.6).add("longneck",-13.2,5.4,.5,1,1.2).add("dino",2,4.9,-.6,2,1.2).add("longneck",-4.4,.6,.4,2,1.05).add("fossil",-6,12.6,.3).add("cave",-2.9,1.3-.2,.1,0,.8).add("geyser",-8.2,5.4+.9,0,0,.9).add("totem",-11.6,13.2,.4).add("totem",-10.4,13.8,.2,0,.8).add("wreck",-1.2,13.4,.4),n.add("tent",-4.9,5.4+.4,-.3,2).add("fire",-5.4,7.3).add("logs",-6.6,7.2,.8).add("telescope",-4.4,7).add("car",-7.4,4.9,.1,2).add("heli",-3.6,11,.6,2).add("fisher",-5.9,6.3,.4,1).add("farmer",-6.4,6.4,-.2,2).add("crates",-3.8,5.2).add("turtle",-9,14.7,.5).add("eagle",-14,3).add("eagle",-5,10,1).add("whale",-14,17.6,.6).add("shark",1.8,17.2,1.2);for(let[t,e]of[[-13.8,3.2],[-13.8,11.3],[-3.4,12.7],[3.6,3.7],[-.6,5.2]])n.add("palm",t,e,t*3,0,1.15);return n.strew(["fern","fern","palm","banana","rock"],24,Is,{c:.8,dc:.4}).strew(["fern","fern","rock"],14,[-15,5,0,16],{c:.9,dc:.5}),n.L}}],qm=(n,t)=>{let e=aa.find(i=>i.id===t)||aa[0];return n.reset(),e.f(_M(n,1e3+aa.indexOf(e)*77))};var Cd=[{name:"H\xE0 N\u1ED9i",lat:21.0245,lon:105.8412},{name:"\u0110\xE0 N\u1EB5ng",lat:16.0678,lon:108.2208},{name:"TP. H\u1ED3 Ch\xED Minh",lat:10.823,lon:106.6296},{name:"H\u1EA3i Ph\xF2ng",lat:20.8648,lon:106.6835},{name:"\u0110\xE0 L\u1EA1t",lat:11.9465,lon:108.4419},{name:"C\u1EA7n Th\u01A1",lat:10.0371,lon:105.7883}],SM={0:"Tr\u1EDDi quang",1:"\xCDt m\xE2y",2:"C\xF3 m\xE2y",3:"Nhi\u1EC1u m\xE2y",45:"S\u01B0\u01A1ng m\xF9",48:"S\u01B0\u01A1ng m\xF9 \u0111\xF3ng b\u0103ng",51:"M\u01B0a ph\xF9n nh\u1EB9",53:"M\u01B0a ph\xF9n",55:"M\u01B0a ph\xF9n d\xE0y",56:"M\u01B0a ph\xF9n l\u1EA1nh",57:"M\u01B0a ph\xF9n l\u1EA1nh",61:"M\u01B0a nh\u1EB9",63:"M\u01B0a v\u1EEBa",65:"M\u01B0a to",66:"M\u01B0a b\u0103ng",67:"M\u01B0a b\u0103ng to",71:"Tuy\u1EBFt nh\u1EB9",73:"Tuy\u1EBFt r\u01A1i",75:"Tuy\u1EBFt d\xE0y",77:"H\u1EA1t tuy\u1EBFt",80:"M\u01B0a r\xE0o nh\u1EB9",81:"M\u01B0a r\xE0o",82:"M\u01B0a r\xE0o r\u1EA5t to",85:"M\u01B0a tuy\u1EBFt nh\u1EB9",86:"M\u01B0a tuy\u1EBFt",95:"D\xF4ng",96:"D\xF4ng k\xE8m m\u01B0a \u0111\xE1",97:"D\xF4ng m\u1EA1nh",99:"D\xF4ng m\u1EA1nh, m\u01B0a \u0111\xE1"},Lu=n=>SM[n]||"Kh\xF4ng r\xF5";function Rd(n,t=50,e=8){let i={51:.18,53:.28,55:.4,56:.25,57:.4,61:.35,63:.6,65:1,66:.4,67:.8,80:.45,81:.7,82:1,95:.85,96:.95,97:1,99:1}[n]||0,s={71:.35,73:.65,75:1,77:.4,85:.45,86:.9}[n]||0,r=n===45||n===48?1:i>.5||s?.3:0,a=ie(t/100);return(i||s)&&(a=Math.max(a,.8)),n===0&&(a=Math.min(a,.15)),{cloud:a,rain:i,snow:s,fog:r,thunder:n>=95,wind:ie(e/45)}}var zl=n=>n<=1?"clear":n===2?"part":n===3?"cloud":n<=48?"fog":n>=95?"storm":n>=71&&n<=77||n===85||n===86?"snow":"rain",Ed=(n,t)=>Date.parse(n+(n.length===16?":00Z":"T00:00:00Z"))-t*1e3;function bM(n){let t=n.utc_offset_seconds||0,e=n.hourly,i=n.daily,s=n.current;return{off:t,at:Date.now(),cur:{temp:s.temperature_2m,feels:s.apparent_temperature,hum:s.relative_humidity_2m,code:s.weather_code,cloud:s.cloud_cover,wind:s.wind_speed_10m},hours:e.time.map((r,a)=>({t:Ed(r,t),temp:e.temperature_2m[a],code:e.weather_code[a],cloud:e.cloud_cover[a],wind:e.wind_speed_10m[a],pop:e.precipitation_probability?e.precipitation_probability[a]:null})),days:i.time.map((r,a)=>({t:Ed(r,t),code:i.weather_code[a],max:i.temperature_2m_max[a],min:i.temperature_2m_min[a],sr:Ed(i.sunrise[a],t),ss:Ed(i.sunset[a],t)}))}}async function $m(n){let t=new URLSearchParams({latitude:(+n.lat).toFixed(2),longitude:(+n.lon).toFixed(2),timezone:"auto",forecast_days:6,wind_speed_unit:"kmh",current:"temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,cloud_cover,wind_speed_10m",hourly:"temperature_2m,weather_code,cloud_cover,wind_speed_10m,precipitation_probability",daily:"weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset"}),e=await fetch("https://api.open-meteo.com/v1/forecast?"+t);if(!e.ok)throw new Error("HTTP "+e.status);return bM(await e.json())}async function Ym(n){let t=await fetch("https://geocoding-api.open-meteo.com/v1/search?"+new URLSearchParams({name:n,count:6,language:"vi",format:"json"}));if(!t.ok)throw new Error("HTTP "+t.status);return((await t.json()).results||[]).map(e=>({name:e.name,sub:[e.admin1,e.country].filter(Boolean).join(", "),lat:e.latitude,lon:e.longitude}))}function Zm(){let t=Math.floor((Date.now()+252e5)/864e5)*864e5-252e5,e=[2,3,61,1,80,2],i=[...Array(144)].map((r,a)=>{let o=a%24,l=e[a/24|0];return{t:t+a*36e5,temp:21+5*Math.sin((o-9)/24*6.283)+(a/24|0)*.3,code:l,cloud:{1:20,2:45,3:85,61:95,80:85}[l],wind:9+o%6,pop:l>50?70:10}}),s=i[Math.floor((Date.now()-t)/36e5)];return{off:25200,at:Date.now(),sample:!0,cur:{temp:s.temp,feels:s.temp,hum:74,code:2,cloud:45,wind:11},hours:i,days:e.map((r,a)=>({t:t+a*864e5,code:r,max:26,min:18,sr:t+a*864e5+6.5*36e5,ss:t+a*864e5+17.35*36e5}))}}var jm="https://nominatim.openstreetmap.org/",Km="https://api.bigdatacloud.net/data/reverse-geocode-client?",TM=()=>new Promise(n=>{if(!navigator.geolocation)return n(null);let t=setTimeout(()=>n(null),21e3),e=i=>{clearTimeout(t),n(i)};navigator.geolocation.getCurrentPosition(i=>e(i.coords),()=>e(null),{enableHighAccuracy:!0,timeout:2e4,maximumAge:12e4})});async function Pd(n){let t=new AbortController,e=setTimeout(()=>t.abort(),12e3);try{let i=await fetch(n,{signal:t.signal});if(!i.ok)throw new Error("HTTP "+i.status);return await i.json()}finally{clearTimeout(e)}}var Du=n=>n.filter((t,e)=>t&&n.findIndex(i=>i&&i.toLowerCase()===t.toLowerCase())===e);function Jm(n,t=0){let e=t<400&&n.road?(t<45&&n.house_number?n.house_number+" ":"")+n.road:null,i=t<1500&&(n.neighbourhood||n.hamlet)||null,s=n.quarter||n.suburb||n.village||n.town||n.city_district||n.municipality||null,r=n.city_district||n.district||n.county||null,a=n.city||n.state||n.province||n.region||null,o=Du([e,i,s,r,n.town,a]);return{name:Du([e,s||i,a]).join(", ")||n.country||"V\u1ECB tr\xED hi\u1EC7n t\u1EA1i",addr:o.join(", ")}}var AM=(n,t)=>Math.hypot((n.lat-t.lat)*111e3,(n.lon-t.lon)*111e3*Math.cos(n.lat*Math.PI/180));async function Qm(n){let t=await TM();if(t){let i={lat:+t.latitude.toFixed(5),lon:+t.longitude.toFixed(5),acc:Math.round(t.accuracy||0),src:"gps",at:Date.now()};if(n&&n.src==="gps"&&n.addr&&AM(n,i)<80)return{...n,at:i.at,acc:Math.min(n.acc||1e9,i.acc)};try{let s=await Pd(jm+"reverse?"+new URLSearchParams({format:"jsonv2",lat:i.lat,lon:i.lon,zoom:18,addressdetails:1,"accept-language":"vi"}));if(s&&s.address)return{...i,...Jm(s.address,i.acc)}}catch{}try{let s=await Pd(Km+new URLSearchParams({latitude:i.lat.toFixed(2),longitude:i.lon.toFixed(2),localityLanguage:"vi"})),r=Du([s.locality,s.city||s.principalSubdivision]).join(", ");return{...i,name:r||"V\u1ECB tr\xED hi\u1EC7n t\u1EA1i",addr:""}}catch{return{...i,name:"V\u1ECB tr\xED hi\u1EC7n t\u1EA1i",addr:""}}}let e=await Pd(Km+new URLSearchParams({localityLanguage:"vi"}));if(typeof e.latitude!="number")throw new Error("no location");return{lat:+e.latitude.toFixed(2),lon:+e.longitude.toFixed(2),src:"ip",at:Date.now(),acc:0,addr:"",name:e.city||e.principalSubdivision||e.locality||"V\u1ECB tr\xED hi\u1EC7n t\u1EA1i"}}async function t1(n){return(await Pd(jm+"search?"+new URLSearchParams({format:"jsonv2",q:n,limit:6,addressdetails:1,"accept-language":"vi"}))).map(e=>{let i=Jm(e.address||{});return{name:e.name&&!i.name.includes(e.name)?e.name+", "+i.name:i.name,addr:e.display_name,sub:e.display_name,lat:+e.lat,lon:+e.lon}})}var oa=window.chrome&&window.chrome.webview,Pr=!!oa,e1={},ds=(n,t)=>(e1[n]||=[]).push(t),EM=n=>(e1[n.type]||[]).forEach(t=>t(n)),co=(n,t={})=>oa&&oa.postMessage(JSON.stringify({cmd:n,...t}));oa&&oa.addEventListener("message",n=>{try{EM(typeof n.data=="string"?JSON.parse(n.data):n.data)}catch(t){console.error(t)}});var n1="claude-island",i1=!1;function s1(n){if(i1)return;let t=JSON.stringify(n);if(oa)co("save",{data:t});else try{localStorage.setItem(n1,t)}catch{}}function r1(){return new Promise(n=>{if(!oa){let i=null;try{i=JSON.parse(localStorage.getItem(n1))}catch{}return n({state:i,theme:null})}let t=!1,e=i=>{t||(t=!0,n(i))};ds("boot",i=>{let s=null;try{s=i.state?JSON.parse(i.state):null}catch{}e({state:s,theme:i.theme})}),co("ready"),setTimeout(()=>{t||(i1=!0),e({state:null,theme:null})},15e3)})}var a1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var o1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var l1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var c1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var h1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var d1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var f1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var u1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var p1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var m1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var g1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var x1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var v1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var y1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var _1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var M1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var w1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var S1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var b1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var T1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var A1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var E1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var C1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var R1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var P1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var I1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var L1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var D1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var N1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var U1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var F1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var O1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var B1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var k1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var z1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var G1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var V1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var H1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var W1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var X1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var q1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var $1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Y1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Z1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var K1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var j1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var J1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Q1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var un={chart:F1,back:O1,screen:B1,db:k1,power:z1,map:G1,shovel:V1,tree:H1,garden:W1,house:X1,city:q1,road:$1,deco:Y1,fun:Z1,fest:K1,nature:j1,animal:J1,folk:Q1,grow:C1,shrink:R1,gauge:P1,eraser:I1,redo:L1,chevD:D1,chevU:N1,disk:U1,home:_1,rotl:M1,zoomIn:w1,zoomOut:S1,up:b1,down:T1,palette:A1,copy:E1,nav:a1,gear:o1,x:l1,minus:c1,refresh:h1,undo:d1,trash:f1,rot:u1,compass:p1,chev:m1,eye:g1,eyeOff:x1,search:v1,pin:y1};for(let n in un)un[n]=un[n].slice(un[n].indexOf("<svg")).replace("<svg",'<svg aria-hidden="true"');var la=(n,t,e,i="#fff",s="#dbe6f7")=>`<g transform="translate(${n} ${t}) scale(${e})"><path d="M14 40h34a11 11 0 0 0 2-21.800A16 16 0 0 0 19.500 16 12.200 12.200 0 0 0 14 40Z" fill="${i}"/><path d="M14 40h34a11 11 0 0 0 10.500-14.300C55 33 47 34 38 33.500 26 33 12 35 5 33a12 12 0 0 0 9 7Z" fill="${s}"/></g>`,w5=(n,t,e)=>`<g stroke="#ffc53a" stroke-width="3" stroke-linecap="round">${[...Array(8)].map((i,s)=>{let r=s*Math.PI/4,a=Math.cos(r),o=Math.sin(r);return`<path d="M${(n+a*(e+4)).toFixed(1)} ${(t+o*(e+4)).toFixed(1)}L${(n+a*(e+8.5)).toFixed(1)} ${(t+o*(e+8.5)).toFixed(1)}"/>`}).join("")}</g><circle cx="${n}" cy="${t}" r="${e}" fill="#ffc021"/><circle cx="${n-e*.25}" cy="${t-e*.28}" r="${e*.6}" fill="#ffd75e"/>`,S5=(n,t,e)=>`<path transform="translate(${n} ${t}) scale(${e/14})" d="M5-13A14 14 0 1 0 13 6 11.500 11.500 0 0 1 5-13Z" fill="#ffe9ad"/>`,tg=(n,t="#5fb8ff")=>[...Array(n)].map((e,i)=>`<path d="M${22+i*10} 48l-3.500 8" stroke="${t}" stroke-width="3.400" stroke-linecap="round"/>`).join("");function Gl(n,t){let e=t?S5:w5,i;return n==="clear"?i=e(32,32,t?19:14):n==="part"?i=e(t?40:24,22,t?14:12)+la(6,18,.92):n==="cloud"?i=la(18,8,.7,"#dfe8f5","#b9c8de")+la(3,17,.95):n==="fog"?i=la(6,4,.92)+'<g stroke="#dbe6f7" stroke-width="3.400" stroke-linecap="round"><path d="M12 48h40M18 56h28"/></g>':n==="rain"?i=la(5,4,.95,"#e6eefa","#b9c8de")+tg(4):n==="snow"?i=la(5,4,.95)+[22,33,44].map((s,r)=>`<circle cx="${s}" cy="${50+r%2*6}" r="2.800" fill="#fff"/>`).join(""):i=la(5,3,.95,"#cfd9ea","#94a6c4")+'<path d="M35 40l-9 12h7l-3 10 11-14h-7l4-8z" fill="#ffc93c"/>'+tg(1),`<svg viewBox="0 0 64 64" aria-hidden="true">${i}</svg>`}var ho={bolt:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.500 1.500 4 14h6.500L8.500 22.500 20 9.500h-7z" fill="#ffc93c"/></svg>',drop:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.800C16 7 19.500 10.800 19.500 15a7.500 7.500 0 0 1-15 0C4.500 10.800 8 7 12 1.800Z" fill="#53bdff"/><path d="M8 14.500c0 2.500 1.500 4 3.500 4.500" stroke="#d6f0ff" stroke-width="1.800" fill="none" stroke-linecap="round"/></svg>',ship:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#fff"/><path d="M12 6v6.300l4 2.300" stroke="#35518e" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',build:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 17.500C5 14.500 19 14.500 22 17.500 20 21 4 21 2 17.500Z" fill="#6fb347"/><path d="M4 19c4 2 12 2 16 0-2 3-14 3-16 0Z" fill="#b98253"/><path d="M8.300 9.500v7h7.400v-7L12 6.300z" fill="#fff0dc"/><path d="M6.500 10.300 12 5l5.500 5.300-1.300 1.300L12 7.600l-4.200 4z" fill="#e2563f"/><path d="M10.900 12.700h2.300v3.800h-2.300z" fill="#a3602f"/><path d="M18.300 13.300h1.200v3h-1.200z" fill="#8a5a34"/><path d="M18.900 7l2.300 6.600h-4.600z" fill="#4f9a3a"/></svg>'},Ls=(n,t,e="")=>`<svg viewBox="0 0 64 48" aria-hidden="true"><path d="M0 36h64v12H0z" fill="#3f9fd0"/><path d="${n}" fill="#b98a5c"/><path d="${n}" fill="none" stroke="#7dbb45" stroke-width="4.500" stroke-linejoin="round" clip-path="inset(0 0 13px 0)"/>${e}${t?`<path d="${t}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`:""}</svg>`,eg={up:Ls("M2 48V34C16 33 20 20 32 20s16 13 30 14v14Z","M32 15V4m-5 5 5-5 5 5"),down:Ls("M2 48V24h16c6 0 6 15 14 15s8-15 14-15h16v24Z","M32 8v17m-5-5 5 5 5-5"),step:Ls("M2 48V36h16V15h28v21h16v12Z","M32 11V3m-4 4 4-4 4 4"),flat:Ls("M2 48V26h60v22Z","M14 15h36m-5-5 5 5-5 5M19 10l-5 5 5 5"),smooth:Ls("M2 48V32c10 0 12-12 22-10s14 10 38 4v22Z","M8 14c8-8 14 6 24 0s16-6 24 0"),lake:Ls("M2 48V22h12c6 0 6 14 18 14s12-14 18-14h12v26Z","",'<path d="M13.500 24h37c-5 2-6 11.500-18.500 11.500S18.500 26 13.500 24Z" fill="#58c4ea"/><path d="M22 28h9M34 30h7" stroke="#e8fbff" stroke-width="2" stroke-linecap="round"/>'),river:Ls("M2 48V12h24v18h12v8h24v10Z","",'<path d="M4 11h24q4 0 4 5v12h8q3 0 3 4v5h19" fill="none" stroke="#58c4ea" stroke-width="6" stroke-linejoin="round"/><path d="M32 17v9M43 33v3" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'),mount:Ls("M6 48V34l8-22h34l8 22v14Z","",'<ellipse cx="31" cy="12.500" rx="14" ry="4.500" fill="#58c4ea"/><path d="M27 15h8l2 23H25Z" fill="#8fdcf6"/><path d="M29 18v14M33 20v14" stroke="#fff" stroke-width="1.800" stroke-linecap="round"/><ellipse cx="31" cy="38" rx="9" ry="2.600" fill="#fff"/>'),dry:Ls("M2 48V22h12c6 0 6 14 18 14s12-14 18-14h12v26Z","M23 10l18 18M41 10 23 28"),orig:Ls("M2 48V30c14-2 18-6 30-6s18 4 30 6v18Z","M24 14a8.500 8.500 0 1 1 3 5M24 7v7h7")};var Ds=36e5,ca=24*Ds,og=75*6e4,Fu=10*6e4,ng=n=>String(n).padStart(2,"0"),fo=n=>{let t=new Date(n);return ng(t.getHours())+":"+ng(t.getMinutes())},Nu=["Ch\u1EE7 nh\u1EADt","Th\u1EE9 2","Th\u1EE9 3","Th\u1EE9 4","Th\u1EE9 5","Th\u1EE9 6","Th\u1EE9 7"],b5=["CN","Th 2","Th 3","Th 4","Th 5","Th 6","Th 7"],da=n=>{let t=new Date(n);return t.setHours(0,0,0,0),+t},lg=n=>{let t=new Date(n);return t.setDate(t.getDate()+1),+t},Id=n=>(n<9.95?n.toFixed(1).replace(/\.0$/,""):String(Math.round(n))).replace(".",","),ig=(n,t)=>da(n)===da(t)?fo(n):da(n)===lg(da(t))?fo(n)+" ng\xE0y mai":`${fo(n)} ${Nu[new Date(n).getDay()].toLowerCase()}`;function T5(n,t,e,i){if(!t||!t.resetAt||t.resetAt<=e)return null;let s=100-t.left,r=i?1:2,a=i?3:4,o=t.resetAt-(i?5:168)*Ds,l=i?20*6e4:12*Ds,c=e-(i?1.5:48)*Ds;if(s>=99.5)return{used:s,out:!0};let h=n.find(g=>g[0]>=c&&g[r]>=0&&Math.abs(g[a]-t.resetAt)<Fu),d=h&&e-h[0]>=l?h[0]:e-o>=l?o:0;if(!d)return{used:s,soon:!0};let u=Math.max(0,s-(d===o?0:h[r]))/(e-d),f=u?e+(100-s)/u:1/0;return{used:s,still:!u,at:f<t.resetAt?f:null,final:Math.min(100,s+u*(t.resetAt-e))}}function cg(n,t,e,i){let s=T5(n,t,e,i);if(!s)return"Ch\u01B0a c\xF3 s\u1ED1 li\u1EC7u \u0111\u1EC3 d\u1EF1 \u0111o\xE1n.";let r=ig(t.resetAt,e);return s.out?`\u0110\xE3 h\u1EBFt, \u0111\u1EB7t l\u1EA1i l\xFAc ${r}.`:s.soon?`M\u1EDBi b\u1EAFt \u0111\u1EA7u, ch\u01B0a \u0111\u1EE7 s\u1ED1 \u0111\u1EC3 d\u1EF1 \u0111o\xE1n. \u0110\u1EB7t l\u1EA1i l\xFAc ${r}.`:s.still?`${i?"90 ph\xFAt":"2 ng\xE0y"} qua kh\xF4ng d\xF9ng th\xEAm. \u0110\u1EB7t l\u1EA1i l\xFAc ${r}.`:s.at?`V\u1EDBi t\u1ED1c \u0111\u1ED9 n\xE0y s\u1EBD h\u1EBFt kho\u1EA3ng ${ig(s.at,e)}, tr\u01B0\u1EDBc khi \u0111\u1EB7t l\u1EA1i l\xFAc ${r}.`:`\u0110\u1EE7 d\xF9ng. T\u1EDBi l\xFAc \u0111\u1EB7t l\u1EA1i (${r}) v\xE0o kho\u1EA3ng ${Math.round(s.final)}%.`}function hg(n,t){let e=[],i=null;for(let s of n){if(s[0]<t||s[1]<0){i=null;continue}(!i||s[0]-i[0]>og||Math.abs(s[3]-i[3])>Fu||s[1]<i[1]-1)&&e.push([]),e[e.length-1].push(s),i=s}return e}function A5(n,t,e=7){let i=[],s=da(t);for(let a=0;a<e;a++)i.unshift({t:s,v:0,has:!1,est:!1}),s=da(s-Ds);let r=null;for(let a of n){if(a[2]<0)continue;let o=i.find(l=>da(a[0])===l.t);if(o&&(o.has=!0),r){let l=Math.abs(a[4]-r[4])>Fu||a[2]<r[2]-1?a[2]:Math.max(0,a[2]-r[2]),c=a[0]-r[0],h=c>og;if(l>0)for(let d of i){let u=Math.min(a[0],lg(d.t))-Math.max(r[0],d.t);u>0&&(d.v+=l*u/c,d.has=!0,h&&u<c&&(d.est=!0))}}r=a}return i}var Uu=540,E5=212,Yi=50,uo=532,ha=20,di=178,sg=(n,t="%")=>[0,n/2,n].map(e=>{let i=di-e/n*(di-ha);return`<line x1="${Yi}" x2="${uo}" y1="${i}" y2="${i}" class="gd"/><text x="${Yi-7}" y="${i+5.5}" text-anchor="end">${e}${t}</text>`}).join(""),rg=(n,t)=>`<div class="cv"><svg viewBox="0 0 ${Uu} ${E5}" role="img" aria-label="${n}">${t}</svg><div class="tip" hidden></div></div>`,ag=(n,t)=>`<details><summary>Xem b\u1EB1ng b\u1EA3ng s\u1ED1</summary><table><tr>${n.map(e=>`<th>${e}</th>`).join("")}</tr>${t.map(e=>`<tr>${e.map(i=>`<td>${i}</td>`).join("")}</tr>`).join("")}</table></details>`;function dg(n,t,e){if(t==="week"){let f=A5(n,e),g=Math.max(...f.map(M=>M.v)),y=[10,20,40,60,100].find(M=>M>=g)||100,m=(uo-Yi)/7,p=f.reduce((M,T)=>T.v>M.v?T:M),x=M=>M.has?`${Id(M.v)}%${M.est?" (\u01B0\u1EDBc t\xEDnh)":""}`:"kh\xF4ng c\xF3 s\u1ED1",_=f.map((M,T)=>{let w=Yi+m*T+m/2,v=M.v/y*(di-ha),S=di-v,L=Math.min(4,v),C=new Date(M.t),B=T===6;return`${v>.4?`<path d="M${w-11} ${di}V${S+L}q0 ${-L} ${L} ${-L}h${22-2*L}q${L} 0 ${L} ${L}V${di}Z" class="wk ${M.est?"est":""}"/>`:""}${M.has&&M.v>0&&(B||M===p)?`<text x="${w}" y="${S-7}" text-anchor="middle" class="v">${Id(M.v)}%</text>`:""}<text x="${w}" y="${di+25}" text-anchor="middle" class="${B?"v":""}">${B?"H\xF4m nay":b5[C.getDay()]}</text><rect class="hit" x="${Yi+m*T}" y="${ha-12}" width="${m}" height="${di-ha+34}" data-x="${w}" data-y="${S}" data-t="${Nu[C.getDay()]} ${C.getDate()}/${C.getMonth()+1}: ${x(M)}"/>`}).join("");return`<h3>M\u1ED7i ng\xE0y d\xF9ng bao nhi\xEAu ph\u1EA7n quota tu\u1EA7n</h3>${rg("Bi\u1EC3u \u0111\u1ED3 c\u1ED9t ph\u1EA7n quota tu\u1EA7n d\xF9ng m\u1ED7i ng\xE0y trong 7 ng\xE0y",sg(y)+_)}${f.some(M=>M.est)?'<p class="hint">C\u1ED9t nh\u1EA1t l\xE0 \u01B0\u1EDBc t\xEDnh, v\xEC c\xF3 l\xFAc app kh\xF4ng ch\u1EA1y.</p>':""}${ag(["Ng\xE0y","Quota tu\u1EA7n \u0111\xE3 d\xF9ng"],[...f].reverse().map(M=>{let T=new Date(M.t);return[`${Nu[T.getDay()]} ${T.getDate()}/${T.getMonth()+1}`,x(M)]}))}`}let i=e-ca,s=hg(n,i),r=f=>Yi+ie((f-i)/ca)*(uo-Yi),a=f=>di-f/100*(di-ha),o=f=>f.toFixed(1),l=[];for(let f=Math.ceil((i-new Date(i).getTimezoneOffset()*6e4)/(6*Ds))*6*Ds+new Date(i).getTimezoneOffset()*6e4;f<=e;f+=6*Ds)l.push(`<text x="${ie(r(f),Yi+18,uo-20)}" y="${di+25}" text-anchor="middle">${fo(f)}</text>`);let c=s.map(f=>{let g=f.map(y=>`${o(r(y[0]))} ${o(a(y[1]))}`).join("L");return f.length>1?`<path d="M${g}L${o(r(f[f.length-1][0]))} ${di}L${o(r(f[0][0]))} ${di}Z" class="ar"/><path d="M${g}" class="ln"/>`:`<circle cx="${o(r(f[0][0]))}" cy="${o(a(f[0][1]))}" r="2.500" class="dt"/>`}).join(""),h=s.flat(),d=h[h.length-1],u=[];for(let f of h){let g=Math.floor(f[0]/Ds)*Ds,y=u[u.length-1];y&&y[0]===g?y[1]=Math.max(y[1],f[1]):u.push([g,f[1]])}return`<h3>Phi\xEAn 5 gi\u1EDD trong 24 gi\u1EDD qua</h3>${rg("Bi\u1EC3u \u0111\u1ED3 \u0111\u01B0\u1EDDng ph\u1EA7n tr\u0103m phi\xEAn 5 gi\u1EDD \u0111\xE3 d\xF9ng trong 24 gi\u1EDD qua",sg(100)+l.join("")+c+'<line class="cr2" y1="'+ha+'" y2="'+di+'" visibility="hidden"/>'+(d?`<circle cx="${o(r(d[0]))}" cy="${o(a(d[1]))}" r="5" class="en"/>`:""))}${ag(["Gi\u1EDD","Cao nh\u1EA5t"],u.reverse().map(([f,g])=>[`${fo(f)} ${new Date(f).getDate()}/${new Date(f).getMonth()+1}`,Id(g)+"%"]))}`}function fg(n,t,e,i){let s=n.querySelector(".cv"),r=s.querySelector("svg"),a=s.querySelector(".tip"),o=s.querySelector(".cr2"),l=e==="week"?[]:hg(t,i-ca).flat(),c=(h,d,u)=>{let f=r.clientWidth/Uu;a.hidden=!1,a.textContent=u,a.style.left=ie(h*f,a.offsetWidth/2,r.clientWidth-a.offsetWidth/2)+"px",a.style.top=Math.max(a.offsetHeight+4,d*f-8)+"px"};r.onpointermove=h=>{if(e==="week"){let y=h.target.dataset;y&&y.t?c(+y.x,+y.y,y.t):a.hidden=!0;return}if(!l.length)return;let d=r.getBoundingClientRect(),u=i-ca+ie(((h.clientX-d.left)/d.width*Uu-Yi)/(uo-Yi))*ca,f=l.reduce((y,m)=>Math.abs(m[0]-u)<Math.abs(y[0]-u)?m:y),g=Yi+(f[0]-i+ca)/ca*(uo-Yi);o.setAttribute("x1",g),o.setAttribute("x2",g),o.setAttribute("visibility","visible"),c(g,di-f[1]/100*(di-ha),`${fo(f[0])}: \u0111\xE3 d\xF9ng ${Id(f[1])}%`)},r.onpointerleave=()=>{a.hidden=!0,o&&o.setAttribute("visibility","hidden")}}var vt=(n,t=document)=>t.querySelector(n),Bi=n=>String(n??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),ki=n=>String(n).padStart(2,"0"),ug=["CN","Th 2","Th 3","Th 4","Th 5","Th 6","Th 7"],pg=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d"),Ou=n=>[["","Kh\xF4ng hi\u1EC7n"],...Object.entries(Rr)].map(([t,e])=>`<option value="${t}" ${t===(n||"")?"selected":""}>${e}</option>`).join(""),Vl=(n,t,e,i,s="")=>`<button role="tab" data-${n}="${t}" title="${i}" ${s}>${un[e]}<span>${i}</span></button>`,mg=[["view","screen","Hi\u1EC3n th\u1ECB"],["use","chart","M\u1EE9c d\xF9ng",1],["data","gauge","Ch\u1ED7 hi\u1EC7n s\u1ED1 li\u1EC7u"],["city","nav","\u0110\u1ECBa \u0111i\u1EC3m"],["src","db","D\u1EEF li\u1EC7u Claude",1],["sys","power","H\u1EC7 th\u1ED1ng",1]],Ld=class{constructor(t){this.a=t,this.el=vt("#hud"),this.off=!1,this.menu="home",this.pops={},this.bubs=new Map,this.el.innerHTML=`
<div id="bubs"></div>
<div id="drag" title=""></div>
<button id="wx" class="glass" aria-expanded="false" aria-controls="fc"><span id="wxi"></span><span class="col"><b id="clk"></b><span id="date"></span></span><i class="sep"></i><span class="th"><svg viewBox="0 0 20 44" aria-hidden="true"><path d="M10 2a5 5 0 0 0-5 5v19.500a8.500 8.500 0 1 0 10 0V7a5 5 0 0 0-5-5Z" fill="none" stroke="#e8f0ff" stroke-width="2.200"/><circle cx="10" cy="33" r="5" fill="#ff6b57"/><rect id="merc" x="8.300" y="14" width="3.400" height="18" rx="1.700" fill="#ff6b57"/></svg></span><span class="col"><b id="tmp"></b><span id="cond"></span></span><span id="loc"></span></button>
<section id="fc" class="glass panel" hidden aria-label="D\u1EF1 b\xE1o"></section>
<div id="bt" class="glass"></div>
<button id="menu" class="glass">${ho.build}X\xE2y d\u1EF1ng \u0111\u1EA3o</button>
<section id="dockp" class="glass" hidden aria-label="X\xE2y d\u1EF1ng \u0111\u1EA3o"></section>
<div id="selb" class="glass" hidden role="toolbar" aria-label="Ch\u1EC9nh v\u1EADt \u0111ang ch\u1ECDn"></div>
<div id="src" class="glass"></div>
<section id="side" class="glass panel" hidden></section>
<div id="toast" aria-live="polite" aria-atomic="true"></div>`;let e=(r,a,o,l)=>{let c=document.createElement("button");c.className="wb",c.innerHTML=un[a],c.title=o,c.setAttribute("aria-label",o),c.id=r,c.onclick=l,vt("#bt").append(c)};e("b-set","gear","C\xE0i \u0111\u1EB7t",()=>this.side?this.close():this.openSet()),t.hosted&&(e("b-min","minus","Thu nh\u1ECF",()=>t.send("min")),e("b-x","x","\u0110\xF3ng \u0111\u1EA3o (app v\u1EABn \u1EDF khay h\u1EC7 th\u1ED1ng)",()=>t.send("close"))),vt("#wx").onclick=()=>{if(!vt("#fc").hidden){this.fcClose();return}vt("#fc").hidden=!1,vt("#wx").setAttribute("aria-expanded",!0),this.forecast()};let i=vt("#drag"),s=0;if(i.onpointerdown=r=>{if(r.button!==0)return;let a=performance.now(),o=a-s<450;s=o?0:a,t.send(o?"max":"drag")},t.hosted)for(let r of["n","s","e","w","ne","nw","se","sw"]){let a=document.createElement("div");a.className="rz rz-"+r,a.onpointerdown=()=>t.send("resize",{dir:r}),document.body.append(a)}vt("#menu").onclick=()=>this.build(),this.home()}update(){let t=this.a,e=t.wx,i=t.now(),s=e?e.off*1e3:-new Date().getTimezoneOffset()*6e4,r=new Date(i+s),a=t.wxAt(),o=e&&e.days.find(_=>i>=_.t&&i<_.t+864e5),l=o?i<o.sr||i>o.ss:r.getUTCHours()<6||r.getUTCHours()>=18;vt("#clk").textContent=ki(r.getUTCHours())+":"+ki(r.getUTCMinutes()),vt("#date").textContent=`${ug[r.getUTCDay()]}, ${ki(r.getUTCDate())}/${ki(r.getUTCMonth()+1)}`;let c=a?zl(a.code)+l:"x";c!==this.wk&&(this.wk=c,vt("#wxi").innerHTML=a?Gl(zl(a.code),l):Gl("cloud",l)),vt("#tmp").textContent=a?Math.round(a.temp)+"\xB0C":"--\xB0C";let h={clear:"quang",cloud:"\xE2m u",rain:"m\u01B0a",storm:"d\xF4ng",fog:"s\u01B0\u01A1ng",snow:"tuy\u1EBFt"}[t.st.set.demoWx];if(vt("#cond").textContent=h?"Xem th\u1EED: "+h:a?Lu(a.code):t.wxErr?"M\u1EA5t k\u1EBFt n\u1ED1i":"\u0110ang t\u1EA3i",a){let _=ie((a.temp+5)/45);vt("#merc").setAttribute("y",30-_*22),vt("#merc").setAttribute("height",4+_*22)}vt("#wx").title=(t.st.set.city?t.st.set.city.name+". ":"")+"B\u1EA5m \u0111\u1EC3 xem d\u1EF1 b\xE1o v\xE0 tua th\u1EDDi gian",vt("#wx").classList.toggle("shift",t.shift>0);let d=t.st.set.city,u=(d?d.name:t.locBusy?"\u0110ang t\xECm v\u1ECB tr\xED":"Ch\u01B0a c\xF3 v\u1ECB tr\xED")+(t.st.set.auto&&d&&d.src==="ip"?" (\u01B0\u1EDBc l\u01B0\u1EE3ng)":"");u!==this.ln&&(this.ln=u,vt("#loc").title=d?d.addr||d.name:"",vt("#loc").innerHTML=un.nav+`<span>${Bi(u)}</span>`);let f=t.usage,g=Date.now();for(let _ of this.bubs.values())this.fill(_);let y=f&&f.okAt&&g-f.okAt>45*6e4,m=f&&f.okAt?new Date(f.okAt):null,p=f?f.sample?"B\u1EA3n xem th\u1EED, s\u1ED1 li\u1EC7u Claude l\xE0 m\u1EABu":m?`${y?"S\u1ED1 c\u0169, l\xFAc":"S\u1ED1 li\u1EC7u l\xFAc"} ${ki(m.getHours())}:${ki(m.getMinutes())}${f.source?" \xB7 "+f.source:""}`:f.error||"Ch\u01B0a c\xF3 s\u1ED1 li\u1EC7u":"\u0110ang n\u1ED1i v\u1EDBi app",x=p+(f&&f.note||"")+(e&&e.sample?1:0);if(x!==this.sk){this.sk=x;let _=`${Bi(p)}${e&&e.sample?" \xB7 th\u1EDDi ti\u1EBFt m\u1EABu":""}`,M=y||f&&f.error?"warn":"";vt("#src").innerHTML=`${t.hosted?`<button class="lk ${M}" title="${Bi(f&&(f.error||f.note))||"Xem m\u1EE9c d\xF9ng theo gi\u1EDD v\xE0 theo ng\xE0y"}"><span>${_}</span></button>`:`<span class="${M}">${_}</span>`}${t.hosted?`<button class="rf" aria-label="L\xE0m m\u1EDBi s\u1ED1 li\u1EC7u" title="L\xE0m m\u1EDBi s\u1ED1 li\u1EC7u">${un.refresh}</button>`:""}`;let T=vt("#src .lk");T&&(T.onclick=()=>this.side==="use"?this.close():this.openSet("use"));let w=vt("#src .rf");w&&(w.onclick=()=>{t.send("refresh"),t.reloadWx(),this.toast("\u0110ang l\xE0m m\u1EDBi")})}}fill(t){let e=t.dataset.m,i=Bl(this.a.usage,e);if(t.kind!==e){t.kind=e,t.classList.toggle("talk",e==="status");let l={five:ho.bolt,week:ho.drop,fiveReset:ho.ship,weekReset:ho.ship}[e];t.innerHTML=e==="status"?'<i class="dot"></i><span></span>':`${l}<div><b></b><span></span>${e==="five"||e==="week"?`<div class="bar ${e==="five"?"g":"b"}"><i></i></div>`:""}</div>`}t.mini&&i.used!==null&&(i.text=`\u0111\xE3 d\xF9ng ${i.used}%`);let s=vt("span",t),r=vt("b",t),a=vt(".bar",t),o=vt(".dot",t);s.textContent!==i.text&&(s.textContent=i.text),r&&r.textContent!==i.title&&(r.textContent=i.title),o&&(o.className="dot "+i.lv),a&&(a.className="bar "+(e==="five"?"g ":"b ")+i.lv,a.firstChild.style.width=(i.used||0)+"%")}place(t,e,i,s,r){document.body.classList.toggle("fcopen",!vt("#fc").hidden),document.body.classList.toggle("building",this.menu==="build");let a=this.off||this.a.st.set.autohide&&i>8&&!this.busy();document.body.classList.toggle("quiet",a);let o=parseFloat(getComputedStyle(document.documentElement).fontSize),l=1.2*o,c=this.a.isle.tool;if(e||c){let f=vt("#selb"),g=f.offsetWidth,y=f.offsetHeight,m=vt("#dockp"),p=m.offsetLeft+m.offsetWidth+o*.8,x=r-y-o*1.2,[_,M]=c?[(p+s)/2,0]:e;f.style.transform=`translate(${ie(_-g/2,p,Math.max(p,s-g-o)).toFixed(1)}px,${(c?x:ie(M+o*1.6,l,x)).toFixed(1)}px)`}for(let f of this.bubs.values()){let g=f.dataset.m==="status"&&vt(".dot",f);g&&(g.style.opacity=g.classList.contains("on")?(.65+.35*Math.cos(performance.now()/1400*Math.PI*2)).toFixed(2):"")}let h=new Set,d=a?null:vt("#wx").getBoundingClientRect(),u=d?[[d.left,d.top,d.width,d.height]]:[];for(let{id:f,m:g,x:y,y:m,ok:p,side:x}of t){h.add(f);let _=this.bubs.get(f);_?_.dataset.m!==g&&(_.dataset.m=g,this.fill(_)):(_=document.createElement("div"),_.className="bub no",_.dataset.m=g,_.mini=f[0]==="i",vt("#bubs").append(_),this.bubs.set(f,_),this.fill(_));let M=p&&y>-20&&y<s+20&&m>-20&&m<r&&this.menu!=="build";if(_.classList.toggle("no",!M||a&&!this.pops[f]),!M)continue;let T=_.offsetWidth,w=_.offsetHeight,v=x&&y+o*1.2+T<s-o;_.classList.toggle("side",!!v);let S=ie(v?y+o*1.2:y-T/2,o,Math.max(o,s-T-o)),L=ie(v?m-w*.3:m-w-o*.7,l,r-w-o);for(let C=0,B=!1;C<12;C++){let G=u.find(P=>S<P[0]+P[2]&&S+T>P[0]&&L<P[1]+P[3]&&L+w>P[1]);if(!G)break;B=B||G[1]-w-o*.5<l,L=B?G[1]+G[3]+o*.5:G[1]-w-o*.5}u.push([S,L,T,w]),_.style.transform=`translate(${S.toFixed(1)}px,${L.toFixed(1)}px)`,_.style.setProperty("--tx",ie(y-S,18,T-18)+"px")}for(let[f,g]of this.bubs)h.has(f)||(g.remove(),this.bubs.delete(f))}busy(){return this.side||this.menu!=="home"||!vt("#fc").hidden}focus(t){let e=this.bubs.get(t);if(!e){this.openData(t);return}this.pops[t]=1,e.classList.remove("ping"),e.offsetWidth,e.classList.add("ping"),clearTimeout(this["t"+t]),this["t"+t]=setTimeout(()=>{delete this.pops[t]},4500)}fullState(t){document.body.classList.toggle("full",t);let e=vt("#s-fs");e&&(e.checked=t)}toggle(){this.off=!this.off,this.off&&(this.close(),this.fcClose(),this.home(),this.toast("\u0110\xE3 \u1EA9n c\xE1c b\u1EA3ng. B\u1EA5m H \u0111\u1EC3 hi\u1EC7n l\u1EA1i"))}wake(){}esc(){let t=this.a.isle;if(t.tool)t.pick(null),this.mark();else if(t.erase)t.setErase(!1),this.mark();else if(t.sel)t.select(null);else if(this.menu!=="home")this.pane?this.fold():this.home();else if(this.side)this.close();else if(!vt("#fc").hidden)this.fcClose();else return!1;return!0}toast(t){let e=vt("#toast");e.textContent=t,e.classList.add("on"),clearTimeout(this.tt),this.tt=setTimeout(()=>e.classList.remove("on"),2600)}fcClose(){vt("#fc").hidden||(vt("#fc").hidden=!0,vt("#wx").setAttribute("aria-expanded",!1),this.a.shift&&this.a.setShift(0))}forecast(){let t=this.a,e=t.wx,i=vt("#fc");if(!e){i.innerHTML=`<p>${t.wxErr?"Kh\xF4ng l\u1EA5y \u0111\u01B0\u1EE3c th\u1EDDi ti\u1EBFt ("+Bi(t.wxErr)+"). App s\u1EBD t\u1EF1 th\u1EED l\u1EA1i.":"\u0110ang t\u1EA3i d\u1EF1 b\xE1o"}</p>`;return}let s=h=>ki(new Date(h+e.off*1e3).getUTCHours())+"h",r=h=>{let d=e.days.find(u=>h>=u.t&&h<u.t+864e5);return d?h<d.sr||h>d.ss:!1},a=e.hours.filter(h=>h.t>Date.now()-36e5).filter((h,d)=>d%3===0).slice(0,8),o=h=>{let d=new Date(h+e.off*1e3);return ki(d.getUTCHours())+":"+ki(d.getUTCMinutes())};i.innerHTML=`<h2>${Bi(t.st.set.city?t.st.set.city.name:"")}</h2>${t.st.set.city&&t.st.set.city.addr&&t.st.set.city.addr!==t.st.set.city.name?`<p class="ad">${Bi(t.st.set.city.addr)}</p>`:""}<p class="sub">C\u1EA3m gi\xE1c ${Math.round(e.cur.feels)}\xB0C \xB7 \u1EA9m ${Math.round(e.cur.hum)}% \xB7 gi\xF3 ${Math.round(e.cur.wind)} km/h<br>M\u1EB7t tr\u1EDDi m\u1ECDc ${o(e.days[0].sr)}, l\u1EB7n ${o(e.days[0].ss)}</p>
<div class="hrs">${a.map((h,d)=>`<div><span>${d?s(h.t):"Gi\u1EDD n\xE0y"}</span>${Gl(zl(h.code),r(h.t))}<b>${Math.round(h.temp)}\xB0</b><small>${h.pop?h.pop+"%":""}</small></div>`).join("")}</div>
<div class="dys">${e.days.slice(1,6).map(h=>`<div><span>${ug[new Date(h.t+e.off*1e3).getUTCDay()]}</span>${Gl(zl(h.code),!1)}<span class="cn">${Lu(h.code)}</span><b>${Math.round(h.min)}\xB0 / ${Math.round(h.max)}\xB0</b></div>`).join("")}</div>
<label for="sh">Tua th\u1EDDi gian tr\xEAn \u0111\u1EA3o: <b id="shv"></b></label><input id="sh" type="range" min="0" max="24" step="0.25" value="${t.shift}"><small class="cr">Th\u1EDDi ti\u1EBFt: Open-Meteo.com (CC BY 4.0). \u0110\u1ECBa ch\u1EC9: \xA9 OpenStreetMap contributors, BigDataCloud</small>`;let l=vt("#sh"),c=()=>{vt("#shv").textContent=t.shift?`sau ${String(Math.round(t.shift*4)/4).replace(".",",")} gi\u1EDD`:"hi\u1EC7n t\u1EA1i"};c(),l.oninput=()=>{t.setShift(+l.value),c()}}home(){this.menu="home";let t=this.a.isle;t&&t.on&&(t.leave(),this.a.buildView(),this.tn=this.sn=null),vt("#dockp").hidden=!0,vt("#selb").hidden=!0}build(t){this.menu="build",this.close(),this.fcClose(),this.off&&this.toggle(),this.a.isle.enter();let e=vt("#dockp");e.hidden=!1,this.cat=null,e.innerHTML=`<nav class="rail" aria-label="Danh m\u1EE5c"><h2>X\xE2y d\u1EF1ng \u0111\u1EA3o</h2><div class="cats" role="tablist" aria-orientation="vertical">${Vl("t","tpl","map","M\u1EABu \u0111\u1EA3o")}${Vl("t","land","shovel","\u0110\u1ECBa h\xECnh")}<hr>${Vl("t","all","search","T\xECm m\xF3n")}${_d.map(([i,s])=>Vl("t",i,i,s)).join("")}</div>
<div class="foot"><div id="ask" hidden><button data-c="clear">D\u1ECDn h\u1EBFt \u0111\u1ED3, gi\u1EEF \u0111\u1EA5t</button><button data-c="reset">V\u1EC1 \u0111\u1EA3o ban \u0111\u1EA7u</button></div><button data-c="erase" aria-pressed="false" title="Qu\xE9t chu\u1ED9t qua c\xE1c m\xF3n \u0111\u1EC3 x\xF3a">${un.eraser}<span>X\xF3a nhanh</span></button><div class="duo"><button data-c="undo" title="Ho\xE0n t\xE1c (Ctrl+Z)" aria-label="Ho\xE0n t\xE1c">${un.undo}</button><button data-c="redo" title="L\xE0m l\u1EA1i (Ctrl+Y)" aria-label="L\xE0m l\u1EA1i">${un.redo}</button><button data-c="view" title="V\u1EC1 g\xF3c nh\xECn ban \u0111\u1EA7u (Home)" aria-label="V\u1EC1 g\xF3c nh\xECn ban \u0111\u1EA7u">${un.home}</button><button data-c="more" aria-expanded="false" aria-controls="ask" title="D\u1ECDn \u0111\u1EA3o: d\u1ECDn h\u1EBFt \u0111\u1ED3 ho\u1EB7c v\u1EC1 \u0111\u1EA3o ban \u0111\u1EA7u" aria-label="D\u1ECDn \u0111\u1EA3o">${un.trash}</button></div><button data-c="ok" class="pri">Xong</button></div></nav>
<div class="pane" hidden><header><h2 id="ptt"></h2><button class="cx" data-c="fold" title="\u0110\xF3ng danh m\u1EE5c (H)" aria-label="\u0110\xF3ng danh m\u1EE5c">${un.x}</button></header><form class="find" role="search">${un.search}<input id="fq" type="search" placeholder="T\xECm trong ${Object.keys(Ae).length} m\xF3n" autocomplete="off" aria-label="T\xECm m\xF3n"></form><div id="body"></div></div>`,e.onclick=i=>{let s=i.target.closest("button");if(!s)return;let{t:r,c:a,k:o,b:l,p:c,tpl:h,save:d,del:u}=s.dataset,f=this.a.isle;if(r)r===this.cat&&!vt("#fq").value?this.fold():(vt("#fq").value="",this.tab(r),r==="all"&&vt("#fq").focus());else if(a==="undo"||a==="redo")this.undo(a);else if(a==="view")this.a.home();else if(a==="ok")this.home();else if(a==="fold")this.fold();else if(a==="erase")f.setErase(!f.erase),!f.erase&&this.cat==="land"&&f.setTerrain(!0),this.mark(),f.erase&&this.toast("B\u1EA5m ho\u1EB7c gi\u1EEF chu\u1ED9t qu\xE9t qua c\xE1c m\xF3n \u0111\u1EC3 x\xF3a. Esc \u0111\u1EC3 th\xF4i");else if(a==="more"){let g=!vt("#ask").hidden;vt("#ask").hidden=g,s.setAttribute("aria-expanded",!g)}else if(a==="reset"||a==="clear")a==="reset"?f.resetAll():f.clearItems(),vt("#ask").hidden=!0,vt("[data-c=more]").setAttribute("aria-expanded",!1),this.toast((a==="reset"?"\u0110\xE3 v\u1EC1 \u0111\u1EA3o ban \u0111\u1EA7u":"\u0110\xE3 d\u1ECDn h\u1EBFt \u0111\u1ED3")+". Ctrl+Z \u0111\u1EC3 ho\xE0n t\xE1c"),this.cat==="land"&&f.setTerrain(!0),this.mark();else if(h)this.a.template(h),this.toast("\u0110\xE3 d\u1EF1ng xong, gi\u1EDD b\u1EA1n x\xE2y ti\u1EBFp nh\xE9. Ctrl+Z \u0111\u1EC3 quay l\u1EA1i \u0111\u1EA3o c\u0169"),this.tab("tpl");else if(a==="keep")this.toast(this.a.stash()?"\u0110\xE3 l\u01B0u \u0111\u1EA3o hi\u1EC7n t\u1EA1i":"\u0110\xE3 \u0111\u1EE7 8 b\u1EA3n l\u01B0u, h\xE3y x\xF3a b\u1EDBt"),this.tab("tpl");else if(u)s.classList.contains("sure")?(this.a.drop(u),this.tab("tpl"),this.toast("\u0110\xE3 x\xF3a b\u1EA3n l\u01B0u")):(s.classList.add("sure"),s.textContent="X\xF3a h\u1EB3n?",setTimeout(()=>{s.isConnected&&(s.classList.remove("sure"),s.innerHTML=un.trash)},3e3));else if(d)this.a.load(d),this.toast("\u0110\xE3 m\u1EDF \u0111\u1EA3o \u0111\xE3 l\u01B0u. Ctrl+Z \u0111\u1EC3 quay l\u1EA1i"),this.tab("tpl");else if(o)f.pick(f.tool===o?null:o),!f.tool&&this.cat==="land"&&f.setTerrain(!0),this.mark(),f.tool&&this.toast(Ae[o].line?"B\u1EA5m \u0111\u1EC3 \u0111\u1EB7t, gi\u1EEF v\xE0 k\xE9o \u0111\u1EC3 \u0111\u1EB7t th\xE0nh h\xE0ng":"B\u1EA5m l\xEAn \u0111\u1EA3o \u0111\u1EC3 \u0111\u1EB7t. Chu\u1ED9t ph\u1EA3i ho\u1EB7c Esc \u0111\u1EC3 th\xF4i");else if(l){f.terrain||f.setTerrain(!0),f.brush.t=l,this.mark();let g={lake:"Gi\u1EEF v\xE0 k\xE9o tr\xEAn \u0111\u1EA5t \u0111\u1EC3 \u0111\xE0o h\u1ED3",river:"K\xE9o t\u1EEB h\u1ED3 ho\u1EB7c ch\u1ED7 cao xu\u1ED1ng th\u1EA5p. B\u1EA5m m\u1ED9t c\xE1i th\xEC n\u01B0\u1EDBc t\u1EF1 t\xECm \u0111\u01B0\u1EDDng ch\u1EA3y",mount:"B\u1EA5m l\xEAn \u0111\u1EA5t: d\u1EF1ng g\xF2 \u0111\xE1 c\xF3 h\u1ED3, th\xE1c \u0111\u1ED5 v\u1EC1 ph\xEDa b\u1EA1n",dry:"Qu\xE9t l\xEAn h\u1ED3 ho\u1EB7c su\u1ED1i b\u1EA1n \u0111\xE3 t\u1EA1o \u0111\u1EC3 x\xF3a"}[l];g&&this.toast(g)}else c&&(f.terrain||f.setTerrain(!0),f.brush.t=+c,this.mark());document.activeElement===s&&s.blur()},vt(".find",e).onsubmit=i=>i.preventDefault(),vt("#fq").oninput=i=>{let s=pg(i.target.value.trim());s?this.find(s):this.tab(this.cat)},this.show(!1),this.hist(),this.mark(),t&&this.tab(t)}get pane(){let t=vt("#dockp .pane");return this.menu==="build"&&!!t&&!t.hidden}show(t){vt("#dockp .pane").hidden=!t,this.a.buildView()}fold(){if(!this.cat){this.tab("tpl");return}this.show(!this.pane),this.mark()}hist(){let t=this.a.isle;this.menu==="build"&&(vt("[data-c=undo]").disabled=!t.undoL.length,vt("[data-c=redo]").disabled=!t.redoL.length)}grid(t,e){let i=vt("#body");i.className="grid",i.innerHTML=t.length?t.map(([l,c])=>`<button data-k="${l}" title="${c.n}"><img alt="" width="84" height="84"><span>${c.n}</span></button>`).join(""):`<p class="none">${e}</p>`,i.scrollTop=0,this.io&&this.io.disconnect();let s=this.tid=Symbol(),r=[],a=!1,o=()=>{if(this.tid!==s)return;let l=performance.now()+9;for(;r.length&&performance.now()<l;){let c=r.shift();c.src=this.a.thumbs.get(c.parentNode.dataset.k)}r.length?setTimeout(o,0):a=!1};this.io=new IntersectionObserver(l=>{for(let c of l)c.isIntersecting&&(this.io.unobserve(c.target),r.push(c.target));r.length&&!a&&(a=!0,o())},{root:i,rootMargin:"160px"}),i.querySelectorAll("img").forEach(l=>this.io.observe(l)),this.mark()}find(t){this.a.isle.setTerrain(!1);let i=t.split(/\s+/),s=Object.entries(Ae).filter(([,r])=>{let a=pg(r.n+" "+(_d.find(o=>o[0]===r.cat)||["",""])[1]);return i.every(o=>a.includes(o))});this.head("K\u1EBFt qu\u1EA3 t\xECm",s.length),this.grid(s,"Kh\xF4ng c\xF3 m\xF3n n\xE0o kh\u1EDBp. Th\u1EED t\u1EEB ng\u1EAFn h\u01A1n, v\xED d\u1EE5: xe, c\xE2y, c\xE1")}head(t,e){vt("#ptt").innerHTML=Bi(t)+(e===void 0?"":`<small>${e} m\xF3n</small>`)}tab(t){this.cat=t;let e=this.a.isle,i=vt("#body");if(this.io&&this.io.disconnect(),this.tid=null,e.pick(null),e.setTerrain(t==="land"),t!=="land"&&e.setErase(!1),this.show(!0),vt("#ask").hidden=!0,vt("[data-c=more]").setAttribute("aria-expanded",!1),vt(".find").hidden=t==="tpl"||t==="land",t==="tpl"){this.head("M\u1EABu \u0111\u1EA3o"),i.className="tpls";let s=this.a.st.saves,r=a=>{let o=new Date(a);return`${ki(o.getHours())}:${ki(o.getMinutes())} ${ki(o.getDate())}/${ki(o.getMonth()+1)}`};i.innerHTML=`<h3>Ch\u1ECDn m\u1ED9t m\u1EABu r\u1ED3i x\xE2y ti\u1EBFp. \u0110\u1EA3o \u0111ang c\xF3 \u0111\u01B0\u1EE3c t\u1EF1 l\u01B0u l\u1EA1i b\xEAn d\u01B0\u1EDBi.</h3><div class="cardx">${aa.map(a=>`<button data-tpl="${a.id}"><img alt="" loading="lazy" src="tpl/${a.id}.jpg"><b>${a.n}</b><small>${a.d}</small></button>`).join("")}</div><h3>\u0110\u1EA3o c\u1EE7a t\xF4i</h3><div class="cardx"><button data-c="keep" class="plus">${un.disk}<b>L\u01B0u \u0111\u1EA3o hi\u1EC7n t\u1EA1i</b><small>${s.filter(a=>!a.auto).length}/8 b\u1EA3n</small></button>${s.map(a=>`<div class="sv"><button data-save="${a.id}">${a.img?`<img alt="" src="${Bi(a.img)}">`:""}<b>${Bi(a.n)}</b><small>${r(a.at)}, ${a.items.length} m\xF3n</small></button><button class="rm" data-del="${a.id}" title="X\xF3a b\u1EA3n l\u01B0u" aria-label="X\xF3a b\u1EA3n l\u01B0u ${Bi(a.n)}">${un.trash}</button></div>`).join("")}</div>`,i.scrollTop=0}else if(t==="land"){this.head("\u0110\u1ECBa h\xECnh"),i.className="landp";let s=(r,a)=>`<button data-b="${r}" title="${a}">${eg[r]}<span>${a}</span></button>`;i.innerHTML=`<div class="grp"><h3>T\u1EA1o h\xECnh</h3><div class="cards">${s("up","N\xE2ng \u0111\u1EA5t")}${s("down","H\u1EA1, \u0111\xE0o bi\u1EC3n")}${s("step","T\u1EA1o b\u1EADc cao")}${s("flat","L\xE0m ph\u1EB3ng")}${s("smooth","L\xE0m m\u01B0\u1EE3t")}${s("orig","Tr\u1EA3 \u0111\u1EA5t c\u0169")}</div></div><div class="grp"><h3>N\u01B0\u1EDBc</h3><div class="cards">${s("lake","H\u1ED3 n\u01B0\u1EDBc")}${s("river","Su\u1ED1i, th\xE1c")}${s("mount","H\u1ED3 v\xE0 th\xE1c m\u1EABu")}${s("dry","R\xFAt n\u01B0\u1EDBc")}</div></div><div class="grp"><h3>S\u01A1n n\u1EC1n</h3><div class="cards">${mu.map((r,a)=>r?`<button data-p="${a}"><i class="sw" style="background:${r.c}"></i><span>${r.n}</span></button>`:"").join("")}</div></div><div class="grp sl"><label>C\u1EE1 c\u1ECD<input id="bz" type="range" min=".6" max="6" step=".1" value="${e.brush.r}"></label><label>\u0110\u1ED9 m\u1EA1nh<input id="bs" type="range" min="0" max="1" step=".05" value="${e.brush.s}"></label><small>Gi\u1EEF chu\u1ED9t tr\xE1i \u0111\u1EC3 v\u1EBD, gi\u1EEF chu\u1ED9t ph\u1EA3i v\xE0 k\xE9o \u0111\u1EC3 xoay 360\xB0</small></div>`,vt("#bz").oninput=r=>{e.brush.r=+r.target.value},vt("#bs").oninput=r=>{e.brush.s=+r.target.value}}else{let s=Object.entries(Ae).filter(([,r])=>t==="all"||r.cat===t);this.head(t==="all"?"T\u1EA5t c\u1EA3":_d.find(r=>r[0]===t)[1],s.length),this.grid(s,"")}this.mark()}mark(){let t=this.a.isle;if(this.menu!=="build")return;let e=vt("#fq").value.trim();vt("#dockp").querySelectorAll("[data-t]").forEach(i=>i.setAttribute("aria-selected",!e&&i.dataset.t===this.cat)),vt("[data-c=erase]").setAttribute("aria-pressed",!!t.erase),vt("#body").querySelectorAll("[data-k],[data-b],[data-p]").forEach(i=>{let s=i.dataset;i.setAttribute("aria-pressed",s.k?t.tool===s.k:!!t.terrain&&String(t.brush.t)===(s.b||s.p))})}size(t){let e=this.a.isle;e.brush.r=ie(e.brush.r*t,.6,6);let i=vt("#bz");i&&(i.value=e.brush.r)}btns(t){return t.map(([e,i,s])=>`<button data-a="${e}" title="${s}" aria-label="${s}">${un[i]}</button>`).join("")}selected(t){let e=vt("#selb");if(this.a.isle.tool)return;if(e.hidden=!t||this.menu!=="build",!t){this.sn=null;return}this.mark();let i=Ae[t.k];this.sn!==t&&(this.sn=t,e.innerHTML=`<b>${i.n}</b>`+this.btns([["rl","rotl","Xoay tr\xE1i (R)"],["rr","rot","Xoay ph\u1EA3i (E)"],["small","zoomOut","Nh\u1ECF l\u1EA1i (-)"],["big","zoomIn","To l\xEAn (+)"],["up","up","N\xE2ng cao (PageUp)"],["dn","down","H\u1EA1 th\u1EA5p (PageDown)"],...i.v>1?[["look","palette","\u0110\u1ED5i ki\u1EC3u (V)"]]:[],["dup","copy","Nh\xE2n b\u1EA3n (D)"],["del","trash","X\xF3a (Delete)"]])+`<label class="mt" title="Hi\u1EC7n s\u1ED1 li\u1EC7u Claude tr\xEAn m\xF3n n\xE0y">${un.gauge}<select aria-label="S\u1ED1 li\u1EC7u hi\u1EC7n tr\xEAn m\xF3n n\xE0y">${Ou(t.m)}</select></label>`,e.onclick=s=>{let r=s.target.closest("button");r&&(this.a.isle.act(r.dataset.a),r.blur())},vt("select",e).onchange=s=>{let r=s.target.value;s.target.blur(),this.a.isle.edit(t,{m:r||void 0}),this.toast(r?`${Rr[r]} s\u1EBD hi\u1EC7n tr\xEAn ${i.n.toLowerCase()} khi b\u1EA5m Xong`:"\u0110\xE3 b\u1ECF s\u1ED1 li\u1EC7u kh\u1ECFi m\xF3n n\xE0y")})}tool(){let t=this.a.isle,e=vt("#selb"),i=t.tool;if(this.menu!=="build")return;if(!i){this.tn&&(this.tn=null,this.sn=null,e.hidden=!t.sel);return}if(this.tn===i)return;this.tn=i,this.sn=null;let s=Ae[i];e.hidden=!1,e.innerHTML=`<b>${s.n}</b>`+this.btns([["rl","rotl","Xoay tr\xE1i (R)"],["rr","rot","Xoay ph\u1EA3i (E)"],["small","zoomOut","Nh\u1ECF l\u1EA1i (-)"],["big","zoomIn","To l\xEAn (+)"],...s.v>1?[["look","palette","\u0110\u1ED5i ki\u1EC3u (V)"]]:[],["x","x","Th\xF4i \u0111\u1EB7t (Esc)"]]),e.onclick=r=>{let a=r.target.closest("button");a&&(a.blur(),a.dataset.a==="x"?(t.pick(null),this.mark()):(t.tune(a.dataset.a),a.dataset.a==="look"&&this.toast(`Ki\u1EC3u ${t.next%s.v+1}/${s.v}`)))}}undo(t="undo"){this.menu==="build"&&this.toast(this.a.isle[t]()?t==="undo"?"\u0110\xE3 ho\xE0n t\xE1c":"\u0110\xE3 l\xE0m l\u1EA1i":t==="undo"?"Ch\u01B0a c\xF3 g\xEC \u0111\u1EC3 ho\xE0n t\xE1c":"Ch\u01B0a c\xF3 g\xEC \u0111\u1EC3 l\xE0m l\u1EA1i")}close(){this.side==="data"&&!this.a.st.set.mt&&(this.a.setMap({}),this.toast("Ch\u1ECDn l\u1EA1i ch\u1ED7 hi\u1EC7n s\u1ED1 li\u1EC7u trong C\xE0i \u0111\u1EB7t \u1EDF g\xF3c ph\u1EA3i tr\xEAn")),this.side=null,vt("#side").hidden=!0,this.a.view();let t=this.after;this.after=null,t&&t()}openData(t){let e=this.a,i=e.st.set.mt,s=!i,r=e.isle.items.filter(o=>o.m);this.open("data",s?"B\u1EA1n mu\u1ED1n xem s\u1ED1 li\u1EC7u Claude \u1EDF \u0111\xE2u?":"Ch\u1ED7 hi\u1EC7n s\u1ED1 li\u1EC7u",`<p class="sub">M\u1ED7i ch\u1ED7 hi\u1EC7n m\u1ED9t lo\u1EA1i, ch\u1ECDn tr\xF9ng nhau c\u0169ng \u0111\u01B0\u1EE3c.</p><div class="seg" id="pre" style="--c:3">${Cu.map(([o],l)=>`<button data-i="${l}">${o}</button>`).join("")}</div><h3>C\xF3 s\u1EB5n tr\xEAn \u0111\u1EA3o</h3>${Eu.map(([o,l,c])=>`<label class="row ${t===o?"hot":""}"><span>${l}<small>${c}</small></span><select data-k="${o}">${Ou((i||{})[o])}</select></label>`).join("")}<h3>G\u1EAFn l\xEAn m\xF3n b\u1EA1n \u0111\u1EB7t</h3>${r.map((o,l)=>`<label class="row"><span>${Ae[o.k].n}</span><select data-n="${l}">${Ou(o.m)}</select></label>`).join("")}<p class="sub">${r.length?"Mu\u1ED1n th\xEAm":"Ch\u01B0a c\xF3 m\xF3n n\xE0o"}: v\xE0o X\xE2y d\u1EF1ng \u0111\u1EA3o, b\u1EA5m ch\u1ECDn m\u1ED9t m\xF3n r\u1ED3i ch\u1ECDn s\u1ED1 li\u1EC7u tr\xEAn thanh c\xF4ng c\u1EE5. Nh\xF3m B\u1EA3ng s\u1ED1 li\u1EC7u c\xF3 c\u1ED9t pin, nhi\u1EC7t k\u1EBF, \u0111\u1ED3ng h\u1ED3 c\xE1t \u0111\u1EA7y v\u01A1i theo m\u1EE9c th\u1EADt.</p><button class="wide" id="gob">M\u1EDF nh\xF3m B\u1EA3ng s\u1ED1 li\u1EC7u</button>`,s).querySelectorAll("select").forEach(o=>{o.onchange=()=>{o.dataset.k?e.setMap({...e.st.set.mt||{},[o.dataset.k]:o.value}):e.isle.edit(r[+o.dataset.n],{m:o.value||void 0}),o.blur()}}),vt("#pre").onclick=o=>{let l=o.target.closest("button");l&&(e.setMap({...Cu[+l.dataset.i][1]}),this.openData())},vt("#gob").onclick=()=>this.build("gauge")}open(t,e,i,s){this.side=t,this.off=!1,this.fcClose(),this.menu!=="home"&&this.home();let r=vt("#side");return r.hidden=!1,r.classList.toggle("solo",!!s),r.innerHTML=`${s?"":`<nav class="rail" aria-label="M\u1EE5c c\xE0i \u0111\u1EB7t"><h2>C\xE0i \u0111\u1EB7t</h2><div class="cats" role="tablist" aria-orientation="vertical">${mg.filter(a=>this.a.hosted||!a[3]).map(([a,o,l])=>Vl("tab",a,o,l,`aria-selected="${a===t}"`)).join("")}</div><p class="ver">Esc \u0111\u1EC3 \u0111\xF3ng</p></nav>`}<div class="pane"><header><h2>${e}</h2><button class="cx" title="\u0110\xF3ng (Esc)" aria-label="\u0110\xF3ng">${un.x}</button></header><div class="pb">${i}</div></div>`,vt(".cx",r).onclick=()=>this.close(),r.querySelectorAll("[data-tab]").forEach(a=>{a.onclick=()=>{let o=a.dataset.tab;o==="data"?this.openData():o==="city"?this.openCity():this.openSet(o)}}),this.a.view(),r}hostChanged(){if(!["view","src","sys"].includes(this.side))return;let t=vt("#side .pb").scrollTop;this.openSet(this.side),vt("#side .pb").scrollTop=t}histChanged(){if(this.side==="use"){let t=vt("#side .pb").scrollTop,e=vt("#side details"),i=e&&e.open;this.openSet("use"),vt("#side .pb").scrollTop=t,i&&(vt("#side details").open=!0)}}openCity(t){if(t&&this.side==="data"){this.after=()=>this.openCity(!0);return}let e=this.a.st.set.city,i=this.open("city",t?"Ch\u01B0a l\u1EA5y \u0111\u01B0\u1EE3c v\u1ECB tr\xED, \u0111\u1EA3o c\u1EE7a b\u1EA1n \u1EDF \u0111\xE2u?":"\u0110\u1ECBa \u0111i\u1EC3m",`<p class="sub">Tr\u1EDDi tr\xEAn \u0111\u1EA3o s\u1EBD theo th\u1EDDi ti\u1EBFt v\xE0 gi\u1EDD c\u1EE7a n\u01A1i n\xE0y.</p><button id="here" class="wide" aria-pressed="${!!this.a.st.set.auto}">${un.nav}<span>V\u1ECB tr\xED hi\u1EC7n t\u1EA1i<small></small></span></button><form><input id="cq" type="search" placeholder="T\xECm \u0111\u01B0\u1EDDng, ph\u01B0\u1EDDng, th\xE0nh ph\u1ED1" autocomplete="off" aria-label="T\xECm \u0111\u1ECBa \u0111i\u1EC3m"><button aria-label="T\xECm">${un.search}</button></form>${this.a.hosted?`<button id="winl" class="wide" ${e&&e.src==="gps"?"hidden":""}>B\u1EADt \u0111\u1ECBnh v\u1ECB Windows \u0111\u1EC3 c\xF3 \u0111\u1ECBa ch\u1EC9 ch\xEDnh x\xE1c</button>`:""}<div id="cl" class="list"></div>`,t),s=vt("#cl"),r=o=>{s.innerHTML=o.length?o.map((l,c)=>`<button data-i="${c}" aria-pressed="${!this.a.st.set.auto&&!!e&&e.name===l.name}">${Bi(l.name)}<small>${Bi(l.sub||"")}</small></button>`).join(""):"<p>Kh\xF4ng t\xECm th\u1EA5y, th\u1EED t\xEAn kh\xE1c nh\xE9.</p>",s.onclick=l=>{let c=l.target.closest("button");c&&(this.a.setCity(o[+c.dataset.i]),this.close())}};r(Cd);let a=this.a.st.set.auto;vt("#here small").textContent=this.a.locBusy?"\u0110ang t\xECm":a&&this.a.locErr?"Ch\u01B0a l\u1EA5y \u0111\u01B0\u1EE3c, b\u1EA5m \u0111\u1EC3 th\u1EED l\u1EA1i":a&&e&&e.src==="gps"?`${e.addr||e.name}${e.acc?` (sai s\u1ED1 kho\u1EA3ng ${e.acc>=1e3?(e.acc/1e3).toFixed(1).replace(".",",")+" km":e.acc+" m"})`:""}`:a&&e&&e.src==="ip"?`\u0110ang \u01B0\u1EDBc l\u01B0\u1EE3ng theo m\u1EA1ng: ${e.name}`:"T\u1EF1 \u0111\u1ED9ng theo m\xE1y c\u1EE7a b\u1EA1n",vt("#here").onclick=()=>{this.a.autoOn(),this.close(),this.toast("\u0110ang l\u1EA5y v\u1ECB tr\xED hi\u1EC7n t\u1EA1i")},vt("#winl")&&(vt("#winl").onclick=()=>{this.a.send("locsettings"),this.toast("B\u1EADt Location services v\xE0 m\u1EE5c cho desktop apps, r\u1ED3i b\u1EA5m V\u1ECB tr\xED hi\u1EC7n t\u1EA1i")}),vt("form",i).onsubmit=async o=>{o.preventDefault();let l=vt("#cq").value.trim();if(!(l.length<2)){s.innerHTML="<p>\u0110ang t\xECm</p>";try{let c=[];try{c=await t1(l)}catch{}r(c.length?c:await Ym(l))}catch{s.innerHTML="<p>Kh\xF4ng t\xECm \u0111\u01B0\u1EE3c l\xFAc n\xE0y, ki\u1EC3m tra m\u1EA1ng r\u1ED3i th\u1EED l\u1EA1i.</p>"}}}}openSet(t=this.last||"view"){this.last=t;let e=this.a,i=e.st.set,s=e.host||{},r=(d,u,f,g=f.length)=>`<div class="seg" data-n="${d}" style="--c:${g}">${f.map(([y,m])=>`<button data-v="${y}" aria-pressed="${u===y}">${m}</button>`).join("")}</div>`,a=(d,u,f,g="")=>`<label class="tg"><span>${u}${g?`<small>${g}</small>`:""}</span><input type="checkbox" id="${d}" ${f?"checked":""}><i></i></label>`,o={view:()=>`<h3>\u0110\u1ED3 h\u1ECDa</h3>${r("quality",i.quality,[["nhe","Nh\u1EB9 m\xE1y"],["vua","C\xE2n b\u1EB1ng"],["cao","\u0110\u1EB9p nh\u1EA5t"]])}<div class="tgs">${a("s-fs","To\xE0n m\xE0n h\xECnh",e.isFull,"Ph\xEDm F11, Esc \u0111\u1EC3 tho\xE1t")}${a("s-ah","T\u1EF1 \u1EA9n b\u1EA3ng khi kh\xF4ng d\xF9ng",i.autohide,"Ch\u1EC9 c\xF2n h\xF2n \u0111\u1EA3o sau 8 gi\xE2y")}${e.hosted?a("s-tm","Lu\xF4n n\u1ED5i tr\xEAn c\u1EEDa s\u1ED5 kh\xE1c",e.topmost):""}${e.hosted?a("s-bt","Nh\u1EB9 m\xE1y khi d\xF9ng pin",i.saver,e.low?"\u0110ang b\u1EADt v\xEC m\xE1y ch\u1EA1y pin":"C\u1EAFm s\u1EA1c l\xE0 v\u1EC1 m\u1EE9c \u0111\xE3 ch\u1ECDn"):""}</div><h3>Xem th\u1EED th\u1EDDi ti\u1EBFt</h3>${r("demoWx",i.demoWx,[["","Th\u1EADt"],["clear","Quang"],["cloud","\xC2m u"],["rain","M\u01B0a"],["storm","D\xF4ng"],["fog","S\u01B0\u01A1ng"],["snow","Tuy\u1EBFt"]],4)}<div class="btr"><button class="btn" id="s-hide" title="Ch\u1EC9 ng\u1EAFm \u0111\u1EA3o. B\u1EA5m H l\u1EA7n n\u1EEFa \u0111\u1EC3 hi\u1EC7n l\u1EA1i">\u1EA8n c\xE1c b\u1EA3ng (H)</button><button class="btn" id="s-home" title="\u0110\u01B0a m\xE1y quay v\u1EC1 ch\u1ED7 c\u0169">V\u1EC1 g\xF3c ban \u0111\u1EA7u (Home)</button></div>`,src:()=>`<h3>C\u1EADp nh\u1EADt m\u1ED7i</h3>${r("minutes",String(s.minutes),[["5","5 ph\xFAt"],["10","10 ph\xFAt"],["15","15 ph\xFAt"],["30","30 ph\xFAt"]])}<h3>Ngu\u1ED3n d\u1EEF li\u1EC7u</h3>${r("source",s.source,[["auto","T\u1EF1 \u0111\u1ED9ng"],["claudecode","Claude Code"],["web","claude.ai"]])}<div class="tgs">${a("s-tk","T\u1EF1 l\xE0m m\u1EDBi \u0111\u0103ng nh\u1EADp Claude Code",s.tokenRefresh,"T\u1EAFt \u0111i th\xEC c\u1EA7n m\u1EDF Claude Code khi token h\u1EBFt h\u1EA1n")}</div><div class="kv"><span>sessionKey claude.ai: ${s.hasKey?"\u0111\xE3 l\u01B0u":"ch\u01B0a nh\u1EADp"}</span>${s.hasKey?'<button class="btn" data-s="clearkey">X\xF3a</button>':""}<button class="btn" data-s="sessionkey">${s.hasKey?"\u0110\u1ED5i\u2026":"Nh\u1EADp\u2026"}</button></div>${(s.status||[]).length?`<h3>T\xECnh tr\u1EA1ng</h3><ul class="st">${s.status.map(d=>`<li>${Bi(d)}</li>`).join("")}</ul>`:""}`,use:()=>{let d=e.usage||{},u=Date.now(),f=e.hist||[],g=(y,m)=>{let p=y?Math.round(100-y.left):null,x=y?y.left<=10?"r":y.left<=25?"o":"":"";return`<div class="uc"><span>${m?"Phi\xEAn 5 gi\u1EDD":"Quota tu\u1EA7n"}</span><b>${p===null?"--":p+"%"}</b><div class="bar ${m?"g":"b"} ${x}"><i style="width:${p||0}%"></i></div><p>${cg(f,y,u,m)}</p></div>`};return`<div class="ucs">${g(d.five,!0)}${g(d.week,!1)}</div>${r("span",this.span||"day",[["day","24 gi\u1EDD"],["week","7 ng\xE0y"]])}<div id="uch"></div>${f.length<12?'<p class="hint">App b\u1EAFt \u0111\u1EA7u ghi l\u1ECBch s\u1EED t\u1EEB b\u1EA3n n\xE0y, bi\u1EC3u \u0111\u1ED3 s\u1EBD \u0111\u1EA7y d\u1EA7n.</p>':""}`},sys:()=>`<div class="tgs">${a("s-as","Kh\u1EDFi \u0111\u1ED9ng c\xF9ng Windows",e.autostart)}${a("s-nt","B\xE1o khi d\xF9ng t\u1EDBi 75% v\xE0 90%",s.notify)}</div><div class="btr"><button class="btn" data-s="usagepage">M\u1EDF trang Usage</button><button class="btn bad" data-s="quit">Tho\xE1t Claude Island</button></div><h3>Sao l\u01B0u \u0111\u1EA3o</h3><div class="btr"><button class="btn" id="s-ex">Xu\u1EA5t ra file\u2026</button><button class="btn" data-s="import">Nh\u1EADp t\u1EEB file\u2026</button></div><p class="hint">File g\u1ED3m \u0111\u1EA3o, c\xE1c b\u1EA3n b\u1EA1n \u0111\xE3 l\u01B0u v\xE0 ch\u1ED7 hi\u1EC7n s\u1ED1 li\u1EC7u, kh\xF4ng k\xE8m v\u1ECB tr\xED c\u1EE7a b\u1EA1n.</p><p class="hint">N\xFAt X \u1EDF g\xF3c c\u1EEDa s\u1ED5 ch\u1EC9 \u1EA9n \u0111\u1EA3o, app v\u1EABn \u1EDF khay h\u1EC7 th\u1ED1ng. B\u1EA5m Tho\xE1t \u0111\u1EC3 t\u1EAFt h\u1EB3n.</p>`},l=this.open(t,mg.find(d=>d[0]===t)[2],o[t]());l.querySelectorAll(".seg").forEach(d=>{d.onclick=u=>{let f=u.target.closest("button");f&&(d.querySelectorAll("button").forEach(g=>g.setAttribute("aria-pressed",g===f)),d.dataset.n==="quality"?e.quality(f.dataset.v):d.dataset.n==="span"?(this.span=f.dataset.v,h()):d.dataset.n==="demoWx"?(i.demoWx=f.dataset.v,e.save()):e.send(d.dataset.n,{value:f.dataset.v}))}});let c=(d,u)=>{let f=vt("#"+d);f&&(f.onchange=()=>u(f.checked))},h=()=>{let d=Date.now(),u=e.hist||[],f=this.span||"day";vt("#uch").innerHTML=dg(u,f,d),fg(vt("#uch"),u,f,d)};t==="use"&&h(),t==="sys"&&(vt("#s-ex").onclick=()=>e.exportIsle()),t==="view"&&(vt("#s-hide").onclick=()=>this.toggle(),vt("#s-home").onclick=()=>e.home()),c("s-fs",()=>e.full()),c("s-bt",d=>{i.saver=d,e.save(),e.resize()}),c("s-ah",d=>{i.autohide=d,e.save()}),c("s-tm",d=>{e.topmost=d,e.send("topmost",{value:d})}),c("s-as",d=>{e.autostart=d,e.send("autostart",{value:d})}),c("s-nt",d=>{s.notify=d,e.send("notify",{value:d})}),c("s-tk",d=>{s.tokenRefresh=d,e.send("tokenrefresh",{value:d})}),l.querySelectorAll("[data-s]").forEach(d=>{d.onclick=()=>{d.dataset.s==="quit"&&e.flush(),e.send(d.dataset.s)}})}};var C5={saver:!0,city:null,auto:!0,quality:"vua",autohide:!1,clock24:!0,demoWx:""},R5=async()=>{let n=await r1(),t=n.state||{},e={v:2,items:[],land:null,set:{...C5,...t.set||{}},saves:(Array.isArray(t.saves)?t.saves:[]).filter(D=>D&&D.id&&Array.isArray(D.items)).slice(0,12)};e.set.mt=Ru(e.set.mt),e.set.demoWx="";let i=window.__manual==="plain"?"":n.theme?n.theme==="none"?"":n.theme:I5(new Date),s=document.getElementById("c"),r=new td({canvas:s,antialias:!1,powerPreference:"high-performance"});r.toneMapping=$r,r.toneMappingExposure=1.02,r.shadowMap.enabled=!0,r.shadowMap.type=Wr,r.shadowMap.autoUpdate=!1;let a=new Br,o=new Xn(37,16/9,.5,900),l=[[5.2,11.4,33],[3.4,5.5,0]];o.position.set(...l[0]);let c=new sd(o,s);c.target.set(...l[1]),c.enableDamping=!0,c.dampingFactor=.06,c.enablePan=!0,c.screenSpacePanning=!1,c.minDistance=5,c.maxDistance=62,c.minPolarAngle=.12,c.maxPolarAngle=1.5,c.rotateSpeed=.6,c.update();let h=pm(),d=mm(),u=gm();a.add(h,d,u);let f=new ud(t.land);a.add(f.group);let g=Mu(i);a.add(g.mesh);let y=vm(en),m=ym(f,y.userData.lu.uAmb);a.add(y,m.G);let p=Cm(i);p.position.set(4.25,.86,9),p.rotation.y=.12,p.scale.setScalar(1.12),a.add(p);let x=Rm();a.add(x);let _=new qs("#fff",3);_.castShadow=!0,_.shadow.mapSize.set(2048,2048),Object.assign(_.shadow.camera,{left:-22,right:22,top:17,bottom:-14,near:1,far:90}),_.shadow.bias=-6e-4,_.shadow.normalBias=.05,_.shadow.radius=3,_.target.position.set(1,1,0);let M=new Gr("#fff","#888",1.2),T=new qs("#dfe8ff",0);a.add(_,_.target,M,T);let w=g.light.clone().add(new I(0,5.72,0)),v=[],S=(D,H,dt,Bt)=>{let ft=new al(H,0,Bt,1.7);return ft.position.copy(D),ft.userData.i=dt,a.add(ft),v.push(ft),ft},L=S(w.clone().add(new I(0,.1,0)),"#ffc873",38,20),C=[...Array(6)].map(()=>S(new I(0,-9,0),"#ffb95e",0,8)),B=S(new I(6.7,2.6,7.4),"#ffb95e",9,9),G=S(new I,"#ffc06a",9,9),P=new jt("#ff9a3c"),O=[{p:w,c:P.clone().multiplyScalar(1.5)},{p:new I(-5.6,2.6,1.4),c:P.clone().multiplyScalar(.8)},{p:new I(6.75,2.2,7.45),c:P.clone().multiplyScalar(.9)},{p:new I(13.7,2.1,7.2),c:P.clone().multiplyScalar(.8)},{p:new I,c:P.clone().multiplyScalar(1.1)}],V=xm(O,f);a.add(V);let Y=new Ue(new ee(.46,.46,.8,20),new Pi({color:"#ffd27a"}));Y.position.copy(w),a.add(Y);let W=new an;W.position.copy(w);let et={uA:{value:0}};for(let D of[1,-1]){let H=new ee(2.7,.3,19,28,12,!0);H.translate(0,9.5,0),H.rotateZ(-D*Math.PI/2),W.add(new Ue(H,new Ze({uniforms:et,transparent:!0,depthWrite:!1,side:On,blending:Xr,vertexShader:"varying float vT; varying vec3 vN,vV; void main(){vT=clamp(abs(position.x)/19.,0.,1.);vec4 v=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-v.xyz);gl_Position=projectionMatrix*v;}",fragmentShader:`varying float vT; varying vec3 vN,vV; uniform float uA; void main(){float f=pow(abs(dot(normalize(vN),normalize(vV))),1.6);float a=f*pow(max(1.-vT,0.),1.7)*uA;gl_FragColor=vec4(vec3(1.,.80,.46)*a,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})))}W.children.forEach(D=>{D.renderOrder=6,D.frustumCulled=!1}),a.add(W);let Z=document.createElement("canvas");Z.width=192,Z.height=128;let nt=Z.getContext("2d");nt.fillStyle="#fff4e4",nt.fillRect(0,0,192,128),nt.fillStyle="#f0653f",nt.beginPath(),nt.arc(96,72,26,Math.PI,0),nt.fill(),nt.strokeStyle="#f0653f",nt.lineWidth=7,nt.lineCap="round";for(let D=0;D<5;D++){let H=Math.PI*(1+(D+.5)/5);nt.beginPath(),nt.moveTo(96+Math.cos(H)*36,72+Math.sin(H)*36),nt.lineTo(96+Math.cos(H)*49,72+Math.sin(H)*49),nt.stroke()}nt.strokeStyle="#3a86c0";for(let D of[86,102]){nt.beginPath();for(let H=0;H<=40;H++)nt.lineTo(52+H*2.2,D+Math.sin(H*.47)*5);nt.stroke()}let yt=new Xo(Z);yt.colorSpace=fi;let at=new Ss(1.25,.82,14,4);at.translate(.625,0,0);let Gt=new Ue(at,new Xs({map:yt,side:On,roughness:.9,emissive:"#fff",emissiveMap:yt,emissiveIntensity:.35}));Gt.position.copy(g.light).add(new I(.03,7.98,0)),Gt.castShadow=!0,a.add(Gt);let j=_m(420),_t=Mm(),Vt=wm();a.add(j,_t,Vt);let re=new gn(4,4,{format:vl,type:xl,samples:4,resolveDepthBuffer:!1}),bt=new od(r,re);bt.addPass(new ld(a,o));let qt=new to(new lt(4,4),.42,.55,.92);bt.addPass(qt);let Xe=new cd;Xe.needsSwap=!1,bt.addPass(Xe);let ae=()=>{for(let D of[bt.renderTarget1,bt.renderTarget2,qt.renderTargetBright,...qt.renderTargetsHorizontal,...qt.renderTargetsVertical])D.dispose();_.shadow.map&&(_.shadow.map.dispose(),_.shadow.map=null),r.shadowMap.needsUpdate=!0,r.setRenderTarget(null),r.clear(),r.getContext().finish()},se=null,ke=null,ct=Pr?null:P5(),Et=0,Mt=!0,Wt=!0;function Lt(){let D=X.lights||[],H=[];if(D.length)for(H.push(D.reduce((dt,Bt)=>Bt.k>dt.k?Bt:dt));H.length<Math.min(6,D.length);){let dt=null,Bt=-1;for(let ft of D){let gt=Math.min(...H.map(fe=>fe.p.distanceToSquared(ft.p)))*ft.k;gt>Bt&&(Bt=gt,dt=ft)}H.push(dt)}C.forEach((dt,Bt)=>{let ft=H[Bt];dt.userData.i=ft?6*ft.k:0,ft&&dt.position.copy(ft.p)}),H[0]&&O[1].p.copy(H[0].p)}let wt=null,Qt=0,Ee=()=>{Qt&&(clearTimeout(Qt),Qt=0,e.items=X.items.map(({pop:D,...H})=>H),e.land=f.save(),s1(e))},ye=()=>{clearTimeout(Qt),Qt=setTimeout(Ee,500)};addEventListener("pagehide",Ee);function He(D=264,H=165,dt=.72){let Bt=o.position.clone(),ft=c.target.clone(),gt=[X.mark.visible,X.ring.visible,X.ghost&&X.ghost.visible],fe=o.aspect,qe=o.fov,xi=document.createElement("canvas");X.mark.visible=X.ring.visible=!1,X.ghost&&(X.ghost.visible=!1),o.clearViewOffset(),o.position.set(-1.5,20,32.5),o.lookAt(-3,1,3),o.fov=40,o.zoom=1,o.updateProjectionMatrix(),r.shadowMap.needsUpdate=!0,st()==="nhe"?r.render(a,o):bt.render(0),xi.width=D,xi.height=H;let Jn=Math.max(D/s.width,H/s.height),ua=s.width*Jn,Qn=s.height*Jn;return xi.getContext("2d").drawImage(s,(D-ua)/2,(H-Qn)/2,ua,Qn),X.mark.visible=gt[0],X.ring.visible=gt[1],X.ghost&&(X.ghost.visible=gt[2]),o.fov=qe,o.aspect=fe,o.position.copy(Bt),c.target.copy(ft),o.lookAt(ft),Ut(),xi.toDataURL("image/jpeg",dt)}let k=()=>JSON.stringify([X.items.map(({pop:D,...H})=>H),f.save()]),rn="";function Ie(D){let H=k();if(D&&(!X.items.length&&!f.edited||H===rn||e.saves.some(ft=>JSON.stringify([ft.items,ft.land])===H)))return!0;if(!D&&e.saves.filter(ft=>!ft.auto).length>=8)return!1;let dt={id:Date.now().toString(36)+(Math.random()*1296|0).toString(36),n:D?"T\u1EF1 l\u01B0u tr\u01B0\u1EDBc khi \u0111\u1ED5i":"\u0110\u1EA3o "+(1+Math.max(0,...e.saves.map(ft=>+(/^Đảo (\d+)$/.exec(ft.n)||[])[1]||0))),at:Date.now(),items:X.items.map(({pop:ft,...gt})=>gt),land:f.save(),img:He()};D?dt.auto=1:rn=k(),e.saves.unshift(dt);let Bt=e.saves.filter(ft=>ft.auto);for(let ft of Bt.slice(3))e.saves.splice(e.saves.indexOf(ft),1);for(;JSON.stringify(e.saves).length>45e5;){let ft=[...e.saves].reverse().find(gt=>gt.auto&&gt!==dt);if(!ft){if(!D)return e.saves.shift(),!1;break}e.saves.splice(e.saves.indexOf(ft),1)}return ye(),!0}let Qe=!1,X=new Td(a,f,Wm(t),{save:ye,tool:()=>wt&&wt.tool(),hist:()=>wt&&wt.hist(),level:D=>Bl(ct,D),say:D=>wt&&wt.toast(D),selected:D=>wt&&wt.selected(D),lights:()=>Qe&&Lt(),water(){(f.watery||m.G.children.some(D=>D.visible))&&m.refresh()},ground(){this.water(),a.remove(g.mesh),g.mesh.geometry.dispose(),g=Mu(i),a.add(g.mesh)}});Qe=!0,e.items=X.items,Lt(),X.dress();let dn=new Ad(r),ce=()=>Date.now()+Et*36e5,ge=()=>{if(!se)return null;if(Et<.25)return se.cur;let D=ce();return se.hours.reduce((H,dt)=>Math.abs(dt.t-D)<Math.abs(H.t-D)?dt:H)},R=0;async function b(){let D=++R,H=e.set.city;if(H){try{let dt=await $m(H);D===R&&(se=dt,ke=null)}catch(dt){if(D!==R)return;ke=String(dt.message||dt),!se&&!Pr&&(se=Zm())}wt.update()}}let $=0,pt=!1,ht=!1;async function Tt(){if(!(!e.set.auto||pt)){pt=!0,$=Date.now(),wt.update();try{let D=e.set.city,H=await Qm(D);if(ht=!1,!e.set.auto||H.src==="ip"&&D&&D.src==="gps"&&Date.now()-D.at<432e5)return;let dt=!D||Math.hypot(D.lat-H.lat,D.lon-H.lon)>.03;e.set.city=H,ye(),(dt||!se||se.sample)&&((!D||Math.hypot(D.lat-H.lat,D.lon-H.lon)>.5)&&(se=null),b())}catch{ht=!0,e.set.city||(Pr?wt.openCity(!0):(e.set.city={...Cd[0]},b()))}finally{pt=!1,wt.update()}}}let Ct=()=>!!(U.host&&U.host.battery&&e.set.saver),st=()=>Ct()?"nhe":e.set.quality,ot=D=>D&&typeof D=="object"?{...D,s:(Array.isArray(D.s)?D.s:[]).filter(H=>H&&Number.isFinite(H.w)&&Array.isArray(H.p)&&H.p.every(dt=>Array.isArray(dt)&&dt.length>1&&dt.every(Number.isFinite)))}:null,Rt=()=>e.saves.filter(D=>!D.auto);function $t(D){let H=null;try{H=JSON.parse(D)}catch{}if(!H||H.app!=="claude-island"||!Array.isArray(H.items)){wt.toast("File n\xE0y kh\xF4ng ph\u1EA3i \u0111\u1EA3o c\u1EE7a Claude Island");return}Ie(!0),X.replace(ft=>(ft.open(ot(H.land)),H.items)),H.mt&&U.setMap(H.mt),rn=k();let dt=new Set(e.saves.map(ft=>JSON.stringify([ft.items,ft.land]))),Bt=0;for(let ft of Array.isArray(H.saves)?H.saves:[]){if(!ft||!Array.isArray(ft.items))continue;let gt={id:Date.now().toString(36)+(Math.random()*1e6|0).toString(36),n:String(ft.n||"\u0110\u1EA3o").slice(0,40),at:Number(ft.at)||Date.now(),items:kl(ft.items),land:ot(ft.land),img:/^data:image\/(jpeg|png);base64,[\w+/=]+$/.test(ft.img)?ft.img:""};if(!dt.has(JSON.stringify([gt.items,gt.land]))){if(Rt().length>=8||JSON.stringify(e.saves).length+JSON.stringify(gt).length>45e5){Bt++;continue}e.saves.push(gt)}}U.home(),ye(),Ee(),wt.toast(Bt?`\u0110\xE3 nh\u1EADp \u0111\u1EA3o. ${Bt} b\u1EA3n l\u01B0u kh\xF4ng c\xF2n ch\u1ED7 n\xEAn b\u1ECF qua`:"\u0110\xE3 nh\u1EADp \u0111\u1EA3o. \u0110\u1EA3o c\u0169 n\u1EB1m trong X\xE2y d\u1EF1ng \u0111\u1EA3o \u2192 M\u1EABu \u0111\u1EA3o")}let U={get low(){return Ct()},resize:()=>Zt(),exportIsle(){Ee(),co("export",{data:JSON.stringify({app:"claude-island",v:2,at:Date.now(),items:X.items.map(({pop:D,...H})=>H),land:f.save(),mt:e.set.mt,saves:Rt()})})},autoOn(){e.set.auto=!0,ye(),Tt()},get locBusy(){return pt},get locErr(){return ht},st:e,theme:i,hosted:Pr,send:co,get wx(){return se},get wxErr(){return ke},get usage(){return ct},wxAt:ge,now:ce,isle:X,topmost:!!n.topmost,autostart:!!n.autostart,setCity(D){e.set.auto=!1,e.set.city={name:D.name,lat:D.lat,lon:D.lon,addr:D.addr||""},se=null,ye(),wt.update(),b()},setShift(D){Et=D,wt.update()},get shift(){return Et},save:()=>ye(),quality:D=>{e.set.quality=D,ye(),Zt()},reloadWx(){e.set.auto&&Tt(),b()},flush:Ee,stash:Ie,drop(D){e.saves=e.saves.filter(H=>H.id!==D),ye()},setMap(D){e.set.mt=Ru(D),ye(),wt.update()},template(D){Ie(!0),X.replace(H=>qm(H,D)),rn=k(),U.home()},load(D){let H=e.saves.find(dt=>dt.id===D);H&&(Ie(!0),X.replace(dt=>(dt.open(H.land),kl(H.items))),rn=k())},full(){Pr?co("full"):document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>wt.toast("Tr\xECnh duy\u1EC7t kh\xF4ng cho m\u1EDF to\xE0n m\xE0n h\xECnh"))},get isFull(){return Pr?it:!!document.fullscreenElement},home(){At=0,c.target.set(...l[1]),o.position.set(...l[0]),c.update()},thumbs:dn,buildView(){U.view(),mo()},view(){let D=document.getElementById("dockp"),H=document.getElementById("side"),dt=D.hidden?0:D.offsetLeft+D.offsetWidth,Bt=H.hidden?0:(innerWidth-H.offsetLeft)/innerWidth;document.documentElement.style.setProperty("--dl",dt+"px"),ut=dt?Math.min(.3,dt/innerWidth*.5):Bt<.7?-Math.min(.16,Bt*.5):0}},it=!1,ut=0,xt=0,At=0,Ut=()=>{o.zoom=xt>0?1-xt*1.15:1,xt?o.setViewOffset(innerWidth,innerHeight,-innerWidth*xt,0,innerWidth,innerHeight):o.clearViewOffset(),o.updateProjectionMatrix()};wt=new Ld(U),ds("full",D=>{it=!!D.value,wt.fullState(it)}),document.addEventListener("fullscreenchange",()=>wt.fullState(!!document.fullscreenElement)),ds("usage",D=>{let H=ct;ct=D,H&&H.five&&D.five&&D.five.left>H.five.left+15&&xe(),wt.update()}),ds("history",D=>{U.hist=D.rows||[],wt.histChanged()}),ds("import",D=>$t(D.data)),ds("toast",D=>wt.toast(D.text)),ds("host",D=>{let H=Ct();U.host=D,Ct()!==H&&Zt(),U.topmost=!!D.topmost,U.autostart=!!D.autostart,wt.hostChanged()}),ds("open",D=>{D.what==="set"&&wt.openSet()}),ds("visible",D=>{Mt=D.value,Mt||(e.set.demoWx&&(e.set.demoWx="",ye(),wt.update(),wt.hostChanged()),Ee(),ae()),Mt&&Date.now()-$>6e5&&Tt()}),ds("focus",D=>{Wt=D.value});function xe(){for(let D=0;D<6;D++)setTimeout(()=>mt(-6+Math.random()*18,12+Math.random()*5,-8),D*450)}function mt(D,H,dt){let Bt=[[2.2,.7,.5],[2,1.6,.5],[.6,1.8,2.2],[2,.8,1.8],[.8,2.1,.9]][Math.random()*5|0];for(let ft=0;ft<46;ft++){let gt=ft*2.4,fe=Math.acos(1-2*(ft+.5)/46),qe=4+Math.random();j.userData.spawn({x:D,y:H,z:dt,vx:Math.sin(fe)*Math.cos(gt)*qe,vy:Math.cos(fe)*qe,vz:Math.sin(fe)*Math.sin(gt)*qe,g:1.8,life:1.5+Math.random()*.5,s0:.16,s1:.05,a:1,c:Bt})}}e.set.city&&b(),e.set.auto?Tt():e.set.city||wt.openCity(!0),e.set.mt||wt.openData(),setInterval(()=>Mt&&b(),15*6e4),setInterval(()=>Mt&&Tt(),30*6e4),setInterval(()=>wt.update(),1e3);let St={cloud:.4,rain:0,snow:0,fog:0,wind:.25,night:0,el:30,first:!0},Yt=0,Ft=4,Le=new jt,vn=D=>{let H=se&&se.days.find(ft=>D>=ft.t&&D<ft.t+864e5);if(H)return H;let dt=se?se.off*1e3:-new Date().getTimezoneOffset()*6e4,Bt=Math.floor((D+dt)/864e5)*864e5-dt;return{t:Bt,sr:Bt+6*36e5,ss:Bt+18*36e5}},Wn=(D,H,dt=1)=>{let Bt=D.r*.3+D.g*.55+D.b*.15;return D.lerp(Le.setRGB(Bt*.86*dt,Bt*.95*dt,Bt*1.08*dt),H)};function Hl(D){let H=ce(),dt=vn(H),Bt=ge(),ft=e.set.demoWx?Rd(...{rain:[65,95,26],storm:[97,100,40],snow:[75,90,12],fog:[45,70,4],clear:[0,0,8],cloud:[3,95,14]}[e.set.demoWx]):Bt?Rd(Bt.code,Bt.cloud,Bt.wind):Rd(1,25,8),gt=St.first?1:1-Math.exp(-D*1.2);St.first=!1;for(let ti of["cloud","rain","snow","fog","wind"])St[ti]=ne(St[ti],ft[ti],gt);let fe=(H-dt.sr)/(dt.ss-dt.sr),qe,xi;if(fe>=0&&fe<=1)qe=Math.sin(fe*Math.PI)*58,xi=ne(.44,-.44,fe);else{let ti=fe<0?(dt.sr-H)/36e5:(H-dt.ss)/36e5;qe=-Math.min(35,ti*13),xi=fe<0?.44:-.44}St.el=qe;let Jn=Sm(qe),ua=St.cloud,Qn=he(.55,1,ua)*(1-St.snow*.3),pa=1-.38*St.rain-(ft.thunder?.16:0),Nd=qe*Math.PI/180;Tn.uSun.value.set(Math.sin(xi)*Math.cos(Nd),Math.sin(Nd),-Math.cos(xi)*Math.cos(Nd)).normalize();let Bu=(fe<0?(H-dt.sr)/36e5+11:(H-dt.ss)/36e5)/12.5;Tn.uMoon.value.set(Math.sin(ne(.2,.35,ie(Bu))),.105+Math.sin(ie(Bu)*Math.PI)*.035,-.92).normalize(),St.night=he(5,-4,qe);let _o=Math.max(St.night,Qn*St.rain*.55,St.fog*.3);Sn.uNight.value=_o,qt.threshold=ne(1.5,.92,he(0,.5,_o)),Sn.uWind.value=.15+St.wind*2.2,Sn.uSnow.value=ne(Sn.uSnow.value,ft.snow?1:0,gt*.3+(gt===1?.7:0));let ku=Wn(Jn[1].clone(),Qn*.82,pa),zu=Wn(Jn[2].clone(),Qn*.74,pa);St.fog>.02&&ku.lerp(zu,St.fog*.7),Tn.uZen.value.copy(ku),Tn.uHor.value.copy(zu),Tn.uGlow.value.copy(Jn[3]),Tn.uGlowK.value=Jn[4]*(1-Qn*.85)*(1-St.fog*.6),Tn.uSunC.value.copy(Jn[5]).multiplyScalar((1-Qn*.96)*he(-7,-1,qe)),Tn.uMoonC.value.set("#e6ecff").multiplyScalar((1-Qn*.8)*Math.max(.001,he(1,-7,qe))),Tn.uLit.value.copy(Wn(Jn[10].clone(),Qn*.7,pa*ne(1,.84,Qn))),Tn.uShade.value.copy(Wn(Jn[11].clone(),Qn*.6,pa)),Tn.uFog.value=St.fog*.85,Tn.uFlash.value=Yt;let gg=qe>-4?ne(-.95,.95,ie((xi+.44)/.88)):.8,xg=ne(.62,1.5,he(0,45,qe));Tn.uKey.value.set(gg,xg,.8).normalize(),_.position.copy(_.target.position).addScaledVector(Tn.uKey.value,42),_.color.copy(Jn[5]),_.intensity=Jn[6]*(1-Qn*.72)*(1-St.fog*.5)+Yt*5,M.color.copy(Wn(Jn[7].clone(),Qn*.5)),M.groundColor.copy(Jn[8]);{let ti=o.position,Fd=he(.35,-.6,Math.cos(Math.atan2(ti.x-c.target.x,ti.z-c.target.z)));T.position.set(ti.x,26,ti.z),T.color.copy(Jn[5]),T.intensity=_.intensity*.5*Fd}M.intensity=Jn[9]*(1.05+Qn*.28)*pa*(X.on?1+.7*St.night:1);let ma=Jn[12].clone().multiplyScalar(ne(1,.8,St.night)*ne(1,.8,Qn)*pa);Wn(ma,Qn*.4),ma.addScalar(Yt*.4),V.userData.u.uAmb.value.copy(ma),y.userData.lu.uAmb.value.copy(ma).multiplyScalar(1.05),j.userData.u.uAmb.value.copy(ma).lerp(Le.set("#fff"),.25),_t.userData.u.uAmb.value.copy(ma),h.userData.u.uStar.value=he(-2,-9,qe)*(1-he(.35,.9,ua))*(1-St.fog),h.userData.u.uPhase.value=(H/864e5-10962.76)/29.530588%1,u.userData.u.uCover.value=.06+ua*.98,V.userData.u.uWave.value=St.wind,_t.userData.u.uAmt.value=St.rain,_t.visible=St.rain>.02,Vt.userData.u.uAmt.value=St.snow,Vt.visible=St.snow>.02;let Gu=ct&&ct.five,Vu=e.set.mt||{},$l=(ti,Fd)=>{let Od=Vu[ti]?Bl(ct,Vu[ti]):null;return Od&&Od.ok?Od:{left:Fd,lv:""}},Hu=$l("light",1),vg=$l("lake",1),Wu=Hu.left,Xu=vg.left;St.a5=ne(St.a5??Wu,Wu,gt),St.aw=ne(St.aw??Xu,Xu,gt);let yg=Hu.lv==="r"?Math.sin(Sn.uTime.value*7)>-.2?1:.15:1,Yl=(.2+.8*St.a5)*yg;Y.material.color.set("#ffc561").multiplyScalar(ne(.9,1+3.2*Yl,Math.max(_o,.12))),et.uA.value=Yl*ne(.1,.85,_o),L.userData.k=Yl,O[0].c.set("#ff9a3c").multiplyScalar(1.5*Yl),v.forEach(ti=>{ti.intensity=ti.userData.i*_o*(ti.userData.k??1)});let qu=ne(.42,1,Math.sqrt(St.aw)),$u=y.userData.lk;$u.position.y=en.y-(1-St.aw)*.5,$u.scale.set(en.rx*.97*qu,1,en.rz*.97*qu),y.userData.wu.uFlow.value=St.aw<.04?0:.15+St.aw*.85,St.sh=ne(St.sh??$l("ship",.16).left,$l("ship",.16).left,gt);let Ud=Math.pow(St.sh,.9);x.position.set(ne(16.9,27,Ud),Math.sin(Sn.uTime.value*.9)*.06,ne(4.9,-48,Ud)),x.rotation.set(Math.sin(Sn.uTime.value*.8)*.018,Math.PI+ne(.32,.75,Ud),Math.sin(Sn.uTime.value*.63)*.014),V.userData.u.uShip.value.set(x.position.x,x.position.z,x.rotation.y),G.position.set(x.position.x-1,3.2,x.position.z+2.4),O[4].p.set(x.position.x,2.8,x.position.z+1),p.userData.set(Gu&&Gu.left<=2?"sleep":ct&&ct.running?"work":"fish")}let fs=new I,po=D=>(fs.copy(D).project(o),[(fs.x+1)/2*innerWidth,(1-fs.y)/2*innerHeight,fs.z<1]),mo=()=>{let D=X.on&&X.terrain;c.mouseButtons.LEFT=D?null:Di.ROTATE,c.mouseButtons.RIGHT=X.on?null:Di.PAN,c.mouseButtons.MIDDLE=X.on?Di.PAN:Di.DOLLY};mo();let Wl=new lt,Ai=D=>{let H=s.getBoundingClientRect();return Wl.set((D.clientX-H.left)/H.width*2-1,1-(D.clientY-H.top)/H.height*2)},ir=null,Zi=0,gi=new Hr,fa=[["robot",p],["ship",x]],go=()=>X.marks().map(({i:D,m:H,p:dt})=>({id:"i"+(xo.get(D)||(xo.set(D,++sr),sr)),i:D,m:H,p:dt})),xo=new WeakMap,sr=0,Xl=D=>{gi.setFromCamera(Ai(D),o);for(let dt of go()){let Bt=Ae[dt.i.k].r*(dt.i.c||1);for(let ft=X.y(dt.i)+Bt*.5;ft<dt.p.y;ft+=Bt*.7)if(gi.ray.distanceSqToPoint(fs.set(dt.i.x,ft,dt.i.z))<Bt*Bt*.5)return dt.id}for(let[dt,Bt]of fa)if(gi.intersectObject(Bt,!0).length)return dt;let H=gi.intersectObjects([g.mesh,y.userData.lk])[0];return H?H.object===y.userData.lk?"lake":Math.hypot(H.point.x-g.light.x,H.point.z-g.light.z)<1.3&&H.point.y>g.light.y?"light":null:null},Ki=null,vo=new I,Ir=new gr,Dd=(D,H)=>{Ir.setFromVector3(vo.copy(o.position).sub(c.target)),Ir.theta-=D*Math.PI*2/ie(innerWidth*.6,360,900),Ir.phi=ie(Ir.phi-H*Math.PI/Math.max(500,innerHeight),c.minPolarAngle,c.maxPolarAngle),o.position.copy(c.target).add(vo.setFromSpherical(Ir)),o.lookAt(c.target)},ql=D=>{if(!X.on||!(D.buttons&2))return Ki&&(Ki=null,X.hold=!1),!1;if(!Ki){Ki=[D.clientX,D.clientY],X.hold=!0,X.ring.visible=!1,X.ghost&&(X.ghost.visible=!1);try{s.setPointerCapture(D.pointerId)}catch{}}return Dd(D.clientX-Ki[0],D.clientY-Ki[1]),Ki=[D.clientX,D.clientY],s.style.cursor="grabbing",!0},yo=()=>{A&&(A=!1,X.up(),c.enabled=!0)},A=!1;s.addEventListener("pointerdown",D=>{X.force=D.shiftKey,document.activeElement&&document.activeElement!==document.body&&document.activeElement.blur(),ql(D),ir=[D.clientX,D.clientY],X.on&&D.button===0&&X.down(o,Ai(D))&&(A=!0,c.enabled=!1,s.setPointerCapture(D.pointerId))},!0),s.addEventListener("pointermove",D=>{Zi=0,A&&!(D.buttons&1)&&yo(),!ql(D)&&(X.on?(X.force=D.shiftKey,X.move(o,Ai(D),A),s.style.cursor=X.erase||X.terrain?"crosshair":X.tool?"copy":A?"grabbing":"default"):D.buttons||(s.style.cursor=Xl(D)?"pointer":"grab"))});let z=D=>{let H=A;if(X.force=D.shiftKey,Ki=null,X.hold=!1,yo(),!ir||D.type==="pointercancel"||Math.hypot(D.clientX-ir[0],D.clientY-ir[1])>5)return;if(D.button===2&&X.on&&(X.tool||X.erase||X.sel)){wt.esc();return}if(D.button)return;if(X.on){H||X.click(o,Ai(D));return}let dt=Xl(D);dt&&wt.focus(dt)};s.addEventListener("pointerleave",()=>{A||(X.ring.visible=!1,X.ghost&&(X.ghost.visible=!1))}),s.addEventListener("pointerup",z),s.addEventListener("pointercancel",z),s.addEventListener("contextmenu",D=>D.preventDefault());let J=new I,q=new I,K=new I(...l[1]),Pt=null,Jt=D=>{gi.setFromCamera(Ai(D),o);let H=gi.ray.origin,dt=o.position.distanceTo(c.target),Bt=[g.mesh,p,x];for(let qe of X.groups.values())qe.list.length&&Bt.push(qe.mesh);let ft=gi.intersectObjects(Bt,!0)[0],gt=f.hit(gi.ray),fe=Math.min(ft?ft.distance:1e9,gt?gt.distanceTo(H):1e9);fe>1e8&&gi.ray.direction.y<-.01&&(fe=-H.y/gi.ray.direction.y),gi.ray.at(Math.min(fe,dt*1.5),J)},Dt=D=>{let H=o.position.distanceTo(c.target),dt=ie(H*D,c.minDistance,c.maxDistance),Bt=dt/H;if(Math.abs(Bt-1)<1e-5){At=0;return}o.position.sub(J).multiplyScalar(Bt).add(J),c.target.sub(J).multiplyScalar(Bt).add(J);let ft=c.target;q.copy(ft),Bt>1&&ft.lerp(K,1-Math.pow(1-ie((dt-H)/(c.maxDistance-H)),2)),ft.set(ie(ft.x,-20,22),ie(ft.y,1,9),ie(ft.z,-17,17)),o.position.add(q.subVectors(ft,q))},kt=D=>{D.preventDefault(),D.stopImmediatePropagation(),Zi=0,(!Pt||Math.hypot(D.clientX-Pt[0],D.clientY-Pt[1])>3||!At)&&(Jt(D),Pt=[D.clientX,D.clientY]),At=ie(At+ie(D.deltaY*(D.deltaMode===1?33:D.deltaMode===2?100:1)*(D.ctrlKey?10:1),-400,400)*8e-4,-1.2,1.2)};for(let D of[s,document.getElementById("drag")])D.addEventListener("wheel",kt,{capture:!0,passive:!1});let le=(D,H,dt)=>{let Bt=Math.atan2(o.position.x-c.target.x,o.position.z-c.target.z),ft=X.on&&X.sel?dt?.5:.1:dt?2.4:.9,gt=(D*Math.cos(Bt)+H*Math.sin(Bt))*ft,fe=(H*Math.cos(Bt)-D*Math.sin(Bt))*ft;X.on&&X.sel?X.nudge(gt,fe):(c.target.x+=gt,c.target.z+=fe,o.position.x+=gt,o.position.z+=fe)};addEventListener("keydown",D=>{let H=D.key.toLowerCase(),dt=D.target.tagName==="TEXTAREA"||D.target.tagName==="SELECT"||D.target.tagName==="INPUT"&&!/checkbox|range|button/.test(D.target.type);if(Zi=0,H==="f11"){D.preventDefault(),D.repeat||U.full();return}if(H==="escape"){if(dt){D.target.blur();return}!wt.esc()&&U.isFull&&Pr&&U.full();return}if(dt)return;let Bt={arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,-1],arrowdown:[0,1]}[H];if((D.ctrlKey||D.metaKey)&&(H==="z"||H==="y"))D.preventDefault(),X.on&&wt.undo(H==="y"||D.shiftKey?"redo":"undo");else{if(D.ctrlKey||D.metaKey||D.altKey)return;Bt&&D.target.type!=="range"?(D.preventDefault(),le(...Bt,D.shiftKey)):X.on&&(X.sel||X.tool)&&pe[H]?(D.preventDefault(),X.sel?X.act(pe[H]):X.tune(pe[H])):X.on&&X.terrain&&(H==="["||H==="]")?wt.size(H==="]"?1.2:1/1.2):H==="home"?(D.preventDefault(),U.home()):H==="h"?X.on?wt.fold():wt.toggle():H==="b"&&(X.on?wt.home():wt.build())}});let pe={r:"rl",q:"rl",e:"rr",delete:"del",backspace:"del","+":"big","=":"big","-":"small",d:"dup",v:"look",pageup:"up",pagedown:"dn"};addEventListener("pointermove",()=>{Zi=0,wt.wake()});let Oe=(D,H)=>H?D==="cao"?62:D==="vua"?42:25:12;function Zt(){let D=innerWidth,H=innerHeight,dt=st(),Bt=Math.min(devicePixelRatio||1,dt==="cao"?2:dt==="vua"?1.5:1);if(!D||!H)return;r.setPixelRatio(Bt),r.setSize(D,H,!1),bt.setPixelRatio(Bt),bt.setSize(D,H),qt.enabled=dt!=="nhe",f.grass&&(f.grass.visible=dt!=="nhe"),Vt.userData.u.uPx.value=Bt*H/720,U.view(),o.aspect=D/H;let ft=37;o.fov=o.aspect>=1.7?ft:ie(2*Math.atan(Math.tan(ft*Math.PI/360)*1.7/o.aspect)*180/Math.PI,ft,62),Ut(),r.shadowMap.needsUpdate=!0}addEventListener("resize",Zt),Zt();let De={light:w.clone().add(new I(.7,1.7,0)),lake:new I(en.x,en.y+1.1,en.z-1.6),robot:new I(4.25,3.35,9),ship:new I},fn=new I(0,1,0),tn=0,je=0,En=0,Kt=0,Un=2,We=1;function us(D){let H=Sn.uTime.value+=D;tn++,Zi+=D,(St.rain>.7&&(ge()||{}).code>=95||e.set.demoWx==="storm")&&(Ft-=D,Ft<0&&(Yt=1,Ft=3+Math.random()*7)),Yt=Yt>.02?Yt*Math.exp(-D*7):0,Hl(D),u.userData.u.uDrift.value+=D*(.25+St.wind*2.2),W.rotation.y+=D*.42;let dt=at.attributes.position;for(let gt=0;gt<dt.count;gt++){let fe=dt.getX(gt)/1.25;dt.setZ(gt,Math.sin(fe*5.5-H*(3.5+St.wind*6))*.13*fe)}if(dt.needsUpdate=!0,at.computeVertexNormals(),p.userData.step(H,Sn.uWind.value),X.step(D,St.wind),je-=D,je<0&&St.aw>.04){je=.035;let gt=(Math.random()-.5)*1.7;j.userData.spawn({x:8.6+gt,y:.06,z:1.25+Math.random()*.4,vx:gt*.5,vy:.5+Math.random()*.6,vz:.5+Math.random()*.5,g:1.1,life:.9+Math.random()*.5,s0:.1,s1:.36,a:.5,c:[.95,1,1.05]})}if(m.foam.length)for(En+=D*Math.min(70,m.foam.length*16);En>1;){En--;let gt=m.foam[Math.random()*m.foam.length|0],fe=(Math.random()-.5)*2*gt.w,qe=Math.min(1.3,.55+gt.h*.18);j.userData.spawn({x:gt.x-gt.dz*fe,y:gt.y+.04,z:gt.z+gt.dx*fe,vx:gt.dx*.5-gt.dz*fe*.4,vy:(.4+Math.random()*.6)*qe,vz:gt.dz*.5+gt.dx*fe*.4,g:1.1,life:.8+Math.random()*.5,s0:.09,s1:.32*qe,a:.5,c:[.95,1,1.05]})}if(Kt-=D,Kt<0){Kt=.3;let gt=-.35-St.wind*2.4;for(let qe of X.smokes.slice(0,8))j.userData.spawn({x:qe.x,y:qe.y,z:qe.z,vx:gt,vy:.75,life:3.4,s0:.13,s1:.62,a:.38,c:[.9,.9,.95]});let fe=x.userData.funnel.clone().applyMatrix4(x.matrixWorld);j.userData.spawn({x:fe.x,y:fe.y,z:fe.z,vx:gt*1.2+.5,vy:.95,life:3.6,s0:.2,s1:.85,a:.6,c:[1,1,1]})}for(let gt of X.sprays.slice(0,4))if(Math.random()<D*26){let fe=Math.random()*6.28;j.userData.spawn({x:gt.x,y:gt.y,z:gt.z,vx:Math.cos(fe)*.5,vy:1.1,vz:Math.sin(fe)*.5,g:3,life:.75,s0:.05,s1:.1,a:.8,c:[.9,1,1.1]})}if((i==="tet"||i==="newyear")&&St.night>.8&&St.rain<.1&&(Un-=D,Un<0&&(Un=1.2+Math.random()*3,mt(-12+Math.random()*28,11+Math.random()*6,-14))),X.sparks.length&&St.night>.5&&St.rain<.2&&!X.on&&(We-=D,We<0)){We=2.5+Math.random()*4;let gt=X.sparks[Math.random()*X.sparks.length|0];mt(gt.x+Math.random()*2-1,gt.y+7+Math.random()*2,gt.z)}if(j.userData.step(D),Zi>6&&!X.on){let gt=Math.sin(H*.11)*.0147*D*ie((o.position.distanceTo(c.target)-10)/18);o.position.sub(c.target).applyAxisAngle(fn,gt).add(c.target)}if(At){let gt=Math.abs(At)<.002?At:At*(1-Math.exp(-D*14));At-=gt,Dt(Math.exp(gt))}{let gt=c.target;gt.x=ie(gt.x,-20,22),gt.z=ie(gt.z,-17,17),gt.y=ie(gt.y,1,9)}Math.abs(ut-xt)>.002&&(xt+=(ut-xt)*Math.min(1,D*6),Math.abs(ut-xt)<=.002&&(xt=ut),Ut()),c.update(),tn%4===1&&(r.shadowMap.needsUpdate=!0),st()==="nhe"?r.render(a,o):bt.render(D),De.ship.copy(x.position).y+=5.3;let Bt=e.set.mt||{},ft=[];for(let gt in De)if(Bt[gt]){let[fe,qe,xi]=po(De[gt]);ft.push({id:gt,m:Bt[gt],x:fe,y:qe,ok:xi,side:gt==="light"})}for(let gt of go()){let[fe,qe,xi]=po(gt.p);ft.push({id:gt.id,m:gt.m,x:fe,y:qe,ok:xi})}wt.place(ft,X.sel?po(fs.set(X.sel.x,X.y(X.sel),X.sel.z).clone()):null,Zi,innerWidth,innerHeight)}if(wt.update(),document.body.classList.add("ready"),window.__manual){window.__isle={bring:$t,fps:Oe,Q:st,api:U,env:St,frame:us,cam:o,ctl:c,st:e,resize:Zt,isle:X,hud:wt,land:f,ITEMS:Ae,TEMPLATES:aa,shot:He,setUsage:D=>{ct=D,wt.update()},setWx:D=>{se=D,wt.update()},R:r};return}let Cn=D=>D>3?setTimeout(()=>requestAnimationFrame(zi),D):requestAnimationFrame(zi),rr=performance.now(),zi=D=>{let H=(D-rr)/1e3,dt=st(),Bt=Wt||Zi<4,ft=1/Oe(dt,Bt);if(!Mt||document.hidden){rr=D,Cn(250);return}if(H<ft*.92){Cn((ft*.92-H)*1e3-5);return}rr=D,us(Math.min(H,.1)),Cn(ft*920-5-(performance.now()-D))};requestAnimationFrame(zi)};function P5(){let n=Date.now();return{five:{left:62,resetAt:n+157*6e4},week:{left:68,resetAt:n+51*36e5},running:!1,okAt:n,source:"S\u1ED1 li\u1EC7u m\u1EABu",sample:!0}}function I5(n){let t=n.getMonth()+1,e=n.getDate();return t===12&&e>=20&&e<=26?"noel":t===12&&e===31||t===1&&e<=2?"newyear":""}R5().catch(n=>{console.error(n);let t=document.getElementById("err");t.hidden=!1,t.textContent="Kh\xF4ng d\u1EF1ng \u0111\u01B0\u1EE3c \u0111\u1EA3o: "+(n.message||n)+". H\xE3y c\u1EADp nh\u1EADt driver \u0111\u1ED3 h\u1ECDa ho\u1EB7c b\u1EADt t\u0103ng t\u1ED1c ph\u1EA7n c\u1EE9ng."});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
