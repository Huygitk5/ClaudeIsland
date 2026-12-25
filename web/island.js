(()=>{var Ii={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},hr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yp=0,hd=1,_p=2;var kr=1,Mp=2,Oa=3,fr=0,ii=1,On=2,zs=0,Ba=1,zr=2,fd=3,dd=4,wp=5;var Gr=100,Sp=101,bp=102,Tp=103,Ap=104,Ep=200,Cp=201,Rp=202,Pp=203,ud=204,pd=205,Ip=206,Lp=207,Dp=208,Np=209,Up=210,Fp=211,Op=212,Bp=213,kp=214,gc=0,xc=1,vc=2,wa=3,yc=4,_c=5,Mc=6,wc=7,md=0,zp=1,Gp=2,xs=0,Ko=1,jo=2,Jo=3,Qo=4,tl=5,el=6,Vr=7;var gd=300,Gs=301,dr=302,nl=303,il=304,Sc=1e3,cs=1001,bc=1002,yn=1003,Jc=1004;var xd=1005;var ti=1006,Vp=1007;var Hr=1008;var mi=1009,vd=1010,yd=1011,ka=1012,Qc=1013,Ji=1014,ui=1015,si=1016,th=1017,eh=1018,Wr=1020,_d=35902,sl=35899,Md=1021,rl=1022,Qi=1023,fs=1026,vs=1027,za=1028,nh=1029,ur=1030,ih=1031;var sh=1033,al=33776,ol=33777,ll=33778,cl=33779,rh=35840,ah=35841,oh=35842,lh=35843,ch=36196,hh=37492,fh=37496,dh=37488,uh=37489,hl=37490,ph=37491,mh=37808,gh=37809,xh=37810,vh=37811,yh=37812,_h=37813,Mh=37814,wh=37815,Sh=37816,bh=37817,Th=37818,Ah=37819,Eh=37820,Ch=37821,Rh=36492,Ph=36494,Ih=36495,Lh=36283,Dh=36284,fl=36285,Nh=36286;var _o=2300,Tc=2301,pc=2302,Kf=2303,jf=2400,Jf=2401,Qf=2402;var Hp=3200;var Uh=0,Wp=1,Vs="",hi="srgb",Mo="srgb-linear",wo="linear",Ke="srgb";var mc=7680;var Xp=519,qp=512,Yp=513,$p=514,wd=515,Zp=516,Kp=517,Sd=518,bd=519,jp=35044;var Td="300 es",ki=2e3,Sa=2001;function W1(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var X1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(X1.Float16Array=Float16Array);function q1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function So(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Jp(){let n=So("canvas");return n.style.display="block",n}var Pu={},ba=null;function Ad(...n){let t="THREE."+n.shift();ba?ba("log",t,...n):console.log(t,...n)}function Qp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function me(...n){n=Qp(n);let t="THREE."+n.shift();if(ba)ba("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function xe(...n){n=Qp(n);let t="THREE."+n.shift();if(ba)ba("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function hs(...n){let t=n.join(" ");t in Pu||(Pu[t]=!0,me(...n))}function t0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var e0={[gc]:gc,[vc]:Mc,[yc]:yc,[wa]:_c,[xc]:xc,[Mc]:vc,[wc]:wc,[_c]:wa},Ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},oi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Iu=1234567,go=Math.PI/180,Ta=180/Math.PI;function Xr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(oi[n&255]+oi[n>>8&255]+oi[n>>16&255]+oi[n>>24&255]+"-"+oi[t&255]+oi[t>>8&255]+"-"+oi[t>>16&15|64]+oi[t>>24&255]+"-"+oi[e&63|128]+oi[e>>8&255]+"-"+oi[e>>16&255]+oi[e>>24&255]+oi[i&255]+oi[i>>8&255]+oi[i>>16&255]+oi[i>>24&255]).toLowerCase()}function Ue(n,t,e){return Math.max(t,Math.min(e,n))}function Ed(n,t){return(n%t+t)%t}function Y1(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function $1(n,t,e){return n!==t?(e-n)/(t-n):0}function xo(n,t,e){return(1-e)*n+e*t}function Z1(n,t,e,i){return xo(n,t,1-Math.exp(-e*i))}function K1(n,t=1){return t-Math.abs(Ed(n,t*2)-t)}function j1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function J1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Q1(n,t){return n+Math.floor(Math.random()*(t-n+1))}function tg(n,t){return n+Math.random()*(t-n)}function eg(n){return n*(.5-Math.random())}function ng(n){n!==void 0&&(Iu=n);let t=Iu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ig(n){return n*go}function sg(n){return n*Ta}function rg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function ag(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function dl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function og(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),f=a((t-i)/2),u=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*d,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*u,o*c);break;case"YXY":n.set(l*u,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*u,o*h,o*c);break;default:me("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function n0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Cd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function i0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Cd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Rd={DEG2RAD:go,RAD2DEG:Ta,generateUUID:Xr,clamp:Ue,euclideanModulo:Ed,mapLinear:Y1,inverseLerp:$1,lerp:xo,damp:Z1,pingpong:K1,smoothstep:j1,smootherstep:J1,randInt:Q1,randFloat:tg,randFloatSpread:eg,seededRandom:ng,degToRad:ig,radToDeg:sg,isPowerOfTwo:rg,ceilPowerOfTwo:ag,floorPowerOfTwo:dl,setQuaternionFromProperEuler:og,normalize:i0,denormalize:n0},ct=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],f=r[a+0],u=r[a+1],g=r[a+2],y=r[a+3];if(d!==y||l!==f||c!==u||h!==g){let m=l*f+c*u+h*g+d*y;m<0&&(f=-f,u=-u,g=-g,y=-y,m=-m);let p=1-o;if(m<.9995){let x=Math.acos(m),_=Math.sin(x);p=Math.sin(p*x)/_,o=Math.sin(o*x)/_,l=l*p+f*o,c=c*p+u*o,h=h*p+g*o,d=d*p+y*o}else{l=l*p+f*o,c=c*p+u*o,h=h*p+g*o,d=d*p+y*o;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*u-c*f,t[e+1]=l*g+h*f+c*d-o*u,t[e+2]=c*g+h*u+o*f-l*d,t[e+3]=h*g-o*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),f=l(i/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d+f*u*g;break;case"YZX":this._x=f*h*d+c*u*g,this._y=c*u*d+f*h*g,this._z=c*h*g-f*u*d,this._w=c*h*d-f*u*g;break;case"XZY":this._x=f*h*d-c*u*g,this._y=c*u*d-f*h*g,this._z=c*h*g+f*u*d,this._w=c*h*d+f*u*g;break;default:me("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(i>o&&i>d){let u=2*Math.sqrt(1+i-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-i-d);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this.z=Ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this.z=Ue(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return bf.copy(this).projectOnVector(t),this.sub(bf)}reflect(t){return this.sub(bf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bf=new I,Lu=new Fn,_e=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],g=i[8],y=s[0],m=s[3],p=s[6],x=s[1],_=s[4],M=s[7],A=s[2],w=s[5],v=s[8];return r[0]=a*y+o*x+l*A,r[3]=a*m+o*_+l*w,r[6]=a*p+o*M+l*v,r[1]=c*y+h*x+d*A,r[4]=c*m+h*_+d*w,r[7]=c*p+h*M+d*v,r[2]=f*y+u*x+g*A,r[5]=f*m+u*_+g*w,r[8]=f*p+u*M+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,u=c*r-a*l,g=e*d+i*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=d*y,t[1]=(s*c-h*i)*y,t[2]=(o*i-s*a)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=u*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return hs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tf.makeScale(t,e)),this}rotate(t){return hs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tf.makeRotation(-t)),this}translate(t,e){return hs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Tf=new _e,Du=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nu=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lg(){let n={enabled:!0,workingColorSpace:Mo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ke&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ke&&(s.r=Ma(s.r),s.g=Ma(s.g),s.b=Ma(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vs?wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Mo]:{primaries:t,whitePoint:i,transfer:wo,toXYZ:Du,fromXYZ:Nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:t,whitePoint:i,transfer:Ke,toXYZ:Du,fromXYZ:Nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}}),n}var Ge=lg();function Ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ma(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var oa,Ac=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{oa===void 0&&(oa=So("canvas")),oa.width=t.width,oa.height=t.height;let s=oa.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=oa}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=So("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ls(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ls(e[i]/255)*255):e[i]=Ls(e[i]);return{data:e,width:t.width,height:t.height}}else return me("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cg=0,Aa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Xr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Af(s[a].image)):r.push(Af(s[a]))}else r=Af(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Af(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ac.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(me("Texture: Unable to serialize Texture."),{})}var hg=0,Ef=new I,fi=class n extends Ki{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=cs,s=cs,r=ti,a=Hr,o=Qi,l=mi,c=n.DEFAULT_ANISOTROPY,h=Vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=Xr(),this.name="",this.source=new Aa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ef).x}get height(){return this.source.getSize(Ef).y}get depth(){return this.source.getSize(Ef).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){me(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){me(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sc:t.x=t.x-Math.floor(t.x);break;case cs:t.x=t.x<0?0:1;break;case bc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sc:t.y=t.y-Math.floor(t.y);break;case cs:t.y=t.y<0?0:1;break;case bc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fi.DEFAULT_IMAGE=null;fi.DEFAULT_MAPPING=gd;fi.DEFAULT_ANISOTROPY=1;var fn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ue(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,M=(u+1)/2,A=(p+1)/2,w=(h+f)/4,v=(d+y)/4,S=(g+m)/4;return _>M&&_>A?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=w/i,r=v/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=S/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=v/r,s=S/r),this.set(i,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-y)/x,this.z=(f-h)/x,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this.z=Ue(this.z,t.z,e.z),this.w=Ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this.z=Ue(this.z,t,e),this.w=Ue(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ec=class extends Ki{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new fn(0,0,t,e),this.scissorTest=!1,this.viewport=new fn(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new fi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Aa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Ec{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},bo=class extends fi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cc=class extends fi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ke=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,d,f,u,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,f,u,g,y,m)}set(t,e,i,s,r,a,o,l,c,h,d,f,u,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/la.setFromMatrixColumn(t,0).length(),r=1/la.setFromMatrixColumn(t,1).length(),a=1/la.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,u=a*d,g=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+g*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=g+u*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,g=c*h,y=c*d;e[0]=f+y*o,e[4]=g*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-g,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,g=c*h,y=c*d;e[0]=f-y*o,e[4]=-a*d,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*h,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,u=a*d,g=o*h,y=o*d;e[0]=l*h,e[4]=g*c-u,e[8]=f*c+y,e[1]=l*d,e[5]=y*c+f,e[9]=u*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,u=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=y-f*d,e[8]=g*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+g,e[10]=f-y*d}else if(t.order==="XZY"){let f=a*l,u=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+y,e[5]=a*h,e[9]=u*d-g,e[2]=g*d-u,e[6]=o*h,e[10]=y*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fg,t,dg)}lookAt(t,e,i){let s=this.elements;return Ti.subVectors(t,e),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),Qs.crossVectors(i,Ti),Qs.lengthSq()===0&&(Math.abs(i.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),Qs.crossVectors(i,Ti)),Qs.normalize(),Fl.crossVectors(Ti,Qs),s[0]=Qs.x,s[4]=Fl.x,s[8]=Ti.x,s[1]=Qs.y,s[5]=Fl.y,s[9]=Ti.y,s[2]=Qs.z,s[6]=Fl.z,s[10]=Ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],g=i[2],y=i[6],m=i[10],p=i[14],x=i[3],_=i[7],M=i[11],A=i[15],w=s[0],v=s[4],S=s[8],L=s[12],C=s[1],B=s[5],G=s[9],P=s[13],O=s[2],V=s[6],Y=s[10],H=s[14],et=s[3],Z=s[7],nt=s[11],gt=s[15];return r[0]=a*w+o*C+l*O+c*et,r[4]=a*v+o*B+l*V+c*Z,r[8]=a*S+o*G+l*Y+c*nt,r[12]=a*L+o*P+l*H+c*gt,r[1]=h*w+d*C+f*O+u*et,r[5]=h*v+d*B+f*V+u*Z,r[9]=h*S+d*G+f*Y+u*nt,r[13]=h*L+d*P+f*H+u*gt,r[2]=g*w+y*C+m*O+p*et,r[6]=g*v+y*B+m*V+p*Z,r[10]=g*S+y*G+m*Y+p*nt,r[14]=g*L+y*P+m*H+p*gt,r[3]=x*w+_*C+M*O+A*et,r[7]=x*v+_*B+M*V+A*Z,r[11]=x*S+_*G+M*Y+A*nt,r[15]=x*L+_*P+M*H+A*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],g=t[3],y=t[7],m=t[11],p=t[15],x=l*u-c*f,_=o*u-c*d,M=o*f-l*d,A=a*u-c*h,w=a*f-l*h,v=a*d-o*h;return e*(y*x-m*_+p*M)-i*(g*x-m*A+p*w)+s*(g*_-y*A+p*v)-r*(g*M-y*w+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],g=t[12],y=t[13],m=t[14],p=t[15],x=e*o-i*a,_=e*l-s*a,M=e*c-r*a,A=i*l-s*o,w=i*c-r*o,v=s*c-r*l,S=h*y-d*g,L=h*m-f*g,C=h*p-u*g,B=d*m-f*y,G=d*p-u*y,P=f*p-u*m,O=x*P-_*G+M*B+A*C-w*L+v*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/O;return t[0]=(o*P-l*G+c*B)*V,t[1]=(s*G-i*P-r*B)*V,t[2]=(y*v-m*w+p*A)*V,t[3]=(f*w-d*v-u*A)*V,t[4]=(l*C-a*P-c*L)*V,t[5]=(e*P-s*C+r*L)*V,t[6]=(m*M-g*v-p*_)*V,t[7]=(h*v-f*M+u*_)*V,t[8]=(a*G-o*C+c*S)*V,t[9]=(i*C-e*G-r*S)*V,t[10]=(g*w-y*M+p*x)*V,t[11]=(d*M-h*w-u*x)*V,t[12]=(o*L-a*B-l*S)*V,t[13]=(e*B-i*L+s*S)*V,t[14]=(y*_-g*A-m*x)*V,t[15]=(h*A-d*_+f*x)*V,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,u=r*h,g=r*d,y=a*h,m=a*d,p=o*d,x=l*c,_=l*h,M=l*d,A=i.x,w=i.y,v=i.z;return s[0]=(1-(y+p))*A,s[1]=(u+M)*A,s[2]=(g-_)*A,s[3]=0,s[4]=(u-M)*w,s[5]=(1-(f+p))*w,s[6]=(m+x)*w,s[7]=0,s[8]=(g+_)*v,s[9]=(m-x)*v,s[10]=(1-(f+y))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=la.set(s[0],s[1],s[2]).length(),o=la.set(s[4],s[5],s[6]).length(),l=la.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qi.copy(this);let c=1/a,h=1/o,d=1/l;return qi.elements[0]*=c,qi.elements[1]*=c,qi.elements[2]*=c,qi.elements[4]*=h,qi.elements[5]*=h,qi.elements[6]*=h,qi.elements[8]*=d,qi.elements[9]*=d,qi.elements[10]*=d,e.setFromRotationMatrix(qi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=ki,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===ki)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Sa)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ki,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),f=-(e+t)/(e-t),u=-(i+s)/(i-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===ki)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Sa)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},la=new I,qi=new ke,fg=new I(0,0,0),dg=new I(1,1,1),Qs=new I,Fl=new I,Ti=new I,Uu=new ke,Fu=new Fn,di=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ue(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:me("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Uu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fu.setFromEuler(this),this.setFromQuaternion(Fu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var Ea=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ug=0,Ou=new I,ca=new Fn,Es=new ke,Ol=new I,oo=new I,pg=new I,mg=new Fn,Bu=new I(1,0,0),ku=new I(0,1,0),zu=new I(0,0,1),Gu={type:"added"},gg={type:"removed"},ha={type:"childadded",child:null},Cf={type:"childremoved",child:null},Rf=!0,Pf=!0,Xn=class n extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=Xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new I,e=new di,i=new Fn,s=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new _e}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=Rf,this.matrixWorldAutoUpdate=Pf,this.matrixWorldNeedsUpdate=!1,this.layers=new Ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ca.setFromAxisAngle(t,e),this.quaternion.multiply(ca),this}rotateOnWorldAxis(t,e){return ca.setFromAxisAngle(t,e),this.quaternion.premultiply(ca),this}rotateX(t){return this.rotateOnAxis(Bu,t)}rotateY(t){return this.rotateOnAxis(ku,t)}rotateZ(t){return this.rotateOnAxis(zu,t)}translateOnAxis(t,e){return Ou.copy(t).applyQuaternion(this.quaternion),this.position.add(Ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bu,t)}translateY(t){return this.translateOnAxis(ku,t)}translateZ(t){return this.translateOnAxis(zu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Es.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ol.copy(t):Ol.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Es.lookAt(oo,Ol,this.up):Es.lookAt(Ol,oo,this.up),this.quaternion.setFromRotationMatrix(Es),s&&(Es.extractRotation(s.matrixWorld),ca.setFromRotationMatrix(Es),this.quaternion.premultiply(ca.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(xe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gu),ha.child=t,this.dispatchEvent(ha),ha.child=null):xe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gg),Cf.child=t,this.dispatchEvent(Cf),Cf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Es.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Es.multiply(t.parent.matrixWorld)),t.applyMatrix4(Es),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gu),ha.child=t,this.dispatchEvent(ha),ha.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,t,pg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,mg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){hs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){hs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pf=t}};Xn.DEFAULT_UP=new I(0,1,0);var cn=class extends Xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},xg={type:"move"},Ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;c.inputState.pinching&&f>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new cn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},s0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Er={h:0,s:0,l:0};function If(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var $t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ge.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ge.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ge.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ge.workingColorSpace){if(t=Ed(t,1),e=Ue(e,0,1),i=Ue(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=If(a,r,t+1/3),this.g=If(a,r,t),this.b=If(a,r,t-1/3)}return Ge.colorSpaceToWorking(this,s),this}setStyle(t,e=hi){function i(r){r!==void 0&&parseFloat(r)<1&&me("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:me("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);me("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hi){let i=s0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):me("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}copyLinearToSRGB(t){return this.r=Ma(t.r),this.g=Ma(t.g),this.b=Ma(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hi){return Ge.workingToColorSpace(li.copy(this),t),Math.round(Ue(li.r*255,0,255))*65536+Math.round(Ue(li.g*255,0,255))*256+Math.round(Ue(li.b*255,0,255))}getHexString(t=hi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ge.workingColorSpace){Ge.workingToColorSpace(li.copy(this),e);let i=li.r,s=li.g,r=li.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ge.workingColorSpace){return Ge.workingToColorSpace(li.copy(this),e),t.r=li.r,t.g=li.g,t.b=li.b,t}getStyle(t=hi){Ge.workingToColorSpace(li.copy(this),t);let e=li.r,i=li.g,s=li.b;return t!==hi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(Er),Yi.s===0&&(Yi.h=Er.h),Er.s===0&&(Er.h=Yi.h);let i=xo(Yi.h,Er.h,e),s=xo(Yi.s,Er.s,e),r=xo(Yi.l,Er.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},li=new $t;$t.NAMES=s0;var Dr=class extends Xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$i=new I,Cs=new I,Lf=new I,Rs=new I,fa=new I,da=new I,Vu=new I,Df=new I,Nf=new I,Uf=new I,Ff=new fn,Of=new fn,Bf=new fn,To=class n{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),$i.subVectors(t,e),s.cross($i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){$i.subVectors(s,e),Cs.subVectors(i,e),Lf.subVectors(t,e);let a=$i.dot($i),o=$i.dot(Cs),l=$i.dot(Lf),c=Cs.dot(Cs),h=Cs.dot(Lf),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-u-g,g,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Rs)===null?!1:Rs.x>=0&&Rs.y>=0&&Rs.x+Rs.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Rs.x),l.addScaledVector(a,Rs.y),l.addScaledVector(o,Rs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Ff.setScalar(0),Of.setScalar(0),Bf.setScalar(0),Ff.fromBufferAttribute(t,e),Of.fromBufferAttribute(t,i),Bf.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ff,r.x),a.addScaledVector(Of,r.y),a.addScaledVector(Bf,r.z),a}static isFrontFacing(t,e,i,s){return $i.subVectors(i,e),Cs.subVectors(t,e),$i.cross(Cs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $i.subVectors(this.c,this.b),Cs.subVectors(this.a,this.b),$i.cross(Cs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;fa.subVectors(s,i),da.subVectors(r,i),Df.subVectors(t,i);let l=fa.dot(Df),c=da.dot(Df);if(l<=0&&c<=0)return e.copy(i);Nf.subVectors(t,s);let h=fa.dot(Nf),d=da.dot(Nf);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(fa,a);Uf.subVectors(t,r);let u=fa.dot(Uf),g=da.dot(Uf);if(g>=0&&u<=g)return e.copy(r);let y=u*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(da,o);let m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return Vu.subVectors(r,s),o=(d-h)/(d-h+(u-g)),e.copy(s).addScaledVector(Vu,o);let p=1/(m+y+f);return a=y*p,o=f*p,e.copy(i).addScaledVector(fa,a).addScaledVector(da,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ds=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Zi):Zi.fromBufferAttribute(r,a),Zi.applyMatrix4(t.matrixWorld),this.expandByPoint(Zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bl.copy(i.boundingBox)),Bl.applyMatrix4(t.matrixWorld),this.union(Bl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Zi),Zi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(lo),kl.subVectors(this.max,lo),ua.subVectors(t.a,lo),pa.subVectors(t.b,lo),ma.subVectors(t.c,lo),!kf(vg,ua,pa,ma,kl)))return!1;tr.subVectors(pa,ua),er.subVectors(ma,pa),Cr.subVectors(ua,ma);let e=[0,-tr.z,tr.y,0,-er.z,er.y,0,-Cr.z,Cr.y,tr.z,0,-tr.x,er.z,0,-er.x,Cr.z,0,-Cr.x,-tr.y,tr.x,0,-er.y,er.x,0,-Cr.y,Cr.x,0];return kf(e,ua,pa,ma,kl)?(zl.crossVectors(tr,er),e=[zl.x,zl.y,zl.z],kf(e,ua,pa,ma,kl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ps),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ps=[new I,new I,new I,new I,new I,new I,new I,new I],Zi=new I,Bl=new ds,ua=new I,pa=new I,ma=new I,tr=new I,er=new I,Cr=new I,lo=new I,kl=new I,zl=new I,Rr=new I,vg=[1,0,0,0,1,0,0,0,1];function kf(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Rr.fromArray(n,r);let o=s.x*Math.abs(Rr.x)+s.y*Math.abs(Rr.y)+s.z*Math.abs(Rr.z),l=t.dot(Rr),c=e.dot(Rr),h=i.dot(Rr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Pn=new I,Gl=new ct,yg=0,hn=class extends Ki{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=jp,this.updateRanges=[],this.gpuType=ui,this.version=0,this._normalizationScale=t!==void 0?Cd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Gl.fromBufferAttribute(this,e),Gl.applyMatrix3(t),this.setXY(e,Gl.x,Gl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pn.fromBufferAttribute(this,e),Pn.applyMatrix3(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pn.fromBufferAttribute(this,e),Pn.applyMatrix4(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pn.fromBufferAttribute(this,e),Pn.applyNormalMatrix(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pn.fromBufferAttribute(this,e),Pn.transformDirection(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):n0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):i0(t,this.array)}};var Ao=class extends hn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Eo=class extends hn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Qt=class extends hn{constructor(t,e,i){super(new Float32Array(t),e,i)}},_g=new ds,co=new I,zf=new I,us=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):_g.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;co.subVectors(t,this.center);let e=co.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(co,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(co.copy(t.center).add(zf)),this.expandByPoint(co.copy(t.center).sub(zf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Mg=0,Bi=new ke,Gf=new Xn,ga=new I,Ai=new ds,ho=new ds,os=new I,Vl=new I,Hl=new I,Re=class n extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=Xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(W1(t)?Eo:Ao)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new _e().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Bi.makeRotationFromQuaternion(t),this.applyMatrix4(Bi),this}rotateX(t){return Bi.makeRotationX(t),this.applyMatrix4(Bi),this}rotateY(t){return Bi.makeRotationY(t),this.applyMatrix4(Bi),this}rotateZ(t){return Bi.makeRotationZ(t),this.applyMatrix4(Bi),this}translate(t,e,i){return Bi.makeTranslation(t,e,i),this.applyMatrix4(Bi),this}scale(t,e,i){return Bi.makeScale(t,e,i),this.applyMatrix4(Bi),this}lookAt(t){return Gf.lookAt(t),Gf.updateMatrix(),this.applyMatrix4(Gf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ga).negate(),this.translate(ga.x,ga.y,ga.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&me("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Vl.addVectors(this.boundingBox.min,Ai.min),Hl.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(Vl),this.boundingBox.expandByPoint(Hl)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(Ai.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ho.setFromBufferAttribute(o),this.morphTargetsRelative?(Vl.addVectors(Ai.min,ho.min),Hl.addVectors(Ai.max,ho.max),Ai.expandByPoint(Vl),Ai.expandByPoint(Hl)):(Ai.expandByPoint(ho.min),Ai.expandByPoint(ho.max))}Ai.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)os.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(os));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)os.fromBufferAttribute(o,c),l&&(ga.fromBufferAttribute(t,c),os.add(ga)),s=Math.max(s,i.distanceToSquared(os))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new hn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new I,l[L]=new I;let h=new I,d=new I,f=new I,u=new ct,g=new ct,y=new ct,m=new I,p=new I;function x(L,C,B){c[L]=c[C]=c[B]=1,h.fromBufferAttribute(i,L),d.fromBufferAttribute(i,C),f.fromBufferAttribute(i,B),u.fromBufferAttribute(r,L),g.fromBufferAttribute(r,C),y.fromBufferAttribute(r,B),d.sub(h),f.sub(h),g.sub(u),y.sub(u);let G=1/(g.x*y.y-y.x*g.y);isFinite(G)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(f,-g.y).multiplyScalar(G),p.copy(f).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(G),o[L].add(m),o[C].add(m),o[B].add(m),l[L].add(p),l[C].add(p),l[B].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let L=0,C=_.length;L<C;++L){let B=_[L],G=B.start,P=B.count;for(let O=G,V=Math.min(t.count,G+P);O<V;O+=3)x(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new I,A=new I,w=new I,v=new I;function S(L){w.fromBufferAttribute(s,L),v.copy(w);let C=o[L];M.copy(C),M.sub(w.multiplyScalar(w.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),A.crossVectors(v,C);let G=A.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,G)}for(let L=0,C=i.count;L<C;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,d=new I;if(t)for(let f=0,u=t.count;f<u;f+=3){let g=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)os.fromBufferAttribute(t,e),os.normalize(),t.setXYZ(e,os.x,os.y,os.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),u=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?u=l[y]*o.data.stride+o.offset:u=l[y]*h;for(let p=0;p<h;p++)f[g++]=c[u++]}return new hn(f,h,d)}if(this.index===null)return me("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vf=new I,wg=new I,Sg=new _e,Ei=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Vf.subVectors(i,e).cross(wg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Vf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Sg.getNormalMatrix(t),s=this.coplanarPoint(Vf).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},bg=0,ps=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Xr(),this.name="",this.type="Material",this.blending=Ba,this.side=fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ud,this.blendDst=pd,this.blendEquation=Gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=wa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mc,this.stencilZFail=mc,this.stencilZPass=mc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){me(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){me(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ei().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ct().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Is=new I,Hf=new I,Wl=new I,Xl=new I,Ds=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Is.copy(this.origin).addScaledVector(this.direction,e),Is.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Hf.copy(t).add(e).multiplyScalar(.5),Wl.copy(e).sub(t).normalize(),Xl.copy(this.origin).sub(Hf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Wl),o=Xl.dot(this.direction),l=-Xl.dot(Wl),c=Xl.lengthSq(),h=Math.abs(1-a*a),d,f,u,g;if(h>0)if(d=a*l-o,f=a*o-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let y=1/h;d*=y,f*=y,u=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Hf).addScaledVector(Wl,f),u}intersectSphere(t,e){if(t.radius<0)return null;Is.subVectors(t.center,this.origin);let i=Is.dot(this.direction),s=Is.dot(Is)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Is)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,u=t.z-a.z,g=e.x-a.x,y=e.y-a.y,m=e.z-a.z,p=i.x-a.x,x=i.y-a.y,_=i.z-a.z,M=Math.abs(l),A=Math.abs(c),w=Math.abs(h),v,S,L,C,B,G,P,O,V,Y,H,et;if(M>=A&&M>=w?(L=l,G=d,V=g,et=p,l>=0?(v=c,S=h,C=f,B=u,P=y,O=m,Y=x,H=_):(v=h,S=c,C=u,B=f,P=m,O=y,Y=_,H=x)):A>=w?(L=c,G=f,V=y,et=x,c>=0?(v=h,S=l,C=u,B=d,P=m,O=g,Y=_,H=p):(v=l,S=h,C=d,B=u,P=g,O=m,Y=p,H=_)):(L=h,G=u,V=m,et=_,h>=0?(v=l,S=c,C=d,B=f,P=g,O=y,Y=p,H=x):(v=c,S=l,C=f,B=d,P=y,O=g,Y=x,H=p)),L===0)return null;let Z=v/L,nt=S/L,gt=1/L,lt=C-Z*G,Gt=B-nt*G,j=P-Z*V,xt=O-nt*V,Vt=Y-Z*et,se=H-nt*et,Mt=Vt*xt-se*j,Yt=lt*se-Gt*Vt,qe=j*Gt-xt*lt;if(s){if(Mt<0||Yt<0||qe<0)return null}else if((Mt<0||Yt<0||qe<0)&&(Mt>0||Yt>0||qe>0))return null;let re=Mt+Yt+qe;if(re===0)return null;let ie=gt*(Mt*G+Yt*V+qe*et);return(re>0?ie<0:ie>0)?null:this.at(ie/re,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ci=class extends ps{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=md,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Hu=new ke,Pr=new Ds,ql=new us,Wu=new I,Yl=new I,$l=new I,Zl=new I,Xu=new I,qu=new I,Yu=new I,Kl=new ct,jl=new ct,Jl=new ct,Wf=new fn,Ql=new fn,$u=new I,tc=new I,Fe=class extends Xn{constructor(t=new Re,e=new Ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ql.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Wf.fromBufferAttribute(a[c],e),o?Ql.addScaledVector(Wf,d):Ql.addScaledVector(Wf.sub(i),d))}i.add(Ql)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ql.copy(i.boundingSphere),ql.applyMatrix4(r),Pr.copy(t.ray).recast(t.near),!(ql.containsPoint(Pr.origin)===!1&&(Pr.intersectSphere(ql,Wu)===null||Pr.origin.distanceToSquared(Wu)>(t.far-t.near)**2))&&(Hu.copy(r).invert(),Pr.copy(t.ray).applyMatrix4(Hu),!(i.boundingBox!==null&&Pr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Pr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,u.start),_=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let M=x,A=_;M<A;M+=3){let w=o.getX(M),v=o.getX(M+1),S=o.getX(M+2);s=ec(this,p,t,i,c,h,d,w,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),y=Math.min(o.count,u.start+u.count);for(let m=g,p=y;m<p;m+=3){let x=o.getX(m),_=o.getX(m+1),M=o.getX(m+2);s=ec(this,a,t,i,c,h,d,x,_,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,u.start),_=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let M=x,A=_;M<A;M+=3){let w=M,v=M+1,S=M+2;s=ec(this,p,t,i,c,h,d,w,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let m=g,p=y;m<p;m+=3){let x=m,_=m+1,M=m+2;s=ec(this,a,t,i,c,h,d,x,_,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Tg(n,t,e,i,s,r,a,o){let l;if(t.side===ii?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===fr,o),l===null)return null;tc.copy(o),tc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(tc);return c<e.near||c>e.far?null:{distance:c,point:tc.clone(),object:n}}function ec(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Yl),n.getVertexAttribute("position",l,$l),n.getVertexAttribute("position",c,Zl);let h=Tg(n,t,e,i,Yl,$l,Zl,$u);if(h){let d=new I;To.getBarycoord($u,Yl,$l,Zl,d),s&&(n.getVertexAttribute("uv",o,Kl),n.getVertexAttribute("uv",l,jl),n.getVertexAttribute("uv",c,Jl),h.uv=new ct().addScaledVector(Kl,d.x).addScaledVector(jl,d.y).addScaledVector(Jl,d.z)),r&&(n.getVertexAttribute("uv1",o,Kl),n.getVertexAttribute("uv1",l,jl),n.getVertexAttribute("uv1",c,Jl),h.uv1=new ct().addScaledVector(Kl,d.x).addScaledVector(jl,d.y).addScaledVector(Jl,d.z)),a&&(n.getVertexAttribute("normal",o,Xu),n.getVertexAttribute("normal",l,qu),n.getVertexAttribute("normal",c,Yu),h.normal=new I().addScaledVector(Xu,d.x).addScaledVector(qu,d.y).addScaledVector(Yu,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new I,materialIndex:0};To.getNormal(Yl,$l,Zl,f.normal),h.face=f,h.barycoord=d}return h}var Nr=class extends fi{constructor(t=null,e=1,i=1,s,r,a,o,l,c=yn,h=yn,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ms=class extends hn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xa=new ke,Zu=new ke,nc=[],Ku=new ds,Ag=new ke,fo=new Fe,uo=new us,ir=class extends Fe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ms(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ag)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ds),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,xa),Ku.copy(t.boundingBox).applyMatrix4(xa),this.boundingBox.union(Ku)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new us),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,xa),uo.copy(t.boundingSphere).applyMatrix4(xa),this.boundingSphere.union(uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(fo.geometry=this.geometry,fo.material=this.material,fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(i),t.ray.intersectsSphere(uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xa),Zu.multiplyMatrices(i,xa),fo.matrixWorld=Zu,fo.raycast(t,nc);for(let a=0,o=nc.length;a<o;a++){let l=nc[a];l.instanceId=r,l.object=this,e.push(l)}nc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Nr(new Float32Array(s*this.count),s,this.count,za,ui));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ir=new us,Eg=new ct(.5,.5),ic=new I,sr=class{constructor(t=new Ei,e=new Ei,i=new Ei,s=new Ei,r=new Ei,a=new Ei){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ki,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],g=r[8],y=r[9],m=r[10],p=r[11],x=r[12],_=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,u-h,p-g,A-x).normalize(),s[1].setComponents(c+a,u+h,p+g,A+x).normalize(),s[2].setComponents(c+o,u+d,p+y,A+_).normalize(),s[3].setComponents(c-o,u-d,p-y,A-_).normalize(),i)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,u-f,p-m,A-M).normalize();else if(s[4].setComponents(c-l,u-f,p-m,A-M).normalize(),e===ki)s[5].setComponents(c+l,u+f,p+m,A+M).normalize();else if(e===Sa)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ir.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ir)}intersectsSprite(t){Ir.center.set(0,0,0);let e=Eg.distanceTo(t.center);return Ir.radius=.7071067811865476+e,Ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ir)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ic.x=s.normal.x>0?t.max.x:t.min.x,ic.y=s.normal.y>0?t.max.y:t.min.y,ic.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ic)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ju=new ke,Rc=class n{constructor(){this.coordinateSystem=ki,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ju.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new sr),i[s].setFromProjectionMatrix(ju,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new sr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ns=class extends ps{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Pc=new I,Ic=new I,Ju=new ke,po=new Ds,sc=new us,Xf=new I,Qu=new I,Us=class extends Xn{constructor(t=new Re,e=new Ns){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Pc.fromBufferAttribute(e,s-1),Ic.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Pc.distanceTo(Ic);t.setAttribute("lineDistance",new Qt(i,1))}else me("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sc.copy(i.boundingSphere),sc.applyMatrix4(s),sc.radius+=r,t.ray.intersectsSphere(sc)===!1)return;Ju.copy(s).invert(),po.copy(t.ray).applyMatrix4(Ju);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let u=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=u,m=g-1;y<m;y+=c){let p=h.getX(y),x=h.getX(y+1),_=rc(this,t,po,l,p,x,y);_&&e.push(_)}if(this.isLineLoop){let y=h.getX(g-1),m=h.getX(u),p=rc(this,t,po,l,y,m,g-1);p&&e.push(p)}}else{let u=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let y=u,m=g-1;y<m;y+=c){let p=rc(this,t,po,l,y,y+1,y);p&&e.push(p)}if(this.isLineLoop){let y=rc(this,t,po,l,g-1,u,g-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function rc(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(Pc.fromBufferAttribute(o,s),Ic.fromBufferAttribute(o,r),e.distanceSqToSegment(Pc,Ic,Xf,Qu)>i)return;Xf.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Xf);if(!(c<t.near||c>t.far))return{distance:c,point:Qu.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var tp=new I,ep=new I,Co=class extends Us{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)tp.fromBufferAttribute(e,s),ep.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+tp.distanceTo(ep);t.setAttribute("lineDistance",new Qt(i,1))}else me("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ro=class extends Us{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Lc=class extends ps{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},np=new ke,td=new Ds,ac=new us,oc=new I,Po=class extends Xn{constructor(t=new Re,e=new Lc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ac.copy(i.boundingSphere),ac.applyMatrix4(s),ac.radius+=r,t.ray.intersectsSphere(ac)===!1)return;np.copy(s).invert(),td.copy(t.ray).applyMatrix4(np);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let g=f,y=u;g<y;g++){let m=c.getX(g);oc.fromBufferAttribute(d,m),ip(oc,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let g=f,y=u;g<y;g++)oc.fromBufferAttribute(d,g),ip(oc,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ip(n,t,e,i,s,r,a){let o=td.distanceSqToPoint(n);if(o<e){let l=new I;td.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Io=class extends fi{constructor(t=[],e=Gs,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Lo=class extends fi{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fs=class extends fi{constructor(t,e,i=Ji,s,r,a,o=yn,l=yn,c,h=fs,d=1){if(h!==fs&&h!==vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Aa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Do=class extends Fs{constructor(t,e=Ji,i=Gs,s,r,a=yn,o=yn,l,c=fs){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},No=class extends fi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},bn=class n extends Re{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(d,2));function g(y,m,p,x,_,M,A,w,v,S,L){let C=M/v,B=A/S,G=M/2,P=A/2,O=w/2,V=v+1,Y=S+1,H=0,et=0,Z=new I;for(let nt=0;nt<Y;nt++){let gt=nt*B-P;for(let lt=0;lt<V;lt++){let Gt=lt*C-G;Z[y]=Gt*x,Z[m]=gt*_,Z[p]=O,c.push(Z.x,Z.y,Z.z),Z[y]=0,Z[m]=0,Z[p]=w>0?1:-1,h.push(Z.x,Z.y,Z.z),d.push(lt/v),d.push(1-nt/S),H+=1}}for(let nt=0;nt<S;nt++)for(let gt=0;gt<v;gt++){let lt=f+gt+V*nt,Gt=f+gt+V*(nt+1),j=f+(gt+1)+V*(nt+1),xt=f+(gt+1)+V*nt;l.push(lt,Gt,xt),l.push(Gt,j,xt),et+=6}o.addGroup(u,et,L),u+=et,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ji=class n extends Re{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,f=e,u=2*d+f,g=i*2+r,y=s+1,m=new I,p=new I;for(let x=0;x<=g;x++){let _=0,M=0,A=0,w=0;if(x<=i){let L=x/i,C=L*Math.PI/2;M=-h-t*Math.cos(C),A=t*Math.sin(C),w=-t*Math.cos(C),_=L*d}else if(x<=i+r){let L=(x-i)/r;M=-h+L*e,A=t,w=0,_=d+L*f}else{let L=(x-i-r)/i,C=L*Math.PI/2;M=h+t*Math.sin(C),A=t*Math.cos(C),w=t*Math.sin(C),_=d+f+L*d}let v=Math.max(0,Math.min(1,_/u)),S=0;x===0?S=-.5/s:x===g&&(S=.5/s);for(let L=0;L<=s;L++){let C=L/s,B=C*Math.PI*2,G=Math.sin(B),P=Math.cos(B);p.x=-A*P,p.y=M,p.z=A*G,o.push(p.x,p.y,p.z),m.set(-A*P,w,A*G),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+S,v)}if(x>0){let L=(x-1)*y;for(let C=0;C<s;C++){let B=L+C,G=L+C+1,P=x*y+C,O=x*y+C+1;a.push(B,G,P),a.push(G,O,P)}}}this.setIndex(a),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},zi=class n extends Re{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=i+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(o,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},te=class n extends Re{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],g=0,y=[],m=i/2,p=0;x(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(u,2));function x(){let M=new I,A=new I,w=0,v=(e-t)/i;for(let S=0;S<=r;S++){let L=[],C=S/r,B=C*(e-t)+t;for(let G=0;G<=s;G++){let P=G/s,O=P*l+o,V=Math.sin(O),Y=Math.cos(O);A.x=B*V,A.y=-C*i+m,A.z=B*Y,d.push(A.x,A.y,A.z),M.set(V,v,Y).normalize(),f.push(M.x,M.y,M.z),u.push(P,1-C),L.push(g++)}y.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){let C=y[L][S],B=y[L+1][S],G=y[L+1][S+1],P=y[L][S+1];(t>0||L!==0)&&(h.push(C,B,P),w+=3),(e>0||L!==r-1)&&(h.push(B,G,P),w+=3)}c.addGroup(p,w,0),p+=w}function _(M){let A=g,w=new ct,v=new I,S=0,L=M===!0?t:e,C=M===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,m*C,0),f.push(0,C,0),u.push(.5,.5),g++;let B=g;for(let G=0;G<=s;G++){let O=G/s*l+o,V=Math.cos(O),Y=Math.sin(O);v.x=L*Y,v.y=m*C,v.z=L*V,d.push(v.x,v.y,v.z),f.push(0,C,0),w.x=V*.5+.5,w.y=Y*.5*C+.5,u.push(w.x,w.y),g++}for(let G=0;G<s;G++){let P=A+G,O=B+G;M===!0?h.push(O,O+1,P):h.push(O+1,O,P),S+=3}c.addGroup(p,S,M===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qn=class n extends te{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ra=class n extends Re{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let _=new I,M=new I,A=new I;for(let w=0;w<e.length;w+=3)u(e[w+0],_),u(e[w+1],M),u(e[w+2],A),l(_,M,A,x)}function l(x,_,M,A){let w=A+1,v=[];for(let S=0;S<=w;S++){v[S]=[];let L=x.clone().lerp(M,S/w),C=_.clone().lerp(M,S/w),B=w-S;for(let G=0;G<=B;G++)G===0&&S===w?v[S][G]=L:v[S][G]=L.clone().lerp(C,G/B)}for(let S=0;S<w;S++)for(let L=0;L<2*(w-S)-1;L++){let C=Math.floor(L/2);L%2===0?(f(v[S][C+1]),f(v[S+1][C]),f(v[S][C])):(f(v[S][C+1]),f(v[S+1][C+1]),f(v[S+1][C]))}}function c(x){let _=new I;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(x),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let x=new I;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let M=m(x)/2/Math.PI+.5,A=p(x)/Math.PI+.5;a.push(M,1-A)}g(),d()}function d(){for(let x=0;x<a.length;x+=6){let _=a[x+0],M=a[x+2],A=a[x+4],w=Math.max(_,M,A),v=Math.min(_,M,A);w>.9&&v<.1&&(_<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),A<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function u(x,_){let M=x*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function g(){let x=new I,_=new I,M=new I,A=new I,w=new ct,v=new ct,S=new ct;for(let L=0,C=0;L<r.length;L+=9,C+=6){x.set(r[L+0],r[L+1],r[L+2]),_.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),w.set(a[C+0],a[C+1]),v.set(a[C+2],a[C+3]),S.set(a[C+4],a[C+5]),A.copy(x).add(_).add(M).divideScalar(3);let B=m(A);y(w,C+0,x,B),y(v,C+2,_,B),y(S,C+4,M,B)}}function y(x,_,M,A){A<0&&x.x===1&&(a[_]=x.x-1),M.x===0&&M.z===0&&(a[_]=A/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},Pa=class n extends Ra{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ri=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){me("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ct:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new I,s=[],r=[],a=[],o=new I,l=new ke;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ue(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Ue(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ia=class extends Ri{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ct){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Dc=class extends Ia{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Pd(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,u*=h,s(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var sp=new I,rp=new I,qf=new Pd,Yf=new Pd,$f=new Pd,Nc=class extends Ri{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new I){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(rp.subVectors(s[0],s[1]).add(s[0]),c=rp);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(sp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=sp),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),u),y=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),qf.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,y,m),Yf.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,y,m),$f.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(qf.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Yf.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),$f.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(qf.calc(l),Yf.calc(l),$f.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ap(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Cg(n,t){let e=1-n;return e*e*t}function Rg(n,t){return 2*(1-n)*n*t}function Pg(n,t){return n*n*t}function vo(n,t,e,i){return Cg(n,t)+Rg(n,e)+Pg(n,i)}function Ig(n,t){let e=1-n;return e*e*e*t}function Lg(n,t){let e=1-n;return 3*e*e*n*t}function Dg(n,t){return 3*(1-n)*n*n*t}function Ng(n,t){return n*n*n*t}function yo(n,t,e,i,s){return Ig(n,t)+Lg(n,e)+Dg(n,i)+Ng(n,s)}var Uo=class extends Ri{constructor(t=new ct,e=new ct,i=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ct){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(yo(t,s.x,r.x,a.x,o.x),yo(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Uc=class extends Ri{constructor(t=new I,e=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new I){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(yo(t,s.x,r.x,a.x,o.x),yo(t,s.y,r.y,a.y,o.y),yo(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fo=class extends Ri{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fc=class extends Ri{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oo=class extends Ri{constructor(t=new ct,e=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ct){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(vo(t,s.x,r.x,a.x),vo(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oc=class extends Ri{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(vo(t,s.x,r.x,a.x),vo(t,s.y,r.y,a.y),vo(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bo=class extends Ri{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(ap(o,l.x,c.x,h.x,d.x),ap(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},ed=Object.freeze({__proto__:null,ArcCurve:Dc,CatmullRomCurve3:Nc,CubicBezierCurve:Uo,CubicBezierCurve3:Uc,EllipseCurve:Ia,LineCurve:Fo,LineCurve3:Fc,QuadraticBezierCurve:Oo,QuadraticBezierCurve3:Oc,SplineCurve:Bo}),Bc=class extends Ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ed[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new ed[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ko=class extends Bc{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Fo(this.currentPoint.clone(),new ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Oo(this.currentPoint.clone(),new ct(t,e),new ct(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Uo(this.currentPoint.clone(),new ct(t,e),new ct(i,s),new ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Bo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Ia(t,e,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Tn=class extends ko{constructor(t){super(t),this.uuid=Xr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ko().fromJSON(s))}return this}};function Ug(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=r0(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=zg(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,d=l;for(let f=e;f<s;f+=e){let u=n[f],g=n[f+1];u<o&&(o=u),g<l&&(l=g),u>h&&(h=u),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return zo(r,a,e,o,l,c,0),a}function r0(n,t,e,i,s){let r;if(s===jg(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=op(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=op(a/i|0,n[a],n[a+1],r);return r&&La(r,r.next)&&(Vo(r),r=r.next),r}function Ur(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(La(e,e.next)||vn(e.prev,e,e.next)===0)){if(Vo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function zo(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Xg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Og(n,i,s,r):Fg(n)){t.push(l.i,n.i,c.i),Vo(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Bg(Ur(n),t),zo(n,t,e,i,s,r,2)):a===2&&kg(n,t,e,i,s,r):zo(Ur(n),t,e,i,s,r,1);break}}}function Fg(n){let t=n.prev,e=n,i=n.next;if(vn(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),u=Math.max(o,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=u&&mo(s,o,r,l,a,c,g.x,g.y)&&vn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Og(n,t,e,i){let s=n.prev,r=n,a=n.next;if(vn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,u=Math.min(o,l,c),g=Math.min(h,d,f),y=Math.max(o,l,c),m=Math.max(h,d,f),p=nd(u,g,t,e,i),x=nd(y,m,t,e,i),_=n.prevZ,M=n.nextZ;for(;_&&_.z>=p&&M&&M.z<=x;){if(_.x>=u&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&mo(o,h,l,d,c,f,_.x,_.y)&&vn(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=u&&M.x<=y&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&mo(o,h,l,d,c,f,M.x,M.y)&&vn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=p;){if(_.x>=u&&_.x<=y&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&mo(o,h,l,d,c,f,_.x,_.y)&&vn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=x;){if(M.x>=u&&M.x<=y&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&mo(o,h,l,d,c,f,M.x,M.y)&&vn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Bg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!La(i,s)&&o0(i,e,e.next,s)&&Go(i,s)&&Go(s,i)&&(t.push(i.i,e.i,s.i),Vo(e),Vo(e.next),e=n=s),e=e.next}while(e!==n);return Ur(e)}function kg(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&$g(a,o)){let l=l0(a,o);a=Ur(a,a.next),l=Ur(l,l.next),zo(a,t,e,i,s,r,0),zo(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function zg(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=r0(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Yg(c))}s.sort(Gg);for(let r=0;r<s.length;r++)e=Vg(s[r],e);return e}function Gg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Vg(n,t){let e=Hg(n,t);if(!e)return t;let i=l0(e,n);return Ur(i,i.next),Ur(e,e.next)}function Hg(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(La(n,e))return e;do{if(La(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&a0(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);Go(e,n)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Wg(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Wg(n,t){return vn(n.prev,n,t.prev)<0&&vn(t.next,n,n.next)<0}function Xg(n,t,e,i){let s=n;do s.z===0&&(s.z=nd(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,qg(s)}function qg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function nd(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Yg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function a0(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function mo(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&a0(n,t,e,i,s,r,a,o)}function $g(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Zg(n,t)&&(Go(n,t)&&Go(t,n)&&Kg(n,t)&&(vn(n.prev,n,t.prev)||vn(n,t.prev,t))||La(n,t)&&vn(n.prev,n,n.next)>0&&vn(t.prev,t,t.next)>0)}function vn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function La(n,t){return n.x===t.x&&n.y===t.y}function o0(n,t,e,i){let s=cc(vn(n,t,e)),r=cc(vn(n,t,i)),a=cc(vn(e,i,n)),o=cc(vn(e,i,t));return!!(s!==r&&a!==o||s===0&&lc(n,e,t)||r===0&&lc(n,i,t)||a===0&&lc(e,n,i)||o===0&&lc(e,t,i))}function lc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function cc(n){return n>0?1:n<0?-1:0}function Zg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&o0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Go(n,t){return vn(n.prev,n,n.next)<0?vn(n,t,n.next)>=0&&vn(n,n.prev,t)>=0:vn(n,t,n.prev)<0||vn(n,n.next,t)<0}function Kg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function l0(n,t){let e=id(n.i,n.x,n.y),i=id(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function op(n,t,e,i){let s=id(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Vo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function id(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jg(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var sd=class{static triangulate(t,e,i=2){return Ug(t,e,i)}},Lr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];lp(t),cp(i,t);let a=t.length;e.forEach(lp);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,cp(i,e[l]);let o=sd.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function lp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function cp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var In=class n extends Re{constructor(t=new Tn([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Jg,_,M=!1,A,w,v,S;if(p){_=p.getSpacedPoints(h),M=!0,f=!1;let ht=p.isCatmullRomCurve3?p.closed:!1;A=p.computeFrenetFrames(h,ht),w=new I,v=new I,S=new I}f||(m=0,u=0,g=0,y=0);let L=o.extractPoints(c),C=L.shape,B=L.holes;!Lr.isClockWise(C)&&(C=C.reverse());for(let ht=0,Tt=B.length;ht<Tt;ht++){let vt=B[ht];Lr.isClockWise(vt)&&(B[ht]=vt.reverse())}function P(ht){let vt=10000000000000001e-36,Wt=ht[0];for(let It=1;It<=ht.length;It++){let At=It%ht.length,Jt=ht[At],Le=Jt.x-Wt.x,Se=Jt.y-Wt.y,Xe=Le*Le+Se*Se,k=Math.max(Math.abs(Jt.x),Math.abs(Jt.y),Math.abs(Wt.x),Math.abs(Wt.y)),un=vt*k*k;if(Xe<=un){ht.splice(At,1),It--;continue}Wt=Jt}}P(C),B.forEach(P);let O=B.length,V=C;for(let ht=0;ht<O;ht++){let Tt=B[ht];C=C.concat(Tt)}function Y(ht,Tt,vt){return Tt||xe("ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(Tt,vt)}let H=C.length;function et(ht,Tt,vt){let Wt,It,At,Jt=ht.x-Tt.x,Le=ht.y-Tt.y,Se=vt.x-ht.x,Xe=vt.y-ht.y,k=Jt*Jt+Le*Le,un=Jt*Xe-Le*Se;if(Math.abs(un)>Number.EPSILON){let De=Math.sqrt(k),en=Math.sqrt(Se*Se+Xe*Xe),W=Tt.x-Le/De,mn=Tt.y+Jt/De,ce=vt.x-Xe/en,ge=vt.y+Se/en,R=((ce-W)*Xe-(ge-mn)*Se)/(Jt*Xe-Le*Se);Wt=W+Jt*R-ht.x,It=mn+Le*R-ht.y;let b=Wt*Wt+It*It;if(b<=2)return new ct(Wt,It);At=Math.sqrt(b/2)}else{let De=!1;Jt>Number.EPSILON?Se>Number.EPSILON&&(De=!0):Jt<-Number.EPSILON?Se<-Number.EPSILON&&(De=!0):Math.sign(Le)===Math.sign(Xe)&&(De=!0),De?(Wt=-Le,It=Jt,At=Math.sqrt(k)):(Wt=Jt,It=Le,At=Math.sqrt(k/2))}return new ct(Wt/At,It/At)}let Z=[];for(let ht=0,Tt=V.length,vt=Tt-1,Wt=ht+1;ht<Tt;ht++,vt++,Wt++)vt===Tt&&(vt=0),Wt===Tt&&(Wt=0),Z[ht]=et(V[ht],V[vt],V[Wt]);let nt=[],gt,lt=Z.concat();for(let ht=0,Tt=O;ht<Tt;ht++){let vt=B[ht];gt=[];for(let Wt=0,It=vt.length,At=It-1,Jt=Wt+1;Wt<It;Wt++,At++,Jt++)At===It&&(At=0),Jt===It&&(Jt=0),gt[Wt]=et(vt[Wt],vt[At],vt[Jt]);nt.push(gt),lt=lt.concat(gt)}let Gt;if(m===0)Gt=Lr.triangulateShape(V,B);else{let ht=[],Tt=[];for(let vt=0;vt<m;vt++){let Wt=vt/m,It=u*Math.cos(Wt*Math.PI/2),At=g*Math.sin(Wt*Math.PI/2)+y;for(let Jt=0,Le=V.length;Jt<Le;Jt++){let Se=Y(V[Jt],Z[Jt],At);Yt(Se.x,Se.y,-It),Wt===0&&ht.push(Se)}for(let Jt=0,Le=O;Jt<Le;Jt++){let Se=B[Jt];gt=nt[Jt];let Xe=[];for(let k=0,un=Se.length;k<un;k++){let De=Y(Se[k],gt[k],At);Yt(De.x,De.y,-It),Wt===0&&Xe.push(De)}Wt===0&&Tt.push(Xe)}}Gt=Lr.triangulateShape(ht,Tt)}let j=Gt.length,xt=g+y;for(let ht=0;ht<H;ht++){let Tt=f?Y(C[ht],lt[ht],xt):C[ht];M?(v.copy(A.normals[0]).multiplyScalar(Tt.x),w.copy(A.binormals[0]).multiplyScalar(Tt.y),S.copy(_[0]).add(v).add(w),Yt(S.x,S.y,S.z)):Yt(Tt.x,Tt.y,0)}for(let ht=1;ht<=h;ht++)for(let Tt=0;Tt<H;Tt++){let vt=f?Y(C[Tt],lt[Tt],xt):C[Tt];M?(v.copy(A.normals[ht]).multiplyScalar(vt.x),w.copy(A.binormals[ht]).multiplyScalar(vt.y),S.copy(_[ht]).add(v).add(w),Yt(S.x,S.y,S.z)):Yt(vt.x,vt.y,d/h*ht)}for(let ht=m-1;ht>=0;ht--){let Tt=ht/m,vt=u*Math.cos(Tt*Math.PI/2),Wt=g*Math.sin(Tt*Math.PI/2)+y;for(let It=0,At=V.length;It<At;It++){let Jt=Y(V[It],Z[It],Wt);Yt(Jt.x,Jt.y,d+vt)}for(let It=0,At=B.length;It<At;It++){let Jt=B[It];gt=nt[It];for(let Le=0,Se=Jt.length;Le<Se;Le++){let Xe=Y(Jt[Le],gt[Le],Wt);M?Yt(Xe.x,Xe.y+_[h-1].y,_[h-1].x+vt):Yt(Xe.x,Xe.y,d+vt)}}}Vt(),se();function Vt(){let ht=s.length/3;if(f){let Tt=0,vt=H*Tt;for(let Wt=0;Wt<j;Wt++){let It=Gt[Wt];qe(It[2]+vt,It[1]+vt,It[0]+vt)}Tt=h+m*2,vt=H*Tt;for(let Wt=0;Wt<j;Wt++){let It=Gt[Wt];qe(It[0]+vt,It[1]+vt,It[2]+vt)}}else{for(let Tt=0;Tt<j;Tt++){let vt=Gt[Tt];qe(vt[2],vt[1],vt[0])}for(let Tt=0;Tt<j;Tt++){let vt=Gt[Tt];qe(vt[0]+H*h,vt[1]+H*h,vt[2]+H*h)}}i.addGroup(ht,s.length/3-ht,0)}function se(){let ht=s.length/3,Tt=0;Mt(V,Tt),Tt+=V.length;for(let vt=0,Wt=B.length;vt<Wt;vt++){let It=B[vt];Mt(It,Tt),Tt+=It.length}i.addGroup(ht,s.length/3-ht,1)}function Mt(ht,Tt){let vt=ht.length;for(;--vt>=0;){let Wt=vt,It=vt-1;It<0&&(It=ht.length-1);for(let At=0,Jt=h+m*2;At<Jt;At++){let Le=H*At,Se=H*(At+1),Xe=Tt+Wt+Le,k=Tt+It+Le,un=Tt+It+Se,De=Tt+Wt+Se;re(Xe,k,un,De)}}}function Yt(ht,Tt,vt){l.push(ht),l.push(Tt),l.push(vt)}function qe(ht,Tt,vt){ie(ht),ie(Tt),ie(vt);let Wt=s.length/3,It=x.generateTopUV(i,s,Wt-3,Wt-2,Wt-1);ze(It[0]),ze(It[1]),ze(It[2])}function re(ht,Tt,vt,Wt){ie(ht),ie(Tt),ie(Wt),ie(Tt),ie(vt),ie(Wt);let It=s.length/3,At=x.generateSideWallUV(i,s,It-6,It-3,It-2,It-1);ze(At[0]),ze(At[1]),ze(At[3]),ze(At[1]),ze(At[2]),ze(At[3])}function ie(ht){s.push(l[ht*3+0]),s.push(l[ht*3+1]),s.push(l[ht*3+2])}function ze(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Qg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ed[s.type]().fromJSON(s)),new n(i,t.options)}},Jg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ct(r,a),new ct(o,l),new ct(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],f=t[s*3],u=t[s*3+1],g=t[s*3+2],y=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ct(a,1-l),new ct(c,1-d),new ct(f,1-g),new ct(y,1-p)]:[new ct(o,1-l),new ct(h,1-d),new ct(u,1-g),new ct(m,1-p)]}};function Qg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ei=class n extends Ra{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Os=class n extends Re{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ue(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new I,f=new ct,u=new I,g=new I,y=new I,m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,u.x=p*1,u.y=-m,u.z=p*0,y.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),l.push(u.x,u.y,u.z),y.copy(g)}for(let x=0;x<=e;x++){let _=i+x*h*s,M=Math.sin(_),A=Math.cos(_);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*M,d.y=t[w].y,d.z=t[w].x*A,a.push(d.x,d.y,d.z),f.x=x/e,f.y=w/(t.length-1),o.push(f.x,f.y);let v=l[3*w+0]*M,S=l[3*w+1],L=l[3*w+0]*A;c.push(v,S,L)}}for(let x=0;x<e;x++)for(let _=0;_<t.length-1;_++){let M=_+x*t.length,A=M,w=M+t.length,v=M+t.length+1,S=M+1;r.push(A,w,S),r.push(v,S,w)}this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("uv",new Qt(o,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},rr=class n extends Ra{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},gs=class n extends Re{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,f=e/l,u=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let x=p*f-a;for(let _=0;_<c;_++){let M=_*d-r;g.push(M,-x,0),y.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let _=x+c*p,M=x+c*(p+1),A=x+1+c*(p+1),w=x+1+c*p;u.push(_,M,w),u.push(M,A,w)}this.setIndex(u),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(y,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ho=class n extends Re{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,f=(e-t)/s,u=new I,g=new ct;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let p=r+m/i*a;u.x=d*Math.cos(p),u.y=d*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}d+=f}for(let y=0;y<s;y++){let m=y*(i+1);for(let p=0;p<i;p++){let x=p+m,_=x,M=x+i+1,A=x+i+2,w=x+1;o.push(_,M,w),o.push(M,A,w)}}this.setIndex(o),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var dn=class n extends Re{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new I,f=new I,u=[],g=[],y=[],m=[];for(let p=0;p<=i;p++){let x=[],_=p/i,M=a+_*o,A=t*Math.cos(M),w=Math.sqrt(t*t-A*A),v=0;p===0&&a===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let L=S/e,C=s+L*r;d.x=-w*Math.cos(C),d.y=A,d.z=w*Math.sin(C),g.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),m.push(L+v,1-_),x.push(c++)}h.push(x)}for(let p=0;p<i;p++)for(let x=0;x<e;x++){let _=h[p][x+1],M=h[p][x],A=h[p+1][x],w=h[p+1][x+1];(p!==0||a>0)&&u.push(_,M,w),(p!==i-1||l<Math.PI)&&u.push(M,A,w)}this.setIndex(u),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(y,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ni=class n extends Re{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],f=new I,u=new I,g=new I;for(let y=0;y<=i;y++){let m=a+y/i*o;for(let p=0;p<=s;p++){let x=p/s*r;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),g.subVectors(u,f).normalize(),h.push(g.x,g.y,g.z),d.push(p/s),d.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,x=(s+1)*(y-1)+m-1,_=(s+1)*(y-1)+m,M=(s+1)*y+m;l.push(p,x,M),l.push(x,_,M)}this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function qr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(hp(s))s.isRenderTargetTexture?(me("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(hp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ci(n){let t={};for(let e=0;e<n.length;e++){let i=qr(n[e]);for(let s in i)t[s]=i[s]}return t}function hp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function t2(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Id(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ge.workingColorSpace}var Hs={clone:qr,merge:ci},e2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends ps{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e2,this.fragmentShader=n2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qr(t.uniforms),this.uniformsGroups=t2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new $t().setHex(s.value);break;case"v2":this.uniforms[i].value=new ct().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new fn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new _e().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ke().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Da=class extends je{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Bs=class extends ps{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uh,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var kc=class extends ps{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zc=class extends ps{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function va(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function hc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ar=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gc=class extends ar{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jf,endingEnd:jf}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jf:r=t,o=2*e-i;break;case Qf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Jf:a=t,l=2*i-e;break;case Qf:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(i-e)/(s-e),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,x=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,_=(-1-u)*m+(1.5+u)*y+.5*g,M=u*m-u*y;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+x*a[c+A]+_*a[l+A]+M*a[d+A];return r}},Vc=class extends ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},Hc=class extends ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wc=class extends ar{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-e)/(s-e),y=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*g;return r}let f=o*2,u=t-1;for(let g=0;g!==o;++g){let y=a[c+g],m=a[l+g],p=u*f+g*2,x=d[p],_=d[p+1],M=t*f+g*2,A=h[M],w=h[M+1],v=s2(i,e,x,A,s);r[g]=c0(v,y,_,w,m)}return r}};function c0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function i2(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function s2(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=c0(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=i2(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Pi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=va(e,this.TimeBufferType),this.values=va(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:va(t.times,Array),values:va(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),hc(t.settings)&&(i.settings={inTangents:va(t.settings.inTangents,Array),outTangents:va(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _o:e=this.InterpolantFactoryMethodDiscrete;break;case Tc:e=this.InterpolantFactoryMethodLinear;break;case pc:e=this.InterpolantFactoryMethodSmooth;break;case Kf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return me("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return Tc;case this.InterpolantFactoryMethodSmooth:return pc;case this.InterpolantFactoryMethodBezier:return Kf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;hc(this.settings)&&(fp(this.settings.inTangents,t),fp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;hc(this.settings)&&(dp(this.settings.inTangents,t),dp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(xe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(xe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){xe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){xe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&q1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){xe("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===pc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,f=d-i,u=d+i;for(let g=0;g!==i;++g){let y=e[d+g];if(y!==e[f+g]||y!==e[u+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let u=0;u!==i;++u)e[f+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,hc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function fp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function dp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Pi.prototype.ValueTypeName="";Pi.prototype.TimeBufferType=Float32Array;Pi.prototype.ValueBufferType=Float32Array;Pi.prototype.DefaultInterpolation=Tc;var or=class extends Pi{constructor(t,e,i){super(t,e,i)}};or.prototype.ValueTypeName="bool";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=_o;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends Pi{constructor(t,e,i,s){super(t,e,i,s)}};Xc.prototype.ValueTypeName="color";var qc=class extends Pi{constructor(t,e,i,s){super(t,e,i,s)}};qc.prototype.ValueTypeName="number";var Yc=class extends ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Fn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Wo=class extends Pi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Yc(this.times,this.values,this.getValueSize(),t)}};Wo.prototype.ValueTypeName="quaternion";Wo.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends Pi{constructor(t,e,i){super(t,e,i)}};lr.prototype.ValueTypeName="string";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=_o;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var $c=class extends Pi{constructor(t,e,i,s){super(t,e,i,s)}};$c.prototype.ValueTypeName="vector";var Zc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],g=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},h0=new Zc,Kc=class{constructor(t){this.manager=t!==void 0?t:h0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Kc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Na=class extends Xn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Fr=class extends Na{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Zf=new ke,up=new I,pp=new I,Xo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new fn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;up.setFromMatrixPosition(t.matrixWorld),e.position.copy(up),pp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Zf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Zf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Sa||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Zf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},fc=new I,dc=new Fn,ls=new I,qo=class extends Xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fc,dc,ls),ls.x===1&&ls.y===1&&ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,dc,ls.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(fc,dc,ls),ls.x===1&&ls.y===1&&ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,dc,ls.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},nr=new I,mp=new ct,gp=new ct,Wn=class extends qo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ta*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ta*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(nr.x,nr.y).multiplyScalar(-t/nr.z),nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(nr.x,nr.y).multiplyScalar(-t/nr.z)}getViewSize(t,e){return this.getViewBounds(t,mp,gp),e.subVectors(gp,mp)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(go*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var rd=class extends Xo{constructor(){super(new Wn(90,1,.5,500)),this.isPointLightShadow=!0}},Yo=class extends Na{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new rd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Or=class extends qo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ad=class extends Xo{constructor(){super(new Or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ks=class extends Na{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xn.DEFAULT_UP),this.updateMatrix(),this.target=new Xn,this.shadow=new ad}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ua=class extends Re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ya=-90,_a=1,Fa=class extends Xn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wn(ya,_a,t,e);s.layers=this.layers,this.add(s);let r=new Wn(ya,_a,t,e);r.layers=this.layers,this.add(r);let a=new Wn(ya,_a,t,e);a.layers=this.layers,this.add(a);let o=new Wn(ya,_a,t,e);o.layers=this.layers,this.add(o);let l=new Wn(ya,_a,t,e);l.layers=this.layers,this.add(l);let c=new Wn(ya,_a,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},jc=class extends Wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},$o=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=r2.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function r2(){this._document.hidden===!1&&this.reset()}var Ld="\\[\\]\\.:\\/",a2=new RegExp("["+Ld+"]","g"),Dd="[^"+Ld+"]",o2="[^"+Ld.replace("\\.","")+"]",l2=/((?:WC+[\/:])*)/.source.replace("WC",Dd),c2=/(WCOD+)?/.source.replace("WCOD",o2),h2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dd),f2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dd),d2=new RegExp("^"+l2+c2+h2+f2+"$"),u2=["material","materials","bones","map"],uc=["__proto__","constructor","prototype"],od=class{constructor(t,e,i){let s=i||pn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},pn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(a2,"")}static parseTrackName(t){let e=d2.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);u2.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){me("PropertyBinding: No target node found for track: "+this.path+".");return}if(uc.includes(i)||uc.includes(e.objectIndex)||uc.includes(s)||uc.includes(r)){xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pn.Composite=od;pn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pn.prototype.GetterByBindingType=[pn.prototype._getValue_direct,pn.prototype._getValue_array,pn.prototype._getValue_arrayElement,pn.prototype._getValue_toArray];pn.prototype.SetterByBindingTypeAndVersioning=[[pn.prototype._setValue_direct,pn.prototype._setValue_direct_setNeedsUpdate,pn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_array,pn.prototype._setValue_array_setNeedsUpdate,pn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_arrayElement,pn.prototype._setValue_arrayElement_setNeedsUpdate,pn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_fromArray,pn.prototype._setValue_fromArray_setNeedsUpdate,pn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jM=new Float32Array(1);var xp=new ke,Br=class{constructor(t,e,i=0,s=1/0){this.ray=new Ds(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ea,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):xe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xp),this}intersectObject(t,e=!0,i=[]){return ld(t,this,i,e),i.sort(vp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)ld(t[s],this,i,e);return i.sort(vp),i}};function vp(n,t){return n.distance-t.distance}function ld(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)ld(r[a],t,e,!0)}}var cr=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ue(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Ue(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var cd=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var Zo=class extends Ki{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Nd(n,t,e,i){let s=p2(i);switch(e){case Md:return n*t;case za:return n*t/s.components*s.byteLength;case nh:return n*t/s.components*s.byteLength;case ur:return n*t*2/s.components*s.byteLength;case ih:return n*t*2/s.components*s.byteLength;case rl:return n*t*3/s.components*s.byteLength;case Qi:return n*t*4/s.components*s.byteLength;case sh:return n*t*4/s.components*s.byteLength;case al:case ol:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ll:case cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ah:case lh:return Math.max(n,16)*Math.max(t,8)/4;case rh:case oh:return Math.max(n,8)*Math.max(t,8)/2;case ch:case hh:case dh:case uh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case fh:case hl:case ph:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case mh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case xh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case vh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case yh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case _h:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case wh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Sh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case bh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Th:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ah:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Eh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ch:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Rh:case Ph:case Ih:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Lh:case Dh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case fl:case Nh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function p2(n){switch(n){case mi:case vd:return{byteLength:1,components:1};case ka:case yd:case si:return{byteLength:2,components:1};case th:case eh:return{byteLength:2,components:4};case Ji:case Qc:case ui:return{byteLength:4,components:1};case _d:case sl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?me("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function L0(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function g2(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,f=h.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let d=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,d);else{f.sort(s);let u=0;for(let g=1;g<f.length;g++){let y=f[u],m=f[g];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++u,f[u]=m)}f.length=u+1;for(let g=0,y=f.length;g<y;g++){let m=f[g];n.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var x2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,v2=`#ifdef USE_ALPHAHASH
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
#endif`,y2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,w2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S2=`#ifdef USE_AOMAP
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
#endif`,b2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T2=`#ifdef USE_BATCHING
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
#endif`,A2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P2=`#ifdef USE_IRIDESCENCE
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
#endif`,I2=`#ifdef USE_BUMPMAP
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
#endif`,L2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,O2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,B2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,k2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,z2=`#define PI 3.141592653589793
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
} // validated`,G2=`vec3 transformedNormal = objectNormal;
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
#endif`,V2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q2="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$2=`#ifdef USE_ENVMAP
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
#endif`,Z2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,K2=`#ifdef USE_ENVMAP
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
#endif`,j2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J2=`#ifdef USE_ENVMAP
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
#endif`,Q2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ex=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ix=`#ifdef USE_GRADIENTMAP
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
}`,sx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ox=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lx=`#ifdef USE_ANISOTROPY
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
#endif`,cx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ux=`PhysicalMaterial material;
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
#endif`,px=`uniform sampler2D dfgLUT;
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
}`,mx=`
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
#endif`,gx=`#if defined( RE_IndirectDiffuse )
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
#endif`,xx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ax=`#if defined( USE_POINTS_UV )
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
#endif`,Ex=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Px=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ix=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lx=`#ifdef USE_MORPHTARGETS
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
#endif`,Dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ux=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kx=`#ifdef USE_NORMALMAP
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
#endif`,zx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$x=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ev=`float getShadowMask() {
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
}`,nv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iv=`#ifdef USE_SKINNING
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
#endif`,sv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rv=`#ifdef USE_SKINNING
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
#endif`,av=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ov=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hv=`#ifdef USE_TRANSMISSION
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
#endif`,fv=`#ifdef USE_TRANSMISSION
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
#endif`,dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xv=`uniform sampler2D t2D;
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
}`,vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yv=`uniform float backgroundBlurriness;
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
}`,_v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`#include <common>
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
}`,Sv=`#if DEPTH_PACKING == 3200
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
}`,bv=`#define DISTANCE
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
}`,Tv=`#define DISTANCE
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
}`,Av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ev=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cv=`uniform float scale;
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Pv=`#include <common>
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Lv=`#define LAMBERT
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
}`,Dv=`#define LAMBERT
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
}`,Nv=`#define MATCAP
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
}`,Uv=`#define MATCAP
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
}`,Fv=`#define NORMAL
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
}`,Ov=`#define NORMAL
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
}`,Bv=`#define PHONG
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
}`,kv=`#define PHONG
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
}`,zv=`#define STANDARD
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
}`,Gv=`#define STANDARD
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
}`,Vv=`#define TOON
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
}`,Hv=`#define TOON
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
}`,Wv=`uniform float size;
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
}`,Xv=`uniform vec3 diffuse;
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
}`,qv=`#include <common>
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
}`,Yv=`uniform vec3 color;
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
}`,$v=`uniform float rotation;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:x2,alphahash_pars_fragment:v2,alphamap_fragment:y2,alphamap_pars_fragment:_2,alphatest_fragment:M2,alphatest_pars_fragment:w2,aomap_fragment:S2,aomap_pars_fragment:b2,batching_pars_vertex:T2,batching_vertex:A2,begin_vertex:E2,beginnormal_vertex:C2,bsdfs:R2,iridescence_fragment:P2,bumpmap_pars_fragment:I2,clipping_planes_fragment:L2,clipping_planes_pars_fragment:D2,clipping_planes_pars_vertex:N2,clipping_planes_vertex:U2,color_fragment:F2,color_pars_fragment:O2,color_pars_vertex:B2,color_vertex:k2,common:z2,defaultnormal_vertex:G2,displacementmap_pars_vertex:V2,displacementmap_vertex:H2,emissivemap_fragment:W2,emissivemap_pars_fragment:X2,colorspace_fragment:q2,colorspace_pars_fragment:Y2,envmap_fragment:$2,envmap_common_pars_fragment:Z2,envmap_pars_fragment:K2,envmap_pars_vertex:j2,envmap_physical_pars_fragment:lx,envmap_vertex:J2,fog_vertex:Q2,fog_pars_vertex:tx,fog_fragment:ex,fog_pars_fragment:nx,gradientmap_pars_fragment:ix,lightmap_pars_fragment:sx,lights_lambert_fragment:rx,lights_lambert_pars_fragment:ax,lights_pars_begin:ox,lights_toon_fragment:cx,lights_toon_pars_fragment:hx,lights_phong_fragment:fx,lights_phong_pars_fragment:dx,lights_physical_fragment:ux,lights_physical_pars_fragment:px,lights_fragment_begin:mx,lights_fragment_maps:gx,lights_fragment_end:xx,lightprobes_pars_fragment:vx,logdepthbuf_fragment:yx,logdepthbuf_pars_fragment:_x,logdepthbuf_pars_vertex:Mx,logdepthbuf_vertex:wx,map_fragment:Sx,map_pars_fragment:bx,map_particle_fragment:Tx,map_particle_pars_fragment:Ax,metalnessmap_fragment:Ex,metalnessmap_pars_fragment:Cx,morphinstance_vertex:Rx,morphcolor_vertex:Px,morphnormal_vertex:Ix,morphtarget_pars_vertex:Lx,morphtarget_vertex:Dx,normal_fragment_begin:Nx,normal_fragment_maps:Ux,normal_pars_fragment:Fx,normal_pars_vertex:Ox,normal_vertex:Bx,normalmap_pars_fragment:kx,clearcoat_normal_fragment_begin:zx,clearcoat_normal_fragment_maps:Gx,clearcoat_pars_fragment:Vx,iridescence_pars_fragment:Hx,opaque_fragment:Wx,packing:Xx,premultiplied_alpha_fragment:qx,project_vertex:Yx,dithering_fragment:$x,dithering_pars_fragment:Zx,roughnessmap_fragment:Kx,roughnessmap_pars_fragment:jx,shadowmap_pars_fragment:Jx,shadowmap_pars_vertex:Qx,shadowmap_vertex:tv,shadowmask_pars_fragment:ev,skinbase_vertex:nv,skinning_pars_vertex:iv,skinning_vertex:sv,skinnormal_vertex:rv,specularmap_fragment:av,specularmap_pars_fragment:ov,tonemapping_fragment:lv,tonemapping_pars_fragment:cv,transmission_fragment:hv,transmission_pars_fragment:fv,uv_pars_fragment:dv,uv_pars_vertex:uv,uv_vertex:pv,worldpos_vertex:mv,background_vert:gv,background_frag:xv,backgroundCube_vert:vv,backgroundCube_frag:yv,cube_vert:_v,cube_frag:Mv,depth_vert:wv,depth_frag:Sv,distance_vert:bv,distance_frag:Tv,equirect_vert:Av,equirect_frag:Ev,linedashed_vert:Cv,linedashed_frag:Rv,meshbasic_vert:Pv,meshbasic_frag:Iv,meshlambert_vert:Lv,meshlambert_frag:Dv,meshmatcap_vert:Nv,meshmatcap_frag:Uv,meshnormal_vert:Fv,meshnormal_frag:Ov,meshphong_vert:Bv,meshphong_frag:kv,meshphysical_vert:zv,meshphysical_frag:Gv,meshtoon_vert:Vv,meshtoon_frag:Hv,points_vert:Wv,points_frag:Xv,shadow_vert:qv,shadow_frag:Yv,sprite_vert:$v,sprite_frag:Zv},ml=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Io(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bn(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:qr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ii,blending:zs});r.uniforms.tEquirect.value=e;let a=new Fe(s,r),o=e.minFilter;return e.minFilter===Hr&&(e.minFilter=ti),new Fa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Bh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Fa(1,10,null),this._boxMesh=new Fe(new bn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Gs||t.mapping===dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=d0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=f0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=d0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=f0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function kh(n,t,e){return new ml(n,{minFilter:Hr,generateMipmaps:t,type:si,colorSpace:Mo,depthBuffer:e})}function Va(n,t,e){return new je({name:n,uniforms:t,vertexShader:Be.cube_vert,fragmentShader:e,side:ii,blending:zs,depthTest:!1,depthWrite:!1})}function f0(n){return Va(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function d0(n){return Va(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Kv=256,u0=256,jv=512,Od=class{constructor(t){this._cubeMapGenerator=new Bh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(dl(6/r),16),Kv),o=Math.min(2*a,u0),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=kh(a,!1,!1),i.texture.minFilter=ti);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Jv());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Gs||t.mapping===dr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(dl(s),u0),jv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=kh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Jv(){return Va("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var zt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},_s={basic:{uniforms:ci([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:ci([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:ci([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:ci([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:ci([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:ci([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:ci([zt.points,zt.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:ci([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:ci([zt.common,zt.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:ci([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:ci([zt.sprite,zt.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distance:{uniforms:ci([zt.common,zt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distance_vert,fragmentShader:Be.distance_frag},shadow:{uniforms:ci([zt.lights,zt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};_s.physical={uniforms:ci([_s.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var Fh={r:0,b:0,g:0},Qv=new ke,D0=new _e;D0.set(-1,0,0,0,1,0,0,0,1);function ty(n,t,e,i,s,r){let a=new $t(0),o=s===!0?0:1,l,c,h=null,d=0,f=null,u=new WeakMap,g=null;function y(A){let w=A.isScene===!0?A.background:null;if(w&&w.isTexture){let v=w.mapping;(v===Gs||v===dr||v===nl||v===il)&&A.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(A):w=t.get(w)}return w}function m(A){let w=A.background,v=u.get(A);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},u.set(A,v));let S=A.backgroundBlurriness;if(v.texture!==w||v.version!==w.pmremVersion||v.blurriness!==S){let L=w.image;if(!(L&&(w.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new Od(n)),v.renderTarget=g.fromTexture(w,S,v.renderTarget),v.texture!==w&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),w.addEventListener("dispose",v.onTextureDispose),v.texture=w),v.version=w.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function p(A){let w=!1,v=y(A);v===null?_(a,o):v&&v.isColor&&(_(v,1),w=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(A,w){let v=y(w);v&&v.isCubeTexture?(c===void 0&&(c=new Fe(new bn(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:qr(_s.backgroundCube.uniforms),vertexShader:_s.backgroundCube.vertexShader,fragmentShader:_s.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(D0),c.material.toneMapped=Ge.getTransfer(v.colorSpace)!==Ke,(h!==v||d!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,f=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Fe(new gs(2,2),new je({name:"BackgroundMaterial",uniforms:qr(_s.background.uniforms),vertexShader:_s.background.vertexShader,fragmentShader:_s.background.fragmentShader,side:fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ge.getTransfer(v.colorSpace)!==Ke,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,f=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function _(A,w){A.getRGB(Fh,Id(n)),e.buffers.color.setClear(Fh.r,Fh.g,Fh.b,w,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,w=1){a.set(A),o=w,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,_(a,o)},render:p,addToRenderList:x,dispose:M}}function ey(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(B,G,P,O,V){let Y=!1,H=d(B,O,P,G);r!==H&&(r=H,c(r.object)),Y=u(B,O,P,V),Y&&g(B,O,P,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(B,G,P,O),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function h(B){return n.deleteVertexArray(B)}function d(B,G,P,O){let V=O.wireframe===!0,Y=i[G.id];Y===void 0&&(Y={},i[G.id]=Y);let H=B.isInstancedMesh===!0?B.id:0,et=Y[H];et===void 0&&(et={},Y[H]=et);let Z=et[P.id];Z===void 0&&(Z={},et[P.id]=Z);let nt=Z[V];return nt===void 0&&(nt=f(l()),Z[V]=nt),nt}function f(B){let G=[],P=[],O=[];for(let V=0;V<e;V++)G[V]=0,P[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:P,attributeDivisors:O,object:B,attributes:{},index:null}}function u(B,G,P,O){let V=r.attributes,Y=G.attributes,H=0,et=P.getAttributes();for(let Z in et)if(et[Z].location>=0){let gt=V[Z],lt=Y[Z];if(lt===void 0&&(Z==="instanceMatrix"&&B.instanceMatrix&&(lt=B.instanceMatrix),Z==="instanceColor"&&B.instanceColor&&(lt=B.instanceColor)),gt===void 0||gt.attribute!==lt||lt&&gt.data!==lt.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function g(B,G,P,O){let V={},Y=G.attributes,H=0,et=P.getAttributes();for(let Z in et)if(et[Z].location>=0){let gt=Y[Z];gt===void 0&&(Z==="instanceMatrix"&&B.instanceMatrix&&(gt=B.instanceMatrix),Z==="instanceColor"&&B.instanceColor&&(gt=B.instanceColor));let lt={};lt.attribute=gt,gt&&gt.data&&(lt.data=gt.data),V[Z]=lt,H++}r.attributes=V,r.attributesNum=H,r.index=O}function y(){let B=r.newAttributes;for(let G=0,P=B.length;G<P;G++)B[G]=0}function m(B){p(B,0)}function p(B,G){let P=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;P[B]=1,O[B]===0&&(n.enableVertexAttribArray(B),O[B]=1),V[B]!==G&&(n.vertexAttribDivisor(B,G),V[B]=G)}function x(){let B=r.newAttributes,G=r.enabledAttributes;for(let P=0,O=G.length;P<O;P++)G[P]!==B[P]&&(n.disableVertexAttribArray(P),G[P]=0)}function _(B,G,P,O,V,Y,H){H===!0?n.vertexAttribIPointer(B,G,P,V,Y):n.vertexAttribPointer(B,G,P,O,V,Y)}function M(B,G,P,O){y();let V=O.attributes,Y=P.getAttributes(),H=G.defaultAttributeValues;for(let et in Y){let Z=Y[et];if(Z.location>=0){let nt=V[et];if(nt===void 0&&(et==="instanceMatrix"&&B.instanceMatrix&&(nt=B.instanceMatrix),et==="instanceColor"&&B.instanceColor&&(nt=B.instanceColor)),nt!==void 0){let gt=nt.normalized,lt=nt.itemSize,Gt=t.get(nt);if(Gt===void 0)continue;let j=Gt.buffer,xt=Gt.type,Vt=Gt.bytesPerElement,se=xt===n.INT||xt===n.UNSIGNED_INT||nt.gpuType===Qc;if(nt.isInterleavedBufferAttribute){let Mt=nt.data,Yt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,qe=nt.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let re=0;re<Z.locationSize;re++)p(Z.location+re,Mt.meshPerAttribute);B.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let re=0;re<Z.locationSize;re++)m(Z.location+re);n.bindBuffer(n.ARRAY_BUFFER,j);for(let re=0;re<Z.locationSize;re++)_(Z.location+re,lt/Z.locationSize,xt,gt,Yt*Vt,(qe+lt/Z.locationSize*re)*Vt,se)}else{if(nt.isInstancedBufferAttribute){for(let Mt=0;Mt<Z.locationSize;Mt++)p(Z.location+Mt,nt.meshPerAttribute);B.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Mt=0;Mt<Z.locationSize;Mt++)m(Z.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Mt=0;Mt<Z.locationSize;Mt++)_(Z.location+Mt,lt/Z.locationSize,xt,gt,lt*Vt,lt/Z.locationSize*Mt*Vt,se)}}else if(H!==void 0){let gt=H[et];if(gt!==void 0)switch(gt.length){case 2:n.vertexAttrib2fv(Z.location,gt);break;case 3:n.vertexAttrib3fv(Z.location,gt);break;case 4:n.vertexAttrib4fv(Z.location,gt);break;default:n.vertexAttrib1fv(Z.location,gt)}}}}x()}function A(){L();for(let B in i){let G=i[B];for(let P in G){let O=G[P];for(let V in O){let Y=O[V];for(let H in Y)h(Y[H].object),delete Y[H];delete O[V]}}delete i[B]}}function w(B){if(i[B.id]===void 0)return;let G=i[B.id];for(let P in G){let O=G[P];for(let V in O){let Y=O[V];for(let H in Y)h(Y[H].object),delete Y[H];delete O[V]}}delete i[B.id]}function v(B){for(let G in i){let P=i[G];for(let O in P){let V=P[O];if(V[B.id]===void 0)continue;let Y=V[B.id];for(let H in Y)h(Y[H].object),delete Y[H];delete V[B.id]}}}function S(B){for(let G in i){let P=i[G],O=B.isInstancedMesh===!0?B.id:0,V=P[O];if(V!==void 0){for(let Y in V){let H=V[Y];for(let et in H)h(H[et].object),delete H[et];delete V[Y]}delete P[O],Object.keys(P).length===0&&delete i[G]}}}function L(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:m,disableUnusedAttributes:x}}function ny(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function iy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Qi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==mi&&v!==ui&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(me("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&me("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&me("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:M,maxSamples:A,samples:w}}function sy(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Ei,o=new _e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||s;return s=f,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let x=r?0:i,_=x*4,M=p.clippingState||null;l.value=M,M=h(g,f,_,u);for(let A=0;A!==_;++A)M[A]=e[A];p.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=u+y*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,M=u;_!==y;++_,M+=4)a.copy(d[_]).applyMatrix4(x,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var p0=256,ry=3,ay=20,N0=256,U0=16,oy=3,ly=new I,cy=new $t,zh=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=ly}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(cy));let m=new Fa(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(p0,dl(t))}_fromTexture(t,e){t.mapping===Gs||t.mapping===dr?this._setSize(t.image.length===0?p0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=kh(t,!1,!1),i=Math.log2(t)-ry;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=kh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hy(),this._integrationMaterial=fy());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/U0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-oy)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(N0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=dy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function hy(){return Va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${N0}u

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
	`)}function fy(){return Va("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:U0}},`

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
	`)}function dy(){return Va("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ay}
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
	`)}function uy(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===nl||u===il)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let y=new ml(g.height);return y.fromEquirectangularTexture(n,f),t.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,g=u===nl||u===il,y=u===Gs||u===dr;if(g||y){let m=e.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new zh(n)),m=g?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let x=f.image;return g&&x&&x.height>0||y&&x&&l(x)?(i===null&&(i=new zh(n)),m=g?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,u){return u===nl?f.mapping=Gs:u===il&&(f.mapping=dr),f}function l(f){let u=0,g=6;for(let y=0;y<g;y++)f[y]!==void 0&&u++;return u===g}function c(f){let u=f.target;u.removeEventListener("dispose",c);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function py(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&hs("WebGLRenderer: "+i+" extension not supported."),s}}}function my(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let m in y)t.update(y[m],n.ARRAY_BUFFER)}function d(g){let y=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let x=y!==null?y.count:m.count-1,_=m.count>=65535?Eo:Ao,M=new _(Math.ceil(x/3)*6,1),A=M.array;if(y!==null){let v=y.array;p=y.version;for(let S=0,L=0;S<x;S+=3){let C=v[S+0],B=v[S+1],G=v[S+2];A[L++]=C,A[L++]=B,A[L++]=B,A[L++]=G,A[L++]=G,A[L++]=C}}else{p=m.version;for(let v=0,S=0;v<x;v+=3){let L=v+0,C=v+1,B=v+2;A[S++]=L,A[S++]=C,A[S++]=C,A[S++]=B,A[S++]=B,A[S++]=L}}M.version=p;let w=r.get(g);w&&t.remove(w),r.set(g,M)}function f(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&d(g)}else d(g);return r.get(g)}function u(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function gy(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,u){u!==0&&(n.drawElementsInstanced(i,f,r,d*a,u),e.update(f,i,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,u);let y=0;for(let m=0;m<u;m++)y+=f[m];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function xy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function vy(n,t,e){let i=new WeakMap,s=new fn;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==d){let L=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;u===!0&&(_=1),g===!0&&(_=2),y===!0&&(_=3);let M=o.attributes.position.count*_,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*A*4*d),v=new bo(w,M,A,d);v.type=ui,v.needsUpdate=!0;let S=_*4;for(let C=0;C<d;C++){let B=m[C],G=p[C],P=x[C],O=M*A*4*C;for(let V=0;V<B.count;V++){let Y=V*S;u===!0&&(s.fromBufferAttribute(B,V),w[O+Y+0]=s.x,w[O+Y+1]=s.y,w[O+Y+2]=s.z,w[O+Y+3]=0),g===!0&&(s.fromBufferAttribute(G,V),w[O+Y+4]=s.x,w[O+Y+5]=s.y,w[O+Y+6]=s.z,w[O+Y+7]=0),y===!0&&(s.fromBufferAttribute(P,V),w[O+Y+8]=s.x,w[O+Y+9]=s.y,w[O+Y+10]=s.z,w[O+Y+11]=P.itemSize===4?s.w:1)}}f={count:d,texture:v,size:new ct(M,A)},i.set(o,f),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function yy(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var _y={[Ko]:"LINEAR_TONE_MAPPING",[jo]:"REINHARD_TONE_MAPPING",[Jo]:"CINEON_TONE_MAPPING",[Qo]:"ACES_FILMIC_TONE_MAPPING",[el]:"AGX_TONE_MAPPING",[Vr]:"NEUTRAL_TONE_MAPPING",[tl]:"CUSTOM_TONE_MAPPING"};function My(n,t,e,i,s,r){let a=new _n(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Re;h.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let d=new Da({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Fe(h,d),u=new Or(-1,1,1,-1,0,1),g=null,y=null,m=!1,p,x=null,_=[],M=!1,A=performance.now();this.setSize=function(w,v){a.setSize(w,v),o!==null&&o.setSize(w,v),l!==null&&l.setSize(w,v);for(let S=0;S<_.length;S++){let L=_[S];L.setSize&&L.setSize(w,v)}},this.setEffects=function(w){_=w,M=_.length>0&&_[0].isRenderPass===!0;let v=a.width,S=a.height;_.length>0&&o===null&&(o=new _n(v,S,{type:si,depthBuffer:!1,stencilBuffer:!1}),l=new _n(v,S,{type:si,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&_.some(C=>C.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new Fs(v,S),r===!0&&(c.format=vs,c.type=Wr)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let C=0;C<_.length;C++){let B=_[C];B.setSize&&B.setSize(v,S),L&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(w,v){if(m||w.toneMapping===xs&&_.length===0)return!1;if(x=v,v!==null){let S=v.width,L=v.height;(a.width!==S||a.height!==L)&&this.setSize(S,L)}return M===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=xs,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=p,m=!0;let v=performance.now(),S=(v-A)/1e3;A=v;let L=a,C=o;for(let B=0;B<_.length;B++){let G=_[B];G.enabled!==!1&&(G.render(w,C,L,S),G.needsSwap!==!1&&(L=C,C=C===o?l:o))}if(g!==w.outputColorSpace||y!==w.toneMapping){g=w.outputColorSpace,y=w.toneMapping,d.defines={},Ge.getTransfer(g)===Ke&&(d.defines.SRGB_TRANSFER="");let B=_y[y];B&&(d.defines[B]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,w.setRenderTarget(x),w.render(f,u),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var F0=new fi,O0=new Fs(1,1),B0=new Do(1),k0=new bo,z0=new Cc,G0=new Io,m0=[],g0=[],x0=new Float32Array(16),v0=new Float32Array(9),y0=new Float32Array(4);function Ha(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=m0[s];if(r===void 0&&(r=new Float32Array(s),m0[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Bn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function kn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Vh(n,t){let e=g0[t];e===void 0&&(e=new Int32Array(t),g0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function wy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Sy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Bn(e,t))return;n.uniform2fv(this.addr,t),kn(e,t)}}function by(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Bn(e,t))return;n.uniform3fv(this.addr,t),kn(e,t)}}function Ty(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Bn(e,t))return;n.uniform4fv(this.addr,t),kn(e,t)}}function Ay(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Bn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),kn(e,t)}else{if(Bn(e,i))return;y0.set(i),n.uniformMatrix2fv(this.addr,!1,y0),kn(e,i)}}function Ey(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Bn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),kn(e,t)}else{if(Bn(e,i))return;v0.set(i),n.uniformMatrix3fv(this.addr,!1,v0),kn(e,i)}}function Cy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Bn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),kn(e,t)}else{if(Bn(e,i))return;x0.set(i),n.uniformMatrix4fv(this.addr,!1,x0),kn(e,i)}}function Ry(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Py(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Bn(e,t))return;n.uniform2iv(this.addr,t),kn(e,t)}}function Iy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Bn(e,t))return;n.uniform3iv(this.addr,t),kn(e,t)}}function Ly(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Bn(e,t))return;n.uniform4iv(this.addr,t),kn(e,t)}}function Dy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ny(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Bn(e,t))return;n.uniform2uiv(this.addr,t),kn(e,t)}}function Uy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Bn(e,t))return;n.uniform3uiv(this.addr,t),kn(e,t)}}function Fy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Bn(e,t))return;n.uniform4uiv(this.addr,t),kn(e,t)}}function Hh(n){return n.version===0&&(n.compareFunction=bd,n.needsUpdate=!0),n}function Oy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Hh(O0):r=F0,e.setTexture2D(t||r,s)}function By(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||z0,s)}function ky(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Hh(B0):r=G0,e.setTextureCube(t||r,s)}function zy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||k0,s)}function Gy(n){switch(n){case 5126:return wy;case 35664:return Sy;case 35665:return by;case 35666:return Ty;case 35674:return Ay;case 35675:return Ey;case 35676:return Cy;case 5124:case 35670:return Ry;case 35667:case 35671:return Py;case 35668:case 35672:return Iy;case 35669:case 35673:return Ly;case 5125:return Dy;case 36294:return Ny;case 36295:return Uy;case 36296:return Fy;case 35678:case 36198:case 36298:case 36306:case 35682:return Oy;case 35679:case 36299:case 36307:return By;case 35680:case 36300:case 36308:case 36293:return ky;case 36289:case 36303:case 36311:case 36292:return zy}}function Vy(n,t){n.uniform1fv(this.addr,t)}function Hy(n,t){let e=Ha(t,this.size,2);n.uniform2fv(this.addr,e)}function Wy(n,t){let e=Ha(t,this.size,3);n.uniform3fv(this.addr,e)}function Xy(n,t){let e=Ha(t,this.size,4);n.uniform4fv(this.addr,e)}function qy(n,t){let e=Ha(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Yy(n,t){let e=Ha(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function $y(n,t){let e=Ha(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Zy(n,t){n.uniform1iv(this.addr,t)}function Ky(n,t){n.uniform2iv(this.addr,t)}function jy(n,t){n.uniform3iv(this.addr,t)}function Jy(n,t){n.uniform4iv(this.addr,t)}function Qy(n,t){n.uniform1uiv(this.addr,t)}function t_(n,t){n.uniform2uiv(this.addr,t)}function e_(n,t){n.uniform3uiv(this.addr,t)}function n_(n,t){n.uniform4uiv(this.addr,t)}function i_(n,t,e){let i=this.cache,s=t.length,r=Vh(e,s);Bn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Hh(O0):a=F0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function s_(n,t,e){let i=this.cache,s=t.length,r=Vh(e,s);Bn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||z0,r[a])}function r_(n,t,e){let i=this.cache,s=t.length,r=Vh(e,s);Bn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Hh(B0):a=G0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function a_(n,t,e){let i=this.cache,s=t.length,r=Vh(e,s);Bn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||k0,r[a])}function o_(n){switch(n){case 5126:return Vy;case 35664:return Hy;case 35665:return Wy;case 35666:return Xy;case 35674:return qy;case 35675:return Yy;case 35676:return $y;case 5124:case 35670:return Zy;case 35667:case 35671:return Ky;case 35668:case 35672:return jy;case 35669:case 35673:return Jy;case 5125:return Qy;case 36294:return t_;case 36295:return e_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return a_}}var Bd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Gy(e.type)}},kd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=o_(e.type)}},zd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Ud=/(\w+)(\])?(\[|\.)?/g;function _0(n,t){n.seq.push(t),n.map[t.id]=t}function l_(n,t,e){let i=n.name,s=i.length;for(Ud.lastIndex=0;;){let r=Ud.exec(i),a=Ud.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){_0(e,c===void 0?new Bd(o,n,t):new kd(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new zd(o),_0(e,d)),e=d}}}var Ga=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);l_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function M0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var c_=37297,h_=0;function f_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var w0=new _e;function d_(n){Ge._getMatrix(w0,Ge.workingColorSpace,n);let t=`mat3( ${w0.elements.map(e=>e.toFixed(4))} )`;switch(Ge.getTransfer(n)){case wo:return[t,"LinearTransferOETF"];case Ke:return[t,"sRGBTransferOETF"];default:return me("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function S0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+f_(n.getShaderSource(t),o)}else return r}function u_(n,t){let e=d_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var p_={[Ko]:"Linear",[jo]:"Reinhard",[Jo]:"Cineon",[Qo]:"ACESFilmic",[el]:"AgX",[Vr]:"Neutral",[tl]:"Custom"};function m_(n,t){let e=p_[t];return e===void 0?(me("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Oh=new I;function g_(){Ge.getLuminanceCoefficients(Oh);let n=Oh.x.toFixed(4),t=Oh.y.toFixed(4),e=Oh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pl).join(`
`)}function v_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function y_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function pl(n){return n!==""}function b0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function T0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var __=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gd(n){return n.replace(__,M_)}function M_(n,t){let e=Be[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Gd(e)}var w_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function A0(n){return n.replace(w_,S_)}function S_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function E0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var b_={[kr]:"SHADOWMAP_TYPE_PCF",[Oa]:"SHADOWMAP_TYPE_VSM"};function T_(n){return b_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var A_={[dr]:"ENVMAP_MODE_REFRACTION"};function E_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":A_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var C_={[md]:"ENVMAP_BLENDING_MULTIPLY",[zp]:"ENVMAP_BLENDING_MIX",[Gp]:"ENVMAP_BLENDING_ADD"};function R_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":C_[n.combine]||"ENVMAP_BLENDING_NONE"}function P_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=T_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=E_(e),d=R_(e),f=x_(e),u=v_(r),g=s.createProgram(),y,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(pl).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(pl).join(`
`),m.length>0&&(m+=`
`)):(y=[E0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pl).join(`
`),m=[E0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xs?"#define TONE_MAPPING":"",e.toneMapping!==xs?Be.tonemapping_pars_fragment:"",e.toneMapping!==xs?m_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,u_("linearToOutputTexel",e.outputColorSpace),g_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pl).join(`
`)),a=Gd(a),a=b0(a,e),a=T0(a,e),o=Gd(o),o=b0(o,e),o=T0(o,e),a=A0(a),o=A0(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Td?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=p+y+a,_=p+m+o,M=M0(s,s.VERTEX_SHADER,x),A=M0(s,s.FRAGMENT_SHADER,_);s.attachShader(g,M),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(C){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(g)||"",G=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(A)||"",O=B.trim(),V=G.trim(),Y=P.trim(),H=!0,et=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,A);else{let Z=S0(s,M,"vertex"),nt=S0(s,A,"fragment");xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+Z+`
`+nt)}else O!==""?me("WebGLProgram: Program Info Log:",O):(V===""||Y==="")&&(et=!1);et&&(C.diagnostics={runnable:H,programLog:O,vertexShader:{log:V,prefix:y},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(M),s.deleteShader(A),v=new Ga(s,g),S=y_(s,g)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,c_)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=h_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}var I_=0,Vd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Hd(t),e.set(t,i)),i}},Hd=class{constructor(t){this.id=I_++,this.code=t,this.usedTimes=0}};function L_(n){return n===ur||n===hl||n===fl}function D_(n,t,e,i,s,r){let a=new Ea,o=new Vd,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,S,L,C,B,G){let P=C.fog,O=B.geometry,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=t.get(v.envMap||V,Y),et=f[v.type],Z=i.precision;v.precision!==null&&(Z=i.getMaxPrecision(v.precision),Z!==v.precision&&me("WebGLProgram.getParameters:",v.precision,"not supported, using",Z,"instead."));let nt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,gt=nt!==void 0?nt.length:0,lt=0;O.morphAttributes.position!==void 0&&(lt=1),O.morphAttributes.normal!==void 0&&(lt=2),O.morphAttributes.color!==void 0&&(lt=3);let Gt,j,xt,Vt;if(et){let Lt=_s[et];Gt=Lt.vertexShader,j=Lt.fragmentShader}else{Gt=v.vertexShader,j=v.fragmentShader;let Lt=o.getVertexShaderStage(v),Ce=o.getFragmentShaderStage(v);o.update(v,Lt,Ce),xt=Lt.id,Vt=Ce.id}let se=n.getRenderTarget(),Mt=n.state.buffers.depth.getReversed(),Yt=B.isInstancedMesh===!0,qe=B.isBatchedMesh===!0,re=!!v.map,ie=!!v.matcap,ze=!!H,ht=ze&&H.isPMREMTexture===!0,Tt=!!v.aoMap,vt=!!v.lightMap,Wt=!!v.bumpMap&&v.wireframe===!1,It=!!v.normalMap,At=!!v.displacementMap,Jt=!!v.emissiveMap,Le=!!v.metalnessMap,Se=!!v.roughnessMap,Xe=v.anisotropy>0,k=v.clearcoat>0,un=v.diffuseRoughness>0,De=v.dispersion>0,en=v.retroreflectivity>0,W=v.iridescence>0,mn=v.sheen>0,ce=v.transmission>0,ge=Xe&&!!v.anisotropyMap,R=k&&!!v.clearcoatMap,b=k&&!!v.clearcoatNormalMap,X=k&&!!v.clearcoatRoughnessMap,dt=un&&!!v.diffuseRoughnessMap,ft=W&&!!v.iridescenceMap,wt=W&&!!v.iridescenceThicknessMap,yt=mn&&!!v.sheenColorMap,at=mn&&!!v.sheenRoughnessMap,rt=!!v.specularMap,_t=!!v.specularColorMap,Ot=!!v.specularIntensityMap,F=ce&&!!v.transmissionMap,st=ce&&!!v.thicknessMap,ut=!!v.gradientMap,it=!!v.alphaMap,Et=v.alphaTest>0,Nt=!!v.alphaHash,ue=!!v.extensions,pt=xs;v.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(pt=n.toneMapping);let ye=ht?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,ee={shaderID:et,shaderType:v.type,shaderName:v.name,vertexShader:Gt,fragmentShader:j,defines:v.defines,customVertexShaderID:xt,customFragmentShaderID:Vt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Z,batching:qe,batchingColor:qe&&B._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&B.instanceColor!==null,instancingMorph:Yt&&B.morphTexture!==null,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Ge.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:re,matcap:ie,envMap:ze,envMapMode:ze&&H.mapping,envMapPMREM:ht,envMapMaxLod:ht?ye.length-1:null,envMapSize:ht?ye[0].width:null,aoMap:Tt,lightMap:vt,bumpMap:Wt,normalMap:It,displacementMap:At,emissiveMap:Jt,normalMapObjectSpace:It&&v.normalMapType===Wp,normalMapTangentSpace:It&&v.normalMapType===Uh,packedNormalMap:It&&v.normalMapType===Uh&&L_(v.normalMap.format),metalnessMap:Le,roughnessMap:Se,anisotropy:Xe,anisotropyMap:ge,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:X,diffuseRoughness:un,diffuseRoughnessMap:dt,dispersion:De,retroreflection:en,iridescence:W,iridescenceMap:ft,iridescenceThicknessMap:wt,sheen:mn,sheenColorMap:yt,sheenRoughnessMap:at,specularMap:rt,specularColorMap:_t,specularIntensityMap:Ot,transmission:ce,transmissionMap:F,thicknessMap:st,gradientMap:ut,opaque:v.transparent===!1&&v.blending===Ba&&v.alphaToCoverage===!1,alphaMap:it,alphaTest:Et,alphaHash:Nt,combine:v.combine,mapUv:re&&u(v.map.channel),aoMapUv:Tt&&u(v.aoMap.channel),lightMapUv:vt&&u(v.lightMap.channel),bumpMapUv:Wt&&u(v.bumpMap.channel),normalMapUv:It&&u(v.normalMap.channel),displacementMapUv:At&&u(v.displacementMap.channel),emissiveMapUv:Jt&&u(v.emissiveMap.channel),metalnessMapUv:Le&&u(v.metalnessMap.channel),roughnessMapUv:Se&&u(v.roughnessMap.channel),anisotropyMapUv:ge&&u(v.anisotropyMap.channel),clearcoatMapUv:R&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:at&&u(v.sheenRoughnessMap.channel),specularMapUv:rt&&u(v.specularMap.channel),specularColorMapUv:_t&&u(v.specularColorMap.channel),specularIntensityMapUv:Ot&&u(v.specularIntensityMap.channel),transmissionMapUv:F&&u(v.transmissionMap.channel),thicknessMapUv:st&&u(v.thicknessMap.channel),alphaMapUv:it&&u(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(It||Xe),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!O.attributes.uv&&(re||it),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&It===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Mt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:lt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:pt,decodeVideoTexture:re&&v.map.isVideoTexture===!0&&Ge.getTransfer(v.map.colorSpace)===Ke,decodeVideoTextureEmissive:Jt&&v.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(v.emissiveMap.colorSpace)===Ke,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===On,flipSided:v.side===ii,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ue&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&v.extensions.multiDraw===!0||qe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ee.vertexUv1s=l.has(1),ee.vertexUv2s=l.has(2),ee.vertexUv3s=l.has(3),l.clear(),ee}function y(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)S.push(L),S.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(m(S,v),p(S,v)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function p(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){let S=f[v.type],L;if(S){let C=_s[S];L=Hs.clone(C.uniforms)}else L=v.uniforms;return L}function _(v,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new P_(n,S,v,s),c.push(L),h.set(S,L)),L}function M(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function A(v){o.remove(v)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:x,acquireProgram:_,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:w}}function N_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function U_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function C0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function R0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,g,y,m,p){let x=n[t];return x===void 0?(x={id:f.id,object:f,geometry:u,material:g,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:p},n[t]=x):(x.id=f.id,x.object=f,x.geometry=u,x.material=g,x.materialVariant=a(f),x.groupOrder=y,x.renderOrder=f.renderOrder,x.z=m,x.group=p),t++,x}function l(f,u,g,y,m,p,x){x.reversedDepth===!0&&(m=-m);let _=o(f,u,g,y,m,p);g.transmission>0?i.push(_):g.transparent===!0?s.push(_):e.push(_)}function c(f,u,g,y,m,p){let x=o(f,u,g,y,m,p);g.transmission>0?i.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function h(f,u){e.length>1&&e.sort(f||U_),i.length>1&&i.sort(u||C0),s.length>1&&s.sort(u||C0)}function d(){for(let f=t,u=n.length;f<u;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function F_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new R0,n.set(i,[a])):s>=r.length?(a=new R0,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function O_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new $t};break;case"SpotLight":e={position:new I,direction:new I,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function B_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var k_=0;function z_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function G_(n){let t=new O_,e=B_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new ke,a=new ke;function o(c){let h=0,d=0,f=0,u=0,g=0,y=0,m=0,p=0,x=0,_=0,M=0,A=0,w=0,v=0,S=0,L=0;c.sort(z_);for(let B=0,G=c.length;B<G;B++){let P=c[B],O=P.color,V=P.intensity,Y=P.distance,H=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ur?H=P.shadow.map.texture:H=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=O.r*V,d+=O.g*V,f+=O.b*V;else if(P.isSunLight){let et=t.get(P);if(et.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,nt=e.get(P);nt.shadowIntensity=Z.intensity,nt.shadowBias=Z.bias,nt.shadowNormalBias=Z.normalBias,nt.shadowRadius=Z.radius,nt.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[g]=nt,i.sunShadowMap[g]=H;let gt=Z.getViewportCount();for(let lt=0;lt<gt;lt++)i.sunShadowMatrix[y+lt]=Z.getMatrix(lt),i.sunShadowCascade[y+lt]=Z._cascadeData[lt];y+=gt,g++}i.sun[u]=et,u++}else if(P.isDirectionalLight){let et=t.get(P);if(et.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,nt=e.get(P);nt.shadowIntensity=Z.intensity,nt.shadowBias=Z.bias,nt.shadowNormalBias=Z.normalBias,nt.shadowRadius=Z.radius,nt.shadowMapSize=Z.mapSize,i.directionalShadow[m]=nt,i.directionalShadowMap[m]=H,i.directionalShadowMatrix[m]=P.shadow.matrix,A++}i.directional[m]=et,m++}else if(P.isSpotLight){let et=t.get(P);et.position.setFromMatrixPosition(P.matrixWorld),et.color.copy(O).multiplyScalar(V),et.distance=Y,et.coneCos=Math.cos(P.angle),et.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),et.decay=P.decay,i.spot[x]=et;let Z=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,Z.updateMatrices(P),P.castShadow&&L++),i.spotLightMatrix[x]=Z.matrix,P.castShadow){let nt=e.get(P);nt.shadowIntensity=Z.intensity,nt.shadowBias=Z.bias,nt.shadowNormalBias=Z.normalBias,nt.shadowRadius=Z.radius,nt.shadowMapSize=Z.mapSize,i.spotShadow[x]=nt,i.spotShadowMap[x]=H,v++}x++}else if(P.isRectAreaLight){let et=t.get(P);et.color.copy(O).multiplyScalar(V),et.halfWidth.set(P.width*.5,0,0),et.halfHeight.set(0,P.height*.5,0),i.rectArea[_]=et,_++}else if(P.isPointLight){let et=t.get(P);if(et.color.copy(P.color).multiplyScalar(P.intensity),et.distance=P.distance,et.decay=P.decay,P.castShadow){let Z=P.shadow,nt=e.get(P);nt.shadowIntensity=Z.intensity,nt.shadowBias=Z.bias,nt.shadowNormalBias=Z.normalBias,nt.shadowRadius=Z.radius,nt.shadowMapSize=Z.mapSize,nt.shadowCameraNear=Z.camera.near,nt.shadowCameraFar=Z.camera.far,i.pointShadow[p]=nt,i.pointShadowMap[p]=H,i.pointShadowMatrix[p]=P.shadow.matrix,w++}i.point[p]=et,p++}else if(P.isHemisphereLight){let et=t.get(P);et.skyColor.copy(P.color).multiplyScalar(V),et.groundColor.copy(P.groundColor).multiplyScalar(V),i.hemi[M]=et,M++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=zt.LTC_FLOAT_1,i.rectAreaLTC2=zt.LTC_FLOAT_2):(i.rectAreaLTC1=zt.LTC_HALF_1,i.rectAreaLTC2=zt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let C=i.hash;(C.sunLength!==u||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==x||C.rectAreaLength!==_||C.hemiLength!==M||C.numSunShadows!==g||C.numDirectionalShadows!==A||C.numPointShadows!==w||C.numSpotShadows!==v||C.numSpotMaps!==S)&&(i.sun.length=u,i.directional.length=m,i.spot.length=x,i.rectArea.length=_,i.point.length=p,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,C.sunLength=u,C.directionalLength=m,C.pointLength=p,C.spotLength=x,C.rectAreaLength=_,C.hemiLength=M,C.numSunShadows=g,C.numDirectionalShadows=A,C.numPointShadows=w,C.numSpotShadows=v,C.numSpotMaps=S,i.version=k_++)}function l(c,h){let d=0,f=0,u=0,g=0,y=0,m=0,p=h.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){let M=c[x];if(M.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),d++}else if(M.isDirectionalLight){let A=i.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),f++}else if(M.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let A=i.rectArea[y];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let A=i.point[u];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(p),u++}else if(M.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function P0(n){let t=new G_(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function V_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new P0(n),t.set(s,[o])):r>=a.length?(o=new P0(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var H_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W_=`uniform sampler2D shadow_pass;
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
}`,X_=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],q_=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],I0=new ke,ul=new I,Fd=new I;function Y_(n,t,e){let i=new sr,s=new ct,r=new ct,a=new fn,o=new kc,l=new zc,c={},h=e.maxTextureSize,d={[fr]:ii,[ii]:fr,[On]:On},f=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:H_,fragmentShader:W_}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new Re;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Fe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kr;let p=this.type;this.render=function(w,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Mp&&(me("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=kr);let L=n.getRenderTarget(),C=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),G=n.state;G.setBlending(zs),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let P=p!==this.type;P&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(V=>V.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,V=w.length;O<V;O++){let Y=w[O],H=Y.shadow;if(H===void 0){me("WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let et=H.getFrameExtents();s.multiply(et),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,H.mapSize.y=r.y));let Z=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Z,H.map===null||P===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Oa){if(Y.isPointLight){me("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new _n(s.x,s.y,{format:ur,type:si,minFilter:ti,magFilter:ti,generateMipmaps:!1}),H.map.texture.name=Y.name+".shadowMap",H.map.depthTexture=new Fs(s.x,s.y,ui),H.map.depthTexture.name=Y.name+".shadowMapDepth",H.map.depthTexture.format=fs,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=yn,H.map.depthTexture.magFilter=yn}else Y.isPointLight?(H.map=new ml(s.x),H.map.depthTexture=new Do(s.x,Ji)):(H.map=new _n(s.x,s.y),H.map.depthTexture=new Fs(s.x,s.y,Ji)),H.map.depthTexture.name=Y.name+".shadowMap",H.map.depthTexture.format=fs,this.type===kr?(H.map.depthTexture.compareFunction=Z?Sd:wd,H.map.depthTexture.minFilter=ti,H.map.depthTexture.magFilter=ti):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=yn,H.map.depthTexture.magFilter=yn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let nt=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Y.isPointLight!==!0&&H.updateMatrices(Y,S);let gt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let lt=0;lt<nt;lt++){let Gt=H.getCamera(lt);if(Y.isPointLight){let j=H.camera,xt=H.matrix,Vt=Y.distance||j.far;Vt!==j.far&&(j.far=Vt,j.updateProjectionMatrix()),ul.setFromMatrixPosition(Y.matrixWorld),j.position.copy(ul),Fd.copy(j.position),Fd.add(X_[lt]),j.up.copy(q_[lt]),j.lookAt(Fd),j.updateMatrixWorld(),xt.makeTranslation(-ul.x,-ul.y,-ul.z),I0.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),H._frustum.setFromProjectionMatrix(I0,j.coordinateSystem,j.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,lt),n.clear();else{lt===0&&(n.setRenderTarget(H.map),n.clear());let j=H.getViewport(lt);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),G.viewport(a)}i=H.getFrustum(lt),M(v,S,Gt,Y,gt,this.type)}H.isPointLightShadow!==!0&&this.type===Oa&&x(H,S),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(L,C,B)};function x(w,v){let S=t.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new _n(s.x,s.y,{format:ur,type:si}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(v,null,S,f,y,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(v,null,S,u,y,null)}function _(w,v,S,L){let C=null,B=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(B!==void 0)C=B;else if(C=S.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let G=C.uuid,P=v.uuid,O=c[G];O===void 0&&(O={},c[G]=O);let V=O[P];V===void 0&&(V=C.clone(),O[P]=V,v.addEventListener("dispose",A)),C=V}if(C.visible=v.visible,C.wireframe=v.wireframe,L===Oa?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:d[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let G=n.properties.get(C);G.light=S}return C}function M(w,v,S,L,C,B){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&B===Oa)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let O=t.update(w),V=w.material;if(Array.isArray(V)){let Y=O.groups;for(let H=0,et=Y.length;H<et;H++){let Z=Y[H],nt=V[Z.materialIndex];if(nt&&nt.visible){let gt=_(w,nt,L,B);w.onBeforeShadow(n,w,v,S,O,gt,Z),n.renderBufferDirect(S,null,O,gt,w,Z),w.onAfterShadow(n,w,v,S,O,gt,Z)}}}else if(V.visible){let Y=_(w,V,L,B);w.onBeforeShadow(n,w,v,S,O,Y,null),n.renderBufferDirect(S,null,O,Y,w,null),w.onAfterShadow(n,w,v,S,O,Y,null)}}let P=w.children;for(let O=0,V=P.length;O<V;O++)M(P[O],v,S,L,C,B)}function A(w){w.target.removeEventListener("dispose",A);for(let S in c){let L=c[S],C=w.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function $_(n,t){function e(){let F=!1,st=new fn,ut=null,it=new fn(0,0,0,0);return{setMask:function(Et){ut!==Et&&!F&&(n.colorMask(Et,Et,Et,Et),ut=Et)},setLocked:function(Et){F=Et},setClear:function(Et,Nt,ue,pt,ye){ye===!0&&(Et*=pt,Nt*=pt,ue*=pt),st.set(Et,Nt,ue,pt),it.equals(st)===!1&&(n.clearColor(Et,Nt,ue,pt),it.copy(st))},reset:function(){F=!1,ut=null,it.set(-1,0,0,0)}}}function i(){let F=!1,st=!1,ut=null,it=null,Et=null;return{setReversed:function(Nt){if(st!==Nt){let ue=t.get("EXT_clip_control");Nt?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),st=Nt;let pt=Et;Et=null,this.setClear(pt)}},getReversed:function(){return st},setTest:function(Nt){Nt?Mt(n.DEPTH_TEST):Yt(n.DEPTH_TEST)},setMask:function(Nt){ut!==Nt&&!F&&(n.depthMask(Nt),ut=Nt)},setFunc:function(Nt){if(st&&(Nt=e0[Nt]),it!==Nt){switch(Nt){case gc:n.depthFunc(n.NEVER);break;case xc:n.depthFunc(n.ALWAYS);break;case vc:n.depthFunc(n.LESS);break;case wa:n.depthFunc(n.LEQUAL);break;case yc:n.depthFunc(n.EQUAL);break;case _c:n.depthFunc(n.GEQUAL);break;case Mc:n.depthFunc(n.GREATER);break;case wc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}it=Nt}},setLocked:function(Nt){F=Nt},setClear:function(Nt){Et!==Nt&&(Et=Nt,st&&(Nt=1-Nt),n.clearDepth(Nt))},reset:function(){F=!1,ut=null,it=null,Et=null,st=!1}}}function s(){let F=!1,st=null,ut=null,it=null,Et=null,Nt=null,ue=null,pt=null,ye=null;return{setTest:function(ee){F||(ee?Mt(n.STENCIL_TEST):Yt(n.STENCIL_TEST))},setMask:function(ee){st!==ee&&!F&&(n.stencilMask(ee),st=ee)},setFunc:function(ee,Lt,Ce){(ut!==ee||it!==Lt||Et!==Ce)&&(n.stencilFunc(ee,Lt,Ce),ut=ee,it=Lt,Et=Ce)},setOp:function(ee,Lt,Ce){(Nt!==ee||ue!==Lt||pt!==Ce)&&(n.stencilOp(ee,Lt,Ce),Nt=ee,ue=Lt,pt=Ce)},setLocked:function(ee){F=ee},setClear:function(ee){ye!==ee&&(n.clearStencil(ee),ye=ee)},reset:function(){F=!1,st=null,ut=null,it=null,Et=null,Nt=null,ue=null,pt=null,ye=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,g=[],y=null,m=!1,p=null,x=null,_=null,M=null,A=null,w=null,v=null,S=new $t(0,0,0),L=0,C=!1,B=null,G=null,P=null,O=null,V=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,et=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(Z)[1]),H=et>=1):Z.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),H=et>=2);let nt=null,gt={},lt=n.getParameter(n.SCISSOR_BOX),Gt=n.getParameter(n.VIEWPORT),j=new fn().fromArray(lt),xt=new fn().fromArray(Gt);function Vt(F,st,ut,it){let Et=new Uint8Array(4),Nt=n.createTexture();n.bindTexture(F,Nt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ue=0;ue<ut;ue++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(st,0,n.RGBA,1,1,it,0,n.RGBA,n.UNSIGNED_BYTE,Et):n.texImage2D(st+ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Et);return Nt}let se={};se[n.TEXTURE_2D]=Vt(n.TEXTURE_2D,n.TEXTURE_2D,1),se[n.TEXTURE_CUBE_MAP]=Vt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[n.TEXTURE_2D_ARRAY]=Vt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),se[n.TEXTURE_3D]=Vt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(n.DEPTH_TEST),a.setFunc(wa),It(!1),At(hd),Mt(n.CULL_FACE),vt(zs);function Mt(F){h[F]!==!0&&(n.enable(F),h[F]=!0)}function Yt(F){h[F]!==!1&&(n.disable(F),h[F]=!1)}function qe(F,st){return F===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===st&&f[n.READ_FRAMEBUFFER]===st?!1:(n.bindFramebuffer(n.FRAMEBUFFER,st),f[n.DRAW_FRAMEBUFFER]=st,f[n.READ_FRAMEBUFFER]=st,!0):f[F]===st?!1:(n.bindFramebuffer(F,st),f[F]=st,!0)}function re(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),f[F]||null}function ie(F,st){let ut=g,it=!1;if(F){ut=u.get(st),ut===void 0&&(ut=[],u.set(st,ut));let Et=F.textures;if(ut.length!==Et.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let Nt=0,ue=Et.length;Nt<ue;Nt++)ut[Nt]=n.COLOR_ATTACHMENT0+Nt;ut.length=Et.length,it=!0}}else ut[0]!==n.BACK&&(ut[0]=n.BACK,it=!0);it&&n.drawBuffers(ut)}function ze(F){return y!==F?(n.useProgram(F),y=F,!0):!1}let ht={[Gr]:n.FUNC_ADD,[Sp]:n.FUNC_SUBTRACT,[bp]:n.FUNC_REVERSE_SUBTRACT};ht[Tp]=n.MIN,ht[Ap]=n.MAX;let Tt={[Ep]:n.ZERO,[Cp]:n.ONE,[Rp]:n.SRC_COLOR,[ud]:n.SRC_ALPHA,[Up]:n.SRC_ALPHA_SATURATE,[Dp]:n.DST_COLOR,[Ip]:n.DST_ALPHA,[Pp]:n.ONE_MINUS_SRC_COLOR,[pd]:n.ONE_MINUS_SRC_ALPHA,[Np]:n.ONE_MINUS_DST_COLOR,[Lp]:n.ONE_MINUS_DST_ALPHA,[Fp]:n.CONSTANT_COLOR,[Op]:n.ONE_MINUS_CONSTANT_COLOR,[Bp]:n.CONSTANT_ALPHA,[kp]:n.ONE_MINUS_CONSTANT_ALPHA};function vt(F,st,ut,it,Et,Nt,ue,pt,ye,ee){if(F===zs){m===!0&&(Yt(n.BLEND),m=!1);return}if(m===!1&&(Mt(n.BLEND),m=!0),F!==wp){if(F!==p||ee!==C){if((x!==Gr||A!==Gr)&&(n.blendEquation(n.FUNC_ADD),x=Gr,A=Gr),ee)switch(F){case Ba:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zr:n.blendFunc(n.ONE,n.ONE);break;case fd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:xe("WebGLState: Invalid blending: ",F);break}else switch(F){case Ba:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case fd:xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dd:xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xe("WebGLState: Invalid blending: ",F);break}_=null,M=null,w=null,v=null,S.set(0,0,0),L=0,p=F,C=ee}return}Et=Et||st,Nt=Nt||ut,ue=ue||it,(st!==x||Et!==A)&&(n.blendEquationSeparate(ht[st],ht[Et]),x=st,A=Et),(ut!==_||it!==M||Nt!==w||ue!==v)&&(n.blendFuncSeparate(Tt[ut],Tt[it],Tt[Nt],Tt[ue]),_=ut,M=it,w=Nt,v=ue),(pt.equals(S)===!1||ye!==L)&&(n.blendColor(pt.r,pt.g,pt.b,ye),S.copy(pt),L=ye),p=F,C=!1}function Wt(F,st){F.side===On?Yt(n.CULL_FACE):Mt(n.CULL_FACE);let ut=F.side===ii;st&&(ut=!ut),It(ut),F.blending===Ba&&F.transparent===!1?vt(zs):vt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let it=F.stencilWrite;o.setTest(it),it&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Le(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Mt(n.SAMPLE_ALPHA_TO_COVERAGE):Yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function It(F){B!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),B=F)}function At(F){F!==yp?(Mt(n.CULL_FACE),F!==G&&(F===hd?n.cullFace(n.BACK):F===_p?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Yt(n.CULL_FACE),G=F}function Jt(F){F!==P&&(H&&n.lineWidth(F),P=F)}function Le(F,st,ut){F?(Mt(n.POLYGON_OFFSET_FILL),(O!==st||V!==ut)&&(O=st,V=ut,a.getReversed()&&(st=-st,ut=-ut),n.polygonOffset(st,ut))):Yt(n.POLYGON_OFFSET_FILL)}function Se(F){F?Mt(n.SCISSOR_TEST):Yt(n.SCISSOR_TEST)}function Xe(F){F===void 0&&(F=n.TEXTURE0+Y-1),nt!==F&&(n.activeTexture(F),nt=F)}function k(F,st,ut){ut===void 0&&(nt===null?ut=n.TEXTURE0+Y-1:ut=nt);let it=gt[ut];it===void 0&&(it={type:void 0,texture:void 0},gt[ut]=it),(it.type!==F||it.texture!==st)&&(nt!==ut&&(n.activeTexture(ut),nt=ut),n.bindTexture(F,st||se[F]),it.type=F,it.texture=st)}function un(){let F=gt[nt];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function De(){try{n.compressedTexImage2D(...arguments)}catch(F){xe("WebGLState:",F)}}function en(){try{n.compressedTexImage3D(...arguments)}catch(F){xe("WebGLState:",F)}}function W(){try{n.texSubImage2D(...arguments)}catch(F){xe("WebGLState:",F)}}function mn(){try{n.texSubImage3D(...arguments)}catch(F){xe("WebGLState:",F)}}function ce(){try{n.compressedTexSubImage2D(...arguments)}catch(F){xe("WebGLState:",F)}}function ge(){try{n.compressedTexSubImage3D(...arguments)}catch(F){xe("WebGLState:",F)}}function R(){try{n.texStorage2D(...arguments)}catch(F){xe("WebGLState:",F)}}function b(){try{n.texStorage3D(...arguments)}catch(F){xe("WebGLState:",F)}}function X(){try{n.texImage2D(...arguments)}catch(F){xe("WebGLState:",F)}}function dt(){try{n.texImage3D(...arguments)}catch(F){xe("WebGLState:",F)}}function ft(F){return d[F]!==void 0?d[F]:n.getParameter(F)}function wt(F,st){d[F]!==st&&(n.pixelStorei(F,st),d[F]=st)}function yt(F){j.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),j.copy(F))}function at(F){xt.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),xt.copy(F))}function rt(F,st){let ut=c.get(st);ut===void 0&&(ut=new WeakMap,c.set(st,ut));let it=ut.get(F);it===void 0&&(it=n.getUniformBlockIndex(st,F.name),n.uniformBlockBinding(st,it,it),ut.set(F,it))}function _t(F,st,ut){let Et=c.get(st).get(F);l[Et]!==ut&&(n.bindBufferBase(n.UNIFORM_BUFFER,Et,ut),l[Et]=ut)}function Ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},nt=null,gt={},f={},l={},u=new WeakMap,g=[],y=null,m=!1,p=null,x=null,_=null,M=null,A=null,w=null,v=null,S=new $t(0,0,0),L=0,C=!1,B=null,G=null,P=null,O=null,V=null,j.set(0,0,n.canvas.width,n.canvas.height),xt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:Yt,bindFramebuffer:qe,getBoundFramebuffer:re,drawBuffers:ie,useProgram:ze,setBlending:vt,setMaterial:Wt,setFlipSided:It,setCullFace:At,setLineWidth:Jt,setPolygonOffset:Le,setScissorTest:Se,activeTexture:Xe,bindTexture:k,unbindTexture:un,compressedTexImage2D:De,compressedTexImage3D:en,texImage2D:X,texImage3D:dt,pixelStorei:wt,getParameter:ft,updateUBOMapping:rt,uniformBlockBinding:_t,texStorage2D:R,texStorage3D:b,texSubImage2D:W,texSubImage3D:mn,compressedTexSubImage2D:ce,compressedTexSubImage3D:ge,scissor:yt,viewport:at,reset:Ot}}function Z_(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,d=new Set,f,u=new WeakMap,g=new Set,y=new FinalizationRegistry(R=>g.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,b){return m?new OffscreenCanvas(R,b):So("canvas")}function x(R,b,X){let dt=1,ft=ge(R);if((ft.width>X||ft.height>X)&&(dt=X/Math.max(ft.width,ft.height)),dt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let wt=Math.floor(dt*ft.width),yt=Math.floor(dt*ft.height);f===void 0&&(f=p(wt,yt));let at=b?p(wt,yt):f;return at.width=wt,at.height=yt,at.getContext("2d").drawImage(R,0,0,wt,yt),me("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+wt+"x"+yt+")."),at}else return"data"in R&&me("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),R;return R}function _(R){return R.type===ui&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){n.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(R,b,X,dt,ft,wt=!1){if(R!==null){if(n[R]!==void 0)return n[R];me("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let yt;dt&&(yt=t.get("EXT_texture_norm16"),yt||me("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=b;if(b===n.RED&&(X===n.FLOAT&&(at=n.R32F),X===n.HALF_FLOAT&&(at=n.R16F),X===n.UNSIGNED_BYTE&&(at=n.R8),X===n.UNSIGNED_SHORT&&yt&&(at=yt.R16_EXT),X===n.SHORT&&yt&&(at=yt.R16_SNORM_EXT)),b===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(at=n.R8UI),X===n.UNSIGNED_SHORT&&(at=n.R16UI),X===n.UNSIGNED_INT&&(at=n.R32UI),X===n.BYTE&&(at=n.R8I),X===n.SHORT&&(at=n.R16I),X===n.INT&&(at=n.R32I)),b===n.RG&&(X===n.FLOAT&&(at=n.RG32F),X===n.HALF_FLOAT&&(at=n.RG16F),X===n.UNSIGNED_BYTE&&(at=n.RG8),X===n.UNSIGNED_SHORT&&yt&&(at=yt.RG16_EXT),X===n.SHORT&&yt&&(at=yt.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(at=n.RG8UI),X===n.UNSIGNED_SHORT&&(at=n.RG16UI),X===n.UNSIGNED_INT&&(at=n.RG32UI),X===n.BYTE&&(at=n.RG8I),X===n.SHORT&&(at=n.RG16I),X===n.INT&&(at=n.RG32I)),b===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(at=n.RGB8UI),X===n.UNSIGNED_SHORT&&(at=n.RGB16UI),X===n.UNSIGNED_INT&&(at=n.RGB32UI),X===n.BYTE&&(at=n.RGB8I),X===n.SHORT&&(at=n.RGB16I),X===n.INT&&(at=n.RGB32I)),b===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(at=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(at=n.RGBA16UI),X===n.UNSIGNED_INT&&(at=n.RGBA32UI),X===n.BYTE&&(at=n.RGBA8I),X===n.SHORT&&(at=n.RGBA16I),X===n.INT&&(at=n.RGBA32I)),b===n.RGB&&(X===n.UNSIGNED_SHORT&&yt&&(at=yt.RGB16_EXT),X===n.SHORT&&yt&&(at=yt.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(at=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(at=n.R11F_G11F_B10F)),b===n.RGBA){let rt=wt?wo:Ge.getTransfer(ft);X===n.FLOAT&&(at=n.RGBA32F),X===n.HALF_FLOAT&&(at=n.RGBA16F),X===n.UNSIGNED_BYTE&&(at=rt===Ke?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&yt&&(at=yt.RGBA16_EXT),X===n.SHORT&&yt&&(at=yt.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(at=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(at=n.RGB5_A1)}return(at===n.R16F||at===n.R32F||at===n.RG16F||at===n.RG32F||at===n.RGBA16F||at===n.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function v(R,b){let X;return R?b===null||b===Ji||b===Wr?X=n.DEPTH24_STENCIL8:b===ui?X=n.DEPTH32F_STENCIL8:b===ka&&(X=n.DEPTH24_STENCIL8,me("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ji||b===Wr?X=n.DEPTH_COMPONENT24:b===ui?X=n.DEPTH_COMPONENT32F:b===ka&&(X=n.DEPTH_COMPONENT16),X}function S(R,b){return _(R)===!0||R.isFramebufferTexture&&R.minFilter!==yn&&R.minFilter!==ti?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function L(R){let b=new WeakRef(R);i.get(R).__ref=b,g.add(b),y.register(R,b,b)}function C(R){let b=i.get(R).__ref;b!==void 0&&(g.delete(b),y.unregister(b))}function B(R){P(R.target)}function G(R){O(R.target)}function P(R){R.removeEventListener("dispose",B),C(R),Y(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function O(R){R.removeEventListener("dispose",G),C(R),et(R)}function V(){for(let R of g){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?O(b):P(b))}g.clear(),d.clear()}function Y(R){let b=i.get(R);if(b.__webglInit===void 0)return;let X=R.source,dt=u.get(X);if(dt){let ft=dt[b.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&H(R),Object.keys(dt).length===0&&u.delete(X)}i.remove(R)}function H(R){let b=i.get(R);n.deleteTexture(b.__webglTexture);let X=R.source,dt=u.get(X);delete dt[b.__cacheKey],a.memory.textures--}function et(R){let b=i.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let X=R.depthTexture;if(X&&X.renderTarget===R&&P(X),R.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(b.__webglFramebuffer[ft]))for(let wt=0;wt<b.__webglFramebuffer[ft].length;wt++)n.deleteFramebuffer(b.__webglFramebuffer[ft][wt]);else n.deleteFramebuffer(b.__webglFramebuffer[ft]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[ft])}else{if(Array.isArray(b.__webglFramebuffer))for(let ft=0;ft<b.__webglFramebuffer.length;ft++)n.deleteFramebuffer(b.__webglFramebuffer[ft]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ft=0;ft<b.__webglColorRenderbuffer.length;ft++)b.__webglColorRenderbuffer[ft]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[ft]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let dt=R.textures;for(let ft=0,wt=dt.length;ft<wt;ft++){let yt=i.get(dt[ft]);yt.__webglTexture&&(n.deleteTexture(yt.__webglTexture),a.memory.textures--),i.remove(dt[ft])}i.remove(R)}let Z=0;function nt(){Z=0}function gt(){return Z}function lt(R){Z=R}function Gt(){let R=Z;return R>=s.maxTextures&&me("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,R}function j(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function xt(R,b){let X=i.get(R);if(R.isVideoTexture&&mn(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){let dt=R.image;if(dt===null)me("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)me("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(X,R,b);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+b)}function Vt(R,b){let X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){vt(X,R,b);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+b)}function se(R,b){let X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){vt(X,R,b);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+b)}function Mt(R,b){let X=i.get(R);if(R.version>0&&X.__version!==R.version){Wt(X,R,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+b)}let Yt={[Sc]:n.REPEAT,[cs]:n.CLAMP_TO_EDGE,[bc]:n.MIRRORED_REPEAT},qe={[yn]:n.NEAREST,[Jc]:n.NEAREST_MIPMAP_NEAREST,[xd]:n.NEAREST_MIPMAP_LINEAR,[ti]:n.LINEAR,[Vp]:n.LINEAR_MIPMAP_NEAREST,[Hr]:n.LINEAR_MIPMAP_LINEAR},re={[qp]:n.NEVER,[bd]:n.ALWAYS,[Yp]:n.LESS,[wd]:n.LEQUAL,[$p]:n.EQUAL,[Sd]:n.GEQUAL,[Zp]:n.GREATER,[Kp]:n.NOTEQUAL};function ie(R,b){let X=b.magFilter,dt=b.minFilter;if(b.type===ui&&b.format!==fs&&b.format!==vs&&t.has("OES_texture_float_linear")===!1&&((X!==yn||dt!==yn&&dt!==Jc)&&hs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=yn,dt=dt!==yn&&dt!==ti&&b.mipmaps.length>0?Jc:yn),n.texParameteri(R,n.TEXTURE_WRAP_S,Yt[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Yt[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Yt[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,qe[X]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,qe[dt]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,re[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===yn||b.minFilter!==xd&&b.minFilter!==Hr||b.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ze(R,b){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",B),L(b));let dt=b.source,ft=u.get(dt);ft===void 0&&(ft={},u.set(dt,ft));let wt=j(b);if(wt!==R.__cacheKey){ft[wt]===void 0&&(ft[wt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ft[wt].usedTimes++;let yt=ft[R.__cacheKey];yt!==void 0&&(ft[R.__cacheKey].usedTimes--,yt.usedTimes===0&&H(b)),R.__cacheKey=wt,R.__webglTexture=ft[wt].texture}return X}function ht(R,b,X){return Math.floor(Math.floor(R/X)/b)}function Tt(R,b,X,dt){let wt=R.updateRanges;if(wt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,X,dt,b.data);else{wt.sort((Ot,F)=>Ot.start-F.start);let yt=0;for(let Ot=1;Ot<wt.length;Ot++){let F=wt[yt],st=wt[Ot],ut=F.start+F.count,it=ht(st.start,b.width,4),Et=ht(F.start,b.width,4);st.start<=ut+1&&it===Et&&ht(st.start+st.count-1,b.width,4)===it?F.count=Math.max(F.count,st.start+st.count-F.start):(++yt,wt[yt]=st)}wt.length=yt+1;let at=e.getParameter(n.UNPACK_ROW_LENGTH),rt=e.getParameter(n.UNPACK_SKIP_PIXELS),_t=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Ot=0,F=wt.length;Ot<F;Ot++){let st=wt[Ot],ut=Math.floor(st.start/4),it=Math.ceil(st.count/4),Et=ut%b.width,Nt=Math.floor(ut/b.width),ue=it,pt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(n.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(n.TEXTURE_2D,0,Et,Nt,ue,pt,X,dt,b.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,at),e.pixelStorei(n.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(n.UNPACK_SKIP_ROWS,_t)}}function vt(R,b,X){let dt=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(dt=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(dt=n.TEXTURE_3D);let ft=ze(R,b),wt=b.source;e.bindTexture(dt,R.__webglTexture,n.TEXTURE0+X);let yt=i.get(wt);if(wt.version!==yt.__version||ft===!0){if(e.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let pt=Ge.getPrimaries(Ge.workingColorSpace),ye=b.colorSpace===Vs?null:Ge.getPrimaries(b.colorSpace),ee=b.colorSpace===Vs||pt===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee)}e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let rt=x(b.image,!1,s.maxTextureSize);rt=ce(b,rt);let _t=r.convert(b.format,b.colorSpace),Ot=r.convert(b.type),F=w(b.internalFormat,_t,Ot,b.normalized,b.colorSpace,b.isVideoTexture);ie(dt,b);let st,ut=b.mipmaps,it=b.isVideoTexture!==!0,Et=yt.__version===void 0||ft===!0,Nt=wt.dataReady,ue=S(b,rt);if(b.isDepthTexture)F=v(b.format===vs,b.type),Et&&(it?e.texStorage2D(n.TEXTURE_2D,1,F,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,F,rt.width,rt.height,0,_t,Ot,null));else if(b.isDataTexture)if(ut.length>0){it&&Et&&e.texStorage2D(n.TEXTURE_2D,ue,F,ut[0].width,ut[0].height);for(let pt=0,ye=ut.length;pt<ye;pt++)st=ut[pt],it?Nt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,st.width,st.height,_t,Ot,st.data):e.texImage2D(n.TEXTURE_2D,pt,F,st.width,st.height,0,_t,Ot,st.data);b.generateMipmaps=!1}else it?(Et&&e.texStorage2D(n.TEXTURE_2D,ue,F,rt.width,rt.height),Nt&&Tt(b,rt,_t,Ot)):e.texImage2D(n.TEXTURE_2D,0,F,rt.width,rt.height,0,_t,Ot,rt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){it&&Et&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ue,F,ut[0].width,ut[0].height,rt.depth);for(let pt=0,ye=ut.length;pt<ye;pt++)if(st=ut[pt],b.format!==Qi)if(_t!==null)if(it){if(Nt)if(b.layerUpdates.size>0){let ee=Nd(st.width,st.height,b.format,b.type);for(let Lt of b.layerUpdates){let Ce=st.data.subarray(Lt*ee/st.data.BYTES_PER_ELEMENT,(Lt+1)*ee/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,Lt,st.width,st.height,1,_t,Ce)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,st.width,st.height,rt.depth,_t,st.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pt,F,st.width,st.height,rt.depth,0,st.data,0,0);else me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?Nt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,pt,0,0,0,st.width,st.height,rt.depth,_t,Ot,st.data):e.texImage3D(n.TEXTURE_2D_ARRAY,pt,F,st.width,st.height,rt.depth,0,_t,Ot,st.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{it&&Et&&e.texStorage2D(n.TEXTURE_2D,ue,F,ut[0].width,ut[0].height);for(let pt=0,ye=ut.length;pt<ye;pt++)st=ut[pt],b.format!==Qi?_t!==null?it?Nt&&e.compressedTexSubImage2D(n.TEXTURE_2D,pt,0,0,st.width,st.height,_t,st.data):e.compressedTexImage2D(n.TEXTURE_2D,pt,F,st.width,st.height,0,st.data):me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?Nt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,st.width,st.height,_t,Ot,st.data):e.texImage2D(n.TEXTURE_2D,pt,F,st.width,st.height,0,_t,Ot,st.data)}else if(b.isDataArrayTexture)if(it){if(Et&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ue,F,rt.width,rt.height,rt.depth),Nt)if(b.layerUpdates.size>0){let pt=Nd(rt.width,rt.height,b.format,b.type);for(let ye of b.layerUpdates){let ee=rt.data.subarray(ye*pt/rt.data.BYTES_PER_ELEMENT,(ye+1)*pt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ye,rt.width,rt.height,1,_t,Ot,ee)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,_t,Ot,rt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,F,rt.width,rt.height,rt.depth,0,_t,Ot,rt.data);else if(b.isData3DTexture)it?(Et&&e.texStorage3D(n.TEXTURE_3D,ue,F,rt.width,rt.height,rt.depth),Nt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,_t,Ot,rt.data)):e.texImage3D(n.TEXTURE_3D,0,F,rt.width,rt.height,rt.depth,0,_t,Ot,rt.data);else if(b.isFramebufferTexture){if(Et)if(it)e.texStorage2D(n.TEXTURE_2D,ue,F,rt.width,rt.height);else{let pt=rt.width,ye=rt.height;for(let ee=0;ee<ue;ee++)e.texImage2D(n.TEXTURE_2D,ee,F,pt,ye,0,_t,Ot,null),pt>>=1,ye>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let pt=n.canvas;if(pt.getAttribute("content")!=="drawable"&&pt.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==pt){pt.appendChild(rt),d.add(b),pt.onpaint=Ce=>{let xn=Ce.changedElements;for(let Si of d)xn.includes(Si.image)&&(Si.needsUpdate=!0)},pt.requestPaint();return}let ye;try{ye=pt.getElementImageDefaultSize(rt)}catch(Ce){if(Ce.name!=="InvalidStateError")throw Ce;pt.requestPaint();return}let ee=Math.ceil(ye.width),Lt=Math.ceil(ye.height);if(ee===0||Lt===0)return;(Et||R.__width!==ee||R.__height!==Lt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ee,Lt,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=ee,R.__height=Lt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,rt,{width:ee,height:Lt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ut.length>0){if(it&&Et){let pt=ge(ut[0]);e.texStorage2D(n.TEXTURE_2D,ue,F,pt.width,pt.height)}for(let pt=0,ye=ut.length;pt<ye;pt++)st=ut[pt],it?Nt&&e.texSubImage2D(n.TEXTURE_2D,pt,0,0,_t,Ot,st):e.texImage2D(n.TEXTURE_2D,pt,F,_t,Ot,st);b.generateMipmaps=!1}else if(it){if(Et){let pt=ge(rt);e.texStorage2D(n.TEXTURE_2D,ue,F,pt.width,pt.height)}Nt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,Ot,rt)}else e.texImage2D(n.TEXTURE_2D,0,F,_t,Ot,rt);_(b)&&b.mipmapsAutoUpdate===!0&&M(dt),yt.__version=wt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Wt(R,b,X){if(b.image.length!==6)return;let dt=ze(R,b),ft=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+X);let wt=i.get(ft);if(ft.version!==wt.__version||dt===!0){e.activeTexture(n.TEXTURE0+X);let yt=Ge.getPrimaries(Ge.workingColorSpace),at=b.colorSpace===Vs?null:Ge.getPrimaries(b.colorSpace),rt=b.colorSpace===Vs||yt===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let _t=b.isCompressedTexture||b.image[0].isCompressedTexture,Ot=b.image[0]&&b.image[0].isDataTexture,F=[];for(let Lt=0;Lt<6;Lt++)!_t&&!Ot?F[Lt]=x(b.image[Lt],!0,s.maxCubemapSize):F[Lt]=Ot?b.image[Lt].image:b.image[Lt],F[Lt]=ce(b,F[Lt]);let st=F[0],ut=r.convert(b.format,b.colorSpace),it=r.convert(b.type),Et=w(b.internalFormat,ut,it,b.normalized,b.colorSpace),Nt=b.isVideoTexture!==!0,ue=wt.__version===void 0||dt===!0,pt=ft.dataReady,ye=S(b,st);ie(n.TEXTURE_CUBE_MAP,b);let ee;if(b.isDepthTexture){if(Et=v(b.format===vs,b.type),ue)if(Nt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Et,st.width,st.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Et,st.width,st.height,0,ut,it,null)}else if(_t){Nt&&ue&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ye,Et,st.width,st.height);for(let Lt=0;Lt<6;Lt++){ee=F[Lt].mipmaps;for(let Ce=0;Ce<ee.length;Ce++){let xn=ee[Ce];b.format!==Qi?ut!==null?Nt?pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Ce,0,0,xn.width,xn.height,ut,xn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Ce,Et,xn.width,xn.height,0,xn.data):me("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Ce,0,0,xn.width,xn.height,ut,it,xn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Ce,Et,xn.width,xn.height,0,ut,it,xn.data)}}}else{if(ee=b.mipmaps,Nt&&ue){ee.length>0&&ye++;let Lt=ge(F[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ye,Et,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(Ot){Nt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,F[Lt].width,F[Lt].height,ut,it,F[Lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Et,F[Lt].width,F[Lt].height,0,ut,it,F[Lt].data);for(let Ce=0;Ce<ee.length;Ce++){let Si=ee[Ce].image[Lt].image;Nt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Ce+1,0,0,Si.width,Si.height,ut,it,Si.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Ce+1,Et,Si.width,Si.height,0,ut,it,Si.data)}}else{Nt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,ut,it,F[Lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Et,ut,it,F[Lt]);for(let Ce=0;Ce<ee.length;Ce++){let xn=ee[Ce];Nt?pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Ce+1,0,0,ut,it,xn.image[Lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Ce+1,Et,ut,it,xn.image[Lt])}}}_(b)&&b.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),wt.__version=ft.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function It(R,b,X,dt,ft,wt){let yt=r.convert(X.format,X.colorSpace),at=r.convert(X.type),rt=w(X.internalFormat,yt,at,X.normalized,X.colorSpace),_t=i.get(b),Ot=i.get(X);if(Ot.__renderTarget=b,!_t.__hasExternalTextures){let F=Math.max(1,b.width>>wt),st=Math.max(1,b.height>>wt);ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?e.texImage3D(ft,wt,rt,F,st,b.depth,0,yt,at,null):e.texImage2D(ft,wt,rt,F,st,0,yt,at,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),W(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,ft,Ot.__webglTexture,0,en(b)):(ft===n.TEXTURE_2D||ft>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,dt,ft,Ot.__webglTexture,wt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function At(R,b,X){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){let dt=b.depthTexture,ft=dt&&dt.isDepthTexture?dt.type:null,wt=v(b.stencilBuffer,ft),yt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;W(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,en(b),wt,b.width,b.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,en(b),wt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,wt,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,R)}else{let dt=b.textures;for(let ft=0;ft<dt.length;ft++){let wt=dt[ft],yt=r.convert(wt.format,wt.colorSpace),at=r.convert(wt.type),rt=w(wt.internalFormat,yt,at,wt.normalized,wt.colorSpace);W(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,en(b),rt,b.width,b.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,en(b),rt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,rt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Jt(R,b,X){let dt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=i.get(b.depthTexture);ft.__renderTarget=b;let wt=dt?b.depthTexture.image[0]:b.depthTexture.image;(!ft.__webglTexture||wt.width!==b.width||wt.height!==b.height)&&(wt.width=b.width,wt.height=b.height,b.depthTexture.needsUpdate=!0),dt?Mt(b.depthTexture,0):xt(b.depthTexture,0);let yt=ft.__webglTexture,at=en(b),rt=dt?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,_t=b.depthTexture.format===vs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===fs)W(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,rt,yt,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,_t,rt,yt,0);else if(b.depthTexture.format===vs)W(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,rt,yt,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,_t,rt,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Le(R){let b=i.get(R),X=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let dt=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),dt){let ft=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,dt.removeEventListener("dispose",ft)};dt.addEventListener("dispose",ft),b.__depthDisposeCallback=ft}b.__boundDepthTexture=dt}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(X)for(let dt=0;dt<6;dt++)Jt(b.__webglFramebuffer[dt],R,dt);else R.texture.mipmaps.length>0?Jt(b.__webglFramebuffer[0],R,0):Jt(b.__webglFramebuffer,R,0);else if(X){b.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[dt]),b.__webglDepthbuffer[dt]===void 0)b.__webglDepthbuffer[dt]=n.createRenderbuffer(),At(b.__webglDepthbuffer[dt],R,!1);else{let ft=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=b.__webglDepthbuffer[dt];n.bindRenderbuffer(n.RENDERBUFFER,wt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,wt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),At(b.__webglDepthbuffer,R,!1);else{let ft=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,wt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,wt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(R,b,X){let dt=i.get(R);b!==void 0&&It(dt.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Le(R)}function Xe(R){let b=R.texture,X=i.get(R),dt=i.get(b);R.addEventListener("dispose",G),L(R);let ft=R.textures,wt=R.isWebGLCubeRenderTarget===!0,yt=ft.length>1;if(yt||(dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture()),dt.__version=b.version,a.memory.textures++),wt){X.__webglFramebuffer=[];for(let at=0;at<6;at++)if(b.mipmaps.length>0){X.__webglFramebuffer[at]=[];for(let rt=0;rt<b.mipmaps.length;rt++)X.__webglFramebuffer[at][rt]=n.createFramebuffer()}else X.__webglFramebuffer[at]=n.createFramebuffer()}else{if(b.mipmaps.length>0){X.__webglFramebuffer=[];for(let at=0;at<b.mipmaps.length;at++)X.__webglFramebuffer[at]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(yt)for(let at=0,rt=ft.length;at<rt;at++){let _t=i.get(ft[at]);_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&W(R)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let at=0;at<ft.length;at++){let rt=ft[at];X.__webglColorRenderbuffer[at]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[at]);let _t=r.convert(rt.format,rt.colorSpace),Ot=r.convert(rt.type),F=w(rt.internalFormat,_t,Ot,rt.normalized,rt.colorSpace,R.isXRRenderTarget===!0),st=en(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,st,F,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,X.__webglColorRenderbuffer[at])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),At(X.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(wt){e.bindTexture(n.TEXTURE_CUBE_MAP,dt.__webglTexture),ie(n.TEXTURE_CUBE_MAP,b);for(let at=0;at<6;at++)if(b.mipmaps.length>0)for(let rt=0;rt<b.mipmaps.length;rt++)It(X.__webglFramebuffer[at][rt],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,rt);else It(X.__webglFramebuffer[at],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);_(b)?M(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let at=0,rt=ft.length;at<rt;at++){let _t=ft[at],Ot=i.get(_t),F=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(F=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(F,Ot.__webglTexture),ie(F,_t),It(X.__webglFramebuffer,R,_t,n.COLOR_ATTACHMENT0+at,F,0),_(_t)&&M(F)}e.unbindTexture()}else{let at=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(at=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,dt.__webglTexture),ie(at,b),b.mipmaps.length>0)for(let rt=0;rt<b.mipmaps.length;rt++)It(X.__webglFramebuffer[rt],R,b,n.COLOR_ATTACHMENT0,at,rt);else It(X.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,at,0);_(b)?M(at):b.mipmaps.length>0&&n.texParameteri(at,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Le(R)}function k(R){let b=R.textures;for(let X=0,dt=b.length;X<dt;X++){let ft=b[X];if(_(ft)&&ft.mipmapsAutoUpdate===!0){let wt=A(R),yt=i.get(ft).__webglTexture;e.bindTexture(wt,yt),M(wt),e.unbindTexture()}}}let un=[];function De(R){if(R.samples>0){if(W(R)===!1){let b=R.textures,X=R.width,dt=R.height,ft=n.COLOR_BUFFER_BIT,wt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=i.get(R),at=b.length>1;if(at)for(let _t=0;_t<b.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let _t=0;_t<b.length;_t++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ft|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ft|=n.STENCIL_BUFFER_BIT)),at){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,yt.__webglColorRenderbuffer[_t]);let Ot=i.get(b[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ot,0)}n.blitFramebuffer(0,0,X,dt,0,0,X,dt,ft,n.NEAREST),l===!0&&(un.length=0,un.push(n.COLOR_ATTACHMENT0+_t),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&un.push(wt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,un))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),at)for(let _t=0;_t<b.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,yt.__webglColorRenderbuffer[_t]);let Ot=i.get(b[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,Ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function en(R){return Math.min(s.maxSamples,R.samples)}function W(R){let b=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function mn(R){let b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function ce(R,b){let X=R.colorSpace,dt=R.format,ft=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==Mo&&X!==Vs&&(Ge.getTransfer(X)===Ke?(dt!==Qi||ft!==mi)&&me("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xe("WebGLTextures: Unsupported texture color space:",X)),b}function ge(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=nt,this.getTextureUnits=gt,this.setTextureUnits=lt,this.setTexture2D=xt,this.setTexture2DArray=Vt,this.setTexture3D=se,this.setTextureCube=Mt,this.rebindTextures=Se,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=It,this.useMultisampledRTT=W,this.dispose=V}function K_(n,t){function e(i,s=Vs){let r,a=Ge.getTransfer(s);if(i===mi)return n.UNSIGNED_BYTE;if(i===th)return n.UNSIGNED_SHORT_4_4_4_4;if(i===eh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_d)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===vd)return n.BYTE;if(i===yd)return n.SHORT;if(i===ka)return n.UNSIGNED_SHORT;if(i===Qc)return n.INT;if(i===Ji)return n.UNSIGNED_INT;if(i===ui)return n.FLOAT;if(i===si)return n.HALF_FLOAT;if(i===Md)return n.ALPHA;if(i===rl)return n.RGB;if(i===Qi)return n.RGBA;if(i===fs)return n.DEPTH_COMPONENT;if(i===vs)return n.DEPTH_STENCIL;if(i===za)return n.RED;if(i===nh)return n.RED_INTEGER;if(i===ur)return n.RG;if(i===ih)return n.RG_INTEGER;if(i===sh)return n.RGBA_INTEGER;if(i===al||i===ol||i===ll||i===cl)if(a===Ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===al)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===al)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ol)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ll)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===cl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rh||i===ah||i===oh||i===lh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===rh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ah)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ch||i===hh||i===fh||i===dh||i===uh||i===hl||i===ph)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ch||i===hh)return a===Ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===fh)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===dh)return r.COMPRESSED_R11_EAC;if(i===uh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===hl)return r.COMPRESSED_RG11_EAC;if(i===ph)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===mh||i===gh||i===xh||i===vh||i===yh||i===_h||i===Mh||i===wh||i===Sh||i===bh||i===Th||i===Ah||i===Eh||i===Ch)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===mh)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gh)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xh)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vh)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yh)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_h)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mh)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wh)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sh)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bh)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Th)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ah)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Eh)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ch)return a===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rh||i===Ph||i===Ih)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Rh)return a===Ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ph)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Lh||i===Dh||i===fl||i===Nh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Lh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Dh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Wr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var j_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J_=`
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

}`,Wd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new No(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new je({vertexShader:j_,fragmentShader:J_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new gs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xd=class extends Ki{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,g=null,y=typeof XRWebGLBinding<"u",m=new Wd,p={},x=e.getContextAttributes(),_=null,M=null,A=[],w=[],v=new ct,S=null,L=null,C=new Wn;C.viewport=new fn;let B=new Wn;B.viewport=new fn;let G=[C,B],P=new jc,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let xt=A[j];return xt===void 0&&(xt=new Ca,A[j]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(j){let xt=A[j];return xt===void 0&&(xt=new Ca,A[j]=xt),xt.getGripSpace()},this.getHand=function(j){let xt=A[j];return xt===void 0&&(xt=new Ca,A[j]=xt),xt.getHandSpace()};function Y(j){let xt=w.indexOf(j.inputSource);if(xt===-1)return;let Vt=A[xt];Vt!==void 0&&(Vt.update(j.inputSource,j.frame,c||a),Vt.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",et);for(let j=0;j<A.length;j++){let xt=w[j];xt!==null&&(w[j]=null,A[j].disconnect(xt))}O=null,V=null,m.reset();for(let j in p)delete p[j];if(t.setRenderTarget(_),u=null,f=null,d=null,s=null,M=null,Gt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),L!==null){let j=L.camera;j.fov=L.fov,j.zoom=L.zoom,j.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&me("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&me("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",H),s.addEventListener("inputsourceschange",et),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Vt=null,se=null,Mt=null;x.depth&&(Mt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Vt=x.stencil?vs:fs,se=x.stencil?Wr:Ji);let Yt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new _n(f.textureWidth,f.textureHeight,{format:Qi,type:mi,depthTexture:new Fs(f.textureWidth,f.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,Vt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Vt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Vt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new _n(u.framebufferWidth,u.framebufferHeight,{format:Qi,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Gt.setContext(s),Gt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(j){for(let xt=0;xt<j.removed.length;xt++){let Vt=j.removed[xt],se=w.indexOf(Vt);se>=0&&(w[se]=null,A[se].disconnect(Vt))}for(let xt=0;xt<j.added.length;xt++){let Vt=j.added[xt],se=w.indexOf(Vt);if(se===-1){for(let Yt=0;Yt<A.length;Yt++)if(Yt>=w.length){w.push(Vt),se=Yt;break}else if(w[Yt]===null){w[Yt]=Vt,se=Yt;break}if(se===-1)break}let Mt=A[se];Mt&&Mt.connect(Vt)}}function Z(j,xt){xt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(xt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let xt=j.near,Vt=j.far;m.texture!==null&&(m.depthNear>0&&(xt=m.depthNear),m.depthFar>0&&(Vt=m.depthFar)),P.near=B.near=C.near=xt,P.far=B.far=C.far=Vt,(O!==P.near||V!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,V=P.far),P.layers.mask=j.layers.mask|6,C.layers.mask=P.layers.mask&-5,B.layers.mask=P.layers.mask&-3;let se=j.parent,Mt=P.cameras;Z(P,se);for(let Yt=0;Yt<Mt.length;Yt++)Z(Mt[Yt],se);P.projectionMatrix.copy(C.projectionMatrix),P.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&j.isPerspectiveCamera&&(L={camera:j,fov:j.fov,zoom:j.zoom}),nt(j,P,se)};function nt(j,xt,Vt){Vt===null?j.matrix.copy(xt.matrixWorld):(j.matrix.copy(Vt.matrixWorld),j.matrix.invert(),j.matrix.multiply(xt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(xt.projectionMatrix),j.projectionMatrixInverse.copy(xt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ta*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(j){return p[j]};let gt=null;function lt(j,xt){if(h=xt.getViewerPose(c||a),g=xt,h!==null){let Vt=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let se=!1;Vt.length!==P.cameras.length&&(P.cameras.length=0,se=!0);for(let re=0;re<Vt.length;re++){let ie=Vt[re],ze=null;if(u!==null)ze=u.getViewport(ie);else{let Tt=d.getViewSubImage(f,ie);ze=Tt.viewport,re===0&&(t.setRenderTargetTextures(M,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(M))}let ht=G[re];ht===void 0&&(ht=new Wn,ht.layers.enable(re),ht.viewport=new fn,G[re]=ht),ht.matrix.fromArray(ie.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(ie.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(ze.x,ze.y,ze.width,ze.height),re===0&&(P.matrix.copy(ht.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),se===!0&&P.cameras.push(ht)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let re=d.getDepthInformation(Vt[0]);re&&re.isValid&&re.texture&&m.init(re,s.renderState)}if(Mt&&Mt.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let re=0;re<Vt.length;re++){let ie=Vt[re].camera;if(ie){let ze=p[ie];ze||(ze=new No,p[ie]=ze);let ht=d.getCameraImage(ie);ze.sourceTexture=ht}}}}for(let Vt=0;Vt<A.length;Vt++){let se=w[Vt],Mt=A[Vt];se!==null&&Mt!==void 0&&Mt.update(se,xt,c||a)}gt&&gt(j,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),g=null}let Gt=new L0;Gt.setAnimationLoop(lt),this.setAnimationLoop=function(j){gt=j},this.dispose=function(){}}},Q_=new ke,V0=new _e;V0.set(-1,0,0,0,1,0,0,0,1);function t3(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Id(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,_,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ii&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ii&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p),_=x.envMap,M=x.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(V0),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,x){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ii&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function e3(n,t,e,i){let s={},r={};function a(x,_){let M=_.program;i.uniformBlockBinding(x,M,s[x.id])}function o(x,_){let M=s[x.id];M===void 0&&(g(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",m));let A=_.program;i.updateUBOMapping(x,A);let w=t.render.frame;r[x.id]!==w&&(c(x),r[x.id]=w)}function l(x){let _=n.createBuffer(),M=x.__size,A=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,M,A),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function c(x){let _=s[x.id],M=x.uniforms,A=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let w=0,v=M.length;w<v;w++){let S=M[w];if(Array.isArray(S))for(let L=0,C=S.length;L<C;L++)h(S[L],w,L,A);else h(S,w,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,_,M,A){if(f(x,_,M,A)===!0){let w=x.__offset,v=x.value;if(Array.isArray(v)){let S=0;for(let L=0;L<v.length;L++){let C=v[L],B=y(C,!0);d(C,x.__data,S),S+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,x.__data)}}function d(x,_,M){typeof x=="number"||typeof x=="boolean"?_[M]=x:x.isMatrix3?(_[M]=x.elements[0],_[M+1]=x.elements[1],_[M+2]=x.elements[2],_[M+3]=0,_[M+4]=x.elements[3],_[M+5]=x.elements[4],_[M+6]=x.elements[5],_[M+7]=0,_[M+8]=x.elements[6],_[M+9]=x.elements[7],_[M+10]=x.elements[8],_[M+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-M),M):x.toArray(_,M)}function f(x,_,M,A){let w=x.value,v=_+"_"+M;if(Array.isArray(w)){A[v]===void 0&&(A[v]=[]);let S=A[v],L=!1;for(let C=0;C<w.length;C++)u(w[C],S,C)===!0&&(L=!0);return L}return u(w,A,v)}function u(x,_,M){if(_[M]===void 0)return typeof x=="number"||typeof x=="boolean"?_[M]=x:ArrayBuffer.isView(x)?_[M]=x.slice():_[M]=x.clone(),!0;{let A=_[M];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return _[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function g(x){let _=x.uniforms,M=0,A=16;for(let v=0,S=_.length;v<S;v++){let L=Array.isArray(_[v])?_[v]:[_[v]];for(let C=0,B=L.length;C<B;C++){let G=L[C],P=Array.isArray(G.value)?G.value:[G.value],O=Array.isArray(_[v])||Array.isArray(G.value),V=M;for(let H=0,et=P.length;H<et;H++){let Z=P[H],nt=y(Z,O),gt=M%A,lt=gt%nt.boundary,Gt=gt+lt;M+=lt,Gt!==0&&A-Gt<nt.storage&&(M+=A-Gt),H===0&&(V=M),M+=nt.storage}let Y=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new Y((M-V)/Float32Array.BYTES_PER_ELEMENT),G.__offset=V}}let w=M%A;return w>0&&(M+=A-w),x.__size=M,x.__cache={},this}function y(x,_){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?me("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):me("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(x){let _=x.target;_.removeEventListener("dispose",m),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}var n3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ys=null;function i3(){return ys===null&&(ys=new Nr(n3,16,16,ur,si),ys.name="DFG_LUT",ys.minFilter=ti,ys.magFilter=ti,ys.wrapS=cs,ys.wrapT=cs,ys.generateMipmaps=!1,ys.needsUpdate=!0),ys}var Gh=class{constructor(t={}){let{canvas:e=Jp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=mi}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let y=u,m=new Set([sh,ih,nh]),p=new Set([mi,Ji,ka,Wr,th,eh]),x=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,w=null,v=[],S=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,B=!1,G=null,P=null,O=null,V=null;this._outputColorSpace=hi;let Y=0,H=0,et=null,Z=-1,nt=null,gt=new fn,lt=new fn,Gt=null,j=new $t(0),xt=0,Vt=e.width,se=e.height,Mt=1,Yt=null,qe=null,re=new fn(0,0,Vt,se),ie=new fn(0,0,Vt,se),ze=!1,ht=new sr,Tt=new Rc,vt=!1,Wt=!1,It=new ke,At=new I,Jt=new fn,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Xe(){return et===null?Mt:1}let k=i;function un(T,z){return e.getContext(T,z)}let De,en,W,mn,ce,ge,R,b,X,dt,ft,wt,yt,at,rt,_t,Ot,F,st,ut,it,Et,Nt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ye,!1),e.addEventListener("webglcontextrestored",ee,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),k===null){let z="webgl2";if(k=un(z,T),k===null)throw un(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(T){throw e.removeEventListener("webglcontextlost",ye,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),xe("WebGLRenderer: "+T.message),T}function ue(){De=new py(k),De.init(),it=new K_(k,De),en=new iy(k,De,t,it),W=new $_(k,De),en.reversedDepthBuffer&&f&&W.buffers.depth.setReversed(!0),P=k.createFramebuffer(),O=k.createFramebuffer(),V=k.createFramebuffer(),mn=new xy(k),ce=new N_,ge=new Z_(k,De,W,ce,en,it,mn),R=new uy(C),b=new g2(k),Et=new ey(k,b),X=new my(k,b,mn,Et),dt=new yy(k,X,b,Et,mn),F=new vy(k,en,ge),rt=new sy(ce),ft=new D_(C,R,De,en,Et,rt),wt=new t3(C,ce),yt=new F_,at=new V_(De),Ot=new ty(C,R,W,dt,g,l),_t=new Y_(C,dt,en),Nt=new e3(k,mn,en,W),st=new ny(k,De,mn),ut=new gy(k,De,mn),mn.programs=ft.programs,C.capabilities=en,C.extensions=De,C.properties=ce,C.renderLists=yt,C.shadowMap=_t,C.state=W,C.info=mn}y!==mi&&(L=new My(y,e.width,e.height,o,s,r));let pt=new Xd(C,k);this.xr=pt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=De.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=De.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(T){T===void 0||T===Mt||(Mt=T,this.setSize(Vt,se,!1))},this.getSize=function(T){return T.set(Vt,se)},this.setSize=function(T,z,J=!0){if(pt.isPresenting){me("WebGLRenderer: Can't change size while VR device is presenting.");return}Vt=T,se=z,e.width=Math.floor(T*Mt),e.height=Math.floor(z*Mt),J===!0&&(e.style.width=T+"px",e.style.height=z+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(Vt*Mt,se*Mt).floor()},this.setDrawingBufferSize=function(T,z,J){Vt=T,se=z,Mt=J,e.width=Math.floor(T*J),e.height=Math.floor(z*J),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,T,z)},this.setEffects=function(T){if(y===mi){xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let z=0;z<T.length;z++)if(T[z].isOutputPass===!0){me("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(gt)},this.getViewport=function(T){return T.copy(re)},this.setViewport=function(T,z,J,$){T.isVector4?re.set(T.x,T.y,T.z,T.w):re.set(T,z,J,$),W.viewport(gt.copy(re).multiplyScalar(Xe()).round())},this.getScissor=function(T){return T.copy(ie)},this.setScissor=function(T,z,J,$){T.isVector4?ie.set(T.x,T.y,T.z,T.w):ie.set(T,z,J,$),W.scissor(lt.copy(ie).multiplyScalar(Xe()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(T){W.setScissorTest(ze=T)},this.setOpaqueSort=function(T){Yt=T},this.setTransparentSort=function(T){qe=T},this.getClearColor=function(T){return T.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,J=!0){let $=0;if(T){let K=!1;if(et!==null){let Rt=et.texture.format;K=m.has(Rt)}if(K){let Rt=et.texture.type,Xt=p.has(Rt),Pt=Ot.getClearColor(),Bt=Ot.getClearAlpha(),ae=Pt.r,pe=Pt.g,Oe=Pt.b;Xt?(x[0]=ae,x[1]=pe,x[2]=Oe,x[3]=Bt,k.clearBufferuiv(k.COLOR,0,x)):(_[0]=ae,_[1]=pe,_[2]=Oe,_[3]=Bt,k.clearBufferiv(k.COLOR,0,_))}else $|=k.COLOR_BUFFER_BIT}z&&($|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&($|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&k.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),G=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ye,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),L!==null&&L.dispose(),Ot.dispose(),yt.dispose(),at.dispose(),ge.dispose(),ce.dispose(),R.dispose(),dt.dispose(),X.dispose(),Et.dispose(),Nt.dispose(),ft.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",pi),pt.removeEventListener("sessionend",Pl),as.stop()};function ye(T){T.preventDefault(),Ad("WebGLRenderer: Context Lost."),B=!0}function ee(){Ad("WebGLRenderer: Context Restored."),B=!1;let T=mn.autoReset,z=_t.enabled,J=_t.autoUpdate,$=_t.needsUpdate,K=_t.type;ue(),mn.autoReset=T,_t.enabled=z,_t.autoUpdate=J,_t.needsUpdate=$,_t.type=K}function Lt(T){xe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ce(T){let z=T.target;z.removeEventListener("dispose",Ce),xn(z)}function xn(T){Si(T),ce.remove(T)}function Si(T){let z=ce.get(T).programs;z!==void 0&&(z.forEach(function(J){ft.releaseProgram(J)}),(T.isShaderMaterial||T.isNodeMaterial)&&ft.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,J,$,K,Rt){z===null&&(z=Le);let Xt=K.isMesh&&K.matrixWorld.determinantAffine()<0,Pt=Ll(T,z,J,$,K);W.setMaterial($,Xt);let Bt=J.index,ae=1;if($.wireframe===!0){if(Bt=X.getWireframeAttribute(J),Bt===void 0)return;ae=2}let pe=J.drawRange,Oe=J.attributes.position,jt=pe.start*ae,Ne=(pe.start+pe.count)*ae;Rt!==null&&(jt=Math.max(jt,Rt.start*ae),Ne=Math.min(Ne,(Rt.start+Rt.count)*ae)),Bt!==null?(jt=Math.max(jt,0),Ne=Math.min(Ne,Bt.count)):Oe!=null&&(jt=Math.max(jt,0),Ne=Math.min(Ne,Oe.count));let ln=Ne-jt;if(ln<0||ln===1/0)return;Et.setup(K,$,Pt,J,Bt);let nn,Qe=st;if(Bt!==null&&(nn=b.get(Bt),Qe=ut,Qe.setIndex(nn)),K.isMesh)$.wireframe===!0?(W.setLineWidth($.wireframeLinewidth*Xe()),Qe.setMode(k.LINES)):Qe.setMode(k.TRIANGLES);else if(K.isLine){let jn=$.linewidth;jn===void 0&&(jn=1),W.setLineWidth(jn*Xe()),K.isLineSegments?Qe.setMode(k.LINES):K.isLineLoop?Qe.setMode(k.LINE_LOOP):Qe.setMode(k.LINE_STRIP)}else K.isPoints?Qe.setMode(k.POINTS):K.isSprite&&Qe.setMode(k.TRIANGLES);if(K.isBatchedMesh)if(De.get("WEBGL_multi_draw"))Qe.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let jn=K._multiDrawStarts,Zt=K._multiDrawCounts,D=K._multiDrawCount,q=Bt?b.get(Bt).bytesPerElement:1,mt=ce.get($).currentProgram.getUniforms();for(let Ut=0;Ut<D;Ut++)mt.setValue(k,"_gl_DrawID",Ut),Qe.render(jn[Ut]/q,Zt[Ut])}else if(K.isInstancedMesh)Qe.renderInstances(jt,ln,K.count);else if(J.isInstancedBufferGeometry){let jn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Zt=Math.min(J.instanceCount,jn);Qe.renderInstances(jt,ln,Zt)}else Qe.render(jt,ln)};function Ks(T,z,J,$){G!==null&&T.isNodeMaterial&&G.setObject($,T),vt===!0&&rt.setState(T,J,!1),T.transparent===!0&&T.side===On&&T.forceSinglePass===!1?(T.side=ii,T.needsUpdate=!0,Tr(T,z,$),T.side=fr,T.needsUpdate=!0,Tr(T,z,$),T.side=On):Tr(T,z,$)}this.compile=function(T,z,J=null){J===null&&(J=T),G!==null&&G.renderStart(T,z,J),w=at.get(J),w.init(z),S.push(w),J.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),T!==J&&T.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(w.pushLight(K),K.castShadow&&w.pushShadow(K))}),w.setupLights(),G!==null&&G.updateLights(w.state.lightsArray),Wt=this.localClippingEnabled,vt=rt.init(this.clippingPlanes,Wt),vt===!0&&rt.setGlobalState(this.clippingPlanes,z),G!==null&&_t.render(w.state.shadowsArray,J,z);let $=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Rt=K.material;if(Rt)if(Array.isArray(Rt))for(let Xt=0;Xt<Rt.length;Xt++){let Pt=Rt[Xt];Ks(Pt,J,z,K),$.add(Pt)}else Ks(Rt,J,z,K),$.add(Rt)}),w=S.pop(),G!==null&&G.renderEnd(),$},this.compileAsync=function(T,z,J=null){let $=this.compile(T,z,J);return new Promise(K=>{function Rt(){if($.forEach(function(Xt){let Bt=ce.get(Xt).currentProgram;(Bt===void 0||Bt.isReady())&&$.delete(Xt)}),$.size===0){K(T);return}setTimeout(Rt,10)}De.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let js=null;function As(T){js&&js(T)}function pi(){as.stop()}function Pl(){as.start()}let as=new L0;as.setAnimationLoop(As),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(T){js=T,pt.setAnimationLoop(T),T===null?as.stop():as.start()},pt.addEventListener("sessionstart",pi),pt.addEventListener("sessionend",Pl),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;G!==null&&G.renderStart(T,z);let J=pt.enabled===!0&&pt.isPresenting===!0,$=L!==null&&(et===null||J)&&L.begin(C,et);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(z),z=pt.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,z,et),w=at.get(T,S.length),w.init(z),w.state.textureUnits=ge.getTextureUnits(),S.push(w),It.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Tt.setFromArrayCamera(z):ht.setFromProjectionMatrix(It,ki,z.reversedDepth),Wt=this.localClippingEnabled,vt=rt.init(this.clippingPlanes,Wt),A=yt.get(T,v.length),A.init(),v.push(A),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let Xt=C.xr.getDepthSensingMesh();Xt!==null&&sa(Xt,z,-1/0,C.sortObjects)}sa(T,z,0,C.sortObjects),A.finish(),G!==null&&G.updateLights(w.state.lightsArray),C.sortObjects===!0&&A.sort(Yt,qe),Se=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Se&&Ot.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),vt===!0&&rt.beginShadows();let K=w.state.shadowsArray;if(_t.render(K,T,z),vt===!0&&rt.endShadows(),($&&L.hasRenderPass())===!1){let Xt=A.opaque,Pt=A.transmissive;if(w.setupLights(),z.isArrayCamera){let Bt=z.cameras;if(Pt.length>0)for(let ae=0,pe=Bt.length;ae<pe;ae++){let Oe=Bt[ae];no(Xt,Pt,T,Oe)}Se&&Ot.render(T);for(let ae=0,pe=Bt.length;ae<pe;ae++){let Oe=Bt[ae];eo(A,T,Oe,Oe.viewport)}}else Pt.length>0&&no(Xt,Pt,T,z),Se&&Ot.render(T),eo(A,T,z)}et!==null&&H===0&&(ge.updateMultisampleRenderTarget(et),ge.updateRenderTargetMipmap(et)),$&&L.end(C),T.isScene===!0&&T.onAfterRender(C,T,z),Et.resetDefaultState(),Z=-1,nt=null,S.pop(),S.length>0?(w=S[S.length-1],ge.setTextureUnits(w.state.textureUnits),vt===!0&&rt.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,G!==null&&G.renderEnd()};function sa(T,z,J,$){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Xt=z.isArrayCamera?Tt:ht;if(!T.frustumCulled||T.intersectsFrustum(Xt)){$&&Jt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(It);let Pt=dt.update(T),Bt=T.material;Bt.visible&&A.push(T,Pt,Bt,J,Jt.z,null,z)}}else if(T.isMesh||T.isLine||T.isPoints){let Xt=z.isArrayCamera?Tt:ht;if(!T.frustumCulled||T.intersectsFrustum(Xt)){let Pt=dt.update(T),Bt=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Jt.copy(T.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Jt.copy(Pt.boundingSphere.center)),Jt.applyMatrix4(T.matrixWorld).applyMatrix4(It)),Array.isArray(Bt)){let ae=Pt.groups;for(let pe=0,Oe=ae.length;pe<Oe;pe++){let jt=ae[pe],Ne=Bt[jt.materialIndex];Ne&&Ne.visible&&A.push(T,Pt,Ne,J,Jt.z,jt,z)}}else Bt.visible&&A.push(T,Pt,Bt,J,Jt.z,null,z)}}}let Rt=T.children;for(let Xt=0,Pt=Rt.length;Xt<Pt;Xt++)sa(Rt[Xt],z,J,$)}function eo(T,z,J,$){let{opaque:K,transmissive:Rt,transparent:Xt}=T;w.setupLightsView(J),vt===!0&&rt.setGlobalState(C.clippingPlanes,J),$&&W.viewport(gt.copy($)),K.length>0&&bi(K,z,J),Rt.length>0&&bi(Rt,z,J),Xt.length>0&&bi(Xt,z,J),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function no(T,z,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[$.id]===void 0){let jt=De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[$.id]=new _n(1,1,{generateMipmaps:!0,type:jt?si:mi,minFilter:Hr,samples:Math.max(4,en.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ge.workingColorSpace})}let Rt=w.state.transmissionRenderTarget[$.id],Xt=$.viewport||gt;Rt.setSize(Xt.z*C.transmissionResolutionScale,Xt.w*C.transmissionResolutionScale);let Pt=C.getRenderTarget(),Bt=C.getActiveCubeFace(),ae=C.getActiveMipmapLevel();C.setRenderTarget(Rt),C.getClearColor(j),xt=C.getClearAlpha(),xt<1&&C.setClearColor(16777215,.5),C.clear(),Se&&Ot.render(J);let pe=C.toneMapping;C.toneMapping=xs;let Oe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),w.setupLightsView($),vt===!0&&rt.setGlobalState(C.clippingPlanes,$),bi(T,J,$),ge.updateMultisampleRenderTarget(Rt),ge.updateRenderTargetMipmap(Rt),De.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Ne=0,ln=z.length;Ne<ln;Ne++){let nn=z[Ne],{object:Qe,geometry:jn,material:Zt,group:D}=nn;if(Zt.side===On&&Qe.layers.test($.layers)){let q=Zt.side;Zt.side=ii,Zt.needsUpdate=!0,io(Qe,J,$,jn,Zt,D),Zt.side=q,Zt.needsUpdate=!0,jt=!0}}jt===!0&&(ge.updateMultisampleRenderTarget(Rt),ge.updateRenderTargetMipmap(Rt))}C.setRenderTarget(Pt,Bt,ae),C.setClearColor(j,xt),Oe!==void 0&&($.viewport=Oe),C.toneMapping=pe}function bi(T,z,J){let $=z.isScene===!0?z.overrideMaterial:null;for(let K=0,Rt=T.length;K<Rt;K++){let Xt=T[K],{object:Pt,geometry:Bt,group:ae}=Xt,pe=Xt.material;pe.allowOverride===!0&&$!==null&&(pe=$),Pt.layers.test(J.layers)&&io(Pt,z,J,Bt,pe,ae)}}function io(T,z,J,$,K,Rt){G!==null&&K.isNodeMaterial&&G.setObject(T,K),T.onBeforeRender(C,z,J,$,K,Rt),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(C,z,J,$,T,Rt),K.transparent===!0&&K.side===On&&K.forceSinglePass===!1?(K.side=ii,K.needsUpdate=!0,C.renderBufferDirect(J,z,$,K,T,Rt),K.side=fr,K.needsUpdate=!0,C.renderBufferDirect(J,z,$,K,T,Rt),K.side=On):C.renderBufferDirect(J,z,$,K,T,Rt),T.onAfterRender(C,z,J,$,K,Rt)}function Js(T){let z=0;for(let J of T)J.texture!==null&&z++;return z}function Tr(T,z,J){z.isScene!==!0&&(z=Le);let $=ce.get(T),K=w.state.lights,Rt=w.state.shadowsArray,Xt=K.state.version,Pt=ft.getParameters(T,K.state,Rt,z,J,w.state.lightProbeGridArray),Bt=ft.getProgramCacheKey(Pt),ae=$.programs;$.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?z.environment:null,$.fog=z.fog;let pe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;$.envMap=R.get(T.envMap||$.environment,pe),$.envMapRotation=$.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,ae===void 0&&(T.addEventListener("dispose",Ce),ae=new Map,$.programs=ae,$.programVariants=new Map);let Oe=ae.get(Bt);if(Oe!==void 0){if($.currentProgram===Oe&&$.lightsStateVersion===Xt)return Xi(T,Pt),Oe}else Pt.uniforms=ft.getUniforms(T),G!==null&&T.isNodeMaterial&&G.build(T,J,Pt),T.onBeforeCompile(Pt,C),Oe=ft.acquireProgram(Pt,Bt),ae.set(Bt,Oe),$.uniforms=Pt.uniforms;let jt=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(jt.clippingPlanes=rt.uniform),Xi(T,Pt),$.needsLights=ro(T),$.lightsStateVersion=Xt,$.needsLights&&(jt.ambientLightColor.value=K.state.ambient,jt.sunLights.value=K.state.sun,jt.sunLightShadows.value=K.state.sunShadow,jt.directionalLights.value=K.state.directional,jt.directionalLightShadows.value=K.state.directionalShadow,jt.spotLights.value=K.state.spot,jt.spotLightShadows.value=K.state.spotShadow,jt.rectAreaLights.value=K.state.rectArea,jt.ltc_1.value=K.state.rectAreaLTC1,jt.ltc_2.value=K.state.rectAreaLTC2,jt.pointLights.value=K.state.point,jt.pointLightShadows.value=K.state.pointShadow,jt.hemisphereLights.value=K.state.hemi,jt.sunShadowMatrix.value=K.state.sunShadowMatrix,jt.sunShadowCascade.value=K.state.sunShadowCascade,jt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,jt.spotLightMatrix.value=K.state.spotLightMatrix,jt.spotLightMap.value=K.state.spotLightMap,jt.pointShadowMatrix.value=K.state.pointShadowMatrix),$.numLightProbeGrids=Js(w.state.lightProbeGridArray),$.currentProgram=Oe,$.uniformsList=null,Oe}function Il(T,z,J,$,K){let Rt=ce.get(T),Xt=Rt.currentProgram.id+","+$+","+K,Pt=Rt.programVariants.get(Xt);return Pt===void 0?(Pt=Tr(T,z,J),Rt.programVariants.set(Xt,Pt)):(Rt.currentProgram=Pt,Rt.uniformsList=null,Rt.outputColorSpace=$,Rt.toneMapping=K),Pt}function so(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=Ga.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function Xi(T,z){let J=ce.get(T);J.outputColorSpace=z.outputColorSpace,J.batching=z.batching,J.batchingColor=z.batchingColor,J.instancing=z.instancing,J.instancingColor=z.instancingColor,J.instancingMorph=z.instancingMorph,J.skinning=z.skinning,J.morphTargets=z.morphTargets,J.morphNormals=z.morphNormals,J.morphColors=z.morphColors,J.morphTargetsCount=z.morphTargetsCount,J.numClippingPlanes=z.numClippingPlanes,J.numIntersection=z.numClipIntersection,J.vertexAlphas=z.vertexAlphas,J.vertexTangents=z.vertexTangents,J.toneMapping=z.toneMapping}function Ll(T,z,J,$,K){z.isScene!==!0&&(z=Le),ge.resetTextureUnits();let Rt=z.fog,Xt=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?z.environment:null,Pt=et===null?C.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Ge.workingColorSpace,Bt=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,ae=R.get($.envMap||Xt,Bt),pe=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Oe=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),jt=!!J.morphAttributes.position,Ne=!!J.morphAttributes.normal,ln=!!J.morphAttributes.color,nn=xs;$.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(nn=C.toneMapping);let Qe=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,jn=Qe!==void 0?Qe.length:0,Zt=ce.get($),D=w.state.lights;if(vt===!0&&(Wt===!0||T!==nt)){let Ze=T===nt&&$.id===Z;rt.setState($,T,Ze)}let q=!1,mt=!1;$.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==D.state.version||K.isBatchedMesh&&Zt.batching===!1||!K.isBatchedMesh&&Zt.batching===!0||K.isBatchedMesh&&Zt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Zt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Zt.instancing===!1||!K.isInstancedMesh&&Zt.instancing===!0||K.isSkinnedMesh&&Zt.skinning===!1||!K.isSkinnedMesh&&Zt.skinning===!0||K.isInstancedMesh&&Zt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Zt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Zt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Zt.instancingMorph===!1&&K.morphTexture!==null||Zt.envMap!==ae||$.fog===!0&&Zt.fog!==Rt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==rt.numPlanes||Zt.numIntersection!==rt.numIntersection)||Zt.vertexAlphas!==pe||Zt.vertexTangents!==Oe||Zt.morphTargets!==jt||Zt.morphNormals!==Ne||Zt.morphColors!==ln||Zt.morphTargetsCount!==jn||Zt.numLightProbeGrids!==Js(w.state.lightProbeGridArray)?q=!0:(Zt.outputColorSpace!==Pt||Zt.toneMapping!==nn)&&(mt=!0):(q=!0,Zt.__version=$.version);let Ut=Zt.currentProgram;(q===!0||mt===!0)&&(Ut=mt===!0?Il($,z,K,Pt,nn):Tr($,z,K),G&&$.isNodeMaterial&&G.onUpdateProgram($,Ut,Zt));let kt=!1,St=!1,ve=!1,Kt=Ut.getUniforms(),Ye=Zt.uniforms;if(W.useProgram(Ut.program)&&(kt=!0,St=!0,ve=!0),$.id!==Z&&(Z=$.id,St=!0),kt||nt!==T){W.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Kt.setValue(k,"projectionMatrix",T.projectionMatrix),Kt.setValue(k,"viewMatrix",T.matrixWorldInverse);let We=Kt.map.cameraPosition;We!==void 0&&We.setValue(k,At.setFromMatrixPosition(T.matrixWorld)),en.logarithmicDepthBuffer&&Kt.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Kt.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),nt!==T&&(nt=T,St=!0,ve=!0)}if(Zt.needsLights&&(D.state.sunShadowMap.length>0&&Kt.setValue(k,"sunShadowMap",D.state.sunShadowMap,ge),D.state.directionalShadowMap.length>0&&Kt.setValue(k,"directionalShadowMap",D.state.directionalShadowMap,ge),D.state.spotShadowMap.length>0&&Kt.setValue(k,"spotShadowMap",D.state.spotShadowMap,ge),D.state.pointShadowMap.length>0&&Kt.setValue(k,"pointShadowMap",D.state.pointShadowMap,ge)),K.isSkinnedMesh){Kt.setOptional(k,K,"bindMatrix"),Kt.setOptional(k,K,"bindMatrixInverse");let Ze=K.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),Kt.setValue(k,"boneTexture",Ze.boneTexture,ge))}K.isBatchedMesh&&(Kt.setOptional(k,K,"batchingTexture"),Kt.setValue(k,"batchingTexture",K._matricesTexture,ge),Kt.setOptional(k,K,"batchingIdTexture"),Kt.setValue(k,"batchingIdTexture",K._indirectTexture,ge),Kt.setOptional(k,K,"batchingColorTexture"),K._colorsTexture!==null&&Kt.setValue(k,"batchingColorTexture",K._colorsTexture,ge));let sn=J.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&F.update(K,J,Ut),(St||Zt.receiveShadow!==K.receiveShadow)&&(Zt.receiveShadow=K.receiveShadow,Kt.setValue(k,"receiveShadow",K.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&z.environment!==null&&(Ye.envMapIntensity.value=z.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=i3()),St){if(Kt.setValue(k,"toneMappingExposure",C.toneMappingExposure),Zt.needsLights&&Ar(Ye,ve),Rt&&$.fog===!0&&wt.refreshFogUniforms(Ye,Rt),wt.refreshMaterialUniforms(Ye,$,Mt,se,w.state.transmissionRenderTarget[T.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){let Ze=M,We=0;for(let Jn of w.state.lightProbeGridArray)Jn.texture!==null&&(Ze.textures[We]=Jn.texture,Ze.min[We]=Jn.boundingBox.min,Ze.max[We]=Jn.boundingBox.max,Ze.resolution[We]=Jn.resolution,Ze.intensity[We]=Jn.intensity,We++);for(let Jn in Ze)Ze[Jn].length=We;Ye.probesSH.value=Ze.textures,Ye.probesMin.value=Ze.min,Ye.probesMax.value=Ze.max,Ye.probesResolution.value=Ze.resolution,Ye.probesIntensity.value=Ze.intensity}Ga.upload(k,so(Zt),Ye,ge)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ga.upload(k,so(Zt),Ye,ge),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Kt.setValue(k,"center",K.center),Kt.setValue(k,"modelViewMatrix",K.modelViewMatrix),Kt.setValue(k,"normalMatrix",K.normalMatrix),Kt.setValue(k,"modelMatrix",K.matrixWorld),$.uniformsGroups!==void 0){let Ze=$.uniformsGroups;for(let We=0,Jn=Ze.length;We<Jn;We++){let ra=Ze[We];Nt.update(ra,Ut),Nt.bind(ra,Ut)}}return Ut}function Ar(T,z){T.ambientLightColor.needsUpdate=z,T.sunLights.needsUpdate=z,T.sunLightShadows.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function ro(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(T,z,J){let $=ce.get(T);$.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ce.get(T.texture).__webglTexture=z,ce.get(T.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:J,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){let J=ce.get(T);J.__webglFramebuffer=z,J.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,J=0){et=T,Y=z,H=J;let $=null,K=!1,Rt=!1;if(T){let Pt=ce.get(T);if(Pt.__useDefaultFramebuffer!==void 0){W.bindFramebuffer(k.FRAMEBUFFER,Pt.__webglFramebuffer),gt.copy(T.viewport),lt.copy(T.scissor),Gt=T.scissorTest,W.viewport(gt),W.scissor(lt),W.setScissorTest(Gt),Z=-1;return}else if(Pt.__webglFramebuffer===void 0)ge.setupRenderTarget(T);else if(Pt.__hasExternalTextures)ge.rebindTextures(T,ce.get(T.texture).__webglTexture,ce.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let pe=T.depthTexture;if(Pt.__boundDepthTexture!==pe){if(pe!==null&&ce.has(pe)&&(T.width!==pe.image.width||T.height!==pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(T)}}let Bt=T.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Rt=!0);let ae=ce.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ae[z])?$=ae[z][J]:$=ae[z],K=!0):T.samples>0&&ge.useMultisampledRTT(T)===!1?$=ce.get(T).__webglMultisampledFramebuffer:Array.isArray(ae)?$=ae[J]:$=ae,gt.copy(T.viewport),lt.copy(T.scissor),Gt=T.scissorTest}else gt.copy(re).multiplyScalar(Mt).round(),lt.copy(ie).multiplyScalar(Mt).round(),Gt=ze;if(J!==0&&($=P),W.bindFramebuffer(k.FRAMEBUFFER,$)&&W.drawBuffers(T,$),W.viewport(gt),W.scissor(lt),W.setScissorTest(Gt),K){let Pt=ce.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,Pt.__webglTexture,J)}else if(Rt){let Pt=z;for(let Bt=0;Bt<T.textures.length;Bt++){let ae=ce.get(T.textures[Bt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Bt,ae.__webglTexture,J,Pt)}}else if(T!==null&&J!==0){let Pt=ce.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Pt.__webglTexture,J)}Z=-1};function Dl(T){let z=ce.get(T);return(z.__readFormat!==T.format||z.__readType!==T.type)&&(z.__readFormat=T.format,z.__readType=T.type,z.__formatReadable=en.textureFormatReadable(T.format),z.__typeReadable=en.textureTypeReadable(T.type)),z}this.readRenderTargetPixels=function(T,z,J,$,K,Rt,Xt,Pt=0){if(!(T&&T.isWebGLRenderTarget)){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=ce.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Xt!==void 0&&(Bt=Bt[Xt]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt){let ae=W.getBoundFramebuffer(k.READ_FRAMEBUFFER);W.bindFramebuffer(k.READ_FRAMEBUFFER,Bt);try{let pe=T.textures[Pt],Oe=pe.format,jt=pe.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Pt);let Ne=Dl(pe);if(Ne.__formatReadable===!1){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-$&&J>=0&&J<=T.height-K&&k.readPixels(z,J,$,K,it.convert(Oe),it.convert(jt),Rt)}finally{W.bindFramebuffer(k.READ_FRAMEBUFFER,ae)}}},this.readRenderTargetPixelsAsync=async function(T,z,J,$,K,Rt,Xt,Pt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=ce.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Xt!==void 0&&(Bt=Bt[Xt]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt)if(z>=0&&z<=T.width-$&&J>=0&&J<=T.height-K){let ae=W.getBoundFramebuffer(k.READ_FRAMEBUFFER);W.bindFramebuffer(k.READ_FRAMEBUFFER,Bt);let pe=T.textures[Pt],Oe=pe.format,jt=pe.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Pt);let Ne=Dl(pe);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ln=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ln),k.bufferData(k.PIXEL_PACK_BUFFER,Rt.byteLength,k.STREAM_READ),k.readPixels(z,J,$,K,it.convert(Oe),it.convert(jt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),W.bindFramebuffer(k.READ_FRAMEBUFFER,ae);let nn=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await t0(k,nn,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ln),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Rt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ln),k.deleteSync(nn),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,J=0){let $=Math.pow(2,-J),K=Math.floor(T.image.width*$),Rt=Math.floor(T.image.height*$),Xt=z!==null?z.x:0,Pt=z!==null?z.y:0;ge.setTexture2D(T,0),W.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,J,0,0,Xt,Pt,K,Rt),W.unbindTexture()},this.copyTextureToTexture=function(T,z,J=null,$=null,K=0,Rt=0){let Xt,Pt,Bt,ae,pe,Oe,jt,Ne,ln,nn=T.isCompressedTexture?T.mipmaps[Rt]:T.image;if(J!==null)Xt=J.max.x-J.min.x,Pt=J.max.y-J.min.y,Bt=J.isBox3?J.max.z-J.min.z:1,ae=J.min.x,pe=J.min.y,Oe=J.isBox3?J.min.z:0;else{let Kt=Math.pow(2,-K);Xt=Math.floor(T.width*Kt),Pt=Math.floor(T.height*Kt),T.isDataArrayTexture?Bt=nn.depth:T.isData3DTexture?Bt=Math.floor(nn.depth*Kt):Bt=1,ae=0,pe=0,Oe=0}$!==null?(jt=$.x,Ne=$.y,ln=$.z):(jt=0,Ne=0,ln=0);let Qe=it.convert(z.format),jn=it.convert(z.type),Zt;z.isData3DTexture?(ge.setTexture3D(z,0),Zt=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ge.setTexture2DArray(z,0),Zt=k.TEXTURE_2D_ARRAY):(ge.setTexture2D(z,0),Zt=k.TEXTURE_2D),W.activeTexture(k.TEXTURE0),W.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),W.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),W.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let D=W.getParameter(k.UNPACK_ROW_LENGTH),q=W.getParameter(k.UNPACK_IMAGE_HEIGHT),mt=W.getParameter(k.UNPACK_SKIP_PIXELS),Ut=W.getParameter(k.UNPACK_SKIP_ROWS),kt=W.getParameter(k.UNPACK_SKIP_IMAGES);W.pixelStorei(k.UNPACK_ROW_LENGTH,nn.width),W.pixelStorei(k.UNPACK_IMAGE_HEIGHT,nn.height),W.pixelStorei(k.UNPACK_SKIP_PIXELS,ae),W.pixelStorei(k.UNPACK_SKIP_ROWS,pe),W.pixelStorei(k.UNPACK_SKIP_IMAGES,Oe);let St=T.isDataArrayTexture||T.isData3DTexture,ve=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){let Kt=ce.get(T),Ye=ce.get(z),sn=ce.get(Kt.__renderTarget),Ze=ce.get(Ye.__renderTarget);W.bindFramebuffer(k.READ_FRAMEBUFFER,sn.__webglFramebuffer),W.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let We=0;We<Bt;We++)St&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ce.get(T).__webglTexture,K,Oe+We),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ce.get(z).__webglTexture,Rt,ln+We)),k.blitFramebuffer(ae,pe,ae+Xt,pe+Pt,jt,Ne,jt+Xt,Ne+Pt,k.DEPTH_BUFFER_BIT,k.NEAREST);W.bindFramebuffer(k.READ_FRAMEBUFFER,null),W.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(K!==0||T.isRenderTargetTexture||ce.has(T)){let Kt=ce.get(T),Ye=ce.get(z);W.bindFramebuffer(k.READ_FRAMEBUFFER,O),W.bindFramebuffer(k.DRAW_FRAMEBUFFER,V);for(let sn=0;sn<Bt;sn++)St?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Kt.__webglTexture,K,Oe+sn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Kt.__webglTexture,K),ve?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ye.__webglTexture,Rt,ln+sn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ye.__webglTexture,Rt),K!==0?k.blitFramebuffer(ae,pe,ae+Xt,pe+Pt,jt,Ne,jt+Xt,Ne+Pt,k.COLOR_BUFFER_BIT,k.NEAREST):ve?k.copyTexSubImage3D(Zt,Rt,jt,Ne,ln+sn,ae,pe,Xt,Pt):k.copyTexSubImage2D(Zt,Rt,jt,Ne,ae,pe,Xt,Pt);W.bindFramebuffer(k.READ_FRAMEBUFFER,null),W.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ve?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Zt,Rt,jt,Ne,ln,Xt,Pt,Bt,Qe,jn,nn.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(Zt,Rt,jt,Ne,ln,nn.width,nn.height,Bt,Qe,nn.data):k.texSubImage3D(Zt,Rt,jt,Ne,ln,Xt,Pt,Bt,Qe,jn,nn):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Rt,jt,Ne,Xt,Pt,Qe,jn,nn.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Rt,jt,Ne,nn.width,nn.height,Qe,nn.data):k.texSubImage2D(k.TEXTURE_2D,Rt,jt,Ne,Xt,Pt,Qe,jn,nn);W.pixelStorei(k.UNPACK_ROW_LENGTH,D),W.pixelStorei(k.UNPACK_IMAGE_HEIGHT,q),W.pixelStorei(k.UNPACK_SKIP_PIXELS,mt),W.pixelStorei(k.UNPACK_SKIP_ROWS,Ut),W.pixelStorei(k.UNPACK_SKIP_IMAGES,kt),Rt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&k.generateMipmap(Zt),W.unbindTexture()},this.initRenderTarget=function(T){ce.get(T).__webglFramebuffer===void 0&&ge.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ge.setTextureCube(T,0):T.isData3DTexture?ge.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ge.setTexture2DArray(T,0):ge.setTexture2D(T,0),W.unbindTexture()},this.resetState=function(){Y=0,H=0,et=null,W.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ge._getUnpackColorSpace()}};var H0={type:"change"},Yd={type:"start"},X0={type:"end"},Wh=new Ds,W0=new Ei,s3=Math.cos(70*Rd.DEG2RAD),zn=new I,gi=2*Math.PI,tn={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},qd=1e-6,Xh=class extends Zo{constructor(t,e=null){super(t,e),this.state=tn.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ii.ROTATE,MIDDLE:Ii.DOLLY,RIGHT:Ii.PAN},this.touches={ONE:hr.ROTATE,TWO:hr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new Fn,this._lastTargetPosition=new I,this._quat=new Fn().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new cr,this._sphericalDelta=new cr,this._scale=1,this._panOffset=new I,this._rotateStart=new ct,this._rotateEnd=new ct,this._rotateDelta=new ct,this._panStart=new ct,this._panEnd=new ct,this._panDelta=new ct,this._dollyStart=new ct,this._dollyEnd=new ct,this._dollyDelta=new ct,this._dollyDirection=new I,this._mouse=new ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=a3.bind(this),this._onPointerDown=r3.bind(this),this._onPointerUp=o3.bind(this),this._onContextMenu=p3.bind(this),this._onMouseWheel=h3.bind(this),this._onKeyDown=f3.bind(this),this._onTouchStart=d3.bind(this),this._onTouchMove=u3.bind(this),this._onMouseDown=l3.bind(this),this._onMouseMove=c3.bind(this),this._interceptControlDown=m3.bind(this),this._interceptControlUp=g3.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=tn.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(H0),this.update(),this.state=tn.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;zn.copy(e).sub(this.target),zn.applyQuaternion(this._quat),this._spherical.setFromVector3(zn),this.autoRotate&&this.state===tn.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=gi:i>Math.PI&&(i-=gi),s<-Math.PI?s+=gi:s>Math.PI&&(s-=gi),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(zn.setFromSpherical(this._spherical),zn.applyQuaternion(this._quatInverse),e.copy(this.target).add(zn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=zn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=zn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Wh.origin.copy(this.object.position),Wh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Wh.direction))<s3?this.object.lookAt(this.target):(W0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Wh.intersectPlane(W0,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>qd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>qd||this._lastTargetPosition.distanceToSquared(this.target)>qd?(this.dispatchEvent(H0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?gi/60*this.autoRotateSpeed*t:gi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){zn.setFromMatrixColumn(e,0),zn.multiplyScalar(-t),this._panOffset.add(zn)}_panUp(t,e){this.screenSpacePanning===!0?zn.setFromMatrixColumn(e,1):(zn.setFromMatrixColumn(e,0),zn.crossVectors(this.object.up,zn)),zn.multiplyScalar(t),this._panOffset.add(zn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;zn.copy(s).sub(this.target);let r=zn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(gi*this._rotateDelta.x/e.clientHeight),this._rotateUp(gi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(gi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-gi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(gi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-gi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(gi*this._rotateDelta.x/e.clientHeight),this._rotateUp(gi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ct,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function r3(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function a3(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function o3(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(X0),this.state=tn.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function l3(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ii.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=tn.DOLLY;break;case Ii.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=tn.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=tn.ROTATE}break;case Ii.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=tn.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=tn.PAN}break;default:this.state=tn.NONE}this.state!==tn.NONE&&this.dispatchEvent(Yd)}function c3(n){switch(this.state){case tn.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case tn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case tn.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function h3(n){this.enabled===!1||this.enableZoom===!1||this.state!==tn.NONE||(n.preventDefault(),this.dispatchEvent(Yd),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(X0))}function f3(n){this.enabled!==!1&&this._handleKeyDown(n)}function d3(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case hr.ROTATE:if(this.enableRotate===!1){this.state=tn.NONE;break}this._handleTouchStartRotate(n),this.state=tn.TOUCH_ROTATE;break;case hr.PAN:if(this.enablePan===!1){this.state=tn.NONE;break}this._handleTouchStartPan(n),this.state=tn.TOUCH_PAN;break;default:this.state=tn.NONE}break;case 2:switch(this.touches.TWO){case hr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=tn.TOUCH_DOLLY_PAN;break;case hr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=tn.TOUCH_DOLLY_ROTATE;break;default:this.state=tn.NONE}break;default:this.state=tn.NONE}this.state!==tn.NONE&&this.dispatchEvent(Yd)}function u3(n){switch(this._trackPointer(n),this.state){case tn.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case tn.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case tn.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case tn.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=tn.NONE}}function p3(n){this.enabled!==!1&&n.preventDefault()}function m3(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function g3(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Wa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Li=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},x3=new Or(-1,1,1,-1,0,1),$d=class extends Re{constructor(){super(),this.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qt([0,2,0,0,2,0],2))}},v3=new $d,pr=class{constructor(t){this._mesh=new Fe(v3,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,x3)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var qh=class extends Li{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof je?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Hs.clone(t.uniforms),this.material=new je({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new pr(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var gl=class extends Li{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Yh=class extends Li{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var $h=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new ct);this._width=i.width,this._height=i.height,e=new _n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:si}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qh(Wa),this.copyPass.material.blending=zs,this.timer=new $o}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}gl!==void 0&&(a instanceof gl?i=!0:a instanceof Yh&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Zh=class extends Li{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new $t}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}};var q0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $t(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Xa=class n extends Li{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new ct(t.x,t.y):new ct(256,256),this.clearColor=new $t(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new _n(r,a,{type:si,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new _n(r,a,{type:si,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new _n(r,a,{type:si,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=q0;this.highPassUniforms=Hs.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new je({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ct(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Hs.clone(Wa.uniforms),this.blendMaterial=new je({uniforms:this.copyUniforms,vertexShader:Wa.vertexShader,fragmentShader:Wa.fragmentShader,premultipliedAlpha:!0,blending:zr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new $t,this._oldClearAlpha=1,this._basic=new Ci,this._fsQuad=new pr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ct(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new je({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ct(.5,.5)},direction:{value:new ct(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new je({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Xa.BlurDirectionX=new ct(1,0);Xa.BlurDirectionY=new ct(0,1);var xl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Kh=class extends Li{constructor(){super(),this.isOutputPass=!0,this.uniforms=Hs.clone(xl.uniforms),this.material=new Da({name:xl.name,uniforms:this.uniforms,vertexShader:xl.vertexShader,fragmentShader:xl.fragmentShader}),this._fsQuad=new pr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ge.getTransfer(this._outputColorSpace)===Ke&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ko?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===jo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Jo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Qo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===el?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Vr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===tl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var le=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),ne=(n,t,e)=>n+(t-n)*e,he=(n,t,e)=>(e=le((e-n)/(t-n)),e*e*(3-2*e));function Ht(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function jh(n,t){let e=Math.imul(n,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}function mr(n,t){let e=Math.floor(n),i=Math.floor(t),s=he(0,1,n-e),r=he(0,1,t-i);return ne(ne(jh(e,i),jh(e+1,i),s),ne(jh(e,i+1),jh(e+1,i+1),s),r)}var gr=(n,t)=>mr(n,t)*.55+mr(n*2.1+5,t*2.1+9)*.3+mr(n*4.3+1,t*4.3+3)*.15,An={uTime:{value:0},uNight:{value:0},uWind:{value:.3},uSnow:{value:0}},Zd=new ke,Y0=new _e,Ms=new I,y3=new di,_3=new Fn,M3=new I,w3=new I,qa=new $t,$0=new $t,ri=class{constructor(t=1){this.pos=[],this.nor=[],this.col=[],this.glow=[],this.sway=[],this.idx=[],this.stack=[new ke],this.r=Ht(t)}push(t=[0,0,0],e=[0,0,0],i=1){let s=Array.isArray(i)?i:[i,i,i],r=new ke().compose(new I(...t),new Fn().setFromEuler(new di(...e)),new I(...s));return this.stack.push(this.stack[this.stack.length-1].clone().multiply(r)),this}pop(){return this.stack.pop(),this}add(t,e,i={}){let s=i.flat?t.index?t.toNonIndexed():t.clone():t;i.flat&&s.computeVertexNormals();let r=i.s===void 0?1:i.s,a=Array.isArray(r)?r:[r,r,r];Zd.compose(M3.set(...i.p||[0,0,0]),_3.setFromEuler(y3.set(...i.r||[0,0,0])),w3.set(...a)).premultiply(this.stack[this.stack.length-1]),Y0.getNormalMatrix(Zd);let o=s.attributes.position,l=s.attributes.normal,c=this.pos.length/3;s.computeBoundingBox();let h=s.boundingBox.min.y,d=Math.max(1e-4,s.boundingBox.max.y-h),f=1+(this.r()-.5)*2*(i.var||0);for(let u=0;u<o.count;u++){let g=o.getY(u);Ms.fromBufferAttribute(o,u).applyMatrix4(Zd),this.pos.push(Ms.x,Ms.y,Ms.z),Ms.fromBufferAttribute(l,u).applyMatrix3(Y0).normalize(),this.nor.push(Ms.x,Ms.y,Ms.z),qa.set(e),i.top&&qa.lerp($0.set(i.top),(g-h)/d),i.moss&&Ms.y>.62&&qa.lerp($0.set(i.moss),he(.62,.85,Ms.y)),this.col.push(qa.r*f,qa.g*f,qa.b*f),this.glow.push(i.glow||0),this.sway.push(i.sway?i.sway*(g-h)/d+(i.sway0||0):i.sway0||0)}if(s.index)for(let u=0;u<s.index.count;u++)this.idx.push(c+s.index.getX(u));else for(let u=0;u<o.count;u++)this.idx.push(c+u);return this}box(t,e,i,s,r){return this.add(new bn(t,e,i),s,r)}cyl(t,e,i,s,r={}){return this.add(new te(t,e,i,r.seg||14,1,!!r.open),s,r)}ball(t,e,i={}){return this.add(new ei(t,i.det??3),e,i)}bar(t,e,i,s,r={}){let a=new I(...t),o=new I(...e),l=o.clone().sub(a),c=l.length(),h=new di().setFromQuaternion(new Fn().setFromUnitVectors(new I(0,1,0),l.normalize())),d=a.add(o).multiplyScalar(.5);return this.add(r.square?new bn(i*2,c,i*2):new te(i,i,c,r.seg||7),s,{...r,p:[d.x,d.y,d.z],r:[h.x,h.y,h.z]})}geometry(){let t=new Re;return t.setAttribute("position",new Qt(this.pos,3)),t.setAttribute("normal",new Qt(this.nor,3)),t.setAttribute("color",new Qt(this.col,3)),t.setAttribute("aGlow",new Qt(this.glow,1)),t.setAttribute("aSway",new Qt(this.sway,1)),t.setIndex(this.idx),t}mesh(t=ts()){let e=new Fe(this.geometry(),t);return e.castShadow=e.receiveShadow=!0,e}},Kd;function ts(n){if(!n&&Kd)return Kd;let t=new Bs({vertexColors:!0,roughness:.82,metalness:0,...n||{}});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,An),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
totalEmissiveRadiance += vColor.rgb*vGlow*uNight;`)},n||(Kd=t),t}var rn={x:7.8,z:-3.3,rx:3.7,rz:2.15,y:3.15},xr={x:0,z:-3.4},Qd=n=>8.6+Math.sin(n*.55)*.35,S3=(n,t)=>Math.hypot(n/14.6,t/(t<0?8.6:8.2))+(gr(n*.32+7,t*.32)-.5)*.17,Z0=(n,t)=>he(-9.5,-6.5,n)*(1-he(.6,2.6,n))*he(2.6,4.6,t);function b3(n,t){let e=S3(n,t),i=Z0(n,t),s=ne(1.25,-1.5,he(ne(.93,.66,i),1.06+i*.03,e));s+=(gr(n*.5,t*.5+3)-.5)*.35*(1-he(.8,1,e)),s+=he(4,-7,t)*.55*(1-he(.78,.98,e)),s-=he(1.06,1.35,e)*.7;let r=gr(n*.7+31,t*.7+11)-.5,a=1-he(.84,1,Math.hypot((n+.2)/4.7,(t+3.5)/3.3)+r*.22),o=1-he(.86,1,Math.hypot((n-7.6)/5.5,(t+3)/3.55)+r*.16);s+=Math.max(a*2.5,o*1.75);let l=Math.hypot((n-rn.x)/rn.rx,(t-rn.z)/rn.rz);if(s=ne(s,rn.y-1+l*l*.55,1-he(.92,1.12,l)),t>-1.6&&t<.7&&(s=Math.min(s,ne(s,rn.y-.32,1-he(.45,.75,Math.abs(n-8.6))))),t>.45){let c=ne(1.15,1.7,he(.5,7,t));s=ne(s,Math.min(s,-.5),(1-he(c*.62,c,Math.abs(n-Qd(t))))*he(.45,.8,t))}return s}var T3=[[[-4.6,2],[-3,2.7],[-1,2.6],[1,2.3],[3,2.1],[5,3.2],[6.4,5.2],[6.2,7]],[[1,2.3],[.4,1.1],[.1,0]],[[-3,2.7],[-3.4,4.5],[-3.4,6.5]],[[-4.6,2],[-7,.6],[-9,-1.6]],[[.4,-1.4],[2.4,-2.2],[4.2,-3.5]]];function A3(n,t){let e=9;for(let i of T3)for(let s=0;s<i.length-1;s++){let[r,a]=i[s],[o,l]=i[s+1],c=o-r,h=l-a,d=le(((n-r)*c+(t-a)*h)/(c*c+h*h));e=Math.min(e,Math.hypot(n-r-c*d,t-a-h*d))}return e}var $e=.2,$n=-27,Zn=-21,be=271,En=211,vi=be*En,Ka=-2.2,Ya=9,Yr=new Float32Array(vi),Pe=new Float32Array(vi),Ln=new Uint8Array(vi),jd=new Float32Array(vi),Jh=new Float32Array(vi),vl=new Float32Array(vi),Jd=new Float32Array(vi),Qh=new Float32Array(vi),Yn=-99,wn=new Float32Array(vi).fill(Yn),$a=new Uint8Array(vi);function yi(n,t){let e=he(1.75,2.35,Math.hypot(n-xr.x,t-xr.z));e=Math.min(e,he(1.12,1.3,Math.hypot((n-rn.x)/rn.rx,(t-rn.z)/rn.rz))),t>-1.8&&t<7.6&&(e=Math.min(e,he(1.7,2.3,Math.abs(n-Qd(Math.max(t,.4))))));let i=Math.max(2.7-n,n-14.4,0),s=Math.max(6.7-t,t-9.9,0);return e=Math.min(e,he(.05,.8,Math.hypot(i,s))),e}for(let n=0;n<En;n++)for(let t=0;t<be;t++){let e=n*be+t,i=$n+t*$e,s=Zn+n*$e;Yr[e]=Pe[e]=Math.max(Ka,b3(i,s)),jd[e]=A3(i,s),Jh[e]=Z0(i,s),vl[e]=gr(i*.8+50,s*.8+50),Jd[e]=mr(i*3.3+90,s*3.3+90),Qh[e]=yi(i,s)}function Te(n,t){let e=(n-$n)/$e,i=(t-Zn)/$e;if(e<0||i<0||e>=be-1||i>=En-1)return Ka;let s=e|0,r=i|0,a=e-s,o=i-r,l=r*be+s;return(Pe[l]*(1-a)+Pe[l+1]*a)*(1-o)+(Pe[l+be]*(1-a)+Pe[l+be+1]*a)*o}var Za=(n,t,e)=>{let i=Math.round((t-$n)/$e),s=Math.round((e-Zn)/$e);return i<0||s<0||i>=be||s>=En?0:n[s*be+i]},xi=(n,t)=>{let e=Math.round((n-$n)/$e),i=Math.round((t-Zn)/$e);if(e<0||i<0||e>=be||i>=En)return null;let s=wn[i*be+e];return s>Yn&&s>Te(n,t)-.03?s:null},vr=(n,t)=>{let e=xi(n,t);return e!==null?e:Te(n,t)<0?0:null},$r=(n,t,e=.15)=>Math.hypot(Te(n+e,t)-Te(n-e,t),Te(n,t+e)-Te(n,t-e))/(2*e),tu=[null,{n:"C\u1ECF",c:"#7db043"},{n:"C\xE1t",c:"#f0cf98"},{n:"\u0110\xE1",c:"#a8978c"},{n:"\u0110\u01B0\u1EDDng \u0111\u1EA5t",c:"#d6b083"},{n:"Tuy\u1EBFt",c:"#cfdbee"},{n:"\u0110\u1EA5t ru\u1ED9ng",c:"#6b4731"},{n:"L\xE1t \u0111\xE1",c:"#b9b2ae"},{n:"C\u1ECF v\xE0ng",c:"#d9b545"},{n:"\u0110\u1ED3ng hoa",c:"#c98bd0"}],Dn=Object.fromEntries(Object.entries({G1:"#5f9e34",G2:"#8dbb45",G3:"#4a8434",SA:"#f3d3a0",SW:"#c99f6c",RK:"#a08f88",R2:"#c4aa94",PA:"#dcb98a",SB:"#3fa7a3",SN:"#f3f7ff",SO:"#5e3d2a",S2:"#7a5238",CB:"#c2bab5",C2:"#8f8782",Y1:"#cda63a",Y2:"#ecd062"}).map(([n,t])=>[n,new $t(t)])),tf=class{constructor(t){Object.assign(this,{S:$e,X0:$n,Z0:Zn,NX:be,NZ:En,HG:Pe,WG:wn,DRY:Yn,streams:[]}),this.edited=!1,this.load(t);let e=new Float32Array(vi*3),i=[];this.col=new Float32Array(vi*3),this.nor=new Float32Array(vi*3),this.pos=e;for(let a=0;a<En;a++)for(let o=0;o<be;o++){let l=a*be+o;e[l*3]=$n+o*$e,e[l*3+1]=Pe[l],e[l*3+2]=Zn+a*$e,o<be-1&&a<En-1&&i.push(l,l+be,l+1,l+1,l+be,l+be+1)}let s=this.g=new Re,r=new Float32Array(vi);s.setAttribute("position",new hn(e,3)),s.setAttribute("normal",new hn(this.nor,3)),s.setAttribute("color",new hn(this.col,3)),s.setAttribute("aGlow",new hn(r,1)),s.setAttribute("aSway",new hn(r,1)),s.setIndex(i),this.mesh=new Fe(s,ts()),this.mesh.receiveShadow=this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.paintRect(0,0,be-1,En-1),this.group=new cn,this.group.add(this.mesh)}paintRect(t,e,i,s){let r=new $t,a=new $t,{col:o,nor:l,pos:c}=this,h=(d,f,u)=>a.copy(d).lerp(f,u);t=Math.max(0,t-1),e=Math.max(0,e-1),i=Math.min(be-1,i+1),s=Math.min(En-1,s+1);for(let d=e;d<=s;d++)for(let f=t;f<=i;f++){let u=d*be+f,g=Pe[u],y=vl[u],m=Jd[u],p=(Pe[d*be+Math.min(be-1,f+1)]-Pe[d*be+Math.max(0,f-1)])/(2*$e),x=(Pe[Math.min(En-1,d+1)*be+f]-Pe[Math.max(0,d-1)*be+f])/(2*$e),_=Math.hypot(p,x),M=1/Math.hypot(p,1,x);l[u*3]=-p*M,l[u*3+1]=M,l[u*3+2]=-x*M,c[u*3+1]=g;let A=()=>r.copy(Dn.G1).lerp(Dn.G2,he(.35,.7,y)).lerp(Dn.G3,he(.6,.95,m)*.45),w=Ln[u],v=he(.9,1.5,_),S=0;w===0?(A(),r.lerp(Dn.PA,(1-he(.3,.5,jd[u]+(m-.5)*.28))*.92),S=Math.max(Jh[u]*he(1.35,1,g+(y-.5)*.5),he(.42,.2,g))):w===1?A():w===2?S=1:w===3?r.copy(Dn.RK).lerp(Dn.R2,m):w===4?r.copy(Dn.PA).multiplyScalar(.93+y*.14):w===5?(r.copy(Dn.SN).multiplyScalar(.95+y*.08),v*=.55):w===6?r.copy(Dn.SO).lerp(Dn.S2,Math.floor(d/2)%2*.8):w===7?r.copy(Dn.CB).lerp(Dn.C2,f%3===0||(d+Math.floor(f/3)%2)%3===0?.55:m*.25):w===8?r.copy(Dn.Y1).lerp(Dn.Y2,m):w===9&&(A(),r.lerp(a.set(m>.5?"#d58fd6":"#f3a9bf"),he(.45,.8,m)*.55)),S&&r.lerp(h(Dn.SA,Dn.SW,he(.22,-.02,g)),S),w!==3&&r.lerp(h(Dn.RK,Dn.R2,m),v*(1-S*.8)),w&&w!==2&&g<.2&&r.lerp(Dn.SW,he(.2,-.1,g)),r.lerp(Dn.SB,he(-.15,-1.2,g)*.8);let L=.93+m*.14;o[u*3]=r.r*L,o[u*3+1]=r.g*L,o[u*3+2]=r.b*L}for(let d of["position","normal","color"])this.g.attributes[d].needsUpdate=!0;this.tex&&(this.tex.needsUpdate=!0)}brush(t,e,i,s,r,a,o){if(t==="lake")return this.lake(e,i,s,r,o);if(t==="dry")return this.dry(e,i,s);let l=Math.max(0,Math.floor((e-s-$n)/$e)),c=Math.min(be-1,Math.ceil((e+s-$n)/$e)),h=Math.max(0,Math.floor((i-s-Zn)/$e)),d=Math.min(En-1,Math.ceil((i+s-Zn)/$e)),f=!1;if(c<l||d<h)return!1;let u=t==="smooth"?Pe.slice():Pe,g=le(a*(1.2+r*5));for(let y=h;y<=d;y++)for(let m=l;m<=c;m++){let p=y*be+m,x=Math.hypot($n+m*$e-e,Zn+y*$e-i)/s;if(x>1)continue;let _=Qh[p];if(_<.5&&(f=!0),typeof t=="number"){x+(Jd[p]-.5)*.22<.93&&(Ln[p]=t);continue}let M=(1-he(.15,1,x))*_,A=Pe[p];if(t==="up")A+=M*a*(1.2+r*5);else if(t==="down")A-=M*a*(1.2+r*5);else if(t==="flat")A=ne(A,o,(1-he(.7,1,x))*_*g);else if(t==="step")A=ne(A,o+.5+r*2.2,(1-he(.84,1,x+(vl[p]-.5)*.12))*_*le(g*1.6));else if(t==="smooth"){let w=0,v=0;for(let S=-2;S<=2;S++)for(let L=-2;L<=2;L++){let C=le(y+S,0,En-1)*be+le(m+L,0,be-1);w+=u[C],v++}A=ne(A,w/v,(1-he(.5,1,x))*_*g)}else t==="orig"&&(A=ne(A,Yr[p],(1-he(.6,1,x))*g),x<.9&&(Ln[p]=0));Pe[p]=le(A,Ka,Ya)}return this.edited=!0,typeof t!="number"&&this.guard(l,h,c,d),this.paintRect(l,h,c,d),f}guard(t,e,i,s){for(let r=Math.max(1,e-2);r<=Math.min(En-2,s+2);r++)for(let a=Math.max(1,t-2);a<=Math.min(be-2,i+2);a++){let o=r*be+a;if(wn[o]>Yn)if(Pe[o]>wn[o]+.02)wn[o]=Yn;else continue;if($a[o])continue;let l=Yn;for(let c=-1;c<=1;c++)for(let h=-1;h<=1;h++)l=Math.max(l,wn[o+c*be+h]);l>Yn&&Pe[o]<l+.06&&(Pe[o]=l+.06)}}box(t,e,i){return[Math.max(1,Math.floor((t-i-$n)/$e)),Math.max(1,Math.floor((e-i-Zn)/$e)),Math.min(be-2,Math.ceil((t+i-$n)/$e)),Math.min(En-2,Math.ceil((e+i-Zn)/$e))]}lake(t,e,i,s,r){let[a,o,l,c]=this.box(t,e,i*1.6+.6),h=.45+s*.9,d=!1;for(let f=o;f<=c;f++)for(let u=a;u<=l;u++){let g=f*be+u,y=Math.hypot($n+u*$e-t,Zn+f*$e-e),m=y/i+(vl[g]-.5)*.22;if(!(m>1.6)){if(Qh[g]<.75){m<1&&(d=!0);continue}if(m<.92){let p=r-.16-h*Math.pow(Math.max(0,1-m/.92),.55);Pe[g]=le(Math.max(Math.min(Pe[g],p),r-h-.3),Ka,Ya),wn[g]=r,(Ln[g]===0||Ln[g]===1)&&(Ln[g]=2)}else if(wn[g]===Yn&&!$a[g]){let p=(m-.92)*i;Pe[g]=Math.min(Math.max(Pe[g],r+.1-Math.max(0,p-.35)*1.5),Math.max(r+.12+p*1.5,Yr[g]>Pe[g]?Pe[g]:0))}}}return this.edited=!0,this.guard(a,o,l,c),this.paintRect(a,o,l,c),d}dry(t,e,i){let[s,r,a,o]=this.box(t,e,i);for(let c=r;c<=o;c++)for(let h=s;h<=a;h++){let d=c*be+h;Math.hypot($n+h*$e-t,Zn+c*$e-e)>i||wn[d]===Yn||(Pe[d]=Math.max(Pe[d],wn[d]+.03),wn[d]=Yn,Ln[d]===2&&(Ln[d]=0))}let l=this.streams.length;return this.streams=this.streams.filter(c=>!c.p.some(h=>Math.hypot(h[0]-t,h[1]-e)<i)),this.streams.length!==l&&this.mask(),this.edited=!0,this.paintRect(s,r,a,o),!1}at(t,e){return Te(t,e)}waterAt(t,e){return vr(t,e)}get watery(){return this.streams.length>0||wn.some(t=>t>Yn)}mask(){$a.fill(0);for(let t of this.streams)for(let[e,i]of t.p){let[s,r,a,o]=this.box(e,i,t.w*1.15);for(let l=r;l<=o;l++)for(let c=s;c<=a;c++)Math.hypot($n+c*$e-e,Zn+l*$e-i)<t.w*1.15&&($a[l*be+c]=1)}}descend(t,e,i=0,s=0,r=170){let a=[[t,e]],o=0,l=xi(t,e);if(l!==null&&!i&&!s){let h=1e9;for(let d=0;d<48;d++){let f=d/48*6.283,u=Math.cos(f),g=Math.sin(f),y=0;for(;y<14&&xi(t+u*y,e+g*y)!==null;)y+=.2;let m=Te(t+u*(y+1.3),e+g*(y+1.3))+y*.06;m<h&&yi(t+u*(y+1),e+g*(y+1))>.8&&(h=m,i=u,s=g)}}let c=l;for(let h=0;h<r;h++){let d=xi(t,e);if(c!==null&&d===null){c=null;for(let f=0;f<3;f++)t+=i*.25,e+=s*.25,a.push([t,e])}if(c===null){let u=(Te(t+.45,e)-Te(t-.45,e))/.9,g=(Te(t,e+.45)-Te(t,e-.45))/(2*.45),y=Math.hypot(u,g);if(y<.035){if(++o>14)break}else{o=0;let p=le(y*1.6,.18,.7);i=i*(1-p)-u/y*p,s=s*(1-p)-g/y*p}let m=Math.hypot(i,s)||1;i/=m,s/=m}if(t+=i*.25,e+=s*.25,yi(t,e)<.75)break;if(a.push([t,e]),Te(t,e)<-.25||c===null&&xi(t,e)!==null&&h>8){t+=i*.4,e+=s*.4,a.push([t,e]);break}}return a}stream(t,e){let i=[],s=null;for(let x of t){if(!s){i.push([...x]),s=[...x];continue}let _;for(;(_=Math.hypot(x[0]-s[0],x[1]-s[1]))>=.22;)s=[s[0]+(x[0]-s[0])/_*.22,s[1]+(x[1]-s[1])/_*.22],i.push(s)}for(let x=0;x<3;x++)for(let _=1;_<i.length-1;_++)i[_]=[(i[_-1][0]+i[_][0]*2+i[_+1][0])/4,(i[_-1][1]+i[_][1]*2+i[_+1][1])/4];if(i.length<6)return"K\xE9o d\xE0i th\xEAm m\u1ED9t ch\xFAt, t\u1EEB ch\u1ED7 cao xu\u1ED1ng ch\u1ED7 th\u1EA5p";let r=xi(...i[0]);if(r===null&&Te(...i[0])<.25)return"H\xE3y b\u1EAFt \u0111\u1EA7u t\u1EEB h\u1ED3 ho\u1EB7c ch\u1ED7 \u0111\u1EA5t cao";let a=[],o=[],l=r!==null?r:Te(...i[0])-.1,c=r===null,h="",d=r===null;for(let x of i){if(yi(...x)<.75){h="fixed";break}let _=xi(...x),M=Te(...x);if(!c){if(_!==null&&Math.abs(_-r)<.05){o.push(x),a.push(r);continue}c=!0}if(_!==null&&_<l+.05&&(o.push(x),a.push(Math.min(l,_)),h="lake",o.length>4))break;if(M<-.25){o.push(x),a.push(Math.min(l,0)),h="sea";break}if(M>l+1.1){h="up";break}l=Math.min(l-.003,M-.1),M<.12&&(l=Math.min(l,Math.max(M,0))),o.push(x),a.push(l)}if(o.length<6)return h==="up"?"N\u01B0\u1EDBc ch\u1EC9 ch\u1EA3y t\u1EEB cao xu\u1ED1ng th\u1EA5p":"\u0110o\u1EA1n n\xE0y qu\xE1 ng\u1EAFn ho\u1EB7c ch\u1EA1m v\xF9ng c\u1ED1 \u0111\u1ECBnh";let f=[1e9,1e9,-1e9,-1e9];for(let[x,_]of o)f=[Math.min(f[0],x),Math.min(f[1],_),Math.max(f[2],x),Math.max(f[3],_)];let u=e*1.8+.3,[g,y]=this.box(f[0]-u,f[1]-u,0),[,,m,p]=this.box(f[2]+u,f[3]+u,0);for(let x=y;x<=p;x++)for(let _=g;_<=m;_++){let M=x*be+_,A=$n+_*$e,w=Zn+x*$e,v=1e9,S=0;for(let C=0;C<o.length;C++){let B=(o[C][0]-A)**2+(o[C][1]-w)**2;B<v&&(v=B,S=C)}if(v=Math.sqrt(v),v>e*1.8+.2||Qh[M]<.7||wn[M]>Yn)continue;let L=a[S]-.24;v<e*1.05?Pe[M]=Math.min(Pe[M],L+he(e*.55,e*1.05,v)*.3):(Pe[M]=Math.min(Pe[M],Math.max(a[S]+.1+(v-e)*1.7,L)),Pe[M]<a[S]+.05&&Pe[M]>a[S]-.45&&(Pe[M]=a[S]+.05)),v<e*.9&&Ln[M]===0&&(Ln[M]=3)}if(this.streams.push({w:+e.toFixed(2),p:o.map(x=>x.map(_=>+_.toFixed(2)))}),this.mask(),this.edited=!0,d&&this.lake(o[0][0],o[0][1],e*1.35+.25,.2,a[0]+.02),h!=="sea"&&h!=="lake"){let x=o[o.length-1];Te(...x)>.2&&this.lake(x[0],x[1],e*1.6+.45,.3,a[a.length-1])}return this.guard(g,y,m,p),this.paintRect(g,y,m,p),null}mount(t,e,i,s,r,a){let o=Math.max(1.7,i),l=o*1.6;for(let _=0;_<24;_++)for(let M of[.5,1])if(yi(t+Math.cos(_/24*6.283)*l*M,e+Math.sin(_/24*6.283)*l*M)<.75)return"Ch\u1ECDn ch\u1ED7 c\xE1ch xa h\u1EA3i \u0111\u0103ng, h\u1ED3 ch\xEDnh v\xE0 b\u1EBFn t\xE0u h\u01A1n m\u1ED9t ch\xFAt";let c=Math.max(Te(t,e),.5),h=Math.min(Ya-.6,c+1.5+s*2.4),[d,f,u,g]=this.box(t,e,l*1.3);for(let _=f;_<=g;_++)for(let M=d;M<=u;M++){let A=_*be+M,w=Math.hypot($n+M*$e-t,Zn+_*$e-e)/l+(vl[A]-.5)*.3;wn[A]>Yn&&w<1.05&&(wn[A]=Yn),Pe[A]=Math.max(Pe[A],ne(h,Pe[A],he(.86,1.04,w)),c*.8*(1-he(1,1.3,w))+Pe[A]*he(1,1.3,w)),w<1&&Ln[A]!==5&&(Ln[A]=0)}this.edited=!0;let y=Math.hypot(r,a)||1;r/=y,a/=y,this.lake(t-r*o*.12,e-a*o*.12,o*.98,.5,h-.14);let m=[];for(let _=0;_<l*1.18;_+=.22)m.push([t+r*_,e+a*_]);let p=m[m.length-1],x=this.stream([...m,...this.descend(p[0],p[1],r,a)],le(o*.3,.42,1.1));return this.guard(d,f,u,g),this.paintRect(d,f,u,g),x}open(t){this.load(t),t||(this.edited=!1),this.mask(),this.paintRect(0,0,be-1,En-1)}snap(){return{h:Pe.slice(),p:Ln.slice(),w:wn.slice(),s:this.streams.slice(),e:this.edited}}restore(t){Pe.set(t.h),Ln.set(t.p),wn.set(t.w),this.streams=t.s.slice(),this.mask(),this.edited=t.e,this.paintRect(0,0,be-1,En-1)}reset(){Pe.set(Yr),Ln.fill(0),wn.fill(Yn),$a.fill(0),this.streams=[],this.edited=!1,this.paintRect(0,0,be-1,En-1)}hit(t,e=!0){let i=t.origin,s=t.direction,r=new I,a=s.y<0&&i.y>Ya+.2?(Ya+.2-i.y)/s.y:0,o=a,l=e?0:Ka;for(let c=0;c<900&&a<150;c++){r.copy(i).addScaledVector(s,a);let h=Math.max(Te(r.x,r.z),l,e?xi(r.x,r.z)??l:l),d=r.y-h;if(d<=0){let f=o,u=a;for(let g=0;g<12;g++){let y=(f+u)/2;r.copy(i).addScaledVector(s,y),r.y>Math.max(Te(r.x,r.z),l,e?xi(r.x,r.z)??l:l)?f=y:u=y}return r.y=Math.max(Te(r.x,r.z),l,e?xi(r.x,r.z)??l:l),r}o=a,a+=Math.max(.06,d*.3)}return null}save(){if(!this.edited)return null;let t={h:{},p:{},w:{},s:this.streams},e=i=>{let s="";for(let r=0;r<i.length;r++)s+=String.fromCharCode(i[r]);return btoa(s)};for(let i=0;i*16<En;i++)for(let s=0;s*16<be;s++){let r=new Int16Array(256),a=new Uint8Array(256),o=new Int16Array(256),l=0,c=0,h=0;for(let f=0;f<16;f++)for(let u=0;u<16;u++){let g=s*16+u,y=i*16+f;if(g>=be||y>=En)continue;let m=y*be+g;l|=r[f*16+u]=Math.round((Pe[m]-Yr[m])*200),c|=a[f*16+u]=Ln[m],wn[m]>Yn&&(h|=o[f*16+u]=Math.max(1,Math.round(wn[m]*200)))}let d=s+"_"+i;l&&(t.h[d]=e(new Uint8Array(r.buffer))),c&&(t.p[d]=e(a)),h&&(t.w[d]=e(new Uint8Array(o.buffer)))}return t}load(t){if(Pe.set(Yr),Ln.fill(0),wn.fill(Yn),this.streams=[],!t)return;let e=s=>{let r=atob(s),a=new Uint8Array(r.length);for(let o=0;o<r.length;o++)a[o]=r.charCodeAt(o);return a},i=(s,r)=>{for(let a in s||{})try{let[o,l]=a.split("_").map(Number),c=e(s[a]);for(let h=0;h<16;h++)for(let d=0;d<16;d++){let f=o*16+d,u=l*16+h;f<be&&u<En&&r(u*be+f,c,h*16+d)}}catch{}};i(t.h,(s,r,a)=>{let o=r[a*2]|r[a*2+1]<<8;Pe[s]=le(Yr[s]+(o>32767?o-65536:o)/200,Ka,Ya)}),i(t.p,(s,r,a)=>{Ln[s]=r[a]<tu.length?r[a]:0}),i(t.w,(s,r,a)=>{let o=r[a*2]|r[a*2+1]<<8;wn[s]=o?o/200:Yn}),this.streams=(Array.isArray(t.s)?t.s:[]).filter(s=>s&&s.w>0&&Array.isArray(s.p)&&s.p.length>3),this.mask(),this.edited=!0}dress(t,e=6500){if(!this.rocks){this.rocks=[],this.dressG=new cn,this.group.add(this.dressG);for(let p=0;p<12;p++){let x=new ri(p);x.add(yl(p*13+3),"#ffffff",{moss:p<6?"#9fd45a":null});let _=new ir(x.geometry(),ts(),260);_.castShadow=_.receiveShadow=!0,_.frustumCulled=!1,this.rocks.push(_),this.dressG.add(_)}let m=new ri(2);for(let p=0;p<4;p++){let x=p*1.7;m.add(new qn(.034,.2+p%2*.07,3,1,!0),"#ffffff",{p:[Math.cos(x)*.05,.1,Math.sin(x)*.05],r:[Math.sin(x)*.35,x,-Math.cos(x)*.35],sway:.1})}this.grass=new ir(m.geometry(),ts(),e),this.grass.receiveShadow=!0,this.grass.frustumCulled=!1,this.dressG.add(this.grass)}let i=new Xn,s=new $t,r=new Array(12).fill(0),a=["#a8998f","#b8a596","#c9b19a","#9b8f8c","#b09f92"],o=[],l=new Map,c=(m,p)=>Math.round(m/1.1)+"_"+Math.round(p/1.1),h=(m,p,x)=>{if(Za($a,m,p)||xi(m,p)!==null)return!0;for(let _ of t)if(Math.hypot(_.x-m,_.z-p)<_.r+x)return!0;return!1};for(let m=0;m<92;m++)for(let p=0;p<118;p++){let x=Ht(p*7919+m*104729+17),_=$n+.6+(p+x())*.45,M=Zn+.4+(m+x())*.45,A=Te(_,M);if(A<-.5)continue;let w=$r(_,M),v=x(),S=Za(Ln,_,M),L=0,C=0,B=!0,G=M>.2&&M<7.5?Math.abs(_-Qd(M)):9;if(Math.abs(_-8.6)<1&&M>-1.8&&M<1.4||G<1.05||Math.hypot(_-xr.x,M-xr.z)<1.55||_>2.6&&_<14.4&&M>6.6&&M<9.9||(w>1.3&&A>1&&v<.62?(L=.42+x()*.42,C=A-.14):A>-.45&&A<.75&&w>.3&&v<.3&&Za(Jh,_,M)<.35&&S!==2?(L=.32+x()*.6,C=A-.08,B=A>.3):S===3&&w<1.3&&v<.1&&(L=.2+x()*.3,C=A-.05,B=!1),!L||h(_,M,-.1)))continue;let P=c(_,M),O=!1;for(let Y=-1;Y<=1&&!O;Y++)for(let H=-1;H<=1&&!O;H++)for(let et of l.get(Math.round(_/1.1)+Y+"_"+(Math.round(M/1.1)+H))||[])if(Math.hypot(et[0]-_,et[1]-M)<(et[2]+L)*.47){O=!0;break}if(O)continue;l.has(P)||l.set(P,[]),l.get(P).push([_,M,L]);let V=(B&&S!==5?0:6)+(x()*6|0);r[V]>=260||(i.position.set(_,C,M),i.rotation.set((x()-.5)*.5,x()*6,(x()-.5)*.5),i.scale.set(L*(.9+x()*.4),L*(.8+x()*.5),L*(.85+x()*.3)),i.updateMatrix(),this.rocks[V].setMatrixAt(r[V],i.matrix),s.set(a[x()*5|0]),S===5&&s.lerp(new $t("#fff"),.5),s.multiplyScalar(.92+x()*.16),this.rocks[V].setColorAt(r[V]++,s))}this.rocks.forEach((m,p)=>{m.count=r[p],m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0)});let d=[],f=262,u=202;for(let m=0;m<u;m++)for(let p=0;p<f;p++){let x=Ht(p*6151+m*49157+5),_=$n+(p+x())*.206,M=Zn+(m+x())*.207,A=Te(_,M),w=Za(Ln,_,M);A<.6||!(w===0||w===1||w>=8)||w===0&&(Za(jd,_,M)<.5||Za(Jh,_,M)*he(1.25,.9,A)>.5)||x()>.2+gr(_*.9+40,M*.9+40)*(w?1.25:1.05)||$r(_,M)>.75||h(_,M,.05)||Math.hypot((_-rn.x)/(rn.rx+.3),(M-rn.z)/(rn.rz+.3))<1||Math.hypot(_-xr.x,M-xr.z)<1.6||d.push([_,M,A,x(),x(),x(),x(),w])}let g=Math.max(1,d.length/e),y=0;for(let m=0;m<d.length&&y<e;m+=g){let[p,x,_,M,A,w,v,S]=d[m|0];i.position.set(p,_-.02,x),i.rotation.set(0,M*6,0),i.scale.setScalar(.75+A*.9),i.updateMatrix(),this.grass.setMatrixAt(y,i.matrix);let L=w<(S===9?.45:.02);s.set(L?["#ffffff","#ffd84a","#ff9fc0","#c79bff"][v*4|0]:S===8?["#e0bb45","#c99f33","#f0d56a"][v*3|0]:["#79ad3d","#94c24b","#5f9a37","#a9cf5a"][v*4|0]),this.grass.setColorAt(y++,s)}this.grass.count=y,this.grass.instanceMatrix.needsUpdate=!0,this.grass.instanceColor&&(this.grass.instanceColor.needsUpdate=!0)}};function yl(n,t=1){let e=new ei(1,t),i=e.attributes.position,s=Ht(n),r=[...Array(7)].map(()=>[new I(s()-.5,s()*.9-.35,s()-.5).normalize(),.62+s()*.3]),a=new I;for(let o=0;o<i.count;o++){a.fromBufferAttribute(i,o);for(let[l,c]of r){let h=a.dot(l);h>c&&a.addScaledVector(l,c-h)}i.setXYZ(o,a.x,a.y,a.z)}return e.computeVertexNormals(),e}var _i=n=>new $t(n),Cn={uZen:{value:_i("#2f7fdc")},uHor:{value:_i("#bfe2fb")},uGlow:{value:_i("#ffb45e")},uGlowK:{value:0},uSun:{value:new I(0,1,0)},uSunC:{value:_i("#fff")},uMoon:{value:new I},uMoonC:{value:_i("#cfe0ff")},uLit:{value:_i("#fff")},uShade:{value:_i("#9db7da")},uKey:{value:new I(0,1,0)},uFog:{value:0},uFlash:{value:0}},ja=`
uniform vec3 uZen,uHor,uGlow,uSun,uSunC,uMoon,uMoonC; uniform float uGlowK,uFlash,uFog;
vec3 skyCol(vec3 d){
  float h=max(d.y,0.); vec3 c=mix(uHor,uZen,pow(smoothstep(0.,.5,h),.62));
  float ca=dot(d.xz,uSun.xz)/max(length(d.xz)*length(uSun.xz),1e-4);
  float g=(exp(-(1.-ca)*5.)+.12*(1.+ca))*exp(-h*3.4)*uGlowK;
  c=mix(c,uGlow,clamp(g,0.,.95)); return c+uFlash*vec3(.5,.55,.7);
}`,Zr=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`,es=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;function K0(){let n={...Cn,...An,uStar:{value:0},uPhase:{value:.2}},t=new Fe(new dn(400,48,32),new je({uniforms:n,side:ii,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vD; uniform float uStar,uPhase,uTime; ${Zr}${ja}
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
      gl_FragColor=vec4(c,1.);${es}}`}));return t.frustumCulled=!1,t.renderOrder=-10,t.userData.u=n,t}function j0(){let n=new cn;for(let[t,e,i,s]of[[-190,17,4,.16],[-150,12,9,.34],[-112,6.5,21,.55]]){let a=[],o=[],l=[];for(let d=0;d<=520;d++){let f=d/520*Math.PI*2,u=Math.cos(f),g=Math.sin(f),y=g*t,m=u*t,p=Math.pow(gr(u*6.2+i+20,g*6.2+i*3.1+20),1.6)*e*1.9+mr(u*40+90,g*40+90+i)*e*.09;if(p*=i===21?he(.5,.74,mr(u*3.4+42,g*3.4+40)):ne(1,.4,Math.exp(-Math.pow(((f+.06+Math.PI)%(2*Math.PI)-Math.PI)/.26,2))),a.push(y,-.5,m,y,p,m),o.push(0,p/e),d){let x=d*2-2;l.push(x,x+2,x+1,x+1,x+2,x+3)}}let c=new Re;c.setAttribute("position",new Qt(a,3)),c.setAttribute("aT",new Qt(o,1)),c.setIndex(l);let h=new Fe(c,new je({uniforms:{...Cn,uK:{value:s}},side:On,vertexShader:"attribute float aT; varying float vT; varying vec3 vP; void main(){vT=aT;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying float vT; varying vec3 vP; uniform float uK; uniform vec3 uShade; ${ja}
      void main(){ vec3 d=normalize(vP-cameraPosition); vec3 s=skyCol(vec3(d.x,max(d.y,.02),d.z)); vec3 c=mix(s,uZen*.55+uShade*.22,uK*(.55+.75*smoothstep(0.,.6,vT))*(1.-uFog));
      gl_FragColor=vec4(c,1.);${es}}`}));h.renderOrder=-8,h.frustumCulled=!1,n.add(h)}return n}function J0(){let n=Ht(31),t=[],e=[];for(let o=0;o<64;o++)e.push({a:o*2.39996,d:82+n()*58,y:17+n()*34,s:.75+n()*.85,k:o*23%64/64});e.sort((o,l)=>l.d-o.d);for(let o of e){let l=15+(n()*8|0),c=[];for(let h=0;h<l;h++){let d=h/(l-1)*2-1,f=1-d*d,u=n(),g=d*11*o.s+(n()-.5)*2,y=o.d+(n()-.5)*3,m=Math.cos(o.a),p=Math.sin(o.a);c.push([p*y+m*g,o.y+u*u*6.2*f*o.s-.4,-m*y+p*g,(2.3+f*2.4*(1.1-u*.55)+n())*o.s,n()*40,o.k])}c.sort((h,d)=>d[1]-h[1]),t.push(...c)}let i=new Ua,s=new gs(2,2);i.index=s.index,i.setAttribute("position",s.attributes.position),i.setAttribute("aC",new ms(new Float32Array(t.flatMap(o=>o.slice(0,4))),4)),i.setAttribute("aS",new ms(new Float32Array(t.flatMap(o=>o.slice(4))),2)),i.instanceCount=t.length;let r={...Cn,...An,uCover:{value:.4},uDrift:{value:0}},a=new Fe(i,new je({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aC; attribute vec2 aS; uniform float uCover,uDrift; uniform vec3 uKey; varying vec3 vL; varying vec2 vU; varying float vS,vA; varying vec3 vP;
    void main(){ vU=position.xy; vS=aS.x; float on=smoothstep(aS.y-.02,aS.y+.05,uCover); vA=on;
      vec3 c=aC.xyz; float dr=uDrift*.0085, cd=cos(dr), sd=sin(dr); c.xz=vec2(cd*c.x-sd*c.z,sd*c.x+cd*c.z); vP=c; vL=normalize((viewMatrix*vec4(uKey.x*1.1,.75,uKey.z*.5,0.)).xyz); vec4 v=viewMatrix*vec4(c,1.); v.xy+=position.xy*aC.w*(.5+.5*on)*1.12; gl_Position=projectionMatrix*v; if(on<=0.)gl_Position=vec4(2.); }`,fragmentShader:`varying vec2 vU; varying vec3 vL; varying float vS,vA; varying vec3 vP; uniform vec3 uLit,uShade; uniform float uTime; ${Zr}${ja}
    void main(){ float r=length(vU); float w=vn(vU*2.6+vS+uTime*.015)*.6+vn(vU*6.+vS)*.4; float a=smoothstep(1.,.52,r+(w-.5)*.34); if(a<.01)discard;
      vec3 n=normalize(vec3(vU+(w-.5)*.4,sqrt(max(.02,1.-min(r*r,1.)))));
      float l=smoothstep(-.35,.95,dot(n,normalize(vec3(vL.x,max(vL.y,.3),max(vL.z,.2)))));
      vec3 c=mix(uShade,uLit,l); vec3 d=normalize(vP-cameraPosition); vec3 s=skyCol(d);
      c=mix(c,s,.12+.55*uFog+.2*smoothstep(95.,140.,length(vP.xz))); c+=uFlash*.6;
      gl_FragColor=vec4(c,a*vA*.96);${es}}`}));return a.frustumCulled=!1,a.renderOrder=-6,a.userData.u=r,a}function Q0(n,t){let e=new Nr(t.HG,t.NX,t.NZ,za,ui);t.tex=e,e.magFilter=e.minFilter=ti,e.needsUpdate=!0;let i={...Cn,...An,uH:{value:e},uBox:{value:new I(t.X0,t.Z0,t.S)},uGrid:{value:new ct(t.NX,t.NZ)},uDeep:{value:_i("#0f55a4")},uShal:{value:_i("#34c0c4")},uAmb:{value:_i("#fff")},uWave:{value:.5},uLamp:{value:n.map(a=>a.p)},uLampC:{value:n.map(a=>a.c)},uShip:{value:new I(17,5,0)}},s=new zi(380,96);s.rotateX(-Math.PI/2);let r=new Fe(s,new je({uniforms:i,transparent:!0,vertexShader:"varying vec3 vP; void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vP; uniform sampler2D uH; uniform vec3 uBox; uniform vec2 uGrid; uniform vec3 uDeep,uShal,uAmb,uShip; uniform float uTime,uWave,uNight; uniform vec3 uLamp[${n.length}],uLampC[${n.length}]; ${Zr}${ja}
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
      gl_FragColor=vec4(c,mix(.62,1.,smoothstep(-.05,1.1,dep)));${es}}`}));return r.renderOrder=1,r.userData.u=i,r}function tm(n){let t=new cn,e=new zi(1,48);e.rotateX(-Math.PI/2);let i={...Cn,...An,uAmb:{value:_i("#fff")}},s=new Fe(e,new je({uniforms:i,transparent:!0,vertexShader:"varying vec3 vP; varying vec2 vU; void main(){vU=position.xz;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vP; varying vec2 vU; uniform vec3 uAmb; uniform float uTime; ${Zr}${ja}
    void main(){ vec2 p=vP.xz; float w=vn(p*2.2+uTime*.35)+vn(p*4.5-uTime*.5)*.5; vec3 V=normalize(cameraPosition-vP); vec3 R=reflect(-V,normalize(vec3((w-.75)*.12,1.,(w-.7)*.12)));
      vec3 c=mix(vec3(.10,.52,.80),vec3(.30,.80,.90),smoothstep(.4,1.,length(vU)))*uAmb; c=mix(c,skyCol(R),.28);
      c+=smoothstep(1.02,1.18,w)*.35*uAmb; float e=smoothstep(.93,1.,length(vU)+(w-.75)*.05); c=mix(c,vec3(.9,.97,1.)*uAmb,e*.8);
      gl_FragColor=vec4(c,.95);${es}}`}));s.scale.set(n.rx*.97,1,n.rz*.97),s.position.set(n.x,n.y,n.z),s.renderOrder=2,t.add(s);let r=26,a=[],o=[],l=[];for(let f=0;f<=r;f++){let u=f/r,g,y;if(u<.3)g=n.y-.02,y=ne(-1.55,.45,u/.3);else{let p=(u-.3)/.7;g=n.y-.02-Math.pow(p,1.75)*(n.y+.02),y=.45+Math.sqrt(p)*.75}let m=ne(.52,.82,u);for(let p=0;p<=6;p++){let x=p/6*2-1;if(a.push(8.6+x*m,g+(1-x*x)*.07,y+(1-x*x)*.1),o.push(x,u),f&&p){let _=(f-1)*7+p-1,M=f*7+p-1;l.push(_,M,_+1,_+1,M,M+1)}}}let c=new Re;c.setAttribute("position",new Qt(a,3)),c.setAttribute("uv",new Qt(o,2)),c.setIndex(l);let h={...An,uAmb:i.uAmb,uFlow:{value:1}},d=new Fe(c,new je({uniforms:h,transparent:!0,side:On,depthWrite:!1,vertexShader:"varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vU; uniform vec3 uAmb; uniform float uTime,uFlow; ${Zr}
    void main(){ float w=.35+.65*uFlow; float x=vU.x/w; if(abs(x)>1.||uFlow<.02)discard; float s=vn(vec2(vU.x*9.,vU.y*5.-uTime*2.6))*.6+vn(vec2(vU.x*22.,vU.y*9.-uTime*4.2))*.4;
      vec3 c=mix(vec3(.25,.66,.92),vec3(.95,.99,1.),smoothstep(.35,.72,s+vU.y*.16)); c*=uAmb;
      gl_FragColor=vec4(c,smoothstep(1.,.82,abs(x)+(s-.5)*.2)*(.75+.2*s));${es}}`}));return d.renderOrder=3,t.add(d),t.userData={lk:s,wu:h,lu:i},t}function em(n,t){let e=new cn,{NX:i,NZ:s,S:r,X0:a,Z0:o,HG:l,WG:c,DRY:h}=n,d={...Cn,...An,uAmb:t},f=new je({uniforms:d,transparent:!0,vertexShader:"attribute float aD; varying float vD; varying vec3 vP; void main(){vD=aD;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 vP; varying float vD; uniform vec3 uAmb; uniform float uTime; ${Zr}${ja}
    void main(){ if(vD<-.12)discard; vec2 p=vP.xz; float w=vn(p*2.2+uTime*.35)+vn(p*4.5-uTime*.5)*.5; vec3 V=normalize(cameraPosition-vP); vec3 R=reflect(-V,normalize(vec3((w-.75)*.12,1.,(w-.7)*.12)));
      vec3 c=mix(vec3(.32,.80,.88),vec3(.08,.46,.76),smoothstep(.1,.9,vD))*uAmb; c=mix(c,skyCol(R),.27); c+=smoothstep(1.02,1.18,w)*.32*uAmb;
      c=mix(c,vec3(.92,.98,1.)*uAmb,smoothstep(.13,.02,vD+(w-.75)*.09)*.8); gl_FragColor=vec4(c,mix(.72,.95,smoothstep(.0,.4,vD)));${es}}`}),u=new je({uniforms:d,transparent:!0,side:On,depthWrite:!1,vertexShader:"attribute float aF; varying float vF; varying vec2 vU; void main(){vF=aF;vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vU; varying float vF; uniform vec3 uAmb; uniform float uTime; ${Zr}
    void main(){ float x=vU.x,sp=1.1+vF*2.2; float s=vn(vec2(x*5.,vU.y*mix(2.6,1.5,vF)-uTime*sp))*.6+vn(vec2(x*12.,vU.y*mix(5.,2.8,vF)-uTime*sp*1.6))*.4;
      vec3 c=mix(vec3(.14,.55,.84),vec3(.94,.99,1.),smoothstep(mix(.62,.34,vF),mix(.95,.72,vF),s+smoothstep(.72,1.,abs(x))*.16)); c*=uAmb; float a=smoothstep(1.,.8,abs(x)+(s-.5)*.22)*mix(.86,.8+.2*s,vF); gl_FragColor=vec4(c,a);${es}}`}),g=new Fe(new Re,f),y=new Fe(new Re,u);g.renderOrder=2,y.renderOrder=3,g.frustumCulled=y.frustumCulled=!1,e.add(g,y);let m={G:e,foam:[]};return m.refresh=()=>{let p=new Map,x=[],_=[],M=[],A=(P,O)=>{let V=c[O*i+P];if(V>h)return V;for(let Y=-1;Y<=1;Y++)for(let H=-1;H<=1;H++){let et=P+H,Z=O+Y;et>=0&&Z>=0&&et<i&&Z<s&&(V=Math.max(V,c[Z*i+et]))}return V},w=(P,O,V)=>{let Y=O*i+P;return p.has(Y)||(p.set(Y,x.length/3),x.push(a+P*r,V,o+O*r),_.push(V-l[Y])),p.get(Y)};for(let P=0;P<s-1;P++)for(let O=0;O<i-1;O++){let V=P*i+O;if(c[V]===h&&c[V+1]===h&&c[V+i]===h&&c[V+i+1]===h)continue;let Y=Math.max(c[V],c[V+1],c[V+i],c[V+i+1]);if([A(O,P),A(O+1,P),A(O,P+1),A(O+1,P+1)].some(lt=>Math.abs(lt-Y)>.06))continue;let et=w(O,P,Y),Z=w(O+1,P,Y),nt=w(O,P+1,Y),gt=w(O+1,P+1,Y);M.push(et,nt,Z,Z,nt,gt)}let v=new Re;v.setAttribute("position",new Qt(x,3)),v.setAttribute("aD",new Qt(_,1)),v.setIndex(M),g.geometry.dispose(),g.geometry=v,g.visible=M.length>0;let S=[],L=[],C=[],B=[];m.foam=[];for(let P of n.streams){let O=[];for(let lt=0;lt<P.p.length-1;lt++)for(let Gt=0;Gt<1;Gt+=.5)O.push([ne(P.p[lt][0],P.p[lt+1][0],Gt),ne(P.p[lt][1],P.p[lt+1][1],Gt)]);O.push(P.p[P.p.length-1]);let V=1e9,Y=0,H=O.map(([lt,Gt])=>{let j=n.waterAt(lt,Gt),xt=n.at(lt,Gt);return V=Math.min(V,j!==null?j+.02:xt+.2)}),et=[0];for(let lt=1;lt<O.length;lt++)et.push(et[lt-1]+Math.hypot(O[lt][0]-O[lt-1][0],O[lt][1]-O[lt-1][1]));let Z=H.map((lt,Gt)=>{let j=lt;for(let xt=Gt-1;xt>=0&&et[Gt]-et[xt]<2.2;xt--)j=Math.max(j,H[xt]-2.1*(et[Gt]-et[xt])**2);return j}),nt=S.length/3,gt=0;for(let lt=0;lt<O.length;lt++){let Gt=O[Math.max(0,lt-2)],j=O[Math.min(O.length-1,lt+2)],xt=Math.hypot(j[0]-Gt[0],j[1]-Gt[1])||1,Vt=-(j[1]-Gt[1])/xt,se=(j[0]-Gt[0])/xt;lt&&(Y+=Math.hypot(et[lt]-et[lt-1],Z[lt]-Z[lt-1]));let Mt=lt?le((Z[lt-1]-Z[lt])/(et[lt]-et[lt-1]+1e-4)*.8-.12):0;Mt>.45?gt+=Z[lt-1]-Z[lt]:(gt>.5&&m.foam.push({x:O[lt][0],y:Z[lt],z:O[lt][1],dx:(j[0]-Gt[0])/xt,dz:(j[1]-Gt[1])/xt,w:P.w,h:gt}),gt=0);for(let Yt=0;Yt<=6;Yt++){let qe=Yt/6*2-1;if(S.push(O[lt][0]+Vt*qe*P.w,Z[lt]+(1-qe*qe)*.05,O[lt][1]+se*qe*P.w),L.push(qe,Y),C.push(Mt),lt&&Yt){let re=nt+(lt-1)*7+Yt-1,ie=nt+lt*7+Yt-1;B.push(re,ie,re+1,re+1,ie,ie+1)}}}if(gt>.5){let lt=O[O.length-1];m.foam.push({x:lt[0],y:Z[Z.length-1],z:lt[1],dx:0,dz:0,w:P.w,h:gt})}for(let lt=0;lt<O.length;lt++)for(let Gt=0;Gt<7;Gt++){let j=nt+lt*7+Gt;C[j]=Math.max(C[j],(C[j-7]??0)*(lt?.72:0))}}let G=new Re;G.setAttribute("position",new Qt(S,3)),G.setAttribute("uv",new Qt(L,2)),G.setAttribute("aF",new Qt(C,1)),G.setIndex(B),y.geometry.dispose(),y.geometry=G,y.visible=B.length>0},m.refresh(),m}function nm(n){let t=new Ua,e=new gs(2,2);t.index=e.index,t.setAttribute("position",e.attributes.position);let i=new ms(new Float32Array(n*4),4),s=new ms(new Float32Array(n*4),4);t.setAttribute("aC",i),t.setAttribute("aK",s);let r={uAmb:{value:_i("#fff")}},a=new Fe(t,new je({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 aC,aK; varying vec2 vU; varying vec4 vK; void main(){vU=position.xy;vK=aK;vec4 v=viewMatrix*vec4(aC.xyz,1.);v.xy+=position.xy*aC.w;gl_Position=projectionMatrix*v;}",fragmentShader:`varying vec2 vU; varying vec4 vK; uniform vec3 uAmb; void main(){float r=length(vU);float a=smoothstep(1.,.45,r)*vK.a;if(a<.01)discard;float l=.72+.28*smoothstep(-.8,.8,vU.y-vU.x*.3);gl_FragColor=vec4(vK.rgb*uAmb*l,a);${es}}`}));a.frustumCulled=!1,a.renderOrder=5;let o=[],l=0;return a.userData={u:r,spawn(c){o.length<n&&o.push({t:0,...c})},step(c){let h=0;for(let d=o.length-1;d>=0;d--){let f=o[d];f.t+=c,f.t>f.life?o.splice(d,1):(f.x+=f.vx*c,f.y+=f.vy*c,f.z+=(f.vz||0)*c,f.g&&(f.vy-=f.g*c))}for(let d of o){let f=d.t/d.life,u=ne(d.s0,d.s1,f);i.setXYZW(h,d.x,d.y,d.z,u),s.setXYZW(h,d.c[0],d.c[1],d.c[2],d.a*Math.min(1,f*6)*(1-f)),h++}t.instanceCount=h,i.needsUpdate=s.needsUpdate=!0}},a}function im(n=3200){let t=Ht(3),e=new Float32Array(n*6),i=new Float32Array(n*2);for(let o=0;o<n;o++){let l=t()*66-33,c=t()*24,h=t()*66-33;e.set([l,c,h,l,c,h],o*6),i[o*2]=0,i[o*2+1]=1}let s=new Re;s.setAttribute("position",new hn(e,3)),s.setAttribute("aE",new hn(i,1));let r={...An,uAmt:{value:0},uAmb:{value:_i("#fff")}},a=new Co(s,new je({uniforms:r,transparent:!0,depthWrite:!1,vertexShader:`attribute float aE; uniform float uTime,uWind,uAmt; varying float vA; void main(){ vec3 p=position; float id=fract(p.x*7.13+p.z*3.7); vA=step(id,uAmt)*(.16+.2*aE);
      p.y=mod(p.y-uTime*(19.+id*6.),24.)-.3; p.y+=aE*.62; p.x+=p.y*uWind*.22; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`varying float vA; uniform vec3 uAmb; void main(){ if(vA<.01)discard; gl_FragColor=vec4(vec3(.78,.88,1.)*(uAmb*.7+.35),vA);${es}}`}));return a.frustumCulled=!1,a.renderOrder=8,a.userData.u=r,a}function sm(n=2600){let t=Ht(8),e=new Float32Array(n*3);for(let a=0;a<n;a++)e.set([t()*66-33,t()*22,t()*66-33],a*3);let i=new Re;i.setAttribute("position",new hn(e,3));let s={...An,uAmt:{value:0},uPx:{value:1}},r=new Po(i,new je({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:"uniform float uTime,uWind,uAmt,uPx; varying float vA; void main(){ vec3 p=position; float id=fract(p.x*7.13+p.z*3.7); vA=step(id,uAmt); p.y=mod(p.y-uTime*(1.1+id),22.)-.2; p.x+=sin(uTime*.8+id*30.)*.5+p.y*uWind*.3; vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; gl_PointSize=uPx*(70.+60.*id)/-v.z; }",fragmentShader:`varying float vA; void main(){ float a=smoothstep(.5,.2,length(gl_PointCoord-.5))*vA; if(a<.02)discard; gl_FragColor=vec4(vec3(.95,.97,1.),a*.9);${es}}`}));return r.frustumCulled=!1,r.renderOrder=8,r.userData.u=s,r}var ef=[[-14,"#0b2266","#3565bd","#6d6fc0",.05,"#9db9ff",1.35,"#6f94ea","#3b4270",1.45,"#7f9fe0","#2f4b94","#5c86d8"],[-5,"#1a3a8c","#7c7fc6","#ff9c66",.75,"#ffb08a",1.25,"#8593e6","#54426a",1.25,"#f3b7b4","#5a6cb4","#8f97dc"],[3,"#2f62c0","#f2a98c","#ffbd62",1,"#ffb072",2.5,"#a9b6f2","#7a5a58",1.25,"#ffd7b4","#a486b8","#e2bcb4"],[14,"#3f86dc","#cfe0ee","#ffe0a6",.5,"#ffe2b4",2.9,"#bcd6ff","#8a7a5c",1.25,"#fff4e2","#a9bfe0","#f4eadc"],[40,"#2f7bdc","#bfe3fb","#ffffff",0,"#fff3dc",3,"#c4e0ff","#8c8a64",1.3,"#ffffff","#a8c4e8","#ffffff"]].map(n=>n.map((t,e)=>typeof t=="string"?_i(t):t));function rm(n){let t=0;for(;t<ef.length-2&&n>ef[t+1][0];)t++;let e=ef[t],i=ef[t+1],s=le((n-e[0])/(i[0]-e[0]));return e.map((r,a)=>r.isColor?r.clone().lerp(i[a],s):ne(r,i[a],s))}var _l=new I;function Gi(n,t,e,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;_l.copy(t),_l[i]=0,_l.normalize();let c=.5*a/(a+o),h=1-_l.angleTo(n)/l;return Math.sign(_l[e])===1?h*c:o/(a+o)+c+c*(1-h)}var nf=class n extends bn{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new I,c=new I,h=new I(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,g=d.length/6,y=new I,m=.5/a;for(let p=0,x=0;p<d.length;p+=3,x+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[p+0]=h.x*Math.sign(l.x)+c.x*r,d[p+1]=h.y*Math.sign(l.y)+c.y*r,d[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:y.set(1,0,0),u[x+0]=Gi(y,c,"z","y",r,i),u[x+1]=1-Gi(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),u[x+0]=1-Gi(y,c,"z","y",r,i),u[x+1]=1-Gi(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),u[x+0]=1-Gi(y,c,"x","z",r,t),u[x+1]=Gi(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),u[x+0]=1-Gi(y,c,"x","z",r,t),u[x+1]=1-Gi(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),u[x+0]=1-Gi(y,c,"x","y",r,t),u[x+1]=1-Gi(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),u[x+0]=Gi(y,c,"x","y",r,t),u[x+1]=1-Gi(y,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var Sn="#ffbe55",ns="#8a5a34",is="#a8713f",ss="#5b3a24",oe=(n,t,e,i=.06)=>new nf(n,t,e,2,Math.min(i,n/2.01,t/2.01,e/2.01));function sf(n,t,e){let i=new qn(n,t,14,2,!1),s=i.attributes.position,r=Ht(e),a=[...Array(15)].map((o,l)=>(l%2?.8:1.06)+(r()-.5)*.16);a[14]=a[0];for(let o=0;o<s.count;o++){let l=s.getX(o),c=s.getY(o),h=s.getZ(o),d=(t/2-c)/t;if(d<.1)continue;let f=Math.round((Math.atan2(l,h)/(2*Math.PI)+1)%1*14)%14,u=ne(1,a[f],d);s.setXYZ(o,l*u,c-(a[f]-.9)*.5*t*(d>.9?1:0),h*u)}return i.computeVertexNormals(),i}var E3=[...Array(4)].map((n,t)=>[sf(1,1,t*5+1),sf(1,1,t*5+2),sf(1,1,t*5+3),sf(1,1,t*5+4)]);function nu(n,t=1,e=0){let i=["#1f5a34","#256238","#2d6a35","#1c5238"][e%4],s=["#5fa04a","#6fae4c","#7bb552","#569a4e"][e%4];return n.cyl(.075*t,.12*t,.7*t,ss,{p:[0,.3*t,0],seg:8}),[[.92,1,.95],[.76,.95,1.5],[.58,.85,2.02],[.38,.75,2.5]].forEach(([a,o,l],c)=>n.add(E3[e%4][c],i,{p:[0,l*t,0],r:[0,c*1.1+e,0],s:[a*t,o*t,a*t],top:s,sway:.035*t,sway0:.03*t*c,var:.06})),n}function eu(n){let t=new ei(1,3),e=t.attributes.position,i=Ht(n),s=new I,r=i()*9,a=i()*9;for(let o=0;o<e.count;o++){s.fromBufferAttribute(e,o);let l=1+Math.sin(s.x*5+r)*Math.sin(s.y*5+a)*Math.sin(s.z*5)*.13+Math.sin(s.x*11+a)*Math.sin(s.z*11+r)*.05;e.setXYZ(o,s.x*l,s.y*l,s.z*l)}return t.computeVertexNormals(),t}var C3=[eu(1),eu(2),eu(3)];function Mi(n,t=1,e="#3d7a2e",i="#8cc04a",s=!0,r=1){let a=Ht(r*7+1),o=s?1.05*t:.12*t;s&&(n.cyl(.08*t,.14*t,1*t,ss,{p:[0,.45*t,0],seg:8}),n.bar([0,.7*t,0],[.3*t,1.1*t,.1*t],.045*t,ss));let l=s?6:4;for(let c=0;c<l;c++){let h=c/l*6.28+a(),d=c===0?0:.38*t,f=(.42+a()*.16)*t*(c===0?1.2:1);n.add(C3[c%3],e,{p:[Math.cos(h)*d,o+(c===0?.32*t:a()*.2*t),Math.sin(h)*d],r:[a(),a()*6,0],s:[f,f*.86,f],top:i,sway0:.05*t,var:.07})}return n}function iu(n,t=1,e="pink",i=2){let s={pink:["#d9779b","#ffd0df"],mai:["#d99a1c","#ffe25e"]}[e];Mi(n,t,s[0],s[1],!0,i);let r=Ht(i);for(let a=0;a<26;a++){let o=r()*6.28,l=r()*1.4-.2,c=.74*t;n.add(new rr(.045*t),e==="mai"?"#fff3a0":"#fff0f5",{p:[Math.cos(o)*Math.cos(l)*c,1.25*t+Math.sin(l)*c*.8,Math.sin(o)*Math.cos(l)*c],sway0:.05*t})}}function yr(n,t,e,i=2.6){n.add(oe(t+.12,e+.12,.09,.02),is,{p:[0,0,0]}),n.box(t,e,.1,Sn,{p:[0,0,.012],glow:i,top:"#ffd98a"}),n.box(.035,e,.12,ns,{p:[0,0,.014]}),n.box(t,.035,.12,ns,{p:[0,0,.014]}),n.add(oe(t+.2,.06,.16,.02),ns,{p:[0,-e/2-.08,.03]})}function rf(n,t,e,i,s){let r=Ht(s),a=Math.max(4,Math.round(e/.24)),o=Math.round(t/.26);n.box(t,.07,e,"#7a2c22",{p:[0,-.05,e/2]});for(let l=0;l<a;l++)for(let c=0;c<o;c++)n.add(new bn(t/o*.95,.055,e/a*1.25),i[r()*i.length|0],{p:[(c+.5)/o*t-t/2+(l%2-.5)*.03,.015+r()*.012,(l+.5)/a*e],r:[.09,0,0],var:.07})}function su(n,t={}){let{w:e=3,h:i=1.45,d:s=2.2,roof:r=["#b8402f","#c94b35","#a8382c","#d35a3e"],wall:a="#fbeedd",dorm:o=!0,chimney:l=!0,seed:c=1}=t,h=s*.56,d=Math.hypot(s/2+.28,h*(s/2+.28)/(s/2)),f=Math.atan2(h,s/2);n.add(oe(e+.24,1.3,s+.24,.06),"#94888c",{p:[0,-.38,0],var:.05}),n.add(oe(e,i,s,.05),a,{p:[0,.25+i/2,0],top:"#fff8ee"});let u=.25+i;for(let m of[-1,1]){let p=new Tn;p.moveTo(-s/2,0),p.lineTo(s/2,0),p.lineTo(0,h);let x=new In(p,{depth:.06,bevelEnabled:!1});n.add(x,a,{p:[m*(e/2-.03)-.03,u-.01,0],r:[0,Math.PI/2,0]})}for(let m of[-e/2,e/2])for(let p of[-s/2,s/2])n.add(oe(.15,i,.15,.03),is,{p:[m,.25+i/2,p]});for(let m of[-s/2,s/2])n.box(e,.12,.12,ns,{p:[0,u-.05,m]}),n.box(e,.1,.1,is,{p:[0,.3,m]});n.push([0,u+h+.02,0]),n.push([0,0,0],[f,0,0]),rf(n,e+.5,d,r,c),n.pop(),n.push([0,0,0],[0,Math.PI,0]),n.push([0,0,0],[f,0,0]),rf(n,e+.5,d,r,c+1),n.pop(),n.pop(),n.add(oe(e+.56,.13,.17,.05),"#8f3026",{p:[0,.06,0]}),n.pop();for(let m of[-1,1])for(let p of[-1,1])n.bar([m*(e/2+.26),u+h-.03,0],[m*(e/2+.26),u-h*.56/(s/2)*.5,p*(s/2+.28)],.05,is,{square:!0});let g=e>2.4?-e*.12:0;n.push([g,.25,s/2]),n.add(oe(.62,1,.1,.04),ns,{p:[0,.5,.01]}),n.add(oe(.46,.88,.12,.03),"#a3602f",{p:[0,.45,.02],top:"#bd7a42"}),n.box(.2,.2,.14,Sn,{p:[0,.66,.02],glow:2.6}),n.ball(.035,"#ffd56b",{p:[.16,.44,.1],det:1}),n.add(oe(.86,.14,.36,.04),"#a89a98",{p:[0,-.16,.2]}),n.pop();let y=e>2.4?[-e*.37,e*.14,e*.36]:[-e*.33,e*.33];for(let m of y){n.push([m,.25+i*.55,s/2+.01]),yr(n,e>2.4?.42:.34,.5),n.pop();let p=Ht(m*99+5);for(let x=0;x<6;x++)n.ball(.06,["#ff7f8f","#ffd34f","#ffffff","#6fae3c"][p()*4|0],{p:[m+(x/5-.5)*.46,.25+i*.55-.33,s/2+.13],det:1})}for(let m of[-1,1])n.push([m*(e/2+.01),.25+i*.55,0],[0,m*Math.PI/2,0]),yr(n,.5,.5),n.pop(),n.push([m*(e/2+.01),u+h*.4,0],[0,m*Math.PI/2,0]),yr(n,.24,.28),n.pop();if(o){n.push([e*.2,u+h*.48,s*.27]),n.box(.72,.62,.8,a,{p:[0,0,0]}),n.push([0,0,.41]),yr(n,.36,.36),n.pop();for(let m of[-1,1]){n.push([0,.62,0],[0,0,-m*.72]);for(let p=0;p<4;p++)n.box(.62,.06,.27,r[(p+1)%r.length],{p:[m*.3,0,-.36+p*.27],var:.06});n.pop()}n.pop()}return l&&(n.add(oe(.36,1,.36,.04),"#b06a55",{p:[-e*.3,u+h*.85,-s*.14],var:.05}),n.add(oe(.46,.12,.46,.03),"#7d4a3e",{p:[-e*.3,u+h*.85+.52,-s*.14]})),n}function af(n,t=1.5){n.add(oe(.24,.14,.24,.04),"#7d757a",{p:[0,.05,0]}),n.add(oe(.1,t,.1,.03),ns,{p:[0,t/2,0]}),n.add(oe(.32,.05,.32,.02),ss,{p:[0,t,0]}),n.box(.22,.3,.22,"#ffb743",{p:[0,t+.18,0],glow:5,top:"#ffe08a"});for(let e of[-.12,.12])for(let i of[-.12,.12])n.box(.03,.32,.03,ss,{p:[e,t+.18,i]});n.add(new qn(.27,.2,4),"#6b3a26",{p:[0,t+.43,0],r:[0,Math.PI/4,0]})}function ru(n,t,e,i,s,r){let a=["#e8543f","#ffc94d","#4fb3c9","#fff2dd","#7cc05a"],o=null;for(let l=0;l<=s;l++){let c=l/s,h=[ne(t[0],e[0],c),ne(t[1],e[1],c)-Math.sin(c*Math.PI)*i,ne(t[2],e[2],c)];if(o&&n.bar(o,h,.014,"#6d4a34",{seg:4}),l&&l<s)if(r)n.ball(.055,["#ff5a4d","#ffd24d","#5fe08a","#5fb8ff"][l%4],{p:[h[0],h[1]-.06,h[2]],det:1,glow:5});else{let d=new Tn;d.moveTo(-.12,0),d.lineTo(.12,0),d.lineTo(0,-.28),n.add(new In(d,{depth:.015,bevelEnabled:!1}),a[l%5],{p:h,r:[0,Math.atan2(-(e[2]-t[2]),e[0]-t[0]),0]})}o=h}}function Kr(n,t=.5){n.add(oe(t,t,t,.03),is,{p:[0,t/2,0],var:.08});for(let e of[.08,t-.08])n.box(t*1.05,.08,t*1.05,ns,{p:[0,e,0]})}function R3(n){let e=null;for(let i=0;i<=30;i++){let s=i/30*Math.PI*2,r=rn.x+Math.cos(s)*(rn.rx+.28),a=rn.z+Math.sin(s)*(rn.rz+.28);if(Math.abs(r-8.6)<.85&&a>rn.z){e=null;continue}let o=Math.max(Te(r,a),rn.y-.1);if(i<30&&n.add(oe(.13,.62,.13,.03),ns,{p:[r,o+.26,a],r:[0,s,0],var:.08}),e)for(let l of[.24,.45])n.bar([e[0],e[1]+l,e[2]],[r,o+l,a],.035,is,{square:!0});e=[r,o,a]}}function jr(n,t,e,i="#6e4a33"){n.add(oe(t,.9,e,.05),"#5b3b2a",{p:[0,-.3,0],top:i});for(let s of[-1,1])n.add(oe(t+.2,.95,.13,.03),is,{p:[0,-.27,s*(e/2+.04)],var:.06}),n.add(oe(.13,.95,e+.1,.03),is,{p:[s*(t/2+.04),-.27,0],var:.06})}function am(n,t,e){let r=Ht(e);jr(n,3.3,1.35);for(let a=0;a<4;a++)for(let o=0;o<9;o++){let l=(o+.5)/9*3.3-1.65+(r()-.5)*.08,c=(a+.5)/4*1.35-1.35/2;for(let h=0;h<5;h++){let d=h*1.256+r();n.add(new dn(.1,6,4),"#3f8a36",{p:[l+Math.cos(d)*.07,.2+r()*.05,c+Math.sin(d)*.07],r:[Math.sin(d)*.7,d,0],s:[.55,1.35,.3],top:"#8fcc55",sway:.02})}t&&r()<.5&&n.ball(.055,t,{p:[l+.06,.27,c+.06],det:1})}}function P3(n){let{x:t,z:e}=xr,i=Te(t,e)-.1;n.push([t,i,e]);for(let a=0;a<12;a++){let o=a/12*6.28;n.add(yl(a+60),["#9a8d92","#aa9a94","#87798a"][a%3],{p:[Math.cos(o)*1.35,.1,Math.sin(o)*1.35],r:[0,o,0],s:[.42,.34,.36],var:.08})}n.cyl(1.38,1.5,.42,"#a59a9c",{p:[0,.2,0],seg:28}),n.cyl(1.24,1.3,.16,"#c3b8b4",{p:[0,.46,0],seg:28});let s=[.5,1.5,2.45,3.35,4.2,4.95],r=a=>1-.34*a;for(let a=0;a<5;a++){let o=a/5,l=(a+1)/5;n.cyl(r(l),r(o),s[a+1]-s[a],a%2?"#d8382f":"#fbf6ef",{p:[0,(s[a]+s[a+1])/2,0],seg:36,top:a%2?"#e84a3c":"#ffffff"})}n.push([0,.5,1]),n.add(oe(.66,1,.16,.05),"#a7999a",{p:[0,.48,0]}),n.add(oe(.46,.84,.2,.04),"#99592d",{p:[0,.42,.02]}),n.box(.18,.18,.22,Sn,{p:[0,.62,.02],glow:2.8}),n.add(oe(.95,.13,.4,.04),"#b4a8a6",{p:[0,-.02,.24]}),n.pop();for(let[a,o]of[[0,2.9],[.55,3.9],[-.6,2]]){let l=r((o-.5)/4.4);n.push([Math.sin(a)*l,o,Math.cos(a)*l],[0,a,0]),yr(n,.2,.32),n.pop()}for(let a=0;a<14;a++){let o=a/14*6.28;n.add(oe(.09,.22,.36,.02),ss,{p:[Math.sin(o)*.74,4.9,Math.cos(o)*.74],r:[0,o,0]})}n.cyl(1.04,.96,.16,"#8b4a34",{p:[0,5.05,0],seg:36}),n.cyl(1,1,.05,"#c98a5a",{p:[0,5.15,0],seg:36});for(let a=0;a<18;a++){let o=a/18*6.28;n.cyl(.022,.022,.42,"#6b3d2c",{p:[Math.sin(o)*.97,5.36,Math.cos(o)*.97],seg:5})}for(let a of[5.36,5.57])n.add(new ni(.97,.028,6,40),"#7c4632",{p:[0,a,0],r:[Math.PI/2,0,0]});n.cyl(.58,.62,.18,"#d8382f",{p:[0,5.24,0],seg:24});for(let a=0;a<8;a++){let o=a/8*6.28+.2;n.cyl(.03,.03,.85,"#7c4632",{p:[Math.sin(o)*.56,5.74,Math.cos(o)*.56],seg:6})}return n.add(new ni(.56,.03,6,32),"#7c4632",{p:[0,5.74,0],r:[Math.PI/2,0,0]}),n.cyl(.76,.78,.1,"#a92d26",{p:[0,6.2,0],seg:32}),n.add(new dn(.72,28,12,0,6.283,0,Math.PI/2),"#cf3a2f",{p:[0,6.24,0],s:[1,.92,1],top:"#f0604a"}),n.cyl(.09,.14,.2,"#a92d26",{p:[0,6.95,0]}),n.cyl(.028,.032,1.5,"#7c4632",{p:[0,7.7,0],seg:6}),n.ball(.07,"#ffcf5c",{p:[0,8.46,0],det:2}),n.pop(),new I(t,i,e)}function om(n){n.cyl(1.28,1.3,1.2,"#8a7f85",{p:[0,-.55,0],seg:20}),n.cyl(1.16,1.28,.4,"#93878d",{p:[0,.15,0],seg:20}),n.cyl(.74,1.08,3.5,"#f1e4d3",{p:[0,2.05,0],seg:20,top:"#fff7ea"});let t=Ht(4);for(let e=0;e<24;e++){let i=t()*6.28,s=t(),r=ne(1.07,.76,s);n.add(oe(.26,.12,.06,.02),"#cbb9a8",{p:[Math.sin(i)*r,.35+s*3.2,Math.cos(i)*r],r:[0,i,0],var:.1})}n.push([.2,.32,1.03]),n.add(oe(.56,.95,.14,.05),ns,{p:[0,.45,0]}),n.add(oe(.42,.8,.18,.04),"#a3602f",{p:[0,.4,.02]}),n.pop();for(let[e,i,s]of[[.35,2.1,.93],[-.45,1.5,.98],[.1,3,.85]])n.push([Math.sin(e)*s,i,Math.cos(e)*s],[0,e,0]),yr(n,.26,.34),n.pop();n.cyl(.92,.92,.1,ns,{p:[0,3.82,0],seg:20}),n.add(new qn(.98,.95,20),"#8d4a33",{p:[0,4.32,0],top:"#b8664a"}),n.ball(.08,"#ffcf5c",{p:[0,4.84,0],det:2}),n.bar([0,4.02,.3],[0,4.1,1.24],.1,ss)}function lm(n){n.add(new te(.2,.2,.22,14),ss,{r:[Math.PI/2,0,0]}),n.ball(.13,"#c98a5a",{p:[0,0,.12],det:2});for(let t=0;t<4;t++){n.push([0,0,0],[0,0,t*Math.PI/2+.5]),n.add(oe(.1,2.45,.08,.02),ns,{p:[0,1.22,0]}),n.push([.26,1.5,0],[0,.16,0]),n.box(.56,1.75,.025,"#d9b78c",{top:"#ecd2a8"});for(let e=0;e<=6;e++)n.box(.62,.05,.06,is,{p:[0,-.87+e*.29,.01]});for(let e of[-.3,0,.3])n.box(.045,1.8,.06,is,{p:[e,0,.01]});n.pop(),n.pop()}}function I3(n){let e=Ht(12),i=(r,a,o,l,c)=>{let h=c?a-r:l-o,d=Math.round(h/.3);for(let f=0;f<d;f++){let u=(f+.5)/d,g=["#a9744a","#b98253","#99683f","#c08c5c"][e()*4|0];c?n.add(oe(h/d*.93,.11,l-o+(e()-.5)*.1,.02),g,{p:[ne(r,a,u),.78+(e()-.5)*.02,(o+l)/2],var:.07}):n.add(oe(a-r+(e()-.5)*.1,.11,h/d*.93,.02),g,{p:[(r+a)/2,.78+(e()-.5)*.02,ne(o,l,u)],var:.07})}for(let f of c?[o+.16,l-.16]:[])n.box(a-r,.14,.13,ss,{p:[(r+a)/2,.78-.12,f]});for(let f of c?[]:[r+.16,a-.16])n.box(.13,.14,l-o,ss,{p:[f,.78-.12,(o+l)/2]})},s=(r,a,o=.55)=>{n.cyl(.16,.18,o+2.6,"#7c5033",{p:[r,.78+o-(o+2.6)/2,a],seg:10,top:"#9c6a42"}),n.cyl(.19,.19,.09,ss,{p:[r,.78+o+.02,a],seg:10})};i(3,7.2,7.1,9.5,!0),i(7.2,14.1,6.9,8.2,!0),i(5.5,6.9,5.6,7.1,!1);for(let[r,a,o]of[[3,9.5,.42],[5.1,9.5,.3],[7.2,9.5,.62],[3,7.3,.5],[7.2,6.9,.55],[9.4,8.2,.5],[11.7,8.2,.5],[14.1,8.2,.7],[9.4,6.9,.5],[11.7,6.9,.5],[14.1,6.9,.7],[5.5,5.8,.5],[6.9,5.8,.5]])s(r,a,o);for(let[r,a]of[[[7.2,6.9],[9.4,6.9]],[[9.4,6.9],[11.7,6.9]],[[11.7,6.9],[14.1,6.9]]]){let l=null;for(let c=0;c<=8;c++){let h=c/8,d=[ne(r[0],a[0],h),.78+.46-Math.sin(h*Math.PI)*.18,r[1]];l&&n.bar(l,d,.028,"#d8b98a",{seg:5}),l=d}}n.push([6.75,.78+.05,7.45]),af(n,1.15),n.pop(),n.push([13.7,.78+.05,7.2]),af(n,1.05),n.pop(),n.push([12.5,.78+.05,7.3],[0,.3,0]),Kr(n,.52),n.pop(),n.push([11.95,.78+.05,7.22],[0,-.2,0]),Kr(n,.42),n.pop(),n.push([12.45,.78+.57,7.3],[0,.8,0]),Kr(n,.36),n.pop(),n.push([4.1,.78-.12,9.66],[0,0,.3]);for(let r=0;r<8;r++)n.add(new ni(.3,.095,8,7,Math.PI/4),r%2?"#fdf6ee":"#ee5a37",{r:[0,0,r*Math.PI/4]});n.pop()}function au(n){let t=new ri(3),e={light:P3(t)},i=Ht(55);R3(t),I3(t);for(let a=0;a<7;a++){let o=ne(.55,-1.7,a/6);Math.abs(Te(.12,o)-Te(.12,o-.4))<.02||t.add(oe(.95,.2,.42,.06),"#bdaea6",{p:[.12,Math.max(Te(.12,o),Te(.12,o-.2))-.02,o],r:[0,(i()-.5)*.1,0],var:.06})}let s=n==="noel"||n==="newyear"||n==="tet";for(let[a,o,l,c,h]of[[-3.1,-.6,1.7,.4,11],[3.7,-1.2,1.5,.35,11]]){let d=Te(a,o);d<.3||(t.cyl(.05,.07,l+.8,is,{p:[a,d+l/2-.4,o],seg:8}),t.ball(.08,"#ffcf5c",{p:[a,d+l+.03,o],det:1}),ru(t,[a,d+l-.05,o],[Math.sign(a)*.85,e.light.y+2.6,e.light.z+.6],c,h,s))}let r=t.mesh();return r.name="landmarks",e.mesh=r,e}function cm(n){nu(n,1.15,0);let t=Ht(6);for(let i=0;i<34;i++){let s=i/34,r=i*2.4,a=ne(.98,.1,s)*1.05,o=ne(.75,3.15,s);n.ball(.065,["#ff4d42","#ffd24d","#5fc4ff","#ff9ad0"][i%4],{p:[Math.cos(r)*a,o,Math.sin(r)*a],det:1,glow:4.5})}let e=new Tn;for(let i=0;i<10;i++){let s=i*Math.PI/5+Math.PI/2,r=i%2?.1:.24;e[i?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}n.add(new In(e,{depth:.06,bevelEnabled:!1}),"#ffd23f",{p:[0,3.5,-.03],glow:5})}function hm(n){let t=new cn,e="#f3f5fb",i="#ffffff",s="#1a2338",r="#59627c",a=new ri(1);a.add(new dn(.42,24,18),e,{p:[0,.5,0],s:[1,1.12,.9],top:i}),a.add(new ni(.3,.05,8,24),r,{p:[0,.93,0],r:[Math.PI/2,0,0]}),a.add(oe(.26,.16,.08,.04),"#dfe5f2",{p:[0,.56,.36],r:[-.12,0,0]}),a.ball(.045,"#ff9a4d",{p:[-.05,.57,.405],det:2,glow:3}),a.ball(.03,"#6fe0a0",{p:[.06,.57,.405],det:1,glow:3});for(let P of[-1,1])a.add(new ji(.13,.34,6,12),e,{p:[P*.24,.17,.34],r:[Math.PI/2-.1,0,P*.12]}),a.add(new dn(.17,14,10),r,{p:[P*.28,.14,.66],s:[1,.95,1.2]});t.add(a.mesh());let o=new cn,l=new ri(2);l.add(oe(1.16,.92,.94,.4),e,{p:[0,0,0],top:i}),l.add(oe(.92,.6,.2,.24),s,{p:[0,-.02,.41],top:"#2a3658"});for(let P of[-1,1])l.add(new te(.21,.21,.14,22),"#d5dcec",{p:[P*.6,0,0],r:[0,0,Math.PI/2]}),l.add(new te(.13,.13,.19,18),"#8fa0c4",{p:[P*.61,0,0],r:[0,0,Math.PI/2]});n==="noel"?(l.add(new qn(.42,.72,18),"#d8322c",{p:[-.05,.74,-.02],r:[0,0,.28],top:"#f0524a"}),l.add(new ni(.4,.1,10,26),"#ffffff",{p:[.04,.45,0],r:[Math.PI/2,.1,0]}),l.ball(.12,"#ffffff",{p:[-.2,1.08,-.02],det:2})):n==="tet"&&l.add(new qn(.78,.4,26),"#e6c98a",{p:[0,.6,0],top:"#f6e4b4"}),o.add(l.mesh());let c=new Ci({color:new $t("#9ff3ff").multiplyScalar(1.5)}),h=P=>{let O=new cn;for(let V of[-1,1]){let Y=new Fe(P,c);Y.position.set(V*.2,0,.522),O.add(Y)}return o.add(O),O},d=h(new ni(.085,.026,8,18,Math.PI)),f=h(new ji(.055,.07,6,12)),u=h(new ji(.022,.12,4,8));u.children.forEach(P=>{P.rotation.z=Math.PI/2,P.position.y=-.03});let g=new Fe(new ni(.05,.017,6,14,Math.PI),c);g.rotation.z=Math.PI,g.position.set(0,-.13,.522),o.add(g),o.position.set(0,1.36,.02),t.add(o);let y=P=>{let O=new cn,V=new ri(3);return V.add(new ji(.1,.26,6,12),e,{p:[0,-.18,0]}),V.add(new dn(.125,14,10),r,{p:[0,-.4,0]}),O.add(V.mesh()),O.position.set(P*.42,.72,.05),t.add(O),O},m=y(-1),p=y(1),x=new cn,_=new ri(4),M=[[.18,.5,.5],[.75,1.1,.8],[1.4,1.55,1.05],[2.05,1.72,1.25],[2.5,1.66,1.38]];M.forEach((P,O)=>O&&_.bar(M[O-1],P,.036-O*.005,"#8a5a34",{seg:6})),_.add(new te(.09,.09,.1,12),"#c9ced9",{p:[.42,.72,.66],r:[Math.PI/2,0,0]}),x.add(_.mesh());let A=new Us(new Re().setAttribute("position",new Qt(new Float32Array(6),3)),new Ns({color:"#eef4ff",transparent:!0,opacity:.8}));A.frustumCulled=!1,x.add(A);let w=new ri(5);w.add(new dn(.15,16,8,0,6.283,0,Math.PI/2),"#e8412f"),w.add(new dn(.15,16,8,0,6.283,Math.PI/2,Math.PI/2),"#ffffff"),w.cyl(.025,.025,.16,"#e8412f",{p:[0,.2,0]});let v=w.mesh();x.add(v),t.add(x);let S=new cn,L=new ri(6);L.add(oe(.85,.44,.5,.04),"#b98253",{p:[0,.16,.98]}),L.add(oe(.72,.04,.46,.015),"#c4cad8",{p:[0,.41,.95]}),L.push([0,.43,1.17],[.28,0,0]),L.add(oe(.72,.5,.035,.015),"#aeb6c8",{p:[0,.24,0]}),L.box(.12,.12,.045,"#ff9a4d",{p:[0,.25,0],glow:3,r:[0,0,.785]}),L.pop(),S.add(L.mesh());let C=[],B=new Ci({color:new $t("#7fe9ff").multiplyScalar(1.4),transparent:!0,opacity:.9});for(let P=0;P<7;P++){let O=new Fe(new bn(.16+P%3*.07,.035,.01),B.clone());S.add(O),C.push(O)}t.add(S);let G="";return t.userData={head:o,set(P){P!==G&&(G=P,x.visible=P!=="work",S.visible=P==="work",d.visible=P==="fish",f.visible=P==="work",u.visible=P==="sleep",g.visible=P!=="sleep")},step(P,O){let V=Math.sin(P*1.7);if(t.scale.y=1+V*.008,G==="work")m.rotation.set(-1.15+Math.sin(P*15)*.1,0,.22),p.rotation.set(-1.15+Math.sin(P*15+2)*.1,0,-.22),o.rotation.set(.12+Math.sin(P*2.3)*.03,Math.sin(P*.9)*.1,0),f.scale.y=P%4.1<.12?.15:1,C.forEach((Y,H)=>{let et=(P*.45+H/7)%1;Y.position.set(-.3+H*.37%1*.6,.75+et*1.5,1.2),Y.material.opacity=Math.sin(et*Math.PI)*.9});else{let Y=G==="sleep";m.rotation.set(Y?-.5:-1,0,.42),p.rotation.set((Y?-.5:-1.05)+V*.03,0,-.34),o.rotation.set(Y?.22+V*.03:.04+V*.02,Y?.1:.22+Math.sin(P*.37)*.22,Y?.12:Math.sin(P*.6)*.03);let H=A.geometry.attributes.position,et=P%13>12.2?-.12:0,Z=3.05+O*.1,nt=2.6,gt=-1.02+Math.sin(P*1.5)*.05+et;H.setXYZ(0,2.5,1.66,1.38),H.setXYZ(1,Z,gt+.25,nt),H.needsUpdate=!0,v.position.set(Z,gt,nt),v.rotation.z=Math.sin(P*1.3)*.15}}},t.userData.set("fish"),t}function fm(){let n=new cn,t=new ri(11),e=7.2,i=34,s=10,r=p=>1.08*Math.pow(Math.min(1,p*5+.55),.8)*Math.pow(Math.max(0,1-Math.pow(Math.max(0,(p-.5)/.5),2.3)),.75),a=p=>1.32+Math.pow(Math.max(0,p-.45)/.55,2)*.62+Math.pow(Math.max(0,.22-p)/.22,2)*.2,o=[],l=[],c=[],h=(p,x,_)=>{let M=p/i,A=x/s,w=r(M)*Math.pow(Math.sin(Math.min(1,A*.72+.28)*Math.PI/2),.7)*(.8+.2*A);return[(M-.5)*e+Math.pow(A,1.4)*Math.max(0,M-.7)*1.35,ne(-.75,a(M),A),_*w]},d=new $t,f=0;for(let p of[1,-1])for(let x=0;x<i;x++)for(let _=0;_<s;_++){let M=[h(x,_,p),h(x+1,_,p),h(x+1,_+1,p),h(x,_+1,p)],A=(M[0][1]+M[2][1])/2,w=(_+.5)/s;d.set(A<.34?"#c23a2b":w>.9?"#f2e8da":"#24304f"),A>.34&&A<.47&&w<.9&&d.set("#f2e8da");for(let v of p>0?M:[M[1],M[0],M[3],M[2]])o.push(...v),c.push(d.r,d.g,d.b);l.push(f,f+1,f+2,f,f+2,f+3),f+=4}for(let p=0;p<s;p++){let x=[h(0,p,-1),h(0,p,1),h(0,p+1,1),h(0,p+1,-1)];d.set((x[0][1]+x[2][1])/2<.34?"#c23a2b":"#24304f");for(let _ of x)o.push(..._),c.push(d.r,d.g,d.b);l.push(f,f+1,f+2,f,f+2,f+3),f+=4}d.set("#b98556");for(let p=0;p<i;p++){let x=h(p,s,1),_=h(p,s,-1),M=h(p+1,s,1),A=h(p+1,s,-1);for(let w of[x,M,A,_])o.push(w[0],w[1]-.2,w[2]*.97),c.push(d.r,d.g,d.b);l.push(f,f+1,f+2,f,f+2,f+3),f+=4}let u=new Re;u.setAttribute("position",new Qt(o,3)),u.setAttribute("color",new Qt(c,3));let g=new Float32Array(f);u.setAttribute("aGlow",new hn(g,1)),u.setAttribute("aSway",new hn(g,1)),u.setIndex(l),u.computeVertexNormals();let y=new Fe(u,ts({side:On}));y.castShadow=y.receiveShadow=!0,n.add(y);let m="#fbf4ea";t.add(oe(3.3,.85,1.5,.08),m,{p:[-.75,1.5,0]}),t.add(oe(3.55,.08,1.72,.03),"#c98a5a",{p:[-.75,1.95,0]}),t.add(oe(2.3,.72,1.25,.08),m,{p:[-.45,2.32,0]}),t.add(oe(2.55,.08,1.5,.03),"#c98a5a",{p:[-.45,2.7,0]}),t.add(oe(1.1,.58,1.05,.08),m,{p:[.12,3,0]}),t.add(oe(1.3,.08,1.25,.03),"#a7402f",{p:[.12,3.32,0]});for(let p of[-1,1]){for(let x=0;x<6;x++)t.add(new te(.14,.14,.05,14),"#b98a5e",{p:[-2+x*.5,1.55,p*.75],r:[Math.PI/2,0,0]}),t.add(new te(.1,.1,.07,14),"#ffc45c",{p:[-2+x*.5,1.55,p*.755],r:[Math.PI/2,0,0],glow:3.2});for(let x=0;x<4;x++)t.box(.32,.3,.05,"#ffc45c",{p:[-1.25+x*.52,2.35,p*.62],glow:3});for(let x=0;x<2;x++)t.box(.36,.24,.05,"#ffd58a",{p:[-.12+x*.46,3.03,p*.52],glow:2.6});for(let x=0;x<9;x++)t.cyl(.018,.018,.3,"#e9dcc8",{p:[-2.45+x*.42,2.14,p*.82],seg:5});t.bar([-2.45,2.28,p*.82],[.95,2.28,p*.82],.02,"#e9dcc8",{seg:5}),t.add(new ji(.15,.5,4,10),"#ee6a3c",{p:[-1.75,2.42,p*.7],r:[0,0,Math.PI/2],s:[1,1,.9]});for(let x=0;x<6;x++){let _=.72+x*.05,M=h(_*i,s,p);t.cyl(.018,.018,.32,"#e9dcc8",{p:[M[0],M[1]+.1,M[2]*.95],seg:5})}}t.box(.05,.26,.8,"#ffd58a",{p:[.68,3.03,0],glow:3}),t.cyl(.3,.34,1.2,"#d8452f",{p:[-.95,3.28,0],seg:22}),t.cyl(.315,.325,.2,"#fbf4ea",{p:[-.95,3.45,0],seg:22}),t.cyl(.31,.31,.3,"#23293c",{p:[-.95,3.85,0],seg:22}),t.cyl(.335,.335,.06,"#3a4258",{p:[-.95,4,0],seg:22}),t.cyl(.04,.055,2.4,"#8a5a34",{p:[1.75,2.6,0],seg:8}),t.bar([1.75,3.3,-.55],[1.75,3.3,.55],.03,"#8a5a34"),t.bar([1.75,3.7,0],[3.55,2,0],.012,"#5b4636",{seg:4}),t.bar([1.75,3.7,0],[.5,3.35,0],.012,"#5b4636",{seg:4}),t.ball(.13,"#ffd88a",{p:[1.75,3.05,.1],det:2,glow:5}),t.ball(.1,"#ffd88a",{p:[3.35,2.05,0],det:2,glow:5}),t.ball(.1,"#ffd88a",{p:[-3.3,1.75,0],det:2,glow:5});for(let[p,x,_,M]of[[1.5,.4,.5,"#c08c5c"],[2.1,-.3,.46,"#a9744a"],[2.05,.32,.4,"#5a8fb8"]])t.add(oe(_,_,_,.04),M,{p:[p,1.28+_/2,x]});for(let p of[-1,1]){let x=h(.86*i,s*.62,p);t.add(new ni(.09,.028,6,14),"#c8b48c",{p:[x[0],x[1],x[2]*1.03]})}return n.add(t.mesh()),n.userData.funnel=new I(-.95,4.1,0),n}var Dt="#8a5a34",Ae="#a8713f",an="#c08c5c",wi="#5b3a24",of="#a89c98",Ml="#c3b8b4",ot=Math.PI,U=(n,t)=>{for(let e=0;e<n;e++)t(e,e/n*ot*2)},Ft=(n,t,e=14)=>new qn(n,t,e),qt=(n,t)=>new ji(n,t,5,12),Q=(n,t=16,e=10)=>new dn(n,t,e),fe=(n,t,e=8,i=24,s=ot*2)=>new ni(n,t,e,i,s),N=(n,t,e,i,s,r,a={})=>n.add(oe(t,e,i,a.q??.04),s,{p:r,var:.05,...a});function Je(n,t,e,i,s,r={}){t.forEach((a,o)=>o&&n.bar(t[o-1],a,ne(e,i,o/t.length),s,{seg:7,...r,sway0:(r.sw||0)*o/t.length}))}function Ie(n,t,e,i,s,r=.035){for(let a of[-1,1])n.ball(r,"#1d2230",{p:[t+a*s,e,i],det:1})}function Di(n,t,e,i,s,r,a=.16){let o=Math.atan2(i,e/2),l=Math.hypot(e/2+a,i*(e/2+a)/(e/2));for(let h of[0,ot])n.push([0,s+i,0],[0,h,0]),n.push([0,0,0],[o,0,0]),n.add(oe(t+a*2,.1,l,.03),r,{p:[0,.02,l/2],var:.04}),n.pop(),n.pop();let c=new Tn;return c.moveTo(-e/2,0),c.lineTo(e/2,0),c.lineTo(0,i),new In(c,{depth:t,bevelEnabled:!1})}var rs=(n,t,e,i,s)=>n.add(t,s,{p:[-e/2,i,0],r:[0,ot/2,0]});function Nn(n,t,e,i,s=.42,r=.8,a="#99592d"){N(n,s+.12,r+.08,.1,Dt,[t,e+r/2,i]),N(n,s,r,.13,a,[t,e+r/2-.02,i+.01]),n.ball(.03,"#ffd56b",{p:[t+s*.33,e+r*.45,i+.09],det:1})}function Gn(n,t,e,i,s=.34,r=.4,a=0){n.push([t,e,i],[0,a,0]),yr(n,s,r),n.pop()}function Kn(n,t,e,i="#94888c"){n.add(oe(t,1.2,e,.05),i,{p:[0,-.45,0],var:.05})}function ws(n,t,e="#94888c"){n.cyl(t,t*1.03,1.2,e,{p:[0,-.45,0],seg:24})}var Rn=[["#b8402f","#c94b35","#a8382c","#d35a3e"],["#3f7fb5","#4a8dc4","#356fa0"],["#4f9070","#5ca07e","#437f62"],["#d08a3a","#dc9a4a","#bf7b2f"]],Ni=["#ff7fa0","#ffd34f","#ffffff","#b48cff","#ff9a4d"];function cu(n,t,e,i,s,r={}){n.cyl(.012,.016,i,"#4f8f35",{p:[t,i/2,e],seg:4,sway:.06}),n.ball(r.r||.07,s,{p:[t,i,e],s:[1,r.f||.6,1],det:1,sway0:.06})}function Hn(n,t,e){let{l:i=.5,r:s=.2,y:r=.34,leg:a=t,lr:o=.05,belly:l}=e;n.add(qt(s,i),t,{p:[0,r,0],r:[ot/2,0,0],top:e.top}),l&&n.add(qt(s*.85,i*.8),l,{p:[0,r-s*.25,0],r:[ot/2,0,0]});for(let c of[-1,1])for(let h of[-1,1])n.cyl(o,o*.9,r-s*.4,a,{p:[c*s*.6,(r-s*.4)/2,h*i*.48],seg:8})}var _r={},E=(n,t,e,i,s,r={})=>{_r[t]={cat:n,n:e,r:i,f:s,v:4,...r}};E("tree","pine","C\xE2y th\xF4ng",.7,(n,t)=>nu(n,1,t));E("tree","tree","C\xE2y t\xE1n tr\xF2n",.7,(n,t)=>Mi(n,1,"#437f2c","#a3c94c",!0,t+1));E("tree","apple","C\xE2y t\xE1o",.7,(n,t)=>{Mi(n,1.05,"#3c7a2e","#8cc04a",!0,t+3);let e=Ht(t+9);U(13,i=>{let s=e()*6.28,r=e()*1.3-.3;n.ball(.075,"#e23b30",{p:[Math.cos(s)*Math.cos(r)*.76,1.3+Math.sin(r)*.6,Math.sin(s)*Math.cos(r)*.76],det:2,sway0:.05})})});E("tree","orange","C\xE2y qu\u1EA5t",.55,(n,t)=>{N(n,.55,.4,.55,"#3f7fb5",[0,.18,0]),n.push([0,.2,0]),Mi(n,.72,"#2f7030","#6fae3c",!0,t+5);let e=Ht(t+2);U(20,i=>{let s=e()*6.28,r=e()*1.5-.4;n.ball(.055,"#ff9a1f",{p:[Math.cos(s)*Math.cos(r)*.55,.93+Math.sin(r)*.45,Math.sin(s)*Math.cos(r)*.55],det:1,sway0:.04})}),n.pop()});E("tree","blossom","Hoa anh \u0111\xE0o",.7,(n,t)=>iu(n,1,"pink",t+2));E("tree","mai","C\xE2y mai v\xE0ng",.7,(n,t)=>iu(n,.95,"mai",t+4));E("tree","maple","C\xE2y phong",.7,(n,t)=>Mi(n,1.08,["#b8371d","#c8641c","#a82a1f","#c98a1c"][t],["#ff9a3c","#ffc34a","#f0603a","#ffe06a"][t],!0,t+7));E("tree","birch","C\xE2y b\u1EA1ch d\u01B0\u01A1ng",.55,(n,t)=>{n.cyl(.06,.1,2.2,"#f1efe8",{p:[0,1,0],seg:8}),U(6,i=>n.box(.14,.035,.03,"#3a3a40",{p:[0,.35+i*.26,.08-i*.004]}));let e=Ht(t);U(6,(i,s)=>n.add(new ei(1,2),"#7fae3a",{p:[Math.cos(s)*.24,1.75+i*.16,Math.sin(s)*.24],s:[.42-i*.03,.36,.42-i*.03],top:"#d3e06a",sway0:.07}))});E("tree","cypress","C\xE2y b\xE1ch",.4,(n,t)=>{n.cyl(.06,.08,.4,wi,{p:[0,.15,0],seg:7}),U(6,e=>n.add(new ei(1,2),"#245c36",{p:[0,.55+e*.42,0],r:[0,e,0],s:[.36-Math.abs(e-1.6)*.055,.42,.36-Math.abs(e-1.6)*.055],top:"#4f8f45",sway0:.02*e}))});E("tree","palm","C\xE2y d\u1EEBa",.5,(n,t)=>{let e=[0,-.1,0];for(let i=1;i<=8;i++){let s=[Math.pow(i/8,1.8)*.75,i*.36,0];n.bar(e,s,.115-i*.006,i%2?"#a87b4d":"#946a40",{seg:8,sway0:i*.008}),e=s}U(10,(i,s)=>{let r=e;for(let a=1;a<=6;a++){let o=a/6,l=[e[0]+Math.cos(s)*o*1.3,e[1]+Math.sin(o*2.6)*.36-o*o*.42,e[2]+Math.sin(s)*o*1.3],c=l.map((h,d)=>(h+r[d])/2);n.box(.25,.025,.34*(1.12-o*.8),a%2?"#4f9a3a":"#74b84a",{p:c,r:[0,-s,Math.atan2(l[1]-r[1],.217)],sway0:.06+o*.1}),r=l}}),U(3,(i,s)=>n.ball(.11,"#7a4f2c",{p:[e[0]+Math.cos(s)*.14,e[1]-.1,Math.sin(s)*.14],det:2,sway0:.06}))});E("tree","banana","C\xE2y chu\u1ED1i",.5,(n,t)=>{n.cyl(.09,.14,1.2,"#8fb35a",{p:[0,.55,0],seg:10,top:"#b9cf7a"}),U(8,(e,i)=>{let s=[0,1.1,0];for(let r=1;r<=5;r++){let a=r/5,o=[Math.cos(i)*a*.95,1.1+Math.sin(a*2.3)*.62-a*.1,Math.sin(i)*a*.95];n.box(.21,.022,.36*Math.sin(.5+a*2.4),r%2?"#4c9a3c":"#62ae48",{p:o.map((l,c)=>(l+s[c])/2),r:[0,-i,Math.atan2(o[1]-s[1],.19)],sway0:.05+a*.08}),s=o}}),U(3,e=>n.add(fe(.13,.035,6,8,1.8),"#ffd83f",{p:[.18,.92-e*.09,.05],r:[0,e,1.2]}))});E("tree","bamboo","B\u1EE5i tre",.55,(n,t)=>{let e=Ht(t+1);U(9,(i,s)=>{let r=Math.cos(s)*.32*e(),a=Math.sin(s)*.32*e(),o=2+e()*1.1,l=Math.cos(s)*.4,c=Math.sin(s)*.4;for(let h=0;h<7;h++){let d=h/7,f=(h+1)/7;n.bar([r+l*d*d,o*d,a+c*d*d],[r+l*f*f,o*f,a+c*f*f],.042,h%2?"#7fae3f":"#94c04c",{seg:7,sway0:d*.1}),h>2&&U(3,(u,g)=>n.add(Q(.2,6,4),"#5f9f36",{p:[r+l*f*f+Math.cos(g+i)*.2,o*f,a+c*f*f+Math.sin(g+i)*.2],r:[0,-g-i,-.4],s:[1.1,.1,.28],top:"#a5d05c",sway0:f*.13}))}})});E("tree","willow","C\xE2y li\u1EC5u",.8,(n,t)=>{n.cyl(.1,.19,1.7,wi,{p:[0,.75,0],seg:9}),n.add(new ei(1,3),"#5f9a3a",{p:[0,1.95,0],s:[.8,.5,.8],top:"#a8d05a",sway0:.03}),U(26,(e,i)=>{let s=.55+e%3*.14,r=1+e*7%5*.13;n.add(new te(.055,.015,r,5),"#79b045",{p:[Math.cos(i)*s,1.95-r/2,Math.sin(i)*s],top:"#a8d05a",sway0:.13})})});E("tree","cactus","X\u01B0\u01A1ng r\u1ED3ng",.4,(n,t)=>{n.add(qt(.2,.95),"#4f9a4a",{p:[0,.6,0],top:"#7cc05f"});for(let[e,i,s]of[[-1,.65,.35],[1,.9,.3]])n.add(qt(.1,.2),"#4f9a4a",{p:[e*.27,i,0],r:[0,0,ot/2]}),n.add(qt(.1,s),"#5aa552",{p:[e*.42,i+s/2+.05,0],top:"#7cc05f"});n.ball(.09,"#ff6f9c",{p:[0,1.32,0],det:1})});E("tree","bonsai","Bonsai",.4,(n,t)=>{N(n,.75,.22,.5,"#7a4a3a",[0,.1,0]),Je(n,[[0,.2,0],[.13,.45,0],[-.05,.7,.03],[.15,.95,0]],.08,.04,wi);for(let[e,i,s]of[[.2,1,.34],[-.24,.78,.27],[.34,.68,.22]])n.add(new ei(1,2),"#2f7038",{p:[e,i,0],s:[s,s*.5,s*.85],top:"#7cb84c"})});E("tree","dead","C\xE2y kh\xF4",.45,(n,t)=>{let e=Ht(t+3);Je(n,[[0,-.1,0],[.05,.6,0],[-.04,1.1,.03],[.06,1.7,0]],.13,.05,"#7d6a5c"),U(6,(i,s)=>Je(n,[[0,.7+i*.16,0],[Math.cos(s)*.32,.95+i*.17,Math.sin(s)*.32],[Math.cos(s+.4)*.5,1.3+i*.16,Math.sin(s+.4)*.5]],.045,.015,"#8a7668"))});E("tree","stump","G\u1ED1c c\xE2y",.35,(n,t)=>{n.cyl(.3,.38,.45,"#7a5434",{p:[0,.16,0],seg:12}),n.cyl(.28,.28,.03,"#e0bb88",{p:[0,.4,0],seg:12}),n.add(fe(.15,.012,4,16),"#b98a5a",{p:[0,.42,0],r:[ot/2,0,0]}),U(3,(e,i)=>{n.cyl(.025,.03,.12,"#fff0dc",{p:[.3+e*.04,.2+e*.1,.12-e*.13],seg:6}),n.add(Q(.07,10,6),"#e2563f",{p:[.3+e*.04,.28+e*.1,.12-e*.13],s:[1,.6,1]})})});E("tree","mush","N\u1EA5m kh\u1ED5ng l\u1ED3",.55,(n,t)=>{let e=["#e2463a","#5f8fe0","#b46fd8","#f0a03c"][t];n.cyl(.17,.26,1,"#fff3e0",{p:[0,.45,0],seg:14}),n.add(new dn(.78,24,12,0,ot*2,0,ot/2),e,{p:[0,.88,0],s:[1,.8,1]}),n.cyl(.76,.5,.1,"#ffe6cc",{p:[0,.86,0],seg:24}),U(9,(i,s)=>{let r=i%3*.35+.3,a=Math.sin(r),o=Math.cos(r);n.ball(.1,"#fffdf5",{p:[Math.cos(s)*o*.77,.88+a*.61,Math.sin(s)*o*.77],s:[1,.6,1],det:1})})});E("tree","bush","B\u1EE5i c\xE2y",.4,(n,t)=>Mi(n,.62,"#3f7a2f","#93c44c",!1,t+1));E("tree","berry","B\u1EE5i qu\u1EA3 m\u1ECDng",.4,(n,t)=>{Mi(n,.66,"#36702e","#7db548",!1,t+2);let e=Ht(t),i=["#e23b4a","#5a62d8","#ff8a3c","#c23bd0"][t];U(16,()=>{let s=e()*6.28,r=e()*1.2;n.ball(.05,i,{p:[Math.cos(s)*Math.cos(r)*.55,.15+Math.sin(r)*.4,Math.sin(s)*Math.cos(r)*.55],det:1})})});E("tree","hedge","H\xE0ng r\xE0o c\xE2y",.45,(n,t)=>{N(n,1.02,.8,.42,"#3f7a30",[0,.3,0],{top:"#8cc04a",q:.14});let e=Ht(t);U(16,()=>n.ball(.1,"#6fa83e",{p:[(e()-.5)*.9,.2+e()*.5,(e()<.5?-1:1)*.2],det:1,s:[1,.8,.5]}))},{line:1});E("garden","flowers","Kh\xF3m hoa d\u1EA1i",.35,(n,t)=>{let e=Ht(t+1);U(16,i=>{let s=e()*6.28,r=Math.sqrt(e())*.38;cu(n,Math.cos(s)*r,Math.sin(s)*r,.2+e()*.18,Ni[i%5])})});E("garden","tulip","Hoa tulip",.4,(n,t)=>{let e=Ht(t);U(14,i=>{let s=(i%5-2)*.16+(e()-.5)*.05,r=(Math.floor(i/5)-1)*.2,a=.3+e()*.08;n.cyl(.013,.016,a,"#4f8f35",{p:[s,a/2,r],seg:4,sway:.05}),n.add(Q(.06,8,6),["#e8364a","#ffcf3a","#ff7fb0","#a86be0"][(t+i%2)%4],{p:[s,a+.04,r],s:[.85,1.35,.85],sway0:.05}),n.add(Q(.09,5,4),"#5fa040",{p:[s+.04,.1,r],s:[.3,1.3,.7],r:[0,i,.3]})})});E("garden","sunflower","Hoa h\u01B0\u1EDBng d\u01B0\u01A1ng",.45,(n,t)=>{let e=Ht(t+4);U(5,(i,s)=>{let r=i?Math.cos(s)*.3:0,a=i?Math.sin(s)*.3:0,o=.95+e()*.4;n.cyl(.025,.032,o,"#5a9a38",{p:[r,o/2,a],seg:6,sway:.08}),n.push([r,o,a+.04],[-.25,(e()-.5)*.5,0]),U(12,(l,c)=>n.add(Q(.075,6,4),"#ffc928",{p:[Math.cos(c)*.16,Math.sin(c)*.16,0],r:[0,0,c],s:[1.25,.55,.3],sway0:.08})),n.add(Q(.115,12,8),"#6b3f1f",{s:[1,1,.45],p:[0,0,.02],sway0:.08}),n.pop(),U(2,l=>n.add(Q(.13,6,4),"#4f9438",{p:[r+(l?.1:-.1),o*.5+l*.12,a],s:[1.1,.14,.65],sway0:.04}))})});E("garden","lavender","O\u1EA3i h\u01B0\u01A1ng",.45,(n,t)=>{let e=Ht(t+2);U(30,()=>{let i=(e()-.5)*.85,s=(e()-.5)*.5,r=.26+e()*.12;n.cyl(.009,.012,r,"#6f9a58",{p:[i,r/2,s],seg:4,sway:.06}),n.add(qt(.026,.13),"#8a63d2",{p:[i,r+.06,s],top:"#c3a5f5",sway0:.06})})},{line:.85});E("garden","rose","B\u1EE5i h\u1ED3ng",.4,(n,t)=>{Mi(n,.6,"#2f6a30","#5f9f3c",!1,t+5);let e=Ht(t+1),i=["#e8304a","#ffb3c7","#fff4e6","#ffb84a"][t];U(14,()=>{let s=e()*6.28,r=e()*1.3;n.add(new Pa(.085),i,{p:[Math.cos(s)*Math.cos(r)*.52,.14+Math.sin(r)*.4,Math.sin(s)*Math.cos(r)*.52],flat:!0})})});E("garden","garden","V\u01B0\u1EDDn rau",1.5,(n,t)=>am(n,[null,"#ff7a45","#e23b4a","#ffd34f"][t],t+5),{oval:[1.85,.85]});E("garden","pumpkin","V\u01B0\u1EDDn b\xED ng\xF4",1.1,(n,t)=>{jr(n,2.3,1.35);let e=Ht(t+3);U(7,i=>{let s=(i%4-1.5)*.55+(e()-.5)*.12,r=i<4?-.32:.32,a=.15+e()*.07;U(6,(o,l)=>n.add(Q(a,10,8),"#ee7a22",{p:[s+Math.cos(l)*a*.45,.15+a*.75,r+Math.sin(l)*a*.45],s:[.75,.9,.75],top:"#ff9c3f"})),n.cyl(.02,.03,.1,"#5f8f35",{p:[s,.17+a*1.6,r],seg:5}),U(3,o=>n.add(Q(.13,6,4),"#4f9a3a",{p:[s+(e()-.5)*.5,.2,r+(e()-.5)*.3],s:[1,.25,.8]}))})},{oval:[1.35,.85]});E("garden","corn","Ru\u1ED9ng ng\xF4",1.1,(n,t)=>{jr(n,2.3,1.35);let e=Ht(t+1);for(let i=0;i<6;i++)for(let s=0;s<3;s++){let r=(i-2.5)*.37,a=(s-1)*.42,o=.95+e()*.2;n.cyl(.025,.035,o,"#6fa83c",{p:[r,.15+o/2,a],seg:5,sway:.08}),U(4,(l,c)=>n.add(Q(.22,6,4),"#5c9c38",{p:[r+Math.cos(c+i)*.15,.4+l*.17,a+Math.sin(c+i)*.15],r:[0,-c-i,.55],s:[1,.09,.22],top:"#9ccc54",sway0:.05})),n.add(qt(.05,.13),"#ffd23f",{p:[r+.07,.75,a+.04],r:[0,0,-.25],sway0:.05})}},{oval:[1.35,.85]});E("garden","rice","Ru\u1ED9ng l\xFAa",1.1,(n,t)=>{n.add(oe(2.5,.8,1.6,.06),"#7a5a3a",{p:[0,-.28,0],top:"#8f6d46"}),n.add(oe(2.25,.1,1.35,.03),"#5aa0b8",{p:[0,.1,0],top:"#86c8d8"});let e=Ht(t),i=t%2?["#d6a82e","#f4d766"]:["#5fa83a","#a8dc5a"];for(let s=0;s<11;s++)for(let r=0;r<6;r++)U(3,(a,o)=>n.add(Ft(.028,.42,4),i[0],{p:[(s-5)*.2+Math.cos(o)*.03,.3,(r-2.5)*.22+Math.sin(o)*.03],r:[Math.sin(o)*.22,0,-Math.cos(o)*.22],top:i[1],sway:.07}))},{oval:[1.45,1]});E("garden","greenhouse","Nh\xE0 k\xEDnh",1.1,(n,t)=>{Kn(n,2.1,1.5,"#b8aca6");for(let[e,i,s,r]of[[0,.7,2,.05],[0,-.7,2,.05],[1,0,.05,1.4],[-1,0,.05,1.4]])n.box(s,.95,r,"#bfe8ee",{p:[e,.6,i],glow:.25});for(let e=0;e<=5;e++)for(let i of[-.72,.72])n.box(.045,1,.05,"#f6fbff",{p:[e*.4-1,.62,i]});for(let e of[0,ot]){n.push([0,1.65,0],[0,e,0]),n.push([0,0,0],[.72,0,0]),n.box(2.1,.03,1,"#cfeff3",{p:[0,0,.48],glow:.25});for(let i=0;i<=5;i++)n.box(.045,.06,1.02,"#f6fbff",{p:[i*.4-1,.01,.48]});n.pop(),n.pop()}Nn(n,0,.12,.74,.4,.78,"#f6fbff")},{oval:[1.2,.9]});E("garden","scarecrow","B\xF9 nh\xECn",.35,(n,t)=>{n.cyl(.035,.04,1.5,Dt,{p:[0,.65,0],seg:6}),n.bar([-.5,1.02,0],[.5,1.02,0],.032,Dt),N(n,.42,.5,.24,["#d8453a","#3f7fb5","#4f9070","#b46fd8"][t],[0,.92,0],{q:.08});for(let e of[-1,1])N(n,.32,.16,.18,"#d8a04a",[e*.34,1.02,0]),U(4,(i,s)=>n.bar([e*.5,1.02,0],[e*.62,1.02+Math.cos(s)*.06,Math.sin(s)*.06],.012,"#f0d27a"));n.ball(.17,"#f2d29a",{p:[0,1.36,0],det:2}),Ie(n,0,1.38,.16,.06,.022),n.cyl(.3,.3,.03,"#d9a94a",{p:[0,1.48,0],seg:18}),n.add(Ft(.17,.26,14),"#e6bb5c",{p:[0,1.61,0]})});E("garden","hay","Cu\u1ED9n r\u01A1m",.45,(n,t)=>{n.add(new te(.4,.4,.62,20),"#e0b54c",{p:[0,.36,0],r:[0,0,ot/2],var:.04});for(let e of[-1,1])U(3,i=>n.add(fe(.1+i*.11,.014,4,18),"#b98a2f",{p:[e*.315,.36,0],r:[0,ot/2,0]}));for(let e of[-.17,.17])n.add(fe(.405,.014,4,24),"#a57a2a",{p:[e,.36,0],r:[0,ot/2,0]})});E("garden","well","Gi\u1EBFng n\u01B0\u1EDBc",.6,(n,t)=>{n.cyl(.52,.55,.95,"#a89a94",{p:[0,.12,0],seg:18}),n.cyl(.42,.42,.02,"#3f9fc8",{p:[0,.6,0],seg:18}),n.add(fe(.47,.07,8,22),"#c3b6ae",{p:[0,.6,0],r:[ot/2,0,0]});for(let e of[-1,1])N(n,.09,1.05,.09,Dt,[e*.46,1.05,0]);n.bar([-.46,1.25,0],[.46,1.25,0],.05,Ae),n.bar([0,1.25,0],[0,.85,0],.014,"#d8c08a"),n.cyl(.1,.08,.16,Ae,{p:[0,.8,0],seg:10}),Di(n,1.05,.8,.38,1.5,["#b8402f","#3f7fb5","#4f9070","#d08a3a"][t])});E("garden","pots","Ch\u1EADu hoa",.35,(n,t)=>{U(3,(e,i)=>{let s=Math.cos(i)*.22,r=Math.sin(i)*.2,a=.8+e*.15;n.cyl(.13*a,.09*a,.22*a,["#c9683c","#e8e0d4","#5f8fb8"][e],{p:[s,.11*a,r],seg:14}),Mi(n.push([s,.2*a,r]),.2*a,"#3f7a2f","#7db548",!1,e+1),U(6,(o,l)=>n.ball(.04,Ni[(e+t)%5],{p:[Math.cos(l)*.1*a,.13*a+o%2*.04,Math.sin(l)*.1*a],det:1})),n.pop()})});E("garden","arbor","Gi\xE0n hoa",.8,(n,t)=>{for(let s of[-.7,.7])for(let r of[-.4,.4])N(n,.1,2.4,.1,"#f6efe4",[s,.7,r]);for(let s of[-.4,.4])N(n,1.7,.1,.08,"#f6efe4",[0,1.92,s]);U(6,s=>N(n,.07,.07,1.1,"#f6efe4",[s*.3-.75,2,0]));let e=Ht(t+1),i=["#e86fae","#b48cff","#ff9a4d","#ffffff"][t];U(46,()=>{let s=e()<.6,r=s?(e()-.5)*1.7:e()<.5?-.7:.7,a=s?2.05+e()*.12:.4+e()*1.6,o=(e()-.5)*(s?1.1:.95);n.ball(.1+e()*.05,e()<.45?i:"#5f9f3c",{p:[r,a,o],det:1,sway0:.02})})});E("garden","lotus","Hoa sen",.5,(n,t)=>{let e=Ht(t+6);U(5,(i,s)=>{let r=Math.cos(s)*.4*e(),a=Math.sin(s)*.4*e();n.add(new te(.22,.2,.025,18,1,!1,.3,5.7),"#3f9a55",{p:[r*1.5,.03+i*.006,a*1.5],r:[0,s,0],top:"#6fc06a"})});for(let[i,s,r]of[[.05,.05,1],[-.35,.2,.7]])for(let a=0;a<2;a++)U(7,(o,l)=>n.add(Q(.09*r,8,6),"#ff8fbe",{p:[i+Math.cos(l+a*.4)*(.1-a*.05)*r,.11+a*.04,s+Math.sin(l+a*.4)*(.1-a*.05)*r],r:[0,-l-a*.4,.9+a*.3],s:[1.15,.3,.6],top:"#ffe3ef"}))},{water:!0,land:!1});E("house","cottage","Nh\xE0 m\xE1i ng\xF3i",2,(n,t)=>su(n,{w:3.5,h:1.45,d:2.4,roof:Rn[t],seed:t+1}),{oval:[2.15,1.6],light:[.1,1.6,2.4],smoke:[-1.05,3.95,-.34]});E("house","house","Nh\xE0 nh\u1ECF",1.2,(n,t)=>{n.push([0,0,0],[0,0,0],.72),su(n,{w:2.2,h:1.25,d:1.9,dorm:!1,roof:Rn[t],seed:t+4}),n.pop()},{oval:[1.1,1],light:[0,1.1,1.5],smoke:[-.48,2.55,-.2]});E("house","tall","Nh\xE0 hai t\u1EA7ng",1.4,(n,t)=>{Kn(n,2.1,1.9),N(n,1.9,1.3,1.7,["#f6e3c8","#f3d3cf","#d5e6ee","#e5ecd2"][t],[0,.75,0]),N(n,2.15,1.15,1.9,"#fff6ea",[0,1.95,0]);for(let i of[-1.02,-.35,.35,1.02])N(n,.1,1.15,.08,Dt,[i,1.95,.95]);for(let i of[1.42,2.5])N(n,2.2,.1,.08,Dt,[0,i,.96]);n.push([0,2.5,0]);let e=Di(n,2.15,1.9,.95,0,Rn[t][0],.25);rs(n,e,2.15,0,"#fff6ea"),n.pop(),Nn(n,-.45,.15,.86,.46,.86),Gn(n,.4,.85,.87,.5,.46);for(let i of[-.68,0,.68])Gn(n,i,1.98,.97,.34,.5);for(let i of[-1,1])Gn(n,i*1.09,1.98,0,.4,.5,i*ot/2),Gn(n,i*.97,.85,0,.4,.46,i*ot/2);N(n,.3,.9,.3,"#b06a55",[.6,3.25,-.3]),N(n,.38,.1,.38,"#7d4a3e",[.6,3.7,-.3])},{light:[0,1.4,2],smoke:[.6,3.8,-.3]});E("house","cabin","Nh\xE0 g\u1ED7",1.35,(n,t)=>{Kn(n,2.4,1.9);for(let i=0;i<7;i++){for(let s of[-.8,.8])n.add(qt(.1,2.15),i%2?"#a06a3c":"#8f5c33",{p:[0,.26+i*.18,s],r:[0,0,ot/2]});for(let s of[-1,1])n.add(qt(.1,1.75),i%2?"#8f5c33":"#a06a3c",{p:[s,.26+i*.18,0],r:[ot/2,0,0]})}N(n,1.9,1.2,1.5,"#7a4d2b",[0,.8,0]);let e=Di(n,2.2,1.8,.85,1.45,["#5f7a4a","#7a4a3a","#4f6a80","#8a6a3a"][t],.3);rs(n,e,2,1.45,"#8f5c33"),Nn(n,-.35,.16,.88,.46,.84,"#6b4226"),Gn(n,.5,.85,.91,.46,.42);for(let i of[-1,1])Gn(n,i*1.11,.85,0,.42,.42,i*ot/2);N(n,.36,1.5,.36,of,[.75,1.9,-.4])},{oval:[1.35,1.1],light:[0,1.1,1.8],smoke:[.75,2.8,-.4]});E("house","viet","Nh\xE0 ng\xF3i ba gian",1.9,(n,t)=>{Kn(n,3.6,2,"#b5a59a"),N(n,3.2,1.05,1.5,"#f3e2bd",[0,.66,-.1]);for(let i=0;i<5;i++)n.cyl(.07,.08,1.1,"#7a4a2a",{p:[i*.8-1.6,.7,.85],seg:10});for(let i of[-1.15,0,1.15])for(let s=0;s<4;s++)N(n,.19,.85,.07,s%2?"#8f5430":"#a3632f",[i+(s-1.5)*.2,.58,.67]);n.box(.3,.3,.06,Sn,{p:[-.57,.85,.66],glow:2.6}),n.box(.3,.3,.06,Sn,{p:[.57,.85,.66],glow:2.6}),n.push([0,2.05,0]);for(let i of[0,ot])n.push([0,0,0],[0,i,0]),n.push([0,0,0],[.6,0,0]),rf(n,3.7,1.42,["#a8452f","#b9532f","#96392a","#c2633a"],t+3+i),n.pop(),n.pop();N(n,3.8,.13,.16,"#8a3526",[0,.06,0]);for(let i of[-1,1])n.add(fe(.13,.045,6,10,3.6),"#8a3526",{p:[i*1.88,.15,0],r:[0,0,i>0?-.6:.6]});n.pop();let e=new Tn;e.moveTo(-.95,0),e.lineTo(.95,0),e.lineTo(0,.72),rs(n,new In(e,{depth:3.2,bevelEnabled:!1}),3.2,1.18,"#ecd9b0"),U(3,i=>N(n,.9-i*.1,.12,.3,"#cbbcb0",[0,.06-i*.1,1.05+i*.24]))},{oval:[2,1.3],light:[0,1.1,1.8]});E("house","stilt","Nh\xE0 s\xE0n",1.4,(n,t)=>{for(let i of[-.95,0,.95])for(let s of[-.7,.7])n.cyl(.07,.08,2.2,Dt,{p:[i,-.05,s],seg:8});N(n,2.5,.12,2,an,[0,1.02,.1]),N(n,1.9,.95,1.3,"#c99a5c",[0,1.55,-.1]),U(8,i=>n.box(.03,.95,.02,Dt,{p:[i*.25-.87,1.55,.56]}));let e=Di(n,2.1,1.6,1,2,["#b8934a","#a88040","#c4a055","#9a7a3c"][t],.32);rs(n,e,1.9,2,"#b88a4c"),Nn(n,-.3,1.08,.56,.4,.74),Gn(n,.45,1.6,.57,.36,.36);for(let i of[-1.2,1.2])N(n,.05,.4,.05,Dt,[i,1.25,1.05]);n.bar([-.7,1.42,1.05],[1.2,1.42,1.05],.025,Ae),U(6,i=>N(n,.5,.06,.16,Ae,[-.95,.95-i*.17,1.16+i*.14]))},{light:[0,1.8,1.7]});E("house","windmill","C\u1ED1i xay gi\xF3",1.4,(n,t)=>om(n),{v:1,part:{f:lm,off:[0,4.2,1.36],tilt:-.08}});E("house","barn","Nh\xE0 kho",1.6,(n,t)=>{Kn(n,2.5,2.1);let e=["#b83a2e","#3f6f9a","#4f7a4a","#8a5a34"][t];N(n,2.3,1.4,1.9,e,[0,.85,0]),U(12,s=>n.box(.025,1.4,.02,"#3a2424",{p:[s*.19-1.05,.85,.955]}));let i=Di(n,2.3,1.9,.95,1.5,"#5a5058",.2);rs(n,i,2.3,1.5,e);for(let s of[-1,1])N(n,.55,1.1,.08,"#f6efe4",[s*.29,.7,.97]),N(n,.43,.98,.1,e,[s*.29,.7,.98]),n.bar([s*.5,.22,1.04],[s*.08,1.18,1.04],.03,"#f6efe4",{square:!0});Gn(n,0,1.75,.97,.34,.34)},{light:[0,1.4,2]});E("house","tent","L\u1EC1u tr\u1EA1i",.9,(n,t)=>{let e=[["#ee8a3c","#ffb05c"],["#3f8fc4","#7fc0e8"],["#4f9a5a","#8fcf7f"],["#c95a8a","#f0a0c0"]][t],i=new Tn;i.moveTo(-.85,0),i.lineTo(.85,0),i.lineTo(0,1.2),n.add(new In(i,{depth:1.7,bevelEnabled:!1}),e[0],{p:[0,-.02,-.85],top:e[1]});let s=new Tn;s.moveTo(-.34,0),s.lineTo(.34,0),s.lineTo(0,.92),n.add(new In(s,{depth:.03,bevelEnabled:!1}),"#ffd98a",{p:[0,0,.84],glow:1.6});for(let r of[-.9,.9])n.bar([0,1.28,r],[0,.9,r],.03,Dt);for(let r of[-1,1])for(let a of[-1,1])n.bar([r*.45,.6,a*.85],[r*1.05,0,a*1.15],.01,"#efe6d4",{seg:4})},{light:[0,.8,1.5]});E("house","igloo","Nh\xE0 tuy\u1EBFt",1,(n,t)=>{n.add(new dn(1,24,12,0,ot*2,0,ot/2),"#e4eefb",{p:[0,-.05,0],top:"#ffffff"});for(let e=1;e<4;e++)n.add(fe(Math.cos(e*.38)*1.005,.012,4,36),"#b7cbe6",{p:[0,Math.sin(e*.38)-.05,0],r:[ot/2,0,0]});n.add(new te(.42,.42,.6,18,1,!1,0,ot),"#dbe8f8",{p:[0,0,1.1],r:[ot/2,ot/2,0],top:"#fff"}),n.add(new zi(.3,16,0,ot),"#ffcf7a",{p:[0,.02,1.42],glow:2})},{light:[0,.8,1.9]});E("house","castle","L\xE2u \u0111\xE0i nh\u1ECF",1.8,(n,t)=>{Kn(n,2.6,2.2,"#8f868a"),N(n,2.2,1.5,1.8,"#c9c0bd",[0,.85,0]),((i,s,r,a,o)=>{let l=Math.round(a/.28);for(let c=0;c<l;c++)if(c%2===0)for(let h of[-1,1])N(n,a/l,.18,.12,"#d8d0cc",[i+(c+.5)*a/l-a/2,s,r+h*o/2])})(0,1.68,0,2.2,1.7);for(let i of[-1.15,1.15])for(let s of[-.95,.95])n.cyl(.38,.42,3.4,"#bdb3b0",{p:[i,.85,s],seg:18,top:"#d8d0cc"}),n.cyl(.46,.42,.16,"#d8d0cc",{p:[i,2.55,s],seg:18}),n.add(Ft(.5,.95,18),Rn[t][0],{p:[i,3.1,s],top:Rn[t][1]}),n.bar([i,3.5,s],[i,3.95,s],.015,Dt),n.box(.26,.16,.015,"#ffcf5c",{p:[i+.14,3.85,s]}),n.box(.1,.3,.05,Sn,{p:[i,1.9,s+Math.sign(s)*.39],glow:2.6});N(n,.8,1.1,.1,"#7a6f70",[0,.6,.92]),N(n,.62,.95,.14,"#6b4226",[0,.55,.93]);for(let i of[-.7,.7])n.box(.14,.4,.06,Sn,{p:[i,1.05,.91],glow:2.6})},{light:[0,1.4,2.2]});E("house","pagoda","Ch\xF9a th\xE1p",1.4,(n,t)=>{Kn(n,2.3,2.3,"#a89c98");for(let e=0;e<3;e++){let i=1.5-e*.34,s=.15+e*1.02;N(n,i,.72,i,"#e6c48a",[0,s+.36,0]);for(let r of[-1,1])for(let a of[-1,1])n.cyl(.05,.05,.74,"#b0382c",{p:[r*i/2,s+.37,a*i/2],seg:8});for(let r=0;r<4;r++)n.push([0,0,0],[0,r*ot/2,0]),n.box(.26,.34,.05,Sn,{p:[0,s+.36,i/2+.01],glow:2.6}),n.pop();n.add(new te(i*.5,i*1.02,.3,4),["#a8382c","#3f7a5a","#4a5f8f","#8a4a2a"][t],{p:[0,s+.87,0],r:[0,ot/4,0],top:"#d8663f"});for(let r=0;r<4;r++){let a=r*ot/2+ot/4;n.ball(.06,"#ffcf5c",{p:[Math.cos(a)*i*1.02,s+.78,Math.sin(a)*i*1.02],det:1})}}n.cyl(.03,.06,.7,"#ffcf5c",{p:[0,3.45,0],seg:8}),n.ball(.09,"#ffcf5c",{p:[0,3.6,0],det:1})},{light:[0,1.2,1.9]});E("house","gazebo","Ch\xF2i ngh\u1EC9",1.1,(n,t)=>{ws(n,1.05,"#b9ada6"),U(6,(e,i)=>{if(n.cyl(.055,.06,1.35,"#f3ebdf",{p:[Math.cos(i)*.88,.8,Math.sin(i)*.88],seg:8}),e!==1){let s=(e+1)/6*ot*2,r=[Math.cos(i)*.88,0,Math.sin(i)*.88],a=[Math.cos(s)*.88,0,Math.sin(s)*.88];for(let o of[.35,.55])n.bar([r[0],o,r[2]],[a[0],o,a[2]],.03,"#f3ebdf")}}),n.add(Ft(1.25,.75,6),Rn[t][0],{p:[0,1.83,0],r:[0,ot/6,0],top:Rn[t][1]}),n.ball(.09,"#ffcf5c",{p:[0,2.24,0],det:1}),n.box(.16,.2,.16,"#ffb743",{p:[0,1.32,0],glow:5})},{light:[0,1.4,.2]});E("house","treehouse","Nh\xE0 tr\xEAn c\xE2y",1.1,(n,t)=>{n.cyl(.24,.36,2,"#7a5434",{p:[0,.8,0],seg:12}),N(n,1.7,.1,1.5,an,[0,1.62,.1]),N(n,1.05,.85,.95,"#b98253",[0,2.08,0]),Di(n,1.15,1.05,.5,2.5,Rn[t][0],.2),Nn(n,-.2,1.68,.49,.32,.58),Gn(n,.3,2.12,.5,.24,.28);for(let[e,i,s,r]of[[-.75,2.75,-.35,.55],[.8,2.6,-.3,.5],[0,3.15,-.5,.6]])n.add(new ei(1,2),"#4a8a34",{p:[e,i,s],s:[r,r*.8,r],top:"#a3c94c",sway0:.02});for(let e of[-.65,-.42])n.bar([e,1.62,.85],[e,-.05,1.15],.025,Dt);U(8,e=>n.bar([-.65,1.45-e*.19,.88+e*.033],[-.42,1.45-e*.19,.88+e*.033],.02,Ae))},{light:[0,2.1,1.3]});E("house","stall","Qu\u1EA7y h\xE0ng",.8,(n,t)=>{N(n,1.4,.6,.6,Ae,[0,.28,0]),N(n,1.5,.07,.72,an,[0,.62,0]);for(let s of[-.7,.7])for(let r of[-.32,.32])n.cyl(.035,.035,1.6,Dt,{p:[s,.75,r],seg:6});let e=["#e2463a","#3f8fc4","#4f9a5a","#e8963a"][t];U(8,s=>{n.box(.2,.04,.95,s%2?"#fff6ea":e,{p:[s*.2-.7,1.6,.05],r:[.25,0,0]}),n.add(new te(.1,.1,.04,10,1,!1,0,ot),s%2?"#fff6ea":e,{p:[s*.2-.7,1.48,.51],r:[ot/2,ot/2,0]})});let i=Ht(t);U(3,s=>{N(n,.38,.1,.4,"#8a5a34",[s*.45-.45,.7,0]),U(8,()=>n.ball(.06,["#e23b30","#ff9a1f","#8cc04a"][s],{p:[s*.45-.45+(i()-.5)*.28,.78,(i()-.5)*.28],det:1}))})});E("house","tower","Th\xE1p \u0111\u1ED3ng h\u1ED3",.9,(n,t)=>{Kn(n,1.35,1.35),N(n,1.1,3.1,1.1,"#d8b08a",[0,1.6,0],{top:"#ecc9a4"});for(let e of[.35,2,3.1])N(n,1.22,.12,1.22,"#f6efe4",[0,e,0]);for(let e=0;e<4;e++)n.push([0,2.55,0],[0,e*ot/2,0]),n.add(new te(.38,.38,.06,24),"#fffaf0",{p:[0,0,.56],r:[ot/2,0,0],glow:1.1}),n.add(fe(.38,.035,6,26),"#8a5a34",{p:[0,0,.59]}),n.box(.03,.26,.02,"#2a2f45",{p:[0,.1,.61]}),n.box(.2,.03,.02,"#2a2f45",{p:[.08,0,.61]}),n.pop();n.add(Ft(.95,1.1,4),Rn[t][0],{p:[0,3.7,0],r:[0,ot/4,0],top:Rn[t][1]}),n.ball(.08,"#ffcf5c",{p:[0,4.3,0],det:1}),Nn(n,0,.1,.56,.42,.8)},{light:[0,1.4,1.5]});E("road","fence","R\xE0o g\u1ED7",.4,(n,t)=>{for(let e of[-.5,.5])N(n,.12,1.3,.12,Dt,[e,.15,0]);for(let e of[.32,.58])n.bar([-.5,e,0],[.5,e,0],.04,Ae,{square:!0})},{line:1,v:1});E("road","picket","R\xE0o tr\u1EAFng",.4,(n,t)=>{U(5,e=>{let i=e*.2-.4;N(n,.12,1.15,.05,"#fdf8ef",[i,.02,0],{q:.02}),n.add(Ft(.085,.1,4),"#fdf8ef",{p:[i,.64,0],r:[0,ot/4,0],s:[1,1,.5]})});for(let e of[.2,.44])n.box(1,.06,.04,"#efe6d8",{p:[0,e,-.04]})},{line:1,v:1});E("road","wall","T\u01B0\u1EDDng \u0111\xE1",.45,(n,t)=>{let e=Ht(t+1);n.box(1,1.2,.26,"#867c7e",{p:[0,0,0]});for(let i=0;i<3;i++)for(let s=0;s<4;s++)N(n,.25,.2,.36,["#a89c98","#b8aca6","#978c8c"][e()*3|0],[(s+.5)*.25-.5+(i%2?.06:-.02),.12+i*.21,0],{q:.05,var:.1});N(n,1.04,.1,.42,"#c3b8b4",[0,.72,0])},{line:1});E("road","gate","C\u1ED5ng v\xF2m",.7,(n,t)=>{for(let e of[-1,1])N(n,.3,2.4,.32,"#b8aca6",[e*.7,.6,0]),N(n,.4,.12,.42,"#d8cec8",[e*.7,1.8,0]),n.box(.18,.22,.18,"#ffb743",{p:[e*.7,1.98,0],glow:5});n.add(fe(.62,.1,8,20,ot),"#c3b8b4",{p:[0,1.5,0]});for(let e of[-1,1])N(n,.5,1.15,.07,Ae,[e*.28,.62,.02])});E("road","torii","C\u1ED5ng g\u1ED7 \u0111\u1ECF",.9,(n,t)=>{for(let e of[-1,1])n.cyl(.1,.12,2.7,"#d2402e",{p:[e*.75,.9,0],seg:12});N(n,2.3,.14,.22,"#b8321f",[0,2.2,0]),N(n,2.55,.12,.3,"#3a2f36",[0,2.33,0]),N(n,1.8,.12,.14,"#d2402e",[0,1.75,0]),N(n,.2,.32,.1,"#3a2f36",[0,1.98,0])},{v:1,water:!0});E("road","bridge","C\u1EA7u v\xF2m g\u1ED7",1.3,(n,t)=>{let i=s=>Math.sin(s*ot)*.75+.22;U(15,s=>{let r=(s+.5)/15;N(n,3.2/15*1.04,.09,1.05,s%2?an:Ae,[r*3.2-1.6,i(r),0],{r:[0,0,Math.cos(r*ot)*.62]})});for(let s of[-.5,.5])for(let r=0;r<=6;r++){let a=r/6;if(N(n,.08,.62,.08,["#d2402e",Dt,"#f6efe4","#3f7fb5"][t],[a*3.2-1.6,i(a)+.3,s]),r){let o=(r-1)/6;n.bar([o*3.2-1.6,i(o)+.56,s],[a*3.2-1.6,i(a)+.56,s],.04,["#d2402e",Dt,"#f6efe4","#3f7fb5"][t])}}},{water:!0,over:!0,oval:[1.6,.6]});E("road","plank","C\u1EA7u v\xE1n",.6,(n,t)=>{U(5,e=>N(n,.19,.09,1,e%2?an:Ae,[e*.2-.4,.45,0]));for(let e of[-.42,.42])n.box(1,.1,.1,wi,{p:[0,.37,e]}),n.cyl(.07,.08,2.6,Dt,{p:[0,-.75,e],seg:8})},{water:!0,over:!0,line:1,v:1});E("road","steps","\u0110\xE1 l\xF3t \u0111\u01B0\u1EDDng",.3,(n,t)=>{let e=Ht(t+2);U(3,i=>n.add(new te(.17+e()*.05,.2,.5,7),"#c3b8b4",{p:[i*.3-.3+(e()-.5)*.06,-.19,(e()-.5)*.2],r:[0,e()*3,0],var:.08}))},{line:.9});E("road","stairs","B\u1EADc thang \u0111\xE1",.6,(n,t)=>U(6,e=>N(n,1.05,.8,.34,"#bdb0a8",[0,e*.22-.25,.85-e*.3],{var:.06})),{v:1});E("road","sign","Bi\u1EC3n ch\u1EC9 \u0111\u01B0\u1EDDng",.3,(n,t)=>{n.cyl(.045,.055,1.7,Dt,{p:[0,.6,0],seg:8});for(let[e,i,s]of[[1.25,1,"#d8a45c"],[.98,-1,"#c98f4a"]]){let r=new Tn;r.moveTo(-.32,-.1),r.lineTo(.28,-.1),r.lineTo(.42,0),r.lineTo(.28,.1),r.lineTo(-.32,.1),n.add(new In(r,{depth:.05,bevelEnabled:!1}),s,{p:[0,e,i>0?.03:.08],r:[0,i>0?.15:ot-.2,0]})}});E("road","post","\u0110\xE8n \u0111\u01B0\u1EDDng",.3,(n,t)=>{n.cyl(.13,.16,.5,"#3a4258",{p:[0,0,0],seg:12}),n.cyl(.04,.055,2.1,"#3a4258",{p:[0,1.15,0],seg:8}),n.bar([0,2.15,0],[.35,2.25,0],.03,"#3a4258"),n.add(Ft(.2,.14,12),"#2a3044",{p:[.35,2.2,0]}),n.ball(.12,"#ffdd8a",{p:[.35,2.08,0],det:2,glow:6})},{v:1,light:[.35,1.9,.3]});E("deco","lantern","\u0110\xE8n l\u1ED3ng g\u1ED7",.35,(n,t)=>af(n,[1.25,1.45,1.1,1.6][t]),{light:[0,1.6,0]});E("deco","redlan","\u0110\xE8n l\u1ED3ng \u0111\u1ECF",.35,(n,t)=>{n.cyl(.045,.055,2.1,Dt,{p:[0,.85,0],seg:8}),n.bar([0,1.85,0],[.42,1.85,0],.03,Dt),n.ball(.2,["#e2382c","#ffb42e","#e2382c","#ff7f9c"][t],{p:[.38,1.5,0],s:[1,.85,1],glow:3.4});for(let e of[1.68,1.32])n.cyl(.08,.08,.05,"#ffcf5c",{p:[.38,e,0]});n.cyl(.015,.05,.2,"#ffcf5c",{p:[.38,1.2,0]})},{light:[.38,1.4,.2]});E("deco","fire","L\u1EEDa tr\u1EA1i",.55,(n,t)=>{U(9,(e,i)=>n.add(new Pa(.12),"#8b8088",{p:[Math.cos(i)*.4,.05,Math.sin(i)*.4],r:[i,i,0],flat:!0,var:.1})),U(4,(e,i)=>n.bar([Math.cos(i)*.3,.05,Math.sin(i)*.3],[0,.34,0],.055,"#6b4428")),n.add(Ft(.17,.5,7),"#ff7a1f",{p:[0,.36,0],top:"#ffd24d",glow:4,flat:!0}),n.add(Ft(.1,.32,6),"#ffd24d",{p:[.09,.28,.05],top:"#fff2a8",glow:4,flat:!0})},{v:1,light:[0,.9,0],smoke:[0,.8,0]});E("deco","bench","Gh\u1EBF d\xE0i",.5,(n,t)=>{U(3,e=>N(n,1.15,.06,.13,an,[0,.4,e*.15-.12])),U(2,e=>N(n,1.15,.12,.05,an,[0,.6+e*.17,-.24],{r:[-.15,0,0]}));for(let e of[-.45,.45])N(n,.07,.5,.4,"#3a4258",[e,.16,.02]),N(n,.06,.5,.06,"#3a4258",[e,.6,-.26])},{v:1});E("deco","picnic","B\xE0n picnic",.7,(n,t)=>{U(4,e=>N(n,1.3,.07,.17,an,[0,.66,e*.19-.285]));for(let e of[-1,1]){N(n,1.3,.07,.24,Ae,[0,.38,e*.68]);for(let i of[-.45,.45])n.bar([i,-.05,e*.6],[i,.62,e*.15],.05,Dt,{square:!0})}N(n,.3,.16,.22,"#d8a45c",[.25,.77,0]),n.ball(.07,"#e23b30",{p:[-.2,.76,.05],det:1}),n.ball(.07,"#ffb42e",{p:[-.33,.76,-.05],det:1})},{v:1});E("deco","umbrella","D\xF9 v\xE0 gh\u1EBF bi\u1EC3n",.8,(n,t)=>{let e=["#e2463a","#3f8fc4","#ffb42e","#4fb08a"][t];n.cyl(.03,.035,2,"#f6efe4",{p:[-.35,.85,-.1],seg:7}),U(8,(i,s)=>n.add(new qn(.95,.42,3,1,!1,s,ot/4),i%2?"#fff8ee":e,{p:[-.35,1.85,-.1]})),N(n,.52,.07,1,"#f6efe4",[.35,.25,.12]),N(n,.52,.07,.55,e,[.35,.42,-.55],{r:[.75,0,0]});for(let i of[.13,.57])for(let s of[-.25,.5])N(n,.05,.3,.05,Ae,[i,.1,s])});E("deco","hammock","V\xF5ng",.9,(n,t)=>{for(let i of[-1,1])n.cyl(.07,.09,1.6,Dt,{p:[i*1,.6,0],seg:8});let e=["#e2463a","#3f8fc4","#ffb42e","#4fb08a"][t];U(12,i=>{let s=i/11,r=s*1.5-.75,a=.95-Math.sin(s*ot)*.45;n.box(.145,.03,.55*Math.sin(.35+s*2.44),i%2?"#fff6ea":e,{p:[r,a,0],r:[0,0,-Math.cos(s*ot)*.75]})});for(let i of[-1,1])n.bar([i*1,1.2,0],[i*.75,.95,0],.015,"#d8c08a")},{oval:[1.05,.4]});E("deco","swing","X\xEDch \u0111u",.7,(n,t)=>{for(let e of[-1,1])for(let i of[-.45,.45])n.bar([e*.65,1.75,0],[e*.75,-.05,i],.05,Dt);n.bar([-.7,1.75,0],[.7,1.75,0],.055,Ae);for(let e of[-.28,.28])n.bar([e,1.75,0],[e,.5,.12],.014,"#e8dcc0");N(n,.7,.06,.26,["#e2463a","#3f8fc4","#ffb42e","#4fb08a"][t],[0,.48,.12])});E("deco","fountain","\u0110\xE0i phun n\u01B0\u1EDBc",.9,(n,t)=>{ws(n,.95,"#b8aca6"),n.add(fe(.82,.12,10,32),"#d8cec8",{p:[0,.28,0],r:[ot/2,0,0]}),n.cyl(.76,.76,.04,"#4fb4dc",{p:[0,.26,0],seg:28}),n.cyl(.12,.2,.8,"#c9beb8",{p:[0,.55,0],seg:14}),n.cyl(.46,.16,.16,"#d8cec8",{p:[0,.92,0],seg:22}),n.cyl(.4,.4,.03,"#6fc8e8",{p:[0,.99,0],seg:22}),n.cyl(.06,.09,.35,"#c9beb8",{p:[0,1.15,0],seg:10}),U(12,(e,i)=>{for(let s=0;s<4;s++){let r=s/4;n.ball(.045,"#d6f2ff",{p:[Math.cos(i)*(.05+r*.42),1.36+Math.sin(r*2.6)*.16-r*r*.4,Math.sin(i)*(.05+r*.42)],det:1})}})},{v:1,spray:[0,1.4,0]});E("deco","statue","T\u01B0\u1EE3ng \u0111\xE1",.45,(n,t)=>{N(n,.75,1,.75,"#b0a5a2",[0,-.15,0]),N(n,.62,.2,.62,"#c9beb8",[0,.44,0]),n.add(qt(.17,.4),"#ddd5cf",{p:[0,.92,0]}),n.ball(.16,"#e6dfd9",{p:[0,1.4,0],det:2}),n.add(qt(.055,.4),"#ddd5cf",{p:[.24,1.3,.06],r:[.2,0,-.5]}),n.add(qt(.055,.35),"#ddd5cf",{p:[-.2,.95,.08],r:[.2,0,-.2]}),n.ball(.1,"#ffcf5c",{p:[.36,1.62,.1],det:2,glow:1.2})},{v:1});E("deco","crates","Th\xF9ng g\u1ED7",.4,(n,t)=>{Kr(n,.5),n.push([.45,0,.12],[0,.4,0]),Kr(n,.36),n.pop(),t%2&&(n.push([.05,.5,0],[0,.5,0]),Kr(n,.34),n.pop())});E("deco","barrel","Th\xF9ng r\u01B0\u1EE3u",.3,(n,t)=>{let e=new Os([[0,0],[.22,0],[.29,.18],[.3,.3],[.29,.42],[.22,.6],[0,.6]].map(i=>new ct(...i)),18);n.add(e,Ae,{var:.06});for(let i of[.12,.48])n.add(fe(.265,.02,5,20),"#4a4f63",{p:[0,i,0],r:[ot/2,0,0]})},{v:1});E("deco","cart","Xe \u0111\u1EA9y",.7,(n,t)=>{N(n,1.2,.1,.7,an,[0,.48,0]);for(let i of[-.36,.36]){N(n,1.2,.26,.06,Ae,[0,.62,i]),n.add(fe(.3,.045,7,20),Dt,{p:[-.1,.3,i*1.2]});for(let s=0;s<4;s++)n.bar([-.1+Math.cos(s*.785)*.29,.3+Math.sin(s*.785)*.29,i*1.2],[-.1-Math.cos(s*.785)*.29,.3-Math.sin(s*.785)*.29,i*1.2],.02,Dt);n.bar([.55,.5,i*.8],[1.15,.62,i*.8],.03,Dt)}let e=Ht(t);U(14,i=>n.ball(.11,[["#e23b30","#ff9a1f"],["#8cc04a","#ffd34f"],["#ff7fa0","#ffffff"],["#ee7a22","#ffb45c"]][t][i%2],{p:[(e()-.5)*.95,.7+e()*.1,(e()-.5)*.5],det:1}))});E("deco","flag","C\u1ED9t c\u1EDD",.3,(n,t)=>{n.cyl(.14,.18,.4,of,{p:[0,0,0],seg:12}),n.cyl(.03,.04,3,"#f6efe4",{p:[0,1.5,0],seg:8}),n.ball(.07,"#ffcf5c",{p:[0,3.02,0],det:1}),U(8,e=>n.box(.115,.55,.02,["#e2463a","#3f8fc4","#ffb42e","#4fb08a"][t],{p:[.08+e*.11,2.65,Math.sin(e*.9)*.06],r:[0,-Math.cos(e*.9)*.45,0],sway0:.02*e}))});E("deco","bunt","D\xE2y c\u1EDD",.8,(n,t)=>{for(let e of[-1,1])n.cyl(.045,.055,2,Dt,{p:[e*1.4,.75,0],seg:8});ru(n,[-1.4,1.7,0],[1.4,1.7,0],.32,11,t%2===1)},{v:2,oval:[1.45,.25]});E("deco","xmas","C\xE2y th\xF4ng Noel",.8,(n,t)=>cm(n),{v:1,light:[0,1.6,1]});E("deco","gifts","H\u1ED9p qu\xE0",.4,(n,t)=>{let e=Ht(t+1);for(let[i,s,r,a,o]of[[0,0,"#d8382f","#ffe08a",.38],[.36,.16,"#3c8f5a","#ffffff",.28],[-.3,.22,"#4f8fd6","#ffd24d",.3]]){n.push([i,0,s],[0,e(),0]),N(n,o,o,o,r,[0,o/2,0]),n.box(o*1.03,o*1.03,.06,a,{p:[0,o/2,0]}),n.box(.06,o*1.03,o*1.03,a,{p:[0,o/2,0]});for(let l of[-1,1])n.add(fe(.06,.018,5,10),a,{p:[l*.06,o+.05,0],r:[0,.5*l,0]});n.pop()}});E("deco","snowman","Ng\u01B0\u1EDDi tuy\u1EBFt",.45,(n,t)=>{n.ball(.42,"#e8f0fc",{p:[0,.32,0],top:"#fff"}),n.ball(.3,"#eef4ff",{p:[0,.87,0],top:"#fff"}),n.ball(.22,"#f4f8ff",{p:[0,1.28,0],top:"#fff"}),Ie(n,0,1.33,.2,.07,.024),n.add(Ft(.04,.24,8),"#ff8a2a",{p:[0,1.27,.3],r:[ot/2,0,0]}),n.cyl(.24,.24,.03,"#2a2f45",{p:[0,1.46,0]}),n.cyl(.15,.15,.24,"#2a2f45",{p:[0,1.58,0]}),n.add(fe(.22,.05,7,18),["#e2463a","#3f8fc4","#4fb08a","#ffb42e"][t],{p:[0,1.1,0],r:[ot/2,0,0]});for(let e of[-1,1])n.bar([e*.26,.95,0],[e*.62,1.15,.05],.022,wi)});E("deco","balloon","Khinh kh\xED c\u1EA7u",.8,(n,t)=>{let e=[["#e2463a","#fff6ea"],["#3f8fc4","#ffd34f"],["#8a63d2","#ffb3c7"],["#4fb08a","#fff6ea"]][t];U(10,(i,s)=>n.add(new dn(1,4,16,s,ot/5+.01,0,2.55),e[i%2],{p:[0,3.4,0],s:[1,1.15,1],glow:.5})),n.cyl(.55,.3,.12,Ae,{p:[0,2.42,0],seg:14,open:!0}),U(4,(i,s)=>n.bar([Math.cos(s)*.5,2.42,Math.sin(s)*.5],[Math.cos(s)*.24,1.75,Math.sin(s)*.24],.012,"#e8dcc0",{seg:4})),N(n,.55,.42,.55,"#b98253",[0,1.55,0],{q:.08}),N(n,.62,.07,.62,Dt,[0,1.76,0])},{float:.22,water:!0});E("deco","telescope","K\xEDnh thi\xEAn v\u0103n",.4,(n,t)=>{U(3,(e,i)=>n.bar([0,.95,0],[Math.cos(i)*.4,-.03,Math.sin(i)*.4],.03,Dt)),n.push([0,1.05,0],[0,0,0]),n.add(new te(.12,.09,.95,16),"#3f5f9a",{p:[0,.14,.1],r:[.95,0,0]}),n.add(new te(.14,.14,.12,16),"#ffcf5c",{p:[0,.4,.46],r:[.95,0,0]}),n.pop()},{v:1});E("deco","mail","H\u1ED9p th\u01B0",.25,(n,t)=>{N(n,.09,1.1,.09,Dt,[0,.4,0]),n.add(new te(.15,.15,.45,16,1,!1,-ot/2,ot),["#e2463a","#3f8fc4","#4fb08a","#ffb42e"][t],{p:[0,1.08,0],r:[ot/2,0,0]}),N(n,.3,.16,.45,["#c93a30","#357fb0","#419a78","#e59f22"][t],[0,1,0]),n.box(.02,.18,.05,"#ffcf5c",{p:[.17,1.2,.08]})});var Vn=(n,t,e,i,s,r,a="#a8998f",o="#7dac48")=>n.add(yl(t),a,{p:[e,i,s],r:[0,t,0],s:r,moss:o,var:.06});E("nature","rock","T\u1EA3ng \u0111\xE1",.45,(n,t)=>{Vn(n,t*7+3,0,.15,0,[.55,.48,.5]),Vn(n,t+30,.5,.05,.15,[.24,.2,.22])});E("nature","boulder","\u0110\xE1 l\u1EDBn",.9,(n,t)=>{Vn(n,t*5+8,0,.35,0,[1.1,.95,.95],"#b09f92"),Vn(n,t+40,-.85,.1,.4,[.5,.42,.45],"#9b8f8c"),Vn(n,t+50,.8,.05,.45,[.38,.33,.35])});E("nature","cliff","V\xE1ch \u0111\xE1",1,(n,t)=>{Vn(n,t*3+21,0,.7,0,[.95,1.6,.8],"#a8998f"),Vn(n,t+60,.8,.3,.1,[.6,1.1,.6],"#b8a596"),Vn(n,t+70,-.75,.2,.15,[.65,.85,.6],"#9b8f8c")});E("nature","arch","V\xF2m \u0111\xE1",1.3,(n,t)=>{U(9,e=>{let i=e/8*ot;Vn(n,e+t*9+80,Math.cos(i)*1.15,Math.sin(i)*1.55-.1,0,[.5,.46,.5],e%2?"#b09f92":"#a08f88",e>2&&e<6?"#7dac48":null)})},{water:!0,oval:[1.5,.5]});E("nature","crystal","Pha l\xEA",.5,(n,t)=>{let e=[["#7a5fe8","#d0c0ff"],["#2fa8e0","#c0f0ff"],["#e85fa8","#ffd0ea"],["#3fc88a","#c8ffe0"]][t];U(7,(i,s)=>{let r=i?.5+i*5%4*.13:1.25,a=i?Math.cos(s)*.26:0,o=i?Math.sin(s)*.26:0;n.push([a,0,o],[Math.sin(s)*.35*(i?1:0),0,-Math.cos(s)*.35*(i?1:0)]),n.add(new te(.11,.13,r,6),e[0],{p:[0,r/2-.1,0],top:e[1],glow:1.3,flat:!0}),n.add(Ft(.11,.2,6),e[1],{p:[0,r,0],glow:1.5,flat:!0}),n.pop()}),Vn(n,91,.1,0,.15,[.4,.16,.35],"#8b7f8c",null)});E("nature","driftwood","Kh\xFAc g\u1ED7",.5,(n,t)=>{n.add(new te(.16,.2,1.3,12),"#8a6a4c",{p:[0,.16,0],r:[0,0,ot/2],var:.05});for(let e of[-1,1])n.add(new te(e>0?.13:.17,e>0?.13:.17,.02,12),"#e0c094",{p:[e*.655,.16,0],r:[0,0,ot/2]});n.bar([.2,.25,0],[.35,.6,.1],.05,"#8a6a4c"),n.add(Q(.12,8,6),"#7dac48",{p:[-.2,.33,0],s:[1.8,.4,1]})},{oval:[.7,.25]});E("nature","star","Sao bi\u1EC3n v\xE0 v\u1ECF \u1ED1c",.3,(n,t)=>{n.push([-.12,.05,0],[0,t,0],.9),U(5,(e,i)=>{n.push([0,0,0],[0,i,0]),n.add(Ft(.09,.36,6),["#ef5b4a","#ff9a3c","#c96fd8","#ffcf4a"][t],{p:[0,0,.16],r:[ot/2,0,0],s:[1,1,.5]}),n.pop()}),n.ball(.1,["#ff7f66","#ffb45c","#dc92e8","#ffe07a"][t],{s:[1,.5,1],det:1}),n.pop(),n.push([.3,.06,.12],[0,1,0]),U(5,e=>n.add(Q(.1-e*.017,10,8),"#ffe6cc",{p:[0,e*.01,e*.075],top:"#ffc9a8"})),n.pop()});E("nature","coral","San h\xF4",.45,(n,t)=>{let e=["#ff6f7f","#ff9a4d","#c96fd8","#ffd34f"][t],i=Ht(t+1);U(7,(s,r)=>{let a=.5+i()*.5,o=Math.cos(r)*.18,l=Math.sin(r)*.18;Je(n,[[o,-.3,l],[o*1.6,a*.4,l*1.6],[o*1.9+.06,a,l*1.9]],.075,.05,e),n.ball(.065,e,{p:[o*1.9+.06,a,l*1.9],det:1})})},{water:!0});E("nature","boat","Thuy\u1EC1n g\u1ED7",.9,(n,t)=>{let e=["#c23a2b","#3f7fb5","#4f9070","#e8963a"][t];for(let i=0;i<12;i++){let s=(i+.5)/12,r=Math.sin(.35+s*2.44)*.42,a=s*2.2-1.1,o=.1+Math.pow(Math.abs(s-.5)*2,3)*.28;for(let l of[-1,1])n.box(.2,.3,.06,e,{p:[a,o+.08,l*r],r:[l*.35,-l*Math.cos(.35+s*2.44)*.55,0]}),n.box(.2,.05,.09,"#f6efe4",{p:[a,o+.25,l*(r+.05)],r:[0,-l*Math.cos(.35+s*2.44)*.55,0]});n.box(.2,.06,r*2,Ae,{p:[a,o-.06,0]})}for(let i of[-.4,.35])N(n,.2,.05,.82,an,[i,.26,0]);for(let i of[-1,1])n.bar([.1,.3,i*.3],[-.5,.42,i*1],.025,an)},{water:!0,bob:!0,oval:[1.2,.5]});E("nature","sail","Thuy\u1EC1n bu\u1ED3m",1.1,(n,t)=>{let e=["#c23a2b","#3f7fb5","#4f9070","#e8963a"][t];for(let r=0;r<14;r++){let a=(r+.5)/14,o=Math.sin(.25+a*2.3)*.46,l=a*2.6-1.3,c=.16+Math.pow(Math.max(0,a-.5)*2,3)*.25;N(n,.2,.5,o*2,e,[l,c,0],{q:.06}),n.box(.2,.06,o*2+.06,"#f6efe4",{p:[l,c+.26,0]})}n.cyl(.04,.05,2.6,Dt,{p:[.1,1.6,0],seg:8});let i=new Tn;i.moveTo(0,0),i.lineTo(-1.15,.05),i.lineTo(0,2.1),n.add(new In(i,{depth:.03,bevelEnabled:!1}),"#fff8ee",{p:[.05,.65,0],top:"#ffffff"});let s=new Tn;s.moveTo(0,0),s.lineTo(.95,0),s.lineTo(0,1.8),n.add(new In(s,{depth:.03,bevelEnabled:!1}),e,{p:[.17,.65,0],top:"#fff0dc"})},{water:!0,bob:!0,land:!1,oval:[1.4,.5]});E("nature","buoy","Phao ti\xEAu",.35,(n,t)=>{n.cyl(.3,.22,.35,"#e2463a",{p:[0,.08,0],seg:16}),n.add(Ft(.24,.7,14),"#fff6ea",{p:[0,.6,0]}),n.cyl(.13,.17,.2,"#e2463a",{p:[0,.62,0],seg:14}),n.ball(.09,"#ffd24d",{p:[0,1,0],det:2,glow:6})},{water:!0,bob:!0,land:!1,v:1});var Ve={animal:!0};E("animal","cat","M\xE8o",.3,(n,t)=>{let e=["#f0a04a","#8b8f9c","#fff2e2","#3a3a44"][t];Hn(n,e,{l:.3,r:.13,y:.22,lr:.035}),n.add(Q(.15),e,{p:[0,.42,.24],s:[1.05,.92,.95]});for(let i of[-1,1])n.add(Ft(.055,.12,4),e,{p:[i*.09,.55,.23],r:[0,ot/4,0]});Ie(n,0,.43,.375,.055,.02),n.ball(.018,"#ff8f9c",{p:[0,.4,.39],det:1}),Je(n,[[0,.28,-.24],[0,.4,-.38],[.05,.56,-.36]],.035,.025,e)},Ve);E("animal","dog","Ch\xF3",.35,(n,t)=>{let e=["#d9995a","#f6efe4","#6b4a34","#2f3240"][t];Hn(n,e,{l:.38,r:.155,y:.28,lr:.045,belly:"#fff2e2"}),n.add(Q(.17),e,{p:[0,.54,.3]}),n.add(Q(.085),"#fff2e2",{p:[0,.49,.44],s:[1,.8,1]}),n.ball(.03,"#22242e",{p:[0,.52,.525],det:1}),Ie(n,0,.59,.44,.065,.022);for(let i of[-1,1])n.add(Q(.075),t===1?"#c98f5a":"#5b3a24",{p:[i*.16,.53,.28],s:[.5,1.35,.8]});Je(n,[[0,.36,-.32],[0,.52,-.45]],.035,.03,e),n.add(fe(.12,.02,5,16),"#e2463a",{p:[0,.42,.24],r:[1.1,0,0]})},Ve);E("animal","cow","B\xF2 s\u1EEFa",.6,(n,t)=>{Hn(n,"#fdf8f0",{l:.62,r:.28,y:.56,lr:.075,leg:"#3a3a44"});let e=Ht(t+1);U(5,()=>{let i=e()*2.4-1.2;n.add(Q(.15,10,8),t%2?"#8a5a3a":"#33343f",{p:[Math.sin(i)*.235,.56+Math.cos(i)*.235,(e()-.5)*.75],s:[1,.8,1.2]})}),N(n,.27,.27,.32,"#fdf8f0",[0,.8,.56],{q:.1}),N(n,.23,.14,.12,"#ffb7b7",[0,.72,.72],{q:.05}),Ie(n,0,.85,.71,.1,.026);for(let i of[-1,1])n.add(Ft(.03,.12,6),"#e8dcc0",{p:[i*.1,.98,.52]}),n.add(Q(.07,8,6),"#33343f",{p:[i*.2,.86,.5],s:[1.2,.5,.7]})},Ve);E("animal","sheep","C\u1EEBu",.45,(n,t)=>{let e=Ht(t+2),i=["#fffaf2","#f3e6d4","#fffaf2","#5a5560"][t];for(let s of[-1,1])for(let r of[-1,1])n.cyl(.04,.04,.28,"#3a3a44",{p:[s*.13,.13,r*.18],seg:7});U(22,()=>{let s=e()*6.28,r=e()*ot-ot/2;n.ball(.13,i,{p:[Math.cos(s)*Math.cos(r)*.17,.42+Math.sin(r)*.13,Math.sin(s)*Math.cos(r)*.27],det:1})}),n.add(Q(.12),"#3a3a44",{p:[0,.52,.38],s:[.85,1.1,.95]}),n.ball(.1,i,{p:[0,.63,.33],det:1});for(let s of[-1,1])n.ball(.022,"#ffffff",{p:[s*.05,.55,.485],det:1}),n.add(Q(.05,8,5),"#3a3a44",{p:[s*.13,.55,.34],s:[1.3,.5,.7]})},Ve);E("animal","pig","Heo",.4,(n,t)=>{Hn(n,"#f7a8b0",{l:.34,r:.2,y:.3,lr:.05,top:"#ffc4c9"}),n.add(Q(.17),"#f7a8b0",{p:[0,.4,.32]}),n.add(new te(.075,.075,.07,14),"#f28a96",{p:[0,.38,.48],r:[ot/2,0,0]}),Ie(n,0,.46,.455,.075,.02);for(let e of[-1,1])n.add(Ft(.055,.1,4),"#f28a96",{p:[e*.1,.56,.28],r:[.4,0,0]});n.add(fe(.045,.015,5,12,5),"#f28a96",{p:[0,.36,-.38],r:[0,ot/2,0]})},{...Ve,v:1});E("animal","rabbit","Th\u1ECF",.25,(n,t)=>{let e=["#fffaf2","#c9a27a","#9a96a4","#f3d6c0"][t];n.add(Q(.15),e,{p:[0,.16,-.03],s:[.9,1,1.2]}),n.add(Q(.11),e,{p:[0,.33,.11]});for(let i of[-1,1])n.add(qt(.032,.17),e,{p:[i*.05,.51,.07],r:[-.15,0,-i*.14]}),n.add(qt(.016,.13),"#ffb7b7",{p:[i*.05,.51,.1],r:[-.15,0,-i*.14]}),n.add(Q(.06),e,{p:[i*.08,.05,.12],s:[.8,.6,1.4]});Ie(n,0,.35,.205,.045,.018),n.ball(.055,"#ffffff",{p:[0,.17,-.21],det:1})},Ve);E("animal","duck","V\u1ECBt",.3,(n,t)=>{let e=["#ffd83f","#fffaf2","#b98a5a","#ffd83f"][t];n.add(Q(.17),e,{p:[0,.14,0],s:[.9,.8,1.3]}),n.add(Ft(.07,.14,6),e,{p:[0,.22,-.23],r:[-1,0,0]}),n.add(Q(.105),t===2?"#2f7a55":e,{p:[0,.35,.14]}),n.add(Q(.05,10,6),"#ff8a2a",{p:[0,.33,.26],s:[1,.4,1.3]}),Ie(n,0,.38,.22,.055,.016);for(let i of[-1,1])n.add(Q(.1,10,6),e,{p:[i*.14,.16,-.02],s:[.35,.7,1.25],top:"#fff2b0"})},{...Ve,water:!0,bob:!0});E("animal","chicken","G\xE0",.28,(n,t)=>{let e=["#fffaf2","#c9683c","#fffaf2","#3a3a44"][t];n.add(Q(.16),e,{p:[0,.25,0],s:[.85,.95,1.1]}),n.add(Q(.09),e,{p:[0,.43,.12]}),U(3,i=>n.ball(.032,"#e2382c",{p:[0,.53-i*.012,.15-i*.05],det:1})),n.add(Ft(.03,.08,5),"#ffb42e",{p:[0,.42,.23],r:[ot/2,0,0]}),n.ball(.025,"#e2382c",{p:[0,.37,.2],det:1}),Ie(n,0,.455,.185,.045,.014),U(4,i=>n.add(Q(.07,6,4),t===1?"#2f5a4a":e,{p:[0,.32+i*.045,-.17-i*.012],r:[-.6-i*.2,0,0],s:[.3,1.5,.5]}));for(let i of[-1,1])n.cyl(.014,.014,.14,"#ffb42e",{p:[i*.06,.06,.02],seg:5})},Ve);E("animal","fox","C\xE1o",.35,(n,t)=>{Hn(n,"#e8762a",{l:.36,r:.13,y:.26,lr:.035,leg:"#4a2f24",belly:"#fff2e2"}),n.add(Q(.15),"#e8762a",{p:[0,.46,.3],s:[1.1,.9,.95]}),n.add(Ft(.075,.18,10),"#fff2e2",{p:[0,.42,.46],r:[ot/2,0,0]}),n.ball(.025,"#22242e",{p:[0,.42,.55],det:1}),Ie(n,0,.49,.425,.06,.019);for(let e of[-1,1])n.add(Ft(.06,.15,4),"#e8762a",{p:[e*.1,.62,.27],r:[0,ot/4,0],top:"#4a2f24"});n.add(qt(.085,.25),"#e8762a",{p:[0,.34,-.42],r:[1.1,0,0]}),n.ball(.085,"#fff2e2",{p:[0,.42,-.6],det:2})},{...Ve,v:1});E("animal","panda","G\u1EA5u tr\xFAc",.4,(n,t)=>{n.add(Q(.27),"#fffaf2",{p:[0,.28,0],s:[1,1.05,.95]}),n.add(Q(.21),"#fffaf2",{p:[0,.68,.04],s:[1.1,.95,1]});let e="#2a2c38";for(let i of[-1,1])n.ball(.075,e,{p:[i*.17,.86,.02],det:2}),n.add(Q(.06),e,{p:[i*.085,.7,.21],s:[.85,1.1,.5]}),n.ball(.018,"#ffffff",{p:[i*.08,.715,.245],det:1}),n.add(qt(.08,.15),e,{p:[i*.25,.42,.1],r:[.6,0,i*.5]}),n.add(qt(.09,.12),e,{p:[i*.16,.09,.23],r:[1.4,0,0]});n.ball(.028,e,{p:[0,.645,.245],det:1}),n.bar([-.05,.35,.3],[.2,.62,.3],.022,"#7fae3f")},{...Ve,v:1});E("animal","penguin","C\xE1nh c\u1EE5t",.3,(n,t)=>{n.add(Q(.2),"#2a3048",{p:[0,.3,0],s:[1,1.45,.95]}),n.add(Q(.17),"#fffaf2",{p:[0,.26,.06],s:[.95,1.35,.9]}),Ie(n,0,.48,.165,.06,.02),n.add(Ft(.035,.1,6),"#ff9a2a",{p:[0,.42,.22],r:[ot/2,0,0]});for(let e of[-1,1])n.add(Q(.1,10,8),"#2a3048",{p:[e*.2,.29,0],r:[0,0,e*.35],s:[.3,1.5,.8]}),n.add(Q(.07,8,5),"#ff9a2a",{p:[e*.08,.02,.1],s:[1,.4,1.4]})},{...Ve,v:1});E("animal","crab","Cua",.3,(n,t)=>{n.add(Q(.19),"#e8472f",{p:[0,.16,0],s:[1.25,.6,.9],top:"#ff7a55"});for(let e of[-1,1])U(3,i=>Je(n,[[e*.18,.14,i*.1-.1],[e*.34,.2,i*.14-.14],[e*.4,0,i*.16-.16]],.025,.018,"#d23f2a")),n.bar([e*.18,.17,.1],[e*.3,.22,.24],.03,"#d23f2a"),n.add(Q(.085,10,8),"#ff6a45",{p:[e*.3,.26,.3],s:[.8,.7,1.2]}),n.bar([e*.06,.22,.12],[e*.06,.33,.15],.012,"#d23f2a"),n.ball(.03,"#1d2230",{p:[e*.06,.34,.155],det:1})},{...Ve,v:1});var Ee=_r,lf=[["tree","C\xE2y"],["garden","Hoa v\xE0 v\u01B0\u1EDDn"],["house","Nh\xE0"],["city","Ph\u1ED1 v\xE0 xe"],["road","\u0110\u01B0\u1EDDng v\xE0 r\xE0o"],["deco","Trang tr\xED"],["fun","Vui ch\u01A1i"],["fest","L\u1EC5 h\u1ED9i"],["nature","\u0110\xE1 v\xE0 bi\u1EC3n"],["animal","Con v\u1EADt"],["folk","Nh\xE2n v\u1EADt"],["gauge","B\u1EA3ng s\u1ED1 li\u1EC7u"]],ou=new Map,lu={};function dm(n){if(!(n in lu)){let t=Xs(n,0);t.computeBoundingBox();let e=t.boundingBox.max.y,i=_r[n].part;if(i){let s=Xs(n,0,!0);s.computeBoundingBox(),e=Math.max(e,i.off[1]+s.boundingBox.max.y)}lu[n]=e+(_r[n].lift||0)+(_r[n].float?.35:0)}return lu[n]}function Xs(n,t,e){let i=n+"|"+t+(e?"p":"");if(!ou.has(i)){let s=new ri(t*31+7);e?_r[n].part.f(s):_r[n].f(s,t),ou.set(i,s.geometry())}return ou.get(i)}function wl(n,t){let e=[],i=Ht(55),s=(a,o,l,c={})=>e.push({k:a,x:o,z:l,r:c.r||0,v:c.v||0,c:c.c||1});s("cottage",-5.7,.1,{r:.1}),s("house",4.3,-4.9,{r:-.15,v:3}),s("windmill",-9.3,-4),s("garden",-5.6,4.3,{v:1}),s("garden",1.5,4.5);for(let[a,o,l]of[[-2.9,1.7,1],[12.6,-.8,2],[3.9,.3,2],[6,4.1,0],[11.2,3.6,2],[-7.7,2.3,0]])s("lantern",a,o,{v:l});let r=0;for(let[a,o,l]of[[-8.2,-2.6,1.15],[-7,-3,1.35],[-6,-3.6,1.1],[-10.9,-2.8,1],[-11.4,-1.2,1.1],[-10.6,.4,1.2],[-9.2,.9,1],[-10.1,2.4,1.05],[-8.9,3.4,.8],[-2.7,-3,1.05],[-3.2,-4.2,1.15],[-1.9,-5.4,1.2],[1.8,-5.4,1],[2.5,-3.6,.85],[5.9,-6.2,1],[7.3,-6.4,1.1],[2.9,-6.2,1.15],[9.2,-6.3,.95],[11.6,-5.4,1.1],[12.7,-3.7,1],[13,-2.1,.85],[12.3,1.4,.95],[13,2.7,.85],[-3.9,-1.4,.9],[-7.9,-1.3,.95],[-4.8,-3.9,1],[11.6,2.4,.7]])n(a,o)>.5&&s("pine",a,o,{r:i()*6,v:r++%4,c:l});for(let[a,o,l]of[[-2.3,.9,.95],[5.4,.2,.8],[11,4.6,.8],[-9.6,-1.7,.8]])s("tree",a,o,{c:l,v:r++%4});for(let a=0,o=0;a<900&&o<38;a++){let l=-13.5+i()*27,c=-7.5+i()*15;n(l,c)<.85||!t(l,c)||e.some(h=>Math.hypot(h.x-l,h.z-c)<_r[h.k].r+.3)||(o++,s("bush",l,c,{v:a%4,c:+(.6+i()*.65).toFixed(2),r:i()*6}))}return s("crates",-8.3,1.9,{r:.3}),s("crates",.9,5.9,{r:.5,v:1}),s("star",-2.4,7.1),s("cat",-3.6,3.4,{r:.6}),s("duck",8.5,4.4,{r:.4}),e.map(a=>({...a,r:+a.r.toFixed(2)}))}var tt=(n,...t)=>t[n%t.length],L3=(n=2)=>new ei(1,n),Ct=ot/2,Me="#ffcf5c",Mn="#fff6ea",de="#3a4258",qs="#bfe4f2",um="#262a36",we="#e2463a",He="#3f8fc4",ai="#4f9a5a",Un=(n,t,e,i,s,r={})=>n.add(new te(t,t,e,r.seg||20),i,{p:s,r:[Ct,0,0],...r}),Vi=(n,t,e,i,s=.16,r=.1)=>{Un(n,s,r,um,[t,e,i]),Un(n,s*.5,r*1.15,"#d5dae6",[t,e,i])},Ys=(n,t=24,e=12)=>new dn(n,t,e,0,ot*2,0,Ct),Ja=(n,t,e=5,i=.05)=>{let s=new Tn;for(let r=0;r<e*2;r++){let a=r*ot/e+Ct,o=r%2?t:n;s[r?"lineTo":"moveTo"](Math.cos(a)*o,Math.sin(a)*o)}return new In(s,{depth:i,bevelEnabled:!1})},pm=(n,t=.1)=>{let e=new Tn;return e.moveTo(0,-.5*n),e.bezierCurveTo(-.75*n,0,-.5*n,.55*n,0,.22*n),e.bezierCurveTo(.5*n,.55*n,.75*n,0,0,-.5*n),new In(e,{depth:t,bevelEnabled:!1,curveSegments:10})},on=(n,t)=>{let e=new Tn;return n.forEach((i,s)=>e[s?"lineTo":"moveTo"](...i)),new In(e,{depth:t,bevelEnabled:!1})},Sl=(n,t,e,i,s,r,a,o={})=>n.add(L3(3),r,{p:[t,e,i],s:Array.isArray(s)?s:[s,s*.85,s],top:a,sway0:.04,...o}),cf=(n,t,e,i,s,r,a={})=>{for(let o=0;o<4;o++){let l=o%2?e:t,c=o%2?t:e,h=o%2?Math.max(1,Math.round(r*e/t)):r;n.push([0,0,0],[0,o*Ct,0]);for(let d=0;d<s;d++)for(let f=0;f<h;f++)n.box(a.w||.24,a.h||.3,.04,(f*7+d*3+o)%4?Sn:"#9fc9e0",{p:[(f+.5)/h*l*.88-l*.44,i+d*(a.s||.52),c/2+.01],glow:(f*7+d*3+o)%4?1.2:.2});n.pop()}},hf=(n,t,e,i,s,r=8)=>U(r,a=>n.box(t/r,.04,.5,a%2?Mn:s,{p:[(a+.5)/r*t-t/2,e,i+.22],r:[.45,0,0]}));E("tree","phuong","C\xE2y ph\u01B0\u1EE3ng",.8,(n,t)=>{n.cyl(.11,.2,1.4,wi,{p:[0,.6,0],seg:9}),U(3,(e,i)=>n.bar([0,1.1,0],[Math.cos(i)*.6,1.75,Math.sin(i)*.6],.06,wi)),U(7,(e,i)=>Sl(n,e?Math.cos(i)*.62:0,1.85+(e?0:.22),e?Math.sin(i)*.62:0,[.56,.28,.56],"#4d8a34",tt(t,"#f2502c","#ff7a2e","#e8364a","#ffb02e")))});E("tree","banglang","C\xE2y b\u1EB1ng l\u0103ng",.7,(n,t)=>{Mi(n,1.05,tt(t,"#7a4fb0","#9a5fc0","#c25a9a","#5f62c0"),tt(t,"#d2a8f5","#e8b8ff","#ffb8dc","#b8c0ff"),!0,t+11)});E("tree","banyan","C\xE2y \u0111a",1.2,(n,t)=>{n.cyl(.34,.55,1.6,"#6b4c34",{p:[0,.7,0],seg:12}),U(9,(e,i)=>n.bar([Math.cos(i)*.75,1.75,Math.sin(i)*.75],[Math.cos(i)*.72,-.1,Math.sin(i)*.72],.035,"#7d5f45")),U(6,(e,i)=>n.bar([0,1.2,0],[Math.cos(i)*.95,1.9,Math.sin(i)*.95],.1,"#6b4c34")),U(9,(e,i)=>Sl(n,e?Math.cos(i)*1:0,2.15+(e?e%2*.16:.35),e?Math.sin(i)*1:0,[.68,.5,.68],"#2f6a2c","#7fb84a"))});E("tree","cau","C\xE2y cau",.4,(n,t)=>{n.cyl(.06,.08,2.9,"#b9ad98",{p:[0,1.35,0],seg:9}),U(9,e=>n.cyl(.075,.075,.025,"#8f8470",{p:[0,.3+e*.28,0],seg:9})),n.cyl(.08,.06,.4,"#7fae4a",{p:[0,2.95,0],seg:9}),U(8,(e,i)=>{let s=[0,3.1,0];for(let r=1;r<=4;r++){let a=r/4,o=[Math.cos(i)*a*.75,3.1+Math.sin(a*2.5)*.32-a*a*.3,Math.sin(i)*a*.75];n.box(.2,.02,.26*(1.15-a*.7),r%2?"#4f9a3a":"#74b84a",{p:o.map((l,c)=>(l+s[c])/2),r:[0,-i,Math.atan2(o[1]-s[1],.1875)],sway0:.08+a*.1}),s=o}}),U(7,(e,i)=>n.ball(.055,"#e8a03a",{p:[Math.cos(i)*.12,2.68,Math.sin(i)*.12],det:1}))},{v:1});E("tree","baobab","C\xE2y bao b\xE1p",1,(n,t)=>{n.add(new Os([[.62,-.1],[.6,.3],[.56,.9],[.42,1.6],[.26,1.95],[0,2]].map(e=>new ct(...e)),16),"#a8876a",{top:"#c4a484"}),U(7,(e,i)=>{let s=Math.cos(i)*.75,r=Math.sin(i)*.75;n.bar([0,1.8,0],[s,2.35,r],.07,"#a8876a"),Sl(n,s,2.45,r,[.36,.18,.36],"#4f8a34","#a8cc55")})},{v:1});E("tree","ginkgo","C\xE2y b\u1EA1ch qu\u1EA3",.7,(n,t)=>Mi(n,1.1,"#d8a020","#ffe26a",!0,t+17));E("tree","snowpine","Th\xF4ng ph\u1EE7 tuy\u1EBFt",.7,(n,t)=>{n.cyl(.08,.12,.6,wi,{p:[0,.2,0],seg:8}),U(4,e=>{let i=.9-e*.2,s=.75+e*.55;n.add(Ft(i,.85,14),"#2c6350",{p:[0,s,0],sway0:.02*e}),n.add(Ft(i*.86,.62,14),"#f4f9ff",{p:[0,s+.15,0],sway0:.02*e})})},{v:1});E("tree","topiary","C\xE2y c\u1EAFt t\u1EC9a",.4,(n,t)=>{N(n,.5,.36,.5,tt(t,"#c9683c","#e8e0d4","#5f8fb8","#7a4a3a"),[0,.16,0]),t%2?U(3,e=>Sl(n,0,.58+e*.42,0,.34-e*.08,"#2f7030","#7cb84c")):U(5,e=>n.add(fe(.3-e*.055,.13-e*.015,8,16),"#2f7030",{p:[0,.5+e*.24,0],r:[Ct+.15,0,0],top:"#7cb84c"}))});E("tree","fern","D\u01B0\u01A1ng x\u1EC9",.4,(n,t)=>{U(10,(e,i)=>{let s=[0,.05,0];for(let r=1;r<=5;r++){let a=r/5,o=[Math.cos(i)*a*.55,.05+Math.sin(a*2.3)*.42-a*.12,Math.sin(i)*a*.55];n.box(.13,.015,.22*(1.1-a*.8),r%2?"#3f8a3a":"#6fb04a",{p:o.map((l,c)=>(l+s[c])/2),r:[0,-i,Math.atan2(o[1]-s[1],.11)],sway0:a*.06}),s=o}})},{v:1});E("tree","reeds","Lau s\u1EADy",.45,(n,t)=>{let e=Ht(t+2);U(20,()=>{let i=e()*6.28,s=Math.sqrt(e())*.4,r=.8+e()*.5,a=Math.cos(i)*s,o=Math.sin(i)*s;n.cyl(.01,.015,r+.4,"#7fa04a",{p:[a,r/2-.2,o],seg:4,sway:.14}),n.add(qt(.035,.16),t%2?"#e8d8b4":"#7a4f2c",{p:[a,r,o],sway0:.14})})},{water:!0,v:2});E("tree","pampas","C\u1ECF b\xF4ng lau",.5,(n,t)=>{let e=Ht(t+5);U(26,(i,s)=>n.add(Ft(.03,.7,4),"#9fae5a",{p:[Math.cos(s)*.18,.3,Math.sin(s)*.18],r:[Math.sin(s)*.5,0,-Math.cos(s)*.5],sway:.08})),U(8,(i,s)=>{let r=Math.cos(s)*.25*e(),a=Math.sin(s)*.25*e(),o=1.05+e()*.4;n.cyl(.012,.015,o,"#c9b77a",{p:[r,o/2,a],seg:4,sway:.12}),n.add(Q(.08,8,8),tt(t,"#fff3dc","#f5c8d2"),{p:[r,o+.1,a],s:[1,2.8,1],sway0:.13})})},{v:2});E("tree","logs","\u0110\u1ED1ng g\u1ED7",.55,(n,t)=>{for(let[e,i]of[[4,.14],[3,.37],[2,.6]])for(let s=0;s<e;s++){let r=(s-(e-1)/2)*.27;n.add(new te(.135,.135,1.05,12),"#7a5434",{p:[0,i,r],r:[0,0,Ct],var:.08});for(let a of[-1,1])n.add(new te(.11,.11,.01,12),"#e0bb88",{p:[a*.528,i,r],r:[0,0,Ct]})}},{v:1});E("garden","ringbed","B\u1ED3n hoa tr\xF2n",.8,(n,t)=>{n.cyl(.75,.78,.7,"#c3b8b4",{p:[0,-.1,0],seg:24}),n.cyl(.66,.66,.04,"#6b4731",{p:[0,.25,0],seg:24}),n.push([0,.24,0]),U(3,e=>U(6+e*6,(i,s)=>cu(n,Math.cos(s)*(.12+e*.22),Math.sin(s)*(.12+e*.22),.34-e*.08,Ni[(e+t)%5],{r:.065}))),n.pop()});E("garden","hydrangea","C\u1EA9m t\xFA c\u1EA7u",.45,(n,t)=>{Mi(n,.6,"#2f6a30","#5f9f3c",!1,t+3),U(9,(e,i)=>n.ball(.15,tt(t+e%2,"#7f9cf5","#b48cff","#ff9fc8","#8fd0ff","#d0a8ff"),{p:[e?Math.cos(i)*.36:0,.3+(e?e%3*.1:.28),e?Math.sin(i)*.36:0],det:1,var:.06}))});E("garden","flowerarch","C\u1ED5ng hoa",.8,(n,t)=>{let e=tt(t,"#ff7fa0","#ffffff","#b48cff","#ffb84a"),i=Ht(t+1);n.add(fe(.72,.05,6,24,ot),"#f6efe4",{p:[0,1.25,0]});for(let s of[-1,1])n.cyl(.05,.05,1.5,"#f6efe4",{p:[s*.72,.5,0],seg:7});U(54,s=>{let r=s/53,a,o;if(r<.28)a=-.72,o=r/.28*1.25;else if(r>.72)a=.72,o=(1-r)/.28*1.25;else{let l=ot*(1-(r-.28)/.44);a=Math.cos(l)*.72,o=1.25+Math.sin(l)*.72}n.ball(.09+i()*.05,s%3?e:"#5f9f3c",{p:[a+(i()-.5)*.12,o+(i()-.5)*.1,(i()-.5)*.22],det:1})})});E("garden","beehive","T\u1ED5 ong",.4,(n,t)=>{N(n,.6,.08,.6,Dt,[0,.3,0]);for(let e of[-.22,.22])for(let i of[-.22,.22])N(n,.06,.5,.06,Dt,[e,.05,i]);U(5,e=>n.add(fe(.24-Math.abs(e-1.4)*.045,.075,8,18),e%2?"#e8b03a":"#f0c455",{p:[0,.42+e*.11,0],r:[Ct,0,0]})),n.cyl(.2,.22,.5,"#d89a2a",{p:[0,.6,0],seg:16}),n.ball(.06,"#4a2f18",{p:[0,.5,.27],det:1}),U(4,(e,i)=>n.ball(.03,"#ffd23f",{p:[Math.cos(i+1)*.42,.65+e*.12,Math.sin(i+1)*.42],det:1}))},{v:1});E("garden","grape","Gi\xE0n nho",.9,(n,t)=>{let e=Ht(t+3),i=t%2?"#a8c84a":"#6b3f98";for(let s of[-.75,0,.75])N(n,.08,1.7,.08,Dt,[s,.5,0]);for(let s of[.7,1.2])n.bar([-.8,s,0],[.8,s,0],.015,"#8a8f9c");U(34,()=>n.add(Q(.15,7,5),"#5a9a3a",{p:[(e()-.5)*1.6,.6+e()*.75,(e()-.5)*.3],s:[1,.8,.35],r:[e(),e()*3,0],top:"#9ccc54"})),U(8,s=>{let r=(s-3.5)*.2,a=.62+s%2*.4;U(6,o=>n.ball(.045,i,{p:[r+(o%3-1)*.05,a-Math.floor(o/3)*.07,.17],det:1}))})},{v:2,line:1.6});E("garden","cabbage","Lu\u1ED1ng b\u1EAFp c\u1EA3i",1,(n,t)=>{jr(n,2.1,1.3);for(let e=0;e<5;e++)for(let i=0;i<3;i++){let s=(e-2)*.4,r=(i-1)*.4,a=t%2?"#8a4f98":"#8cc860";n.ball(.12,a,{p:[s,.25,r],det:2,top:t%2?"#c48ad0":"#d5f0a0"}),U(5,(o,l)=>n.add(Q(.12,7,5),t%2?"#6f8f7a":"#5fa848",{p:[s+Math.cos(l)*.1,.2,r+Math.sin(l)*.1],r:[Math.sin(l)*.6,0,-Math.cos(l)*.6],s:[1,.25,1]}))}},{v:2,oval:[1.25,.85]});E("garden","melon","Ru\u1ED9ng d\u01B0a h\u1EA5u",1,(n,t)=>{jr(n,2.1,1.3);let e=Ht(t+8);U(7,i=>{let s=(i%4-1.5)*.48,r=i<4?-.3:.3;n.add(Q(.17),"#3f8a3a",{p:[s,.3,r],s:[1.25,.95,1]}),U(4,(a,o)=>n.add(fe(.172,.014,4,18),"#a8d870",{p:[s,.3,r],r:[o/2,0,0],s:[1.25,1,1]})),U(3,()=>n.add(Q(.12,6,4),"#5fa848",{p:[s+(e()-.5)*.5,.2,r+(e()-.5)*.35],s:[1,.25,.8]}))}),n.push([.85,.2,.38],[0,0,.3]),n.add(new te(.17,.17,.06,16,1,!1,0,ot),"#ff5a5f",{r:[Ct,0,0]}),n.add(new te(.19,.19,.055,16,1,!1,0,ot),"#3f8a3a",{r:[Ct,0,0],p:[0,0,-.004]}),n.pop()},{v:1,oval:[1.25,.85]});E("garden","wheat","Ru\u1ED9ng l\xFAa m\xEC",1.1,(n,t)=>{n.add(oe(2.3,.7,1.5,.05),"#8a6238",{p:[0,-.25,0]});let e=Ht(t+4);for(let i=0;i<15;i++)for(let s=0;s<9;s++){let r=.5+e()*.12,a=(i-7)*.15,o=(s-4)*.16;n.cyl(.01,.014,r,"#d8b048",{p:[a,.1+r/2,o],seg:4,sway:.1}),n.add(qt(.028,.1),"#f2d060",{p:[a,.1+r,o],sway0:.1})}},{v:1,oval:[1.35,.9]});E("garden","barrow","Xe c\xFAt k\xEDt",.5,(n,t)=>{n.add(new te(.42,.26,.3,4,1),tt(t,ai,we,He,"#e8963a"),{p:[0,.42,0],r:[0,ot/4,0],s:[1.2,1,.85]}),Vi(n,.5,.16,0,.16,.08);for(let e of[-.2,.2])n.bar([.5,.18,e*.4],[-.75,.5,e],.025,Ae),n.bar([-.25,.38,e],[-.32,0,e],.022,Ae);U(9,(e,i)=>n.ball(.1,e%3?"#6b4731":"#7db548",{p:[Math.cos(i)*.2,.58,Math.sin(i)*.15],det:1}))});E("garden","gnome","Ch\xFA l\xF9n v\u01B0\u1EDDn",.25,(n,t)=>{n.add(qt(.15,.14),tt(t,He,we,ai,"#8a63d2"),{p:[0,.22,0]}),n.ball(.12,"#f5cba7",{p:[0,.48,.02],det:2}),n.add(Ft(.13,.26,12),"#ffffff",{p:[0,.36,.08],r:[ot,0,0]}),n.add(Ft(.15,.42,14),tt(t,we,ai,"#8a63d2","#ffb42e"),{p:[0,.74,0],r:[-.08,0,0]}),n.ball(.03,"#f0a888",{p:[0,.47,.14],det:1}),Ie(n,0,.51,.125,.045,.014);for(let e of[-1,1])n.add(Q(.07,8,5),wi,{p:[e*.08,.03,.06],s:[1,.6,1.4]})});E("garden","birdhouse","Nh\xE0 chim",.25,(n,t)=>{n.cyl(.035,.045,1.5,Dt,{p:[0,.6,0],seg:7}),N(n,.34,.36,.3,tt(t,"#fff0dc","#9fd0e8","#ffc4c9","#d5e6a8"),[0,1.45,0]);for(let e of[-1,1])N(n,.32,.04,.42,tt(t,we,He,"#d05a78",ai),[e*.11,1.71,0],{r:[0,0,-e*.7]});Un(n,.07,.02,"#3a2a20",[0,1.48,.15]),n.bar([0,1.36,.15],[0,1.36,.26],.014,Dt)});E("garden","trellis","Gi\xE0n b\u1EA7u",.9,(n,t)=>{for(let i of[-.7,.7])for(let s of[-.4,.4])n.cyl(.04,.05,1.7,"#b99a5a",{p:[i,.6,s],seg:6});for(let i=0;i<6;i++)n.bar([i*.28-.7,1.42,-.5],[i*.28-.7,1.42,.5],.02,"#c9aa6a");let e=Ht(t);U(30,()=>n.add(Q(.16,7,5),"#4f9a3a",{p:[(e()-.5)*1.6,1.48+e()*.06,(e()-.5)*1.05],s:[1,.3,1],top:"#9ccc54"})),U(6,i=>{let s=(i%3-1)*.45,r=i<3?-.22:.22,a=.24+e()*.14;n.add(qt(.07,a),t%2?"#d8a03a":"#a8d878",{p:[s,1.3-a/2,r]})})},{v:2});E("garden","strawberry","Ch\u1EADu d\xE2u t\xE2y",.5,(n,t)=>{N(n,.95,.3,.42,Ae,[0,.12,0]);let e=Ht(t+5);U(14,()=>n.add(Q(.1,7,5),"#4f9a3a",{p:[(e()-.5)*.85,.32+e()*.06,(e()-.5)*.35],s:[1,.4,1],r:[e(),0,e()],top:"#8fcc55"})),U(11,()=>n.add(Ft(.05,.1,8),"#e8303a",{p:[(e()-.5)*.85,.27+e()*.06,.2+e()*.06],r:[ot,0,0]})),U(4,()=>n.ball(.03,"#ffffff",{p:[(e()-.5)*.8,.42,(e()-.5)*.3],det:1}))},{v:1,line:1});var Jr=(n,t,e,i,s,r=.1)=>{Kn(n,t+.2,e+.2,"#9a94a0"),N(n,t,i,e,s,[0,r+i/2,0])};E("house","tubehouse","Nh\xE0 \u1ED1ng ph\u1ED1",1,(n,t)=>{Jr(n,1.15,1.8,3.2,tt(t,"#f5d98a","#a8d5c8","#f0b8a0","#c8d0ee")),N(n,.9,.72,.06,"#6b7a8a",[0,.5,.92]),U(5,e=>n.box(.86,.02,.02,"#94a4b4",{p:[0,.24+e*.13,.96]})),hf(n,1.15,.98,.9,tt(t,we,He,ai,"#e8963a"),6);for(let e of[1.7,2.6])Gn(n,-.22,e,.91,.28,.5),Gn(n,.25,e,.91,.28,.5),N(n,1.1,.06,.32,Mn,[0,e-.42,1.02]),U(7,i=>n.cyl(.012,.012,.24,de,{p:[i*.17-.51,e-.28,1.15],seg:4})),n.box(1.06,.02,.02,de,{p:[0,e-.16,1.15]});N(n,1.25,.1,1.9,Mn,[0,3.32,0]),N(n,.6,.5,.6,"#e8e0d4",[0,3.6,-.45]),n.cyl(.2,.2,.4,"#c8d2de",{p:[.3,3.62,.2],r:[0,0,Ct],seg:14})},{light:[0,1,1.6]});E("house","shop","Ti\u1EC7m t\u1EA1p h\xF3a",1.2,(n,t)=>{Jr(n,2,1.5,1.35,tt(t,Mn,"#ffe2b8","#e2eef5","#f5dfe4"));for(let i of[-.55,.55])n.box(.7,.7,.05,Sn,{p:[i,.62,.76],glow:1.8});Nn(n,0,.12,.76,.36,.82,Dt),hf(n,2.1,1.22,.74,tt(t,we,ai,He,"#d05a98"),10),N(n,1.5,.38,.12,tt(t,"#b8321f","#2f7a4a","#2f6fa0","#a8407a"),[0,1.66,.7]),U(5,i=>n.box(.16,.16,.03,"#fff3c8",{p:[i*.26-.52,1.66,.77],glow:2})),N(n,2.1,.08,1.6,"#c9beb8",[0,1.5,0]);let e=Ht(t);U(10,i=>n.ball(.06,Ni[i%5],{p:[(i%5-2)*.1-.6,.24+e()*.04,.98+(i>4?.1:0)],det:1})),N(n,.6,.16,.3,Ae,[-.6,.12,1.02])},{light:[0,.9,1.5]});E("house","cafe","Qu\xE1n c\xE0 ph\xEA",1.3,(n,t)=>{Jr(n,1.9,1.5,1.4,tt(t,"#6b4a3a","#3f5a4a","#8a5a6a","#4a5a7a")),n.box(1,.72,.05,Sn,{p:[.3,.72,.76],glow:2}),Nn(n,-.55,.12,.76,.4,.86,Mn),hf(n,1.9,1.28,.74,tt(t,"#c98a4a","#e8c06a","#ff9fb8","#9fd0e8"),9),N(n,2.05,.1,1.65,"#e8dccb",[0,1.55,0]),n.push([.45,1.95,.3]),n.cyl(.24,.17,.4,"#ffffff",{p:[0,0,0],seg:18}),n.cyl(.2,.2,.02,"#5b3a24",{p:[0,.2,0],seg:18}),n.add(fe(.12,.035,6,14),"#ffffff",{p:[.27,0,0]}),n.pop();for(let e of[.1,.75])n.cyl(.2,.2,.03,an,{p:[e,.42,1.25],seg:14}),n.cyl(.025,.025,.45,de,{p:[e,.2,1.25],seg:6}),n.cyl(.04,.035,.07,"#ffffff",{p:[e,.47,1.25],seg:8})},{light:[.2,.9,1.4],smoke:[.45,2.25,.3]});E("house","school","Tr\u01B0\u1EDDng h\u1ECDc",2,(n,t)=>{Jr(n,3.6,1.5,1.7,tt(t,"#f5d078","#f2e0c0","#e8b8a0","#c5dce8"));for(let e of[-1.45,-1,-.55,.55,1,1.45])for(let i of[.55,1.35])Gn(n,e,i,.76,.26,.38);N(n,.9,2.3,.4,Mn,[0,1.25,.68]),Nn(n,0,.12,.89,.5,.8,"#8a3526"),Un(n,.22,.04,"#fffdf5",[0,1.95,.89],{glow:1}),n.box(.02,.15,.02,"#2a2f45",{p:[0,2.01,.92]}),n.box(.11,.02,.02,"#2a2f45",{p:[.04,1.95,.92]}),n.add(new te(.35,.7,.35,4),Rn[t][0],{p:[0,2.55,.68],r:[0,ot/4,0],s:[1,1,.7]}),N(n,3.75,.12,1.65,Rn[t][1],[0,1.86,0]),n.cyl(.02,.025,1.1,Ml,{p:[0,3.1,.68],seg:6}),n.box(.36,.24,.02,"#e2382c",{p:[.19,3.5,.68]}),n.add(Ja(.075,.03,5,.01),"#ffde4a",{p:[.19,3.5,.69]})},{oval:[2,.95],light:[0,1,1.8]});E("house","clinic","Tr\u1EA1m y t\u1EBF",1.4,(n,t)=>{Jr(n,2.3,1.5,1.5,"#f6fafc"),N(n,2.4,.1,1.6,"#7fc4d8",[0,1.64,0]);for(let e of[-.8,.8])for(let i of[.55,1.2])Gn(n,e,i,.76,.34,.3);n.box(.7,.85,.05,qs,{p:[0,.55,.76],glow:1}),N(n,1,.08,.5,"#7fc4d8",[0,1.06,.95]),N(n,.56,.56,.1,"#ffffff",[0,1.98,.55]),n.box(.4,.13,.03,"#e2382c",{p:[0,1.98,.62],glow:1.5}),n.box(.13,.4,.03,"#e2382c",{p:[0,1.98,.62],glow:1.5})},{v:1,light:[0,.9,1.4]});E("house","church","Nh\xE0 th\u1EDD",1.5,(n,t)=>{Kn(n,1.9,2.6);let e=tt(t,"#fbf4ea","#e8c8a0","#d8d5dc","#f5dfe0");N(n,1.6,1.5,2.2,e,[0,.85,-.1]),n.push([0,0,-.1],[0,Ct,0]);let i=Di(n,2.2,1.6,.95,1.6,Rn[t][0],.14);rs(n,i,2.2,1.6,e),n.pop(),N(n,.8,3,.7,e,[0,1.6,1]),n.add(Ft(.62,1.35,4),Rn[t][0],{p:[0,3.75,1],r:[0,ot/4,0],top:Rn[t][1]}),n.box(.05,.42,.05,Me,{p:[0,4.6,1]}),n.box(.24,.05,.05,Me,{p:[0,4.66,1]}),Nn(n,0,.12,1.36,.44,.8),Un(n,.2,.04,"#ff9fc0",[0,1.75,1.36],{glow:2}),Un(n,.1,.05,"#8fd0ff",[0,1.75,1.36],{glow:2}),n.box(.34,.5,.05,"#4a3a34",{p:[0,2.6,1.34]}),n.ball(.12,Me,{p:[0,2.55,1.36],det:2});for(let s of[-1,1])for(let r of[-.85,-.3,.25])n.box(.04,.6,.24,tt(Math.round(r*9+9),"#8fd0ff","#ffc86a","#ff9fc0"),{p:[s*.81,.95,r],glow:2})},{oval:[1.45,1.1],light:[0,1.1,2.1]});E("house","onepillar","Ch\xF9a M\u1ED9t C\u1ED9t",1.1,(n,t)=>{n.cyl(.24,.28,1.5,"#b0a59c",{p:[0,.5,0],seg:14});for(let e of[0,1,2,3])n.push([0,0,0],[0,e*Ct+ot/4,0]),n.bar([.2,.7,0],[.85,1.25,0],.05,Dt),n.pop();N(n,1.5,.1,1.5,Ae,[0,1.3,0]),N(n,.95,.7,.95,"#a8432c",[0,1.7,0]);for(let e of[-.6,.6])for(let i of[-.6,.6])n.cyl(.04,.04,.75,"#7a2f1f",{p:[e,1.7,i],seg:7});for(let e=0;e<4;e++)n.push([0,0,0],[0,e*Ct,0]),n.box(.3,.4,.04,Sn,{p:[0,1.7,.48],glow:2.4}),n.bar([-.68,1.52,.68],[.68,1.52,.68],.022,Dt),n.pop();n.add(new te(.2,1.3,.62,4),"#8a3a26",{p:[0,2.35,0],r:[0,ot/4,0],top:"#c2633a"});for(let e=0;e<4;e++){let i=e*Ct+ot/4;n.add(Ft(.07,.3,6),"#c2633a",{p:[Math.cos(i)*1.3,2.13,Math.sin(i)*1.3],r:[0,-i,-.9]})}N(n,.5,.1,.1,Me,[0,2.7,0]),U(7,e=>N(n,.5,.07,.2,"#c3b8b4",[0,1.18-e*.19,.92+e*.19]))},{v:1,water:!0,light:[0,1.5,1.2]});E("house","rong","Nh\xE0 r\xF4ng",1.5,(n,t)=>{for(let i of[-.85,0,.85])for(let s of[-.5,.5])n.cyl(.07,.08,1.6,Dt,{p:[i,.2,s],seg:8});N(n,2.3,.1,1.5,an,[0,.95,.05]),N(n,1.8,.6,1.05,"#b98a52",[0,1.3,-.05]),Nn(n,0,1,.48,.36,.5);let e=on([[-1.15,0],[1.15,0],[.95,2.5],[-.95,2.5]],.06);for(let i of[-1,1])n.add(e,tt(t,"#b8934a","#a07a3a"),{p:[0,1.5,i*.85-.03],r:[-i*.32,0,0],top:"#dcc07a"});for(let i of[-1,1])n.add(on([[-.8,0],[.8,0],[0,2.35]],.05),"#a8803f",{p:[i*.98-.025,1.5,0],r:[0,Ct,0]});U(9,i=>n.add(Ft(.05,.22,4),"#e2563f",{p:[i*.24-.96,3.98,0]})),U(6,i=>N(n,.5,.06,.15,Ae,[0,.85-i*.16,.9+i*.13]))},{v:2,light:[0,1.2,1.3]});E("house","hut","L\u1EC1u tranh",.9,(n,t)=>{Kn(n,1.4,1.3,"#a08a6a"),N(n,1.2,.8,1.1,tt(t,"#d8b478","#c9a068"),[0,.5,0]),U(7,e=>n.box(.02,.8,.02,"#8a6238",{p:[e*.18-.54,.5,.56]})),n.add(Ft(1.15,1.05,16),"#b08a40",{p:[0,1.38,0],top:"#e8cc80",var:.05}),n.add(Ft(1.22,.4,16),"#a07a34",{p:[0,1.02,0],top:"#d0ac5a"}),Nn(n,0,.1,.56,.36,.66)},{v:2,light:[0,.8,1.2]});E("house","villa","Bi\u1EC7t th\u1EF1 hi\u1EC7n \u0111\u1EA1i",1.8,(n,t)=>{Kn(n,3.1,2.1,"#b8b4b8"),N(n,2,1.1,1.7,"#f4f1ec",[-.45,.65,0]),N(n,2.3,1,1.4,tt(t,"#8a5a3c","#4a5a6a","#c9beb0","#6a7a5a"),[.3,1.75,-.1]),n.box(1.3,.85,.05,Sn,{p:[-.45,.62,.86],glow:1.8}),n.box(1.5,.62,.05,Sn,{p:[.4,1.78,.61],glow:1.8});for(let e of[-.05,.85])n.box(.03,.64,.07,"#f4f1ec",{p:[e,1.78,.62]});N(n,2.5,.1,1.65,"#f4f1ec",[.3,2.3,-.05]);for(let e of[-.5,.5])n.cyl(.04,.04,1.2,"#f4f1ec",{p:[1.3,.65,e],seg:8});N(n,1,.5,.2,"#6fae3c",[1,.3,.85],{q:.1}),U(3,e=>n.box(.6,.02,.3,"#2f4a7a",{p:[e*.65-.35,2.4,-.1],r:[-.25,0,0]}))},{oval:[1.7,1.1],light:[0,1,1.7]});E("house","flats","Chung c\u01B0",1.4,(n,t)=>{Jr(n,2,1.6,4.4,tt(t,"#f0c8a0","#b8d5e0","#f2e4c8","#d0c8e0")),cf(n,2,1.6,.95,7,4);for(let e=0;e<7;e++)N(n,2.06,.04,1.66,"#ffffff",[0,.68+e*.52,0]);N(n,2.15,.12,1.75,Mn,[0,4.54,0]),n.box(.6,.5,.06,qs,{p:[0,.38,.81],glow:1.5}),N(n,.9,.07,.4,tt(t,we,He,ai,"#8a63d2"),[0,.68,.95]),n.cyl(.24,.24,.5,"#c8d2de",{p:[-.5,4.85,-.2],seg:14}),n.cyl(.015,.015,.8,de,{p:[.6,5,.1],seg:5})});E("house","sky","T\xF2a nh\xE0 cao t\u1EA7ng",1.3,(n,t)=>{let e=tt(t,"#5f8fb8","#4a5f8a","#7a8a9a","#5aa098");Kn(n,2,2,"#9a94a0"),N(n,1.8,1.2,1.8,e,[0,.7,0]),N(n,1.45,3.4,1.45,e,[0,3,0],{top:"#cfe6f2"}),N(n,1,1.1,1,e,[0,5.2,0],{top:"#e8f6ff"}),cf(n,1.8,1.8,.5,2,5,{w:.22,h:.3}),cf(n,1.45,1.45,1.7,7,4,{w:.24,h:.32,s:.44}),cf(n,1,1,5,2,3,{w:.2,h:.3,s:.44}),n.cyl(.02,.05,1.1,"#d5dce8",{p:[0,6.3,0],seg:6}),n.ball(.06,"#ff5a4d",{p:[0,6.88,0],det:1,glow:6})});E("house","factory","Nh\xE0 x\u01B0\u1EDFng",1.7,(n,t)=>{Jr(n,2.6,1.7,1.3,tt(t,"#b87a5a","#8a96a4","#c9b088")),U(3,e=>n.add(on([[-.43,0],[.43,0],[-.43,.5]],1.7),"#7a6f78",{p:[e*.86-.86,1.4,-.85]})),U(4,e=>Gn(n,e*.6-.9,.8,.86,.36,.36)),n.box(.6,.6,.06,"#6b7a8a",{p:[.9,.4,.87]});for(let[e,i]of[[-1,2.6],[-.6,2.2]])n.cyl(.13,.17,i,"#c9b8b0",{p:[e,i/2+.3,-.6],seg:12}),n.cyl(.14,.14,.14,we,{p:[e,i+.1,-.6],seg:12})},{v:3,oval:[1.5,1],light:[0,1,1.6],smoke:[-1,3,-.6]});E("house","silo","Th\xE1p ch\u1EE9a th\xF3c",.7,(n,t)=>{ws(n,.62),n.cyl(.55,.55,2.3,tt(t,"#c8ced8","#b8402f"),{p:[0,1.2,0],seg:22,top:"#eef2f6"}),U(5,e=>n.add(fe(.555,.02,5,26),"#8a94a4",{p:[0,.4+e*.45,0],r:[Ct,0,0]})),n.add(Ys(.57),tt(t,"#8a94a4","#f4f1ec"),{p:[0,2.34,0],s:[1,.8,1]}),U(9,e=>n.bar([-.1,.25+e*.24,.58],[.1,.25+e*.24,.58],.014,de))},{v:2});E("house","watertower","Th\xE1p n\u01B0\u1EDBc",.8,(n,t)=>{U(4,(e,i)=>n.bar([Math.cos(i+.785)*.62,-.1,Math.sin(i+.785)*.62],[Math.cos(i+.785)*.42,2.1,Math.sin(i+.785)*.42],.05,Dt));for(let e of[.7,1.4])U(4,(i,s)=>{let r=.6-e*.09,a=s+.785,o=a+Ct;n.bar([Math.cos(a)*r,e,Math.sin(a)*r],[Math.cos(o)*r,e,Math.sin(o)*r],.025,Ae)});n.cyl(.62,.62,.08,Dt,{p:[0,2.12,0],seg:20}),n.cyl(.55,.55,.95,tt(t,"#b98253","#8fb8cc"),{p:[0,2.62,0],seg:20});for(let e of[2.35,2.85])n.add(fe(.56,.02,5,26),de,{p:[0,e,0],r:[Ct,0,0]});n.add(Ft(.68,.5,20),tt(t,"#7d4a3e",He),{p:[0,3.34,0]})},{v:2});E("house","observatory","\u0110\xE0i thi\xEAn v\u0103n",1.1,(n,t)=>{ws(n,1.05),n.cyl(.95,1,1.1,"#f4f1ec",{p:[0,.65,0],seg:28}),n.add(Ys(.98,28,14),tt(t,"#5f7fa8","#8a9aa8"),{p:[0,1.2,0],top:"#d5e2ee"}),n.push([0,1.2,0],[-.75,.3,0]),n.box(.34,.1,.95,"#1d2740",{p:[0,.72,.3],r:[.35,0,0]}),n.pop(),n.push([.22,1.85,.62],[.85,.3,0]),n.add(new te(.13,.16,.8,16),"#ffffff",{}),n.add(new te(.15,.15,.08,16),Me,{p:[0,.4,0]}),n.pop(),Nn(n,0,.12,.96,.4,.72,"#4a6a8a")},{v:2,light:[0,1,1.5]});E("house","watch","Ch\xF2i canh",.8,(n,t)=>{for(let e of[-.45,.45])for(let i of[-.45,.45])n.bar([e*1.25,-.1,i*1.25],[e,2,i],.055,Dt);for(let e of[-1,1])n.bar([-.52,.4,e*.52],[.48,1.6,e*.47],.03,Ae),n.bar([e*.52,.4,-.52],[e*.47,1.6,.48],.03,Ae);N(n,1.25,.1,1.25,an,[0,2.03,0]);for(let e=0;e<4;e++)n.push([0,0,0],[0,e*Ct,0]),N(n,1.2,.36,.06,Ae,[0,2.26,.58]),n.pop();for(let e of[-.55,.55])for(let i of[-.55,.55])N(n,.07,1,.07,Dt,[e,2.55,i]);n.add(Ft(1.05,.6,4),tt(t,"#b8934a",Rn[0][0],Rn[1][0]),{p:[0,3.33,0],r:[0,ot/4,0]}),U(9,e=>n.bar([-.16,.1+e*.21,.72-e*.012],[.16,.1+e*.21,.72-e*.012],.02,an))},{v:3});E("house","minilight","H\u1EA3i \u0111\u0103ng nh\u1ECF",.7,(n,t)=>{let e=tt(t,"#d8382f",He,"#2f8a6a","#e8963a");ws(n,.6,"#a59a9c"),U(4,i=>n.cyl(.44-i*.05,.49-i*.05,.58,i%2?"#fbf6ef":e,{p:[0,.44+i*.58,0],seg:22})),n.cyl(.46,.4,.08,de,{p:[0,2.52,0],seg:22}),n.cyl(.19,.19,.36,"#ffd27a",{p:[0,2.75,0],seg:14,glow:6}),U(6,(i,s)=>n.cyl(.018,.018,.36,de,{p:[Math.cos(s)*.24,2.75,Math.sin(s)*.24],seg:5})),n.add(Ys(.32),e,{p:[0,2.93,0]}),n.ball(.05,Me,{p:[0,3.28,0],det:1}),Nn(n,0,.12,.47,.28,.5)},{water:!0,light:[0,2.75,.4]});E("house","doghouse","Chu\u1ED3ng ch\xF3",.45,(n,t)=>{N(n,.7,.5,.75,tt(t,"#d8a45c","#e8e0d4","#8fb8cc","#c98a7a"),[0,.26,0]),n.push([0,0,0],[0,Ct,0]);let e=Di(n,.75,.7,.35,.5,Rn[t][0],.1);rs(n,e,.75,.5,tt(t,"#d8a45c","#e8e0d4","#8fb8cc","#c98a7a")),n.pop(),n.box(.3,.3,.02,"#2a1f1a",{p:[0,.2,.38]}),Un(n,.15,.02,"#2a1f1a",[0,.35,.38]),n.cyl(.12,.1,.08,we,{p:[.5,.04,.45],seg:12})});E("house","coop","Chu\u1ED3ng g\xE0",.8,(n,t)=>{for(let i of[-.55,.55])for(let s of[-.35,.35])N(n,.07,.6,.07,Dt,[i,.15,s]);N(n,1.25,.62,.85,tt(t,"#c9683c","#8fae5a"),[0,.72,0]);let e=Di(n,1.25,.85,.42,1.03,"#6a5a50",.14);rs(n,e,1.25,1.03,tt(t,"#c9683c","#8fae5a")),n.box(.26,.34,.03,"#2a1f1a",{p:[-.3,.66,.43]}),Gn(n,.3,.76,.43,.28,.24),n.box(.26,.03,.75,an,{p:[-.3,.26,.74],r:[.72,0,0]}),U(5,i=>n.box(.26,.03,.03,Dt,{p:[-.3,.42-i*.1,.6+i*.1]}))},{v:2});E("house","stable","Chu\u1ED3ng ng\u1EF1a",1.5,(n,t)=>{Kn(n,2.6,1.5),N(n,2.5,1.2,.1,Ae,[0,.7,-.6]);for(let e of[-1.2,0,1.2])N(n,.1,1.2,1.25,Ae,[e,.7,0]);for(let e of[-.6,.6])N(n,1.1,.55,.07,Dt,[e,.4,.58]),n.bar([e-.5,.2,.63],[e+.5,.62,.63],.03,Mn,{square:!0});n.add(oe(2.9,.1,1.9,.03),Rn[t][0],{p:[0,1.5,.05],r:[.22,0,0]}),n.add(new te(.25,.25,.5,14),"#e0b54c",{p:[.6,.3,-.2],r:[0,0,Ct]})},{oval:[1.5,.9]});E("house","yurt","L\u1EC1u M\xF4ng C\u1ED5",1.1,(n,t)=>{let e=tt(t,we,He,ai,"#e8963a");ws(n,1.02,"#b8a888"),n.cyl(.98,.98,.95,"#fbf4e4",{p:[0,.58,0],seg:26});for(let i of[.3,.92])n.add(fe(.985,.03,5,32),e,{p:[0,i,0],r:[Ct,0,0]});n.add(new te(.2,1.1,.6,26),"#f0e4cc",{p:[0,1.34,0],top:"#fffaf0"}),n.cyl(.2,.22,.12,e,{p:[0,1.68,0],seg:16}),Nn(n,0,.12,.96,.42,.7,e)},{light:[0,.9,1.5],smoke:[0,1.9,0]});E("house","wizard","Th\xE1p ph\xF9 th\u1EE7y",1,(n,t)=>{ws(n,.85,"#7a7488"),n.cyl(.6,.75,2.6,"#9a92a8",{p:[0,1.35,0],seg:18,var:.05}),n.cyl(.85,.6,.35,"#8a7f98",{p:[0,2.8,0],seg:18}),n.cyl(.85,.85,.7,"#b0a8bc",{p:[0,3.3,0],seg:18});let e=tt(t,"#5a3fa0","#2f5f9a","#8a2f5a","#2f7a6a");n.push([0,3.6,0],[0,0,.06]),n.add(Ft(1.1,1.7,18),e,{p:[0,.85,0],top:"#c0a8f0"}),n.ball(.1,Me,{p:[0,1.75,0],det:2,glow:4}),n.pop(),U(5,(i,s)=>n.box(.2,.34,.05,"#c9a0ff",{p:[Math.sin(s)*.85,3.3,Math.cos(s)*.85],r:[0,s,0],glow:3})),Gn(n,.3,1.7,.62,.2,.34,.4),Nn(n,0,.12,.72,.4,.76,e)},{light:[0,3.3,1.2]});E("house","temple","\u0110\u1EC1n th\u1EDD c\u1ED5",1.6,(n,t)=>{U(3,i=>N(n,2.8-i*.2,.16,2-i*.2,"#ddd2c4",[0,.02+i*.14,0])),n.add(oe(2.6,.8,1.8,.03),"#c9bdae",{p:[0,-.3,0]});for(let i of[-1,-.5,0,.5,1])for(let s of[-.6,.6])n.cyl(.1,.12,1.4,"#f4ece0",{p:[i,1.08,s],seg:12}),N(n,.28,.08,.28,"#e8dccb",[i,1.8,s]);N(n,2.5,.18,1.65,"#ece0d0",[0,1.92,0]),n.push([0,0,0],[0,Ct,0]);let e=on([[-1.28,0],[1.28,0],[0,.62]],1.65);n.pop(),n.add(e,"#ddd0be",{p:[0,2,-.825],top:"#f8f0e4"}),N(n,1.6,1.2,.8,"#d5c8b8",[0,1,0])},{v:1,oval:[1.6,1.1],light:[0,1,1.4]});E("house","container","Nh\xE0 container",1.2,(n,t)=>{let e=tt(t,"#e8963a",He,ai,"#c94b5a"),i=tt(t,"#4a8ab0","#e8b03a","#e0e0e0","#5a6a8a");Kn(n,2.2,1.1),N(n,2.1,.85,.95,e,[0,.58,0]),n.push([.25,1.46,0],[0,.35,0]),N(n,2.1,.85,.95,i,[0,0,0]),U(9,s=>n.box(.04,.75,.02,i,{p:[s*.22-.9,0,.485]})),n.box(.8,.5,.04,Sn,{p:[-.2,0,.49],glow:2}),n.pop(),n.box(.9,.5,.04,Sn,{p:[.4,.6,.49],glow:2}),Nn(n,-.6,.18,.48,.36,.68,Mn)},{light:[0,.9,1.3]});E("house","bungalow","Bungalow tr\xEAn n\u01B0\u1EDBc",1.3,(n,t)=>{for(let e of[-.85,.85])for(let i of[-.8,.8])n.cyl(.07,.08,2.6,Dt,{p:[e,-.7,i],seg:8});N(n,2.1,.1,2,an,[0,.55,0]),N(n,1.5,.85,1.2,"#e8cfa0",[0,1.02,-.25]),n.add(Ft(1.35,.95,4),"#b08a40",{p:[0,1.9,-.25],r:[0,ot/4,0],top:"#e8cc80"}),Nn(n,-.3,.6,.36,.4,.7),Gn(n,.35,1.05,.36,.4,.4);for(let e of[-1,1])n.bar([e,.85,.95],[e,.85,-.95],.025,Ae);n.bar([-1,.85,.95],[.3,.85,.95],.025,Ae);for(let e of[-1,-.35,.3])N(n,.06,.35,.06,Dt,[e,.72,.95]);U(4,e=>N(n,.5,.05,.14,Ae,[.65,.42-e*.18,1.08+e*.12]))},{water:!0,v:1,light:[0,1,1.2]});var bl=(n,t,e,i)=>{for(let s of[-1,1])n.ball(.055,"#fff0b8",{p:[t,e,s*i],det:1,glow:5}),n.ball(.05,"#ff4a3a",{p:[-t,e,s*i],det:1,glow:3})};function hu(n,t,e={}){let{l:i=1.5,w:s=.74,cab:r=.82,cx:a=-.08,ch:o=.3}=e;N(n,i,.28,s,t,[0,.34,0],{q:.11}),N(n,r,o,s*.86,qs,[a,.34+.14+o/2,0],{q:.1}),N(n,r*.82,.07,s*.8,t,[a,.5+o,0],{q:.03});for(let l of[-i*.31,i*.31])for(let c of[-1,1])Vi(n,l,.18,c*s*.48);bl(n,i/2-.01,.36,s*.32)}E("city","car","\xD4 t\xF4",.7,(n,t)=>hu(n,tt(t,"#e2463a","#3f8fc4","#ffd23f","#f4f1ec")),{oval:[.8,.4]});E("city","taxi","Taxi",.7,(n,t)=>{hu(n,tt(t,"#ffce2e","#2fa86a")),N(n,.26,.1,.16,"#fff6c8",[-.08,.92,0],{glow:4}),U(8,e=>n.box(.08,.06,.76,e%2?"#22242e":"#ffffff",{p:[e*.08-.28,.36,0]}))},{v:2,oval:[.8,.4]});E("city","police","Xe c\u1EA3nh s\xE1t",.7,(n,t)=>{hu(n,"#f4f6fa"),n.box(.7,.16,.76,"#2f5fb0",{p:[0,.34,0]}),n.box(.12,.09,.22,"#ff3a3a",{p:[-.08,.92,.13],glow:6}),n.box(.12,.09,.22,"#3a7aff",{p:[-.08,.92,-.13],glow:6})},{v:1,oval:[.8,.4]});E("city","truck","Xe t\u1EA3i",.9,(n,t)=>{N(n,2.1,.16,.72,de,[0,.28,0]),N(n,1.35,.85,.82,tt(t,Mn,"#8fc0d8","#e8b87a","#a8cc8a"),[-.35,.78,0]),N(n,.55,.66,.78,tt(t,He,we,ai,"#e8963a"),[.72,.64,0],{q:.1}),n.box(.05,.28,.62,qs,{p:[.99,.78,0]});for(let e of[-.75,-.4,.7])for(let i of[-1,1])Vi(n,e,.19,i*.36,.18);bl(n,1,.42,.28)},{oval:[1.1,.45]});E("city","bus","Xe bu\xFDt",1,(n,t)=>{let e=tt(t,"#ffb42e",we,He,ai);N(n,2.5,.95,.82,e,[0,.72,0],{q:.1});for(let i of[-1,1])U(5,s=>n.box(.36,.34,.03,"#ffe2a0",{p:[s*.44-.88,.88,i*.41],glow:1.8}));n.box(.03,.42,.66,qs,{p:[1.25,.85,0]}),n.box(2.42,.06,.84,Mn,{p:[0,.56,0]});for(let i of[-.8,.8])for(let s of[-1,1])Vi(n,i,.2,s*.38,.2);bl(n,1.24,.42,.3)},{oval:[1.3,.5]});E("city","firetruck","Xe c\u1EE9u h\u1ECFa",1,(n,t)=>{N(n,2.3,.6,.8,"#d8322c",[0,.58,0],{q:.07}),N(n,.6,.45,.78,"#d8322c",[.8,.98,0],{q:.08}),n.box(.05,.26,.62,qs,{p:[1.1,1,0]}),n.box(2.32,.08,.82,"#ffffff",{p:[0,.5,0]}),n.push([-.3,1.05,0],[0,0,.1]);for(let e of[-.13,.13])n.bar([-.95,0,e],[.95,0,e],.025,"#e8ecf2");U(9,e=>n.bar([e*.21-.84,0,-.13],[e*.21-.84,0,.13],.016,"#e8ecf2")),n.pop(),n.box(.12,.1,.5,"#3a7aff",{p:[.75,1.25,0],glow:6});for(let e of[-.7,-.3,.75])for(let i of[-1,1])Vi(n,e,.2,i*.37,.2);bl(n,1.13,.44,.3)},{v:1,oval:[1.2,.5]});E("city","moto","Xe m\xE1y",.45,(n,t)=>{let e=tt(t,we,He,"#ffb42e","#2f3a4a");for(let i of[-.36,.36])Vi(n,i,.17,0,.17,.08);N(n,.5,.16,.18,e,[-.12,.36,0],{q:.07}),N(n,.46,.07,.18,"#2a2f3d",[-.18,.48,0],{q:.03}),n.bar([.36,.2,0],[.24,.68,0],.03,e),n.bar([.24,.68,-.17],[.24,.68,.17],.02,"#2a2f3d"),N(n,.1,.3,.22,e,[.24,.42,0],{q:.04}),n.ball(.06,"#fff0b8",{p:[.31,.6,0],det:1,glow:5}),n.box(.2,.04,.18,"#2a2f3d",{p:[.08,.22,0]})},{oval:[.55,.2]});E("city","bike","Xe \u0111\u1EA1p",.45,(n,t)=>{let e=tt(t,"#2f8a6a",we,He,"#d05a98");for(let i of[-.34,.34])n.add(fe(.2,.022,6,22),um,{p:[i,.22,0]}),U(6,(s,r)=>n.bar([i,.22,0],[i+Math.cos(r)*.19,.22+Math.sin(r)*.19,0],.005,"#c8ced8",{seg:4}));for(let[i,s]of[[[-.34,.22,0],[-.12,.5,0]],[[-.12,.5,0],[.2,.48,0]],[[.2,.48,0],[0,.2,0]],[[0,.2,0],[-.12,.5,0]],[[0,.2,0],[-.34,.22,0]],[[.34,.22,0],[.18,.62,0]]])n.bar(i,s,.018,e);n.bar([.18,.62,-.13],[.18,.62,.13],.014,de),N(n,.18,.05,.1,"#3a2a20",[-.13,.55,0]),N(n,.18,.13,.2,"#c98f4a",[.34,.55,0]),U(4,i=>n.ball(.045,Ni[(i+t)%5],{p:[.3+i%2*.08,.64,i<2?-.05:.05],det:1}))},{oval:[.55,.2]});E("city","cyclo","X\xEDch l\xF4",.6,(n,t)=>{let e=tt(t,"#c23a2b","#2f6fa0","#2f7a4a","#d8962a");for(let i of[-.3,.3])Vi(n,.35,.22,i,.22,.05);Vi(n,-.6,.22,0,.22,.05),N(n,.5,.1,.55,e,[.3,.4,0]),N(n,.1,.45,.55,e,[.05,.62,0],{q:.04}),n.box(.45,.05,.5,"#ffd98a",{p:[.32,.47,0]}),U(6,i=>{let s=ot*.98-i*.34;n.box(.17,.035,.58,i%2?Mn:e,{p:[.38+Math.cos(s)*.38,.84+Math.sin(s)*.34,0],r:[0,0,s+Ct]})}),n.bar([.05,.35,0],[-.6,.24,0],.025,de),n.bar([-.4,.28,0],[-.42,.72,0],.022,de),N(n,.18,.05,.12,"#3a2a20",[-.42,.75,0])},{oval:[.7,.35]});E("city","tractor","M\xE1y c\xE0y",.8,(n,t)=>{let e=tt(t,"#d8382f","#3f8a3a",He,"#e8a02e");N(n,.85,.34,.42,e,[.32,.55,0],{q:.08}),N(n,.5,.3,.5,e,[-.32,.5,0]);for(let i of[-.52,-.1])for(let s of[-.22,.22])n.cyl(.02,.02,.6,de,{p:[i,.92,s],seg:5});N(n,.62,.06,.62,e,[-.3,1.24,0]);for(let i of[-1,1])Vi(n,-.35,.36,i*.38,.36,.18),Vi(n,.52,.2,i*.28,.2,.12);n.cyl(.03,.03,.4,de,{p:[.5,.9,.1],seg:7}),bl(n,.74,.55,.14)},{oval:[.85,.5],smoke:[.5,1.2,.1]});E("city","train","\u0110\u1EA7u t\xE0u h\u1ECFa",.9,(n,t)=>{let e=tt(t,"#2f3a52","#a82f2a","#2f6a4a","#3a5f9a");N(n,1.8,.16,.62,de,[0,.3,0]),n.add(new te(.3,.3,1.1,20),e,{p:[.3,.68,0],r:[0,0,Ct]});for(let i of[0,.4,.8])n.add(fe(.305,.02,5,22),Me,{p:[i,.68,0],r:[0,Ct,0]});N(n,.62,.85,.7,e,[-.55,.82,0]),N(n,.75,.08,.82,"#22283a",[-.55,1.28,0]);for(let i of[-1,1]){n.box(.3,.28,.03,Sn,{p:[-.55,.98,i*.35],glow:2.6});for(let s of[-.6,-.15,.3,.68])Un(n,s<0?.2:.16,.06,"#c23a2b",[s,s<0?.22:.18,i*.32])}n.cyl(.13,.09,.36,"#22283a",{p:[.65,1.12,0],seg:14}),n.ball(.1,Me,{p:[.2,1,0],det:2}),n.add(Ft(.3,.35,4),we,{p:[1,.2,0],r:[0,0,-Ct],s:[.6,1,1]}),n.ball(.09,"#fff0b8",{p:[.88,.8,0],det:1,glow:6})},{oval:[1.05,.45],smoke:[.65,1.4,0]});E("city","wagon","Toa t\xE0u",.9,(n,t)=>{let e=tt(t,"#c94b35","#3f7fb5","#4f9070","#e8a83a");N(n,1.7,.14,.6,de,[0,.3,0]),N(n,1.6,.72,.72,e,[0,.74,0],{q:.06}),N(n,1.7,.09,.8,Mn,[0,1.13,0]);for(let i of[-1,1]){U(4,s=>n.box(.26,.28,.03,Sn,{p:[s*.37-.55,.85,i*.36],glow:2.4}));for(let s of[-.55,-.2,.2,.55])Un(n,.15,.06,"#6a7284",[s,.17,i*.3])}n.bar([.85,.3,0],[1.05,.3,0],.035,de)},{oval:[.95,.42]});E("city","foodtruck","Xe \u0111\u1ED3 \u0103n",.8,(n,t)=>{let e=tt(t,"#ff9f4a","#7fc4b8","#ff9fb8","#ffd23f");N(n,1.8,.95,.82,e,[0,.78,0],{q:.1}),n.box(1,.42,.04,Sn,{p:[-.2,.95,.41],glow:2.4}),N(n,1.1,.05,.24,an,[-.2,.72,.52]),hf(n,1.1,1.2,.38,we,7),n.box(.04,.36,.62,qs,{p:[.9,.9,0]});for(let i of[-.55,.55])for(let s of[-1,1])Vi(n,i,.2,s*.37,.2);n.push([-.1,1.42,0],[0,0,.2]),n.add(qt(.1,.4),"#d8964a",{r:[0,0,Ct]}),n.add(qt(.07,.5),"#c23a2b",{p:[0,.06,0],r:[0,0,Ct]}),n.pop()},{oval:[.95,.45],light:[-.2,.9,1]});E("city","heli","Tr\u1EF1c th\u0103ng",.9,(n,t)=>{let e=tt(t,we,He,"#ffb42e","#3f7a4a");n.add(Q(.42),e,{p:[.1,.62,0],s:[1.35,1,1]}),n.add(Q(.36),qs,{p:[.36,.68,0],s:[1,.85,.95]}),n.bar([-.3,.7,0],[-1.25,.85,0],.08,e),N(n,.2,.34,.04,e,[-1.25,.98,0]);for(let i of[-1,1]){n.bar([-.4,.08,i*.34],[.65,.08,i*.34],.03,de);for(let s of[-.15,.35])n.bar([s,.1,i*.34],[s,.4,i*.2],.022,de)}n.cyl(.04,.05,.22,de,{p:[.05,1.12,0],seg:8})},{oval:[1.1,.5],part:{off:[.05,1.22,0],ax:"y",sp:9,f:n=>{for(let t of[0,1])n.push([0,0,0],[0,t*Ct,0]),n.box(2.3,.025,.12,"#4a5368"),n.pop();n.cyl(.07,.07,.07,de,{})}}});E("city","plane","M\xE1y bay c\xE1nh qu\u1EA1t",1,(n,t)=>{let e=tt(t,"#e2463a","#ffb42e",He,"#4fb08a");n.add(qt(.24,1.2),e,{r:[0,0,Ct],s:[1,1,1]}),N(n,.46,.05,2.5,Mn,[.15,.28,0]),N(n,.46,.05,2.3,Mn,[.15,-.18,0]);for(let i of[-.9,-.4,.4,.9])n.cyl(.015,.015,.46,Dt,{p:[.15,.05,i],seg:5});N(n,.28,.04,.8,Mn,[-.78,.08,0]),N(n,.28,.36,.04,e,[-.8,.28,0]),n.ball(.13,"#4a3a2c",{p:[-.15,.3,0],det:2});for(let i of[-1,1])Vi(n,.3,-.42,i*.26,.1,.06)},{float:.2,lift:2.4,water:!0,oval:[1,1],part:{off:[.92,0,0],ax:"x",sp:12,f:n=>{n.box(.03,.95,.1,Dt),n.ball(.07,Me,{det:1})}}});E("city","kayak","Thuy\u1EC1n kayak",.7,(n,t)=>{let e=tt(t,"#ff8a2a",we,"#2fa8c0","#8cc04a");n.add(Q(1,20,10),e,{p:[0,.08,0],s:[1.05,.16,.24]}),n.add(Q(.2,12,8),"#2a2f3d",{p:[0,.2,0],s:[1.3,.4,.7]}),n.bar([-.1,.4,-.6],[.1,.4,.6],.018,an);for(let i of[-1,1])n.add(Q(.1,8,6),e,{p:[i*.11,.4,i*.66],s:[.6,.15,1.3]})},{water:!0,bob:!0,oval:[1.05,.35]});E("city","basket","Thuy\u1EC1n th\xFAng",.55,(n,t)=>{n.add(new dn(.5,22,10,0,ot*2,Ct,Ct),"#9a6f3a",{p:[0,.32,0],s:[1,.75,1],top:"#c9984f"}),n.add(fe(.5,.045,7,26),"#d8a85c",{p:[0,.32,0],r:[Ct,0,0]}),n.cyl(.46,.4,.02,"#7a5428",{p:[0,.16,0],seg:20}),n.bar([.1,.25,0],[.75,.55,.1],.022,Ae),n.add(Q(.09,8,6),Ae,{p:[.8,.57,.11],s:[1.2,.2,.7]})},{v:1,water:!0,bob:!0});E("city","yacht","Du thuy\u1EC1n",1.4,(n,t)=>{let e=tt(t,"#ffffff","#2f4a7a"),i=(s,r)=>{let a=new Tn;return a.moveTo(-1.5,-.5*s),a.lineTo(.35,-.52*s),a.quadraticCurveTo(1.15,-.42*s,1.6*s,0),a.quadraticCurveTo(1.15,.42*s,.35,.52*s),a.lineTo(-1.5,.5*s),new In(a,{depth:r,bevelEnabled:!1,curveSegments:10})};n.add(i(.9,.45),e,{p:[0,-.12,0],r:[-Ct,0,0]}),n.add(i(1,.2),e,{p:[0,.3,0],r:[-Ct,0,0]}),n.add(i(.95,.03),an,{p:[0,.49,0],r:[-Ct,0,0]}),n.add(i(1.008,.05),t?Me:"#3f8fc4",{p:[0,.36,0],r:[-Ct,0,0]}),N(n,1.3,.42,.72,"#fdfdfd",[-.35,.8,0],{q:.1}),n.box(1,.18,.74,"#3a5a7a",{p:[-.3,.84,0],glow:.6}),N(n,.8,.06,.7,"#fdfdfd",[-.5,1.24,0]);for(let s of[-.8,-.2])for(let r of[-.28,.28])n.cyl(.018,.018,.28,Ml,{p:[s,1.1,r],seg:5});n.box(.3,.2,.015,we,{p:[-1.5,.95,0]}),n.cyl(.012,.012,.6,Ml,{p:[-1.36,.8,0],seg:5})},{v:2,water:!0,land:!1,bob:!0,oval:[1.6,.55]});E("city","raft","B\xE8 g\u1ED7",.7,(n,t)=>{U(6,e=>n.add(new te(.11,.11,1.5,9),e%2?"#a8713f":"#8f5c33",{p:[0,.08,e*.2-.5],r:[0,0,Ct]}));for(let e of[-.5,.5])n.bar([e,.2,-.6],[e,.2,.6],.035,"#d8c08a");n.cyl(.03,.035,1.5,Dt,{p:[0,.9,0],seg:7}),n.add(on([[0,0],[.75,.1],[0,1.05]],.02),Mn,{p:[.03,.5,0]})},{v:1,water:!0,bob:!0,oval:[.8,.6]});E("city","sub","T\xE0u ng\u1EA7m",.9,(n,t)=>{let e=tt(t,"#ffc72e","#e2563f","#4a8ab0");n.add(qt(.38,1.1),e,{p:[0,.12,0],r:[0,0,Ct]}),N(n,.5,.4,.36,e,[.05,.62,0],{q:.12});for(let i of[-.45,0,.45])for(let s of[-1,1])Un(n,.13,.05,"#d5dae6",[i,.18,s*.36]),Un(n,.09,.07,"#ffe2a0",[i,.18,s*.36],{glow:3});n.bar([.1,.8,0],[.1,1.15,0],.035,de),n.bar([.1,1.15,0],[.27,1.15,0],.035,de);for(let i of[0,1])n.push([-1,.12,0],[i*Ct,0,0]),n.box(.05,.6,.12,de,{}),n.pop()},{v:3,water:!0,land:!1,bob:!0,oval:[1.1,.5]});E("city","rocket","T\xEAn l\u1EEDa",.7,(n,t)=>{let e=tt(t,we,He,"#e8963a","#8a63d2");n.add(new Os([[0,.35],[.3,.38],[.4,.9],[.4,1.6],[.28,2.2],[0,2.8]].map(i=>new ct(...i)),22),"#f4f6fa"),n.add(Ft(.29,.65,22),e,{p:[0,2.5,0]}),Un(n,.17,.06,"#c8ced8",[0,1.6,.38]),Un(n,.12,.08,"#8fd8ff",[0,1.6,.38],{glow:2}),U(3,(i,s)=>{n.push([0,0,0],[0,s,0]),n.add(on([[.3,.35],[.75,-.05],[.75,.4],[.38,1.05]],.06),e,{p:[0,0,-.03]}),n.pop()}),n.cyl(.2,.28,.25,de,{p:[0,.25,0],seg:16}),n.cyl(.75,.8,.25,"#8a909c",{p:[0,-.05,0],seg:20})});E("city","ufo","\u0110\u0129a bay",.8,(n,t)=>{let e=tt(t,"#b8c2d2","#8a9ad0");n.add(Q(.85,28,10),e,{s:[1,.22,1],top:"#eef2fa"}),n.add(Ys(.4),"#a8f0d8",{p:[0,.1,0],glow:1.2}),n.ball(.16,"#7fd05a",{p:[0,.22,0],det:2}),U(8,(i,s)=>n.ball(.065,["#ff6a5a","#ffd24d","#5fe08a","#5fb8ff"][i%4],{p:[Math.cos(s)*.68,-.07,Math.sin(s)*.68],det:1,glow:6})),n.add(new te(.24,.6,1.5,18,1,!0),"#c8fff0",{p:[0,-.95,0],glow:.15})},{v:2,float:.16,lift:1.5,water:!0});var mm=(n,t=1)=>{n.add(new bn(1.02,.5,t*1.7),"#565b6a",{p:[0,-.17,0],top:"#656b7b"})};E("city","asphalt","\u0110\u01B0\u1EDDng nh\u1EF1a",.5,(n,t)=>{mm(n),n.box(.5,.02,.07,"#ffe08a",{p:[0,.085,0]});for(let e of[-1,1])n.add(new bn(1.02,.56,.14),"#c3b8b4",{p:[0,-.16,e*.85]})},{v:1,line:1,flat:!0});E("city","cross","V\u1EA1ch sang \u0111\u01B0\u1EDDng",.5,(n,t)=>{mm(n),U(6,e=>n.box(.7,.02,.14,"#ffffff",{p:[0,.085,e*.27-.675]}))},{v:1,line:1,flat:!0});E("city","junction","Ng\xE3 t\u01B0",.85,(n,t)=>{n.add(new bn(1.72,.5,1.72),"#565b6a",{p:[0,-.168,0],top:"#656b7b"});for(let e=0;e<4;e++)n.push([0,0,0],[0,e*Ct,0]),n.box(.9,.02,.06,"#ffffff",{p:[0,.088,.76]}),n.pop()},{v:1,flat:!0});E("city","rail","\u0110\u01B0\u1EDDng ray",.5,(n,t)=>{U(4,e=>N(n,.12,.14,.85,Dt,[e*.25-.375,0,0]));for(let e of[-.28,.28])n.box(1.02,.08,.06,"#a8b0c0",{p:[0,.1,e]})},{v:1,line:1,flat:!0});E("city","signal","\u0110\xE8n giao th\xF4ng",.3,(n,t)=>{n.cyl(.04,.05,2,de,{p:[0,.85,0],seg:8}),N(n,.24,.64,.2,"#22283a",[0,2,.02]),U(3,e=>n.ball(.075,["#ff4a3a","#ffc93c","#4fe08a"][e],{p:[0,2.2-e*.2,.12],det:2,glow:e===t?7:.4}))},{v:3});E("city","lamp2","\u0110\xE8n \u0111\u01B0\u1EDDng \u0111\xF4i",.3,(n,t)=>{n.cyl(.12,.16,.4,de,{p:[0,0,0],seg:12}),n.cyl(.04,.055,2.4,de,{p:[0,1.2,0],seg:8});for(let e of[-1,1])n.bar([0,2.3,0],[e*.45,2.45,0],.03,de),n.ball(.15,"#fff0c0",{p:[e*.45,2.3,0],det:2,glow:5})},{v:1,light:[0,2.1,.3]});E("city","busstop","Tr\u1EA1m xe bu\xFDt",.8,(n,t)=>{N(n,1.6,.5,.75,"#b8b4b8",[0,-.18,0]);for(let e of[-.7,.7])n.cyl(.035,.035,1.5,de,{p:[e,.8,-.25],seg:7});n.box(1.4,1,.03,qs,{p:[0,.85,-.27]}),N(n,1.65,.07,.8,tt(t,He,ai,"#e8963a",we),[0,1.56,0]),N(n,1,.05,.25,an,[-.1,.42,-.08]),n.cyl(.025,.025,1.7,de,{p:[.72,.85,.3],seg:6}),Un(n,.17,.03,tt(t,He,ai,"#e8963a",we),[.72,1.75,.3])},{oval:[.85,.45]});E("city","phone","B\u1ED1t \u0111i\u1EC7n tho\u1EA1i",.4,(n,t)=>{let e=tt(t,"#d8322c","#2f6fa0","#2f8a5a");N(n,.62,1.6,.62,e,[0,.82,0]);for(let i=0;i<4;i++){n.push([0,0,0],[0,i*Ct,0]);for(let s=0;s<2;s++)for(let r=0;r<4;r++)n.box(.19,.24,.02,"#ffeab8",{p:[s*.23-.115,.45+r*.28,.31],glow:1.8});n.pop()}N(n,.72,.14,.72,e,[0,1.68,0]),n.add(Ys(.3),e,{p:[0,1.74,0],s:[1,.5,1]})},{v:3});E("city","vending","M\xE1y b\xE1n n\u01B0\u1EDBc",.4,(n,t)=>{let e=tt(t,we,He,ai);N(n,.7,1.4,.5,e,[0,.7,0]),n.box(.5,.75,.02,"#eaf6ff",{p:[-.06,.9,.255],glow:2});for(let i=0;i<4;i++)for(let s=0;s<3;s++)n.cyl(.04,.04,.15,Ni[(i+s)%5],{p:[i*.12-.24,.66+s*.24,.27],seg:8,glow:.8});n.box(.4,.12,.02,"#22283a",{p:[-.06,.28,.26]})},{v:3});E("city","bin","Th\xF9ng r\xE1c",.25,(n,t)=>{let e=tt(t,ai,He,"#e8963a","#6a7284");n.cyl(.2,.16,.5,e,{p:[0,.26,0],seg:14}),n.cyl(.23,.23,.06,e,{p:[0,.54,0],seg:14}),n.add(Ys(.21),e,{p:[0,.56,0],s:[1,.5,1]}),n.box(.2,.1,.02,"#ffffff",{p:[0,.3,.185]})});E("city","billboard","Bi\u1EC3n qu\u1EA3ng c\xE1o",.9,(n,t)=>{for(let i of[-.6,.6])n.cyl(.05,.06,1.6,de,{p:[i,.6,0],seg:8});N(n,1.9,1.05,.12,"#f4f1ec",[0,1.85,0]);let e=tt(t,["#ff9a4d","#ffd98a"],["#3f8fc4","#bfe4f2"],["#4fb08a","#d5f0c0"],["#d05a98","#ffc8e0"]);n.box(1.76,.92,.03,e[0],{p:[0,1.85,.06],glow:.9}),n.add(new zi(.26,20),"#fff3c0",{p:[-.42,1.98,.085],glow:2}),n.add(on([[-.85,-.45],[.85,-.45],[.5,.1],[.2,-.15],[-.1,.02]],.01),e[1],{p:[0,1.85,.08],glow:.8}),U(3,i=>n.ball(.05,"#fff0b8",{p:[i*.6-.6,2.48,.2],det:1,glow:5}))});E("city","solar","Pin m\u1EB7t tr\u1EDDi",.7,(n,t)=>{n.cyl(.05,.07,.8,"#8a909c",{p:[0,.3,0],seg:8}),n.push([0,.78,0],[.6,0,0]),N(n,1.4,.06,.9,"#d5dae6",[0,0,0]);for(let e=0;e<5;e++)for(let i=0;i<3;i++)n.box(.25,.02,.27,"#24407a",{p:[e*.27-.54,.035,i*.29-.29],top:"#3f6fc0"});n.pop()},{v:1,line:1.45});E("city","turbine","Tua bin gi\xF3",.7,(n,t)=>{n.cyl(.3,.35,.4,"#b8b4b8",{p:[0,0,0],seg:16}),n.cyl(.06,.14,4.2,"#f6f8fc",{p:[0,2.1,0],seg:16}),n.add(qt(.13,.34),"#f6f8fc",{p:[0,4.25,.04],r:[Ct,0,0]})},{v:1,part:{off:[0,4.25,.36],tilt:0,f:n=>{n.ball(.13,"#e8edf6",{det:2}),U(3,(t,e)=>{n.push([0,0,0],[0,0,e]),n.add(on([[-.06,0],[.09,.25],[.05,1.75],[-.02,1.8]],.03),"#ffffff",{}),n.pop()})}}});E("city","dish","Ch\u1EA3o \u0103ng ten",.5,(n,t)=>{n.cyl(.1,.22,.6,"#8a909c",{p:[0,.25,0],seg:12}),n.push([0,.75,0],[-.7,0,0]),n.add(new dn(.75,24,8,0,ot*2,0,.85),"#eef2f8",{p:[0,.62,0],r:[ot,0,0]}),n.add(new dn(.73,24,8,0,ot*2,0,.85),"#d5dce8",{p:[0,.65,0],r:[ot,0,0],s:[-1,1,1]}),n.bar([0,0,0],[0,.62,0],.02,de),n.ball(.06,we,{p:[0,.64,0],det:1,glow:3}),n.pop()},{v:1});E("city","cone","C\u1ECDc ti\xEAu",.2,(n,t)=>{N(n,.32,.05,.32,"#e8662a",[0,.02,0]),n.add(Ft(.13,.46,14),"#ff7a2e",{p:[0,.26,0]}),n.cyl(.065,.09,.1,"#ffffff",{p:[0,.26,0],seg:14})},{v:1,line:.7});E("road","plaza","S\xE2n l\xE1t g\u1EA1ch",.7,(n,t)=>{let e=tt(t,["#d8cabb","#c9b8a6"],["#c98a6a","#b8765a"],["#c8cdd6","#b4bac6"],["#e8dcc0","#8fa8a0"]);n.add(new bn(1.52,.5,1.52),e[1],{p:[0,-.19,0]});for(let i=0;i<4;i++)for(let s=0;s<4;s++)n.box(.355,.06,.355,e[(i+s)%2],{p:[(i-1.5)*.38,.05,(s-1.5)*.38],var:.05})},{line:1.5,flat:!0});E("road","brickpath","L\u1ED1i \u0111i g\u1EA1ch",.5,(n,t)=>{let e=tt(t,"#c9785a","#d8cabb","#a8b0bc"),i=Ht(t+1);n.add(new bn(1.02,.4,.86),"#8f7a6a",{p:[0,-.15,0]});for(let s=0;s<4;s++)for(let r=0;r<4;r++)n.box(.23,.06,.19,e,{p:[(s+.5)*.255-.51+(r%2?.06:-.06),.05,(r-1.5)*.21],var:.1})},{v:3,line:1,flat:!0});E("road","boardwalk","L\u1ED1i \u0111i v\xE1n g\u1ED7",.5,(n,t)=>{U(5,e=>N(n,.185,.08,1,e%2?an:Ae,[e*.2-.4,.08,0]));for(let e of[-.4,.4])n.box(1.02,.3,.09,wi,{p:[0,-.08,e]})},{v:1,line:1,flat:!0,water:!0,over:!0});E("road","ironfence","R\xE0o s\u1EAFt",.4,(n,t)=>{let e=tt(t,"#2f3a4e","#f4f1ec","#3f7a5a");for(let i of[.2,.78])n.box(1.02,.035,.035,e,{p:[0,i,0]});U(7,i=>{n.cyl(.014,.014,.95,e,{p:[i*.145-.435,.42,0],seg:5}),n.add(Ft(.03,.09,5),Me,{p:[i*.145-.435,.94,0]})}),n.cyl(.035,.035,1.4,e,{p:[-.5,.35,0],seg:8}),n.ball(.055,Me,{p:[-.5,1.08,0],det:1})},{v:3,line:1});E("road","bamboofence","R\xE0o tre",.4,(n,t)=>{U(8,e=>n.cyl(.045,.05,1.2+e%3*.08,e%2?"#b8b85a":"#a8a84a",{p:[e*.125-.4375,.32,0],seg:7}));for(let e of[.35,.7])n.bar([-.51,e,.05],[.51,e,.05],.025,"#8f8a3a")},{v:1,line:1});E("road","ropefence","C\u1ECDc d\xE2y th\u1EEBng",.4,(n,t)=>{n.cyl(.06,.07,1.2,Dt,{p:[-.5,.2,0],seg:9}),n.cyl(.06,.07,1.2,Dt,{p:[.5,.2,0],seg:9}),U(6,e=>{let i=s=>.68-Math.sin(s*ot)*.16;n.bar([e/6-.5,i(e/6),0],[(e+1)/6-.5,i((e+1)/6),0],.022,"#d8c08a",{seg:5})})},{v:1,line:1});E("road","rampart","T\u01B0\u1EDDng th\xE0nh",.55,(n,t)=>{let e=tt(t,"#b8aca6","#d0b890"),i=Ht(t+2);n.box(1.02,2.2,.5,e,{p:[0,.5,0]});for(let s=0;s<6;s++)for(let r=0;r<3;r++)for(let a of[-1,1])i()<.5&&N(n,.3,.2,.05,i()<.5?"#c9beb8":"#a89c98",[(r-1)*.33,.15+s*.25,a*.25],{var:.08});N(n,1.04,.1,.66,"#c9beb8",[0,1.62,0]);for(let s of[-.32,.18])N(n,.28,.26,.16,e,[s,1.8,.24])},{v:2,line:1});E("road","rampgate","C\u1ED5ng th\xE0nh",1,(n,t)=>{let e=tt(t,"#b8aca6","#d0b890");for(let i of[-1,1])n.cyl(.38,.44,2.9,e,{p:[i*.85,.95,0],seg:16}),n.cyl(.46,.4,.14,"#c9beb8",{p:[i*.85,2.45,0],seg:16}),U(6,(s,r)=>N(n,.16,.2,.14,e,[i*.85+Math.cos(r)*.38,2.6,Math.sin(r)*.38],{r:[0,-r,0]})),n.box(.08,.3,.04,Sn,{p:[i*.85,1.6,.4],glow:2.4});N(n,1.1,.7,.55,e,[0,1.85,0]),U(3,i=>N(n,.2,.2,.14,e,[i*.36-.36,2.28,.2]));for(let i of[-1,1])N(n,.44,1.5,.1,Dt,[i*.5,.72,.2],{r:[0,i*.8,0]});n.box(.3,.55,.02,tt(t,we,He),{p:[0,1.75,.29]}),n.add(Ja(.1,.045,5,.01),Me,{p:[0,1.8,.3]})},{v:2,light:[0,1.4,.8]});E("road","stonebridge","C\u1EA7u \u0111\xE1",1.5,(n,t)=>{let i=s=>Math.sin(s*ot)*.7+.15;U(13,s=>{let r=(s+.5)/13;N(n,3.4/13*1.06,.34,1.15,s%2?"#b8aca6":"#a89c98",[r*3.4-1.7,i(r),0],{r:[0,0,Math.cos(r*ot)*.56],var:.06});for(let a of[-.52,.52])N(n,3.4/13*1.08,.32,.14,"#c9beb8",[r*3.4-1.7,i(r)+.3,a],{r:[0,0,Math.cos(r*ot)*.56]})});for(let s of[-1,1])for(let r of[-.52,.52])N(n,.24,.8,.24,"#a89c98",[s*1.62,.35,r]),n.ball(.12,"#c9beb8",{p:[s*1.62,.85,r],det:2})},{v:1,water:!0,over:!0,oval:[1.7,.65]});E("road","hedgearch","C\u1ED5ng c\xE2y xanh",.7,(n,t)=>{for(let i of[-1,1])N(n,.36,1.9,.42,"#3f7a30",[i*.62,.8,0],{top:"#7db548",q:.12});n.add(fe(.62,.2,9,20,ot),"#4a8a36",{p:[0,1.6,0],top:"#9ccc54"});let e=Ht(t);U(18,()=>{let i=e()*ot;n.ball(.055,Ni[e()*5|0],{p:[Math.cos(i)*.62,1.6+Math.sin(i)*.66,.2*(e()<.5?-1:1)],det:1})})});E("road","pillar","Tr\u1EE5 \u0111\xE1",.3,(n,t)=>{N(n,.5,.9,.5,"#a89c98",[0,-.1,0]),t%2?(n.cyl(.15,.18,.7,"#d8cec8",{p:[0,.68,0],seg:14}),n.cyl(.17,.15,.16,"#c9beb8",{p:[.02,1.06,0],r:[0,0,.2],seg:9})):(n.cyl(.16,.19,1.5,"#d8cec8",{p:[0,1.08,0],seg:14}),N(n,.46,.12,.46,"#c9beb8",[0,1.88,0]))},{v:2});E("deco","chest","R\u01B0\u01A1ng b\xE1u",.4,(n,t)=>{N(n,.75,.36,.48,Dt,[0,.18,0]),n.push([0,.36,-.22],[-.7,0,0]),n.add(new te(.24,.24,.75,16,1,!1,0,ot),Ae,{p:[0,0,.24],r:[0,0,Ct]}),n.pop();for(let i of[-.3,.3])n.box(.06,.38,.5,Me,{p:[i,.18,0]});let e=Ht(3);U(20,()=>n.cyl(.05,.05,.018,"#ffd23f",{p:[(e()-.5)*.6,.37+e()*.08,(e()-.5)*.34],r:[e()*2,0,e()],seg:9,glow:.5})),n.add(new rr(.07),"#e8364a",{p:[.12,.46,.08],glow:.8}),n.add(new rr(.06),"#3fd0a0",{p:[-.15,.45,.05],glow:.8})},{v:1});E("deco","anchor","M\u1ECF neo",.5,(n,t)=>{let e=tt(t,"#3a4a64","#c9a24a");n.push([0,.1,0],[0,0,.12]),n.bar([0,0,0],[0,1.25,0],.06,e),n.add(fe(.12,.035,7,16),e,{p:[0,1.38,0]}),n.bar([-.3,1.05,0],[.3,1.05,0],.05,e),n.add(fe(.45,.06,8,20,ot),e,{p:[0,.48,0],r:[ot,0,0]});for(let i of[-1,1])n.add(Ft(.12,.24,4),e,{p:[i*.46,.55,0]});n.pop(),Vn(n,12,.35,.02,.1,[.25,.2,.22])},{v:2});E("deco","cannon","S\xFAng th\u1EA7n c\xF4ng",.5,(n,t)=>{n.push([0,.42,0],[0,0,.18]),n.add(new te(.12,.19,1.1,18),"#2f3646",{p:[.15,0,0],r:[0,0,-Ct]}),n.add(fe(.13,.035,6,18),"#4a5368",{p:[.7,0,0],r:[0,Ct,0]}),n.ball(.1,"#2f3646",{p:[-.45,0,0],det:2}),n.pop(),N(n,.75,.16,.34,Ae,[-.1,.24,0]);for(let e of[-.32,.18])for(let i of[-1,1])Un(n,.16,.07,Dt,[e,.16,i*.22]);U(3,e=>n.ball(.09,"#2f3646",{p:[-.6+e%2*.19,.08,.42+(e>1?.16:0)],det:2}))},{v:1});E("deco","grill","B\u1EBFp n\u01B0\u1EDBng",.4,(n,t)=>{U(3,(e,i)=>n.bar([0,.5,0],[Math.cos(i)*.3,0,Math.sin(i)*.3],.022,de)),n.add(new dn(.32,20,10,0,ot*2,Ct,Ct),tt(t,"#2f3646",we),{p:[0,.66,0],s:[1,.8,1]}),n.cyl(.3,.3,.02,"#ff8a3a",{p:[0,.64,0],seg:20,glow:3}),U(6,e=>n.bar([-.28,.67,e*.1-.25],[.28,.67,e*.1-.25],.008,"#c8ced8",{seg:4}));for(let[e,i]of[[-.1,.05],[.12,-.08]])n.add(qt(.045,.16),"#a8502c",{p:[e,.71,i],r:[0,.4,Ct]});n.cyl(.07,.07,.035,"#7a3f24",{p:[.05,.7,.15],seg:10})},{v:2,smoke:[0,.9,0],light:[0,1,.3]});E("deco","cafeset","B\xE0n c\xE0 ph\xEA \xF4",.7,(n,t)=>{let e=tt(t,we,ai,He,"#e8963a");n.cyl(.36,.36,.04,"#f4f1ec",{p:[0,.55,0],seg:20}),n.cyl(.03,.03,2,"#e8dccb",{p:[0,.95,0],seg:7}),U(8,(i,s)=>n.add(new qn(.85,.35,3,1,!1,s,ot/4),i%2?Mn:e,{p:[0,1.85,0]})),U(3,(i,s)=>{let r=Math.cos(s+.4)*.62,a=Math.sin(s+.4)*.62;n.cyl(.15,.15,.05,an,{p:[r,.32,a],seg:12}),n.cyl(.02,.02,.35,de,{p:[r,.15,a],seg:5})}),n.cyl(.04,.035,.07,"#fff",{p:[.16,.6,.1],seg:8}),n.cyl(.05,.03,.1,"#d8964a",{p:[-.15,.62,-.05],seg:8})});E("deco","laundry","D\xE2y ph\u01A1i \u0111\u1ED3",.8,(n,t)=>{for(let i of[-1,1])n.cyl(.035,.045,1.5,Dt,{p:[i*.9,.6,0],seg:7}),n.bar([i*.9,1.25,-.2],[i*.9,1.25,.2],.025,Dt);n.bar([-.9,1.27,0],[.9,1.27,0],.01,"#e8dcc0",{seg:4});let e=["#ff8f9c","#8fd0ff","#fff6ea","#ffd34f","#a8e0a0"];U(5,i=>{let s=i*.33-.66,r=.34+i%2*.16;if(n.box(.26,r,.02,e[(i+t)%5],{p:[s,1.25-r/2,0],r:[.08,0,0],sway:-.05,sway0:.05}),i%2===0)for(let a of[-1,1])n.box(.1,.12,.02,e[(i+t)%5],{p:[s+a*.16,1.17,0],r:[0,0,a*.5]})})},{oval:[.95,.25]});E("deco","sundial","\u0110\u1ED3ng h\u1ED3 m\u1EB7t tr\u1EDDi",.5,(n,t)=>{n.cyl(.2,.32,.7,"#c9beb8",{p:[0,.3,0],seg:14}),n.cyl(.46,.4,.1,"#ddd2c4",{p:[0,.7,0],seg:24}),U(12,(e,i)=>n.box(.08,.012,.02,Dt,{p:[Math.cos(i)*.37,.757,Math.sin(i)*.37],r:[0,-i,0]})),n.add(on([[-.25,0],[.25,0],[-.25,.34]],.03),"#c9a24a",{p:[0,.75,0],r:[0,Ct,0]})},{v:1});E("deco","stonelamp","\u0110\xE8n \u0111\xE1",.35,(n,t)=>{N(n,.5,.3,.5,"#a0989a",[0,.02,0]),n.cyl(.11,.15,.6,"#b8b0ae",{p:[0,.45,0],seg:10}),N(n,.46,.1,.46,"#a8a09e",[0,.78,0]),n.box(.26,.26,.26,"#ffcf7a",{p:[0,.96,0],glow:4});for(let e of[-.15,.15])for(let i of[-.15,.15])N(n,.06,.28,.06,"#a8a09e",[e,.96,i]);n.add(new te(.08,.48,.24,4),"#8f8789",{p:[0,1.2,0],r:[0,ot/4,0],top:"#b8b0ae"}),n.ball(.08,"#a8a09e",{p:[0,1.38,0],det:1})},{v:1,light:[0,1,.4]});E("deco","zen","V\u01B0\u1EDDn thi\u1EC1n",.9,(n,t)=>{N(n,1.8,.4,1.2,Dt,[0,-.1,0]),n.box(1.65,.06,1.05,"#efe4d0",{p:[0,.09,0]}),U(6,e=>n.box(1.6,.015,.025,"#d8c8ac",{p:[0,.125,e*.17-.43]}));for(let[e,i,s]of[[-.45,.12,.22],[.35,-.18,.16],[.55,.2,.1]]){Vn(n,5+(e*9|0),e,.16,i,[s,s*.85,s],"#8f8789","#7dac48");for(let r of[1.35,1.7])n.add(fe(s*r,.012,4,26),"#d8c8ac",{p:[e,.125,i],r:[Ct,0,0]})}},{v:1,oval:[.95,.65]});E("deco","lionstone","S\u01B0 t\u1EED \u0111\xE1",.4,(n,t)=>{N(n,.6,.8,.8,"#a89c98",[0,.05,0]),n.add(qt(.17,.3),"#d5ccc4",{p:[0,.72,-.05],r:[.5,0,0]}),n.ball(.22,"#d5ccc4",{p:[0,1.08,.1],det:2}),U(9,(e,i)=>n.ball(.09,"#c3b8ae",{p:[Math.cos(i)*.2,1.1+Math.sin(i)*.2,.02],det:1})),Ie(n,0,1.12,.29,.08,.024),n.add(Q(.1,10,6),"#d5ccc4",{p:[0,1.02,.28],s:[1.1,.7,.8]});for(let e of[-1,1])n.cyl(.06,.07,.36,"#d5ccc4",{p:[e*.12,.62,.2],seg:9});n.ball(.1,Me,{p:[.14,.53,.32],det:2})},{v:1});E("deco","obelisk","Bia \u0111\xE1",.4,(n,t)=>{N(n,.8,.6,.8,"#a89c98",[0,0,0]),n.add(new te(.17,.3,2.2,4),"#cfc4ba",{p:[0,1.4,0],r:[0,ot/4,0]}),n.add(Ft(.17,.25,4),Me,{p:[0,2.62,0],r:[0,ot/4,0]})},{v:1});E("deco","heartart","T\u01B0\u1EE3ng tr\xE1i tim",.5,(n,t)=>{N(n,.7,.4,.4,"#c9beb8",[0,.05,0]),n.add(pm(1.1,.22),tt(t,"#ff4a6a","#ff9fc0","#ff7a4a","#c96fd8"),{p:[0,.85,-.11],glow:.8})});E("deco","torch","\u0110u\u1ED1c",.25,(n,t)=>{n.cyl(.04,.055,1.3,Dt,{p:[0,.5,0],seg:7}),n.cyl(.11,.06,.2,de,{p:[0,1.2,0],seg:10}),n.add(Ft(.1,.36,7),"#ff7a1f",{p:[0,1.46,0],top:"#ffd24d",glow:5,flat:!0}),n.add(Ft(.06,.22,6),"#ffd24d",{p:[.03,1.42,.03],top:"#fff2a8",glow:5,flat:!0})},{v:1,light:[0,1.6,0]});E("deco","fishrack","Gi\xE0n ph\u01A1i c\xE1",.7,(n,t)=>{for(let e of[-1,1])for(let i of[-.25,.25])n.bar([e*.7,1.2,0],[e*.7,0,i],.035,Dt);n.bar([-.75,1.2,0],[.75,1.2,0],.035,Ae),U(6,e=>{let i=e*.23-.57;n.add(Q(.08,10,8),tt(e,"#8fb8cc","#e8a07a","#a8b8c8"),{p:[i,.92,0],s:[.5,2.1,.9]}),n.add(Ft(.07,.12,4),"#7fa0b8",{p:[i,.7,0],s:[.5,1,1]}),n.bar([i,1.08,0],[i,1.2,0],.008,"#d8c08a",{seg:4})})},{v:1,oval:[.8,.3]});E("deco","easel","Gi\xE1 v\u1EBD",.4,(n,t)=>{for(let i of[-.25,.25])n.bar([i*.4,1.3,0],[i*1.4,0,.15],.025,Dt);n.bar([0,1.25,0],[0,0,-.35],.025,Dt),n.push([0,.85,.12],[-.12,0,0]),N(n,.75,.6,.04,"#fffdf5",[0,0,0]);let e=tt(t,["#8fd0ff","#6fae3c","#ffd23f"],["#ffb08a","#3a6fa0","#ff6a4a"]);n.box(.67,.3,.01,e[0],{p:[0,.11,.025]}),n.box(.67,.22,.01,e[1],{p:[0,-.15,.025]}),n.add(new zi(.08,14),e[2],{p:[.16,.12,.035]}),n.pop()},{v:2});E("deco","piano","\u0110\xE0n piano",.6,(n,t)=>{let e=tt(t,"#1f2330","#f4f1ec","#6b3a24");n.add(on([[-.55,-.45],[.55,-.45],[.55,.1],[.2,.3],[-.1,.75],[-.55,.75]],.22),e,{p:[0,.5,0],r:[-Ct,0,0]}),n.push([-.55,.74,-.1],[0,0,.7]),n.add(on([[0,-.45],[1.05,-.45],[1.05,.1],[.7,.3],[.4,.7],[0,.7]],.03),e,{r:[-Ct,0,0]}),n.pop(),n.box(1,.05,.18,"#ffffff",{p:[0,.6,.5]}),U(7,i=>n.box(.05,.04,.1,"#1f2330",{p:[i*.14-.42,.64,.46]}));for(let[i,s]of[[-.45,.35],[.45,.35],[-.4,-.6]])n.cyl(.035,.03,.5,e,{p:[i,.25,s],seg:8});N(n,.55,.08,.24,"#3a2a20",[0,.34,.85]);for(let i of[-.22,.22])n.cyl(.02,.02,.32,"#3a2a20",{p:[i,.16,.85],seg:5})},{v:3});E("deco","kite","Di\u1EC1u",.5,(n,t)=>{let e=tt(t,["#e2463a","#ffd34f"],["#3f8fc4","#ffffff"],["#8a63d2","#ff9fc0"],["#4fb08a","#ffb42e"]);n.push([0,0,0],[-.5,0,.15]),n.add(on([[0,.75],[.5,.1],[0,0]],.02),e[0]),n.add(on([[0,.75],[0,0],[-.5,.1]],.02),e[1]),n.add(on([[0,.02],[.5,.1],[0,-.8]],.02),e[1]),n.add(on([[0,.02],[0,-.8],[-.5,.1]],.02),e[0]),U(5,i=>n.box(.16,.07,.02,e[i%2],{p:[Math.sin(i*1.3)*.1,-.95-i*.2,0],r:[0,0,i],sway0:.08*i})),n.pop()},{float:.3,lift:3,water:!0});E("deco","bookcase","K\u1EC7 s\xE1ch ngo\xE0i tr\u1EDDi",.4,(n,t)=>{n.cyl(.06,.07,.8,Dt,{p:[0,.3,0],seg:8}),N(n,.85,.75,.4,tt(t,"#3f7fb5","#c94b5a","#4f9070"),[0,1,0]),n.box(.72,.62,.02,"#fff0d0",{p:[0,1,.2],glow:1});for(let i=0;i<2;i++)U(8,s=>n.box(.07,.2+s%3*.03,.06,Ni[(s+i*2)%5],{p:[s*.085-.3,.82+i*.31,.215]}));let e=Di(n,.95,.45,.2,1.38,Ae,.06);rs(n,e,.95,1.38,an)},{v:3});E("deco","waterwheel","Gu\u1ED3ng n\u01B0\u1EDBc",.9,(n,t)=>{for(let e of[-.35,.35])for(let i of[-1,1])n.bar([0,1.05,e],[i*.5,-.4,e],.055,Dt);n.bar([0,1.05,-.42],[0,1.05,.42],.06,wi)},{v:1,water:!0,part:{off:[0,1.05,0],sp:.8,f:n=>{for(let t of[-.22,.22])n.add(fe(.85,.045,6,28),Ae,{p:[0,0,t]}),U(4,(e,i)=>n.bar([Math.cos(i/2)*.85,Math.sin(i/2)*.85,t],[-Math.cos(i/2)*.85,-Math.sin(i/2)*.85,t],.03,Dt));U(12,(t,e)=>n.box(.2,.04,.46,an,{p:[Math.cos(e)*.88,Math.sin(e)*.88,0],r:[0,0,e]}))}}});E("deco","lampstring","D\xE2y \u0111\xE8n trang tr\xED",.8,(n,t)=>{for(let i of[-1,1])n.cyl(.035,.045,2.2,Dt,{p:[i*1.2,.9,0],seg:7});let e=i=>1.95-Math.sin(i*ot)*.35;U(12,i=>{n.bar([i/12*2.4-1.2,e(i/12),0],[(i+1)/12*2.4-1.2,e((i+1)/12),0],.01,"#4a3a30",{seg:4}),i&&n.ball(.065,t%2?["#ff6a5a","#ffd24d","#5fe08a","#5fb8ff"][i%4]:"#ffd98a",{p:[i/12*2.4-1.2,e(i/12)-.08,0],det:1,glow:6})})},{v:2,oval:[1.3,.2],light:[0,1.5,.2]});E("fun","ferris","V\xF2ng quay m\u1EB7t tr\u1EDDi",1.7,(n,t)=>{Kn(n,2.4,1.3,"#b8b4b8");for(let e of[-.45,.45])for(let i of[-1,1])n.bar([0,2.7,e],[i*1,.1,e],.08,tt(t,"#e8ecf4","#ffd34f"));n.bar([0,2.7,-.55],[0,2.7,.55],.1,de),N(n,.7,.5,.5,we,[.75,.4,.75])},{v:2,oval:[1.5,.8],light:[0,2.7,1],part:{off:[0,2.7,0],sp:.35,f:n=>{for(let t of[-.28,.28]){for(let e of[2,1.2])n.add(fe(e,.035,6,40),e>1.5?"#ff7a8a":"#ffffff",{p:[0,0,t]});U(10,(e,i)=>n.bar([0,0,t],[Math.cos(i)*2,Math.sin(i)*2,t],.02,"#ffffff",{seg:5})),U(20,(e,i)=>n.ball(.045,["#ffd24d","#7fe0ff","#ff9fc0"][e%3],{p:[Math.cos(i)*2,Math.sin(i)*2,t+Math.sign(t)*.05],det:1,glow:6}))}U(10,(t,e)=>n.add(Q(.25,14,10),["#ff6a5a","#ffd24d","#5fc88a","#5fa8ff","#c98aff"][t%5],{p:[Math.cos(e)*2,Math.sin(e)*2,0]})),n.ball(.22,Me,{det:2,s:[1,1,1.6]})}}});E("fun","carousel","V\xF2ng ng\u1EF1a g\u1ED7",1.4,(n,t)=>{ws(n,1.4,"#d8cec8"),n.cyl(1.3,1.3,.1,"#ffd9a0",{p:[0,.18,0],seg:30}),n.cyl(.28,.28,1.8,Mn,{p:[0,1,0],seg:16}),U(12,(e,i)=>n.add(new qn(1.45,.75,3,1,!1,i,ot/6),e%2?Mn:tt(t,we,He,"#d05a98","#4fb08a"),{p:[0,2.25,0]})),U(12,(e,i)=>n.ball(.05,"#ffe08a",{p:[Math.cos(i)*1.4,1.86,Math.sin(i)*1.4],det:1,glow:6})),n.ball(.12,Me,{p:[0,2.68,0],det:2})},{light:[0,1.4,1.3],part:{off:[0,.22,0],ax:"y",sp:.7,f:n=>U(6,(t,e)=>{n.push([Math.cos(e)*.92,t%2*.16,Math.sin(e)*.92],[0,-e,0]),n.cyl(.02,.02,1.65,Me,{p:[0,.8-t%2*.16,0],seg:6});let i=["#ffffff","#ffc4c9","#c8e0ff"][t%3];n.push([0,.1,0],[0,0,0],.9),Hn(n,i,{l:.3,r:.1,y:.42,lr:.025}),n.add(qt(.06,.16),i,{p:[0,.58,.24],r:[.5,0,0]}),n.add(qt(.055,.1),i,{p:[0,.68,.35],r:[1.3,0,0]}),n.box(.16,.06,.2,["#e2463a","#8a63d2","#ffb42e"][t%3],{p:[0,.55,0]}),n.pop(),n.pop()})}});E("fun","slide","C\u1EA7u tr\u01B0\u1EE3t",.9,(n,t)=>{let e=tt(t,we,He,"#ffb42e","#4fb08a");for(let s of[-.75,-.25])for(let r of[-.25,.25])n.cyl(.04,.04,1.4,"#f4f1ec",{p:[s,.6,r],seg:7});N(n,.6,.07,.6,an,[-.5,1.1,0]);let i=[-.22,1.13];U(8,s=>{let r=(s+1)/8,a=[-.22+r*1.3,1.13-Math.sin(Math.min(1,r*1.12)*Ct)*1],o=[(i[0]+a[0])/2,(i[1]+a[1])/2],l=Math.hypot(a[0]-i[0],a[1]-i[1]);n.box(l*1.1,.04,.46,e,{p:[...o,0],r:[0,0,Math.atan2(a[1]-i[1],a[0]-i[0])]});for(let c of[-1,1])n.box(l*1.1,.14,.04,e,{p:[o[0],o[1]+.06,c*.24],r:[0,0,Math.atan2(a[1]-i[1],a[0]-i[0])]});i=a}),U(5,s=>n.bar([-.85-(4-s)*.04,.2+s*.2,-.2],[-.85-(4-s)*.04,.2+s*.2,.2],.02,"#ffd34f"));for(let s of[-.2,.2])n.bar([-1.05,0,s],[-.8,1.45,s],.025,"#ffd34f")},{oval:[1.05,.4]});E("fun","seesaw","B\u1EADp b\xEAnh",.8,(n,t)=>{n.add(Ft(.24,.42,4),de,{p:[0,.18,0],r:[0,ot/4,0]}),n.push([0,.42,0],[0,0,.16]),N(n,1.9,.07,.24,tt(t,"#ffb42e","#4fb08a","#ff8f9c",He),[0,0,0]);for(let e of[-1,1])n.bar([e*.62,.02,-.12],[e*.62,.24,-.12],.02,de),n.bar([e*.62,.02,.12],[e*.62,.24,.12],.02,de),n.bar([e*.62,.24,-.14],[e*.62,.24,.14],.024,we);n.pop()},{oval:[1,.25]});E("fun","sandbox","H\u1ED1 c\xE1t",.8,(n,t)=>{n.cyl(.74,.74,.5,"#f0d49a",{p:[0,-.13,0],seg:6}),U(6,(e,i)=>{let s=i+ot/3;n.bar([Math.sin(i)*.78,.1,Math.cos(i)*.78],[Math.sin(s)*.78,.1,Math.cos(s)*.78],.07,["#e2463a","#ffb42e","#4fb08a","#3f8fc4","#ff9fc0","#8a63d2"][e],{square:!0})}),n.cyl(.09,.13,.2,"#e8c888",{p:[-.25,.2,0],seg:12}),n.cyl(.06,.09,.16,"#e8c888",{p:[-.25,.38,0],seg:12}),n.cyl(.09,.13,.2,"#e8c888",{p:[0,.2,-.2],seg:12}),n.cyl(.1,.08,.15,we,{p:[.3,.2,.15],seg:12}),n.add(Q(.07,8,5),He,{p:[.1,.14,.35],s:[.8,.3,1.2]}),n.bar([.1,.16,.28],[.02,.3,.1],.014,He)},{v:1});E("fun","trampoline","B\u1EA1t nh\xFAn",.7,(n,t)=>{U(6,(e,i)=>n.cyl(.025,.025,.4,de,{p:[Math.cos(i)*.62,.18,Math.sin(i)*.62],seg:6})),n.add(fe(.66,.06,8,28),tt(t,He,we,"#4fb08a"),{p:[0,.38,0],r:[Ct,0,0]}),n.cyl(.62,.62,.02,"#2a3044",{p:[0,.38,0],seg:28})},{v:3});E("fun","goal","Khung th\xE0nh",.8,(n,t)=>{for(let e of[-1,1])n.cyl(.035,.035,1,"#ffffff",{p:[e*.8,.45,.25],seg:7}),n.bar([e*.8,.93,.25],[e*.8,0,-.35],.02,"#ffffff");n.bar([-.8,.95,.25],[.8,.95,.25],.035,"#ffffff"),U(9,e=>n.bar([e*.2-.8,.93,.24],[e*.2-.8,0,-.34],.006,"#e8ecf4",{seg:4})),U(5,e=>{let i=e/5;n.bar([-.8,.93*(1-i),.25-i*.6],[.8,.93*(1-i),.25-i*.6],.006,"#e8ecf4",{seg:4})}),n.ball(.13,"#ffffff",{p:[.25,.12,.6],det:2}),U(5,(e,i)=>n.ball(.04,"#22242e",{p:[.25+Math.cos(i)*.1,.14+Math.sin(i)*.08,.68],det:1}))},{v:1,oval:[.9,.45]});E("fun","hoop","C\u1ED9t b\xF3ng r\u1ED5",.4,(n,t)=>{N(n,.5,.16,.5,de,[0,.04,-.3]),n.cyl(.045,.055,1.9,de,{p:[0,.95,-.3],seg:8}),n.bar([0,1.8,-.3],[0,1.95,0],.035,de),N(n,.95,.62,.05,"#ffffff",[0,2.05,.02]),n.box(.38,.28,.01,we,{p:[0,1.98,.05]}),n.box(.31,.21,.012,"#ffffff",{p:[0,1.98,.052]}),n.add(fe(.17,.018,6,18),"#ff7a2e",{p:[0,1.82,.24],r:[Ct,0,0]}),U(8,(e,i)=>n.bar([Math.cos(i)*.17,1.82,.24+Math.sin(i)*.17],[Math.cos(i)*.1,1.6,.24+Math.sin(i)*.1],.006,"#ffffff",{seg:4})),n.ball(.12,"#e8762a",{p:[.42,.11,.3],det:2})},{v:1});E("fun","circus","R\u1EA1p xi\u1EBFc",1.7,(n,t)=>{let e=tt(t,we,He,"#8a63d2","#4fb08a");ws(n,1.55,"#b8a888"),U(16,(i,s)=>{n.add(new te(1.5,1.5,1,2,1,!0,s,ot/8),i%2?Mn:e,{p:[0,.62,0]}),n.add(new te(.12,1.65,1.25,2,1,!0,s,ot/8),i%2?Mn:e,{p:[0,1.72,0]})}),n.add(Ft(.16,.3,12),Me,{p:[0,2.45,0]}),n.cyl(.015,.015,.7,de,{p:[0,2.7,0],seg:5}),n.box(.4,.22,.015,Me,{p:[.2,2.95,0]}),n.add(on([[-.4,0],[.4,0],[0,.9]],.06),"#3a1f28",{p:[0,.12,1.48]}),U(16,(i,s)=>n.ball(.05,"#ffe08a",{p:[Math.sin(s)*1.62,1.08,Math.cos(s)*1.62],det:1,glow:6}))},{light:[0,1,2.1]});E("fun","stage","S\xE2n kh\u1EA5u",1.4,(n,t)=>{N(n,2.6,.9,1.6,"#3a3044",[0,-.05,0]),n.box(2.5,.04,1.5,an,{p:[0,.41,0]});for(let e of[-1,1])N(n,.1,2,.1,de,[e*1.2,1.35,-.6]),N(n,.35,.75,.32,"#22242e",[e*1,.8,.45]),Un(n,.12,.02,"#5a6072",[e*1,.95,.62]),Un(n,.09,.02,"#5a6072",[e*1,.65,.62]);N(n,2.6,.12,.14,de,[0,2.35,-.6]),n.box(2.3,1.7,.04,tt(t,"#8a2f4a","#2f3f8a","#2f6a5a"),{p:[0,1.4,-.68]}),U(5,e=>n.ball(.085,["#ff5a8a","#5fd0ff","#ffd24d","#8aff9a","#c98aff"][e],{p:[e*.5-1,2.22,-.5],det:2,glow:7})),n.cyl(.012,.012,.7,"#c8ced8",{p:[0,.77,.3],seg:5}),n.ball(.045,"#22242e",{p:[0,1.14,.31],det:1})},{v:3,oval:[1.45,.95],light:[0,1.6,.5]});E("fun","pool","H\u1ED3 b\u01A1i",1.5,(n,t)=>{n.add(oe(2.9,.6,1.8,.05),"#e8dcc8",{p:[0,-.2,0],top:"#f6eee0"}),n.box(2.4,.02,1.3,"#3fc0dc",{p:[0,.105,0],glow:.5});for(let e of[-.32,.32])n.box(2.3,.01,.035,"#c8f4ff",{p:[0,.12,e],glow:.4});for(let e of[-.12,.12])n.add(fe(.14,.02,6,14,ot),"#d5dae6",{p:[1.22,.12,e]});n.push([-.5,.16,.2]),U(8,e=>n.add(new ni(.2,.065,8,6,ot/4),e%2?"#ffffff":tt(t,"#ff5a6a","#ffb42e","#5fb8ff"),{r:[Ct,0,e*ot/4]})),n.pop(),N(n,.7,.06,.3,"#8fc0d8",[-1.3,.4,0]),N(n,.1,.35,.25,Ml,[-1.4,.22,0])},{v:3,oval:[1.5,.95]});E("fun","chess","B\xE0n c\u1EDD",.55,(n,t)=>{n.cyl(.12,.2,.5,"#b8aca6",{p:[0,.22,0],seg:12}),N(n,.8,.07,.8,Dt,[0,.5,0]);for(let e=0;e<8;e++)for(let i=0;i<8;i++)n.box(.085,.015,.085,(e+i)%2?"#5b3a24":"#f4e4c4",{p:[e*.085-.2975,.54,i*.085-.2975]});for(let[e,i,s]of[[-2,-3,0],[1,-3,0],[2,-2,0],[-1,2,1],[0,3,1],[3,3,1]])n.cyl(.018,.032,.1,s?"#fffaf0":"#2a2530",{p:[e*.085+.04,.6,i*.085+.04],seg:8}),n.ball(.025,s?"#fffaf0":"#2a2530",{p:[e*.085+.04,.66,i*.085+.04],det:1});for(let e of[-1,1])n.cyl(.17,.15,.32,"#c3b8b4",{p:[0,.15,e*.68],seg:12})},{v:1});E("fun","target","Bia b\u1EAFn cung",.4,(n,t)=>{for(let e of[-.3,.3])n.bar([0,1.3,-.08],[e,0,.1],.03,Dt);n.bar([0,1.3,-.08],[0,0,-.45],.03,Dt),n.push([0,.85,.1],[-.12,0,0]),[["#f4f1ec",.42],["#2a2f3d",.34],["#3f8fc4",.26],["#e2463a",.18],["#ffd23f",.09]].forEach(([e,i],s)=>Un(n,i,.06+s*.012,e,[0,0,0])),n.bar([.08,.05,.05],[.14,.1,.5],.01,Ae,{seg:4}),n.box(.05,.05,.1,we,{p:[.145,.105,.5]}),n.pop()},{v:1});E("fun","bouncy","Nh\xE0 h\u01A1i",1.2,(n,t)=>{let e=tt(t,["#ff6a7a","#ffd34f","#5fb8ff"],["#8a63d2","#ff9fc0","#8fe0b0"]);N(n,1.9,.4,1.6,e[0],[0,.14,0],{q:.18});for(let i of[-.8,.8])for(let s of[-.65,.65])n.add(qt(.17,1.1),e[1],{p:[i,.85,s]}),n.add(Ft(.24,.4,12),e[2],{p:[i,1.7,s]});for(let i of[-.8,.8])n.add(qt(.12,1),e[2],{p:[i,.55,0],r:[Ct,0,0]});n.add(qt(.12,1.3),e[2],{p:[0,.55,-.65],r:[0,0,Ct]}),n.add(qt(.14,1.3),e[0],{p:[0,1.4,.65],r:[0,0,Ct]})},{v:2});E("fun","golf","L\u1ED7 golf mini",.7,(n,t)=>{n.add(oe(1.6,.4,.8,.15),Ae,{p:[0,-.1,0]}),n.add(oe(1.48,.03,.68,.01),"#5fc06a",{p:[0,.1,0]}),n.cyl(.06,.06,.02,"#1d2230",{p:[.5,.115,0],seg:12}),n.cyl(.012,.012,.8,"#ffffff",{p:[.5,.5,0],seg:5}),n.add(on([[0,0],[.3,.1],[0,.2]],.01),we,{p:[.5,.7,0]}),n.ball(.04,"#ffffff",{p:[-.4,.15,.1],det:1}),n.add(new te(.16,.16,.1,14,1,!1,0,ot),"#ffb42e",{p:[.05,.12,0],r:[0,0,0],s:[1,1,1]})},{v:1,oval:[.85,.45]});E("fun","ball","B\xF3ng b\xE3i bi\u1EC3n",.25,(n,t)=>{U(6,(e,i)=>n.add(new dn(.24,5,12,i,ot/3+.01),e%2?"#ffffff":[we,"#ffd34f",He][(e/2+t)%3],{p:[0,.23,0],r:[.4,0,.3]}))},{v:3,water:!0,bob:!0});E("fest","lion","\u0110\u1EA7u l\xE2n",.5,(n,t)=>{let e=tt(t,we,"#ffb42e","#4fb08a","#ff7fb0");n.add(Q(.42),e,{p:[0,.62,0],s:[1.1,.9,1]});for(let i of[-1,1])n.ball(.13,"#ffffff",{p:[i*.2,.78,.32],det:2}),n.ball(.07,"#1d2230",{p:[i*.2,.78,.43],det:1}),n.add(Ft(.09,.24,8),Me,{p:[i*.36,1,-.05],r:[0,0,-i*.5]}),n.add(fe(.15,.03,5,14),Me,{p:[i*.2,.78,.36]});n.box(.62,.1,.3,"#ffffff",{p:[0,.48,.34]}),n.box(.66,.08,.34,e,{p:[0,.36,.36]}),n.add(Ft(.07,.2,8),Me,{p:[0,1.08,.1]}),U(11,i=>n.ball(.05,"#fff6ea",{p:[i*.075-.375,.55,.5-Math.abs(i-5)*.025],det:1})),n.add(qt(.3,.5),Me,{p:[0,.42,-.6],r:[Ct,0,0]}),U(4,i=>n.add(fe(.31,.03,5,20),e,{p:[0,.42,-.4-i*.16]}));for(let i of[-1,1])for(let s of[-.75,-.1])n.cyl(.07,.08,.3,"#ffe08a",{p:[i*.17,.12,s],seg:8})});E("fest","neu","C\xE2y n\xEAu ng\xE0y T\u1EBFt",.4,(n,t)=>{Je(n,[[0,-.1,0],[.02,1.4,0],[.12,2.7,0],[.4,3.6,0],[.75,3.9,0]],.05,.02,"#94c04c",{sw:.1}),U(7,e=>n.add(Q(.18,6,4),"#5f9f36",{p:[.35+e*.07,3.55+e%3*.12,(e%2-.5)*.24],s:[1.1,.1,.3],r:[0,e,.3],sway0:.1})),n.box(.2,.9,.02,"#e2382c",{p:[.55,3.2,0],sway:-.08,sway0:.1}),n.ball(.12,"#e2382c",{p:[.76,3.65,0],det:2,glow:3}),U(4,(e,i)=>n.box(.1,.1,.02,Me,{p:[Math.cos(i)*.12+.1,2.4-e*.18,.06]}))},{v:1,light:[.7,3.5,.1]});E("fest","banhchung","B\xE1nh ch\u01B0ng, d\u01B0a h\u1EA5u",.45,(n,t)=>{N(n,1,.1,.7,"#b8321f",[0,.26,0]);for(let i of[-.4,.4])for(let s of[-.25,.25])N(n,.07,.26,.07,"#8a2618",[i,.1,s]);let e=(i,s,r,a)=>{n.push([i,s,r],[0,a,0]),N(n,.27,.13,.27,"#3f7a34",[0,0,0]),n.box(.28,.135,.03,"#e8d8a0"),n.box(.03,.135,.28,"#e8d8a0"),n.pop()};e(-.28,.38,-.08,0),e(-.02,.38,-.1,.1),e(-.15,.51,-.08,.3),n.ball(.17,"#3f8a3a",{p:[.32,.47,0],det:2}),n.box(.16,.16,.01,"#e2382c",{p:[.32,.47,.17],r:[0,0,.785]});for(let i of[-.3,.1])n.cyl(.03,.04,.16,"#e2382c",{p:[i,.39,.22],seg:8,glow:1})},{v:1});E("fest","fruit","M\xE2m ng\u0169 qu\u1EA3",.35,(n,t)=>{n.cyl(.14,.22,.28,Me,{p:[0,.12,0],seg:16}),n.cyl(.4,.3,.08,"#c9a24a",{p:[0,.28,0],seg:22}),U(6,(e,i)=>n.add(fe(.18,.045,6,8,1.9),"#9ccc3a",{p:[Math.cos(i)*.1,.4,Math.sin(i)*.1-.05],r:[0,-i,.8]})),U(7,(e,i)=>n.ball(.095,["#ff9a1f","#e8364a","#ffd23f"][e%3],{p:[Math.cos(i)*.24,.4,Math.sin(i)*.24],det:2})),n.ball(.15,"#e8c03a",{p:[0,.56,0],det:2}),n.add(Q(.1,10,8),"#e85a8a",{p:[.13,.56,.12],s:[.8,1.3,.8]})},{v:1});E("fest","cracker","D\xE2y ph\xE1o \u0111\u1ECF",.3,(n,t)=>{n.cyl(.04,.05,1.9,Dt,{p:[0,.8,0],seg:7}),n.bar([0,1.65,0],[.42,1.65,0],.03,Dt),U(9,e=>{for(let i of[-1,1])n.add(new te(.04,.04,.16,8),"#e2382c",{p:[.38+i*.07,1.5-e*.13,0],r:[0,0,i*.7]})}),n.cyl(.05,.05,.1,Me,{p:[.38,1.6,0],seg:8}),n.cyl(.015,.05,.2,Me,{p:[.38,.28,0],seg:8})},{v:1});E("fest","starlan","\u0110\xE8n \xF4ng sao",.35,(n,t)=>{n.bar([0,-.1,0],[0,1.3,0],.025,"#c9a24a"),n.add(Ja(.46,.2,5,.08),tt(t,"#ff4a3a","#ffb42e","#4fc0ff","#8ae05a"),{p:[0,1.55,-.04],glow:3}),n.add(fe(.47,.02,5,32),Me,{p:[0,1.55,0]}),n.add(Ja(.2,.09,5,.1),"#fff0a0",{p:[0,1.55,-.05],glow:4})},{light:[0,1.5,.3]});E("fest","jack","B\xED ng\xF4 ma qu\xE1i",.35,(n,t)=>{U(8,(e,i)=>n.add(Q(.24,12,10),"#ee7a22",{p:[Math.cos(i)*.13,.27,Math.sin(i)*.13],s:[.75,1,.75],top:"#ff9c3f"})),n.cyl(.03,.05,.16,"#5f8f35",{p:[0,.56,0],r:[0,0,.2],seg:6});for(let e of[-1,1])n.add(on([[-.06,0],[.06,0],[0,.1]],.03),"#ffd23f",{p:[e*.12,.32,.28],glow:6});n.add(on([[-.17,.05],[-.09,.02],[-.05,.06],[0,.01],[.05,.06],[.09,.02],[.17,.05],[.08,-.07],[-.08,-.07]],.03),"#ffd23f",{p:[0,.2,.29],glow:6})},{v:1,light:[0,.5,.6]});E("fest","ghost","Con ma nh\u1ECF",.3,(n,t)=>{n.add(qt(.24,.3),"#fbfbff",{p:[0,.48,0],glow:.6}),U(6,(e,i)=>n.ball(.1,"#fbfbff",{p:[Math.cos(i)*.15,.17,Math.sin(i)*.15],det:2,glow:.6})),Ie(n,0,.62,.22,.08,.04),n.add(Q(.045,8,6),"#1d2230",{p:[0,.49,.235],s:[1,1.3,.4]});for(let e of[-1,1])n.ball(.03,"#ffb7c5",{p:[e*.14,.54,.19],det:1}),n.add(qt(.06,.1),"#fbfbff",{p:[e*.26,.48,.06],r:[0,0,e*1],glow:.6})},{v:1,float:.12,lift:.2,water:!0});E("fest","ginger","Nh\xE0 b\xE1nh g\u1EEBng",.9,(n,t)=>{Kn(n,1.6,1.4,"#fff6f0"),N(n,1.3,.85,1.1,"#b8703a",[0,.55,0]);let e=Di(n,1.3,1.1,.7,.97,"#8a4a24",.16);rs(n,e,1.3,.97,"#b8703a");for(let i of[-1,1])U(8,s=>n.ball(.065,["#ff5a6a","#ffd34f","#5fd08a","#ffffff"][s%4],{p:[s*.2-.7,1.12,i*.72],det:1}));U(9,i=>n.ball(.06,"#ffffff",{p:[i*.2-.8,1.76,0],det:1})),Nn(n,0,.12,.56,.34,.62,"#e2463a");for(let i of[-.42,.42])Gn(n,i,.62,.56,.2,.22),n.add(qt(.035,.7),"#ffffff",{p:[i*1.75,.4,.62]}),U(4,s=>n.add(fe(.036,.015,4,10),we,{p:[i*1.75,.12+s*.17,.62],r:[Ct+.5,0,0]}))},{v:1,light:[0,.8,1.2]});E("fest","candy","K\u1EB9o g\u1EADy",.3,(n,t)=>{let e=tt(t,"#e2382c","#3fa85a","#ff7fb0"),i=[[0,-.1,0],[0,.3,0],[0,.7,0],[0,1.1,0]];for(let s=0;s<=6;s++){let r=ot-s/6*ot;i.push([.22+Math.cos(r)*.22,1.15+Math.sin(r)*.24,0])}for(let s=1;s<i.length;s++){let r=s<4?4:1;for(let a=0;a<r;a++){let o=l=>i[s-1].map((c,h)=>ne(c,i[s][h],l));n.bar(o(a/r),o((a+1)/r),.075,(a+s)%2?e:"#ffffff",{seg:10})}}n.ball(.074,"#ffffff",{p:i[i.length-1],det:2})},{v:3});E("fest","sleigh","Xe tr\u01B0\u1EE3t tuy\u1EBFt",.8,(n,t)=>{let e=tt(t,"#c8281f","#2f7a4a");for(let i of[-.3,.3]){n.bar([-.7,.06,i],[.6,.06,i],.03,Me),n.add(fe(.18,.03,6,12,2.2),Me,{p:[.6,.24,i],r:[0,0,-Ct]});for(let s of[-.4,.25])n.bar([s,.06,i],[s,.28,i],.025,Me)}n.add(on([[-.75,0],[.55,0],[.75,.32],[.45,.18],[-.2,.2],[-.5,.75],[-.85,.8]],.62),e,{p:[0,.26,-.31]}),n.box(.4,.1,.54,"#fff6ea",{p:[-.3,.5,0]}),n.ball(.32,"#a8713f",{p:[-.62,.95,0],det:2});for(let[i,s,r,a]of[[-.5,1.22,.1,"#5fb8ff"],[-.75,1.2,-.1,"#ffd24d"]])N(n,.2,.2,.2,a,[i,s,r])},{v:2,oval:[.95,.4]});E("fest","reindeer","Tu\u1EA7n l\u1ED9c",.4,(n,t)=>{Hn(n,"#a8713f",{l:.42,r:.15,y:.5,lr:.035,belly:"#e8cfa8"}),n.add(qt(.075,.24),"#a8713f",{p:[0,.74,.32],r:[.5,0,0]}),n.add(Q(.12),"#b98253",{p:[0,.94,.44],s:[.9,.85,1.3]}),n.ball(.045,"#ff3a3a",{p:[0,.93,.6],det:1,glow:5}),Ie(n,0,.99,.52,.07,.018);for(let e of[-1,1])n.bar([e*.06,1.02,.4],[e*.2,1.28,.34],.018,"#7a5434"),n.bar([e*.14,1.17,.37],[e*.26,1.18,.42],.014,"#7a5434"),n.bar([e*.2,1.28,.34],[e*.16,1.42,.36],.014,"#7a5434");n.add(fe(.11,.025,5,16),"#e2382c",{p:[0,.72,.3],r:[1.1,0,0]})},{...Ve,v:1});E("fest","cake","B\xE1nh sinh nh\u1EADt",.55,(n,t)=>{let e=tt(t,"#ffb3c7","#fff0dc","#8a5a3a","#b8e0f5");n.cyl(.6,.6,.06,"#ffffff",{p:[0,.05,0],seg:28}),U(3,i=>{let s=.5-i*.14;n.cyl(s,s,.3,i%2?"#ffffff":e,{p:[0,.22+i*.3,0],seg:26}),U(Math.round(s*24),(r,a)=>n.ball(.045,i%2?e:"#ffffff",{p:[Math.cos(a)*s,.37+i*.3,Math.sin(a)*s],det:1}))}),U(5,(i,s)=>{n.cyl(.018,.018,.18,Ni[i],{p:[Math.cos(s)*.12,1.06,Math.sin(s)*.12],seg:6}),n.add(Ft(.022,.07,6),"#ffd24d",{p:[Math.cos(s)*.12,1.19,Math.sin(s)*.12],glow:7})})},{light:[0,1.4,0]});E("fest","heartarch","C\u1ED5ng c\u01B0\u1EDBi",.9,(n,t)=>{let e=Ht(t+2),i=tt(t,["#ffc4d5","#ffffff"],["#ffffff","#ffe8b0"],["#d5b8ff","#ffffff"]);for(let s of[-1,1])N(n,.08,2.1,.08,"#ffffff",[s*.8,.85,0]);N(n,1.8,.08,.08,"#ffffff",[0,1.9,0]),U(44,s=>{let r=s/43,a=r<.3?-.8:r>.7?.8:(r-.5)*4,o=r<.3?.2+r/.3*1.7:r>.7?.2+(1-r)/.3*1.7:1.92;n.ball(.09+e()*.06,s%4===0?"#7db548":i[s%2],{p:[a+(e()-.5)*.14,o+(e()-.5)*.12,(e()-.5)*.2],det:1})}),n.add(pm(.6,.06),"#ff5a7a",{p:[0,1.5,0],glow:1.5});for(let s of[-1,1])n.box(.3,1.4,.02,"#fffafc",{p:[s*.62,1.15,-.06],r:[0,0,s*.12],sway:-.05,sway0:.05})},{v:3});E("fest","fwbox","D\xE0n ph\xE1o hoa",.4,(n,t)=>{N(n,.7,.3,.5,we,[0,.15,0]),n.box(.72,.06,.52,Me,{p:[0,.2,0]});for(let e=0;e<4;e++)for(let i=0;i<2;i++)n.cyl(.06,.06,.3,Ni[(e+i)%5],{p:[e*.16-.24,.4,i*.2-.1],seg:9}),n.add(Ft(.07,.12,9),["#ffd34f","#5fb8ff"][(e+i)%2],{p:[e*.16-.24,.6,i*.2-.1]})},{v:1,spark:!0});E("fest","skylan","\u0110\xE8n tr\u1EDDi",.3,(n,t)=>{let e=tt(t,"#ffb84a","#ff8f5a","#ffd98a");n.cyl(.24,.17,.5,e,{p:[0,0,0],seg:16,glow:3.5,top:"#fff0c8"}),n.add(Ys(.24),e,{p:[0,.25,0],s:[1,.5,1],glow:2.5}),n.ball(.05,"#fff2a8",{p:[0,-.26,0],det:1,glow:8})},{v:3,float:.35,lift:2.8,water:!0,light:[0,0,0]});E("nature","iceberg","T\u1EA3ng b\u0103ng",1,(n,t)=>{Vn(n,t*5+4,0,.25,0,[1,1,.8],"#cfe8f8","#ffffff"),Vn(n,t+33,.75,0,.3,[.45,.5,.4],"#bfe0f5","#ffffff"),Vn(n,t+44,-.7,.05,-.1,[.5,.7,.45],"#d8eefa","#ffffff")},{water:!0,bob:!0});E("nature","volcano","N\xFAi l\u1EEDa nh\u1ECF",1.6,(n,t)=>{let e=Ht(4),i=new Os([[1.75,-.4],[1.35,.3],[.85,1.3],[.5,2.1],[.4,2.15],[.3,1.9]].map(r=>new ct(...r)),16),s=i.attributes.position;for(let r=0;r<s.count;r++){let a=.92+r*7919%17/17*.16;s.setX(r,s.getX(r)*a),s.setZ(r,s.getZ(r)*a)}i.computeVertexNormals(),n.add(i,"#5a4a4c",{top:"#7a5f58"}),n.cyl(.4,.4,.05,"#ff6a1f",{p:[0,2,0],seg:16,glow:5}),U(5,(r,a)=>{let o=[Math.cos(a)*.45,2.12,Math.sin(a)*.45];for(let l=1;l<5;l++){let c=.45+l*.2,h=[Math.cos(a+(e()-.5)*.3)*c,2.12-l*.42,Math.sin(a+(e()-.5)*.3)*c];n.bar(o,h,.09-l*.012,"#ff7a1f",{glow:4}),o=h}})},{v:1,water:!0,smoke:[0,2.3,0],light:[0,2.8,0]});E("nature","geyser","Su\u1ED1i n\u01B0\u1EDBc n\xF3ng",.8,(n,t)=>{U(11,(e,i)=>Vn(n,e+3,Math.cos(i)*.65,.02,Math.sin(i)*.65,[.22,.2,.2],e%2?"#b8a596":"#a08f88",null)),n.cyl(.6,.6,.06,"#6fd8d0",{p:[0,.06,0],seg:22,glow:.5}),n.cyl(.3,.3,.062,"#a8f0e8",{p:[0,.062,0],seg:18,glow:.5})},{v:1,spray:[0,.15,0],smoke:[0,.3,0]});E("nature","cave","Hang \u0111\xE1",1.4,(n,t)=>{U(9,e=>{let i=e/8*ot;Vn(n,e+21,Math.cos(i)*.95,Math.sin(i)*1.15-.05,.3,[.5,.46,.5],e%2?"#a08f88":"#8f7f7a",e>2&&e<6?"#7dac48":null)}),Vn(n,41,0,.6,-.5,[1.35,1.2,.8],"#8f7f7a"),n.add(new zi(.85,22),"#1a1620",{p:[0,.35,.32]}),n.ball(.05,"#ffd24d",{p:[-.2,.5,.36],det:1,glow:5}),n.ball(.05,"#ffd24d",{p:[.02,.5,.36],det:1,glow:5})},{v:1});E("nature","stones","V\xF2ng \u0111\xE1 c\u1ED5",1.4,(n,t)=>{U(8,(e,i)=>{if(n.push([Math.cos(i)*1.15,0,Math.sin(i)*1.15],[0,-i,0]),N(n,.28,1.7,.48,e%2?"#a89c98":"#978c8c",[0,.6,0],{var:.06}),n.pop(),e%2===0){let s=i+ot/8;n.push([Math.cos(s)*1.08,1.52,Math.sin(s)*1.08],[0,-s,0]),N(n,.32,.22,1.25,"#b8aca6",[0,0,0]),n.pop()}})},{v:1});E("nature","totem","T\u01B0\u1EE3ng \u0111\u1EA3o Ph\u1EE5c Sinh",.5,(n,t)=>{N(n,.6,1.9,.5,"#8f8789",[0,.7,0],{q:.12,top:"#b0a8a4"}),N(n,.66,.16,.3,"#9a9290",[0,1.35,.2]),N(n,.16,.5,.22,"#a39b98",[0,1.1,.32]),N(n,.34,.08,.12,"#7a7274",[0,.72,.26]);for(let e of[-1,1])N(n,.1,.5,.2,"#9a9290",[e*.33,1.1,0]),n.box(.14,.08,.04,"#4a4448",{p:[e*.17,1.24,.25]})},{v:1});E("nature","fossil","X\u01B0\u01A1ng kh\u1EE7ng long",.9,(n,t)=>{let e="#f0e6d0";Je(n,[[-1.1,.15,0],[-.6,.4,0],[0,.62,0],[.5,.55,0],[.85,.8,0]],.045,.06,e),U(6,i=>{let s=i*.17-.4;for(let r of[-1,1])Je(n,[[s,.58,0],[s,.5,r*.28],[s,.12,r*.3]],.028,.018,e)}),n.add(Q(.2),e,{p:[1,.88,0],s:[1.4,.8,.8]}),n.ball(.055,"#3a3038",{p:[.98,.94,.14],det:1}),U(5,i=>n.add(Ft(.02,.07,4),"#ffffff",{p:[1.02+i*.05,.73,.1],r:[ot,0,0]}))},{v:1,oval:[1.15,.4]});E("nature","seaweed","Rong bi\u1EC3n",.4,(n,t)=>{U(9,(e,i)=>{let s=.6+e%3*.25,r=Math.cos(i)*.22,a=Math.sin(i)*.22,o=tt(t,"#3f9a5a","#a8503f");Je(n,[[r,-.5,a],[r+.08,s*.3-.3,a],[r-.08,s*.65-.2,a],[r+.05,s,a]],.045,.015,o,{sw:.14})})},{v:2,water:!0,land:!1});E("nature","lily","L\xE1 s\xFAng",.5,(n,t)=>{let e=Ht(t+3);U(8,(i,s)=>{let r=i?.28+e()*.25:0;n.add(new te(.17,.16,.02,16,1,!1,.3,5.7),"#4fa85a",{p:[Math.cos(s)*r,.03+i*.004,Math.sin(s)*r],r:[0,s*2,0],top:"#7fcc6a"}),i%4===1&&U(6,(a,o)=>n.add(Q(.05,6,4),tt(t,"#ffffff","#ffb3d0","#d5b8ff","#ffe08a"),{p:[Math.cos(s)*r+Math.cos(o)*.05,.08,Math.sin(s)*r+Math.sin(o)*.05],s:[1,.8,1]}))})},{water:!0,land:!1});E("nature","bottle","Th\u01B0 trong chai",.3,(n,t)=>{n.push([0,.09,0],[0,.5,Ct-.15]),n.cyl(.09,.09,.3,"#8fd0b0",{seg:14}),n.cyl(.035,.08,.1,"#8fd0b0",{p:[0,.2,0],seg:12}),n.cyl(.04,.035,.09,"#c98f5a",{p:[0,.28,0],seg:9}),n.cyl(.05,.05,.24,"#fff3d0",{p:[0,0,.045],seg:9}),n.pop()},{v:1,water:!0,bob:!0});E("nature","wreck","X\xE1c t\xE0u \u0111\u1EAFm",1.4,(n,t)=>{n.push([0,.1,0],[.25,0,.16]);for(let e=0;e<9;e++){let i=e/8,s=i*2.6-1.3,r=Math.sin(.3+i*2.3)*.55;for(let a of[-1,1])Je(n,[[s,-.3,0],[s,.05,a*r],[s,.65+e%3*.1,a*r*1.1]],.05,.035,e%2?"#6b4c34":"#5b3f2a");if(e<8&&e!==4)for(let a of[-1,1])for(let o of[.1,.35])(e+(o>.2?1:0))%3&&n.box(.34,.2,.05,"#7a5838",{p:[s+.16,o,a*(r*1.02+.02)],var:.1})}n.bar([-1.4,-.3,0],[1.4,-.25,0],.07,"#5b3f2a"),n.bar([.1,0,0],[.35,1.9,.1],.06,"#6b4c34"),n.bar([0,1.4,-.4],[.55,1.35,.5],.035,"#6b4c34"),n.add(on([[0,0],[.7,-.1],[.5,-.7],[.1,-.5]],.02),"#d8ccb4",{p:[0,1.4,.1],sway0:.04}),n.pop()},{v:1,water:!0,oval:[1.5,.7]});var fu={...Ve,water:!0,land:!1,bob:!0},Hi=(n,t,e,i,s,r=.06,a={})=>{for(let o of[-1,1])n.add(a.cone?Ft(r,r*2.4,a.cone):Q(r,10,8),t,{p:[o*e,i,s],...a.r?{r:[0,0,-o*a.r]}:{},...a.s?{s:a.s}:{}})};E("animal","horse","Ng\u1EF1a",.5,(n,t)=>{let e=tt(t,"#9a5f34","#f4efe6","#3a3038","#d8a868"),i=tt(t,"#3a2418","#d8d0c8","#1d1820","#fff0d8");Hn(n,e,{l:.52,r:.19,y:.62,lr:.045}),n.add(qt(.1,.34),e,{p:[0,.95,.44],r:[.55,0,0]}),n.add(qt(.09,.2),e,{p:[0,1.18,.66],r:[1.15,0,0]}),U(5,s=>n.ball(.06,i,{p:[0,1.28-s*.1,.46-s*.055],det:1})),Hi(n,e,.06,1.33,.56,.03,{cone:5}),Ie(n,0,1.24,.62,.09,.02),Je(n,[[0,.72,-.44],[0,.6,-.58],[0,.32,-.6]],.055,.03,i)},Ve);E("animal","buffalo","Tr\xE2u",.6,(n,t)=>{let e=tt(t,"#4a4650","#8a7a78");Hn(n,e,{l:.66,r:.28,y:.55,lr:.07}),N(n,.28,.3,.36,e,[0,.72,.6],{q:.11}),n.add(Q(.1,10,8),"#2f2b34",{p:[0,.64,.8],s:[1.1,.8,.7]}),Ie(n,0,.8,.74,.12,.024);for(let i of[-1,1])Je(n,[[i*.12,.88,.52],[i*.36,.95,.45],[i*.42,1.12,.32]],.05,.02,"#d8d0c0");Hi(n,e,.2,.78,.5,.07,{s:[1.3,.5,.7]})},{...Ve,v:2});E("animal","goat","D\xEA",.35,(n,t)=>{let e=tt(t,"#f4efe6","#a87848","#5a545c");Hn(n,e,{l:.34,r:.15,y:.38,lr:.035}),n.add(qt(.06,.12),e,{p:[0,.56,.26],r:[.4,0,0]}),n.add(Q(.1),e,{p:[0,.7,.36],s:[.9,.95,1.25]}),n.add(Ft(.03,.12,6),"#e8e0d4",{p:[0,.56,.44],r:[ot,0,0]});for(let i of[-1,1])Je(n,[[i*.04,.78,.32],[i*.07,.9,.24],[i*.09,.92,.12]],.022,.01,"#8a7a68");Hi(n,e,.12,.72,.32,.05,{s:[1.3,.4,.7]}),Ie(n,0,.73,.43,.065,.016)},{...Ve,v:3});E("animal","deer","H\u01B0\u01A1u",.4,(n,t)=>{Hn(n,"#c98a4a",{l:.4,r:.15,y:.52,lr:.032,belly:"#fff0dc"});let e=Ht(t);if(U(9,()=>n.ball(.025,"#fff6e4",{p:[(e()<.5?-1:1)*.11,.6+e()*.05,(e()-.5)*.5],det:1})),n.add(qt(.07,.22),"#c98a4a",{p:[0,.76,.3],r:[.4,0,0]}),n.add(Q(.11),"#d89a5a",{p:[0,.96,.4],s:[.85,.85,1.3]}),n.ball(.028,"#2a2024",{p:[0,.94,.54],det:1}),Ie(n,0,1,.47,.07,.018),t%2===0)for(let i of[-1,1])Je(n,[[i*.05,1.04,.36],[i*.16,1.26,.3],[i*.12,1.46,.34]],.02,.012,"#8a6238"),n.bar([i*.14,1.22,.31],[i*.27,1.34,.38],.013,"#8a6238");Hi(n,"#c98a4a",.13,1.04,.34,.05,{s:[1.4,.5,.6]})},{...Ve,v:2});E("animal","bear","G\u1EA5u",.5,(n,t)=>{let e=tt(t,"#7a4f30","#f4f2ee","#3a3438"),i=tt(t,"#c99a6a","#e0dcd4","#8a7460");Hn(n,e,{l:.42,r:.28,y:.42,lr:.09}),n.add(Q(.24),e,{p:[0,.74,.42]}),n.add(Q(.11),i,{p:[0,.68,.61],s:[1,.8,.9]}),n.ball(.035,"#1d1a20",{p:[0,.72,.7],det:1}),Ie(n,0,.8,.62,.1,.024),Hi(n,e,.17,.93,.38,.075)},{...Ve,v:3});E("animal","lionking","S\u01B0 t\u1EED",.5,(n,t)=>{Hn(n,"#e0a850",{l:.46,r:.19,y:.42,lr:.055}),U(12,(e,i)=>n.ball(.12,"#9a5524",{p:[Math.cos(i)*.2,.74+Math.sin(i)*.2,.32],det:1,var:.08})),n.add(Q(.2),"#e8b660",{p:[0,.74,.4]}),n.add(Q(.09),"#fff0d5",{p:[0,.67,.56],s:[1.2,.8,.8]}),n.ball(.035,"#5a3024",{p:[0,.72,.63],det:1}),Ie(n,0,.8,.57,.085,.022),Je(n,[[0,.5,-.4],[0,.62,-.62],[0,.5,-.76]],.03,.022,"#e0a850"),n.ball(.06,"#9a5524",{p:[0,.47,-.78],det:1})},{...Ve,v:1});E("animal","tiger","H\u1ED5",.5,(n,t)=>{let e=tt(t,"#f09030","#f4f2ee");Hn(n,e,{l:.48,r:.19,y:.4,lr:.055,belly:"#fff6ea"}),U(5,i=>n.add(fe(.185,.018,5,16,ot),"#2a2024",{p:[0,.42,i*.13-.28],r:[0,0,0]})),n.add(Q(.2),e,{p:[0,.68,.42]}),n.add(Q(.09),"#fff6ea",{p:[0,.61,.58],s:[1.25,.8,.8]}),n.ball(.032,"#e07a7a",{p:[0,.66,.655],det:1}),Ie(n,0,.74,.59,.085,.022),Hi(n,e,.14,.85,.38,.06);for(let i of[-.06,0,.06])n.box(.02,.09,.02,"#2a2024",{p:[i,.85,.5],r:[-.6,0,0]});Je(n,[[0,.46,-.4],[0,.56,-.6],[0,.76,-.68]],.035,.03,e)},{...Ve,v:2});E("animal","elephant","Voi",.75,(n,t)=>{let e=tt(t,"#9aa2b0","#c8a8b0");Hn(n,e,{l:.55,r:.4,y:.75,lr:.13}),n.add(Q(.3),e,{p:[0,1.05,.68]}),Je(n,[[0,.98,.92],[0,.7,1.08],[0,.4,1.08],[0,.26,1.2]],.11,.055,e);for(let i of[-1,1])n.add(Q(.28,16,10),e,{p:[i*.36,1.05,.56],s:[.85,1.05,.22],r:[0,i*.5,0]}),n.add(Ft(.04,.3,8),"#fff8e8",{p:[i*.14,.78,1],r:[2.2,0,0]});Ie(n,0,1.12,.93,.15,.028),n.bar([0,.85,-.68],[0,.5,-.76],.025,e),t%2&&n.box(.62,.04,.5,"#e2463a",{p:[0,1.15,0]})},{...Ve,v:2});E("animal","giraffe","H\u01B0\u01A1u cao c\u1ED5",.55,(n,t)=>{let e="#f0c468";Hn(n,e,{l:.42,r:.19,y:.88,lr:.045}),n.bar([0,.98,.3],[0,2,.58],.09,e),n.add(Q(.13),e,{p:[0,2.08,.68],s:[.85,.8,1.5]});let i=Ht(5);U(14,s=>n.ball(.06,"#a8602c",{p:s<7?[(i()<.5?-1:1)*.15,.85+i()*.2,(i()-.5)*.5]:[(s%2?1:-1)*.065,1.05+(s-7)*.13,.33+(s-7)*.037],det:1,s:[.6,1,1]}));for(let s of[-1,1])n.bar([s*.05,2.16,.6],[s*.06,2.32,.56],.014,e),n.ball(.03,"#6b3f1f",{p:[s*.06,2.33,.56],det:1});Ie(n,0,2.13,.72,.095,.02),Hi(n,e,.13,2.14,.58,.05,{s:[1.4,.4,.6]})},{...Ve,v:1});E("animal","monkey","Kh\u1EC9",.3,(n,t)=>{let e=tt(t,"#8a5a34","#5a4a48"),i="#f0cca0";n.add(Q(.17),e,{p:[0,.22,0],s:[1,1.15,.9]}),n.add(Q(.12),i,{p:[0,.22,.08],s:[.9,1.1,.6]}),n.add(Q(.16),e,{p:[0,.52,.03]}),n.add(Q(.115),i,{p:[0,.49,.11],s:[1.05,.9,.6]}),Hi(n,i,.17,.53,.02,.055),Ie(n,0,.54,.17,.05,.02);for(let s of[-1,1])n.add(qt(.04,.18),e,{p:[s*.19,.26,.08],r:[.6,0,s*.4]}),n.add(qt(.045,.12),e,{p:[s*.12,.06,.14],r:[1.3,0,0]});Je(n,[[0,.12,-.15],[.1,.14,-.34],[.2,.34,-.38],[.12,.46,-.34]],.025,.02,e),n.add(fe(.09,.028,5,8,1.9),"#ffd83f",{p:[.18,.34,.2],r:[0,0,1]})},{...Ve,v:2});E("animal","frog","\u1EBEch",.22,(n,t)=>{let e=tt(t,"#6fc04a","#e8963a","#4aa8d8");n.add(Q(.15),e,{p:[0,.12,0],s:[1.1,.8,1.1]}),n.add(Q(.12),"#f4f8d8",{p:[0,.09,.05],s:[1,.7,1]});for(let i of[-1,1])n.ball(.05,e,{p:[i*.08,.23,.06],det:2}),n.ball(.03,"#ffffff",{p:[i*.08,.24,.09],det:1}),n.ball(.018,"#1d2230",{p:[i*.08,.245,.112],det:1}),n.add(qt(.04,.1),e,{p:[i*.15,.06,-.05],r:[Ct,0,i*.5]}),n.add(Q(.045,8,5),e,{p:[i*.12,.02,.13],s:[1,.4,1.4]})},{...Ve,v:3,water:!0,bob:!0});E("animal","turtle","R\xF9a",.35,(n,t)=>{let e=tt(t,"#8aa84a","#7ab0a0");n.add(Ys(.27,18,10),tt(t,"#5a7a34","#8a6a3a"),{p:[0,.1,0],s:[1,.75,1.15],top:"#a8b85a"}),n.add(fe(.27,.035,6,22),"#c9b06a",{p:[0,.1,0],r:[Ct,0,0],s:[1,1.15,1]}),U(6,(i,s)=>n.ball(.055,"#c8cc7a",{p:[Math.cos(s)*.15,.25,Math.sin(s)*.17],s:[1,.5,1],det:1})),n.add(Q(.09),e,{p:[0,.17,.39],s:[.9,.9,1.1]}),Ie(n,0,.2,.45,.05,.016);for(let i of[-1,1])for(let s of[-1,1])n.add(Q(.08,8,6),e,{p:[i*.22,.05,s*.2],s:[1,.6,1.2]})},{...Ve,v:2,water:!0});E("animal","swan","Thi\xEAn nga",.4,(n,t)=>{let e=tt(t,"#ffffff","#2f2f3a");n.add(Q(.25),e,{p:[0,.16,0],s:[.85,.7,1.35]}),Je(n,[[0,.22,.26],[0,.45,.38],[0,.66,.3],[0,.78,.36]],.06,.045,e),n.add(Q(.075),e,{p:[0,.8,.4],s:[.9,.85,1.2]}),n.add(Ft(.035,.13,7),"#ff7a2a",{p:[0,.78,.52],r:[Ct,0,0]}),Ie(n,0,.82,.44,.05,.013);for(let i of[-1,1])n.add(Q(.2,12,8),e,{p:[i*.16,.26,-.08],s:[.35,.8,1.35],r:[-.25,0,0]})},{...Ve,v:2,water:!0,bob:!0});E("animal","flamingo","H\u1ED3ng h\u1EA1c",.3,(n,t)=>{let e=tt(t,"#ff8fae","#ffb0a0");n.cyl(.014,.014,.6,"#e8708a",{p:[.05,.28,0],seg:5}),n.bar([-.05,.55,0],[-.05,.36,.12],.014,"#e8708a"),n.bar([-.05,.36,.12],[-.03,.42,-.04],.014,"#e8708a"),n.add(Q(.17),e,{p:[0,.68,0],s:[.8,.8,1.3],top:"#ffd0dc"}),Je(n,[[0,.74,.18],[0,.95,.3],[0,1.15,.2],[0,1.26,.28]],.04,.03,e),n.add(Q(.06),e,{p:[0,1.27,.31]}),n.add(Ft(.028,.13,6),"#2a2024",{p:[0,1.22,.39],r:[2.2,0,0]}),Ie(n,0,1.29,.345,.04,.011)},{...Ve,v:2,water:!0});E("animal","owl","C\xFA m\xE8o",.25,(n,t)=>{let e=tt(t,"#8a6238","#e8e4dc","#6a5a70");n.cyl(.04,.05,.7,wi,{p:[0,.25,0],seg:7}),n.bar([-.2,.6,0],[.2,.6,0],.03,wi),n.add(Q(.17),e,{p:[0,.8,0],s:[1,1.2,.9]}),n.add(Q(.12),"#f4e4c4",{p:[0,.75,.07],s:[.9,1.1,.65]});for(let i of[-1,1])n.ball(.065,"#ffe08a",{p:[i*.07,.9,.12],det:2,glow:2}),n.ball(.032,"#1d1a20",{p:[i*.07,.9,.175],det:1}),n.add(Ft(.04,.1,4),e,{p:[i*.1,1.03,.02],r:[0,0,-i*.3]}),n.add(Q(.1,10,8),e,{p:[i*.16,.78,-.01],s:[.35,1.3,.8]});n.add(Ft(.022,.07,5),"#ffa02e",{p:[0,.85,.18],r:[2.4,0,0]})},{v:3});E("animal","parrot","V\u1EB9t",.3,(n,t)=>{let e=tt(t,["#e2382c","#ffd23f","#3f8fe0"],["#3fae4a","#ffd23f","#e2382c"],["#2f7fe0","#ffc02e","#ffc02e"]);n.cyl(.035,.05,.9,Dt,{p:[0,.4,0],seg:7}),n.bar([-.22,.86,0],[.22,.86,0],.025,Dt),n.add(Q(.12),e[0],{p:[0,1.02,0],s:[.9,1.35,.9]}),n.ball(.095,e[0],{p:[0,1.23,.03],det:2}),n.add(Ft(.035,.1,6),"#2a2a34",{p:[0,1.2,.14],r:[2.3,0,0]}),Ie(n,0,1.25,.1,.055,.015);for(let i of[-1,1])n.add(Q(.09,10,8),e[2],{p:[i*.1,1,-.03],s:[.35,1.5,.8]});n.add(qt(.03,.28),e[1],{p:[0,.75,-.1],r:[.25,0,0]})},{v:3});E("animal","butterfly","\u0110\xE0n b\u01B0\u1EDBm",.4,(n,t)=>{U(5,(e,i)=>{n.push([Math.cos(i)*.32,e*.14,Math.sin(i)*.32],[-.5,i*2,0]);let s=tt(e+t,"#ff9a3c","#5fb8ff","#ffd34f","#ff8fc8","#c98aff");for(let r of[-1,1])n.add(Q(.08,8,5),s,{p:[r*.07,.03,0],s:[1,1.1,.12],r:[0,r*.5,r*.4],glow:.5,sway0:.05}),n.add(Q(.055,8,5),s,{p:[r*.055,-.06,0],s:[1,1,.12],r:[0,r*.5,0],glow:.5,sway0:.05});n.add(qt(.012,.1),"#2a2024"),n.pop()})},{float:.18,lift:.6,water:!0,v:3});E("animal","gull","H\u1EA3i \xE2u bay",.5,(n,t)=>{U(3,(e,i)=>{n.push([Math.cos(i)*.6,e*.3,Math.sin(i)*.5],[0,i+1,.1]),n.add(qt(.07,.24),"#ffffff",{r:[Ct,0,0]}),n.ball(.07,"#ffffff",{p:[0,.03,.22],det:2}),n.add(Ft(.02,.08,5),"#ffb02e",{p:[0,.02,.31],r:[Ct,0,0]});for(let s of[-1,1])n.box(.34,.02,.15,"#f0f4fa",{p:[s*.2,.07,0],r:[0,0,s*.3]}),n.box(.28,.02,.11,"#8a96a8",{p:[s*.49,.09,-.03],r:[0,s*.2,-s*.15]});n.pop()})},{v:1,float:.3,lift:3,water:!0});E("animal","eagle","\u0110\u1EA1i b\xE0ng",.5,(n,t)=>{n.add(qt(.11,.32),"#5a3a24",{r:[Ct,0,0]}),n.ball(.11,"#ffffff",{p:[0,.06,.3],det:2}),n.add(Ft(.035,.13,6),"#ffb02e",{p:[0,.04,.42],r:[Ct+.3,0,0]}),Ie(n,0,.1,.37,.06,.015);for(let e of[-1,1])n.box(.5,.03,.28,"#6b4630",{p:[e*.32,.08,.02],r:[0,0,e*.22]}),n.box(.42,.025,.22,"#4a2f1e",{p:[e*.74,.15,-.02],r:[0,e*.15,e*.08]});n.box(.2,.02,.24,"#ffffff",{p:[0,0,-.34]})},{v:1,float:.3,lift:3.6,water:!0});E("animal","squirrel","S\xF3c",.22,(n,t)=>{let e=tt(t,"#b8602c","#7a7480");n.add(Q(.1),e,{p:[0,.13,0],s:[.9,1.3,1]}),n.add(Q(.07),"#fff0dc",{p:[0,.13,.05],s:[.8,1.2,.7]}),n.add(Q(.085),e,{p:[0,.32,.04]}),Hi(n,e,.05,.42,.02,.022,{cone:6}),Ie(n,0,.34,.11,.04,.014),Je(n,[[0,.06,-.1],[0,.22,-.24],[0,.42,-.2],[0,.5,-.3]],.07,.08,e),n.ball(.08,e,{p:[0,.5,-.28],det:2}),n.ball(.04,"#8a5a30",{p:[0,.2,.14],det:1})},{...Ve,v:2});E("animal","hedgehog","Nh\xEDm",.22,(n,t)=>{n.add(Q(.14),"#e8c8a0",{p:[0,.11,.04],s:[.95,.8,1.2]});let e=Ht(4);U(46,()=>{let i=e()*ot*2,s=e()*Ct,r=Math.cos(i)*Math.cos(s),a=Math.sin(s),o=Math.sin(i)*Math.cos(s);o>.55||n.add(Ft(.022,.12,4),e()<.5?"#6b4a34":"#8a6a4c",{p:[r*.15,.13+a*.12,o*.17-.02],r:[o*1.3,0,-r*1.3]})}),n.ball(.025,"#1d1a20",{p:[0,.12,.24],det:1}),Ie(n,0,.16,.185,.045,.013)},{...Ve,v:1});E("animal","koala","G\u1EA5u koala",.35,(n,t)=>{n.cyl(.09,.12,1.4,"#8a6a4c",{p:[0,.6,-.1],seg:9}),Sl(n,0,1.5,-.1,[.42,.3,.42],"#4a8a50","#9cc870"),n.add(Q(.17),"#9aa0ae",{p:[0,.62,.1],s:[1,1.15,.9]}),n.add(Q(.15),"#a8aebc",{p:[0,.9,.1]}),Hi(n,"#a8aebc",.16,.99,.08,.08),Hi(n,"#ffd0d5",.16,.99,.12,.05),n.add(Q(.045,8,6),"#2a2a34",{p:[0,.89,.245],s:[.8,1.2,.6]}),Ie(n,0,.94,.22,.065,.018);for(let e of[-1,1])n.add(qt(.045,.16),"#9aa0ae",{p:[e*.13,.72,0],r:[Ct,0,0]}),n.add(qt(.05,.14),"#9aa0ae",{p:[e*.12,.48,0],r:[Ct,0,0]})},{v:1});E("animal","camel","L\u1EA1c \u0111\xE0",.55,(n,t)=>{let e="#d8a868";Hn(n,e,{l:.5,r:.2,y:.72,lr:.045});for(let i of[-.17,.17])n.add(Q(.15),"#c99858",{p:[0,.95,i],s:[.9,1.1,.9]});Je(n,[[0,.75,.4],[0,.72,.62],[0,1,.74],[0,1.2,.74]],.085,.065,e),n.add(Q(.1),e,{p:[0,1.24,.83],s:[.85,.8,1.5]}),Ie(n,0,1.29,.84,.075,.018),Hi(n,e,.08,1.34,.74,.03),n.box(.44,.03,.16,tt(t,we,He),{p:[0,.93,0]})},{...Ve,v:2});E("animal","dino","Kh\u1EE7ng long b\u1EA1o ch\xFAa",.7,(n,t)=>{let e=tt(t,"#6fae4a","#c9683c","#5a8ac0"),i="#e8e0a8";n.add(qt(.27,.35),e,{p:[0,.85,0],r:[.9,0,0]}),n.add(qt(.19,.3),i,{p:[0,.8,.1],r:[.9,0,0]}),N(n,.36,.32,.55,e,[0,1.42,.45],{q:.12}),N(n,.3,.08,.42,i,[0,1.24,.48]),U(5,s=>n.add(Ft(.02,.07,4),"#ffffff",{p:[.15,1.28,.3+s*.1],r:[ot,0,0]})),U(5,s=>n.add(Ft(.02,.07,4),"#ffffff",{p:[-.15,1.28,.3+s*.1],r:[ot,0,0]})),Ie(n,0,1.53,.45,.18,.035),Je(n,[[0,.75,-.25],[0,.5,-.6],[0,.35,-.95],[0,.4,-1.2]],.19,.04,e);for(let s of[-1,1])n.add(qt(.13,.25),e,{p:[s*.2,.5,-.05]}),n.add(qt(.08,.24),e,{p:[s*.2,.22,-.02]}),n.add(Q(.12,8,6),e,{p:[s*.2,.07,.06],s:[1,.6,1.5]}),n.bar([s*.22,1.02,.28],[s*.24,.9,.46],.035,e);U(6,s=>n.add(Ft(.06,.15,4),"#ffb42e",{p:[0,1.32-s*.2,.1-s*.13],r:[-.8,0,0]}))},{...Ve,v:3});E("animal","longneck","Kh\u1EE7ng long c\u1ED5 d\xE0i",1,(n,t)=>{let e=tt(t,"#5fa8a0","#8a9a5a","#9a7ab8");Hn(n,e,{l:.7,r:.4,y:.75,lr:.13,belly:"#e8ecc8"}),Je(n,[[0,.95,.6],[0,1.4,.95],[0,2,1.05],[0,2.4,1.2]],.2,.1,e),n.add(Q(.17),e,{p:[0,2.45,1.32],s:[.85,.8,1.35]}),Ie(n,0,2.52,1.38,.13,.028),Je(n,[[0,.8,-.65],[0,.6,-1.1],[0,.4,-1.5],[0,.45,-1.8]],.2,.04,e)},{...Ve,v:3,oval:[.6,1.2]});E("animal","dragon","R\u1ED3ng nh\u1ECF",.8,(n,t)=>{let e=tt(t,"#d8382f","#3f9a6a","#7a5fd8","#e8a02e"),i=tt(t,"#ffd98a","#e8f0a0","#ffd0f0","#fff0c0");n.add(qt(.24,.4),e,{p:[0,.62,0],r:[1,0,0]}),n.add(qt(.17,.36),i,{p:[0,.57,.08],r:[1,0,0]}),Je(n,[[0,.8,.28],[0,1.05,.4],[0,1.25,.42]],.13,.11,e),n.add(Q(.2),e,{p:[0,1.36,.48],s:[.95,.85,1.25]}),Ie(n,0,1.44,.62,.12,.03);for(let s of[-1,1])n.add(Ft(.045,.24,6),Me,{p:[s*.1,1.58,.34],r:[-.5,0,0]}),n.add(on([[0,0],[.95,.55],[.85,.1],[.6,.12],[.5,-.12],[.28,-.02]],.03),i,{p:[s*.16,.85,-.08],r:[0,s>0?.3:ot-.3,0],sway0:.02}),n.add(qt(.09,.15),e,{p:[s*.2,.25,.02]}),n.add(Q(.09,8,6),e,{p:[s*.2,.06,.1],s:[1,.6,1.5]});Je(n,[[0,.5,-.35],[0,.3,-.7],[.1,.25,-1],[.2,.4,-1.2]],.15,.04,e),n.add(Ft(.1,.2,4),Me,{p:[.22,.5,-1.26],r:[-.4,0,0]}),U(5,s=>n.add(Ft(.05,.13,4),Me,{p:[0,1.12-s*.13,.2-s*.14],r:[-.7,0,0]}))},Ve);var gm=(n,t,e,i=.55,s=.2)=>{n.add(Q(1,22,14),t,{p:[0,.12,0],s:[s,s*.95,i]}),n.add(Q(1,18,12),e,{p:[0,.06,.02],s:[s*.88,s*.8,i*.9]})};E("animal","dolphin","C\xE1 heo",.6,(n,t)=>{n.push([0,.1,0],[-.45,0,0]),gm(n,"#5a8ab8","#e8f2fa",.6,.19),n.add(qt(.05,.14),"#5a8ab8",{p:[0,.1,.64],r:[Ct,0,0]}),Ie(n,0,.17,.46,.13,.02),n.add(on([[-.14,0],[.14,0],[-.12,.26]],.03),"#4a7aa8",{p:[.015,.27,0],r:[0,Ct,0]});for(let e of[-1,1])n.add(Q(.12,8,5),"#4a7aa8",{p:[e*.2,.02,.15],s:[1.2,.2,.6],r:[0,0,-e*.5]}),n.add(Q(.13,8,5),"#4a7aa8",{p:[e*.11,.14,-.66],s:[1.2,.2,.7],r:[0,e*.5,0]});n.pop()},{...fu,v:1});E("animal","whale","C\xE1 voi",1.2,(n,t)=>{let e=tt(t,"#3f6fa8","#5a6a80");n.add(Q(1,26,16),e,{p:[0,.25,0],s:[.62,.55,1.15]}),n.add(Q(1,22,12),"#dfeaf4",{p:[0,.12,.06],s:[.57,.46,1.05]}),Ie(n,0,.3,.78,.44,.04),Je(n,[[0,.25,-.95],[0,.45,-1.3],[0,.85,-1.45]],.24,.1,e);for(let i of[-1,1])n.add(Q(.28,10,6),e,{p:[i*.24,.95,-1.5],s:[1.3,.22,.7],r:[0,i*.4,i*.3]}),n.add(Q(.26,10,6),e,{p:[i*.66,.05,.2],s:[1.2,.2,.6],r:[0,0,-i*.4]})},{...fu,v:2,spray:[0,.85,.3],oval:[.8,1.4]});E("animal","shark","C\xE1 m\u1EADp",.7,(n,t)=>{n.push([0,-.06,0]),gm(n,"#6a7a90","#f0f4f8",.75,.22),n.add(on([[-.2,0],[.2,0],[-.2,.4]],.04),"#5a6a80",{p:[.02,.28,0],r:[0,Ct,0]}),n.add(on([[-.14,-.2],[.1,0],[-.18,.36]],.04),"#5a6a80",{p:[.02,.14,-.78],r:[0,Ct,0]}),Ie(n,0,.2,.55,.13,.022);for(let e of[-1,1])n.add(Q(.17,8,5),"#5a6a80",{p:[e*.24,.04,.15],s:[1.2,.18,.6],r:[0,0,-e*.3]});n.pop()},{...fu,v:1});E("animal","koi","\u0110\xE0n c\xE1 koi",.5,(n,t)=>{U(5,(e,i)=>{n.push([Math.cos(i)*.3,0,Math.sin(i)*.3],[0,-i+.4,0],.8);let s=tt(e+t,"#ff7a2e","#ffffff","#e8364a","#ffc02e","#ffffff");n.add(Q(1,14,8),s,{p:[0,.02,0],s:[.065,.06,.2]}),n.ball(.04,"#ff5a2e",{p:[0,.06,.05],det:1,s:[1,.5,1.3]}),n.add(Ft(.07,.14,4),s,{p:[0,.02,-.24],r:[Ct,0,0],s:[1,1,.25]}),n.pop()})},{water:!0,land:!1,bob:!0,v:3});E("animal","octopus","B\u1EA1ch tu\u1ED9c",.5,(n,t)=>{let e=tt(t,"#e0608a","#8a63d2","#ff8a4a");n.add(Q(.28),e,{p:[0,.48,0],s:[1,1.15,1],top:"#ffc4d8"}),Ie(n,0,.44,.26,.1,.045);for(let i of[-1,1])n.ball(.018,"#ffffff",{p:[i*.1+.015,.46,.3],det:1});U(8,(i,s)=>Je(n,[[Math.cos(s)*.16,.22,Math.sin(s)*.16],[Math.cos(s)*.38,.06,Math.sin(s)*.38],[Math.cos(s+.3)*.55,.08,Math.sin(s+.3)*.55],[Math.cos(s+.5)*.58,.24,Math.sin(s+.5)*.58]],.07,.03,e))},{...Ve,v:3,water:!0,bob:!0});E("animal","seal","H\u1EA3i c\u1EA9u",.4,(n,t)=>{let e=tt(t,"#7a8498","#e8ecf2");n.add(Q(1,20,12),e,{p:[0,.16,-.08],s:[.2,.17,.46]}),n.add(qt(.12,.16),e,{p:[0,.32,.24],r:[.3,0,0]}),n.add(Q(.13),e,{p:[0,.48,.3]}),n.add(Q(.06),"#f4f6fa",{p:[0,.44,.41],s:[1.2,.8,.8]}),n.ball(.022,"#1d2230",{p:[0,.47,.46],det:1}),Ie(n,0,.51,.4,.06,.022);for(let i of[-1,1])n.add(Q(.11,8,5),e,{p:[i*.22,.05,.15],s:[1.2,.3,.6]}),n.add(Q(.09,8,5),e,{p:[i*.08,.14,-.56],s:[.8,.3,1.3],r:[0,i*.4,0]});n.ball(.11,we,{p:[0,.7,.36],det:2})},{...Ve,v:2,water:!0});var Mr=["#f5cba7","#e0a878","#b87a50","#ffdcc0"];function Wi(n,t={}){let{shirt:e=He,pants:i="#3a4a6a",skin:s=Mr[0],hair:r="#3a2a20",dress:a,armL:o=.25,armR:l=-.25,fwdL:c=0,fwdR:h=0,long:d}=t;if(a)n.add(Ft(.23,.46,16),a,{p:[0,.25,0]});else for(let f of[-1,1])n.add(qt(.06,.18),i,{p:[f*.08,.16,0]}),n.add(Q(.07,8,5),"#3a3038",{p:[f*.08,.03,.03],s:[.9,.6,1.3]});n.add(qt(.13,.17),e,{p:[0,.46,0]});for(let[f,u,g]of[[-1,o,c],[1,l,h]])n.push([f*.15,.55,0],[-g,0,-u]),n.add(qt(.042,.16),e,{p:[0,-.09,0]}),n.ball(.045,s,{p:[0,-.22,0],det:1}),n.pop();n.ball(.15,s,{p:[0,.76,.01],det:2}),Ie(n,0,.77,.145,.055,.017);for(let f of[-1,1])n.ball(.022,"#ff9f9a",{p:[f*.09,.725,.12],det:1});r&&(n.add(Ys(.163,16,10),r,{p:[0,.77,-.015],r:[-.25,0,0]}),d&&n.add(qt(.1,.16),r,{p:[0,.66,-.09]}))}var xm=n=>n.add(Ft(.29,.18,20),"#f0d898",{p:[0,.93,0],top:"#fff0c4"}),Ui={...Ve};E("folk","farmer","B\xE1c n\xF4ng d\xE2n",.28,(n,t)=>{Wi(n,{shirt:tt(t,"#6b4a34","#3f5f8a","#7a7f5a","#8a3f4a"),skin:Mr[1],armR:-.5,fwdR:.5}),xm(n),n.bar([.26,0,.16],[.24,1.05,.1],.018,Ae),n.box(.16,.04,.1,"#8a909c",{p:[.26,.03,.2]})},Ui);E("folk","aodai","C\xF4 g\xE1i \xE1o d\xE0i",.28,(n,t)=>{let e=tt(t,"#ffffff","#ff8fb0","#8fc8e8","#ffd34f");Wi(n,{shirt:e,pants:"#ffffff",skin:Mr[3],long:!0}),n.add(new te(.13,.2,.42,14,1,!0),e,{p:[0,.27,0]}),xm(n)},Ui);E("folk","fisher","Ng\u01B0\u1EDDi c\xE2u c\xE1",.3,(n,t)=>{Wi(n,{shirt:tt(t,"#ffc02e",He,we,ai),pants:"#4a5a4a",fwdL:1.1,fwdR:1.1}),n.cyl(.21,.21,.025,"#c9a868",{p:[0,.86,0],seg:16}),n.cyl(.13,.14,.1,"#d8b878",{p:[0,.9,0],seg:14}),n.bar([.1,.48,.2],[.2,1.3,1],.014,"#8a5a34"),n.bar([.2,1.3,1],[.2,.05,1.1],.004,"#ffffff",{seg:3}),n.cyl(.08,.07,.14,He,{p:[-.3,.07,.05],seg:10})},{...Ui,water:!1});E("folk","kid","Em b\xE9 th\u1EA3 b\xF3ng",.28,(n,t)=>{n.push([0,0,0],[0,0,0],.8),Wi(n,{shirt:tt(t,"#ffd34f","#ff8fb0","#7fd0a0","#8fc8ff"),pants:tt(t,He,"#8a63d2",we,"#e8963a"),skin:Mr[t%4],armR:-2.5,long:t%2===1}),n.pop(),n.bar([.24,.62,0],[.34,1.4,0],.005,"#ffffff",{seg:3}),U(3,e=>n.add(Q(.14,14,10),Ni[(e+t)%5]==="#ffffff"?"#5fb8ff":Ni[(e+t)%5],{p:[.34+(e-1)*.16,1.5+(e===1?.14:0),0],s:[1,1.2,1],glow:.3,sway0:.05}))},Ui);E("folk","chef","\u0110\u1EA7u b\u1EBFp",.28,(n,t)=>{Wi(n,{shirt:"#ffffff",pants:"#3a3f52",skin:Mr[t%4],fwdR:1.2,hair:null}),n.cyl(.14,.13,.14,"#ffffff",{p:[0,.92,0],seg:14}),U(5,(e,i)=>n.ball(.09,"#ffffff",{p:[Math.cos(i)*.08,1.03,Math.sin(i)*.08],det:1})),n.box(.1,.05,.02,we,{p:[0,.62,.11]}),n.cyl(.14,.1,.03,"#4a5060",{p:[.17,.5,.3],seg:14}),n.add(Q(.05,8,5),"#ffd23f",{p:[.17,.53,.3],s:[1.2,.4,1.2]})},Ui);E("folk","knight","Hi\u1EC7p s\u0129",.3,(n,t)=>{let e=tt(t,we,He,"#8a63d2","#e8a02e");Wi(n,{shirt:"#b8c0ce",pants:"#8a94a6",armR:-.6,hair:null}),n.ball(.17,"#c8d0dc",{p:[0,.77,0],det:2}),n.box(.22,.035,.06,"#22283a",{p:[0,.78,.145]}),n.add(qt(.03,.14),e,{p:[0,1,-.04],r:[.6,0,0]}),n.add(on([[-.14,.17],[.14,.17],[.14,-.05],[0,-.2],[-.14,-.05]],.03),e,{p:[-.24,.42,.12]}),n.add(Ja(.07,.03,5,.01),Me,{p:[-.24,.45,.15]}),n.box(.035,.62,.015,"#e8eef6",{p:[.32,.68,.08]}),n.box(.16,.03,.03,Me,{p:[.32,.38,.08]})},Ui);E("folk","santa","\xD4ng gi\xE0 Noel",.35,(n,t)=>{Wi(n,{shirt:"#d8322c",pants:"#d8322c",hair:null,armR:-2.2}),n.add(Q(.2),"#d8322c",{p:[0,.44,.02],s:[1,.95,.95]}),n.add(fe(.195,.025,6,20),"#2a2024",{p:[0,.42,.02],r:[Ct,0,0]}),n.box(.07,.06,.02,Me,{p:[0,.42,.22]}),n.add(Q(.13),"#ffffff",{p:[0,.66,.1],s:[1,1.1,.6]}),n.ball(.025,"#ff8f8a",{p:[0,.755,.165],det:1}),n.add(fe(.14,.04,7,18),"#ffffff",{p:[0,.86,0],r:[Ct,0,0]}),n.add(Ft(.14,.3,12),"#d8322c",{p:[.03,1,-.02],r:[0,0,-.3]}),n.ball(.05,"#ffffff",{p:[.09,1.15,-.02],det:1}),n.ball(.2,"#8a5a34",{p:[-.3,.3,-.12],det:2})},{...Ui,v:1});E("folk","astro","Phi h\xE0nh gia",.3,(n,t)=>{Wi(n,{shirt:"#f4f6fa",pants:"#f4f6fa",hair:null,armR:-2.4}),N(n,.28,.34,.14,"#c8d0dc",[0,.48,-.17]),n.ball(.2,"#f4f6fa",{p:[0,.78,0],det:3}),n.add(Q(.16,16,10),tt(t,"#ffb84a","#3a5a9a"),{p:[0,.78,.07],s:[1,.8,.9],glow:.4}),n.box(.12,.08,.03,we,{p:[0,.5,.13]})},{...Ui,v:2});E("folk","pirate","C\u01B0\u1EDBp bi\u1EC3n",.3,(n,t)=>{Wi(n,{shirt:tt(t,"#8a2f3a","#2f4a7a"),pants:"#3a3038",skin:Mr[1],armR:-.9}),n.box(.3,.07,.24,Me,{p:[0,.36,0]}),n.add(Q(.17,14,8),"#22242e",{p:[0,.9,0],s:[1,.62,.9]}),n.add(on([[-.3,.02],[-.16,-.05],[.16,-.05],[.3,.02],[.13,.17],[0,.2],[-.13,.17]],.04),"#22242e",{p:[0,.9,.11],r:[-.12,0,0]}),n.ball(.04,"#ffffff",{p:[0,.97,.15],det:1}),n.add(Q(.04,8,6),"#22242e",{p:[.055,.775,.14],s:[1,1,.5]}),n.add(fe(.24,.018,5,14,1.7),"#d5dce8",{p:[.28,.62,.05],r:[0,0,-.4]})},{...Ui,v:2});E("folk","wizardman","Ph\xE1p s\u01B0",.3,(n,t)=>{let e=tt(t,"#5a3fa0","#2f5f9a","#2f7a5a");Wi(n,{shirt:e,dress:e,hair:null,armR:-.5}),n.add(Ft(.11,.34,12),"#f0f0f4",{p:[0,.56,.1],r:[ot,0,0]}),n.cyl(.24,.24,.025,e,{p:[0,.87,0],seg:18}),n.add(Ft(.15,.42,14),e,{p:[0,1.08,0],r:[-.12,0,.1]}),n.add(Ja(.05,.02,5,.01),Me,{p:[0,1,.13]}),n.bar([.27,0,.06],[.27,1.05,.06],.02,Dt),n.ball(.07,"#8ff0ff",{p:[.27,1.1,.06],det:2,glow:6})},{...Ui,v:3,light:[.27,1.1,.2]});E("folk","princess","C\xF4ng ch\xFAa",.3,(n,t)=>{let e=tt(t,"#ff9fc8","#8fc8ff","#ffe08a","#c8a8ff");Wi(n,{shirt:e,dress:e,skin:Mr[3],hair:tt(t,"#f0c050","#5a3424","#2a2024","#c8602c"),long:!0}),U(5,(i,s)=>n.add(Ft(.025,.08,5),Me,{p:[Math.cos(s)*.08,.95,Math.sin(s)*.08]})),n.add(fe(.08,.015,5,16),Me,{p:[0,.91,0],r:[Ct,0,0]})},Ui);E("folk","guitar","Ng\u01B0\u1EDDi ch\u01A1i \u0111\xE0n",.35,(n,t)=>{Wi(n,{shirt:tt(t,"#4a5a6a","#c9683c","#4f9070"),skin:Mr[t%4],fwdL:1,fwdR:.9,armL:-.3,armR:.2}),n.push([0,.42,.2],[0,0,.45]),n.add(Q(.12,14,8),"#c98a3a",{p:[-.08,0,0],s:[1.1,1,.4]}),n.add(Q(.09,12,8),"#c98a3a",{p:[.06,0,0],s:[1,1,.5]}),Un(n,.035,.01,"#3a2418",[0,0,.045]),n.box(.42,.035,.025,"#5b3a24",{p:[.3,0,.02]}),n.box(.09,.06,.03,"#3a2418",{p:[.53,0,.02]}),n.pop()},{...Ui,v:3});E("folk","minibot","Robot nh\u1ECF",.3,(n,t)=>{let e=tt(t,"#8fd0e8","#ffb06a","#b8e08a","#ffa8c0");N(n,.32,.32,.26,e,[0,.32,0],{q:.07}),N(n,.36,.28,.28,"#f4f6fa",[0,.64,0],{q:.1}),n.box(.28,.17,.02,"#1a2338",{p:[0,.64,.14]});for(let i of[-1,1])n.ball(.03,"#8ff3ff",{p:[i*.065,.65,.15],det:1,glow:4}),n.cyl(.05,.06,.16,"#59627c",{p:[i*.09,.08,0],seg:9}),n.add(qt(.035,.13),"#59627c",{p:[i*.21,.33,.03],r:[.3,0,i*.3]});n.cyl(.01,.01,.13,"#59627c",{p:[0,.83,0],seg:5}),n.ball(.035,"#ff6a5a",{p:[0,.91,0],det:1,glow:5})},Ui);var Qa="#e8f0ec";E("gauge","battery","C\u1ED9t pin",.5,(n,t)=>{n.cyl(.48,.52,.5,"#8a909c",{p:[0,-.05,0],seg:24}),n.cyl(.46,.46,.1,de,{p:[0,.25,0],seg:24}),n.cyl(.46,.46,.1,de,{p:[0,1.95,0],seg:24}),n.cyl(.18,.18,.14,"#c8ced8",{p:[0,2.06,0],seg:16}),U(6,(e,i)=>n.cyl(.03,.03,1.6,"#d5dae6",{p:[Math.cos(i)*.43,1.1,Math.sin(i)*.43],seg:6})),U(3,e=>n.add(fe(.43,.016,5,26),"#d5dae6",{p:[0,.7+e*.4,0],r:[Ct,0,0]}))},{v:1,gauge:"y",part:{off:[0,.3,0],f:n=>n.add(new te(.36,.36,1.6,24),Qa,{p:[0,.8,0],glow:1.6})}});E("gauge","thermo","C\u1ED9t nhi\u1EC7t k\u1EBF",.45,(n,t)=>{N(n,.8,.5,.5,"#a89c98",[0,-.05,0]),N(n,.62,2.5,.14,Mn,[0,1.4,0],{q:.06}),U(9,e=>n.box(e%4===0?.16:.1,.02,.02,"#5a6072",{p:[.2,.75+e*.2,.08]})),n.cyl(.075,.075,1.8,"#d5dae6",{p:[-.03,1.55,.06],seg:14}),n.ball(.17,"#ff5a4a",{p:[-.03,.5,.1],det:2,glow:1.5})},{v:1,gauge:"y",inv:!0,part:{off:[-.03,.62,.1],f:n=>n.add(new te(.07,.07,1.8,14),Qa,{p:[0,.9,0],glow:1.6})}});E("gauge","board","B\u1EA3ng g\u1ED7 c\xF3 thanh",.7,(n,t)=>{for(let e of[-.6,.6])N(n,.12,1.9,.12,Dt,[e,.7,0]);N(n,1.6,.8,.1,Ae,[0,1.3,.04]),N(n,1.5,.7,.1,tt(t,"#fff0d8","#2f4a3f","#24305a"),[0,1.3,.06]),n.box(1.24,.22,.03,"#2a3044",{p:[0,1.2,.115]}),Un(n,.09,.03,Me,[-.52,1.5,.115],{glow:1});for(let e of[1.54,1.46])n.box(.7,.035,.02,tt(t,"#8a6a4a","#e8f0e0","#d5e0ff"),{p:[.05,e,.115]});Di(n,1.7,.4,.22,1.7,Rn[0][0],.06)},{v:3,gauge:"x",oval:[.8,.25],part:{off:[-.6,1.2,.13],f:n=>n.box(1.2,.17,.03,Qa,{p:[.6,0,0],glow:1.6})}});E("gauge","hourglass","\u0110\u1ED3ng h\u1ED3 c\xE1t",.5,(n,t)=>{for(let e of[.12,1.72])n.cyl(.5,.5,.14,Dt,{p:[0,e,0],seg:22});U(4,(e,i)=>n.cyl(.04,.04,1.55,Ae,{p:[Math.cos(i)*.42,.92,Math.sin(i)*.42],seg:7})),n.add(fe(.09,.04,6,14),Me,{p:[0,.92,0],r:[Ct,0,0]});for(let e of[0,ot])U(8,(i,s)=>n.bar([Math.cos(s)*.34,e?.2:1.64,Math.sin(s)*.34],[Math.cos(s)*.07,.92,Math.sin(s)*.07],.008,"#d8eef5",{seg:4}));n.add(Ft(.3,.3,18),"#f0c868",{p:[0,.35,0]})},{v:1,gauge:"y",part:{off:[0,.94,0],f:n=>n.add(new te(.33,.05,.62,18),Qa,{p:[0,.31,0],glow:.8})}});E("gauge","flagpole","C\u1EDD b\xE1o m\u1EE9c",.35,(n,t)=>{n.cyl(.2,.26,.4,of,{p:[0,0,0],seg:14}),n.cyl(.035,.045,3.1,"#f6efe4",{p:[0,1.55,0],seg:8}),n.ball(.08,Me,{p:[0,3.14,0],det:1}),U(4,e=>n.box(.14,.02,.03,"#8a909c",{p:[0,.7+e*.6,0]}))},{v:1,gauge:"up",travel:2,part:{off:[.05,.75,0],f:n=>n.add(on([[0,-.25],[.85,-.12],[.65,0],[.85,.16],[0,.28]],.03),Qa,{p:[0,0,-.015],glow:.8,sway0:0})}});E("gauge","beacon","Th\xE1p \u0111\xE8n m\xE0u",.5,(n,t)=>{n.cyl(.4,.48,.5,"#8a909c",{p:[0,0,0],seg:20}),n.cyl(.13,.2,1.5,de,{p:[0,.95,0],seg:14}),n.cyl(.36,.28,.1,de,{p:[0,1.7,0],seg:20}),U(6,(e,i)=>n.cyl(.02,.02,.55,de,{p:[Math.cos(i)*.31,2,Math.sin(i)*.31],seg:5})),n.add(Ft(.42,.34,20),de,{p:[0,2.45,0]})},{v:1,gauge:"c",light:[0,2,.4],part:{off:[0,2,0],f:n=>n.add(Q(.26,20,14),Qa,{glow:5})}});var vm=n=>String(n).padStart(2,"0"),D3=n=>{if(n<=0)return"\u0111ang \u0111\u1EB7t l\u1EA1i";let t=Math.ceil(n/6e4),e=Math.floor(t/1440),i=Math.floor(t%1440/60),s=t%60;return e?`${e} ng\xE0y ${i} gi\u1EDD`:i?`${i} gi\u1EDD ${vm(s)} ph\xFAt`:`${s} ph\xFAt`},N3=n=>{let t=Math.max(0,Math.ceil(n/6e4));return t>=1440?`${Math.floor(t/1440)} ng\xE0y ${Math.floor(t%1440/60)}h`:t>=60?`${Math.floor(t/60)}h ${vm(t%60)}m`:t+"m"},wr={five:"Phi\xEAn 5 gi\u1EDD",week:"Quota tu\u1EA7n",fiveReset:"Gi\u1EDD \u0111\u1EB7t l\u1EA1i phi\xEAn",weekReset:"Gi\u1EDD \u0111\u1EB7t l\u1EA1i tu\u1EA7n",status:"Claude \u0111ang l\xE0m g\xEC"},du=[["light","H\u1EA3i \u0111\u0103ng","\u0111\xE8n s\xE1ng t\u1ED1i theo m\u1EE9c c\xF2n l\u1EA1i"],["lake","H\u1ED3 n\u01B0\u1EDBc","n\u01B0\u1EDBc \u0111\u1EA7y v\u01A1i theo m\u1EE9c c\xF2n l\u1EA1i"],["ship","Con t\xE0u","c\xE0ng g\u1EA7n b\u1EBFn l\xE0 c\xE0ng s\u1EAFp h\u1EBFt"],["robot","Robot","n\xF3i s\u1ED1 li\u1EC7u b\u1EB1ng l\u1EDDi"]],uu=[["Ki\u1EC3u quen thu\u1ED9c",{light:"five",lake:"week",ship:"weekReset",robot:"status"}],["G\u1ECDn: robot v\xE0 t\xE0u",{robot:"five",ship:"week"}],["Kh\xF4ng hi\u1EC7n g\xEC",{}]],pu=n=>n&&typeof n=="object"?Object.fromEntries(du.map(([t])=>[t,wr[n[t]]?n[t]:""])):null,Qr={ok:"#41dc9c",wk:"#47a8ff",o:"#ffb13d",r:"#ff6352",off:"#93a4c4"};function Tl(n,t,e=Date.now()){let i=n&&n.five,s=n&&n.week,r=n&&n.error?"ch\u01B0a c\xF3 s\u1ED1 li\u1EC7u":"\u0111ang ch\u1EDD s\u1ED1 li\u1EC7u",a={title:wr[t]||"",text:r,used:null,left:.7,lv:"",hue:Qr.off,ok:!1};if(t==="five"||t==="week"){let o=t==="five"?i:s;if(!o)return a;let l=o.left<=10?"r":o.left<=25?"o":"",c=Math.round(100-o.left);return{title:wr[t],text:`\u0111\xE3 d\xF9ng ${c}%${o.resetAt&&t==="five"?" \xB7 \u0111\u1EB7t l\u1EA1i sau "+N3(o.resetAt-e):""}`,used:c,left:le(o.left/100),lv:l,hue:l?Qr[l]:t==="five"?Qr.ok:Qr.wk,ok:!0}}if(t==="fiveReset"||t==="weekReset"){let o=t==="fiveReset"?i:s,l=t==="fiveReset"?5:168;return!o||!o.resetAt?a:{title:t==="fiveReset"?"\u0110\u1EB7t l\u1EA1i phi\xEAn":"\u0110\u1EB7t l\u1EA1i tu\u1EA7n",text:o.resetAt<=e?"\u0111ang \u0111\u1EB7t l\u1EA1i":"sau "+D3(o.resetAt-e),used:null,left:le((o.resetAt-e)/36e5/l),lv:"",hue:"#c9b2ff",ok:!0}}if(t==="status"){let o=i&&i.left<=2,l=n&&n.running;return{title:"",text:o?"H\u1EBFt quota phi\xEAn, ngh\u1EC9 ch\xFAt":l?"Claude \u0111ang l\xE0m vi\u1EC7c\u2026":"Claude \u0111ang r\u1EA3nh",used:null,left:o?0:l?1:.3,lv:o?"r":l?"on":"",hue:o?Qr.r:l?Qr.ok:Qr.off,ok:!0}}return a}var ym=900,U3=new I(0,1,0),F3={tree:1,garden:1,nature:1,animal:1},bm=(n,t)=>yi(n,t)>.9&&$r(n,t)<.75&&Te(n,t)>.75,_m=n=>n.map(({pop:t,...e})=>e),Tm=n=>n&&Ee[n.k]&&isFinite(n.x)&&isFinite(n.z),mf=n=>(Array.isArray(n)?n:[]).filter(Tm).map(t=>({...t,r:+t.r||0,v:((t.v|0)%Ee[t.k].v+Ee[t.k].v)%Ee[t.k].v,m:wr[t.m]?t.m:void 0}));function Am(n){return n.v===2?mf(n.items):[...wl(Te,bm),...(n.items||[]).filter(Tm).map(t=>({k:t.k,x:t.x,z:t.z,r:t.r||0,v:(t.s||0)%Ee[t.k].v,c:1}))]}var uf=class{constructor(t,e,i,s){this.land=e,this.items=i,this.cb=s,this.g=new cn,t.add(this.g),this.groups=new Map,this.anim=[],this.lights=[],this.smokes=[],this.sprays=[],this.sparks=[],this.tool=null,this.sel=null,this.undoL=[],this.redoL=[],this.brush={t:"up",r:2,s:.5},this.on=!1,this.ray=new Br,this.rot=0,this.next=0,this.size=1,this.t=0,this.force=!1,this.gm=new Bs({vertexColors:!0,transparent:!0,opacity:.75,emissive:"#2fbf6a",emissiveIntensity:.25}),this.ring=new Ro(new Re().setAttribute("position",new hn(new Float32Array(216),3)),new Ns({color:"#ffffff",depthTest:!1,transparent:!0})),this.ring.renderOrder=20,this.ring.frustumCulled=!1,this.ring.visible=!1,t.add(this.ring);let r=new Ho(.93,1,48);r.rotateX(-Math.PI/2),this.mark=new Fe(r,new Ci({color:"#ffd24d",depthTest:!1,transparent:!0,opacity:.95})),this.mark.renderOrder=20,this.mark.visible=!1,t.add(this.mark),this.rebuild()}key(t){return t.k+"|"+(t.v||0)%Ee[t.k].v}rebuild(){for(let t of this.groups.keys())this.dirty(t);for(let t of this.items)this.dirty(this.key(t));this.flush()}dirty(t){(this.dq||=new Set).add(t)}flush(){if(!this.dq)return;let t=new Map;for(let e of this.items){let i=this.key(e);this.dq.has(i)&&(t.has(i)?t.get(i).push(e):t.set(i,[e]))}for(let e of this.dq){let i=t.get(e)||[],[s,r]=e.split("|"),a=Ee[s],o=this.groups.get(e);if(!(!i.length&&!o)){if(!o||o.cap<i.length){o&&this.kill(o);let l=Math.max(8,Math.ceil(i.length*1.6));o={cap:l,D:a,mesh:this.inst(Xs(s,+r),l)},a.part&&(o.part=this.inst(Xs(s,0,!0),l)),this.groups.set(e,o)}o.list=o.mesh.userData.list=i,o.mesh.count=i.length,o.mesh.visible=i.length>0,o.part&&(o.part.count=i.length,o.part.userData.list=i,o.part.visible=i.length>0),i.forEach((l,c)=>this.put(o,l,c)),this.done(o)}}this.dq=null,this.anim=[...this.groups.values()].filter(e=>e.list.length&&(e.D.part||e.D.animal||e.D.bob||e.D.float)),this.emit()}inst(t,e){let i=new ir(t,ts(),e);return i.castShadow=i.receiveShadow=!0,i.frustumCulled=!1,this.g.add(i),i}kill(t){for(let e of[t.mesh,t.part])e&&(this.g.remove(e),e.dispose())}done(t){for(let e of[t.mesh,t.part])e&&(e.instanceMatrix.needsUpdate=!0,e.boundingSphere=null,e.instanceColor&&(e.instanceColor.needsUpdate=!0))}y(t){let e=Te(t.x,t.z),i=Ee[t.k],s=i.water?vr(t.x,t.z):null;return(s!==null?s+(i.over?.12:-.02):e-.04)+(t.y||0)}put(t,e,i){let s=t.D,r=this.t,a=e.x*3.1+e.z*1.7,o=O3,l=Mm.set(0,e.r,0),c=wm.set(e.x,this.y(e),e.z),h=e.c||1,d=h;if(e.pop!==void 0&&(h*=1+Math.pow(2,-9*e.pop)*Math.sin((e.pop*9-.75)*2.1)),s.float&&(c.y+=(s.lift||0)*d+.35+Math.sin(r*.7+a)*s.float,l.y+=Math.sin(r*.2+a)*.3),s.bob&&vr(e.x,e.z)!==null&&(c.y+=Math.sin(r*1.1+a)*.05,l.x=Math.sin(r*.9+a)*.05,l.z=Math.sin(r*.75+a*1.3)*.06),s.animal){let u=(r*.16+a)%1+(r*.16+a<0?1:0),g=u>.82?Math.abs(Math.sin((u-.82)/.18*Math.PI*3)):0;(!s.bob||vr(e.x,e.z)===null)&&(c.y+=g*.07*d),l.y+=Math.sin(r*.35+a)*(s.cat==="folk"?.18:.45)}if(Sm.setFromEuler(l),o.compose(c,Sm,B3.setScalar(h)),t.mesh.setMatrixAt(i,o),!t.part)return;let f=s.part;if(s.gauge){let u=this.cb.level?this.cb.level(e.m):{left:.7,hue:"#93a4c4"},g=le(s.inv?1-u.left:u.left);ff.makeScale(s.gauge==="x"?Math.max(.012,g):1,s.gauge==="y"?Math.max(.012,g):1,1).setPosition(f.off[0],f.off[1]+(s.gauge==="up"?g*s.travel:0),f.off[2]),t.part.setColorAt(i,k3.set(u.hue))}else{let u=-(f.sp?r*f.sp:this.spin||0)-a;ff.makeRotationFromEuler(Mm.set(f.tilt||0,0,0)),f.ax==="y"?df.makeRotationY(u):f.ax==="x"?df.makeRotationX(u):df.makeRotationZ(u),ff.multiply(df).setPosition(...f.off)}o.multiply(ff),t.part.setMatrixAt(i,o)}step(t,e){this.t+=t,this.spin=(this.spin||0)+t*(.25+e*3.2);let i=null;for(let s of this.items)s.pop!==void 0&&(s.pop+=t*2.4,s.pop>=1&&delete s.pop,(i||=new Set).add(this.key(s)));for(let s of new Set([...this.anim,...i?[...i].map(r=>this.groups.get(r)):[]]))s&&(s.list.forEach((r,a)=>this.put(s,r,a)),this.done(s));this.painting&&!this.hold&&this.stroke(t),this.dressAt&&this.t>this.dressAt&&(this.dressAt=0,this.dress())}foot(){return this.items.filter(t=>{let e=Ee[t.k];return!e.lift&&(e.r>.55&&e.cat!=="tree"||e.oval||e.flat)}).flatMap(t=>{let e=Ee[t.k],i=t.c||1;if(!e.oval)return[{x:t.x,z:t.z,r:e.r*(e.flat?1.15:.85)*i}];let[s,r]=e.oval,a=Math.max(1,Math.round(s/r)),o=[];for(let l=0;l<a;l++){let c=a===1?0:(l/(a-1)*2-1)*(s-r);o.push({x:t.x+Math.cos(t.r)*c*i,z:t.z-Math.sin(t.r)*c*i,r:r*i*(a===1?s/r:1)})}return o})}dress(){this.land.dress(this.foot())}soon(){this.dressAt=this.t+.18}emit(){let t=(e,i)=>new I(...i).multiplyScalar(e.c||1).applyAxisAngle(U3,e.r).add(new I(e.x,this.y(e)+(Ee[e.k].lift||0)*(e.c||1),e.z));this.lights=[],this.smokes=[],this.sprays=[],this.sparks=[];for(let e of this.items){let i=Ee[e.k];i.light&&this.lights.push({p:t(e,i.light),k:i.cat==="house"?1.2:e.k==="fire"||e.k==="volcano"?1.3:1}),i.smoke&&this.smokes.push(t(e,i.smoke)),i.spray&&this.sprays.push(t(e,i.spray)),i.spark&&this.sparks.push(t(e,[0,.7,0]))}this.cb.lights&&this.cb.lights()}marks(){let t=[];for(let e of this.items)e.m&&t.push({i:e,m:e.m,p:new I(e.x,this.y(e)+dm(e.k)*(e.c||1),e.z)});return t}before(t){return{it:_m(this.items),land:t?this.land.snap():null}}commit(t,e){let i=performance.now();e&&e===this.tag&&i-this.tagAt<900||(this.undoL.push(t),this.undoL.length>40&&this.undoL.shift()),this.tag=e,this.tagAt=i,this.redoL.length=0,this.soon(),this.cb.save(),this.cb.hist&&this.cb.hist()}swap(t,e){let i=t.pop();return i?(e.push(this.before(!!i.land)),this.tag=null,this.select(null),this.items.splice(0,this.items.length,..._m(i.it)),i.land&&(this.land.restore(i.land),this.cb.ground()),this.rebuild(),this.soon(),this.cb.save(),this.cb.hist&&this.cb.hist(),!0):!1}undo(){return this.swap(this.undoL,this.redoL)}redo(){return this.swap(this.redoL,this.undoL)}enter(){this.on=!0}leave(){this.on=!1,this.pick(null),this.select(null),this.setTerrain(!1),this.setErase(!1)}setTerrain(t){this.terrain=t,this.ring.visible=!1,t&&(this.pick(null),this.select(null),this.erase=!1)}setErase(t){this.erase=t,t&&(this.pick(null),this.select(null),this.terrain=!1,this.ring.visible=!1)}ghostGeo(){this.ghost.geometry=Xs(this.tool,this.next%Ee[this.tool].v),this.ghost.scale.setScalar(this.size),this.cb.tool&&this.cb.tool()}pick(t){this.ghost&&(this.g.remove(this.ghost),this.ghost=null),this.tool=t,t&&(this.select(null),this.terrain=this.erase=!1,this.ring.visible=!1,this.size=1,this.cycle=!!F3[Ee[t].cat],this.cycle||(this.next=0),this.ghost=new Fe(Xs(t,this.next%Ee[t].v),this.gm),this.ghost.visible=!1,this.ghost.rotation.y=this.rot,this.g.add(this.ghost)),this.cb.tool&&this.cb.tool()}tune(t){this.tool&&(t==="rl"||t==="rr"?(this.rot+=(t==="rl"?1:-1)*Math.PI/12,this.ghost.rotation.y=this.rot):t==="look"?(this.next++,this.cycle=!1):t==="big"?this.size=+le(this.size*1.12,.4,3).toFixed(2):t==="small"&&(this.size=+le(this.size/1.12,.4,3).toFixed(2)),this.ghostGeo())}why(t,e,i,s){let r=Ee[t],a=Te(e,i),o=vr(e,i);return o!==null&&!r.water?"M\xF3n n\xE0y c\u1EA7n \u0111\u1EB7t tr\xEAn \u0111\u1EA5t":o===null&&a>=.15&&r.land===!1?"M\xF3n n\xE0y \u0111\u1EB7t tr\xEAn m\u1EB7t n\u01B0\u1EDBc":Math.hypot(e,i)>40?"Xa qu\xE1, \u0111\u1EB7t g\u1EA7n \u0111\u1EA3o h\u01A1n nh\xE9":r.lift?null:yi(e,i)<.35&&!(r.water&&a<0)&&!r.over?"Ch\u1ED7 n\xE0y d\xE0nh cho h\u1EA3i \u0111\u0103ng, h\u1ED3 v\xE0 b\u1EBFn t\xE0u":yi(e,i)<.5&&e>2.4&&e<14.6&&i>6.4?"Ch\u1ED7 n\xE0y d\xE0nh cho b\u1EBFn t\xE0u":!this.force&&!r.line&&!r.flat&&this.items.some(l=>{let c=Ee[l.k];return l!==s&&!c.line&&!c.flat&&!c.lift&&Math.hypot(l.x-e,l.z-i)<(c.r+r.r)*.36})?"Ch\u1ED7 n\xE0y \u0111\xE3 c\xF3 \u0111\u1ED3. Gi\u1EEF Shift \u0111\u1EC3 \u0111\u1EB7t ch\u1ED3ng l\xEAn":null}at(t,e){return this.ray.setFromCamera(e,t),this.land.hit(this.ray.ray)}itemAt(t,e,i){this.ray.setFromCamera(e,t);let s=[];for(let o of this.groups.values())o.list.length&&(s.push(o.mesh),o.part&&s.push(o.part));let r=this.ray.intersectObjects(s,!1)[0],a=this.land.hit(this.ray.ray,!1);if(r&&!(a&&a.distanceTo(this.ray.ray.origin)<r.distance-.25))return r.object.userData.list[r.instanceId];if(i&&a){let o=null,l=.45;for(let c of this.items){let h=Math.hypot(c.x-a.x,c.z-a.z);h<l&&(l=h,o=c)}return o}return null}add(t,e,i,s,r,a=1,o){if(this.items.length>=ym)return this.cb.say("\u0110\u1EA3o \u0111\xE3 c\xF3 "+ym+" m\xF3n, h\xE3y x\xF3a b\u1EDBt"),null;let l=o?null:this.before(),c={k:t,x:+e.toFixed(2),z:+i.toFixed(2),r:+s.toFixed(2),v:r%Ee[t].v,c:a,pop:0};return this.items.push(c),this.dirty(this.key(c)),this.flush(),l&&this.commit(l),c}remove(t,e){let i=this.items.indexOf(t);if(i<0)return;let s=e?null:this.before();this.sel===t&&this.select(null),this.items.splice(i,1),this.dirty(this.key(t)),this.flush(),s&&this.commit(s)}edit(t,e,i){let s=this.before();this.dirty(this.key(t)),Object.assign(t,e),t.r=+t.r.toFixed(2),this.dirty(this.key(t)),this.flush(),this.place(),this.commit(s,i)}select(t){this.sel=t,this.mark.visible=!!t,this.mark.material.color.set("#ffd24d"),this.place(),this.cb.selected(t)}place(){let t=this.sel;if(!t)return;let e=Ee[t.k];this.mark.position.set(t.x,Math.max(this.y(t),0)+.1,t.z),this.mark.rotation.y=t.r;let i=t.c||1,[s,r]=e.oval||[e.r,e.r];this.mark.scale.set((s+.15)*i,1,(r+.15)*i)}act(t){let e=this.sel;if(!e)return;let i=e.c||1;if(t==="rl")this.edit(e,{r:e.r+Math.PI/12},"r");else if(t==="rr")this.edit(e,{r:e.r-Math.PI/12},"r");else if(t==="big")this.edit(e,{c:+le(i*1.12,.4,3).toFixed(2)},"c");else if(t==="small")this.edit(e,{c:+le(i/1.12,.4,3).toFixed(2)},"c");else if(t==="up")this.edit(e,{y:+le((e.y||0)+.15,-2,6).toFixed(2)},"y");else if(t==="dn")this.edit(e,{y:+le((e.y||0)-.15,-2,6).toFixed(2)},"y");else if(t==="look")this.edit(e,{v:((e.v||0)+1)%Ee[e.k].v},"v");else if(t==="del")this.remove(e);else if(t==="dup"){for(let s=0;s<24;s++){let r=s*1.05,a=Ee[e.k].r*(1.5+s*.1)*i,o=e.x+Math.cos(r)*a,l=e.z+Math.sin(r)*a;if(!this.why(e.k,o,l)){let c=this.add(e.k,o,l,e.r,e.v||0,i);c&&(e.y&&(c.y=e.y),this.dirty(this.key(c)),this.flush(),this.select(c));return}}this.cb.say("Kh\xF4ng c\xF2n ch\u1ED7 tr\u1ED1ng b\xEAn c\u1EA1nh")}}nudge(t,e){let i=this.sel;if(!i)return;let s=+(i.x+t).toFixed(2),r=+(i.z+e).toFixed(2),a=this.force;this.force=!0;let o=this.why(i.k,s,r,i);this.force=a,o?this.cb.say(o):this.edit(i,{x:s,z:r},"n")}replace(t,e=!0){let i=this.before(e);this.select(null),this.pick(null);let s=t(this.land);this.items.splice(0,this.items.length,...mf(s)),e&&this.cb.ground(),this.rebuild(),this.commit(i)}resetAll(){this.replace(t=>(t.reset(),wl(Te,bm)))}clearItems(){this.replace(()=>[],!1)}down(t,e){if(this.terrain){let r=this.at(t,e);if(!r)return!1;let a=this.brush.t,o=Te(r.x,r.z)<.2&&xi(r.x,r.z)===null;if((a==="lake"||a==="river")&&o)return this.cb.say("Ch\u1ED7 n\xE0y l\xE0 bi\u1EC3n, h\xE3y b\u1EAFt \u0111\u1EA7u tr\xEAn \u0111\u1EA5t"),!0;if(this.snap=this.before(!0),a==="river")return this.route=[[r.x,r.z]],this.trace(),!0;if(a==="mount"){let l=this.land.mount(r.x,r.z,this.brush.r,this.brush.s,t.position.x-r.x,t.position.z-r.z);return l?(this.land.restore(this.snap.land),this.cb.water(),this.cb.say(l)):(this.finish(this.snap),this.cb.say("\u0110\xE3 d\u1EF1ng h\u1ED3 tr\xEAn n\xFAi v\xE0 th\xE1c. Ctrl+Z \u0111\u1EC3 b\u1ECF")),!0}return this.painting=r,this.ref=a==="lake"?xi(r.x,r.z)??Te(r.x,r.z)-.1:Te(r.x,r.z),this.fixedHit=!1,this.stroke(.03),!0}if(this.erase)return this.wiped={b:this.before(),n:0},this.wipe(t,e),!0;if(this.tool){let r=this.at(t,e);if(!r||!Ee[this.tool].line)return!1;let o=this.before();return this.placeAt(r,!0)&&(this.line={x:r.x,z:r.z,n:1,b:o}),!0}let i=this.itemAt(t,e);if(!i)return!1;this.select(i);let s=wm.set(i.x,this.y(i),i.z).project(t);return this.drag={i,x:i.x,z:i.z,ok:[i.x,i.z],ox:s.x-e.x,oy:s.y-e.y,sx:e.x,sy:e.y,moved:!1,b:this.before()},!0}wipe(t,e){let i=this.itemAt(t,e);i&&(this.remove(i,!0),this.wiped.n++)}move(t,e,i){if(this.terrain){let s=this.at(t,e);if(this.ringAt(s),this.painting&&s&&(this.painting=s),this.route&&s&&i){let r=this.route[this.route.length-1];Math.hypot(r[0]-s.x,r[1]-s.z)>.3&&(this.route.push([s.x,s.z]),this.trace())}return}if(this.erase){this.wiped&&i&&this.wipe(t,e);return}if(this.tool){let s=this.at(t,e);if(this.ghost.visible=!!s,!s)return;this.line&&i&&this.lineTo(s);let r=this.why(this.tool,s.x,s.z),a=Ee[this.tool];this.ghost.position.set(s.x,this.y({k:this.tool,x:s.x,z:s.z})+(a.float?(a.lift||0)*this.size+.35:0),s.z),this.ghost.rotation.y=this.rot,this.gm.emissive.set(r?"#e8412f":"#2fbf6a"),this.gm.emissiveIntensity=r?.8:.22;return}if(this.drag&&i){let s=this.drag,r=s.i;if(!s.moved&&Math.hypot((e.x-s.sx)*t.aspect,e.y-s.sy)<.012)return;let a=this.at(t,z3.set(e.x+s.ox,e.y+s.oy));if(!a||Math.hypot(a.x,a.z)>40)return;s.moved=!0,r.x=+a.x.toFixed(2),r.z=+a.z.toFixed(2),s.bad=this.why(r.k,r.x,r.z,r),s.bad||(s.ok=[r.x,r.z]),this.mark.material.color.set(s.bad?"#ff5a45":"#ffd24d"),this.dirty(this.key(r)),this.flush(),this.place()}}finish(t){this.rebuild(),this.place(),this.cb.ground(),this.commit(t)}trace(){this.wire||(this.wire=new Us(new Re,new Ns({color:"#7fe3ff",depthTest:!1,transparent:!0})),this.wire.renderOrder=20,this.wire.frustumCulled=!1,this.ring.parent.add(this.wire)),this.wire.visible=!!this.route,this.route&&(this.wire.geometry.setFromPoints(this.route.map(([t,e])=>new I(t,Math.max(Te(t,e),0)+.15,e))),this.wire.geometry.attributes.position.needsUpdate=!0)}up(){if(this.route){let t=this.route,e=this.snap;this.route=null,this.wire.geometry.dispose(),this.wire.geometry=new Re,this.trace();let i=0;for(let r=1;r<t.length;r++)i+=Math.hypot(t[r][0]-t[r-1][0],t[r][1]-t[r-1][1]);let s=this.land.stream(i<.9?this.land.descend(t[0][0],t[0][1]):t,le(this.brush.r*.3,.3,1.5));s?(this.land.restore(e.land),this.cb.water(),this.cb.say(s)):this.finish(e);return}if(this.painting&&(this.painting=null,this.finish(this.snap),this.fixedHit&&this.cb.say("\u0110\u1EA5t quanh h\u1EA3i \u0111\u0103ng, h\u1ED3 v\xE0 b\u1EBFn t\xE0u \u0111\u01B0\u1EE3c gi\u1EEF nguy\xEAn")),this.wiped){let t=this.wiped;this.wiped=null,t.n&&(this.commit(t.b),this.cb.say(`\u0110\xE3 x\xF3a ${t.n} m\xF3n. Ctrl+Z \u0111\u1EC3 l\u1EA5y l\u1EA1i`))}if(this.drag){let t=this.drag,e=t.i;this.drag=null,t.moved&&(t.bad&&([e.x,e.z]=t.ok,this.cb.say(t.bad),this.dirty(this.key(e)),this.flush()),this.mark.material.color.set("#ffd24d"),this.place(),(e.x!==t.x||e.z!==t.z)&&this.commit(t.b))}if(this.line){let t=this.line.b;this.line=null,this.commit(t)}}click(t,e){if(this.tool&&!Ee[this.tool].line){let i=this.at(t,e);i&&this.placeAt(i)}else!this.tool&&!this.terrain&&!this.erase&&this.select(this.itemAt(t,e,!0))}placeAt(t,e){let i=this.why(this.tool,t.x,t.z);return i?(this.cb.say(i),!1):this.add(this.tool,t.x,t.z,this.rot,this.next,this.size,e)?(!e&&this.cycle&&(this.next++,this.ghostGeo()),!0):!1}lineTo(t){let e=Ee[this.tool].line*this.size,i=this.line;for(let s=0;s<40;s++){let r=t.x-i.x,a=t.z-i.z,o=Math.hypot(r,a);if(o<e)return;let l=Math.atan2(-a,r),c=this.items[this.items.length-1];if(i.n===1&&c&&c.k===this.tool){c.r=+l.toFixed(2),c.x=+(i.x+r/o*e/2).toFixed(2),c.z=+(i.z+a/o*e/2).toFixed(2),this.rot=l,i.x+=r/o*e,i.z+=a/o*e,i.n=2,this.dirty(this.key(c)),this.flush();continue}let h=i.x+r/o*e/2,d=i.z+a/o*e/2;i.x+=r/o*e,i.z+=a/o*e,this.rot=l,this.why(this.tool,h,d)||this.add(this.tool,h,d,l,this.next,this.size,!0)}}ringAt(t){if(this.ring.visible=!!t,!t)return;let e=this.ring.geometry.attributes.position,i=this.brush.r;for(let s=0;s<72;s++){let r=s/72*Math.PI*2,a=t.x+Math.cos(r)*i,o=t.z+Math.sin(r)*i;e.setXYZ(s,a,Math.max(Te(a,o),0)+.06,o)}e.needsUpdate=!0}stroke(t){let e=this.painting,i=this.brush;this.land.brush(i.t,e.x,e.z,i.r,i.s,t,this.ref)&&(this.fixedHit=!0),this.cb.water(),this.ringAt(e);let s=0;for(let r of this.items)Math.hypot(r.x-e.x,r.z-e.z)<i.r*1.6+.6&&(this.dirty(this.key(r)),s++);s&&this.flush()}},O3=new ke,ff=new ke,df=new ke,Mm=new di,wm=new I,Sm=new Fn,B3=new I,k3=new $t,z3=new ct,pf=class{constructor(t){this.R=t,this.c=new Map,this.S=new Dr,this.cam=new Wn(24,1,.1,100);let e=new ks("#fff4e0",3.1);e.position.set(-2.5,4,4);let i=new ks("#bcd4ff",1);i.position.set(4,1,-1),this.S.add(e,i,new Fr("#dfeaff","#8d8a70",1.5)),this.m=new Fe(new Re,ts()),this.p=new Fe(new Re,ts()),this.S.add(this.m,this.p),this.rt=new _n(168,168,{samples:4})}get(t,e=0){let i=t+e;if(this.c.has(i))return this.c.get(i);let s=Ee[t],r=168,a=this.R,o=s.float?-99:s.water?-.35:-.05,l=Xs(t,e).clone(),c=l.attributes.position;for(let v=0;v<c.count;v++)c.getY(v)<o&&c.setY(v,o);this.m.geometry=l,l.computeBoundingBox();let h=l.boundingBox.clone();this.p.visible=!!s.part,s.part&&(this.p.geometry=Xs(t,0,!0),this.p.position.set(...s.part.off),this.p.geometry.computeBoundingBox(),h.union(this.p.geometry.boundingBox.clone().translate(this.p.position))),s.float||(h.min.y=Math.max(h.min.y,-.12));let d=h.getCenter(new I),f=h.getSize(new I),u=Math.max(f.y*.56,Math.hypot(f.x,f.z)*.46,.18),g=u/Math.sin(12*Math.PI/180);this.cam.position.set(d.x+g*.5,d.y+g*.36,d.z+g*.8),this.cam.lookAt(d);let y=new Uint8Array(r*r*4),m=a.getRenderTarget(),p=a.getClearAlpha(),x=a.getClearColor(new $t);a.setClearColor(0,0),a.setRenderTarget(this.rt),a.clear(),a.render(this.S,this.cam),a.readRenderTargetPixels(this.rt,0,0,r,r,y),a.setRenderTarget(m),a.setClearColor(x,p);let _=document.createElement("canvas");_.width=_.height=r;let M=_.getContext("2d"),A=M.createImageData(r,r);for(let v=0;v<r;v++)for(let S=0;S<r;S++){let L=((r-1-v)*r+S)*4,C=(v*r+S)*4,B=y[L+3];for(let G=0;G<3;G++)A.data[C+G]=B?255*Math.pow(Math.min(1,y[L+G]/B),1/2.2):0;A.data[C+3]=B}M.putImageData(A,0,0),l.dispose();let w=_.toDataURL("image/png");return this.c.set(i,w),w}};var $s=Math.PI,Zs=1,mu=2,Em=3,ta=4,G3=5;var Ss=7,V3=8,gu=9,H3=(n,t)=>yi(n,t)>.9&&$r(n,t)<.75&&Te(n,t)>.75;function W3(n,t){let e=[],i=Ht(t),s=(a,o,l,c=1)=>e.some(h=>{let d=Ee[h.k];return!d.line&&!d.flat&&!d.lift&&Math.hypot(h.x-o,h.z-l)<(d.r*h.c+Ee[a].r*c)*.8}),r={L:e,r:i,land:n,add(a,o,l,c=0,h=0,d=1,f={}){return e.push({k:a,x:+o.toFixed(2),z:+l.toFixed(2),r:+c.toFixed(2),v:h%Ee[a].v,c:d,...f}),r},ext(a,o,l,c=1.25){return n.brush("flat",a,o,l,1,1,c),r},soft(a,o,l,c=2){for(let h=0;h<c;h++)n.brush("smooth",a,o,l,1,.4);return r},paint(a,o,l,c){return n.brush(a,o,l,c),r},all(a){return n.brush(a,0,0,40),r},trail(a,o,l=.7){for(let c=1;c<o.length;c++){let[h,d]=o[c-1],[f,u]=o[c],g=Math.ceil(Math.hypot(f-h,u-d)/(l*.6));for(let y=0;y<=g;y++)n.brush(a,h+(f-h)*y/g,d+(u-d)*y/g,l)}return r},line(a,o,l=0){let c=Ee[a].line;for(let h=1;h<o.length;h++){let[d,f]=o[h-1],[u,g]=o[h],y=Math.hypot(u-d,g-f),m=Math.max(1,Math.round(y/c)),p=Math.atan2(-(g-f),u-d);for(let x=0;x<m;x++){let _=d+(u-d)*(x+.5)/m,M=f+(g-f)*(x+.5)/m;yi(_,M)>.5&&r.add(a,_,M,p,l)}}return r},strew(a,o,[l,c,h,d],f={}){for(let u=0,g=0;u<o*40&&g<o;u++){let y=a[i()*a.length|0],m=Ee[y],p=l+i()*(h-l),x=c+i()*(d-c),_=+((f.c||.85)+i()*(f.dc??.35)).toFixed(2),M=vr(p,x)!==null;(f.sea?!(Te(p,x)<(f.deep??-.5))||yi(p,x)<.9||p>14.5&&x<7:M||yi(p,x)<.85||$r(p,x)>.8||Te(p,x)<(f.min??.5))||s(y,p,x,_)||(f.avoid||[]).some(([A,w,v])=>Math.hypot(A-p,w-x)<v)||e.some(A=>(Ee[A.k].flat||Ee[A.k].line)&&Math.hypot(A.x-p,A.z-x)<.75+m.r*_*.6)||(r.add(y,p,x,i()*6.28,i()*4|0,_),g++)}return r}};return r}var X3=[-13.5,-6.5,-2.8,6.5];var q3=[10.8,-.4,13.6,5.5],bs=[-14,-8,14,8],ea=[{id:"goc",n:"\u0110\u1EA3o ban \u0111\u1EA7u",d:"Ng\xF4i nh\xE0 m\xE1i ng\xF3i, c\u1ED1i xay gi\xF3 v\xE0 r\u1EEBng th\xF4ng",f:()=>wl(Te,H3)},{id:"trong",n:"\u0110\u1ED3ng c\u1ECF tr\u1ED1ng",d:"\u0110\u1EA5t r\u1ED9ng, b\u1EB1ng ph\u1EB3ng, t\u1EF1 x\xE2y t\u1EEB \u0111\u1EA7u",f(n){return n.ext(-9,1,10).ext(-4,9,8).ext(-13,8,8).soft(-9,5,14,2).all(Zs),n.L}},{id:"lang",n:"L\xE0ng qu\xEA Vi\u1EC7t",d:"Nh\xE0 ng\xF3i, c\xE2y \u0111a, \u0111\u1ED3ng l\xFAa, tr\xE2u v\xE0 ao sen",f(n){n.ext(-9,0,8,1.2).ext(-8,9,8.5,1.1).ext(-2,6,5,1.1).soft(-8,5,13).all(Zs),n.land.brush("lake",-4.2,10.2,1.9,.3,.02,.9),n.trail(ta,[[-13,3.2],[-8,3],[-3,2.7],[2.6,2.4],[5.4,4.8]]).trail(ta,[[-8,3],[-8.4,8],[-8,14]]).trail(ta,[[-3,2.7],[-2.6,7]],.5),n.add("viet",-10.6,.2,.1).add("viet",-5.6,-.2,-.12,2).add("hut",-12.6,5.2,.7).add("viet",1,4.7,-.2,1,.85).add("onepillar",-4.2,10.2,0).add("banyan",-5.5,5.5,0,0,1.1).add("well",-3.1,4.6).add("stall",-7,4.9,.2,2).add("neu",-8,.9,0);for(let[t,e,i]of[[-11.2,8.6,0],[-11.2,10.6,1],[-13.6,9.6,0],[-11,12.7,1]])n.add("rice",t,e,0,i);n.add("buffalo",-9.2,11.6,.8).add("buffalo",-13.9,11.9,2,1).add("farmer",-9.4,9.4,.5).add("farmer",-12.6,7.4,-.6,1).add("aodai",-6.3,2.3,.4).add("kid",-4.3,4,0,2).add("aodai",-1,2.1,-.4,1).add("cyclo",-9.5,2.9,.05,1).add("moto",-1.6,3.6,.2);for(let[t,e]of[[-13.3,-.8],[-8.1,-1.8],[-3.2,-1.2],[-13.4,2],[3.2,5]])n.add("cau",t,e);for(let[t,e]of[[-13.2,-2.6],[-11.2,-3],[-9.4,-3.6],[-6,-3.4],[-14,6.6]])n.add("bamboo",t,e,t,1,1.1);for(let[t,e]of[[-7.8,-.2],[-12.9,-.1],[-3.4,.6]])n.add("banana",t,e,t);for(let t=0;t<5;t++){let e=t*1.257;n.add("lotus",-4.2+Math.cos(e)*1.35,10.2+Math.sin(e)*1.35,e,t)}return n.add("duck",-5.3,11.3,1).add("duck",-3.2,9,2,1).add("hay",-7.2,7).add("hay",-6.4,7.9,1).add("chicken",-6.9,1.4).add("chicken",-7.5,1.7,2,1).add("dog",-11.6,2.4,1).add("basket",-15.9,13.4).add("basket",.4,11.2,1).add("fishrack",-2,8.2,.3).add("phuong",1.7,2.4+.9,0,0,.8).add("mai",-9.1,1.7,0,0,.7).add("redlan",-3.9,1.5).add("redlan",-7.3,1.7).add("laundry",-10.7,-2.1,.1).add("redlan",4,3.1),n.strew(["tree","bush","banana","flowers"],22,bs).strew(["lantern"],3,q3).strew(["cau","bush"],6,[-14,7,-1,15]),n.L}},{id:"tuyet",n:"L\xE0ng tuy\u1EBFt",d:"Nh\xE0 g\u1ED7, c\xE2y th\xF4ng Noel, tu\u1EA7n l\u1ED9c v\xE0 ng\u01B0\u1EDDi tuy\u1EBFt",f(n){n.ext(-9,1,8,1.3).ext(-10,9,7,1.2).soft(-9,5,12).all(G3).trail(Em,[[-12.5,3],[-7,3.1],[-1,2.8],[3,2.3],[5.6,4.8]],.6),n.add("xmas",-7.4,1.2,0,0,1.35).add("cabin",-11,.3,.3).add("cabin",-4.4,.1,-.25,1).add("cottage",-10.8,6.6,.35,1).add("ginger",-5.6,5.6,-.4).add("igloo",-13,11,.5).add("igloo",-10.4,12.2,-.2,0,.8).add("cabin",1.8,4.5,-.3,2,.9),n.add("sleigh",-8,4.2,.2).add("reindeer",-6.4,3.9,1.77).add("reindeer",-6.2,4.7,1.77).add("santa",-8.6,2.9,.3).add("snowman",-3,4.2,.2).add("snowman",-12.8,3.9,.7,1).add("gifts",-7.9,2.3).add("gifts",-6.7,2.2,1,1).add("gifts",-4.5,2.3,0,2).add("penguin",-11.7,10.4,.4).add("penguin",-11.2,10.9,.1).add("penguin",-8.6,11.4,-.4).add("fire",-7.9,8.9).add("logs",-9.3,8.7,.6).add("kid",-2.2,3.6,-.8,0).add("bear",-13.4,7.4,1,1);for(let[t,e]of[[-9.3,3.9],[-5.4,2.4],[-1.2,1.9],[3.9,3.2],[-9.2,5.2]])n.add("candy",t,e,0,t<-6?1:0);for(let[t,e]of[[-9,-.6],[-5.8,-1.5],[-2.4,1.3],[.2,3.7]])n.add("lamp2",t,e);return n.add("lampstring",-2.7,5.4,.2,1),n.strew(["snowpine"],34,bs,{c:.8,dc:.5}).strew(["snowpine","rock"],12,[-16,7,-5,15],{c:.8}).strew(["iceberg"],6,[-24,9,0,19],{sea:!0,deep:-1,c:.9,dc:.8}).add("seal",-14.9,13.6,1,0,1).add("seal",-7.6,14.2,0,1),n.L}},{id:"bien",n:"Khu ngh\u1EC9 d\u01B0\u1EE1ng bi\u1EC3n",d:"Bungalow tr\xEAn n\u01B0\u1EDBc, d\u1EEBa, h\u1ED3 b\u01A1i v\xE0 du thuy\u1EC1n",f(n){n.ext(-9,1,7.5,1.1).ext(-6,8,8,.75).soft(-7,5,12,3),n.paint(mu,-7,9,7.5).paint(mu,-13,3,4).paint(Zs,-8,-1,5).trail(Ss,[[-10,2.6],[-5,2.8],[0,2.4],[5,3.4]],.6),n.add("villa",-8.3,-.4,.05,0).add("pool",-8,4.4,0).add("stilt",-12.4,.4,.4,1).add("minilight",-3.6,1.1,0,1).add("cafe",1.6,4.4,-.2,0,.95).add("ball",-3.4,7.8).add("cafeset",-.8,4.2,0,2).add("cafeset",-3.4,4.7,0,1),n.line("boardwalk",[[-12.6,8.4],[-17.5,8.4]]);for(let[t,e,i]of[[-19.3,6.6,1.57],[-19.3,10.4,1.57],[-16.4,5.4,.3],[-16.4,11.7,.2]])n.add("bungalow",t,e,i);n.line("plank",[[-17.6,8.4],[-20.6,8.4]]);for(let[t,e,i]of[[-10.6,7.6,0],[-8.2,8.8,1],[-5.8,7.6,2],[-3.6,9.4,3],[-9.6,11.2,2],[-6.4,11.4,0],[-1.4,7.7,1]])n.add("umbrella",t,e,.1*i,i);n.add("hammock",-11.7,5.4,.3,1).add("kid",-7.2,10,.3,2).add("kid",-5,9.3,-.3,1).add("guitar",-2.6,8.5,.1).add("sandbox",-4.6,11.4).add("crab",-8.6,12.7,.4).add("crab",-2.9,11.3,1).add("star",-7.6,13.3).add("star",-4.7,13,0,2).add("turtle",-10.9,12.7,.6).add("grill",-.2,5.3,0,1).add("chef",.3,5.9,0,1).add("flamingo",-11.8,11.2,1).add("flamingo",-12.3,11.8,2),n.add("yacht",-11,17.8,.3).add("kayak",-4,16.4,-.4,0).add("kayak",-1.6,14.8,.5,2).add("sail",1.8,17.9,.7,1).add("dolphin",-7.2,17.6,.8).add("dolphin",-5.6,18.5,.9).add("gull",-14,14.6,.4).add("kite",-2.4,10.4,.2,1).add("torch",-11.2,9.4).add("torch",-7,10.4).add("torch",-4.7,8.5).add("torch",-2.2,6.1);for(let[t,e]of[[-11.9,6.2],[-9.5,6.4],[-11.4,9.8],[-7.3,7],[-4.4,6.8],[-.6,6.6],[-5.6,3.5],[-10.8,3.3],[3,3.4],[-1.9,5.7]])n.add("palm",t,e,t*2,0,1+t*7%3*.05);return n.strew(["palm","hydrangea","fern","bush"],26,bs).strew(["flowers","fern"],8,X3),n.L}},{id:"nhat",n:"V\u01B0\u1EDDn Nh\u1EADt",d:"Hoa anh \u0111\xE0o, c\u1ED5ng \u0111\u1ECF, ch\xF9a th\xE1p v\xE0 h\u1ED3 c\xE1 koi",f(n){n.ext(-9,1,8,1.25).ext(-8,9,7,1.1).soft(-9,5,12).all(Zs).paint(gu,-12,6,3).paint(gu,-3,5,2.4),n.land.brush("lake",-8.2,8.4,2.4,.35,.02,.95),n.trail(Ss,[[-13,2.6],[-8,2.9],[-3,2.8],[2,2.3],[5.6,4.7]],.55).trail(Ss,[[-8,2.9],[-8.2,5.2]],.5),n.add("pagoda",-11.2,-.2,.1,0,1.15).add("viet",-5.7,-.4,0,1,.9).add("onepillar",-8.2,8.4,0).add("torii",-8.1,4.3,0).add("torii",-8.05,3.5,0,0,.85).add("torii",-2.2,2.7,1.5,0,.8).add("torii",-18,9,.5,0,1.3).add("zen",-3.4,5.4,0).add("zen",-12.4,4.6,1.2).add("gazebo",1.6,4.4,.2,2).add("stonebridge",-6.2,11.6,-.6,0,.8);for(let t=0;t<4;t++){let e=t*1.57+.6;n.add("koi",-8.2+Math.cos(e)*1.65,8.4+Math.sin(e)*1.65,e,t)}n.add("lily",-9.7,9.6).add("lily",-6.7,7.3,1,1).add("swan",-6.6,9.3,1);for(let[t,e]of[[-10,3.7],[-6.2,3.8],[-3.6,3.7],[-11.6,7.4],[-4.9,8.2],[.2,3.3],[-9.6,1.6],[-6.4,1.7]])n.add("stonelamp",t,e);for(let[t,e]of[[-13,1.2],[-8.4,.4],[-3,.6],[-13.2,7.6],[-11.4,10.8],[-5,5.8],[-3.6,9.4],[3.3,3.8],[-9.6,12.4],[-.4,5.3],[-7,-2.7]])n.add("blossom",t,e,t*3,0,1.05);for(let[t,e]of[[-12.6,-3],[-10,-3.2],[-4,-2.4]])n.add("bamboo",t,e,t,0,1.1);for(let[t,e]of[[-4.6,4.2],[-11.2,5.5],[.4,4.6]])n.add("bonsai",t,e,t);return n.add("panda",-10.8,-2.1,.4).add("lionstone",-12.4,1.8,0).add("lionstone",-10,1.9,0).add("skylan",-14,10).add("skylan",-4.6,12.6,0,1).add("skylan",-11,13.6,0,2),n.strew(["maple","blossom","topiary","bush"],20,bs).strew(["blossom","fern"],8,[-14,8,-2,15]),n.L}},{id:"nongtrai",n:"N\xF4ng tr\u1EA1i",d:"Nh\xE0 kho \u0111\u1ECF, ru\u1ED9ng ng\xF4, b\xF2 c\u1EEBu v\xE0 m\xE1y c\xE0y",f(n){n.ext(-9,1,8.5,1.25).ext(-8,10,8.5,1.15).ext(0,6,4,1.1).soft(-8,5,13).all(Zs).paint(V3,-12,11,3).trail(ta,[[-13,3.4],[-7,3.5],[-1,2.8],[3,2.4],[5.6,4.8]],.75).trail(ta,[[-7,3.5],[-7,14]],.7),n.add("barn",-10.6,.3,.1,0,1.15).add("silo",-12.9,-.4).add("silo",-13.4,1.3,0,1,.9).add("stable",-6.2,.2,-.05,0).add("windmill",-2.9,.2,.2,0,.8).add("cottage",1.4,4.9,-.2,0,.8).add("coop",-3.3,4.9,-.3).add("watertower",-8.4,-1.4,0,0,.9).add("greenhouse",-4.2,7.6,.1).add("tractor",-8.6,4.2,.2).add("truck",-4.6,3.2,-.05,3),n.add("corn",-10.4,6.6,0).add("corn",-10.4,8.4,0).add("wheat",-10.5,10.5,0).add("wheat",-10.5,12.4,0).add("cabbage",-13.4,6.6,0).add("melon",-13.4,8.6).add("pumpkin",-4.4,10.1).add("sunflower",-13.2,10.6,0,0,1.2).add("sunflower",-13.3,11.8,1,0,1.2).add("scarecrow",-12,7.6,.3).add("beehive",-1.4,7.7).add("beehive",-.5,8,.4),n.line("fence",[[-6,11.2],[-2.8,11.2],[-2.8,14],[-6,14],[-6,11.2]]);for(let[t,e,i]of[["cow",-5,12.6],["cow",-3.6,13.3],["sheep",-3.1,12.4],["sheep",-4.5,13.5],["goat",-5.4,13.5]])n.add(t,e,i,e*2,(e*-3|0)%4,1);return n.add("horse",-7.7,1.9,.8).add("horse",-5,1.7,-.6,1).add("pig",-12,3).add("pig",-11.4,2.5,2).add("chicken",-3,6).add("chicken",-2.4,5.7,1,1).add("chicken",-3.9,6.1,2).add("dog",-.6,3.6,.4).add("farmer",-8.9,5.4,.4).add("farmer",-8.3,10.2,1.4,2).add("hay",-9,2.4,.4).add("hay",-8.5,1.9,1).add("hay",-12.4,13.4,.5).add("hay",-7.9,12.9,1).add("barrow",-5.9,5.4,.5,1).add("cart",-5.8,8.2,1.4,3).add("laundry",.2,6.9,.1).add("mail",-.2,4.1),n.strew(["apple","tree","bush","flowers"],30,bs).strew(["tree","bush"],8,[-15,6,0,16]),n.L}},{id:"thanh",n:"V\u01B0\u01A1ng qu\u1ED1c trung c\u1ED5",d:"L\xE2u \u0111\xE0i, t\u01B0\u1EDDng th\xE0nh, hi\u1EC7p s\u0129 v\xE0 th\xE1p ph\xF9 th\u1EE7y",f(n){n.ext(-9,2,9,1.4).ext(-8,9,8.5,1.3).soft(-9,6,12,1).ext(-9,.2,4.4,2.1).all(Zs).trail(Ss,[[-9,3.4],[-8.4,7],[-8,13.2]],.75).trail(Ss,[[-8.4,6.2],[-3,3.4],[2.4,2.4],[5.6,4.8]],.6).paint(Ss,-9,1.2,3.2),n.add("castle",-9,.1,0,0,1.35),n.line("rampart",[[-14.2,11.8],[-9.3,11.8]]).line("rampart",[[-6.7,11.8],[-1.6,11.8]]).line("rampart",[[-14.2,5.6],[-14.2,11.8]]).line("rampart",[[-1.6,7.8],[-1.6,11.8]]),n.add("rampgate",-8,11.8,0,0,1.1);for(let[t,e]of[[-14.2,11.8],[-1.6,11.8],[-14.2,5.2],[-1.6,7.4]])n.add("watch",t,e,0,1,1,{y:.3});return n.add("wizard",-3.6,.2,0,0,.95).add("church",-11.9,7.6,.25,1,.85).add("stall",-5.9,6.4,-.3,0).add("stall",-5,8.6,-.5,1).add("tent",-3.8,9.9,-.4,0).add("tent",-10.8,10.2,.4,1).add("stable",1.7,4.8,-.2,1,.85).add("well",-8.2+1.9,9.9).add("fountain",-9.4,9,0,0,.8),n.add("knight",-8.9,12.7,0).add("knight",-7.1,12.7,0,1).add("knight",-9.9,3.7,.1).add("knight",-7.6,3.7,-.1,1).add("princess",-8.7,4.6,0).add("wizardman",-4.3,2.1,.3).add("horse",-6.9,7.7,1.2,1).add("dragon",-2.9,13.6,.5,0,1.25).add("cannon",-11.4,12.9,-1.57).add("cannon",-4.6,12.9,-1.57).add("target",-12.9,9.9,.8).add("statue",-11,4.6,.3).add("chest",-10.4,1.9+1,.4).add("torch",-9.7,11).add("torch",-6.3,11).add("torch",-10,5.4).add("torch",-7,5.2).add("flag",-11.8,3,0,0).add("flag",-6.3,3.1,0,1).add("barrel",-4.6,6.9).add("barrel",-4.2,7.2,1).add("crates",-6.7,5.5).add("eagle",-13,2.6),n.strew(["tree","pine","cypress","bush"],36,bs,{avoid:[[-9,1,4.6]]}).strew(["pine","rock"],8,[-15,12.4,0,17]),n.L}},{id:"pho",n:"Ph\u1ED1 nh\u1ECF",d:"\u0110\u01B0\u1EDDng nh\u1EF1a, chung c\u01B0, c\u1EEDa h\xE0ng v\xE0 xe c\u1ED9",f(n){n.ext(-9,1,9,1.2).ext(-8,9,9,1.2).ext(-1,5.5,4.5,1.2).soft(-8,5,13,1).ext(-8.5,5,9,1.2).all(Zs),n.line("asphalt",[[-15,4],[-8.9,4]]).line("asphalt",[[-7.1,4],[1.9,4]]).line("asphalt",[[-8,4.9],[-8,10.1]]).line("asphalt",[[-8,11.9],[-8,14.9]]).line("asphalt",[[-14,11],[-8.9,11]]).line("asphalt",[[-7.1,11],[-2,11]]),n.add("junction",-8,4).add("junction",-8,11),n.add("cross",-9.6,4,0,0,1,{y:.02}).add("cross",-6.4,4,0,0,1,{y:.02}),n.add("flats",-12.9,1.2,0,0).add("sky",-10.4,1.1,0,0,.95).add("flats",-5.5,.9,0,1,.95).add("tubehouse",-8.3,1.4,0,1).add("tubehouse",-7.1,1.4,0,0).add("school",-12.2,7.4,0,0,.95).add("shop",-5.4,7.2,0,1).add("cafe",-2.9,7.1,0,0).add("clinic",-5,13.7,0).add("tubehouse",-12.9,13.9,0,2).add("tubehouse",-11.6,13.9,0,3).add("shop",-10.2,13.8+.3,0,0,.75).add("church",-2.9,.8,0,0,.8);for(let[t,e,i,s,r]of[["car",-13,3.6,$s,0],["taxi",-11,4.4,0,0],["bus",-4.4,3.6,$s,0],["car",-2,4.4,0,1],["police",-5.4,11.4,0,0],["truck",-11.6,10.6,$s,1],["car",-7.6,7.6,$s/2,3],["firetruck",-8.4,13.4,-$s/2,0]])n.add(t,e,i,s,r);n.add("moto",.2,3.6,$s,1).add("cyclo",-8.4,8.8,-$s/2,0).add("foodtruck",-1.1,9.5,.2,1).add("busstop",-10.6,5.6,$s,0);for(let[t,e]of[[-14.4,5.4],[-11.8,5.4],[-5.2,5.4],[-1.6,5.4],[-9.4,7.6],[-9.4,9.4],[-6.6,9.4],[-13.4,12.4],[-3,12.4]])n.add("lamp2",t,e);return n.add("signal",-9.3,5.3,0,0).add("signal",-6.7,2.7,$s,2).add("signal",-9.3,12.3,0,2).add("phone",-4,5.6,0).add("vending",-4.2,7.9,0,1).add("bin",-3.5,5.6).add("billboard",1.4,5.8,-.2,0).add("cafeset",-2.2,8.7,0,0,.8).add("bench",-10.9,9.5,0).add("fountain",-4.6,9.3,0,0,.8).add("bike",-6.6,6,.3).add("kid",-12.6,9.2,.2).add("kid",-11.8,9.4,-.3,1).add("goal",-14.2,9.4,1.57).add("plane",-3,15.5,.5,1).add("cat",-3.2,9.9).add("dog",-6.1,12.6,1),n.strew(["tree","ginkgo","topiary","bush"],28,bs).strew(["tree","ginkgo","banglang"],10,[-15,5,0,16]),n.L}},{id:"congvien",n:"C\xF4ng vi\xEAn gi\u1EA3i tr\xED",d:"V\xF2ng quay, ng\u1EF1a g\u1ED7, r\u1EA1p xi\u1EBFc v\xE0 khinh kh\xED c\u1EA7u",f(n){n.ext(-9,1,8.5,1.2).ext(-8,9,8.5,1.2).ext(0,5.5,4,1.15).soft(-8,5,13,1).all(Zs).paint(Ss,-8,6.4,3.2).trail(Ss,[[-8,6.4],[-3,3.6],[2.6,2.5],[5.6,4.8]],.7).trail(Ss,[[-8,6.4],[-8,14]],.75).trail(Ss,[[-13,4.6],[-8,6.4]],.6),n.add("ferris",-10.6,.4,.1,1,1.25).add("carousel",-8,6.4,0,0,1.05).add("circus",-12.6,9.6,.4,0).add("bouncy",-4.4,8.2,-.4,0).add("stage",-4.2,12.4,-.25,0).add("slide",-12.6,5.4,.3,1).add("trampoline",-5,5,0,0).add("seesaw",-10.9,5.9,.4).add("sandbox",-10.4,12.4).add("swing",-11.6,13.8,.2,1).add("pool",1.5,5,-.15,0,.8),n.add("foodtruck",-5.6,.8,-.1,2).add("stall",-3.4,1.2,-.1,0).add("stall",-7.6,1.6,0,1).add("heartarch",-8,14,0,0,1.05).add("balloon",-14.4,13.6,0,0,1.1,{y:2.5}).add("balloon",-2,15.6,0,1,1,{y:3.4}).add("balloon",-17.6,5,0,2,1,{y:4}).add("lampstring",-8.2,3.2,0,1).add("lampstring",-5.6,6.9,-.7,1).add("fwbox",-14.6,7.2).add("fwbox",-1.3,9.6).add("train",-6.4,10.4,.1,1,.8).add("wagon",-8.1+.1,10.55,.1,3,.8);for(let[t,e,i,s]of[["kid",-6.2,4.4,0],["kid",-10,4.2,1],["kid",-3.4,6.6,2],["kid",-9.6,9,3],["guitar",-4.4,12.4,1],["chef",-4.9,2.4,0],["princess",-6.6,8.6,0],["minibot",-9.8,7.9,1]])n.add(t,e,i,.1,s,1,t==="guitar"?{y:.45}:{});n.add("lionking",-13.4,7.2,.9).add("elephant",-13.8,12.2+.4,.9,1,.8);for(let[t,e]of[[-10.6,7.8],[-5.6,9.7],[-6.8,12.6],[-9.2,12.6],[-2.6,4.4],[-1,2]])n.add("lamp2",t,e);for(let[t,e]of[[-9.4,14.6],[-6.6,14.6],[-12.5,3.2]])n.add("ringbed",t,e,0,1,.8);return n.strew(["tree","blossom","topiary","flowers"],28,bs).strew(["tree","topiary","hydrangea"],10,[-15,7,0,16]),n.L}},{id:"phep",n:"R\u1EEBng ph\xE9p thu\u1EADt",d:"N\u1EA5m kh\u1ED5ng l\u1ED3, pha l\xEA, r\u1ED3ng v\xE0 th\xE1p ph\xF9 th\u1EE7y",f(n){n.ext(-9,1,8,1.4).ext(-8,9,7.5,1.1).soft(-9,5,12).all(gu).ext(-11.5,.2,3.2,3).ext(-5.5,11.4,2.4,2),n.land.brush("lake",-8.6,7.2,1.9,.3,.02,.95),n.trail(ta,[[-13,4.6],[-9,4],[-3,3],[2.6,2.4],[5.6,4.8]],.5),n.add("wizard",-11.5,.1,.2,0,1.2).add("treehouse",-5.8,.4,.2,0,1.15).add("mush",-8.4,1.2,0,0,1.5).add("mush",-3.4,4.8,0,2,1.3).add("mush",-13,7.2,0,1,1.6).add("mush",-11.6,9.8,0,3,1.1).add("mush",-2.7,.9,0,1,.9).add("mush",1.2,4.9,0,0,1.4).add("mush",2.7,3.7,0,2,.8).add("stones",-9.6,12.2,0,0,.9).add("dragon",-5.5,11.4,.3,2,1.4).add("gazebo",-4.6,7.6,0,1,.9);for(let[t,e,i,s]of[[-10.9,5.6,0,1.2],[-6.4,5.4,1,1],[-13.7,2.7,2,1.1],[-3.6,9.9,0,1.2],[-7.4,9.9,3,1],[-.6,3.8,1,1],[3.6,4.5,2,.8],[-12.9,11.6,1,1.3],[-9.6,12.2,0,1.1],[-9,2.9,2,.7]])n.add("crystal",t,e,t,i,s);return n.add("wizardman",-9.6,3.2,.3).add("wizardman",-10.6,11.1,.4,1).add("princess",-4.6,7.6,0,3).add("gnome",-7.4,2.5,.3).add("gnome",-6.9,2.7,0,1).add("gnome",-2.4,4.1,.2,2).add("ghost",-12.4,5.9,.4).add("ghost",-1.6,1.9,.2).add("owl",-7,3.8,.3).add("frog",-10.4,7.8,1).add("frog",-6.9,6.7,2,1).add("lily",-8.2,7.6,0,2).add("lily",-9.4,6.6,1,1).add("swan",-8.4,6.4,1).add("butterfly",-5.4,4).add("butterfly",-11.4,7.6,1,1).add("butterfly",-.4,5.2,2,2).add("deer",-4,6.2,.8).add("fox",-12.2,3.6,1).add("chest",-6.6,12.6,.6).add("ufo",-16,12,0,1),n.strew(["tree","banglang","fern","mush","bush"],40,bs,{c:.8,dc:.5}).strew(["banglang","fern","tree","flowers"],14,[-15,6,-1,15]),n.L}},{id:"khunglong",n:"\u0110\u1EA3o kh\u1EE7ng long",d:"N\xFAi l\u1EEDa, kh\u1EE7ng long, d\u1EEBa v\xE0 l\u1EC1u th\xE1m hi\u1EC3m",f(n){n.ext(-9,1,8.5,1.3).ext(-8,9.5,8,1.1).soft(-9,5,13).all(Zs).paint(Em,-11,-.4,3.6).paint(mu,-7,14,4).trail(ta,[[-12.5,6],[-7,5],[-2,3.2],[2.6,2.4],[5.6,4.8]],.7),n.land.brush("lake",-12,9.4,1.8,.3,.02,.9),n.add("volcano",-10.8,-.6,0,0,1.45).add("dino",-7.2,2.6,.5,0,2).add("dino",-2.8,8.2,-.5,1,1.6).add("longneck",-9.6,11.9,.9,0,1.6).add("longneck",-13.2,5.4,.5,1,1.2).add("dino",2,4.9,-.6,2,1.2).add("longneck",-4.4,.6,.4,2,1.05).add("fossil",-6,12.6,.3).add("cave",-2.9,1.3-.2,.1,0,.8).add("geyser",-8.2,5.4+.9,0,0,.9).add("totem",-11.6,13.2,.4).add("totem",-10.4,13.8,.2,0,.8).add("wreck",-1.2,13.4,.4),n.add("tent",-4.9,5.4+.4,-.3,2).add("fire",-5.4,7.3).add("logs",-6.6,7.2,.8).add("telescope",-4.4,7).add("car",-7.4,4.9,.1,2).add("heli",-3.6,11,.6,2).add("fisher",-5.9,6.3,.4,1).add("farmer",-6.4,6.4,-.2,2).add("crates",-3.8,5.2).add("turtle",-9,14.7,.5).add("eagle",-14,3).add("eagle",-5,10,1).add("whale",-14,17.6,.6).add("shark",1.8,17.2,1.2);for(let[t,e]of[[-13.8,3.2],[-13.8,11.3],[-3.4,12.7],[3.6,3.7],[-.6,5.2]])n.add("palm",t,e,t*3,0,1.15);return n.strew(["fern","fern","palm","banana","rock"],24,bs,{c:.8,dc:.4}).strew(["fern","fern","rock"],14,[-15,5,0,16],{c:.9,dc:.5}),n.L}}],Cm=(n,t)=>{let e=ea.find(i=>i.id===t)||ea[0];return n.reset(),e.f(W3(n,1e3+ea.indexOf(e)*77))};var xf=[{name:"H\xE0 N\u1ED9i",lat:21.0245,lon:105.8412},{name:"\u0110\xE0 N\u1EB5ng",lat:16.0678,lon:108.2208},{name:"TP. H\u1ED3 Ch\xED Minh",lat:10.823,lon:106.6296},{name:"H\u1EA3i Ph\xF2ng",lat:20.8648,lon:106.6835},{name:"\u0110\xE0 L\u1EA1t",lat:11.9465,lon:108.4419},{name:"C\u1EA7n Th\u01A1",lat:10.0371,lon:105.7883}],Y3={0:"Tr\u1EDDi quang",1:"\xCDt m\xE2y",2:"C\xF3 m\xE2y",3:"Nhi\u1EC1u m\xE2y",45:"S\u01B0\u01A1ng m\xF9",48:"S\u01B0\u01A1ng m\xF9 \u0111\xF3ng b\u0103ng",51:"M\u01B0a ph\xF9n nh\u1EB9",53:"M\u01B0a ph\xF9n",55:"M\u01B0a ph\xF9n d\xE0y",56:"M\u01B0a ph\xF9n l\u1EA1nh",57:"M\u01B0a ph\xF9n l\u1EA1nh",61:"M\u01B0a nh\u1EB9",63:"M\u01B0a v\u1EEBa",65:"M\u01B0a to",66:"M\u01B0a b\u0103ng",67:"M\u01B0a b\u0103ng to",71:"Tuy\u1EBFt nh\u1EB9",73:"Tuy\u1EBFt r\u01A1i",75:"Tuy\u1EBFt d\xE0y",77:"H\u1EA1t tuy\u1EBFt",80:"M\u01B0a r\xE0o nh\u1EB9",81:"M\u01B0a r\xE0o",82:"M\u01B0a r\xE0o r\u1EA5t to",85:"M\u01B0a tuy\u1EBFt nh\u1EB9",86:"M\u01B0a tuy\u1EBFt",95:"D\xF4ng",96:"D\xF4ng k\xE8m m\u01B0a \u0111\xE1",97:"D\xF4ng m\u1EA1nh",99:"D\xF4ng m\u1EA1nh, m\u01B0a \u0111\xE1"},xu=n=>Y3[n]||"Kh\xF4ng r\xF5";function vf(n,t=50,e=8){let i={51:.18,53:.28,55:.4,56:.25,57:.4,61:.35,63:.6,65:1,66:.4,67:.8,80:.45,81:.7,82:1,95:.85,96:.95,97:1,99:1}[n]||0,s={71:.35,73:.65,75:1,77:.4,85:.45,86:.9}[n]||0,r=n===45||n===48?1:i>.5||s?.3:0,a=le(t/100);return(i||s)&&(a=Math.max(a,.8)),n===0&&(a=Math.min(a,.15)),{cloud:a,rain:i,snow:s,fog:r,thunder:n>=95,wind:le(e/45)}}var Al=n=>n<=1?"clear":n===2?"part":n===3?"cloud":n<=48?"fog":n>=95?"storm":n>=71&&n<=77||n===85||n===86?"snow":"rain",gf=(n,t)=>Date.parse(n+(n.length===16?":00Z":"T00:00:00Z"))-t*1e3;function $3(n){let t=n.utc_offset_seconds||0,e=n.hourly,i=n.daily,s=n.current;return{off:t,at:Date.now(),cur:{temp:s.temperature_2m,feels:s.apparent_temperature,hum:s.relative_humidity_2m,code:s.weather_code,cloud:s.cloud_cover,wind:s.wind_speed_10m},hours:e.time.map((r,a)=>({t:gf(r,t),temp:e.temperature_2m[a],code:e.weather_code[a],cloud:e.cloud_cover[a],wind:e.wind_speed_10m[a],pop:e.precipitation_probability?e.precipitation_probability[a]:null})),days:i.time.map((r,a)=>({t:gf(r,t),code:i.weather_code[a],max:i.temperature_2m_max[a],min:i.temperature_2m_min[a],sr:gf(i.sunrise[a],t),ss:gf(i.sunset[a],t)}))}}async function Rm(n){let t=new URLSearchParams({latitude:(+n.lat).toFixed(2),longitude:(+n.lon).toFixed(2),timezone:"auto",forecast_days:6,wind_speed_unit:"kmh",current:"temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,cloud_cover,wind_speed_10m",hourly:"temperature_2m,weather_code,cloud_cover,wind_speed_10m,precipitation_probability",daily:"weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset"}),e=await fetch("https://api.open-meteo.com/v1/forecast?"+t);if(!e.ok)throw new Error("HTTP "+e.status);return $3(await e.json())}async function Pm(n){let t=await fetch("https://geocoding-api.open-meteo.com/v1/search?"+new URLSearchParams({name:n,count:6,language:"vi",format:"json"}));if(!t.ok)throw new Error("HTTP "+t.status);return((await t.json()).results||[]).map(e=>({name:e.name,sub:[e.admin1,e.country].filter(Boolean).join(", "),lat:e.latitude,lon:e.longitude}))}function Im(){let t=Math.floor((Date.now()+252e5)/864e5)*864e5-252e5,e=[2,3,61,1,80,2],i=[...Array(144)].map((r,a)=>{let o=a%24,l=e[a/24|0];return{t:t+a*36e5,temp:21+5*Math.sin((o-9)/24*6.283)+(a/24|0)*.3,code:l,cloud:{1:20,2:45,3:85,61:95,80:85}[l],wind:9+o%6,pop:l>50?70:10}}),s=i[Math.floor((Date.now()-t)/36e5)];return{off:25200,at:Date.now(),sample:!0,cur:{temp:s.temp,feels:s.temp,hum:74,code:2,cloud:45,wind:11},hours:i,days:e.map((r,a)=>({t:t+a*864e5,code:r,max:26,min:18,sr:t+a*864e5+6.5*36e5,ss:t+a*864e5+17.35*36e5}))}}var Dm="https://nominatim.openstreetmap.org/",Lm="https://api.bigdatacloud.net/data/reverse-geocode-client?",Z3=()=>new Promise(n=>{if(!navigator.geolocation)return n(null);let t=setTimeout(()=>n(null),21e3),e=i=>{clearTimeout(t),n(i)};navigator.geolocation.getCurrentPosition(i=>e(i.coords),()=>e(null),{enableHighAccuracy:!0,timeout:2e4,maximumAge:12e4})});async function yf(n){let t=new AbortController,e=setTimeout(()=>t.abort(),12e3);try{let i=await fetch(n,{signal:t.signal});if(!i.ok)throw new Error("HTTP "+i.status);return await i.json()}finally{clearTimeout(e)}}var vu=n=>n.filter((t,e)=>t&&n.findIndex(i=>i&&i.toLowerCase()===t.toLowerCase())===e);function Nm(n,t=0){let e=t<400&&n.road?(t<45&&n.house_number?n.house_number+" ":"")+n.road:null,i=t<1500&&(n.neighbourhood||n.hamlet)||null,s=n.quarter||n.suburb||n.village||n.town||n.city_district||n.municipality||null,r=n.city_district||n.district||n.county||null,a=n.city||n.state||n.province||n.region||null,o=vu([e,i,s,r,n.town,a]);return{name:vu([e,s||i,a]).join(", ")||n.country||"V\u1ECB tr\xED hi\u1EC7n t\u1EA1i",addr:o.join(", ")}}var K3=(n,t)=>Math.hypot((n.lat-t.lat)*111e3,(n.lon-t.lon)*111e3*Math.cos(n.lat*Math.PI/180));async function Um(n){let t=await Z3();if(t){let i={lat:+t.latitude.toFixed(5),lon:+t.longitude.toFixed(5),acc:Math.round(t.accuracy||0),src:"gps",at:Date.now()};if(n&&n.src==="gps"&&n.addr&&K3(n,i)<80)return{...n,at:i.at,acc:Math.min(n.acc||1e9,i.acc)};try{let s=await yf(Dm+"reverse?"+new URLSearchParams({format:"jsonv2",lat:i.lat,lon:i.lon,zoom:18,addressdetails:1,"accept-language":"vi"}));if(s&&s.address)return{...i,...Nm(s.address,i.acc)}}catch{}try{let s=await yf(Lm+new URLSearchParams({latitude:i.lat.toFixed(2),longitude:i.lon.toFixed(2),localityLanguage:"vi"})),r=vu([s.locality,s.city||s.principalSubdivision]).join(", ");return{...i,name:r||"V\u1ECB tr\xED hi\u1EC7n t\u1EA1i",addr:""}}catch{return{...i,name:"V\u1ECB tr\xED hi\u1EC7n t\u1EA1i",addr:""}}}let e=await yf(Lm+new URLSearchParams({localityLanguage:"vi"}));if(typeof e.latitude!="number")throw new Error("no location");return{lat:+e.latitude.toFixed(2),lon:+e.longitude.toFixed(2),src:"ip",at:Date.now(),acc:0,addr:"",name:e.city||e.principalSubdivision||e.locality||"V\u1ECB tr\xED hi\u1EC7n t\u1EA1i"}}async function Fm(n){return(await yf(Dm+"search?"+new URLSearchParams({format:"jsonv2",q:n,limit:6,addressdetails:1,"accept-language":"vi"}))).map(e=>{let i=Nm(e.address||{});return{name:e.name&&!i.name.includes(e.name)?e.name+", "+i.name:i.name,addr:e.display_name,sub:e.display_name,lat:+e.lat,lon:+e.lon}})}var na=window.chrome&&window.chrome.webview,Sr=!!na,Om={},br=(n,t)=>(Om[n]||=[]).push(t),j3=n=>(Om[n.type]||[]).forEach(t=>t(n)),El=(n,t={})=>na&&na.postMessage(JSON.stringify({cmd:n,...t}));na&&na.addEventListener("message",n=>{try{j3(typeof n.data=="string"?JSON.parse(n.data):n.data)}catch(t){console.error(t)}});var Bm="claude-island",km=!1;function zm(n){if(km)return;let t=JSON.stringify(n);if(na)El("save",{data:t});else try{localStorage.setItem(Bm,t)}catch{}}function Gm(){return new Promise(n=>{if(!na){let i=null;try{i=JSON.parse(localStorage.getItem(Bm))}catch{}return n({state:i,theme:null})}let t=!1,e=i=>{t||(t=!0,n(i))};br("boot",i=>{let s=null;try{s=i.state?JSON.parse(i.state):null}catch{}e({state:s,theme:i.theme})}),El("ready"),setTimeout(()=>{t||(km=!0),e({state:null,theme:null})},15e3)})}var Vm=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Hm=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Wm=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Xm=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var qm=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Ym=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var $m=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Zm=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Km=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var jm=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Jm=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var Qm=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var t1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var e1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var n1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var i1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var s1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var r1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var a1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var o1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var l1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var c1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var h1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var f1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var d1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var u1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var p1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var m1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var g1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var x1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var v1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var y1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var _1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var M1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var w1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var S1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var b1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var T1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var A1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var E1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var C1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var R1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var P1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var I1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var L1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var D1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var N1=`<!-- @license lucide-static v1.96.0 - ISC -->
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
`;var gn={back:v1,screen:y1,db:_1,power:M1,map:w1,shovel:S1,tree:b1,garden:T1,house:A1,city:E1,road:C1,deco:R1,fun:P1,fest:I1,nature:L1,animal:D1,folk:N1,grow:h1,shrink:f1,gauge:d1,eraser:u1,redo:p1,chevD:m1,chevU:g1,disk:x1,home:n1,rotl:i1,zoomIn:s1,zoomOut:r1,up:a1,down:o1,palette:l1,copy:c1,nav:Vm,gear:Hm,x:Wm,minus:Xm,refresh:qm,undo:Ym,trash:$m,rot:Zm,compass:Km,chev:jm,eye:Jm,eyeOff:Qm,search:t1,pin:e1};for(let n in gn)gn[n]=gn[n].slice(gn[n].indexOf("<svg")).replace("<svg",'<svg aria-hidden="true"');var ia=(n,t,e,i="#fff",s="#dbe6f7")=>`<g transform="translate(${n} ${t}) scale(${e})"><path d="M14 40h34a11 11 0 0 0 2-21.800A16 16 0 0 0 19.500 16 12.200 12.200 0 0 0 14 40Z" fill="${i}"/><path d="M14 40h34a11 11 0 0 0 10.500-14.300C55 33 47 34 38 33.500 26 33 12 35 5 33a12 12 0 0 0 9 7Z" fill="${s}"/></g>`,XM=(n,t,e)=>`<g stroke="#ffc53a" stroke-width="3" stroke-linecap="round">${[...Array(8)].map((i,s)=>{let r=s*Math.PI/4,a=Math.cos(r),o=Math.sin(r);return`<path d="M${(n+a*(e+4)).toFixed(1)} ${(t+o*(e+4)).toFixed(1)}L${(n+a*(e+8.5)).toFixed(1)} ${(t+o*(e+8.5)).toFixed(1)}"/>`}).join("")}</g><circle cx="${n}" cy="${t}" r="${e}" fill="#ffc021"/><circle cx="${n-e*.25}" cy="${t-e*.28}" r="${e*.6}" fill="#ffd75e"/>`,qM=(n,t,e)=>`<path transform="translate(${n} ${t}) scale(${e/14})" d="M5-13A14 14 0 1 0 13 6 11.500 11.500 0 0 1 5-13Z" fill="#ffe9ad"/>`,U1=(n,t="#5fb8ff")=>[...Array(n)].map((e,i)=>`<path d="M${22+i*10} 48l-3.500 8" stroke="${t}" stroke-width="3.400" stroke-linecap="round"/>`).join("");function Cl(n,t){let e=t?qM:XM,i;return n==="clear"?i=e(32,32,t?19:14):n==="part"?i=e(t?40:24,22,t?14:12)+ia(6,18,.92):n==="cloud"?i=ia(18,8,.7,"#dfe8f5","#b9c8de")+ia(3,17,.95):n==="fog"?i=ia(6,4,.92)+'<g stroke="#dbe6f7" stroke-width="3.400" stroke-linecap="round"><path d="M12 48h40M18 56h28"/></g>':n==="rain"?i=ia(5,4,.95,"#e6eefa","#b9c8de")+U1(4):n==="snow"?i=ia(5,4,.95)+[22,33,44].map((s,r)=>`<circle cx="${s}" cy="${50+r%2*6}" r="2.800" fill="#fff"/>`).join(""):i=ia(5,3,.95,"#cfd9ea","#94a6c4")+'<path d="M35 40l-9 12h7l-3 10 11-14h-7l4-8z" fill="#ffc93c"/>'+U1(1),`<svg viewBox="0 0 64 64" aria-hidden="true">${i}</svg>`}var to={bolt:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.500 1.500 4 14h6.500L8.500 22.500 20 9.500h-7z" fill="#ffc93c"/></svg>',drop:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.800C16 7 19.500 10.800 19.500 15a7.500 7.500 0 0 1-15 0C4.500 10.800 8 7 12 1.800Z" fill="#53bdff"/><path d="M8 14.500c0 2.500 1.500 4 3.500 4.500" stroke="#d6f0ff" stroke-width="1.800" fill="none" stroke-linecap="round"/></svg>',ship:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#fff"/><path d="M12 6v6.300l4 2.300" stroke="#35518e" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',build:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 17.500C5 14.500 19 14.500 22 17.500 20 21 4 21 2 17.500Z" fill="#6fb347"/><path d="M4 19c4 2 12 2 16 0-2 3-14 3-16 0Z" fill="#b98253"/><path d="M8.300 9.500v7h7.400v-7L12 6.300z" fill="#fff0dc"/><path d="M6.500 10.300 12 5l5.500 5.300-1.300 1.300L12 7.600l-4.200 4z" fill="#e2563f"/><path d="M10.900 12.700h2.300v3.800h-2.300z" fill="#a3602f"/><path d="M18.300 13.300h1.200v3h-1.200z" fill="#8a5a34"/><path d="M18.900 7l2.300 6.600h-4.600z" fill="#4f9a3a"/></svg>'},Ts=(n,t,e="")=>`<svg viewBox="0 0 64 48" aria-hidden="true"><path d="M0 36h64v12H0z" fill="#3f9fd0"/><path d="${n}" fill="#b98a5c"/><path d="${n}" fill="none" stroke="#7dbb45" stroke-width="4.500" stroke-linejoin="round" clip-path="inset(0 0 13px 0)"/>${e}${t?`<path d="${t}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`:""}</svg>`,F1={up:Ts("M2 48V34C16 33 20 20 32 20s16 13 30 14v14Z","M32 15V4m-5 5 5-5 5 5"),down:Ts("M2 48V24h16c6 0 6 15 14 15s8-15 14-15h16v24Z","M32 8v17m-5-5 5 5 5-5"),step:Ts("M2 48V36h16V15h28v21h16v12Z","M32 11V3m-4 4 4-4 4 4"),flat:Ts("M2 48V26h60v22Z","M14 15h36m-5-5 5 5-5 5M19 10l-5 5 5 5"),smooth:Ts("M2 48V32c10 0 12-12 22-10s14 10 38 4v22Z","M8 14c8-8 14 6 24 0s16-6 24 0"),lake:Ts("M2 48V22h12c6 0 6 14 18 14s12-14 18-14h12v26Z","",'<path d="M13.500 24h37c-5 2-6 11.500-18.500 11.500S18.500 26 13.500 24Z" fill="#58c4ea"/><path d="M22 28h9M34 30h7" stroke="#e8fbff" stroke-width="2" stroke-linecap="round"/>'),river:Ts("M2 48V12h24v18h12v8h24v10Z","",'<path d="M4 11h24q4 0 4 5v12h8q3 0 3 4v5h19" fill="none" stroke="#58c4ea" stroke-width="6" stroke-linejoin="round"/><path d="M32 17v9M43 33v3" stroke="#fff" stroke-width="2" stroke-linecap="round"/>'),mount:Ts("M6 48V34l8-22h34l8 22v14Z","",'<ellipse cx="31" cy="12.500" rx="14" ry="4.500" fill="#58c4ea"/><path d="M27 15h8l2 23H25Z" fill="#8fdcf6"/><path d="M29 18v14M33 20v14" stroke="#fff" stroke-width="1.800" stroke-linecap="round"/><ellipse cx="31" cy="38" rx="9" ry="2.600" fill="#fff"/>'),dry:Ts("M2 48V22h12c6 0 6 14 18 14s12-14 18-14h12v26Z","M23 10l18 18M41 10 23 28"),orig:Ts("M2 48V30c14-2 18-6 30-6s18 4 30 6v18Z","M24 14a8.500 8.500 0 1 1 3 5M24 7v7h7")};var bt=(n,t=document)=>t.querySelector(n),Fi=n=>String(n??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Oi=n=>String(n).padStart(2,"0"),O1=["CN","Th 2","Th 3","Th 4","Th 5","Th 6","Th 7"],B1=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d"),yu=n=>[["","Kh\xF4ng hi\u1EC7n"],...Object.entries(wr)].map(([t,e])=>`<option value="${t}" ${t===(n||"")?"selected":""}>${e}</option>`).join(""),Rl=(n,t,e,i,s="")=>`<button role="tab" data-${n}="${t}" title="${i}" ${s}>${gn[e]}<span>${i}</span></button>`,k1=[["view","screen","Hi\u1EC3n th\u1ECB"],["data","gauge","Ch\u1ED7 hi\u1EC7n s\u1ED1 li\u1EC7u"],["city","nav","\u0110\u1ECBa \u0111i\u1EC3m"],["src","db","D\u1EEF li\u1EC7u Claude",1],["sys","power","H\u1EC7 th\u1ED1ng",1]],_f=class{constructor(t){this.a=t,this.el=bt("#hud"),this.off=!1,this.menu="home",this.pops={},this.bubs=new Map,this.el.innerHTML=`
<div id="bubs"></div>
<div id="drag" title=""></div>
<button id="wx" class="glass" aria-expanded="false" aria-controls="fc"><span id="wxi"></span><span class="col"><b id="clk"></b><span id="date"></span></span><i class="sep"></i><span class="th"><svg viewBox="0 0 20 44" aria-hidden="true"><path d="M10 2a5 5 0 0 0-5 5v19.500a8.500 8.500 0 1 0 10 0V7a5 5 0 0 0-5-5Z" fill="none" stroke="#e8f0ff" stroke-width="2.200"/><circle cx="10" cy="33" r="5" fill="#ff6b57"/><rect id="merc" x="8.300" y="14" width="3.400" height="18" rx="1.700" fill="#ff6b57"/></svg></span><span class="col"><b id="tmp"></b><span id="cond"></span></span><span id="loc"></span></button>
<section id="fc" class="glass panel" hidden aria-label="D\u1EF1 b\xE1o"></section>
<div id="bt" class="glass"></div>
<button id="menu" class="glass">${to.build}X\xE2y d\u1EF1ng \u0111\u1EA3o</button>
<section id="dockp" class="glass" hidden aria-label="X\xE2y d\u1EF1ng \u0111\u1EA3o"></section>
<div id="selb" class="glass" hidden role="toolbar" aria-label="Ch\u1EC9nh v\u1EADt \u0111ang ch\u1ECDn"></div>
<div id="src" class="glass"></div>
<section id="side" class="glass panel" hidden></section>
<div id="toast" aria-live="polite" aria-atomic="true"></div>`;let e=(r,a,o,l)=>{let c=document.createElement("button");c.className="wb",c.innerHTML=gn[a],c.title=o,c.setAttribute("aria-label",o),c.id=r,c.onclick=l,bt("#bt").append(c)};e("b-set","gear","C\xE0i \u0111\u1EB7t",()=>this.side?this.close():this.openSet()),t.hosted&&(e("b-min","minus","Thu nh\u1ECF",()=>t.send("min")),e("b-x","x","\u0110\xF3ng \u0111\u1EA3o (app v\u1EABn \u1EDF khay h\u1EC7 th\u1ED1ng)",()=>t.send("close"))),bt("#wx").onclick=()=>{if(!bt("#fc").hidden){this.fcClose();return}bt("#fc").hidden=!1,bt("#wx").setAttribute("aria-expanded",!0),this.forecast()};let i=bt("#drag"),s=0;if(i.onpointerdown=r=>{if(r.button!==0)return;let a=performance.now(),o=a-s<450;s=o?0:a,t.send(o?"max":"drag")},t.hosted)for(let r of["n","s","e","w","ne","nw","se","sw"]){let a=document.createElement("div");a.className="rz rz-"+r,a.onpointerdown=()=>t.send("resize",{dir:r}),document.body.append(a)}bt("#menu").onclick=()=>this.build(),this.home()}update(){let t=this.a,e=t.wx,i=t.now(),s=e?e.off*1e3:-new Date().getTimezoneOffset()*6e4,r=new Date(i+s),a=t.wxAt(),o=e&&e.days.find(_=>i>=_.t&&i<_.t+864e5),l=o?i<o.sr||i>o.ss:r.getUTCHours()<6||r.getUTCHours()>=18;bt("#clk").textContent=Oi(r.getUTCHours())+":"+Oi(r.getUTCMinutes()),bt("#date").textContent=`${O1[r.getUTCDay()]}, ${Oi(r.getUTCDate())}/${Oi(r.getUTCMonth()+1)}`;let c=a?Al(a.code)+l:"x";c!==this.wk&&(this.wk=c,bt("#wxi").innerHTML=a?Cl(Al(a.code),l):Cl("cloud",l)),bt("#tmp").textContent=a?Math.round(a.temp)+"\xB0C":"--\xB0C";let h={clear:"quang",cloud:"\xE2m u",rain:"m\u01B0a",storm:"d\xF4ng",fog:"s\u01B0\u01A1ng",snow:"tuy\u1EBFt"}[t.st.set.demoWx];if(bt("#cond").textContent=h?"Xem th\u1EED: "+h:a?xu(a.code):t.wxErr?"M\u1EA5t k\u1EBFt n\u1ED1i":"\u0110ang t\u1EA3i",a){let _=le((a.temp+5)/45);bt("#merc").setAttribute("y",30-_*22),bt("#merc").setAttribute("height",4+_*22)}bt("#wx").title=(t.st.set.city?t.st.set.city.name+". ":"")+"B\u1EA5m \u0111\u1EC3 xem d\u1EF1 b\xE1o v\xE0 tua th\u1EDDi gian",bt("#wx").classList.toggle("shift",t.shift>0);let d=t.st.set.city,f=(d?d.name:t.locBusy?"\u0110ang t\xECm v\u1ECB tr\xED":"Ch\u01B0a c\xF3 v\u1ECB tr\xED")+(t.st.set.auto&&d&&d.src==="ip"?" (\u01B0\u1EDBc l\u01B0\u1EE3ng)":"");f!==this.ln&&(this.ln=f,bt("#loc").title=d?d.addr||d.name:"",bt("#loc").innerHTML=gn.nav+`<span>${Fi(f)}</span>`);let u=t.usage,g=Date.now();for(let _ of this.bubs.values())this.fill(_);let y=u&&u.okAt&&g-u.okAt>45*6e4,m=u&&u.okAt?new Date(u.okAt):null,p=u?u.sample?"B\u1EA3n xem th\u1EED, s\u1ED1 li\u1EC7u Claude l\xE0 m\u1EABu":m?`${y?"S\u1ED1 c\u0169, l\xFAc":"S\u1ED1 li\u1EC7u l\xFAc"} ${Oi(m.getHours())}:${Oi(m.getMinutes())}${u.source?" \xB7 "+u.source:""}`:u.error||"Ch\u01B0a c\xF3 s\u1ED1 li\u1EC7u":"\u0110ang n\u1ED1i v\u1EDBi app",x=p+(u&&u.note||"")+(e&&e.sample?1:0);if(x!==this.sk){this.sk=x,bt("#src").innerHTML=`<span class="${y||u&&u.error?"warn":""}" title="${Fi(u&&(u.error||u.note))}">${Fi(p)}${e&&e.sample?" \xB7 th\u1EDDi ti\u1EBFt m\u1EABu":""}</span>${t.hosted?`<button aria-label="L\xE0m m\u1EDBi s\u1ED1 li\u1EC7u" title="L\xE0m m\u1EDBi s\u1ED1 li\u1EC7u">${gn.refresh}</button>`:""}`;let _=bt("#src button");_&&(_.onclick=()=>{t.send("refresh"),t.reloadWx(),this.toast("\u0110ang l\xE0m m\u1EDBi")})}}fill(t){let e=t.dataset.m,i=Tl(this.a.usage,e);if(t.kind!==e){t.kind=e,t.classList.toggle("talk",e==="status");let l={five:to.bolt,week:to.drop,fiveReset:to.ship,weekReset:to.ship}[e];t.innerHTML=e==="status"?'<i class="dot"></i><span></span>':`${l}<div><b></b><span></span>${e==="five"||e==="week"?`<div class="bar ${e==="five"?"g":"b"}"><i></i></div>`:""}</div>`}t.mini&&i.used!==null&&(i.text=`\u0111\xE3 d\xF9ng ${i.used}%`);let s=bt("span",t),r=bt("b",t),a=bt(".bar",t),o=bt(".dot",t);s.textContent!==i.text&&(s.textContent=i.text),r&&r.textContent!==i.title&&(r.textContent=i.title),o&&(o.className="dot "+i.lv),a&&(a.className="bar "+(e==="five"?"g ":"b ")+i.lv,a.firstChild.style.width=(i.used||0)+"%")}place(t,e,i,s,r){document.body.classList.toggle("fcopen",!bt("#fc").hidden),document.body.classList.toggle("building",this.menu==="build");let a=this.off||this.a.st.set.autohide&&i>8&&!this.busy();document.body.classList.toggle("quiet",a);let o=parseFloat(getComputedStyle(document.documentElement).fontSize),l=1.2*o,c=this.a.isle.tool;if(e||c){let u=bt("#selb"),g=u.offsetWidth,y=u.offsetHeight,m=bt("#dockp"),p=m.offsetLeft+m.offsetWidth+o*.8,x=r-y-o*1.2,[_,M]=c?[(p+s)/2,0]:e;u.style.transform=`translate(${le(_-g/2,p,Math.max(p,s-g-o)).toFixed(1)}px,${(c?x:le(M+o*1.6,l,x)).toFixed(1)}px)`}let h=new Set,d=a?null:bt("#wx").getBoundingClientRect(),f=d?[[d.left,d.top,d.width,d.height]]:[];for(let{id:u,m:g,x:y,y:m,ok:p,side:x}of t){h.add(u);let _=this.bubs.get(u);_?_.dataset.m!==g&&(_.dataset.m=g,this.fill(_)):(_=document.createElement("div"),_.className="bub no",_.dataset.m=g,_.mini=u[0]==="i",bt("#bubs").append(_),this.bubs.set(u,_),this.fill(_));let M=p&&y>-20&&y<s+20&&m>-20&&m<r&&this.menu!=="build";if(_.classList.toggle("no",!M||a&&!this.pops[u]),!M)continue;let A=_.offsetWidth,w=_.offsetHeight,v=x&&y+o*1.2+A<s-o;_.classList.toggle("side",!!v);let S=le(v?y+o*1.2:y-A/2,o,Math.max(o,s-A-o)),L=le(v?m-w*.3:m-w-o*.7,l,r-w-o);for(let C=0,B=!1;C<12;C++){let G=f.find(P=>S<P[0]+P[2]&&S+A>P[0]&&L<P[1]+P[3]&&L+w>P[1]);if(!G)break;B=B||G[1]-w-o*.5<l,L=B?G[1]+G[3]+o*.5:G[1]-w-o*.5}f.push([S,L,A,w]),_.style.transform=`translate(${S.toFixed(1)}px,${L.toFixed(1)}px)`,_.style.setProperty("--tx",le(y-S,18,A-18)+"px")}for(let[u,g]of this.bubs)h.has(u)||(g.remove(),this.bubs.delete(u))}busy(){return this.side||this.menu!=="home"||!bt("#fc").hidden}focus(t){let e=this.bubs.get(t);if(!e){this.openData(t);return}this.pops[t]=1,e.classList.remove("ping"),e.offsetWidth,e.classList.add("ping"),clearTimeout(this["t"+t]),this["t"+t]=setTimeout(()=>{delete this.pops[t]},4500)}fullState(t){document.body.classList.toggle("full",t);let e=bt("#s-fs");e&&(e.checked=t)}toggle(){this.off=!this.off,this.off&&(this.close(),this.fcClose(),this.home(),this.toast("\u0110\xE3 \u1EA9n c\xE1c b\u1EA3ng. B\u1EA5m H \u0111\u1EC3 hi\u1EC7n l\u1EA1i"))}wake(){}esc(){let t=this.a.isle;if(t.tool)t.pick(null),this.mark();else if(t.erase)t.setErase(!1),this.mark();else if(t.sel)t.select(null);else if(this.menu!=="home")this.pane?this.fold():this.home();else if(this.side)this.close();else if(!bt("#fc").hidden)this.fcClose();else return!1;return!0}toast(t){let e=bt("#toast");e.textContent=t,e.classList.add("on"),clearTimeout(this.tt),this.tt=setTimeout(()=>e.classList.remove("on"),2600)}fcClose(){bt("#fc").hidden||(bt("#fc").hidden=!0,bt("#wx").setAttribute("aria-expanded",!1),this.a.shift&&this.a.setShift(0))}forecast(){let t=this.a,e=t.wx,i=bt("#fc");if(!e){i.innerHTML=`<p>${t.wxErr?"Kh\xF4ng l\u1EA5y \u0111\u01B0\u1EE3c th\u1EDDi ti\u1EBFt ("+Fi(t.wxErr)+"). App s\u1EBD t\u1EF1 th\u1EED l\u1EA1i.":"\u0110ang t\u1EA3i d\u1EF1 b\xE1o"}</p>`;return}let s=h=>Oi(new Date(h+e.off*1e3).getUTCHours())+"h",r=h=>{let d=e.days.find(f=>h>=f.t&&h<f.t+864e5);return d?h<d.sr||h>d.ss:!1},a=e.hours.filter(h=>h.t>Date.now()-36e5).filter((h,d)=>d%3===0).slice(0,8),o=h=>{let d=new Date(h+e.off*1e3);return Oi(d.getUTCHours())+":"+Oi(d.getUTCMinutes())};i.innerHTML=`<h2>${Fi(t.st.set.city?t.st.set.city.name:"")}</h2>${t.st.set.city&&t.st.set.city.addr&&t.st.set.city.addr!==t.st.set.city.name?`<p class="ad">${Fi(t.st.set.city.addr)}</p>`:""}<p class="sub">C\u1EA3m gi\xE1c ${Math.round(e.cur.feels)}\xB0C \xB7 \u1EA9m ${Math.round(e.cur.hum)}% \xB7 gi\xF3 ${Math.round(e.cur.wind)} km/h<br>M\u1EB7t tr\u1EDDi m\u1ECDc ${o(e.days[0].sr)}, l\u1EB7n ${o(e.days[0].ss)}</p>
<div class="hrs">${a.map((h,d)=>`<div><span>${d?s(h.t):"Gi\u1EDD n\xE0y"}</span>${Cl(Al(h.code),r(h.t))}<b>${Math.round(h.temp)}\xB0</b><small>${h.pop?h.pop+"%":""}</small></div>`).join("")}</div>
<div class="dys">${e.days.slice(1,6).map(h=>`<div><span>${O1[new Date(h.t+e.off*1e3).getUTCDay()]}</span>${Cl(Al(h.code),!1)}<span class="cn">${xu(h.code)}</span><b>${Math.round(h.min)}\xB0 / ${Math.round(h.max)}\xB0</b></div>`).join("")}</div>
<label for="sh">Tua th\u1EDDi gian tr\xEAn \u0111\u1EA3o: <b id="shv"></b></label><input id="sh" type="range" min="0" max="24" step="0.25" value="${t.shift}"><small class="cr">Th\u1EDDi ti\u1EBFt: Open-Meteo.com (CC BY 4.0). \u0110\u1ECBa ch\u1EC9: \xA9 OpenStreetMap contributors, BigDataCloud</small>`;let l=bt("#sh"),c=()=>{bt("#shv").textContent=t.shift?`sau ${String(Math.round(t.shift*4)/4).replace(".",",")} gi\u1EDD`:"hi\u1EC7n t\u1EA1i"};c(),l.oninput=()=>{t.setShift(+l.value),c()}}home(){this.menu="home";let t=this.a.isle;t&&t.on&&(t.leave(),this.a.buildView(),this.tn=this.sn=null),bt("#dockp").hidden=!0,bt("#selb").hidden=!0}build(t){this.menu="build",this.close(),this.fcClose(),this.off&&this.toggle(),this.a.isle.enter();let e=bt("#dockp");e.hidden=!1,this.cat=null,e.innerHTML=`<nav class="rail" aria-label="Danh m\u1EE5c"><h2>X\xE2y d\u1EF1ng \u0111\u1EA3o</h2><div class="cats" role="tablist" aria-orientation="vertical">${Rl("t","tpl","map","M\u1EABu \u0111\u1EA3o")}${Rl("t","land","shovel","\u0110\u1ECBa h\xECnh")}<hr>${Rl("t","all","search","T\xECm m\xF3n")}${lf.map(([i,s])=>Rl("t",i,i,s)).join("")}</div>
<div class="foot"><div id="ask" hidden><button data-c="clear">D\u1ECDn h\u1EBFt \u0111\u1ED3, gi\u1EEF \u0111\u1EA5t</button><button data-c="reset">V\u1EC1 \u0111\u1EA3o ban \u0111\u1EA7u</button></div><button data-c="erase" aria-pressed="false" title="Qu\xE9t chu\u1ED9t qua c\xE1c m\xF3n \u0111\u1EC3 x\xF3a">${gn.eraser}<span>X\xF3a nhanh</span></button><div class="duo"><button data-c="undo" title="Ho\xE0n t\xE1c (Ctrl+Z)" aria-label="Ho\xE0n t\xE1c">${gn.undo}</button><button data-c="redo" title="L\xE0m l\u1EA1i (Ctrl+Y)" aria-label="L\xE0m l\u1EA1i">${gn.redo}</button><button data-c="view" title="V\u1EC1 g\xF3c nh\xECn ban \u0111\u1EA7u (Home)" aria-label="V\u1EC1 g\xF3c nh\xECn ban \u0111\u1EA7u">${gn.home}</button><button data-c="more" aria-expanded="false" aria-controls="ask" title="D\u1ECDn \u0111\u1EA3o: d\u1ECDn h\u1EBFt \u0111\u1ED3 ho\u1EB7c v\u1EC1 \u0111\u1EA3o ban \u0111\u1EA7u" aria-label="D\u1ECDn \u0111\u1EA3o">${gn.trash}</button></div><button data-c="ok" class="pri">Xong</button></div></nav>
<div class="pane" hidden><header><h2 id="ptt"></h2><button class="cx" data-c="fold" title="\u0110\xF3ng danh m\u1EE5c (H)" aria-label="\u0110\xF3ng danh m\u1EE5c">${gn.x}</button></header><form class="find" role="search">${gn.search}<input id="fq" type="search" placeholder="T\xECm trong ${Object.keys(Ee).length} m\xF3n" autocomplete="off" aria-label="T\xECm m\xF3n"></form><div id="body"></div></div>`,e.onclick=i=>{let s=i.target.closest("button");if(!s)return;let{t:r,c:a,k:o,b:l,p:c,tpl:h,save:d,del:f}=s.dataset,u=this.a.isle;if(r)r===this.cat&&!bt("#fq").value?this.fold():(bt("#fq").value="",this.tab(r),r==="all"&&bt("#fq").focus());else if(a==="undo"||a==="redo")this.undo(a);else if(a==="view")this.a.home();else if(a==="ok")this.home();else if(a==="fold")this.fold();else if(a==="erase")u.setErase(!u.erase),!u.erase&&this.cat==="land"&&u.setTerrain(!0),this.mark(),u.erase&&this.toast("B\u1EA5m ho\u1EB7c gi\u1EEF chu\u1ED9t qu\xE9t qua c\xE1c m\xF3n \u0111\u1EC3 x\xF3a. Esc \u0111\u1EC3 th\xF4i");else if(a==="more"){let g=!bt("#ask").hidden;bt("#ask").hidden=g,s.setAttribute("aria-expanded",!g)}else if(a==="reset"||a==="clear")a==="reset"?u.resetAll():u.clearItems(),bt("#ask").hidden=!0,bt("[data-c=more]").setAttribute("aria-expanded",!1),this.toast((a==="reset"?"\u0110\xE3 v\u1EC1 \u0111\u1EA3o ban \u0111\u1EA7u":"\u0110\xE3 d\u1ECDn h\u1EBFt \u0111\u1ED3")+". Ctrl+Z \u0111\u1EC3 ho\xE0n t\xE1c"),this.cat==="land"&&u.setTerrain(!0),this.mark();else if(h)this.a.template(h),this.toast("\u0110\xE3 d\u1EF1ng xong, gi\u1EDD b\u1EA1n x\xE2y ti\u1EBFp nh\xE9. Ctrl+Z \u0111\u1EC3 quay l\u1EA1i \u0111\u1EA3o c\u0169"),this.tab("tpl");else if(a==="keep")this.toast(this.a.stash()?"\u0110\xE3 l\u01B0u \u0111\u1EA3o hi\u1EC7n t\u1EA1i":"\u0110\xE3 \u0111\u1EE7 8 b\u1EA3n l\u01B0u, h\xE3y x\xF3a b\u1EDBt"),this.tab("tpl");else if(f)s.classList.contains("sure")?(this.a.drop(f),this.tab("tpl"),this.toast("\u0110\xE3 x\xF3a b\u1EA3n l\u01B0u")):(s.classList.add("sure"),s.textContent="X\xF3a h\u1EB3n?",setTimeout(()=>{s.isConnected&&(s.classList.remove("sure"),s.innerHTML=gn.trash)},3e3));else if(d)this.a.load(d),this.toast("\u0110\xE3 m\u1EDF \u0111\u1EA3o \u0111\xE3 l\u01B0u. Ctrl+Z \u0111\u1EC3 quay l\u1EA1i"),this.tab("tpl");else if(o)u.pick(u.tool===o?null:o),!u.tool&&this.cat==="land"&&u.setTerrain(!0),this.mark(),u.tool&&this.toast(Ee[o].line?"B\u1EA5m \u0111\u1EC3 \u0111\u1EB7t, gi\u1EEF v\xE0 k\xE9o \u0111\u1EC3 \u0111\u1EB7t th\xE0nh h\xE0ng":"B\u1EA5m l\xEAn \u0111\u1EA3o \u0111\u1EC3 \u0111\u1EB7t. Chu\u1ED9t ph\u1EA3i ho\u1EB7c Esc \u0111\u1EC3 th\xF4i");else if(l){u.terrain||u.setTerrain(!0),u.brush.t=l,this.mark();let g={lake:"Gi\u1EEF v\xE0 k\xE9o tr\xEAn \u0111\u1EA5t \u0111\u1EC3 \u0111\xE0o h\u1ED3",river:"K\xE9o t\u1EEB h\u1ED3 ho\u1EB7c ch\u1ED7 cao xu\u1ED1ng th\u1EA5p. B\u1EA5m m\u1ED9t c\xE1i th\xEC n\u01B0\u1EDBc t\u1EF1 t\xECm \u0111\u01B0\u1EDDng ch\u1EA3y",mount:"B\u1EA5m l\xEAn \u0111\u1EA5t: d\u1EF1ng g\xF2 \u0111\xE1 c\xF3 h\u1ED3, th\xE1c \u0111\u1ED5 v\u1EC1 ph\xEDa b\u1EA1n",dry:"Qu\xE9t l\xEAn h\u1ED3 ho\u1EB7c su\u1ED1i b\u1EA1n \u0111\xE3 t\u1EA1o \u0111\u1EC3 x\xF3a"}[l];g&&this.toast(g)}else c&&(u.terrain||u.setTerrain(!0),u.brush.t=+c,this.mark());document.activeElement===s&&s.blur()},bt(".find",e).onsubmit=i=>i.preventDefault(),bt("#fq").oninput=i=>{let s=B1(i.target.value.trim());s?this.find(s):this.tab(this.cat)},this.show(!1),this.hist(),this.mark(),t&&this.tab(t)}get pane(){let t=bt("#dockp .pane");return this.menu==="build"&&!!t&&!t.hidden}show(t){bt("#dockp .pane").hidden=!t,this.a.buildView()}fold(){if(!this.cat){this.tab("tpl");return}this.show(!this.pane),this.mark()}hist(){let t=this.a.isle;this.menu==="build"&&(bt("[data-c=undo]").disabled=!t.undoL.length,bt("[data-c=redo]").disabled=!t.redoL.length)}grid(t,e){let i=bt("#body");i.className="grid",i.innerHTML=t.length?t.map(([l,c])=>`<button data-k="${l}" title="${c.n}"><img alt="" width="84" height="84"><span>${c.n}</span></button>`).join(""):`<p class="none">${e}</p>`,i.scrollTop=0,this.io&&this.io.disconnect();let s=this.tid=Symbol(),r=[],a=!1,o=()=>{if(this.tid!==s)return;let l=performance.now()+9;for(;r.length&&performance.now()<l;){let c=r.shift();c.src=this.a.thumbs.get(c.parentNode.dataset.k)}r.length?setTimeout(o,0):a=!1};this.io=new IntersectionObserver(l=>{for(let c of l)c.isIntersecting&&(this.io.unobserve(c.target),r.push(c.target));r.length&&!a&&(a=!0,o())},{root:i,rootMargin:"160px"}),i.querySelectorAll("img").forEach(l=>this.io.observe(l)),this.mark()}find(t){this.a.isle.setTerrain(!1);let i=t.split(/\s+/),s=Object.entries(Ee).filter(([,r])=>{let a=B1(r.n+" "+(lf.find(o=>o[0]===r.cat)||["",""])[1]);return i.every(o=>a.includes(o))});this.head("K\u1EBFt qu\u1EA3 t\xECm",s.length),this.grid(s,"Kh\xF4ng c\xF3 m\xF3n n\xE0o kh\u1EDBp. Th\u1EED t\u1EEB ng\u1EAFn h\u01A1n, v\xED d\u1EE5: xe, c\xE2y, c\xE1")}head(t,e){bt("#ptt").innerHTML=Fi(t)+(e===void 0?"":`<small>${e} m\xF3n</small>`)}tab(t){this.cat=t;let e=this.a.isle,i=bt("#body");if(this.io&&this.io.disconnect(),this.tid=null,e.pick(null),e.setTerrain(t==="land"),t!=="land"&&e.setErase(!1),this.show(!0),bt("#ask").hidden=!0,bt("[data-c=more]").setAttribute("aria-expanded",!1),bt(".find").hidden=t==="tpl"||t==="land",t==="tpl"){this.head("M\u1EABu \u0111\u1EA3o"),i.className="tpls";let s=this.a.st.saves,r=a=>{let o=new Date(a);return`${Oi(o.getHours())}:${Oi(o.getMinutes())} ${Oi(o.getDate())}/${Oi(o.getMonth()+1)}`};i.innerHTML=`<h3>Ch\u1ECDn m\u1ED9t m\u1EABu r\u1ED3i x\xE2y ti\u1EBFp. \u0110\u1EA3o \u0111ang c\xF3 \u0111\u01B0\u1EE3c t\u1EF1 l\u01B0u l\u1EA1i b\xEAn d\u01B0\u1EDBi.</h3><div class="cardx">${ea.map(a=>`<button data-tpl="${a.id}"><img alt="" loading="lazy" src="tpl/${a.id}.jpg"><b>${a.n}</b><small>${a.d}</small></button>`).join("")}</div><h3>\u0110\u1EA3o c\u1EE7a t\xF4i</h3><div class="cardx"><button data-c="keep" class="plus">${gn.disk}<b>L\u01B0u \u0111\u1EA3o hi\u1EC7n t\u1EA1i</b><small>${s.filter(a=>!a.auto).length}/8 b\u1EA3n</small></button>${s.map(a=>`<div class="sv"><button data-save="${a.id}">${a.img?`<img alt="" src="${Fi(a.img)}">`:""}<b>${Fi(a.n)}</b><small>${r(a.at)}, ${a.items.length} m\xF3n</small></button><button class="rm" data-del="${a.id}" title="X\xF3a b\u1EA3n l\u01B0u" aria-label="X\xF3a b\u1EA3n l\u01B0u ${Fi(a.n)}">${gn.trash}</button></div>`).join("")}</div>`,i.scrollTop=0}else if(t==="land"){this.head("\u0110\u1ECBa h\xECnh"),i.className="landp";let s=(r,a)=>`<button data-b="${r}" title="${a}">${F1[r]}<span>${a}</span></button>`;i.innerHTML=`<div class="grp"><h3>T\u1EA1o h\xECnh</h3><div class="cards">${s("up","N\xE2ng \u0111\u1EA5t")}${s("down","H\u1EA1, \u0111\xE0o bi\u1EC3n")}${s("step","T\u1EA1o b\u1EADc cao")}${s("flat","L\xE0m ph\u1EB3ng")}${s("smooth","L\xE0m m\u01B0\u1EE3t")}${s("orig","Tr\u1EA3 \u0111\u1EA5t c\u0169")}</div></div><div class="grp"><h3>N\u01B0\u1EDBc</h3><div class="cards">${s("lake","H\u1ED3 n\u01B0\u1EDBc")}${s("river","Su\u1ED1i, th\xE1c")}${s("mount","H\u1ED3 v\xE0 th\xE1c m\u1EABu")}${s("dry","R\xFAt n\u01B0\u1EDBc")}</div></div><div class="grp"><h3>S\u01A1n n\u1EC1n</h3><div class="cards">${tu.map((r,a)=>r?`<button data-p="${a}"><i class="sw" style="background:${r.c}"></i><span>${r.n}</span></button>`:"").join("")}</div></div><div class="grp sl"><label>C\u1EE1 c\u1ECD<input id="bz" type="range" min=".6" max="6" step=".1" value="${e.brush.r}"></label><label>\u0110\u1ED9 m\u1EA1nh<input id="bs" type="range" min="0" max="1" step=".05" value="${e.brush.s}"></label><small>Gi\u1EEF chu\u1ED9t tr\xE1i \u0111\u1EC3 v\u1EBD, gi\u1EEF chu\u1ED9t ph\u1EA3i v\xE0 k\xE9o \u0111\u1EC3 xoay 360\xB0</small></div>`,bt("#bz").oninput=r=>{e.brush.r=+r.target.value},bt("#bs").oninput=r=>{e.brush.s=+r.target.value}}else{let s=Object.entries(Ee).filter(([,r])=>t==="all"||r.cat===t);this.head(t==="all"?"T\u1EA5t c\u1EA3":lf.find(r=>r[0]===t)[1],s.length),this.grid(s,"")}this.mark()}mark(){let t=this.a.isle;if(this.menu!=="build")return;let e=bt("#fq").value.trim();bt("#dockp").querySelectorAll("[data-t]").forEach(i=>i.setAttribute("aria-selected",!e&&i.dataset.t===this.cat)),bt("[data-c=erase]").setAttribute("aria-pressed",!!t.erase),bt("#body").querySelectorAll("[data-k],[data-b],[data-p]").forEach(i=>{let s=i.dataset;i.setAttribute("aria-pressed",s.k?t.tool===s.k:!!t.terrain&&String(t.brush.t)===(s.b||s.p))})}size(t){let e=this.a.isle;e.brush.r=le(e.brush.r*t,.6,6);let i=bt("#bz");i&&(i.value=e.brush.r)}btns(t){return t.map(([e,i,s])=>`<button data-a="${e}" title="${s}" aria-label="${s}">${gn[i]}</button>`).join("")}selected(t){let e=bt("#selb");if(this.a.isle.tool)return;if(e.hidden=!t||this.menu!=="build",!t){this.sn=null;return}this.mark();let i=Ee[t.k];this.sn!==t&&(this.sn=t,e.innerHTML=`<b>${i.n}</b>`+this.btns([["rl","rotl","Xoay tr\xE1i (R)"],["rr","rot","Xoay ph\u1EA3i (E)"],["small","zoomOut","Nh\u1ECF l\u1EA1i (-)"],["big","zoomIn","To l\xEAn (+)"],["up","up","N\xE2ng cao (PageUp)"],["dn","down","H\u1EA1 th\u1EA5p (PageDown)"],...i.v>1?[["look","palette","\u0110\u1ED5i ki\u1EC3u (V)"]]:[],["dup","copy","Nh\xE2n b\u1EA3n (D)"],["del","trash","X\xF3a (Delete)"]])+`<label class="mt" title="Hi\u1EC7n s\u1ED1 li\u1EC7u Claude tr\xEAn m\xF3n n\xE0y">${gn.gauge}<select aria-label="S\u1ED1 li\u1EC7u hi\u1EC7n tr\xEAn m\xF3n n\xE0y">${yu(t.m)}</select></label>`,e.onclick=s=>{let r=s.target.closest("button");r&&(this.a.isle.act(r.dataset.a),r.blur())},bt("select",e).onchange=s=>{let r=s.target.value;s.target.blur(),this.a.isle.edit(t,{m:r||void 0}),this.toast(r?`${wr[r]} s\u1EBD hi\u1EC7n tr\xEAn ${i.n.toLowerCase()} khi b\u1EA5m Xong`:"\u0110\xE3 b\u1ECF s\u1ED1 li\u1EC7u kh\u1ECFi m\xF3n n\xE0y")})}tool(){let t=this.a.isle,e=bt("#selb"),i=t.tool;if(this.menu!=="build")return;if(!i){this.tn&&(this.tn=null,this.sn=null,e.hidden=!t.sel);return}if(this.tn===i)return;this.tn=i,this.sn=null;let s=Ee[i];e.hidden=!1,e.innerHTML=`<b>${s.n}</b>`+this.btns([["rl","rotl","Xoay tr\xE1i (R)"],["rr","rot","Xoay ph\u1EA3i (E)"],["small","zoomOut","Nh\u1ECF l\u1EA1i (-)"],["big","zoomIn","To l\xEAn (+)"],...s.v>1?[["look","palette","\u0110\u1ED5i ki\u1EC3u (V)"]]:[],["x","x","Th\xF4i \u0111\u1EB7t (Esc)"]]),e.onclick=r=>{let a=r.target.closest("button");a&&(a.blur(),a.dataset.a==="x"?(t.pick(null),this.mark()):(t.tune(a.dataset.a),a.dataset.a==="look"&&this.toast(`Ki\u1EC3u ${t.next%s.v+1}/${s.v}`)))}}undo(t="undo"){this.menu==="build"&&this.toast(this.a.isle[t]()?t==="undo"?"\u0110\xE3 ho\xE0n t\xE1c":"\u0110\xE3 l\xE0m l\u1EA1i":t==="undo"?"Ch\u01B0a c\xF3 g\xEC \u0111\u1EC3 ho\xE0n t\xE1c":"Ch\u01B0a c\xF3 g\xEC \u0111\u1EC3 l\xE0m l\u1EA1i")}close(){this.side==="data"&&!this.a.st.set.mt&&(this.a.setMap({}),this.toast("Ch\u1ECDn l\u1EA1i ch\u1ED7 hi\u1EC7n s\u1ED1 li\u1EC7u trong C\xE0i \u0111\u1EB7t \u1EDF g\xF3c ph\u1EA3i tr\xEAn")),this.side=null,bt("#side").hidden=!0,this.a.view();let t=this.after;this.after=null,t&&t()}openData(t){let e=this.a,i=e.st.set.mt,s=!i,r=e.isle.items.filter(o=>o.m);this.open("data",s?"B\u1EA1n mu\u1ED1n xem s\u1ED1 li\u1EC7u Claude \u1EDF \u0111\xE2u?":"Ch\u1ED7 hi\u1EC7n s\u1ED1 li\u1EC7u",`<p class="sub">M\u1ED7i ch\u1ED7 hi\u1EC7n m\u1ED9t lo\u1EA1i, ch\u1ECDn tr\xF9ng nhau c\u0169ng \u0111\u01B0\u1EE3c.</p><div class="seg" id="pre" style="--c:3">${uu.map(([o],l)=>`<button data-i="${l}">${o}</button>`).join("")}</div><h3>C\xF3 s\u1EB5n tr\xEAn \u0111\u1EA3o</h3>${du.map(([o,l,c])=>`<label class="row ${t===o?"hot":""}"><span>${l}<small>${c}</small></span><select data-k="${o}">${yu((i||{})[o])}</select></label>`).join("")}<h3>G\u1EAFn l\xEAn m\xF3n b\u1EA1n \u0111\u1EB7t</h3>${r.map((o,l)=>`<label class="row"><span>${Ee[o.k].n}</span><select data-n="${l}">${yu(o.m)}</select></label>`).join("")}<p class="sub">${r.length?"Mu\u1ED1n th\xEAm":"Ch\u01B0a c\xF3 m\xF3n n\xE0o"}: v\xE0o X\xE2y d\u1EF1ng \u0111\u1EA3o, b\u1EA5m ch\u1ECDn m\u1ED9t m\xF3n r\u1ED3i ch\u1ECDn s\u1ED1 li\u1EC7u tr\xEAn thanh c\xF4ng c\u1EE5. Nh\xF3m B\u1EA3ng s\u1ED1 li\u1EC7u c\xF3 c\u1ED9t pin, nhi\u1EC7t k\u1EBF, \u0111\u1ED3ng h\u1ED3 c\xE1t \u0111\u1EA7y v\u01A1i theo m\u1EE9c th\u1EADt.</p><button class="wide" id="gob">M\u1EDF nh\xF3m B\u1EA3ng s\u1ED1 li\u1EC7u</button>`,s).querySelectorAll("select").forEach(o=>{o.onchange=()=>{o.dataset.k?e.setMap({...e.st.set.mt||{},[o.dataset.k]:o.value}):e.isle.edit(r[+o.dataset.n],{m:o.value||void 0}),o.blur()}}),bt("#pre").onclick=o=>{let l=o.target.closest("button");l&&(e.setMap({...uu[+l.dataset.i][1]}),this.openData())},bt("#gob").onclick=()=>this.build("gauge")}open(t,e,i,s){this.side=t,this.off=!1,this.fcClose(),this.menu!=="home"&&this.home();let r=bt("#side");return r.hidden=!1,r.classList.toggle("solo",!!s),r.innerHTML=`${s?"":`<nav class="rail" aria-label="M\u1EE5c c\xE0i \u0111\u1EB7t"><h2>C\xE0i \u0111\u1EB7t</h2><div class="cats" role="tablist" aria-orientation="vertical">${k1.filter(a=>this.a.hosted||!a[3]).map(([a,o,l])=>Rl("tab",a,o,l,`aria-selected="${a===t}"`)).join("")}</div><p class="ver">Esc \u0111\u1EC3 \u0111\xF3ng</p></nav>`}<div class="pane"><header><h2>${e}</h2><button class="cx" title="\u0110\xF3ng (Esc)" aria-label="\u0110\xF3ng">${gn.x}</button></header><div class="pb">${i}</div></div>`,bt(".cx",r).onclick=()=>this.close(),r.querySelectorAll("[data-tab]").forEach(a=>{a.onclick=()=>{let o=a.dataset.tab;o==="data"?this.openData():o==="city"?this.openCity():this.openSet(o)}}),this.a.view(),r}hostChanged(){if(!["view","src","sys"].includes(this.side))return;let t=bt("#side .pb").scrollTop;this.openSet(this.side),bt("#side .pb").scrollTop=t}openCity(t){if(t&&this.side==="data"){this.after=()=>this.openCity(!0);return}let e=this.a.st.set.city,i=this.open("city",t?"Ch\u01B0a l\u1EA5y \u0111\u01B0\u1EE3c v\u1ECB tr\xED, \u0111\u1EA3o c\u1EE7a b\u1EA1n \u1EDF \u0111\xE2u?":"\u0110\u1ECBa \u0111i\u1EC3m",`<p class="sub">Tr\u1EDDi tr\xEAn \u0111\u1EA3o s\u1EBD theo th\u1EDDi ti\u1EBFt v\xE0 gi\u1EDD c\u1EE7a n\u01A1i n\xE0y.</p><button id="here" class="wide" aria-pressed="${!!this.a.st.set.auto}">${gn.nav}<span>V\u1ECB tr\xED hi\u1EC7n t\u1EA1i<small></small></span></button><form><input id="cq" type="search" placeholder="T\xECm \u0111\u01B0\u1EDDng, ph\u01B0\u1EDDng, th\xE0nh ph\u1ED1" autocomplete="off" aria-label="T\xECm \u0111\u1ECBa \u0111i\u1EC3m"><button aria-label="T\xECm">${gn.search}</button></form>${this.a.hosted?`<button id="winl" class="wide" ${e&&e.src==="gps"?"hidden":""}>B\u1EADt \u0111\u1ECBnh v\u1ECB Windows \u0111\u1EC3 c\xF3 \u0111\u1ECBa ch\u1EC9 ch\xEDnh x\xE1c</button>`:""}<div id="cl" class="list"></div>`,t),s=bt("#cl"),r=o=>{s.innerHTML=o.length?o.map((l,c)=>`<button data-i="${c}" aria-pressed="${!this.a.st.set.auto&&!!e&&e.name===l.name}">${Fi(l.name)}<small>${Fi(l.sub||"")}</small></button>`).join(""):"<p>Kh\xF4ng t\xECm th\u1EA5y, th\u1EED t\xEAn kh\xE1c nh\xE9.</p>",s.onclick=l=>{let c=l.target.closest("button");c&&(this.a.setCity(o[+c.dataset.i]),this.close())}};r(xf);let a=this.a.st.set.auto;bt("#here small").textContent=this.a.locBusy?"\u0110ang t\xECm":a&&this.a.locErr?"Ch\u01B0a l\u1EA5y \u0111\u01B0\u1EE3c, b\u1EA5m \u0111\u1EC3 th\u1EED l\u1EA1i":a&&e&&e.src==="gps"?`${e.addr||e.name}${e.acc?` (sai s\u1ED1 kho\u1EA3ng ${e.acc>=1e3?(e.acc/1e3).toFixed(1).replace(".",",")+" km":e.acc+" m"})`:""}`:a&&e&&e.src==="ip"?`\u0110ang \u01B0\u1EDBc l\u01B0\u1EE3ng theo m\u1EA1ng: ${e.name}`:"T\u1EF1 \u0111\u1ED9ng theo m\xE1y c\u1EE7a b\u1EA1n",bt("#here").onclick=()=>{this.a.autoOn(),this.close(),this.toast("\u0110ang l\u1EA5y v\u1ECB tr\xED hi\u1EC7n t\u1EA1i")},bt("#winl")&&(bt("#winl").onclick=()=>{this.a.send("locsettings"),this.toast("B\u1EADt Location services v\xE0 m\u1EE5c cho desktop apps, r\u1ED3i b\u1EA5m V\u1ECB tr\xED hi\u1EC7n t\u1EA1i")}),bt("form",i).onsubmit=async o=>{o.preventDefault();let l=bt("#cq").value.trim();if(!(l.length<2)){s.innerHTML="<p>\u0110ang t\xECm</p>";try{let c=[];try{c=await Fm(l)}catch{}r(c.length?c:await Pm(l))}catch{s.innerHTML="<p>Kh\xF4ng t\xECm \u0111\u01B0\u1EE3c l\xFAc n\xE0y, ki\u1EC3m tra m\u1EA1ng r\u1ED3i th\u1EED l\u1EA1i.</p>"}}}}openSet(t=this.last||"view"){this.last=t;let e=this.a,i=e.st.set,s=e.host||{},r=(h,d,f,u=f.length)=>`<div class="seg" data-n="${h}" style="--c:${u}">${f.map(([g,y])=>`<button data-v="${g}" aria-pressed="${d===g}">${y}</button>`).join("")}</div>`,a=(h,d,f,u="")=>`<label class="tg"><span>${d}${u?`<small>${u}</small>`:""}</span><input type="checkbox" id="${h}" ${f?"checked":""}><i></i></label>`,o={view:()=>`<h3>\u0110\u1ED3 h\u1ECDa</h3>${r("quality",i.quality,[["nhe","Nh\u1EB9 m\xE1y"],["vua","C\xE2n b\u1EB1ng"],["cao","\u0110\u1EB9p nh\u1EA5t"]])}<div class="tgs">${a("s-fs","To\xE0n m\xE0n h\xECnh",e.isFull,"Ph\xEDm F11, Esc \u0111\u1EC3 tho\xE1t")}${a("s-ah","T\u1EF1 \u1EA9n b\u1EA3ng khi kh\xF4ng d\xF9ng",i.autohide,"Ch\u1EC9 c\xF2n h\xF2n \u0111\u1EA3o sau 8 gi\xE2y")}${e.hosted?a("s-tm","Lu\xF4n n\u1ED5i tr\xEAn c\u1EEDa s\u1ED5 kh\xE1c",e.topmost):""}</div><h3>Xem th\u1EED th\u1EDDi ti\u1EBFt</h3>${r("demoWx",i.demoWx,[["","Th\u1EADt"],["clear","Quang"],["cloud","\xC2m u"],["rain","M\u01B0a"],["storm","D\xF4ng"],["fog","S\u01B0\u01A1ng"],["snow","Tuy\u1EBFt"]],4)}<div class="btr"><button class="btn" id="s-hide" title="Ch\u1EC9 ng\u1EAFm \u0111\u1EA3o. B\u1EA5m H l\u1EA7n n\u1EEFa \u0111\u1EC3 hi\u1EC7n l\u1EA1i">\u1EA8n c\xE1c b\u1EA3ng (H)</button><button class="btn" id="s-home" title="\u0110\u01B0a m\xE1y quay v\u1EC1 ch\u1ED7 c\u0169">V\u1EC1 g\xF3c ban \u0111\u1EA7u (Home)</button></div>`,src:()=>`<h3>C\u1EADp nh\u1EADt m\u1ED7i</h3>${r("minutes",String(s.minutes),[["5","5 ph\xFAt"],["10","10 ph\xFAt"],["15","15 ph\xFAt"],["30","30 ph\xFAt"]])}<h3>Ngu\u1ED3n d\u1EEF li\u1EC7u</h3>${r("source",s.source,[["auto","T\u1EF1 \u0111\u1ED9ng"],["claudecode","Claude Code"],["web","claude.ai"]])}<div class="tgs">${a("s-tk","T\u1EF1 l\xE0m m\u1EDBi \u0111\u0103ng nh\u1EADp Claude Code",s.tokenRefresh,"T\u1EAFt \u0111i th\xEC c\u1EA7n m\u1EDF Claude Code khi token h\u1EBFt h\u1EA1n")}</div><div class="kv"><span>sessionKey claude.ai: ${s.hasKey?"\u0111\xE3 l\u01B0u":"ch\u01B0a nh\u1EADp"}</span>${s.hasKey?'<button class="btn" data-s="clearkey">X\xF3a</button>':""}<button class="btn" data-s="sessionkey">${s.hasKey?"\u0110\u1ED5i\u2026":"Nh\u1EADp\u2026"}</button></div>${(s.status||[]).length?`<h3>T\xECnh tr\u1EA1ng</h3><ul class="st">${s.status.map(h=>`<li>${Fi(h)}</li>`).join("")}</ul>`:""}`,sys:()=>`<div class="tgs">${a("s-as","Kh\u1EDFi \u0111\u1ED9ng c\xF9ng Windows",e.autostart)}${a("s-nt","B\xE1o khi d\xF9ng t\u1EDBi 75% v\xE0 90%",s.notify)}</div><div class="btr"><button class="btn" data-s="usagepage">M\u1EDF trang Usage</button><button class="btn bad" data-s="quit">Tho\xE1t Claude Island</button></div><p class="hint">N\xFAt X \u1EDF g\xF3c c\u1EEDa s\u1ED5 ch\u1EC9 \u1EA9n \u0111\u1EA3o, app v\u1EABn \u1EDF khay h\u1EC7 th\u1ED1ng. B\u1EA5m Tho\xE1t \u0111\u1EC3 t\u1EAFt h\u1EB3n.</p>`},l=this.open(t,k1.find(h=>h[0]===t)[2],o[t]());l.querySelectorAll(".seg").forEach(h=>{h.onclick=d=>{let f=d.target.closest("button");f&&(h.querySelectorAll("button").forEach(u=>u.setAttribute("aria-pressed",u===f)),h.dataset.n==="quality"?e.quality(f.dataset.v):h.dataset.n==="demoWx"?(i.demoWx=f.dataset.v,e.save()):e.send(h.dataset.n,{value:f.dataset.v}))}});let c=(h,d)=>{let f=bt("#"+h);f&&(f.onchange=()=>d(f.checked))};t==="view"&&(bt("#s-hide").onclick=()=>this.toggle(),bt("#s-home").onclick=()=>e.home()),c("s-fs",()=>e.full()),c("s-ah",h=>{i.autohide=h,e.save()}),c("s-tm",h=>{e.topmost=h,e.send("topmost",{value:h})}),c("s-as",h=>{e.autostart=h,e.send("autostart",{value:h})}),c("s-nt",h=>{s.notify=h,e.send("notify",{value:h})}),c("s-tk",h=>{s.tokenRefresh=h,e.send("tokenrefresh",{value:h})}),l.querySelectorAll("[data-s]").forEach(h=>{h.onclick=()=>{h.dataset.s==="quit"&&e.flush(),e.send(h.dataset.s)}})}};var YM={city:null,auto:!0,quality:"vua",autohide:!1,clock24:!0,demoWx:""},$M=async()=>{let n=await Gm(),t=n.state||{},e={v:2,items:[],land:null,set:{...YM,...t.set||{}},saves:(Array.isArray(t.saves)?t.saves:[]).filter(D=>D&&D.id&&Array.isArray(D.items)).slice(0,12)};e.set.mt=pu(e.set.mt),e.set.demoWx="";let i=window.__manual==="plain"?"":n.theme?n.theme==="none"?"":n.theme:KM(new Date),s=document.getElementById("c"),r=new Gh({canvas:s,antialias:!1,powerPreference:"high-performance"});r.toneMapping=Vr,r.toneMappingExposure=1.02,r.shadowMap.enabled=!0,r.shadowMap.type=kr,r.shadowMap.autoUpdate=!1;let a=new Dr,o=new Wn(37,16/9,.5,900),l=[[5.2,11.4,33],[3.4,5.5,0]];o.position.set(...l[0]);let c=new Xh(o,s);c.target.set(...l[1]),c.enableDamping=!0,c.dampingFactor=.06,c.enablePan=!0,c.screenSpacePanning=!1,c.minDistance=5,c.maxDistance=62,c.minPolarAngle=.12,c.maxPolarAngle=1.5,c.rotateSpeed=.6,c.update();let h=K0(),d=j0(),f=J0();a.add(h,d,f);let u=new tf(t.land);a.add(u.group);let g=au(i);a.add(g.mesh);let y=tm(rn),m=em(u,y.userData.lu.uAmb);a.add(y,m.G);let p=hm(i);p.position.set(4.25,.86,9),p.rotation.y=.12,p.scale.setScalar(1.12),a.add(p);let x=fm();a.add(x);let _=new ks("#fff",3);_.castShadow=!0,_.shadow.mapSize.set(2048,2048),Object.assign(_.shadow.camera,{left:-22,right:22,top:17,bottom:-14,near:1,far:90}),_.shadow.bias=-6e-4,_.shadow.normalBias=.05,_.shadow.radius=3,_.target.position.set(1,1,0);let M=new Fr("#fff","#888",1.2),A=new ks("#dfe8ff",0);a.add(_,_.target,M,A);let w=g.light.clone().add(new I(0,5.72,0)),v=[],S=(D,q,mt,Ut)=>{let kt=new Yo(q,0,Ut,1.7);return kt.position.copy(D),kt.userData.i=mt,a.add(kt),v.push(kt),kt},L=S(w.clone().add(new I(0,.1,0)),"#ffc873",38,20),C=[...Array(6)].map(()=>S(new I(0,-9,0),"#ffb95e",0,8)),B=S(new I(6.7,2.6,7.4),"#ffb95e",9,9),G=S(new I,"#ffc06a",9,9),P=new $t("#ff9a3c"),O=[{p:w,c:P.clone().multiplyScalar(1.5)},{p:new I(-5.6,2.6,1.4),c:P.clone().multiplyScalar(.8)},{p:new I(6.75,2.2,7.45),c:P.clone().multiplyScalar(.9)},{p:new I(13.7,2.1,7.2),c:P.clone().multiplyScalar(.8)},{p:new I,c:P.clone().multiplyScalar(1.1)}],V=Q0(O,u);a.add(V);let Y=new Fe(new te(.46,.46,.8,20),new Ci({color:"#ffd27a"}));Y.position.copy(w),a.add(Y);let H=new cn;H.position.copy(w);let et={uA:{value:0}};for(let D of[1,-1]){let q=new te(2.7,.3,19,28,12,!0);q.translate(0,9.5,0),q.rotateZ(-D*Math.PI/2),H.add(new Fe(q,new je({uniforms:et,transparent:!0,depthWrite:!1,side:On,blending:zr,vertexShader:"varying float vT; varying vec3 vN,vV; void main(){vT=clamp(abs(position.x)/19.,0.,1.);vec4 v=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-v.xyz);gl_Position=projectionMatrix*v;}",fragmentShader:`varying float vT; varying vec3 vN,vV; uniform float uA; void main(){float f=pow(abs(dot(normalize(vN),normalize(vV))),1.6);float a=f*pow(max(1.-vT,0.),1.7)*uA;gl_FragColor=vec4(vec3(1.,.80,.46)*a,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})))}H.children.forEach(D=>{D.renderOrder=6,D.frustumCulled=!1}),a.add(H);let Z=document.createElement("canvas");Z.width=192,Z.height=128;let nt=Z.getContext("2d");nt.fillStyle="#fff4e4",nt.fillRect(0,0,192,128),nt.fillStyle="#f0653f",nt.beginPath(),nt.arc(96,72,26,Math.PI,0),nt.fill(),nt.strokeStyle="#f0653f",nt.lineWidth=7,nt.lineCap="round";for(let D=0;D<5;D++){let q=Math.PI*(1+(D+.5)/5);nt.beginPath(),nt.moveTo(96+Math.cos(q)*36,72+Math.sin(q)*36),nt.lineTo(96+Math.cos(q)*49,72+Math.sin(q)*49),nt.stroke()}nt.strokeStyle="#3a86c0";for(let D of[86,102]){nt.beginPath();for(let q=0;q<=40;q++)nt.lineTo(52+q*2.2,D+Math.sin(q*.47)*5);nt.stroke()}let gt=new Lo(Z);gt.colorSpace=hi;let lt=new gs(1.25,.82,14,4);lt.translate(.625,0,0);let Gt=new Fe(lt,new Bs({map:gt,side:On,roughness:.9,emissive:"#fff",emissiveMap:gt,emissiveIntensity:.35}));Gt.position.copy(g.light).add(new I(.03,7.98,0)),Gt.castShadow=!0,a.add(Gt);let j=nm(420),xt=im(),Vt=sm();a.add(j,xt,Vt);let se=new _n(4,4,{format:rl,type:sl,samples:4,resolveDepthBuffer:!1}),Mt=new $h(r,se);Mt.addPass(new Zh(a,o));let Yt=new Xa(new ct(4,4),.42,.55,.92);Mt.addPass(Yt);let qe=new Kh;qe.needsSwap=!1,Mt.addPass(qe);let re=()=>{for(let D of[Mt.renderTarget1,Mt.renderTarget2,Yt.renderTargetBright,...Yt.renderTargetsHorizontal,...Yt.renderTargetsVertical])D.dispose();_.shadow.map&&(_.shadow.map.dispose(),_.shadow.map=null),r.shadowMap.needsUpdate=!0,r.setRenderTarget(null),r.clear(),r.getContext().finish()},ie=null,ze=null,ht=Sr?null:ZM(),Tt=0,vt=!0,Wt=!0;function It(){let D=W.lights||[],q=[];if(D.length)for(q.push(D.reduce((mt,Ut)=>Ut.k>mt.k?Ut:mt));q.length<Math.min(6,D.length);){let mt=null,Ut=-1;for(let kt of D){let St=Math.min(...q.map(ve=>ve.p.distanceToSquared(kt.p)))*kt.k;St>Ut&&(Ut=St,mt=kt)}q.push(mt)}C.forEach((mt,Ut)=>{let kt=q[Ut];mt.userData.i=kt?6*kt.k:0,kt&&mt.position.copy(kt.p)}),q[0]&&O[1].p.copy(q[0].p)}let At=null,Jt=0,Le=()=>{Jt&&(clearTimeout(Jt),Jt=0,e.items=W.items.map(({pop:D,...q})=>q),e.land=u.save(),zm(e))},Se=()=>{clearTimeout(Jt),Jt=setTimeout(Le,500)};addEventListener("pagehide",Le);function Xe(D=264,q=165,mt=.72){let Ut=o.position.clone(),kt=c.target.clone(),St=[W.mark.visible,W.ring.visible,W.ghost&&W.ghost.visible],ve=o.aspect,Kt=o.fov,Ye=document.createElement("canvas");W.mark.visible=W.ring.visible=!1,W.ghost&&(W.ghost.visible=!1),o.clearViewOffset(),o.position.set(-1.5,20,32.5),o.lookAt(-3,1,3),o.fov=40,o.zoom=1,o.updateProjectionMatrix(),r.shadowMap.needsUpdate=!0,e.set.quality==="nhe"?r.render(a,o):Mt.render(0),Ye.width=D,Ye.height=q;let sn=Math.max(D/s.width,q/s.height),Ze=s.width*sn,We=s.height*sn;return Ye.getContext("2d").drawImage(s,(D-Ze)/2,(q-We)/2,Ze,We),W.mark.visible=St[0],W.ring.visible=St[1],W.ghost&&(W.ghost.visible=St[2]),o.fov=Kt,o.aspect=ve,o.position.copy(Ut),c.target.copy(kt),o.lookAt(kt),F(),Ye.toDataURL("image/jpeg",mt)}let k=()=>JSON.stringify([W.items.map(({pop:D,...q})=>q),u.save()]),un="";function De(D){let q=k();if(D&&(!W.items.length&&!u.edited||q===un||e.saves.some(kt=>JSON.stringify([kt.items,kt.land])===q)))return!0;if(!D&&e.saves.filter(kt=>!kt.auto).length>=8)return!1;let mt={id:Date.now().toString(36)+(Math.random()*1296|0).toString(36),n:D?"T\u1EF1 l\u01B0u tr\u01B0\u1EDBc khi \u0111\u1ED5i":"\u0110\u1EA3o "+(1+Math.max(0,...e.saves.map(kt=>+(/^Đảo (\d+)$/.exec(kt.n)||[])[1]||0))),at:Date.now(),items:W.items.map(({pop:kt,...St})=>St),land:u.save(),img:Xe()};D?mt.auto=1:un=k(),e.saves.unshift(mt);let Ut=e.saves.filter(kt=>kt.auto);for(let kt of Ut.slice(3))e.saves.splice(e.saves.indexOf(kt),1);for(;JSON.stringify(e.saves).length>45e5;){let kt=[...e.saves].reverse().find(St=>St.auto&&St!==mt);if(!kt){if(!D)return e.saves.shift(),!1;break}e.saves.splice(e.saves.indexOf(kt),1)}return Se(),!0}let en=!1,W=new uf(a,u,Am(t),{save:Se,tool:()=>At&&At.tool(),hist:()=>At&&At.hist(),level:D=>Tl(ht,D),say:D=>At&&At.toast(D),selected:D=>At&&At.selected(D),lights:()=>en&&It(),water(){(u.watery||m.G.children.some(D=>D.visible))&&m.refresh()},ground(){this.water(),a.remove(g.mesh),g.mesh.geometry.dispose(),g=au(i),a.add(g.mesh)}});en=!0,e.items=W.items,It(),W.dress();let mn=new pf(r),ce=()=>Date.now()+Tt*36e5,ge=()=>{if(!ie)return null;if(Tt<.25)return ie.cur;let D=ce();return ie.hours.reduce((q,mt)=>Math.abs(mt.t-D)<Math.abs(q.t-D)?mt:q)},R=0;async function b(){let D=++R,q=e.set.city;if(q){try{let mt=await Rm(q);D===R&&(ie=mt,ze=null)}catch(mt){if(D!==R)return;ze=String(mt.message||mt),!ie&&!Sr&&(ie=Im())}At.update()}}let X=0,dt=!1,ft=!1;async function wt(){if(!(!e.set.auto||dt)){dt=!0,X=Date.now(),At.update();try{let D=e.set.city,q=await Um(D);if(ft=!1,!e.set.auto||q.src==="ip"&&D&&D.src==="gps"&&Date.now()-D.at<432e5)return;let mt=!D||Math.hypot(D.lat-q.lat,D.lon-q.lon)>.03;e.set.city=q,Se(),(mt||!ie||ie.sample)&&((!D||Math.hypot(D.lat-q.lat,D.lon-q.lon)>.5)&&(ie=null),b())}catch{ft=!0,e.set.city||(Sr?At.openCity(!0):(e.set.city={...xf[0]},b()))}finally{dt=!1,At.update()}}}let yt={autoOn(){e.set.auto=!0,Se(),wt()},get locBusy(){return dt},get locErr(){return ft},st:e,theme:i,hosted:Sr,send:El,get wx(){return ie},get wxErr(){return ze},get usage(){return ht},wxAt:ge,now:ce,isle:W,topmost:!!n.topmost,autostart:!!n.autostart,setCity(D){e.set.auto=!1,e.set.city={name:D.name,lat:D.lat,lon:D.lon,addr:D.addr||""},ie=null,Se(),At.update(),b()},setShift(D){Tt=D,At.update()},get shift(){return Tt},save:()=>Se(),quality:D=>{e.set.quality=D,Se(),Xt()},reloadWx(){e.set.auto&&wt(),b()},flush:Le,stash:De,drop(D){e.saves=e.saves.filter(q=>q.id!==D),Se()},setMap(D){e.set.mt=pu(D),Se(),At.update()},template(D){De(!0),W.replace(q=>Cm(q,D)),un=k(),yt.home()},load(D){let q=e.saves.find(mt=>mt.id===D);q&&(De(!0),W.replace(mt=>(mt.open(q.land),mf(q.items))),un=k())},full(){Sr?El("full"):document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>At.toast("Tr\xECnh duy\u1EC7t kh\xF4ng cho m\u1EDF to\xE0n m\xE0n h\xECnh"))},get isFull(){return Sr?at:!!document.fullscreenElement},home(){Ot=0,c.target.set(...l[1]),o.position.set(...l[0]),c.update()},thumbs:mn,buildView(){yt.view(),xn()},view(){let D=document.getElementById("dockp"),q=document.getElementById("side"),mt=D.hidden?0:D.offsetLeft+D.offsetWidth,Ut=q.hidden?0:(innerWidth-q.offsetLeft)/innerWidth;document.documentElement.style.setProperty("--dl",mt+"px"),rt=mt?Math.min(.3,mt/innerWidth*.5):Ut<.7?-Math.min(.16,Ut*.5):0}},at=!1,rt=0,_t=0,Ot=0,F=()=>{o.zoom=_t>0?1-_t*1.15:1,_t?o.setViewOffset(innerWidth,innerHeight,-innerWidth*_t,0,innerWidth,innerHeight):o.clearViewOffset(),o.updateProjectionMatrix()};At=new _f(yt),br("full",D=>{at=!!D.value,At.fullState(at)}),document.addEventListener("fullscreenchange",()=>At.fullState(!!document.fullscreenElement)),br("usage",D=>{let q=ht;ht=D,q&&q.five&&D.five&&D.five.left>q.five.left+15&&st(),At.update()}),br("host",D=>{yt.host=D,yt.topmost=!!D.topmost,yt.autostart=!!D.autostart,At.hostChanged()}),br("open",D=>{D.what==="set"&&At.openSet()}),br("visible",D=>{vt=D.value,vt||(e.set.demoWx&&(e.set.demoWx="",Se(),At.update(),At.hostChanged()),Le(),re()),vt&&Date.now()-X>6e5&&wt()}),br("focus",D=>{Wt=D.value});function st(){for(let D=0;D<6;D++)setTimeout(()=>ut(-6+Math.random()*18,12+Math.random()*5,-8),D*450)}function ut(D,q,mt){let Ut=[[2.2,.7,.5],[2,1.6,.5],[.6,1.8,2.2],[2,.8,1.8],[.8,2.1,.9]][Math.random()*5|0];for(let kt=0;kt<46;kt++){let St=kt*2.4,ve=Math.acos(1-2*(kt+.5)/46),Kt=4+Math.random();j.userData.spawn({x:D,y:q,z:mt,vx:Math.sin(ve)*Math.cos(St)*Kt,vy:Math.cos(ve)*Kt,vz:Math.sin(ve)*Math.sin(St)*Kt,g:1.8,life:1.5+Math.random()*.5,s0:.16,s1:.05,a:1,c:Ut})}}e.set.city&&b(),e.set.auto?wt():e.set.city||At.openCity(!0),e.set.mt||At.openData(),setInterval(()=>vt&&b(),15*6e4),setInterval(()=>vt&&wt(),30*6e4),setInterval(()=>At.update(),1e3);let it={cloud:.4,rain:0,snow:0,fog:0,wind:.25,night:0,el:30,first:!0},Et=0,Nt=4,ue=new $t,pt=D=>{let q=ie&&ie.days.find(kt=>D>=kt.t&&D<kt.t+864e5);if(q)return q;let mt=ie?ie.off*1e3:-new Date().getTimezoneOffset()*6e4,Ut=Math.floor((D+mt)/864e5)*864e5-mt;return{t:Ut,sr:Ut+6*36e5,ss:Ut+18*36e5}},ye=(D,q,mt=1)=>{let Ut=D.r*.3+D.g*.55+D.b*.15;return D.lerp(ue.setRGB(Ut*.86*mt,Ut*.95*mt,Ut*1.08*mt),q)};function ee(D){let q=ce(),mt=pt(q),Ut=ge(),kt=e.set.demoWx?vf(...{rain:[65,95,26],storm:[97,100,40],snow:[75,90,12],fog:[45,70,4],clear:[0,0,8],cloud:[3,95,14]}[e.set.demoWx]):Ut?vf(Ut.code,Ut.cloud,Ut.wind):vf(1,25,8),St=it.first?1:1-Math.exp(-D*1.2);it.first=!1;for(let Qn of["cloud","rain","snow","fog","wind"])it[Qn]=ne(it[Qn],kt[Qn],St);let ve=(q-mt.sr)/(mt.ss-mt.sr),Kt,Ye;if(ve>=0&&ve<=1)Kt=Math.sin(ve*Math.PI)*58,Ye=ne(.44,-.44,ve);else{let Qn=ve<0?(mt.sr-q)/36e5:(q-mt.ss)/36e5;Kt=-Math.min(35,Qn*13),Ye=ve<0?.44:-.44}it.el=Kt;let sn=rm(Kt),Ze=it.cloud,We=he(.55,1,Ze)*(1-it.snow*.3),Jn=1-.38*it.rain-(kt.thunder?.16:0),ra=Kt*Math.PI/180;Cn.uSun.value.set(Math.sin(Ye)*Math.cos(ra),Math.sin(ra),-Math.cos(Ye)*Math.cos(ra)).normalize();let _u=(ve<0?(q-mt.sr)/36e5+11:(q-mt.ss)/36e5)/12.5;Cn.uMoon.value.set(Math.sin(ne(.2,.35,le(_u))),.105+Math.sin(le(_u)*Math.PI)*.035,-.92).normalize(),it.night=he(5,-4,Kt);let ao=Math.max(it.night,We*it.rain*.55,it.fog*.3);An.uNight.value=ao,Yt.threshold=ne(1.5,.92,he(0,.5,ao)),An.uWind.value=.15+it.wind*2.2,An.uSnow.value=ne(An.uSnow.value,kt.snow?1:0,St*.3+(St===1?.7:0));let Mu=ye(sn[1].clone(),We*.82,Jn),wu=ye(sn[2].clone(),We*.74,Jn);it.fog>.02&&Mu.lerp(wu,it.fog*.7),Cn.uZen.value.copy(Mu),Cn.uHor.value.copy(wu),Cn.uGlow.value.copy(sn[3]),Cn.uGlowK.value=sn[4]*(1-We*.85)*(1-it.fog*.6),Cn.uSunC.value.copy(sn[5]).multiplyScalar((1-We*.96)*he(-7,-1,Kt)),Cn.uMoonC.value.set("#e6ecff").multiplyScalar((1-We*.8)*Math.max(.001,he(1,-7,Kt))),Cn.uLit.value.copy(ye(sn[10].clone(),We*.7,Jn*ne(1,.84,We))),Cn.uShade.value.copy(ye(sn[11].clone(),We*.6,Jn)),Cn.uFog.value=it.fog*.85,Cn.uFlash.value=Et;let z1=Kt>-4?ne(-.95,.95,le((Ye+.44)/.88)):.8,G1=ne(.62,1.5,he(0,45,Kt));Cn.uKey.value.set(z1,G1,.8).normalize(),_.position.copy(_.target.position).addScaledVector(Cn.uKey.value,42),_.color.copy(sn[5]),_.intensity=sn[6]*(1-We*.72)*(1-it.fog*.5)+Et*5,M.color.copy(ye(sn[7].clone(),We*.5)),M.groundColor.copy(sn[8]);{let Qn=o.position,wf=he(.35,-.6,Math.cos(Math.atan2(Qn.x-c.target.x,Qn.z-c.target.z)));A.position.set(Qn.x,26,Qn.z),A.color.copy(sn[5]),A.intensity=_.intensity*.5*wf}M.intensity=sn[9]*(1.05+We*.28)*Jn*(W.on?1+.7*it.night:1);let aa=sn[12].clone().multiplyScalar(ne(1,.8,it.night)*ne(1,.8,We)*Jn);ye(aa,We*.4),aa.addScalar(Et*.4),V.userData.u.uAmb.value.copy(aa),y.userData.lu.uAmb.value.copy(aa).multiplyScalar(1.05),j.userData.u.uAmb.value.copy(aa).lerp(ue.set("#fff"),.25),xt.userData.u.uAmb.value.copy(aa),h.userData.u.uStar.value=he(-2,-9,Kt)*(1-he(.35,.9,Ze))*(1-it.fog),h.userData.u.uPhase.value=(q/864e5-10962.76)/29.530588%1,f.userData.u.uCover.value=.06+Ze*.98,V.userData.u.uWave.value=it.wind,xt.userData.u.uAmt.value=it.rain,xt.visible=it.rain>.02,Vt.userData.u.uAmt.value=it.snow,Vt.visible=it.snow>.02;let Su=ht&&ht.five,bu=e.set.mt||{},Nl=(Qn,wf)=>{let Sf=bu[Qn]?Tl(ht,bu[Qn]):null;return Sf&&Sf.ok?Sf:{left:wf,lv:""}},Tu=Nl("light",1),V1=Nl("lake",1),Au=Tu.left,Eu=V1.left;it.a5=ne(it.a5??Au,Au,St),it.aw=ne(it.aw??Eu,Eu,St);let H1=Tu.lv==="r"?Math.sin(An.uTime.value*7)>-.2?1:.15:1,Ul=(.2+.8*it.a5)*H1;Y.material.color.set("#ffc561").multiplyScalar(ne(.9,1+3.2*Ul,Math.max(ao,.12))),et.uA.value=Ul*ne(.1,.85,ao),L.userData.k=Ul,O[0].c.set("#ff9a3c").multiplyScalar(1.5*Ul),v.forEach(Qn=>{Qn.intensity=Qn.userData.i*ao*(Qn.userData.k??1)});let Cu=ne(.42,1,Math.sqrt(it.aw)),Ru=y.userData.lk;Ru.position.y=rn.y-(1-it.aw)*.5,Ru.scale.set(rn.rx*.97*Cu,1,rn.rz*.97*Cu),y.userData.wu.uFlow.value=it.aw<.04?0:.15+it.aw*.85,it.sh=ne(it.sh??Nl("ship",.16).left,Nl("ship",.16).left,St);let Mf=Math.pow(it.sh,.9);x.position.set(ne(16.9,27,Mf),Math.sin(An.uTime.value*.9)*.06,ne(4.9,-48,Mf)),x.rotation.set(Math.sin(An.uTime.value*.8)*.018,Math.PI+ne(.32,.75,Mf),Math.sin(An.uTime.value*.63)*.014),V.userData.u.uShip.value.set(x.position.x,x.position.z,x.rotation.y),G.position.set(x.position.x-1,3.2,x.position.z+2.4),O[4].p.set(x.position.x,2.8,x.position.z+1),p.userData.set(Su&&Su.left<=2?"sleep":ht&&ht.running?"work":"fish")}let Lt=new I,Ce=D=>(Lt.copy(D).project(o),[(Lt.x+1)/2*innerWidth,(1-Lt.y)/2*innerHeight,Lt.z<1]),xn=()=>{let D=W.on&&W.terrain;c.mouseButtons.LEFT=D?null:Ii.ROTATE,c.mouseButtons.RIGHT=W.on?null:Ii.PAN,c.mouseButtons.MIDDLE=W.on?Ii.PAN:Ii.DOLLY};xn();let Si=new ct,Ks=D=>{let q=s.getBoundingClientRect();return Si.set((D.clientX-q.left)/q.width*2-1,1-(D.clientY-q.top)/q.height*2)},js=null,As=0,pi=new Br,Pl=[["robot",p],["ship",x]],as=()=>W.marks().map(({i:D,m:q,p:mt})=>({id:"i"+(sa.get(D)||(sa.set(D,++eo),eo)),i:D,m:q,p:mt})),sa=new WeakMap,eo=0,no=D=>{pi.setFromCamera(Ks(D),o);for(let mt of as()){let Ut=Ee[mt.i.k].r*(mt.i.c||1);for(let kt=W.y(mt.i)+Ut*.5;kt<mt.p.y;kt+=Ut*.7)if(pi.ray.distanceSqToPoint(Lt.set(mt.i.x,kt,mt.i.z))<Ut*Ut*.5)return mt.id}for(let[mt,Ut]of Pl)if(pi.intersectObject(Ut,!0).length)return mt;let q=pi.intersectObjects([g.mesh,y.userData.lk])[0];return q?q.object===y.userData.lk?"lake":Math.hypot(q.point.x-g.light.x,q.point.z-g.light.z)<1.3&&q.point.y>g.light.y?"light":null:null},bi=null,io=new I,Js=new cr,Tr=(D,q)=>{Js.setFromVector3(io.copy(o.position).sub(c.target)),Js.theta-=D*Math.PI*2/le(innerWidth*.6,360,900),Js.phi=le(Js.phi-q*Math.PI/Math.max(500,innerHeight),c.minPolarAngle,c.maxPolarAngle),o.position.copy(c.target).add(io.setFromSpherical(Js)),o.lookAt(c.target)},Il=D=>{if(!W.on||!(D.buttons&2))return bi&&(bi=null,W.hold=!1),!1;if(!bi){bi=[D.clientX,D.clientY],W.hold=!0,W.ring.visible=!1,W.ghost&&(W.ghost.visible=!1);try{s.setPointerCapture(D.pointerId)}catch{}}return Tr(D.clientX-bi[0],D.clientY-bi[1]),bi=[D.clientX,D.clientY],s.style.cursor="grabbing",!0},so=()=>{Xi&&(Xi=!1,W.up(),c.enabled=!0)},Xi=!1;s.addEventListener("pointerdown",D=>{W.force=D.shiftKey,document.activeElement&&document.activeElement!==document.body&&document.activeElement.blur(),Il(D),js=[D.clientX,D.clientY],W.on&&D.button===0&&W.down(o,Ks(D))&&(Xi=!0,c.enabled=!1,s.setPointerCapture(D.pointerId))},!0),s.addEventListener("pointermove",D=>{As=0,Xi&&!(D.buttons&1)&&so(),!Il(D)&&(W.on?(W.force=D.shiftKey,W.move(o,Ks(D),Xi),s.style.cursor=W.erase||W.terrain?"crosshair":W.tool?"copy":Xi?"grabbing":"default"):D.buttons||(s.style.cursor=no(D)?"pointer":"grab"))});let Ll=D=>{let q=Xi;if(W.force=D.shiftKey,bi=null,W.hold=!1,so(),!js||D.type==="pointercancel"||Math.hypot(D.clientX-js[0],D.clientY-js[1])>5)return;if(D.button===2&&W.on&&(W.tool||W.erase||W.sel)){At.esc();return}if(D.button)return;if(W.on){q||W.click(o,Ks(D));return}let mt=no(D);mt&&At.focus(mt)};s.addEventListener("pointerleave",()=>{Xi||(W.ring.visible=!1,W.ghost&&(W.ghost.visible=!1))}),s.addEventListener("pointerup",Ll),s.addEventListener("pointercancel",Ll),s.addEventListener("contextmenu",D=>D.preventDefault());let Ar=new I,ro=new I,Dl=new I(...l[1]),T=null,z=D=>{pi.setFromCamera(Ks(D),o);let q=pi.ray.origin,mt=o.position.distanceTo(c.target),Ut=[g.mesh,p,x];for(let Kt of W.groups.values())Kt.list.length&&Ut.push(Kt.mesh);let kt=pi.intersectObjects(Ut,!0)[0],St=u.hit(pi.ray),ve=Math.min(kt?kt.distance:1e9,St?St.distanceTo(q):1e9);ve>1e8&&pi.ray.direction.y<-.01&&(ve=-q.y/pi.ray.direction.y),pi.ray.at(Math.min(ve,mt*1.5),Ar)},J=D=>{let q=o.position.distanceTo(c.target),mt=le(q*D,c.minDistance,c.maxDistance),Ut=mt/q;if(Math.abs(Ut-1)<1e-5){Ot=0;return}o.position.sub(Ar).multiplyScalar(Ut).add(Ar),c.target.sub(Ar).multiplyScalar(Ut).add(Ar);let kt=c.target;ro.copy(kt),Ut>1&&kt.lerp(Dl,1-Math.pow(1-le((mt-q)/(c.maxDistance-q)),2)),kt.set(le(kt.x,-20,22),le(kt.y,1,9),le(kt.z,-17,17)),o.position.add(ro.subVectors(kt,ro))},$=D=>{D.preventDefault(),D.stopImmediatePropagation(),As=0,(!T||Math.hypot(D.clientX-T[0],D.clientY-T[1])>3||!Ot)&&(z(D),T=[D.clientX,D.clientY]),Ot=le(Ot+le(D.deltaY*(D.deltaMode===1?33:D.deltaMode===2?100:1)*(D.ctrlKey?10:1),-400,400)*8e-4,-1.2,1.2)};for(let D of[s,document.getElementById("drag")])D.addEventListener("wheel",$,{capture:!0,passive:!1});let K=(D,q,mt)=>{let Ut=Math.atan2(o.position.x-c.target.x,o.position.z-c.target.z),kt=W.on&&W.sel?mt?.5:.1:mt?2.4:.9,St=(D*Math.cos(Ut)+q*Math.sin(Ut))*kt,ve=(q*Math.cos(Ut)-D*Math.sin(Ut))*kt;W.on&&W.sel?W.nudge(St,ve):(c.target.x+=St,c.target.z+=ve,o.position.x+=St,o.position.z+=ve)};addEventListener("keydown",D=>{let q=D.key.toLowerCase(),mt=D.target.tagName==="TEXTAREA"||D.target.tagName==="SELECT"||D.target.tagName==="INPUT"&&!/checkbox|range|button/.test(D.target.type);if(As=0,q==="f11"){D.preventDefault(),D.repeat||yt.full();return}if(q==="escape"){if(mt){D.target.blur();return}!At.esc()&&yt.isFull&&Sr&&yt.full();return}if(mt)return;let Ut={arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,-1],arrowdown:[0,1]}[q];if((D.ctrlKey||D.metaKey)&&(q==="z"||q==="y"))D.preventDefault(),W.on&&At.undo(q==="y"||D.shiftKey?"redo":"undo");else{if(D.ctrlKey||D.metaKey||D.altKey)return;Ut&&D.target.type!=="range"?(D.preventDefault(),K(...Ut,D.shiftKey)):W.on&&(W.sel||W.tool)&&Rt[q]?(D.preventDefault(),W.sel?W.act(Rt[q]):W.tune(Rt[q])):W.on&&W.terrain&&(q==="["||q==="]")?At.size(q==="]"?1.2:1/1.2):q==="home"?(D.preventDefault(),yt.home()):q==="h"?W.on?At.fold():At.toggle():q==="b"&&(W.on?At.home():At.build())}});let Rt={r:"rl",q:"rl",e:"rr",delete:"del",backspace:"del","+":"big","=":"big","-":"small",d:"dup",v:"look",pageup:"up",pagedown:"dn"};addEventListener("pointermove",()=>{As=0,At.wake()});function Xt(){let D=innerWidth,q=innerHeight,mt=e.set.quality,Ut=Math.min(devicePixelRatio||1,mt==="cao"?2:mt==="vua"?1.5:1);if(!D||!q)return;r.setPixelRatio(Ut),r.setSize(D,q,!1),Mt.setPixelRatio(Ut),Mt.setSize(D,q),Yt.enabled=mt!=="nhe",u.grass&&(u.grass.visible=mt!=="nhe"),Vt.userData.u.uPx.value=Ut*q/720,yt.view(),o.aspect=D/q;let kt=37;o.fov=o.aspect>=1.7?kt:le(2*Math.atan(Math.tan(kt*Math.PI/360)*1.7/o.aspect)*180/Math.PI,kt,62),F(),r.shadowMap.needsUpdate=!0}addEventListener("resize",Xt),Xt();let Pt={light:w.clone().add(new I(.7,1.7,0)),lake:new I(rn.x,rn.y+1.1,rn.z-1.6),robot:new I(4.25,3.35,9),ship:new I},Bt=new I(0,1,0),ae=0,pe=0,Oe=0,jt=0,Ne=2,ln=1;function nn(D){let q=An.uTime.value+=D;ae++,As+=D,(it.rain>.7&&(ge()||{}).code>=95||e.set.demoWx==="storm")&&(Nt-=D,Nt<0&&(Et=1,Nt=3+Math.random()*7)),Et=Et>.02?Et*Math.exp(-D*7):0,ee(D),f.userData.u.uDrift.value+=D*(.25+it.wind*2.2),H.rotation.y+=D*.42;let mt=lt.attributes.position;for(let St=0;St<mt.count;St++){let ve=mt.getX(St)/1.25;mt.setZ(St,Math.sin(ve*5.5-q*(3.5+it.wind*6))*.13*ve)}if(mt.needsUpdate=!0,lt.computeVertexNormals(),p.userData.step(q,An.uWind.value),W.step(D,it.wind),pe-=D,pe<0&&it.aw>.04){pe=.035;let St=(Math.random()-.5)*1.7;j.userData.spawn({x:8.6+St,y:.06,z:1.25+Math.random()*.4,vx:St*.5,vy:.5+Math.random()*.6,vz:.5+Math.random()*.5,g:1.1,life:.9+Math.random()*.5,s0:.1,s1:.36,a:.5,c:[.95,1,1.05]})}if(m.foam.length)for(Oe+=D*Math.min(70,m.foam.length*16);Oe>1;){Oe--;let St=m.foam[Math.random()*m.foam.length|0],ve=(Math.random()-.5)*2*St.w,Kt=Math.min(1.3,.55+St.h*.18);j.userData.spawn({x:St.x-St.dz*ve,y:St.y+.04,z:St.z+St.dx*ve,vx:St.dx*.5-St.dz*ve*.4,vy:(.4+Math.random()*.6)*Kt,vz:St.dz*.5+St.dx*ve*.4,g:1.1,life:.8+Math.random()*.5,s0:.09,s1:.32*Kt,a:.5,c:[.95,1,1.05]})}if(jt-=D,jt<0){jt=.3;let St=-.35-it.wind*2.4;for(let Kt of W.smokes.slice(0,8))j.userData.spawn({x:Kt.x,y:Kt.y,z:Kt.z,vx:St,vy:.75,life:3.4,s0:.13,s1:.62,a:.38,c:[.9,.9,.95]});let ve=x.userData.funnel.clone().applyMatrix4(x.matrixWorld);j.userData.spawn({x:ve.x,y:ve.y,z:ve.z,vx:St*1.2+.5,vy:.95,life:3.6,s0:.2,s1:.85,a:.6,c:[1,1,1]})}for(let St of W.sprays.slice(0,4))if(Math.random()<D*26){let ve=Math.random()*6.28;j.userData.spawn({x:St.x,y:St.y,z:St.z,vx:Math.cos(ve)*.5,vy:1.1,vz:Math.sin(ve)*.5,g:3,life:.75,s0:.05,s1:.1,a:.8,c:[.9,1,1.1]})}if((i==="tet"||i==="newyear")&&it.night>.8&&it.rain<.1&&(Ne-=D,Ne<0&&(Ne=1.2+Math.random()*3,ut(-12+Math.random()*28,11+Math.random()*6,-14))),W.sparks.length&&it.night>.5&&it.rain<.2&&!W.on&&(ln-=D,ln<0)){ln=2.5+Math.random()*4;let St=W.sparks[Math.random()*W.sparks.length|0];ut(St.x+Math.random()*2-1,St.y+7+Math.random()*2,St.z)}if(j.userData.step(D),As>6&&!W.on){let St=Math.sin(q*.11)*.0147*D*le((o.position.distanceTo(c.target)-10)/18);o.position.sub(c.target).applyAxisAngle(Bt,St).add(c.target)}if(Ot){let St=Math.abs(Ot)<.002?Ot:Ot*(1-Math.exp(-D*14));Ot-=St,J(Math.exp(St))}{let St=c.target;St.x=le(St.x,-20,22),St.z=le(St.z,-17,17),St.y=le(St.y,1,9)}Math.abs(rt-_t)>.002&&(_t+=(rt-_t)*Math.min(1,D*6),Math.abs(rt-_t)<=.002&&(_t=rt),F()),c.update(),ae%4===1&&(r.shadowMap.needsUpdate=!0),e.set.quality==="nhe"?r.render(a,o):Mt.render(D),Pt.ship.copy(x.position).y+=5.3;let Ut=e.set.mt||{},kt=[];for(let St in Pt)if(Ut[St]){let[ve,Kt,Ye]=Ce(Pt[St]);kt.push({id:St,m:Ut[St],x:ve,y:Kt,ok:Ye,side:St==="light"})}for(let St of as()){let[ve,Kt,Ye]=Ce(St.p);kt.push({id:St.id,m:St.m,x:ve,y:Kt,ok:Ye})}At.place(kt,W.sel?Ce(Lt.set(W.sel.x,W.y(W.sel),W.sel.z).clone()):null,As,innerWidth,innerHeight)}if(At.update(),document.body.classList.add("ready"),window.__manual){window.__isle={api:yt,env:it,frame:nn,cam:o,ctl:c,st:e,resize:Xt,isle:W,hud:At,land:u,ITEMS:Ee,TEMPLATES:ea,shot:Xe,setUsage:D=>{ht=D,At.update()},setWx:D=>{ie=D,At.update()},R:r};return}let Qe=performance.now(),jn=0,Zt=D=>{requestAnimationFrame(Zt);let q=(D-Qe)/1e3,mt=e.set.quality,Ut=1/(mt==="cao"?62:Wt?mt==="vua"?42:25:mt==="vua"?24:12);if(!vt||document.hidden){Qe=D;return}q<Ut*.92||(Qe=D,nn(Math.min(q,.1)))};requestAnimationFrame(Zt)};function ZM(){let n=Date.now();return{five:{left:62,resetAt:n+157*6e4},week:{left:68,resetAt:n+51*36e5},running:!1,okAt:n,source:"S\u1ED1 li\u1EC7u m\u1EABu",sample:!0}}function KM(n){let t=n.getMonth()+1,e=n.getDate();return t===12&&e>=20&&e<=26?"noel":t===12&&e===31||t===1&&e<=2?"newyear":""}$M().catch(n=>{console.error(n);let t=document.getElementById("err");t.hidden=!1,t.textContent="Kh\xF4ng d\u1EF1ng \u0111\u01B0\u1EE3c \u0111\u1EA3o: "+(n.message||n)+". H\xE3y c\u1EADp nh\u1EADt driver \u0111\u1ED3 h\u1ECDa ho\u1EB7c b\u1EADt t\u0103ng t\u1ED1c ph\u1EA7n c\u1EE9ng."});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
