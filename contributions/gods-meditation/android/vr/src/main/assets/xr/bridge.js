"use strict";(()=>{var Rf=0,Eu=1,Cf=2;var Po=1,If=2,br=3,ci=0,on=1,xt=2,jn=0,Sr=1,Qn=2,Ru=3,Cu=4,xl=5;var Cs=100,Pf=101,Lf=102,Nf=103,Df=104,Lo=200,_l=201,Uf=202,Ff=203,No=204,wr=205,Of=206,Bf=207,kf=208,zf=209,Gf=210,Vf=211,Hf=212,Wf=213,Xf=214,za=0,Ga=1,Va=2,ir=3,Ha=4,Wa=5,Xa=6,qa=7,Iu=0,qf=1,Yf=2,ui=0,Pu=1,Lu=2,Nu=3,Du=4,Uu=5,Fu=6,Ou=7,pu="attached",Zf="detached",Bu=300,Is=301,Tr=302,yl=303,vl=304,ji=1e3,On=1001,sr=1002,Gt=1003,Ml=1004;var Ps=1005;var Yt=1006,Ar=1007;var zn=1008;var En=1009,ku=1010,zu=1011,Er=1012,bl=1013,ei=1014,Dn=1015,ti=1016,Sl=1017,wl=1018,Ls=1020,Gu=35902,Vu=35899,Hu=1021,Wu=1022,Gn=1023,wi=1026,Ni=1027,Tl=1028,Al=1029,ns=1030,El=1031;var Rl=1033,Do=33776,Uo=33777,Fo=33778,Oo=33779,Cl=35840,Il=35841,Pl=35842,Ll=35843,Nl=36196,Dl=37492,Ul=37496,Fl=37488,Ol=37489,Bo=37490,Bl=37491,kl=37808,zl=37809,Gl=37810,Vl=37811,Hl=37812,Wl=37813,Xl=37814,ql=37815,Yl=37816,Zl=37817,Kl=37818,Jl=37819,$l=37820,jl=37821,Ql=36492,ec=36494,tc=36495,nc=36283,ic=36284,ko=36285,sc=36286;var Ms=2300,bs=2301,Ba=2302,mu=2303,gu=2400,xu=2401,_u=2402,Kf=2500;var Xu=0,zo=1,Rr=2,Jf=3200;var rc=0,$f=1,Di="",kt="srgb",gn="srgb-linear",io="linear",wt="srgb";var ka=7680;var jf=519,Qf=512,ep=513,tp=514,qu=515,np=516,ip=517,Yu=518,Zu=519,Ku=35044,hn=35048;var Ju="300 es",Bn=2e3,rr=2001;function sg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function rg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sp(){let i=or("canvas");return i.style.display="block",i}var Fd={},ar=null;function so(...i){let e="THREE."+i.shift();ar?ar("log",e,...i):console.log(e,...i)}function rp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ve(...i){i=rp(i);let e="THREE."+i.shift();if(ar)ar("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=rp(i);let e="THREE."+i.shift();if(ar)ar("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function vs(...i){let e=i.join(" ");e in Fd||(Fd[e]=!0,Ve(...i))}function op(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ap={[za]:za,[Va]:Xa,[Ha]:Ha,[ir]:Wa,[Ga]:Ga,[Xa]:Va,[qa]:qa,[Wa]:ir},oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Od=1234567,Qr=Math.PI/180,Ss=180/Math.PI;function hi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function $u(i,e){return(i%e+e)%e}function og(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ag(i,e,t){return i!==e?(t-i)/(e-i):0}function eo(i,e,t){return(1-t)*i+t*e}function lg(i,e,t,n){return eo(i,e,1-Math.exp(-t*n))}function cg(i,e=1){return e-Math.abs($u(i,e*2)-e)}function ug(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function hg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function dg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function fg(i,e){return i+Math.random()*(e-i)}function pg(i){return i*(.5-Math.random())}function mg(i){i!==void 0&&(Od=i);let e=Od+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gg(i){return i*Qr}function xg(i){return i*Ss}function _g(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function yg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ju(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),f=o((e-n)/2),h=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*h,a*c);break;case"YXY":i.set(l*h,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*h,a*u,a*c);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function oc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qu(i,e){if(e.constructor===Float32Array)return i;let t=oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function eh(i,e){if(e.constructor===Float32Array)return i;let t=oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ac={DEG2RAD:Qr,RAD2DEG:Ss,generateUUID:hi,clamp:ot,euclideanModulo:$u,mapLinear:og,inverseLerp:ag,lerp:eo,damp:lg,pingpong:cg,smoothstep:ug,smootherstep:hg,randInt:dg,randFloat:fg,randFloatSpread:pg,seededRandom:mg,degToRad:gg,radToDeg:xg,isPowerOfTwo:_g,ceilPowerOfTwo:yg,floorPowerOfTwo:ju,setQuaternionFromProperEuler:vg,normalize:eh,denormalize:Qu},Ue=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],f=r[o+0],h=r[o+1],p=r[o+2],_=r[o+3];if(d!==_||l!==f||c!==h||u!==p){let m=l*f+c*h+u*p+d*_;m<0&&(f=-f,h=-h,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,a=Math.sin(a*y)/M,l=l*g+f*a,c=c*g+h*a,u=u*g+p*a,d=d*g+_*a}else{l=l*g+f*a,c=c*g+h*a,u=u*g+p*a,d=d*g+_*a;let y=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=y,c*=y,u*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[o],f=r[o+1],h=r[o+2],p=r[o+3];return e[t]=a*p+u*d+l*h-c*f,e[t+1]=l*p+u*f+c*d-a*h,e[t+2]=c*p+u*h+a*f-l*d,e[t+3]=u*p-a*d-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(r/2),f=l(n/2),h=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"YXZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"ZXY":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"ZYX":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"YZX":this._x=f*u*d+c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d-f*h*p;break;case"XZY":this._x=f*u*d-c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d+f*h*p;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=n+a+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(o-s)*h}else if(n>a&&n>d){let h=2*Math.sqrt(1+n-a-d);this._w=(u-l)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+c)/h}else if(a>d){let h=2*Math.sqrt(1+a-n-d);this._w=(r-c)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-n-a);this._w=(o-s)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gc.copy(this).projectOnVector(e),this.sub(Gc)}reflect(e){return this.sub(Gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gc=new L,Bd=new Zt,nt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],h=n[5],p=n[8],_=s[0],m=s[3],g=s[6],y=s[1],M=s[4],v=s[7],T=s[2],S=s[5],x=s[8];return r[0]=o*_+a*y+l*T,r[3]=o*m+a*M+l*S,r[6]=o*g+a*v+l*x,r[1]=c*_+u*y+d*T,r[4]=c*m+u*M+d*S,r[7]=c*g+u*v+d*x,r[2]=f*_+h*y+p*T,r[5]=f*m+h*M+p*S,r[8]=f*g+h*v+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,f=a*l-u*r,h=c*r-o*l,p=t*d+n*f+s*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=d*_,e[1]=(s*c-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=h*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return vs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vc.makeScale(e,t)),this}rotate(e){return vs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vc.makeRotation(-e)),this}translate(e,t){return vs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vc=new nt,kd=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zd=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mg(){let i={enabled:!0,workingColorSpace:gn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===wt&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gn]:{primaries:e,whitePoint:n,transfer:io,toXYZ:kd,fromXYZ:zd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:kd,fromXYZ:zd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}var lt=Mg();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vs,Ya=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vs===void 0&&(Vs=or("canvas")),Vs.width=e.width,Vs.height=e.height;let s=Vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=or("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Si(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Si(t[n]/255)*255):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bg=0,lr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Hc(s[o].image)):r.push(Hc(s[o]))}else r=Hc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Hc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var Sg=0,Wc=new L,Kt=class i extends oi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=On,s=On,r=Yt,o=zn,a=Gn,l=En,c=i.DEFAULT_ANISOTROPY,u=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=hi(),this.name="",this.source=new lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wc).x}get height(){return this.source.getSize(Wc).y}get depth(){return this.source.getSize(Wc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ji:e.x=e.x-Math.floor(e.x);break;case On:e.x=e.x<0?0:1;break;case sr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ji:e.y=e.y-Math.floor(e.y);break;case On:e.y=e.y<0?0:1;break;case sr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Bu;Kt.DEFAULT_ANISOTROPY=1;var Tt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(h+1)/2,T=(g+1)/2,S=(u+f)/4,x=(d+_)/4,b=(p+m)/4;return M>v&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=x/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=b/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-_)/y,this.z=(f-u)/y,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Za=class extends oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Kt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new lr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Za{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ro=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var De=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,d,f,h,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,d,f,h,p,_,m)}set(e,t,n,s,r,o,a,l,c,u,d,f,h,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=f,g[3]=h,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Hs.setFromMatrixColumn(e,0).length(),r=1/Hs.setFromMatrixColumn(e,1).length(),o=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*u,h=o*d,p=a*u,_=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+p*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=p+h*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,h=l*d,p=c*u,_=c*d;t[0]=f+_*a,t[4]=p*a-h,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=h*a-p,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,h=l*d,p=c*u,_=c*d;t[0]=f-_*a,t[4]=-o*d,t[8]=p+h*a,t[1]=h+p*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,h=o*d,p=a*u,_=a*d;t[0]=l*u,t[4]=p*c-h,t[8]=f*c+_,t[1]=l*d,t[5]=_*c+f,t[9]=h*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,h=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=_-f*d,t[8]=p*d+h,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*d+p,t[10]=f-_*d}else if(e.order==="XZY"){let f=o*l,h=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+_,t[5]=o*u,t[9]=h*d-p,t[2]=p*d-h,t[6]=a*u,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wg,e,Tg)}lookAt(e,t,n){let s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Xi.crossVectors(n,Cn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Xi.crossVectors(n,Cn)),Xi.normalize(),fa.crossVectors(Cn,Xi),s[0]=Xi.x,s[4]=fa.x,s[8]=Cn.x,s[1]=Xi.y,s[5]=fa.y,s[9]=Cn.y,s[2]=Xi.z,s[6]=fa.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],h=n[13],p=n[2],_=n[6],m=n[10],g=n[14],y=n[3],M=n[7],v=n[11],T=n[15],S=s[0],x=s[4],b=s[8],E=s[12],P=s[1],O=s[5],D=s[9],H=s[13],U=s[2],B=s[6],K=s[10],q=s[14],ee=s[3],J=s[7],se=s[11],F=s[15];return r[0]=o*S+a*P+l*U+c*ee,r[4]=o*x+a*O+l*B+c*J,r[8]=o*b+a*D+l*K+c*se,r[12]=o*E+a*H+l*q+c*F,r[1]=u*S+d*P+f*U+h*ee,r[5]=u*x+d*O+f*B+h*J,r[9]=u*b+d*D+f*K+h*se,r[13]=u*E+d*H+f*q+h*F,r[2]=p*S+_*P+m*U+g*ee,r[6]=p*x+_*O+m*B+g*J,r[10]=p*b+_*D+m*K+g*se,r[14]=p*E+_*H+m*q+g*F,r[3]=y*S+M*P+v*U+T*ee,r[7]=y*x+M*O+v*B+T*J,r[11]=y*b+M*D+v*K+T*se,r[15]=y*E+M*H+v*q+T*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],p=e[3],_=e[7],m=e[11],g=e[15],y=l*h-c*f,M=a*h-c*d,v=a*f-l*d,T=o*h-c*u,S=o*f-l*u,x=o*d-a*u;return t*(_*y-m*M+g*v)-n*(p*y-m*T+g*S)+s*(p*M-_*T+g*x)-r*(p*v-_*S+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],p=e[12],_=e[13],m=e[14],g=e[15],y=t*a-n*o,M=t*l-s*o,v=t*c-r*o,T=n*l-s*a,S=n*c-r*a,x=s*c-r*l,b=u*_-d*p,E=u*m-f*p,P=u*g-h*p,O=d*m-f*_,D=d*g-h*_,H=f*g-h*m,U=y*H-M*D+v*O+T*P-S*E+x*b;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return e[0]=(a*H-l*D+c*O)*B,e[1]=(s*D-n*H-r*O)*B,e[2]=(_*x-m*S+g*T)*B,e[3]=(f*S-d*x-h*T)*B,e[4]=(l*P-o*H-c*E)*B,e[5]=(t*H-s*P+r*E)*B,e[6]=(m*v-p*x-g*M)*B,e[7]=(u*x-f*v+h*M)*B,e[8]=(o*D-a*P+c*b)*B,e[9]=(n*P-t*D-r*b)*B,e[10]=(p*S-_*v+g*y)*B,e[11]=(d*v-u*S-h*y)*B,e[12]=(a*E-o*O-l*b)*B,e[13]=(t*O-n*E+s*b)*B,e[14]=(_*M-p*T-m*y)*B,e[15]=(u*T-d*M+f*y)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,f=r*c,h=r*u,p=r*d,_=o*u,m=o*d,g=a*d,y=l*c,M=l*u,v=l*d,T=n.x,S=n.y,x=n.z;return s[0]=(1-(_+g))*T,s[1]=(h+v)*T,s[2]=(p-M)*T,s[3]=0,s[4]=(h-v)*S,s[5]=(1-(f+g))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(p+M)*x,s[9]=(m-y)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Hs.set(s[0],s[1],s[2]).length(),a=Hs.set(s[4],s[5],s[6]).length(),l=Hs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Zn.copy(this);let c=1/o,u=1/a,d=1/l;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=u,Zn.elements[5]*=u,Zn.elements[6]*=u,Zn.elements[8]*=d,Zn.elements[9]*=d,Zn.elements[10]*=d,t.setFromRotationMatrix(Zn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Bn,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),h=(n+s)/(n-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===Bn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===rr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Bn,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),h=-(n+s)/(n-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===Bn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===rr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hs=new L,Zn=new De,wg=new L(0,0,0),Tg=new L(1,1,1),Xi=new L,fa=new L,Cn=new L,Gd=new De,Vd=new Zt,$n=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],f=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vd.setFromEuler(this),this.setFromQuaternion(Vd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ag=0,Hd=new L,Ws=new Zt,xi=new De,pa=new L,Wr=new L,Eg=new L,Rg=new Zt,Wd=new L(1,0,0),Xd=new L(0,1,0),qd=new L(0,0,1),Yd={type:"added"},Cg={type:"removed"},Xs={type:"childadded",child:null},Xc={type:"childremoved",child:null},mt=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new $n,n=new Zt,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new nt}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(Wd,e)}rotateY(e){return this.rotateOnAxis(Xd,e)}rotateZ(e){return this.rotateOnAxis(qd,e)}translateOnAxis(e,t){return Hd.copy(e).applyQuaternion(this.quaternion),this.position.add(Hd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wd,e)}translateY(e){return this.translateOnAxis(Xd,e)}translateZ(e){return this.translateOnAxis(qd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pa.copy(e):pa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Wr,pa,this.up):xi.lookAt(pa,Wr,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(xi),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yd),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cg),Xc.child=e,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yd),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,Eg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,Rg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),h=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};mt.DEFAULT_UP=new L(0,1,0);mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var it=class extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ig={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,p=.005;c.inputState.pinching&&f>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ig)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new it;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},ma={h:0,s:0,l:0};function qc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=$u(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=qc(o,r,e+1/3),this.g=qc(o,r,e),this.b=qc(o,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=lp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return lt.workingToColorSpace(un.copy(this),e),Math.round(ot(un.r*255,0,255))*65536+Math.round(ot(un.g*255,0,255))*256+Math.round(ot(un.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(un.copy(this),t);let n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=kt){lt.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,s=un.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(ma);let n=eo(qi.h,ma.h,t),s=eo(qi.s,ma.s,t),r=eo(qi.l,ma.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Ne;Ne.NAMES=lp;var oo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ws=class extends mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Kn=new L,_i=new L,Yc=new L,yi=new L,qs=new L,Ys=new L,Zd=new L,Zc=new L,Kc=new L,Jc=new L,$c=new Tt,jc=new Tt,Qc=new Tt,$i=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Kn.subVectors(e,t),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Kn.subVectors(s,t),_i.subVectors(n,t),Yc.subVectors(e,t);let o=Kn.dot(Kn),a=Kn.dot(_i),l=Kn.dot(Yc),c=_i.dot(_i),u=_i.dot(Yc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,h=(c*l-a*u)*f,p=(o*u-a*l)*f;return r.set(1-h-p,p,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(a,yi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return $c.setScalar(0),jc.setScalar(0),Qc.setScalar(0),$c.fromBufferAttribute(e,t),jc.fromBufferAttribute(e,n),Qc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector($c,r.x),o.addScaledVector(jc,r.y),o.addScaledVector(Qc,r.z),o}static isFrontFacing(e,t,n,s){return Kn.subVectors(n,t),_i.subVectors(e,t),Kn.cross(_i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Kn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;qs.subVectors(s,n),Ys.subVectors(r,n),Zc.subVectors(e,n);let l=qs.dot(Zc),c=Ys.dot(Zc);if(l<=0&&c<=0)return t.copy(n);Kc.subVectors(e,s);let u=qs.dot(Kc),d=Ys.dot(Kc);if(u>=0&&d<=u)return t.copy(s);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(qs,o);Jc.subVectors(e,r);let h=qs.dot(Jc),p=Ys.dot(Jc);if(p>=0&&h<=p)return t.copy(r);let _=h*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Ys,a);let m=u*p-h*d;if(m<=0&&d-u>=0&&h-p>=0)return Zd.subVectors(r,s),a=(d-u)/(d-u+(h-p)),t.copy(s).addScaledVector(Zd,a);let g=1/(m+_+f);return o=_*g,a=f*g,t.copy(n).addScaledVector(qs,o).addScaledVector(Ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xt=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xr),xa.subVectors(this.max,Xr),Zs.subVectors(e.a,Xr),Ks.subVectors(e.b,Xr),Js.subVectors(e.c,Xr),Yi.subVectors(Ks,Zs),Zi.subVectors(Js,Ks),gs.subVectors(Zs,Js);let t=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-gs.z,gs.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,gs.z,0,-gs.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-gs.y,gs.x,0];return!eu(t,Zs,Ks,Js,xa)||(t=[1,0,0,0,1,0,0,0,1],!eu(t,Zs,Ks,Js,xa))?!1:(_a.crossVectors(Yi,Zi),t=[_a.x,_a.y,_a.z],eu(t,Zs,Ks,Js,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vi=[new L,new L,new L,new L,new L,new L,new L,new L],Jn=new L,ga=new Xt,Zs=new L,Ks=new L,Js=new L,Yi=new L,Zi=new L,gs=new L,Xr=new L,xa=new L,_a=new L,xs=new L;function eu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xs.fromArray(i,r);let a=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),l=e.dot(xs),c=t.dot(xs),u=n.dot(xs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Ht=new L,ya=new Ue,Pg=0,Wt=class extends oi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ku,this.updateRanges=[],this.gpuType=Dn,this.version=0,this._normalizationScale=e!==void 0?oc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXY(t,ya.x,ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):eh(e,this.array)}};var ao=class extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var lo=class extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Lg=new Xt,qr=new L,tu=new L,Sn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Lg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qr.subVectors(e,this.center);let t=qr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(qr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qr.copy(e.center).add(tu)),this.expandByPoint(qr.copy(e.center).sub(tu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ng=0,Fn=new De,nu=new mt,$s=new L,In=new Xt,Yr=new Xt,en=new L,gt=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sg(e)?lo:ao)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return nu.lookAt(e),nu.updateMatrix(),this.applyMatrix4(nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Yr.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(In.min,Yr.min),In.expandByPoint(en),en.addVectors(In.max,Yr.max),In.expandByPoint(en)):(In.expandByPoint(Yr.min),In.expandByPoint(Yr.max))}In.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)en.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(en));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)en.fromBufferAttribute(a,c),l&&($s.fromBufferAttribute(e,c),en.add($s)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Wt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)a[E]=new L,l[E]=new L;let u=new L,d=new L,f=new L,h=new Ue,p=new Ue,_=new Ue,m=new L,g=new L;function y(E,P,O){c[E]=c[P]=c[O]=1,u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,P),f.fromBufferAttribute(n,O),h.fromBufferAttribute(r,E),p.fromBufferAttribute(r,P),_.fromBufferAttribute(r,O),d.sub(u),f.sub(u),p.sub(h),_.sub(h);let D=1/(p.x*_.y-_.x*p.y);isFinite(D)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(D),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(D),a[E].add(m),a[P].add(m),a[O].add(m),l[E].add(g),l[P].add(g),l[O].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let E=0,P=M.length;E<P;++E){let O=M[E],D=O.start,H=O.count;for(let U=D,B=D+H;U<B;U+=3)y(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let v=new L,T=new L,S=new L,x=new L;function b(E){S.fromBufferAttribute(s,E),x.copy(S);let P=a[E];v.copy(P),v.sub(S.multiplyScalar(S.dot(P))).normalize(),T.crossVectors(x,P);let D=T.dot(l[E])<0?-1:1;o.setXYZW(E,v.x,v.y,v.z,D)}for(let E=0,P=n.count;E<P;++E)c[E]&&b(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,d=new L;if(e)for(let f=0,h=e.count;f<h;f+=3){let p=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u),h=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?h=l[_]*a.data.stride+a.offset:h=l[_]*u;for(let g=0;g<u;g++)f[p++]=c[h++]}return new Wt(f,u,d)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let f=c[u],h=e(f,n);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},hr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ku,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Kd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Kd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Kd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=hi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var mn=new L,dr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?oc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){so("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){so("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):eh(e,this.data.array)}},iu=new L,Dg=new L,Ug=new nt,Pn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=iu.subVectors(n,t).cross(Dg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(iu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ug.getNormalMatrix(e),s=this.coplanarPoint(iu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Fg=0,wn=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=Sr,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=No,this.blendDst=wr,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ka,this.stencilZFail=ka,this.stencilZPass=ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Pn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Mi=new L,su=new L,va=new L,Ma=new L,Nn=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){su.copy(e).add(t).multiplyScalar(.5),va.copy(t).sub(e).normalize(),Ma.copy(this.origin).sub(su);let r=e.distanceTo(t)*.5,o=-this.direction.dot(va),a=Ma.dot(this.direction),l=-Ma.dot(va),c=Ma.lengthSq(),u=Math.abs(1-o*o),d,f,h,p;if(u>0)if(d=o*l-a,f=o*a-l,p=r*u,d>=0)if(f>=-p)if(f<=p){let _=1/u;d*=_,f*=_,h=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),h=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-r,-l),r),h=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),h=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(su).addScaledVector(va,f),h}intersectSphere(e,t){if(e.radius<0)return null;Mi.subVectors(e.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,f=e.y-o.y,h=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,g=n.x-o.x,y=n.y-o.y,M=n.z-o.z,v=Math.abs(l),T=Math.abs(c),S=Math.abs(u),x,b,E,P,O,D,H,U,B,K,q,ee;if(v>=T&&v>=S?(E=l,D=d,B=p,ee=g,l>=0?(x=c,b=u,P=f,O=h,H=_,U=m,K=y,q=M):(x=u,b=c,P=h,O=f,H=m,U=_,K=M,q=y)):T>=S?(E=c,D=f,B=_,ee=y,c>=0?(x=u,b=l,P=h,O=d,H=m,U=p,K=M,q=g):(x=l,b=u,P=d,O=h,H=p,U=m,K=g,q=M)):(E=u,D=h,B=m,ee=M,u>=0?(x=l,b=c,P=d,O=f,H=p,U=_,K=g,q=y):(x=c,b=l,P=f,O=d,H=_,U=p,K=y,q=g)),E===0)return null;let J=x/E,se=b/E,F=1/E,j=P-J*D,Z=O-se*D,z=H-J*B,R=U-se*B,G=K-J*ee,Q=q-se*ee,te=G*R-Q*z,oe=j*Q-Z*G,me=z*Z-R*j;if(s){if(te<0||oe<0||me<0)return null}else if((te<0||oe<0||me<0)&&(te>0||oe>0||me>0))return null;let de=te+oe+me;if(de===0)return null;let Ee=F*(te*D+oe*B+me*ee);return(de>0?Ee<0:Ee>0)?null:this.at(Ee/de,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rt=class extends wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Iu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jd=new De,_s=new Nn,ba=new Sn,$d=new L,Sa=new L,wa=new L,Ta=new L,ru=new L,Aa=new L,jd=new L,Ea=new L,Ye=class extends mt{constructor(e=new gt,t=new rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Aa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(ru.fromBufferAttribute(d,e),o?Aa.addScaledVector(ru,u):Aa.addScaledVector(ru.sub(t),u))}t.add(Aa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(r),_s.copy(e.ray).recast(e.near),!(ba.containsPoint(_s.origin)===!1&&(_s.intersectSphere(ba,$d)===null||_s.origin.distanceToSquared($d)>(e.far-e.near)**2))&&(Jd.copy(r).invert(),_s.copy(e.ray).applyMatrix4(Jd),!(n.boundingBox!==null&&_s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,h.start),M=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let v=y,T=M;v<T;v+=3){let S=a.getX(v),x=a.getX(v+1),b=a.getX(v+2);s=Ra(this,g,e,n,c,u,d,S,x,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let m=p,g=_;m<g;m+=3){let y=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);s=Ra(this,o,e,n,c,u,d,y,M,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,h.start),M=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let v=y,T=M;v<T;v+=3){let S=v,x=v+1,b=v+2;s=Ra(this,g,e,n,c,u,d,S,x,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let m=p,g=_;m<g;m+=3){let y=m,M=m+1,v=m+2;s=Ra(this,o,e,n,c,u,d,y,M,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Og(i,e,t,n,s,r,o,a){let l;if(e.side===on?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ci,a),l===null)return null;Ea.copy(a),Ea.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ea);return c<t.near||c>t.far?null:{distance:c,point:Ea.clone(),object:i}}function Ra(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Sa),i.getVertexPosition(l,wa),i.getVertexPosition(c,Ta);let u=Og(i,e,t,n,Sa,wa,Ta,jd);if(u){let d=new L;$i.getBarycoord(jd,Sa,wa,Ta,d),s&&(u.uv=$i.getInterpolatedAttribute(s,a,l,c,d,new Ue)),r&&(u.uv1=$i.getInterpolatedAttribute(r,a,l,c,d,new Ue)),o&&(u.normal=$i.getInterpolatedAttribute(o,a,l,c,d,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new L,materialIndex:0};$i.getNormal(Sa,wa,Ta,f.normal),u.face=f,u.barycoord=d}return u}var Zr=new Tt,Qd=new Tt,ef=new Tt,Bg=new Tt,tf=new De,Ca=new L,ou=new Sn,nf=new De,au=new Nn,co=class extends Ye{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=pu,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ca),this.boundingBox.expandByPoint(Ca)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Sn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ca),this.boundingSphere.expandByPoint(Ca)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ou.copy(this.boundingSphere),ou.applyMatrix4(s),e.ray.intersectsSphere(ou)!==!1&&(nf.copy(s).invert(),au.copy(e.ray).applyMatrix4(nf),!(this.boundingBox!==null&&au.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,au)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Tt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===pu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ve("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Qd.fromBufferAttribute(s.attributes.skinIndex,e),ef.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Zr.copy(t),t.set(0,0,0,0)):(Zr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Zr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=ef.getComponent(r);if(o!==0){let a=Qd.getComponent(r);tf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Bg.copy(Zr).applyMatrix4(tf),o)}}return t.isVector4&&(t.w=Zr.w),t.applyMatrix4(this.bindMatrixInverse)}},fr=class extends mt{constructor(){super(),this.isBone=!0,this.type="Bone"}},pr=class extends Kt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Gt,u=Gt,d,f){super(null,o,a,l,c,u,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sf=new De,kg=new De,uo=class i{constructor(e=[],t=[]){this.uuid=hi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ve("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:kg;sf.multiplyMatrices(a,t[r]),sf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new pr(t,e,e,Gn,Dn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Ve("Skeleton: No bone found with UUID:",r),o=new fr),this.bones.push(o),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},xn=class extends Wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},js=new De,rf=new De,Ia=[],of=new Xt,zg=new De,Kr=new Ye,Jr=new Sn,Tn=class extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,js),of.copy(e.boundingBox).applyMatrix4(js),this.boundingBox.union(of)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,js),Jr.copy(e.boundingSphere).applyMatrix4(js),this.boundingSphere.union(Jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),e.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),rf.multiplyMatrices(n,js),Kr.matrixWorld=rf,Kr.raycast(e,Ia);for(let o=0,a=Ia.length;o<a;o++){let l=Ia[o];l.instanceId=r,l.object=this,t.push(l)}Ia.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pr(new Float32Array(s*this.count),s,this.count,Tl,Dn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ys=new Sn,Gg=new Ue(.5,.5),Pa=new L,Qi=class{constructor(e=new Pn,t=new Pn,n=new Pn,s=new Pn,r=new Pn,o=new Pn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],f=r[6],h=r[7],p=r[8],_=r[9],m=r[10],g=r[11],y=r[12],M=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-o,h-u,g-p,T-y).normalize(),s[1].setComponents(c+o,h+u,g+p,T+y).normalize(),s[2].setComponents(c+a,h+d,g+_,T+M).normalize(),s[3].setComponents(c-a,h-d,g-_,T-M).normalize(),n)s[4].setComponents(l,f,m,v).normalize(),s[5].setComponents(c-l,h-f,g-m,T-v).normalize();else if(s[4].setComponents(c-l,h-f,g-m,T-v).normalize(),t===Bn)s[5].setComponents(c+l,h+f,g+m,T+v).normalize();else if(t===rr)s[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){ys.center.set(0,0,0);let t=Gg.distanceTo(e.center);return ys.radius=.7071067811865476+t,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Pa.x=s.normal.x>0?e.max.x:e.min.x,Pa.y=s.normal.y>0?e.max.y:e.min.y,Pa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},af=new De,Ja=class i{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];af.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qi),n[s].setFromProjectionMatrix(af,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var mr=class extends wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$a=new L,ja=new L,lf=new De,$r=new Nn,La=new Sn,lu=new L,cf=new L,Ts=class extends mt{constructor(e=new gt,t=new mr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)$a.fromBufferAttribute(t,s-1),ja.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=$a.distanceTo(ja);e.setAttribute("lineDistance",new Ke(n,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(s),La.radius+=r,e.ray.intersectsSphere(La)===!1)return;lf.copy(s).invert(),$r.copy(e.ray).applyMatrix4(lf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let h=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=h,m=p-1;_<m;_+=c){let g=u.getX(_),y=u.getX(_+1),M=Na(this,e,$r,l,g,y,_);M&&t.push(M)}if(this.isLineLoop){let _=u.getX(p-1),m=u.getX(h),g=Na(this,e,$r,l,_,m,p-1);g&&t.push(g)}}else{let h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=h,m=p-1;_<m;_+=c){let g=Na(this,e,$r,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=Na(this,e,$r,l,p-1,h,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Na(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if($a.fromBufferAttribute(a,s),ja.fromBufferAttribute(a,r),t.distanceSqToSegment($a,ja,lu,cf)>n)return;lu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(lu);if(!(c<e.near||c>e.far))return{distance:c,point:cf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var uf=new L,hf=new L,ho=class extends Ts{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)uf.fromBufferAttribute(t,s),hf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+uf.distanceTo(hf);e.setAttribute("lineDistance",new Ke(n,1))}else Ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},fo=class extends Ts{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},gr=class extends wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},df=new De,yu=new Nn,Da=new Sn,Ua=new L,As=class extends mt{constructor(e=new gt,t=new gr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(s),Da.radius+=r,e.ray.intersectsSphere(Da)===!1)return;df.copy(s).invert(),yu.copy(e.ray).applyMatrix4(df);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let p=f,_=h;p<_;p++){let m=c.getX(p);Ua.fromBufferAttribute(d,m),ff(Ua,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),h=Math.min(d.count,o.start+o.count);for(let p=f,_=h;p<_;p++)Ua.fromBufferAttribute(d,p),ff(Ua,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ff(i,e,t,n,s,r,o){let a=yu.distanceSqToPoint(i);if(a<t){let l=new L;yu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var po=class extends Kt{constructor(e=[],t=Is,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_n=class extends Kt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ti=class extends Kt{constructor(e,t,n=ei,s,r,o,a=Gt,l=Gt,c,u=wi,d=1){if(u!==wi&&u!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},mo=class extends Ti{constructor(e,t=ei,n=Is,s,r,o=Gt,a=Gt,l,c=wi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},go=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},je=class i extends gt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],f=0,h=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(d,2));function p(_,m,g,y,M,v,T,S,x,b,E){let P=v/x,O=T/b,D=v/2,H=T/2,U=S/2,B=x+1,K=b+1,q=0,ee=0,J=new L;for(let se=0;se<K;se++){let F=se*O-H;for(let j=0;j<B;j++){let Z=j*P-D;J[_]=Z*y,J[m]=F*M,J[g]=U,c.push(J.x,J.y,J.z),J[_]=0,J[m]=0,J[g]=S>0?1:-1,u.push(J.x,J.y,J.z),d.push(j/x),d.push(1-se/b),q+=1}}for(let se=0;se<b;se++)for(let F=0;F<x;F++){let j=f+F+B*se,Z=f+F+B*(se+1),z=f+(F+1)+B*(se+1),R=f+(F+1)+B*se;l.push(j,Z,R),l.push(Z,z,R),ee+=6}a.addGroup(h,ee,E),h+=ee,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var yn=class i extends gt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],f=[],h=[],p=0,_=[],m=n/2,g=0;y(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(h,2));function y(){let v=new L,T=new L,S=0,x=(t-e)/n;for(let b=0;b<=r;b++){let E=[],P=b/r,O=P*(t-e)+e;for(let D=0;D<=s;D++){let H=D/s,U=H*l+a,B=Math.sin(U),K=Math.cos(U);T.x=O*B,T.y=-P*n+m,T.z=O*K,d.push(T.x,T.y,T.z),v.set(B,x,K).normalize(),f.push(v.x,v.y,v.z),h.push(H,1-P),E.push(p++)}_.push(E)}for(let b=0;b<s;b++)for(let E=0;E<r;E++){let P=_[E][b],O=_[E+1][b],D=_[E+1][b+1],H=_[E][b+1];(e>0||E!==0)&&(u.push(P,O,H),S+=3),(t>0||E!==r-1)&&(u.push(O,D,H),S+=3)}c.addGroup(g,S,0),g+=S}function M(v){let T=p,S=new Ue,x=new L,b=0,E=v===!0?e:t,P=v===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,m*P,0),f.push(0,P,0),h.push(.5,.5),p++;let O=p;for(let D=0;D<=s;D++){let U=D/s*l+a,B=Math.cos(U),K=Math.sin(U);x.x=E*K,x.y=m*P,x.z=E*B,d.push(x.x,x.y,x.z),f.push(0,P,0),S.x=B*.5+.5,S.y=K*.5*P+.5,h.push(S.x,S.y),p++}for(let D=0;D<s;D++){let H=T+D,U=O+D;v===!0?u.push(U,U+1,H):u.push(U+1,U,H),b+=3}c.addGroup(g,b,v===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xo=class i extends yn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ve("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,h=(o-u)/f;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ue:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],o=[],a=new L,l=new De;for(let h=0;h<=e;h++){let p=h/e;s[h]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ot(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(l.makeRotationAxis(a,p))}o[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(ot(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(h=-h);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],h*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},_o=class extends kn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*u-h*d+this.aX,c=f*d+h*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Qa=class extends _o{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function th(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+d)+(l-a)/d;f*=u,h*=u,s(o,a,f,h)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var pf=new L,mf=new L,cu=new th,uu=new th,hu=new th,xr=class extends kn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(mf.subVectors(s[0],s[1]).add(s[0]),c=mf);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(pf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=pf),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),h),_=Math.pow(d.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(u),h);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),cu.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,p,_,m),uu.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,p,_,m),hu.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(cu.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),uu.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),hu.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set(cu.calc(l),uu.calc(l),hu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Vg(i,e){let t=1-i;return t*t*e}function Hg(i,e){return 2*(1-i)*i*e}function Wg(i,e){return i*i*e}function to(i,e,t,n){return Vg(i,e)+Hg(i,t)+Wg(i,n)}function Xg(i,e){let t=1-i;return t*t*t*e}function qg(i,e){let t=1-i;return 3*t*t*i*e}function Yg(i,e){return 3*(1-i)*i*i*e}function Zg(i,e){return i*i*i*e}function no(i,e,t,n,s){return Xg(i,e)+qg(i,t)+Yg(i,n)+Zg(i,s)}var el=class extends kn{constructor(e=new Ue,t=new Ue,n=new Ue,s=new Ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ue){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(no(e,s.x,r.x,o.x,a.x),no(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tl=class extends kn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(no(e,s.x,r.x,o.x,a.x),no(e,s.y,r.y,o.y,a.y),no(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nl=class extends kn{constructor(e=new Ue,t=new Ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},il=class extends kn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sl=class extends kn{constructor(e=new Ue,t=new Ue,n=new Ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ue){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(to(e,s.x,r.x,o.x),to(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends kn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(to(e,s.x,r.x,o.x),to(e,s.y,r.y,o.y),to(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rl=class extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ue){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(gf(a,l.x,c.x,u.x,d.x),gf(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ue().fromArray(s))}return this}},Kg=Object.freeze({__proto__:null,ArcCurve:Qa,CatmullRomCurve3:xr,CubicBezierCurve:el,CubicBezierCurve3:tl,EllipseCurve:_o,LineCurve:nl,LineCurve3:il,QuadraticBezierCurve:sl,QuadraticBezierCurve3:yo,SplineCurve:rl});var vo=class i extends gt{constructor(e=[new Ue(0,-.5),new Ue(.5,0),new Ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ot(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,d=new L,f=new Ue,h=new L,p=new L,_=new L,m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,h.x=g*1,h.y=-m,h.z=g*0,_.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,h.x=g*1,h.y=-m,h.z=g*0,p.copy(h),h.x+=_.x,h.y+=_.y,h.z+=_.z,h.normalize(),l.push(h.x,h.y,h.z),_.copy(p)}for(let y=0;y<=t;y++){let M=n+y*u*s,v=Math.sin(M),T=Math.cos(M);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*v,d.y=e[S].y,d.z=e[S].x*T,o.push(d.x,d.y,d.z),f.x=y/t,f.y=S/(e.length-1),a.push(f.x,f.y);let x=l[3*S+0]*v,b=l[3*S+1],E=l[3*S+0]*T;c.push(x,b,E)}}for(let y=0;y<t;y++)for(let M=0;M<e.length-1;M++){let v=M+y*e.length,T=v,S=v+e.length,x=v+e.length+1,b=v+1;r.push(T,S,b),r.push(x,b,S)}this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("uv",new Ke(a,2)),this.setAttribute("normal",new Ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Nt=class i extends gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,d=e/a,f=t/l,h=[],p=[],_=[],m=[];for(let g=0;g<u;g++){let y=g*f-o;for(let M=0;M<c;M++){let v=M*d-r;p.push(v,-y,0),_.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let M=y+c*g,v=y+c*(g+1),T=y+1+c*(g+1),S=y+1+c*g;h.push(M,v,S),h.push(v,T,S)}this.setIndex(h),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ai=class i extends gt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],d=e,f=(t-e)/s,h=new L,p=new Ue;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let g=r+m/n*o;h.x=d*Math.cos(g),h.y=d*Math.sin(g),l.push(h.x,h.y,h.z),c.push(0,0,1),p.x=(h.x/t+1)/2,p.y=(h.y/t+1)/2,u.push(p.x,p.y)}d+=f}for(let _=0;_<s;_++){let m=_*(n+1);for(let g=0;g<n;g++){let y=g+m,M=y,v=y+n+1,T=y+n+2,S=y+1;a.push(M,v,S),a.push(v,T,S)}}this.setIndex(a),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Mo=class i extends gt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new L,f=new L,h=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let y=[],M=g/n,v=o+M*a,T=e*Math.cos(v),S=Math.sqrt(e*e-T*T),x=0;g===0&&o===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let E=b/t,P=s+E*r;d.x=-S*Math.cos(P),d.y=T,d.z=S*Math.sin(P),p.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),m.push(E+x,1-M),y.push(c++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let M=u[g][y+1],v=u[g][y],T=u[g+1][y],S=u[g+1][y+1];(g!==0||o>0)&&h.push(M,v,S),(g!==n-1||l<Math.PI)&&h.push(v,T,S)}this.setIndex(h),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ei=class i extends gt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],d=[],f=new L,h=new L,p=new L;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let g=0;g<=s;g++){let y=g/s*r;h.x=(e+t*Math.cos(m))*Math.cos(y),h.y=(e+t*Math.cos(m))*Math.sin(y),h.z=t*Math.sin(m),c.push(h.x,h.y,h.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),p.subVectors(h,f).normalize(),u.push(p.x,p.y,p.z),d.push(g/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,y=(s+1)*(_-1)+m-1,M=(s+1)*(_-1)+m,v=(s+1)*_+m;l.push(g,y,v),l.push(y,M,v)}this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var bo=class i extends gt{constructor(e=new yo(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new Ue,u=new L,d=[],f=[],h=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(h,2));function _(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),y(),g()}function m(M){u=e.getPointAt(M/t,u);let v=o.normals[M],T=o.binormals[M];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,b=Math.sin(x),E=-Math.cos(x);l.x=E*v.x+b*T.x,l.y=E*v.y+b*T.y,l.z=E*v.z+b*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=t;M++)for(let v=1;v<=s;v++){let T=(s+1)*(M-1)+(v-1),S=(s+1)*M+(v-1),x=(s+1)*M+v,b=(s+1)*(M-1)+v;p.push(T,S,b),p.push(S,x,b)}}function y(){for(let M=0;M<=t;M++)for(let v=0;v<=s;v++)c.x=M/t,c.y=v/s,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Kg[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ns(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(xf(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(xf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function dn(i){let e={};for(let t=0;t<i.length;t++){let n=Ns(i[t]);for(let s in n)e[s]=n[s]}return e}function xf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Jg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function nh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var cp={clone:Ns,merge:dn},$g=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Et=class extends wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$g,this.fragmentShader=jg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=Jg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new De().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ol=class extends Et{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ft=class extends wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rc,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vn=class extends Ft{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var al=class extends wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ll=class extends wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ji(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function jr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Qg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function _f(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function e0(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ai=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cl=class extends ai{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gu,endingEnd:gu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case xu:r=e,a=2*t-n;break;case _u:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xu:o=e,l=2*n-t;break;case _u:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,g=-f*m+2*f*_-f*p,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,M=(-1-h)*m+(1.5+h)*_+.5*p,v=h*m-h*_;for(let T=0;T!==a;++T)r[T]=g*o[u+T]+y*o[c+T]+M*o[l+T]+v*o[d+T];return r}},ul=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),d=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*u;return r}},hl=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},dl=class extends ai{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(s-t),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let f=a*2,h=e-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=h*f+p*2,y=d[g],M=d[g+1],v=e*f+p*2,T=u[v],S=u[v+1],x=n0(n,t,y,T,s);r[p]=up(x,_,M,S,m)}return r}};function up(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function t0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function n0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=up(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=t0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var An=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ji(t,this.TimeBufferType),this.values=Ji(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ji(e.times,Array),values:Ji(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),jr(e.settings)&&(n.settings={inTangents:Ji(e.settings.inTangents,Array),outTangents:Ji(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ms:t=this.InterpolantFactoryMethodDiscrete;break;case bs:t=this.InterpolantFactoryMethodLinear;break;case Ba:t=this.InterpolantFactoryMethodSmooth;break;case mu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ve("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ms;case this.InterpolantFactoryMethodLinear:return bs;case this.InterpolantFactoryMethodSmooth:return Ba;case this.InterpolantFactoryMethodBezier:return mu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;jr(this.settings)&&(yf(this.settings.inTangents,e),yf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;jr(this.settings)&&(vf(this.settings.inTangents,e),vf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){$e("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&rg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ba,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,f=d-n,h=d+n;for(let p=0;p!==n;++p){let _=t[d+p];if(_!==t[f+p]||_!==t[h+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let h=0;h!==n;++h)t[f+h]=t[d+h]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,jr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function vf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=bs;var Ri=class extends An{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Ms;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};So.prototype.ValueTypeName="color";var Ci=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};Ci.prototype.ValueTypeName="number";var fl=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Zt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ii=class extends An{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new fl(this.times,this.values,this.getValueSize(),e)}};Ii.prototype.ValueTypeName="quaternion";Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends An{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Ms;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};es.prototype.ValueTypeName="vector";var wo=class{constructor(e="",t=-1,n=[],s=Kf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=hi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(s0(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(An.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Qg(l);l=_f(l,1,u),c=_f(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ci(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let d=u[1],f=s[d];f||(s[d]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function i0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ci;case"vector":case"vector2":case"vector3":case"vector4":return es;case"color":return So;case"quaternion":return Ii;case"bool":case"boolean":return Ri;case"string":return Pi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function s0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=i0(i.type);if(i.times===void 0){let n=[],s=[];e0(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),jr(i.settings)&&(t.settings={inTangents:Ji(i.settings.inTangents,Float32Array),outTangents:Ji(i.settings.outTangents,Float32Array)}),t}var ri={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Mf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Mf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Mf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var pl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let h=c[d],p=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hp=new pl,li=class{constructor(e){this.manager=e!==void 0?e:hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};li.DEFAULT_MATERIAL_NAME="__DEFAULT";var bi={},vu=class extends Error{constructor(e,t){super(e),this.response=t}},_r=class extends li{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ri.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(bi[e]!==void 0){bi[e].push({onLoad:t,onProgress:n,onError:s});return}bi[e]=[],bi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ve("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=bi[e],d=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),h=f?parseInt(f):0,p=h!==0,_=0,m=new ReadableStream({start(g){y();function y(){d.read().then(({done:M,value:v})=>{if(M)g.close();else{_+=v.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:h});for(let S=0,x=u.length;S<x;S++){let b=u[S];b.onProgress&&b.onProgress(T)}g.enqueue(v),y()}},M=>{g.error(M)})}}});return new Response(m)}else throw new vu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),f=d&&d[1]?d[1].toLowerCase():void 0,h=new TextDecoder(f);return c.arrayBuffer().then(p=>h.decode(p))}}}).then(c=>{ri.add(`file:${e}`,c);let u=bi[e];delete bi[e];for(let d=0,f=u.length;d<f;d++){let h=u[d];h.onLoad&&h.onLoad(c)}}).catch(c=>{let u=bi[e];if(u===void 0)throw this.manager.itemError(e),c;delete bi[e];for(let d=0,f=u.length;d<f;d++){let h=u[d];h.onError&&h.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Qs=new WeakMap,ml=class extends li{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ri.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Qs.get(o);d===void 0&&(d=[],Qs.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=or("img");function l(){u(),t&&t(this);let d=Qs.get(this)||[];for(let f=0;f<d.length;f++){let h=d[f];h.onLoad&&h.onLoad(this)}Qs.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),ri.remove(`image:${e}`);let f=Qs.get(this)||[];for(let h=0;h<f.length;h++){let p=f[h];p.onError&&p.onError(d)}Qs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ri.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var To=class extends li{constructor(e){super(e)}load(e,t,n,s){let r=new Kt,o=new ml(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Es=class extends mt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},yr=class extends Es{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},du=new De,bf=new L,Sf=new L,vr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;bf.setFromMatrixPosition(e.matrixWorld),t.position.copy(bf),Sf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){du.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(du,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===rr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(du)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fa=new L,Oa=new Zt,si=new L,Ao=class extends mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fa,Oa,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Oa,si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Fa,Oa,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fa,Oa,si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ki=new L,wf=new Ue,Tf=new Ue,zt=class extends Ao{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(Qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z)}getViewSize(e,t){return this.getViewBounds(e,wf,Tf),t.subVectors(Tf,wf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Mu=class extends vr{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ss*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Eo=class extends Es{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Mu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},bu=class extends vr{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0}},Ro=class extends Es{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new bu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Rs=class extends Ao{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Su=class extends vr{constructor(){super(new Rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Co=class extends Es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.shadow=new Su}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Li=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var fu=new WeakMap,Io=class extends li{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ve("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ve("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ri.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{fu.has(o)===!0?(s&&s(fu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ri.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),fu.set(l,c),ri.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ri.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var er=-90,tr=1,Mr=class extends mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zt(er,tr,e,t);s.layers=this.layers,this.add(s);let r=new zt(er,tr,e,t);r.layers=this.layers,this.add(r);let o=new zt(er,tr,e,t);o.layers=this.layers,this.add(o);let a=new zt(er,tr,e,t);a.layers=this.layers,this.add(a);let l=new zt(er,tr,e,t);l.layers=this.layers,this.add(l);let c=new zt(er,tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},gl=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ih="\\[\\]\\.:\\/",r0=new RegExp("["+ih+"]","g"),sh="[^"+ih+"]",o0="[^"+ih.replace("\\.","")+"]",a0=/((?:WC+[\/:])*)/.source.replace("WC",sh),l0=/(WCOD+)?/.source.replace("WCOD",o0),c0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),u0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),h0=new RegExp("^"+a0+l0+c0+u0+"$"),d0=["material","materials","bones","map"],wu=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(r0,"")}static parseTrackName(e){let t=h0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);d0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=wu;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rb=new Float32Array(1);var Af=new De,ts=class{constructor(e,t,n=0,s=1/0){this.ray=new Nn(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$e("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Af.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Af),this}intersectObject(e,t=!0,n=[]){return Tu(e,this,n,t),n.sort(Ef),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Tu(e[s],this,n,t);return n.sort(Ef),n}};function Ef(i,e){return i.distance-e.distance}function Tu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Tu(r[o],e,t,!0)}}var Au=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function rh(i,e,t,n){let s=f0(n);switch(t){case Hu:return i*e;case Tl:return i*e/s.components*s.byteLength;case Al:return i*e/s.components*s.byteLength;case ns:return i*e*2/s.components*s.byteLength;case El:return i*e*2/s.components*s.byteLength;case Wu:return i*e*3/s.components*s.byteLength;case Gn:return i*e*4/s.components*s.byteLength;case Rl:return i*e*4/s.components*s.byteLength;case Do:case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:case Ll:return Math.max(i,16)*Math.max(e,8)/4;case Cl:case Pl:return Math.max(i,8)*Math.max(e,8)/2;case Nl:case Dl:case Fl:case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ul:case Bo:case Bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case jl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ql:case ec:case tc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case nc:case ic:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ko:case sc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function f0(i){switch(i){case En:case ku:return{byteLength:1,components:1};case Er:case zu:case ti:return{byteLength:2,components:1};case Sl:case wl:return{byteLength:2,components:4};case ei:case bl:case Dn:return{byteLength:4,components:1};case Gu:case Vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Np(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function m0(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,u);else{d.sort((h,p)=>h.start-p.start);let f=0;for(let h=1;h<d.length;h++){let p=d[f],_=d[h];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,d[f]=_)}d.length=f+1;for(let h=0,p=d.length;h<p;h++){let _=d[h];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var g0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,x0=`#ifdef USE_ALPHAHASH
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
#endif`,_0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,y0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,b0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,S0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w0=`#ifdef USE_BATCHING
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
#endif`,T0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C0=`#ifdef USE_IRIDESCENCE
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
#endif`,I0=`#ifdef USE_BUMPMAP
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,k0=`#define PI 3.141592653589793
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
} // validated`,z0=`vec3 transformedNormal = objectNormal;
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
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,X0="gl_FragColor = linearToOutputTexel( gl_FragColor );",q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Y0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ex=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ix=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rx=`varying vec3 vViewPosition;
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
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,ax=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,lx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ux=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dx=`PhysicalMaterial material;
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
#endif`,fx=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,px=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,mx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,gx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,_x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tx=`#if defined( USE_POINTS_UV )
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
#endif`,Ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ex=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Px=`#ifdef USE_MORPHTARGETS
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
#endif`,Lx=`#ifdef USE_MORPHTARGETS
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
vec3 nonPerturbedNormal = normal;`,Dx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ux=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ox=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bx=`#ifdef USE_NORMALMAP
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
#endif`,kx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yx=`#ifdef DITHERING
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
#endif`,Jx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,jx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e_=`float getShadowMask() {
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
}`,t_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n_=`#ifdef USE_SKINNING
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
#endif`,i_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s_=`#ifdef USE_SKINNING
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
#endif`,r_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c_=`#ifdef USE_TRANSMISSION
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
#endif`,u_=`#ifdef USE_TRANSMISSION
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
#endif`,h_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,m_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g_=`uniform sampler2D t2D;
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
}`,x_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,__=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M_=`#include <common>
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
}`,b_=`#if DEPTH_PACKING == 3200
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
}`,S_=`#define DISTANCE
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
}`,w_=`#define DISTANCE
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
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E_=`uniform float scale;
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
}`,R_=`uniform vec3 diffuse;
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
}`,C_=`#include <common>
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
}`,I_=`uniform vec3 diffuse;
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
}`,P_=`#define LAMBERT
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
}`,L_=`#define LAMBERT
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
}`,N_=`#define MATCAP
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
}`,D_=`#define MATCAP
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
}`,U_=`#define NORMAL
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
}`,F_=`#define NORMAL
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
}`,O_=`#define PHONG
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
}`,B_=`#define PHONG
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
}`,k_=`#define STANDARD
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
}`,z_=`#define STANDARD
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
}`,G_=`#define TOON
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
}`,V_=`#define TOON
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
}`,H_=`uniform float size;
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
}`,W_=`uniform vec3 diffuse;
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
}`,X_=`#include <common>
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
}`,q_=`uniform vec3 color;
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
}`,Y_=`uniform float rotation;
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
}`,Z_=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:g0,alphahash_pars_fragment:x0,alphamap_fragment:_0,alphamap_pars_fragment:y0,alphatest_fragment:v0,alphatest_pars_fragment:M0,aomap_fragment:b0,aomap_pars_fragment:S0,batching_pars_vertex:w0,batching_vertex:T0,begin_vertex:A0,beginnormal_vertex:E0,bsdfs:R0,iridescence_fragment:C0,bumpmap_pars_fragment:I0,clipping_planes_fragment:P0,clipping_planes_pars_fragment:L0,clipping_planes_pars_vertex:N0,clipping_planes_vertex:D0,color_fragment:U0,color_pars_fragment:F0,color_pars_vertex:O0,color_vertex:B0,common:k0,defaultnormal_vertex:z0,displacementmap_pars_vertex:G0,displacementmap_vertex:V0,emissivemap_fragment:H0,emissivemap_pars_fragment:W0,colorspace_fragment:X0,colorspace_pars_fragment:q0,envmap_fragment:Y0,envmap_common_pars_fragment:Z0,envmap_pars_fragment:K0,envmap_pars_vertex:J0,envmap_physical_pars_fragment:ax,envmap_vertex:$0,fog_vertex:j0,fog_pars_vertex:Q0,fog_fragment:ex,fog_pars_fragment:tx,gradientmap_pars_fragment:nx,lightmap_pars_fragment:ix,lights_lambert_fragment:sx,lights_lambert_pars_fragment:rx,lights_pars_begin:ox,lights_toon_fragment:lx,lights_toon_pars_fragment:cx,lights_phong_fragment:ux,lights_phong_pars_fragment:hx,lights_physical_fragment:dx,lights_physical_pars_fragment:fx,lights_fragment_begin:px,lights_fragment_maps:mx,lights_fragment_end:gx,lightprobes_pars_fragment:xx,logdepthbuf_fragment:_x,logdepthbuf_pars_fragment:yx,logdepthbuf_pars_vertex:vx,logdepthbuf_vertex:Mx,map_fragment:bx,map_pars_fragment:Sx,map_particle_fragment:wx,map_particle_pars_fragment:Tx,metalnessmap_fragment:Ax,metalnessmap_pars_fragment:Ex,morphinstance_vertex:Rx,morphcolor_vertex:Cx,morphnormal_vertex:Ix,morphtarget_pars_vertex:Px,morphtarget_vertex:Lx,normal_fragment_begin:Nx,normal_fragment_maps:Dx,normal_pars_fragment:Ux,normal_pars_vertex:Fx,normal_vertex:Ox,normalmap_pars_fragment:Bx,clearcoat_normal_fragment_begin:kx,clearcoat_normal_fragment_maps:zx,clearcoat_pars_fragment:Gx,iridescence_pars_fragment:Vx,opaque_fragment:Hx,packing:Wx,premultiplied_alpha_fragment:Xx,project_vertex:qx,dithering_fragment:Yx,dithering_pars_fragment:Zx,roughnessmap_fragment:Kx,roughnessmap_pars_fragment:Jx,shadowmap_pars_fragment:$x,shadowmap_pars_vertex:jx,shadowmap_vertex:Qx,shadowmask_pars_fragment:e_,skinbase_vertex:t_,skinning_pars_vertex:n_,skinning_vertex:i_,skinnormal_vertex:s_,specularmap_fragment:r_,specularmap_pars_fragment:o_,tonemapping_fragment:a_,tonemapping_pars_fragment:l_,transmission_fragment:c_,transmission_pars_fragment:u_,uv_pars_fragment:h_,uv_pars_vertex:d_,uv_vertex:f_,worldpos_vertex:p_,background_vert:m_,background_frag:g_,backgroundCube_vert:x_,backgroundCube_frag:__,cube_vert:y_,cube_frag:v_,depth_vert:M_,depth_frag:b_,distance_vert:S_,distance_frag:w_,equirect_vert:T_,equirect_frag:A_,linedashed_vert:E_,linedashed_frag:R_,meshbasic_vert:C_,meshbasic_frag:I_,meshlambert_vert:P_,meshlambert_frag:L_,meshmatcap_vert:N_,meshmatcap_frag:D_,meshnormal_vert:U_,meshnormal_frag:F_,meshphong_vert:O_,meshphong_frag:B_,meshphysical_vert:k_,meshphysical_frag:z_,meshtoon_vert:G_,meshtoon_frag:V_,points_vert:H_,points_frag:W_,shadow_vert:X_,shadow_frag:q_,sprite_vert:Y_,sprite_frag:Z_},Ce={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},fi={basic:{uniforms:dn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:dn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:dn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:dn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:dn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Ne(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:dn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:dn([Ce.points,Ce.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:dn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:dn([Ce.common,Ce.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:dn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:dn([Ce.sprite,Ce.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:dn([Ce.common,Ce.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:dn([Ce.lights,Ce.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};fi.physical={uniforms:dn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var lc={r:0,b:0,g:0},K_=new De,Dp=new nt;Dp.set(-1,0,0,0,1,0,0,0,1);function J_(i,e,t,n,s,r){let o=new Ne(0),a=s===!0?0:1,l,c,u=null,d=0,f=null;function h(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let v=y.backgroundBlurriness>0;M=e.get(M,v)}return M}function p(y){let M=!1,v=h(y);v===null?m(o,a):v&&v.isColor&&(m(v,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,M){let v=h(M);v&&v.isCubeTexture?(c===void 0&&(c=new Ye(new je(1,1,1),new Et({name:"BackgroundCubeMaterial",uniforms:Ns(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(K_.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Dp),c.material.toneMapped=lt.getTransfer(v.colorSpace)!==wt,(u!==v||d!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ye(new Nt(2,2),new Et({name:"BackgroundMaterial",uniforms:Ns(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=lt.getTransfer(v.colorSpace)!==wt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,M){y.getRGB(lc,nh(i)),t.buffers.color.setClear(lc.r,lc.g,lc.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:_,dispose:g}}function $_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(O,D,H,U,B){let K=!1,q=d(O,U,H,D);r!==q&&(r=q,c(r.object)),K=h(O,U,H,B),K&&p(O,U,H,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,v(O,D,H,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function u(O){return i.deleteVertexArray(O)}function d(O,D,H,U){let B=U.wireframe===!0,K=n[D.id];K===void 0&&(K={},n[D.id]=K);let q=O.isInstancedMesh===!0?O.id:0,ee=K[q];ee===void 0&&(ee={},K[q]=ee);let J=ee[H.id];J===void 0&&(J={},ee[H.id]=J);let se=J[B];return se===void 0&&(se=f(l()),J[B]=se),se}function f(O){let D=[],H=[],U=[];for(let B=0;B<t;B++)D[B]=0,H[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:H,attributeDivisors:U,object:O,attributes:{},index:null}}function h(O,D,H,U){let B=r.attributes,K=D.attributes,q=0,ee=H.getAttributes();for(let J in ee)if(ee[J].location>=0){let F=B[J],j=K[J];if(j===void 0&&(J==="instanceMatrix"&&O.instanceMatrix&&(j=O.instanceMatrix),J==="instanceColor"&&O.instanceColor&&(j=O.instanceColor)),F===void 0||F.attribute!==j||j&&F.data!==j.data)return!0;q++}return r.attributesNum!==q||r.index!==U}function p(O,D,H,U){let B={},K=D.attributes,q=0,ee=H.getAttributes();for(let J in ee)if(ee[J].location>=0){let F=K[J];F===void 0&&(J==="instanceMatrix"&&O.instanceMatrix&&(F=O.instanceMatrix),J==="instanceColor"&&O.instanceColor&&(F=O.instanceColor));let j={};j.attribute=F,F&&F.data&&(j.data=F.data),B[J]=j,q++}r.attributes=B,r.attributesNum=q,r.index=U}function _(){let O=r.newAttributes;for(let D=0,H=O.length;D<H;D++)O[D]=0}function m(O){g(O,0)}function g(O,D){let H=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;H[O]=1,U[O]===0&&(i.enableVertexAttribArray(O),U[O]=1),B[O]!==D&&(i.vertexAttribDivisor(O,D),B[O]=D)}function y(){let O=r.newAttributes,D=r.enabledAttributes;for(let H=0,U=D.length;H<U;H++)D[H]!==O[H]&&(i.disableVertexAttribArray(H),D[H]=0)}function M(O,D,H,U,B,K,q){q===!0?i.vertexAttribIPointer(O,D,H,B,K):i.vertexAttribPointer(O,D,H,U,B,K)}function v(O,D,H,U){_();let B=U.attributes,K=H.getAttributes(),q=D.defaultAttributeValues;for(let ee in K){let J=K[ee];if(J.location>=0){let se=B[ee];if(se===void 0&&(ee==="instanceMatrix"&&O.instanceMatrix&&(se=O.instanceMatrix),ee==="instanceColor"&&O.instanceColor&&(se=O.instanceColor)),se!==void 0){let F=se.normalized,j=se.itemSize,Z=e.get(se);if(Z===void 0)continue;let z=Z.buffer,R=Z.type,G=Z.bytesPerElement,Q=R===i.INT||R===i.UNSIGNED_INT||se.gpuType===bl;if(se.isInterleavedBufferAttribute){let te=se.data,oe=te.isInterleavedBuffer===!0?te.stride:te.itemSize,me=se.offset;if(te.isInstancedInterleavedBuffer||te.isInstancedBufferAttribute){for(let de=0;de<J.locationSize;de++)g(J.location+de,te.meshPerAttribute);O.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let de=0;de<J.locationSize;de++)m(J.location+de);i.bindBuffer(i.ARRAY_BUFFER,z);for(let de=0;de<J.locationSize;de++)M(J.location+de,j/J.locationSize,R,F,oe*G,(me+j/J.locationSize*de)*G,Q)}else{if(se.isInstancedBufferAttribute){for(let te=0;te<J.locationSize;te++)g(J.location+te,se.meshPerAttribute);O.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let te=0;te<J.locationSize;te++)m(J.location+te);i.bindBuffer(i.ARRAY_BUFFER,z);for(let te=0;te<J.locationSize;te++)M(J.location+te,j/J.locationSize,R,F,j*G,j/J.locationSize*te*G,Q)}}else if(q!==void 0){let F=q[ee];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(J.location,F);break;case 3:i.vertexAttrib3fv(J.location,F);break;case 4:i.vertexAttrib4fv(J.location,F);break;default:i.vertexAttrib1fv(J.location,F)}}}}y()}function T(){E();for(let O in n){let D=n[O];for(let H in D){let U=D[H];for(let B in U){let K=U[B];for(let q in K)u(K[q].object),delete K[q];delete U[B]}}delete n[O]}}function S(O){if(n[O.id]===void 0)return;let D=n[O.id];for(let H in D){let U=D[H];for(let B in U){let K=U[B];for(let q in K)u(K[q].object),delete K[q];delete U[B]}}delete n[O.id]}function x(O){for(let D in n){let H=n[D];for(let U in H){let B=H[U];if(B[O.id]===void 0)continue;let K=B[O.id];for(let q in K)u(K[q].object),delete K[q];delete B[O.id]}}}function b(O){for(let D in n){let H=n[D],U=O.isInstancedMesh===!0?O.id:0,B=H[U];if(B!==void 0){for(let K in B){let q=B[K];for(let ee in q)u(q[ee].object),delete q[ee];delete B[K]}delete H[U],Object.keys(H).length===0&&delete n[D]}}}function E(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function j_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let h=0;h<u;h++)f+=c[h];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Q_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Gn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==En&&x!==Dn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ve("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,maxSamples:T,samples:S}}function ey(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Pn,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||n!==0||s;return s=f,n=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){let p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,M=y*4,v=g.clippingState||null;l.value=v,v=u(p,f,M,h);for(let T=0;T!==M;++T)v[T]=t[T];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,h,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=h+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,v=h;M!==_;++M,v+=4)o.copy(d[M]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Ho=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new po(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new je(5,5,5),r=new Et({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:jn});r.uniforms.tEquirect.value=t;let o=new Ye(s,r),a=t.minFilter;return t.minFilter===zn&&(t.minFilter=Yt),new Mr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},dp=256,ty=3,ny=20,Up=256,Fp=16,iy=3,sy=new L,ry=new Ne,uc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Mr(1,10,null),this._boxMesh=new Ye(new je(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=sy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(ry));let m=new Mr(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dp,ju(e))}_fromTexture(e,t){e.mapping===Is||e.mapping===Tr?this._setSize(e.image.length===0?dp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=fp(e,!1,!1),n=Math.log2(e)-ty;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Is||e.mapping===Tr?(this._cubemapMaterial===null&&(this._cubemapMaterial=mp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=oy(),this._integrationMaterial=ay());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Fp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-iy)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Up*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ly());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function fp(i,e,t){return new Ho(i,{minFilter:zn,generateMipmaps:e,type:ti,colorSpace:gn,depthBuffer:t})}function Wo(i,e,t){return new Et({name:i,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:on,blending:jn,depthTest:!1,depthWrite:!1})}function oy(){return Wo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Up}u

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
	`)}function ay(){return Wo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fp}},`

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
	`)}function ly(){return Wo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ny}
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
	`)}function pp(){return Wo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mp(){return Wo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function cy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,h=!1){return f==null?null:h?o(f):r(f)}function r(f){if(f&&f.isTexture){let h=f.mapping;if(h===yl||h===vl)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new Ho(p.height);return _.fromEquirectangularTexture(i,f),e.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,p=h===yl||h===vl,_=h===Is||h===Tr;if(p||_){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new uc(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new uc(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,h){return h===yl?f.mapping=Is:h===vl&&(f.mapping=Tr),f}function l(f){let h=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&h++;return h===p}function c(f){let h=f.target;h.removeEventListener("dispose",c);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(f){let h=f.target;h.removeEventListener("dispose",u);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function uy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&vs("WebGLRenderer: "+n+" extension not supported."),s}}}function hy(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=_!==null?_.array.length:m.array.length/3-1,M=m.count>=65535?lo:ao,v=new M(Math.ceil(y/3)*6,1),T=v.array;if(_!==null){let x=_.array;g=_.version;for(let b=0,E=0;b<y;b+=3){let P=x[b+0],O=x[b+1],D=x[b+2];T[E++]=P,T[E++]=O,T[E++]=O,T[E++]=D,T[E++]=D,T[E++]=P}}else{g=m.version;for(let x=0,b=0;x<y;x+=3){let E=x+0,P=x+1,O=x+2;T[b++]=E,T[b++]=P,T[b++]=P,T[b++]=O,T[b++]=O,T[b++]=E}}v.version=g;let S=r.get(p);S&&e.remove(S),r.set(p,v)}function f(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return r.get(p)}function h(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:f,dispose:h}}function dy(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,h){h!==0&&(i.drawElementsInstanced(n,f,r,d*o,h),t.update(f,n,h))}function u(d,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,h);let _=0;for(let m=0;m<h;m++)_+=f[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function fy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:$e("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function py(i,e,t){let n=new WeakMap,s=new Tt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==d){let E=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let h=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;h===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let v=a.attributes.position.count*M,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*T*4*d),x=new ro(S,v,T,d);x.type=Dn,x.needsUpdate=!0;let b=M*4;for(let P=0;P<d;P++){let O=m[P],D=g[P],H=y[P],U=v*T*4*P;for(let B=0;B<O.count;B++){let K=B*b;h===!0&&(s.fromBufferAttribute(O,B),S[U+K+0]=s.x,S[U+K+1]=s.y,S[U+K+2]=s.z,S[U+K+3]=0),p===!0&&(s.fromBufferAttribute(D,B),S[U+K+4]=s.x,S[U+K+5]=s.y,S[U+K+6]=s.z,S[U+K+7]=0),_===!0&&(s.fromBufferAttribute(H,B),S[U+K+8]=s.x,S[U+K+9]=s.y,S[U+K+10]=s.z,S[U+K+11]=H.itemSize===4?s.w:1)}}f={count:d,texture:x,size:new Ue(v,T)},n.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let h=0;for(let _=0;_<c.length;_++)h+=c[_];let p=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function my(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,d=c.geometry,f=e.get(c,d);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var gy={[Pu]:"LINEAR_TONE_MAPPING",[Lu]:"REINHARD_TONE_MAPPING",[Nu]:"CINEON_TONE_MAPPING",[Du]:"ACES_FILMIC_TONE_MAPPING",[Fu]:"AGX_TONE_MAPPING",[Ou]:"NEUTRAL_TONE_MAPPING",[Uu]:"CUSTOM_TONE_MAPPING"};function xy(i,e,t,n,s,r){let o=new Ln(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new gt;u.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let d=new ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ye(u,d),h=new Rs(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,y=null,M=[],v=!1;this.setSize=function(T,S){o.setSize(T,S),a!==null&&a.setSize(T,S),l!==null&&l.setSize(T,S);for(let x=0;x<M.length;x++){let b=M[x];b.setSize&&b.setSize(T,S)}},this.setEffects=function(T){M=T,v=M.length>0&&M[0].isRenderPass===!0;let S=o.width,x=o.height;M.length>0&&a===null&&(a=new Ln(S,x,{type:ti,depthBuffer:!1,stencilBuffer:!1}),l=new Ln(S,x,{type:ti,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(E=>E.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new Ti(S,x),r===!0&&(c.format=Ni,c.type=Ls)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let E=0;E<M.length;E++){let P=M[E];P.setSize&&P.setSize(S,x),b&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(T,S){if(m||T.toneMapping===ui&&M.length===0)return!1;if(y=S,S!==null){let x=S.width,b=S.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return v===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=ui,!0},this.hasRenderPass=function(){return v},this.end=function(T,S){T.toneMapping=g,m=!0;let x=o,b=a;for(let E=0;E<M.length;E++){let P=M[E];P.enabled!==!1&&(P.render(T,b,x,S),P.needsSwap!==!1&&(x=b,b=b===a?l:a))}if(p!==T.outputColorSpace||_!==T.toneMapping){p=T.outputColorSpace,_=T.toneMapping,d.defines={},lt.getTransfer(p)===wt&&(d.defines.SRGB_TRANSFER="");let E=gy[_];E&&(d.defines[E]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(y),T.render(f,h),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Op=new Kt,Bp=new Ti(1,1),kp=new mo(1),zp=new ro,Gp=new Ka,Vp=new po,gp=[],xp=[],_p=new Float32Array(16),yp=new Float32Array(9),vp=new Float32Array(4);function Ir(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=gp[s];if(r===void 0&&(r=new Float32Array(s),gp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function dc(i,e){let t=xp[e];t===void 0&&(t=new Int32Array(e),xp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function _y(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function by(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;vp.set(n),i.uniformMatrix2fv(this.addr,!1,vp),$t(t,n)}}function Sy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;yp.set(n),i.uniformMatrix3fv(this.addr,!1,yp),$t(t,n)}}function wy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;_p.set(n),i.uniformMatrix4fv(this.addr,!1,_p),$t(t,n)}}function Ty(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function Ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function Cy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function Py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function Ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function fc(i){return i.version===0&&(i.compareFunction=Zu,i.needsUpdate=!0),i}function Ny(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=fc(Bp):r=Op,t.setTexture2D(e||r,s)}function Dy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gp,s)}function Uy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=fc(kp):r=Vp,t.setTextureCube(e||r,s)}function Fy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zp,s)}function Oy(i){switch(i){case 5126:return _y;case 35664:return yy;case 35665:return vy;case 35666:return My;case 35674:return by;case 35675:return Sy;case 35676:return wy;case 5124:case 35670:return Ty;case 35667:case 35671:return Ay;case 35668:case 35672:return Ey;case 35669:case 35673:return Ry;case 5125:return Cy;case 36294:return Iy;case 36295:return Py;case 36296:return Ly;case 35678:case 36198:case 36298:case 36306:case 35682:return Ny;case 35679:case 36299:case 36307:return Dy;case 35680:case 36300:case 36308:case 36293:return Uy;case 36289:case 36303:case 36311:case 36292:return Fy}}function By(i,e){i.uniform1fv(this.addr,e)}function ky(i,e){let t=Ir(e,this.size,2);i.uniform2fv(this.addr,t)}function zy(i,e){let t=Ir(e,this.size,3);i.uniform3fv(this.addr,t)}function Gy(i,e){let t=Ir(e,this.size,4);i.uniform4fv(this.addr,t)}function Vy(i,e){let t=Ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Hy(i,e){let t=Ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Wy(i,e){let t=Ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Xy(i,e){i.uniform1iv(this.addr,e)}function qy(i,e){i.uniform2iv(this.addr,e)}function Yy(i,e){i.uniform3iv(this.addr,e)}function Zy(i,e){i.uniform4iv(this.addr,e)}function Ky(i,e){i.uniform1uiv(this.addr,e)}function Jy(i,e){i.uniform2uiv(this.addr,e)}function $y(i,e){i.uniform3uiv(this.addr,e)}function jy(i,e){i.uniform4uiv(this.addr,e)}function Qy(i,e,t){let n=this.cache,s=e.length,r=dc(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=fc(Bp):o=Op;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function ev(i,e,t){let n=this.cache,s=e.length,r=dc(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Gp,r[o])}function tv(i,e,t){let n=this.cache,s=e.length,r=dc(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=fc(kp):o=Vp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function nv(i,e,t){let n=this.cache,s=e.length,r=dc(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||zp,r[o])}function iv(i){switch(i){case 5126:return By;case 35664:return ky;case 35665:return zy;case 35666:return Gy;case 35674:return Vy;case 35675:return Hy;case 35676:return Wy;case 5124:case 35670:return Xy;case 35667:case 35671:return qy;case 35668:case 35672:return Yy;case 35669:case 35673:return Zy;case 5125:return Ky;case 36294:return Jy;case 36295:return $y;case 36296:return jy;case 35678:case 36198:case 36298:case 36306:case 35682:return Qy;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return tv;case 36289:case 36303:case 36311:case 36292:return nv}}var lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Oy(t.type)}},ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=iv(t.type)}},uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},oh=/(\w+)(\])?(\[|\.)?/g;function Mp(i,e){i.seq.push(e),i.map[e.id]=e}function sv(i,e,t){let n=i.name,s=n.length;for(oh.lastIndex=0;;){let r=oh.exec(n),o=oh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Mp(t,c===void 0?new lh(a,i,e):new ch(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new uh(a),Mp(t,d)),t=d}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);sv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function bp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var rv=37297,ov=0;function av(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Sp=new nt;function lv(i){lt._getMatrix(Sp,lt.workingColorSpace,i);let e=`mat3( ${Sp.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case io:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function wp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+av(i.getShaderSource(e),a)}else return r}function cv(i,e){let t=lv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var uv={[Pu]:"Linear",[Lu]:"Reinhard",[Nu]:"Cineon",[Du]:"ACESFilmic",[Fu]:"AgX",[Ou]:"Neutral",[Uu]:"Custom"};function hv(i,e){let t=uv[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var cc=new L;function dv(){lt.getLuminanceCoefficients(cc);let i=cc.x.toFixed(4),e=cc.y.toFixed(4),t=cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vo).join(`
`)}function pv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function mv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Vo(i){return i!==""}function Tp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ap(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function hh(i){return i.replace(gv,xv)}function xv(i,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hh(t)}var _v=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ep(i){return i.replace(_v,yv)}function yv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var vv={[Po]:"SHADOWMAP_TYPE_PCF",[br]:"SHADOWMAP_TYPE_VSM"};function Mv(i){return vv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bv={[Tr]:"ENVMAP_MODE_REFRACTION"};function Sv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":bv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wv={[Iu]:"ENVMAP_BLENDING_MULTIPLY",[qf]:"ENVMAP_BLENDING_MIX",[Yf]:"ENVMAP_BLENDING_ADD"};function Tv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wv[i.combine]||"ENVMAP_BLENDING_NONE"}function Av(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Mv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Sv(t),d=Tv(t),f=fv(t),h=pv(r),p=s.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Vo).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Vo).join(`
`),m.length>0&&(m+=`
`)):(_=[Rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vo).join(`
`),m=[Rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?at.tonemapping_pars_fragment:"",t.toneMapping!==ui?hv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,cv("linearToOutputTexel",t.outputColorSpace),dv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vo).join(`
`)),o=hh(o),o=Tp(o,t),o=Ap(o,t),a=hh(a),a=Tp(a,t),a=Ap(a,t),o=Ep(o),a=Ep(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+_+o,M=g+m+a,v=bp(s,s.VERTEX_SHADER,y),T=bp(s,s.FRAGMENT_SHADER,M);s.attachShader(p,v),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(P){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(v)||"",H=s.getShaderInfoLog(T)||"",U=O.trim(),B=D.trim(),K=H.trim(),q=!0,ee=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,T);else{let J=wp(s,v,"vertex"),se=wp(s,T,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+J+`
`+se)}else U!==""?Ve("WebGLProgram: Program Info Log:",U):(B===""||K==="")&&(ee=!1);ee&&(P.diagnostics={runnable:q,programLog:U,vertexShader:{log:B,prefix:_},fragmentShader:{log:K,prefix:m}})}s.deleteShader(v),s.deleteShader(T),x=new Cr(s,p),b=mv(s,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(p,rv)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ov++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=T,this}var Ev=0,dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fh(e),t.set(e,n)),n}},fh=class{constructor(e){this.id=Ev++,this.code=e,this.usedTimes=0}};function Rv(i){return i===ns||i===Bo||i===ko}function Cv(i,e,t,n,s,r){let o=new cr,a=new dh,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,E,P,O,D){let H=P.fog,U=O.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,q=e.get(x.envMap||B,K),ee=f[x.type],J=n.precision;x.precision!==null&&(J=n.getMaxPrecision(x.precision),J!==x.precision&&Ve("WebGLProgram.getParameters:",x.precision,"not supported, using",J,"instead."));let se=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,F=se!==void 0?se.length:0,j=0;U.morphAttributes.position!==void 0&&(j=1),U.morphAttributes.normal!==void 0&&(j=2),U.morphAttributes.color!==void 0&&(j=3);let Z,z,R,G;if(ee){let be=fi[ee];Z=be.vertexShader,z=be.fragmentShader}else{Z=x.vertexShader,z=x.fragmentShader;let be=a.getVertexShaderStage(x),tt=a.getFragmentShaderStage(x);a.update(x,be,tt),R=be.id,G=tt.id}let Q=i.getRenderTarget(),te=i.state.buffers.depth.getReversed(),oe=O.isInstancedMesh===!0,me=O.isBatchedMesh===!0,de=!!x.map,Ee=!!x.matcap,He=!!q,xe=He&&q.isPMREMTexture===!0,Te=!!x.aoMap,Ge=!!x.lightMap,dt=!!x.bumpMap&&x.wireframe===!1,We=!!x.normalMap,Rt=!!x.displacementMap,ht=!!x.emissiveMap,ut=!!x.metalnessMap,Pt=!!x.roughnessMap,ke=x.anisotropy>0,V=x.clearcoat>0,_t=x.diffuseRoughness>0,Qe=x.dispersion>0,et=x.retroreflectivity>0,ne=x.iridescence>0,Re=x.sheen>0,ve=x.transmission>0,Se=ke&&!!x.anisotropyMap,I=V&&!!x.clearcoatMap,w=V&&!!x.clearcoatNormalMap,$=V&&!!x.clearcoatRoughnessMap,pe=_t&&!!x.diffuseRoughnessMap,le=ne&&!!x.iridescenceMap,_e=ne&&!!x.iridescenceThicknessMap,ge=Re&&!!x.sheenColorMap,N=Re&&!!x.sheenRoughnessMap,k=!!x.specularMap,W=!!x.specularColorMap,C=!!x.specularIntensityMap,ie=ve&&!!x.transmissionMap,Y=ve&&!!x.thicknessMap,fe=!!x.gradientMap,he=!!x.alphaMap,ue=x.alphaTest>0,Me=!!x.alphaHash,Xe=!!x.extensions,ye=ui;x.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ye=i.toneMapping);let Pe=xe?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,qe={shaderID:ee,shaderType:x.type,shaderName:x.name,vertexShader:Z,fragmentShader:z,defines:x.defines,customVertexShaderID:R,customFragmentShaderID:G,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:J,batching:me,batchingColor:me&&O._colorsTexture!==null,instancing:oe,instancingColor:oe&&O.instanceColor!==null,instancingMorph:oe&&O.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:de,matcap:Ee,envMap:He,envMapMode:He&&q.mapping,envMapPMREM:xe,envMapMaxLod:xe?Pe.length-1:null,envMapSize:xe?Pe[0].width:null,aoMap:Te,lightMap:Ge,bumpMap:dt,normalMap:We,displacementMap:Rt,emissiveMap:ht,normalMapObjectSpace:We&&x.normalMapType===$f,normalMapTangentSpace:We&&x.normalMapType===rc,packedNormalMap:We&&x.normalMapType===rc&&Rv(x.normalMap.format),metalnessMap:ut,roughnessMap:Pt,anisotropy:ke,anisotropyMap:Se,clearcoat:V,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:$,diffuseRoughness:_t,diffuseRoughnessMap:pe,dispersion:Qe,retroreflection:et,iridescence:ne,iridescenceMap:le,iridescenceThicknessMap:_e,sheen:Re,sheenColorMap:ge,sheenRoughnessMap:N,specularMap:k,specularColorMap:W,specularIntensityMap:C,transmission:ve,transmissionMap:ie,thicknessMap:Y,gradientMap:fe,opaque:x.transparent===!1&&x.blending===Sr&&x.alphaToCoverage===!1,alphaMap:he,alphaTest:ue,alphaHash:Me,combine:x.combine,mapUv:de&&h(x.map.channel),aoMapUv:Te&&h(x.aoMap.channel),lightMapUv:Ge&&h(x.lightMap.channel),bumpMapUv:dt&&h(x.bumpMap.channel),normalMapUv:We&&h(x.normalMap.channel),displacementMapUv:Rt&&h(x.displacementMap.channel),emissiveMapUv:ht&&h(x.emissiveMap.channel),metalnessMapUv:ut&&h(x.metalnessMap.channel),roughnessMapUv:Pt&&h(x.roughnessMap.channel),anisotropyMapUv:Se&&h(x.anisotropyMap.channel),clearcoatMapUv:I&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:le&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:N&&h(x.sheenRoughnessMap.channel),specularMapUv:k&&h(x.specularMap.channel),specularColorMapUv:W&&h(x.specularColorMap.channel),specularIntensityMapUv:C&&h(x.specularIntensityMap.channel),transmissionMapUv:ie&&h(x.transmissionMap.channel),thicknessMapUv:Y&&h(x.thicknessMap.channel),alphaMapUv:he&&h(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(We||ke),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!U.attributes.uv&&(de||he),fog:!!H,useFog:x.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&We===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:j,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:D.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:de&&x.map.isVideoTexture===!0&&lt.getTransfer(x.map.colorSpace)===wt,decodeVideoTextureEmissive:ht&&x.emissiveMap.isVideoTexture===!0&&lt.getTransfer(x.emissiveMap.colorSpace)===wt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===xt,flipSided:x.side===on,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Xe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&x.extensions.multiDraw===!0||me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let E in x.defines)b.push(E),b.push(x.defines[E]);return x.isRawShaderMaterial===!1&&(m(b,x),g(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let b=f[x.type],E;if(b){let P=fi[b];E=cp.clone(P.uniforms)}else E=x.uniforms;return E}function M(x,b){let E=u.get(b);return E!==void 0?++E.usedTimes:(E=new Av(i,b,x,s),c.push(E),u.set(b,E)),E}function v(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:S}}function Iv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Pv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Cp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ip(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function a(f,h,p,_,m,g){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:h,material:p,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},i[e]=y):(y.id=f.id,y.object=f,y.geometry=h,y.material=p,y.materialVariant=o(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=m,y.group=g),e++,y}function l(f,h,p,_,m,g,y){y.reversedDepth===!0&&(m=-m);let M=a(f,h,p,_,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):t.push(M)}function c(f,h,p,_,m,g){let y=a(f,h,p,_,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function u(f,h){t.length>1&&t.sort(f||Pv),n.length>1&&n.sort(h||Cp),s.length>1&&s.sort(h||Cp)}function d(){for(let f=e,h=i.length;f<h;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function Lv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Ip,i.set(n,[o])):s>=r.length?(o=new Ip,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Nv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ne};break;case"SpotLight":t={position:new L,direction:new L,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Dv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Uv=0;function Fv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ov(i){let e=new Nv,t=Dv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new De,o=new De;function a(c){let u=0,d=0,f=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let h=0,p=0,_=0,m=0,g=0,y=0,M=0,v=0,T=0,S=0,x=0,b=0,E=0,P=0;c.sort(Fv);for(let D=0,H=c.length;D<H;D++){let U=c[D],B=U.color,K=U.intensity,q=U.distance,ee=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===ns?ee=U.shadow.map.texture:ee=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=B.r*K,d+=B.g*K,f+=B.b*K;else if(U.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(U.sh.coefficients[J],K);P++}else if(U.isSunLight){let J=e.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let se=U.shadow,F=t.get(U);F.shadowIntensity=se.intensity,F.shadowBias=se.bias,F.shadowNormalBias=se.normalBias,F.shadowRadius=se.radius,F.shadowMapSize.copy(se.mapSize).multiply(se.getFrameExtents()),n.sunShadow[p]=F,n.sunShadowMap[p]=ee;let j=se.getViewportCount();for(let Z=0;Z<j;Z++)n.sunShadowMatrix[_+Z]=se.getMatrix(Z),n.sunShadowCascade[_+Z]=se._cascadeData[Z];_+=j,p++}n.sun[h]=J,h++}else if(U.isDirectionalLight){let J=e.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let se=U.shadow,F=t.get(U);F.shadowIntensity=se.intensity,F.shadowBias=se.bias,F.shadowNormalBias=se.normalBias,F.shadowRadius=se.radius,F.shadowMapSize=se.mapSize,n.directionalShadow[m]=F,n.directionalShadowMap[m]=ee,n.directionalShadowMatrix[m]=U.shadow.matrix,T++}n.directional[m]=J,m++}else if(U.isSpotLight){let J=e.get(U);J.position.setFromMatrixPosition(U.matrixWorld),J.color.copy(B).multiplyScalar(K),J.distance=q,J.coneCos=Math.cos(U.angle),J.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),J.decay=U.decay,n.spot[y]=J;let se=U.shadow;if(U.map&&(n.spotLightMap[b]=U.map,b++,se.updateMatrices(U),U.castShadow&&E++),n.spotLightMatrix[y]=se.matrix,U.castShadow){let F=t.get(U);F.shadowIntensity=se.intensity,F.shadowBias=se.bias,F.shadowNormalBias=se.normalBias,F.shadowRadius=se.radius,F.shadowMapSize=se.mapSize,n.spotShadow[y]=F,n.spotShadowMap[y]=ee,x++}y++}else if(U.isRectAreaLight){let J=e.get(U);J.color.copy(B).multiplyScalar(K),J.halfWidth.set(U.width*.5,0,0),J.halfHeight.set(0,U.height*.5,0),n.rectArea[M]=J,M++}else if(U.isPointLight){let J=e.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity),J.distance=U.distance,J.decay=U.decay,U.castShadow){let se=U.shadow,F=t.get(U);F.shadowIntensity=se.intensity,F.shadowBias=se.bias,F.shadowNormalBias=se.normalBias,F.shadowRadius=se.radius,F.shadowMapSize=se.mapSize,F.shadowCameraNear=se.camera.near,F.shadowCameraFar=se.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=ee,n.pointShadowMatrix[g]=U.shadow.matrix,S++}n.point[g]=J,g++}else if(U.isHemisphereLight){let J=e.get(U);J.skyColor.copy(U.color).multiplyScalar(K),J.groundColor.copy(U.groundColor).multiplyScalar(K),n.hemi[v]=J,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let O=n.hash;(O.sunLength!==h||O.directionalLength!==m||O.pointLength!==g||O.spotLength!==y||O.rectAreaLength!==M||O.hemiLength!==v||O.numSunShadows!==p||O.numDirectionalShadows!==T||O.numPointShadows!==S||O.numSpotShadows!==x||O.numSpotMaps!==b||O.numLightProbes!==P)&&(n.sun.length=h,n.directional.length=m,n.spot.length=y,n.rectArea.length=M,n.point.length=g,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-E,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=P,O.sunLength=h,O.directionalLength=m,O.pointLength=g,O.spotLength=y,O.rectAreaLength=M,O.hemiLength=v,O.numSunShadows=p,O.numDirectionalShadows=T,O.numPointShadows=S,O.numSpotShadows=x,O.numSpotMaps=b,O.numLightProbes=P,n.version=Uv++)}function l(c,u){let d=0,f=0,h=0,p=0,_=0,m=0,g=u.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let v=c[y];if(v.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),d++}else if(v.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(v.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let T=n.point[h];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),h++}else if(v.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Pp(i){let e=new Ov(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Bv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Pp(i),e.set(s,[a])):r>=o.length?(a=new Pp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Gv=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Vv=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Lp=new De,Go=new L,ah=new L;function Hv(i,e,t){let n=new Qi,s=new Ue,r=new Ue,o=new Tt,a=new al,l=new ll,c={},u=t.maxTextureSize,d={[ci]:on,[on]:ci,[xt]:xt},f=new Et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:kv,fragmentShader:zv}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let p=new gt;p.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ye(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Po;let g=this.type;this.render=function(S,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===If&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Po);let E=i.getRenderTarget(),P=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),D=i.state;D.setBlending(jn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let H=g!==this.type;H&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(B=>B.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,B=S.length;U<B;U++){let K=S[U],q=K.shadow;if(q===void 0){Ve("WebGLShadowMap:",K,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ee=q.getFrameExtents();s.multiply(ee),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,q.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=J,q.map===null||H===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===br){if(K.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Ln(s.x,s.y,{format:ns,type:ti,minFilter:Yt,magFilter:Yt,generateMipmaps:!1}),q.map.texture.name=K.name+".shadowMap",q.map.depthTexture=new Ti(s.x,s.y,Dn),q.map.depthTexture.name=K.name+".shadowMapDepth",q.map.depthTexture.format=wi,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Gt,q.map.depthTexture.magFilter=Gt}else K.isPointLight?(q.map=new Ho(s.x),q.map.depthTexture=new mo(s.x,ei)):(q.map=new Ln(s.x,s.y),q.map.depthTexture=new Ti(s.x,s.y,ei)),q.map.depthTexture.name=K.name+".shadowMap",q.map.depthTexture.format=wi,this.type===Po?(q.map.depthTexture.compareFunction=J?Yu:qu,q.map.depthTexture.minFilter=Yt,q.map.depthTexture.magFilter=Yt):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Gt,q.map.depthTexture.magFilter=Gt);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let se=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();K.isPointLight!==!0&&q.updateMatrices(K,b);let F=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:b.layers;for(let j=0;j<se;j++){let Z=q.getCamera(j);if(K.isPointLight){let z=q.camera,R=q.matrix,G=K.distance||z.far;G!==z.far&&(z.far=G,z.updateProjectionMatrix()),Go.setFromMatrixPosition(K.matrixWorld),z.position.copy(Go),ah.copy(z.position),ah.add(Gv[j]),z.up.copy(Vv[j]),z.lookAt(ah),z.updateMatrixWorld(),R.makeTranslation(-Go.x,-Go.y,-Go.z),Lp.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Lp,z.coordinateSystem,z.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,j),i.clear();else{j===0&&(i.setRenderTarget(q.map),i.clear());let z=q.getViewport(j);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),D.viewport(o)}n=q.getFrustum(j),v(x,b,Z,K,F,this.type)}q.isPointLightShadow!==!0&&this.type===br&&y(q,b),q.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(E,P,O)};function y(S,x){let b=e.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ln(s.x,s.y,{format:ns,type:ti}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,b,f,_,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,b,h,_,null)}function M(S,x,b,E){let P=null,O=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(O!==void 0)P=O;else if(P=b.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=P.uuid,H=x.uuid,U=c[D];U===void 0&&(U={},c[D]=U);let B=U[H];B===void 0&&(B=P.clone(),U[H]=B,x.addEventListener("dispose",T)),P=B}if(P.visible=x.visible,P.wireframe=x.wireframe,E===br?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:d[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let D=i.properties.get(P);D.light=b}return P}function v(S,x,b,E,P,O){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&O===br)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let U=e.update(S),B=S.material;if(Array.isArray(B)){let K=U.groups;for(let q=0,ee=K.length;q<ee;q++){let J=K[q],se=B[J.materialIndex];if(se&&se.visible){let F=M(S,se,E,O);S.onBeforeShadow(i,S,x,b,U,F,J),i.renderBufferDirect(b,null,U,F,S,J),S.onAfterShadow(i,S,x,b,U,F,J)}}}else if(B.visible){let K=M(S,B,E,O);S.onBeforeShadow(i,S,x,b,U,K,null),i.renderBufferDirect(b,null,U,K,S,null),S.onAfterShadow(i,S,x,b,U,K,null)}}let H=S.children;for(let U=0,B=H.length;U<B;U++)v(H[U],x,b,E,P,O)}function T(S){S.target.removeEventListener("dispose",T);for(let b in c){let E=c[b],P=S.target.uuid;P in E&&(E[P].dispose(),delete E[P])}}}function Wv(i,e){function t(){let C=!1,ie=new Tt,Y=null,fe=new Tt(0,0,0,0);return{setMask:function(he){Y!==he&&!C&&(i.colorMask(he,he,he,he),Y=he)},setLocked:function(he){C=he},setClear:function(he,ue,Me,Xe,ye){ye===!0&&(he*=Xe,ue*=Xe,Me*=Xe),ie.set(he,ue,Me,Xe),fe.equals(ie)===!1&&(i.clearColor(he,ue,Me,Xe),fe.copy(ie))},reset:function(){C=!1,Y=null,fe.set(-1,0,0,0)}}}function n(){let C=!1,ie=!1,Y=null,fe=null,he=null;return{setReversed:function(ue){if(ie!==ue){let Me=e.get("EXT_clip_control");ue?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),ie=ue;let Xe=he;he=null,this.setClear(Xe)}},getReversed:function(){return ie},setTest:function(ue){ue?te(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(ue){Y!==ue&&!C&&(i.depthMask(ue),Y=ue)},setFunc:function(ue){if(ie&&(ue=ap[ue]),fe!==ue){switch(ue){case za:i.depthFunc(i.NEVER);break;case Ga:i.depthFunc(i.ALWAYS);break;case Va:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case Ha:i.depthFunc(i.EQUAL);break;case Wa:i.depthFunc(i.GEQUAL);break;case Xa:i.depthFunc(i.GREATER);break;case qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=ue}},setLocked:function(ue){C=ue},setClear:function(ue){he!==ue&&(he=ue,ie&&(ue=1-ue),i.clearDepth(ue))},reset:function(){C=!1,Y=null,fe=null,he=null,ie=!1}}}function s(){let C=!1,ie=null,Y=null,fe=null,he=null,ue=null,Me=null,Xe=null,ye=null;return{setTest:function(Pe){C||(Pe?te(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(Pe){ie!==Pe&&!C&&(i.stencilMask(Pe),ie=Pe)},setFunc:function(Pe,qe,be){(Y!==Pe||fe!==qe||he!==be)&&(i.stencilFunc(Pe,qe,be),Y=Pe,fe=qe,he=be)},setOp:function(Pe,qe,be){(ue!==Pe||Me!==qe||Xe!==be)&&(i.stencilOp(Pe,qe,be),ue=Pe,Me=qe,Xe=be)},setLocked:function(Pe){C=Pe},setClear:function(Pe){ye!==Pe&&(i.clearStencil(Pe),ye=Pe)},reset:function(){C=!1,ie=null,Y=null,fe=null,he=null,ue=null,Me=null,Xe=null,ye=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},d={},f={},h=new WeakMap,p=[],_=null,m=!1,g=null,y=null,M=null,v=null,T=null,S=null,x=null,b=new Ne(0,0,0),E=0,P=!1,O=null,D=null,H=null,U=null,B=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ee=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(J)[1]),q=ee>=1):J.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),q=ee>=2);let se=null,F={},j=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),z=new Tt().fromArray(j),R=new Tt().fromArray(Z);function G(C,ie,Y,fe){let he=new Uint8Array(4),ue=i.createTexture();i.bindTexture(C,ue),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Me=0;Me<Y;Me++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(ie+Me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return ue}let Q={};Q[i.TEXTURE_2D]=G(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=G(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=G(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=G(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(i.DEPTH_TEST),o.setFunc(ir),dt(!1),We(Eu),te(i.CULL_FACE),Te(jn);function te(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function oe(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function me(C,ie){return f[C]!==ie?(i.bindFramebuffer(C,ie),f[C]=ie,C===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ie),C===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ie),!0):!1}function de(C,ie){let Y=p,fe=!1;if(C){Y=h.get(ie),Y===void 0&&(Y=[],h.set(ie,Y));let he=C.textures;if(Y.length!==he.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,Me=he.length;ue<Me;ue++)Y[ue]=i.COLOR_ATTACHMENT0+ue;Y.length=he.length,fe=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,fe=!0);fe&&i.drawBuffers(Y)}function Ee(C){return _!==C?(i.useProgram(C),_=C,!0):!1}let He={[Cs]:i.FUNC_ADD,[Pf]:i.FUNC_SUBTRACT,[Lf]:i.FUNC_REVERSE_SUBTRACT};He[Nf]=i.MIN,He[Df]=i.MAX;let xe={[Lo]:i.ZERO,[_l]:i.ONE,[Uf]:i.SRC_COLOR,[No]:i.SRC_ALPHA,[Gf]:i.SRC_ALPHA_SATURATE,[kf]:i.DST_COLOR,[Of]:i.DST_ALPHA,[Ff]:i.ONE_MINUS_SRC_COLOR,[wr]:i.ONE_MINUS_SRC_ALPHA,[zf]:i.ONE_MINUS_DST_COLOR,[Bf]:i.ONE_MINUS_DST_ALPHA,[Vf]:i.CONSTANT_COLOR,[Hf]:i.ONE_MINUS_CONSTANT_COLOR,[Wf]:i.CONSTANT_ALPHA,[Xf]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(C,ie,Y,fe,he,ue,Me,Xe,ye,Pe){if(C===jn){m===!0&&(oe(i.BLEND),m=!1);return}if(m===!1&&(te(i.BLEND),m=!0),C!==xl){if(C!==g||Pe!==P){if((y!==Cs||T!==Cs)&&(i.blendEquation(i.FUNC_ADD),y=Cs,T=Cs),Pe)switch(C){case Sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qn:i.blendFunc(i.ONE,i.ONE);break;case Ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",C);break}else switch(C){case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ru:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cu:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",C);break}M=null,v=null,S=null,x=null,b.set(0,0,0),E=0,g=C,P=Pe}return}he=he||ie,ue=ue||Y,Me=Me||fe,(ie!==y||he!==T)&&(i.blendEquationSeparate(He[ie],He[he]),y=ie,T=he),(Y!==M||fe!==v||ue!==S||Me!==x)&&(i.blendFuncSeparate(xe[Y],xe[fe],xe[ue],xe[Me]),M=Y,v=fe,S=ue,x=Me),(Xe.equals(b)===!1||ye!==E)&&(i.blendColor(Xe.r,Xe.g,Xe.b,ye),b.copy(Xe),E=ye),g=C,P=!1}function Ge(C,ie){C.side===xt?oe(i.CULL_FACE):te(i.CULL_FACE);let Y=C.side===on;ie&&(Y=!Y),dt(Y),C.blending===Sr&&C.transparent===!1?Te(jn):Te(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let fe=C.stencilWrite;a.setTest(fe),fe&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ht(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function dt(C){O!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),O=C)}function We(C){C!==Rf?(te(i.CULL_FACE),C!==D&&(C===Eu?i.cullFace(i.BACK):C===Cf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),D=C}function Rt(C){C!==H&&(q&&i.lineWidth(C),H=C)}function ht(C,ie,Y){C?(te(i.POLYGON_OFFSET_FILL),(U!==ie||B!==Y)&&(U=ie,B=Y,o.getReversed()&&(ie=-ie,Y=-Y),i.polygonOffset(ie,Y))):oe(i.POLYGON_OFFSET_FILL)}function ut(C){C?te(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function Pt(C){C===void 0&&(C=i.TEXTURE0+K-1),se!==C&&(i.activeTexture(C),se=C)}function ke(C,ie,Y){Y===void 0&&(se===null?Y=i.TEXTURE0+K-1:Y=se);let fe=F[Y];fe===void 0&&(fe={type:void 0,texture:void 0},F[Y]=fe),(fe.type!==C||fe.texture!==ie)&&(se!==Y&&(i.activeTexture(Y),se=Y),i.bindTexture(C,ie||Q[C]),fe.type=C,fe.texture=ie)}function V(){let C=F[se];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function _t(){try{i.compressedTexImage2D(...arguments)}catch(C){$e("WebGLState:",C)}}function Qe(){try{i.compressedTexImage3D(...arguments)}catch(C){$e("WebGLState:",C)}}function et(){try{i.texSubImage2D(...arguments)}catch(C){$e("WebGLState:",C)}}function ne(){try{i.texSubImage3D(...arguments)}catch(C){$e("WebGLState:",C)}}function Re(){try{i.compressedTexSubImage2D(...arguments)}catch(C){$e("WebGLState:",C)}}function ve(){try{i.compressedTexSubImage3D(...arguments)}catch(C){$e("WebGLState:",C)}}function Se(){try{i.texStorage2D(...arguments)}catch(C){$e("WebGLState:",C)}}function I(){try{i.texStorage3D(...arguments)}catch(C){$e("WebGLState:",C)}}function w(){try{i.texImage2D(...arguments)}catch(C){$e("WebGLState:",C)}}function $(){try{i.texImage3D(...arguments)}catch(C){$e("WebGLState:",C)}}function pe(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function le(C,ie){d[C]!==ie&&(i.pixelStorei(C,ie),d[C]=ie)}function _e(C){z.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),z.copy(C))}function ge(C){R.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),R.copy(C))}function N(C,ie){let Y=c.get(ie);Y===void 0&&(Y=new WeakMap,c.set(ie,Y));let fe=Y.get(C);fe===void 0&&(fe=i.getUniformBlockIndex(ie,C.name),i.uniformBlockBinding(ie,fe,fe),Y.set(C,fe))}function k(C,ie,Y){let he=c.get(ie).get(C);l[he]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,he,Y),l[he]=Y)}function W(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},se=null,F={},f={},l={},h=new WeakMap,p=[],_=null,m=!1,g=null,y=null,M=null,v=null,T=null,S=null,x=null,b=new Ne(0,0,0),E=0,P=!1,O=null,D=null,H=null,U=null,B=null,z.set(0,0,i.canvas.width,i.canvas.height),R.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:te,disable:oe,bindFramebuffer:me,drawBuffers:de,useProgram:Ee,setBlending:Te,setMaterial:Ge,setFlipSided:dt,setCullFace:We,setLineWidth:Rt,setPolygonOffset:ht,setScissorTest:ut,activeTexture:Pt,bindTexture:ke,unbindTexture:V,compressedTexImage2D:_t,compressedTexImage3D:Qe,texImage2D:w,texImage3D:$,pixelStorei:le,getParameter:pe,updateUBOMapping:N,uniformBlockBinding:k,texStorage2D:Se,texStorage3D:I,texSubImage2D:et,texSubImage3D:ne,compressedTexSubImage2D:Re,compressedTexSubImage3D:ve,scissor:_e,viewport:ge,reset:W}}function Xv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ue,u=new WeakMap,d=new Set,f,h=new WeakMap,p=new Set,_=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return m?new OffscreenCanvas(I,w):or("canvas")}function y(I,w,$){let pe=1,le=Se(I);if((le.width>$||le.height>$)&&(pe=$/Math.max(le.width,le.height)),pe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let _e=Math.floor(pe*le.width),ge=Math.floor(pe*le.height);f===void 0&&(f=g(_e,ge));let N=w?g(_e,ge):f;return N.width=_e,N.height=ge,N.getContext("2d").drawImage(I,0,0,_e,ge),Ve("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+_e+"x"+ge+")."),N}else return"data"in I&&Ve("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),I;return I}function M(I){return I.generateMipmaps}function v(I){i.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,w,$,pe,le,_e=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ge;pe&&(ge=e.get("EXT_texture_norm16"),ge||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let N=w;if(w===i.RED&&($===i.FLOAT&&(N=i.R32F),$===i.HALF_FLOAT&&(N=i.R16F),$===i.UNSIGNED_BYTE&&(N=i.R8),$===i.UNSIGNED_SHORT&&ge&&(N=ge.R16_EXT),$===i.SHORT&&ge&&(N=ge.R16_SNORM_EXT)),w===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(N=i.R8UI),$===i.UNSIGNED_SHORT&&(N=i.R16UI),$===i.UNSIGNED_INT&&(N=i.R32UI),$===i.BYTE&&(N=i.R8I),$===i.SHORT&&(N=i.R16I),$===i.INT&&(N=i.R32I)),w===i.RG&&($===i.FLOAT&&(N=i.RG32F),$===i.HALF_FLOAT&&(N=i.RG16F),$===i.UNSIGNED_BYTE&&(N=i.RG8),$===i.UNSIGNED_SHORT&&ge&&(N=ge.RG16_EXT),$===i.SHORT&&ge&&(N=ge.RG16_SNORM_EXT)),w===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(N=i.RG8UI),$===i.UNSIGNED_SHORT&&(N=i.RG16UI),$===i.UNSIGNED_INT&&(N=i.RG32UI),$===i.BYTE&&(N=i.RG8I),$===i.SHORT&&(N=i.RG16I),$===i.INT&&(N=i.RG32I)),w===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(N=i.RGB8UI),$===i.UNSIGNED_SHORT&&(N=i.RGB16UI),$===i.UNSIGNED_INT&&(N=i.RGB32UI),$===i.BYTE&&(N=i.RGB8I),$===i.SHORT&&(N=i.RGB16I),$===i.INT&&(N=i.RGB32I)),w===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(N=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(N=i.RGBA16UI),$===i.UNSIGNED_INT&&(N=i.RGBA32UI),$===i.BYTE&&(N=i.RGBA8I),$===i.SHORT&&(N=i.RGBA16I),$===i.INT&&(N=i.RGBA32I)),w===i.RGB&&($===i.UNSIGNED_SHORT&&ge&&(N=ge.RGB16_EXT),$===i.SHORT&&ge&&(N=ge.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(N=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(N=i.R11F_G11F_B10F)),w===i.RGBA){let k=_e?io:lt.getTransfer(le);$===i.FLOAT&&(N=i.RGBA32F),$===i.HALF_FLOAT&&(N=i.RGBA16F),$===i.UNSIGNED_BYTE&&(N=k===wt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&ge&&(N=ge.RGBA16_EXT),$===i.SHORT&&ge&&(N=ge.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(N=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(N=i.RGB5_A1)}return(N===i.R16F||N===i.R32F||N===i.RG16F||N===i.RG32F||N===i.RGBA16F||N===i.RGBA32F)&&e.get("EXT_color_buffer_float"),N}function x(I,w){let $;return I?w===null||w===ei||w===Ls?$=i.DEPTH24_STENCIL8:w===Dn?$=i.DEPTH32F_STENCIL8:w===Er&&($=i.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ei||w===Ls?$=i.DEPTH_COMPONENT24:w===Dn?$=i.DEPTH_COMPONENT32F:w===Er&&($=i.DEPTH_COMPONENT16),$}function b(I,w){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==Gt&&I.minFilter!==Yt?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function E(I){let w=new WeakRef(I);n.get(I).__ref=w,p.add(w),_.register(I,w,w)}function P(I){let w=n.get(I).__ref;w!==void 0&&(p.delete(w),_.unregister(w))}function O(I){H(I.target)}function D(I){U(I.target)}function H(I){I.removeEventListener("dispose",O),P(I),K(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&d.delete(I)}function U(I){I.removeEventListener("dispose",D),P(I),ee(I)}function B(){for(let I of p){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?U(w):H(w))}p.clear(),d.clear()}function K(I){let w=n.get(I);if(w.__webglInit===void 0)return;let $=I.source,pe=h.get($);if(pe){let le=pe[w.__cacheKey];le.usedTimes--,le.usedTimes===0&&q(I),Object.keys(pe).length===0&&h.delete($)}n.remove(I)}function q(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let $=I.source,pe=h.get($);delete pe[w.__cacheKey],o.memory.textures--}function ee(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let $=I.depthTexture;if($&&$.renderTarget===I&&H($),I.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(w.__webglFramebuffer[le]))for(let _e=0;_e<w.__webglFramebuffer[le].length;_e++)i.deleteFramebuffer(w.__webglFramebuffer[le][_e]);else i.deleteFramebuffer(w.__webglFramebuffer[le]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[le])}else{if(Array.isArray(w.__webglFramebuffer))for(let le=0;le<w.__webglFramebuffer.length;le++)i.deleteFramebuffer(w.__webglFramebuffer[le]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let le=0;le<w.__webglColorRenderbuffer.length;le++)w.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[le]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let pe=I.textures;for(let le=0,_e=pe.length;le<_e;le++){let ge=n.get(pe[le]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),o.memory.textures--),n.remove(pe[le])}n.remove(I)}let J=0;function se(){J=0}function F(){return J}function j(I){J=I}function Z(){let I=J;return I>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,I}function z(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function R(I,w){let $=n.get(I);if(I.isVideoTexture&&Re(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&$.__version!==I.version){let pe=I.image;if(pe===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{Ge($,I,w);return}}else I.isExternalTexture&&($.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+w)}function G(I,w){let $=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){Ge($,I,w);return}else I.isExternalTexture&&($.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+w)}function Q(I,w){let $=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){Ge($,I,w);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+w)}function te(I,w){let $=n.get(I);if(I.version>0&&$.__version!==I.version){dt($,I,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+w)}let oe={[ji]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[sr]:i.MIRRORED_REPEAT},me={[Gt]:i.NEAREST,[Ml]:i.NEAREST_MIPMAP_NEAREST,[Ps]:i.NEAREST_MIPMAP_LINEAR,[Yt]:i.LINEAR,[Ar]:i.LINEAR_MIPMAP_NEAREST,[zn]:i.LINEAR_MIPMAP_LINEAR},de={[Qf]:i.NEVER,[Zu]:i.ALWAYS,[ep]:i.LESS,[qu]:i.LEQUAL,[tp]:i.EQUAL,[Yu]:i.GEQUAL,[np]:i.GREATER,[ip]:i.NOTEQUAL};function Ee(I,w){if(w.type===Dn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Yt||w.magFilter===Ar||w.magFilter===Ps||w.magFilter===zn||w.minFilter===Yt||w.minFilter===Ar||w.minFilter===Ps||w.minFilter===zn)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,oe[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,oe[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,oe[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,me[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,me[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,de[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Gt||w.minFilter!==Ps&&w.minFilter!==zn||w.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function He(I,w){let $=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",O),E(w));let pe=w.source,le=h.get(pe);le===void 0&&(le={},h.set(pe,le));let _e=z(w);if(_e!==I.__cacheKey){le[_e]===void 0&&(le[_e]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),le[_e].usedTimes++;let ge=le[I.__cacheKey];ge!==void 0&&(le[I.__cacheKey].usedTimes--,ge.usedTimes===0&&q(w)),I.__cacheKey=_e,I.__webglTexture=le[_e].texture}return $}function xe(I,w,$){return Math.floor(Math.floor(I/$)/w)}function Te(I,w,$,pe){let _e=I.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,$,pe,w.data);else{_e.sort((C,ie)=>C.start-ie.start);let ge=0;for(let C=1;C<_e.length;C++){let ie=_e[ge],Y=_e[C],fe=ie.start+ie.count,he=xe(Y.start,w.width,4),ue=xe(ie.start,w.width,4);Y.start<=fe+1&&he===ue&&xe(Y.start+Y.count-1,w.width,4)===he?ie.count=Math.max(ie.count,Y.start+Y.count-ie.start):(++ge,_e[ge]=Y)}_e.length=ge+1;let N=t.getParameter(i.UNPACK_ROW_LENGTH),k=t.getParameter(i.UNPACK_SKIP_PIXELS),W=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let C=0,ie=_e.length;C<ie;C++){let Y=_e[C],fe=Math.floor(Y.start/4),he=Math.ceil(Y.count/4),ue=fe%w.width,Me=Math.floor(fe/w.width),Xe=he,ye=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(i.TEXTURE_2D,0,ue,Me,Xe,ye,$,pe,w.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,N),t.pixelStorei(i.UNPACK_SKIP_PIXELS,k),t.pixelStorei(i.UNPACK_SKIP_ROWS,W)}}function Ge(I,w,$){let pe=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(pe=i.TEXTURE_3D);let le=He(I,w),_e=w.source;t.bindTexture(pe,I.__webglTexture,i.TEXTURE0+$);let ge=n.get(_e);if(_e.version!==ge.__version||le===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ye=lt.getPrimaries(lt.workingColorSpace),Pe=w.colorSpace===Di?null:lt.getPrimaries(w.colorSpace),qe=w.colorSpace===Di||ye===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let k=y(w.image,!1,s.maxTextureSize);k=ve(w,k);let W=r.convert(w.format,w.colorSpace),C=r.convert(w.type),ie=S(w.internalFormat,W,C,w.normalized,w.colorSpace,w.isVideoTexture);Ee(pe,w);let Y,fe=w.mipmaps,he=w.isVideoTexture!==!0,ue=ge.__version===void 0||le===!0,Me=_e.dataReady,Xe=b(w,k);if(w.isDepthTexture)ie=x(w.format===Ni,w.type),ue&&(he?t.texStorage2D(i.TEXTURE_2D,1,ie,k.width,k.height):t.texImage2D(i.TEXTURE_2D,0,ie,k.width,k.height,0,W,C,null));else if(w.isDataTexture)if(fe.length>0){he&&ue&&t.texStorage2D(i.TEXTURE_2D,Xe,ie,fe[0].width,fe[0].height);for(let ye=0,Pe=fe.length;ye<Pe;ye++)Y=fe[ye],he?Me&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Y.width,Y.height,W,C,Y.data):t.texImage2D(i.TEXTURE_2D,ye,ie,Y.width,Y.height,0,W,C,Y.data);w.generateMipmaps=!1}else he?(ue&&t.texStorage2D(i.TEXTURE_2D,Xe,ie,k.width,k.height),Me&&Te(w,k,W,C)):t.texImage2D(i.TEXTURE_2D,0,ie,k.width,k.height,0,W,C,k.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){he&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,ie,fe[0].width,fe[0].height,k.depth);for(let ye=0,Pe=fe.length;ye<Pe;ye++)if(Y=fe[ye],w.format!==Gn)if(W!==null)if(he){if(Me)if(w.layerUpdates.size>0){let qe=rh(Y.width,Y.height,w.format,w.type);for(let be of w.layerUpdates){let tt=Y.data.subarray(be*qe/Y.data.BYTES_PER_ELEMENT,(be+1)*qe/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,be,Y.width,Y.height,1,W,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,Y.width,Y.height,k.depth,W,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,ie,Y.width,Y.height,k.depth,0,Y.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,Y.width,Y.height,k.depth,W,C,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,ie,Y.width,Y.height,k.depth,0,W,C,Y.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{he&&ue&&t.texStorage2D(i.TEXTURE_2D,Xe,ie,fe[0].width,fe[0].height);for(let ye=0,Pe=fe.length;ye<Pe;ye++)Y=fe[ye],w.format!==Gn?W!==null?he?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,Y.width,Y.height,W,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,ie,Y.width,Y.height,0,Y.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Me&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Y.width,Y.height,W,C,Y.data):t.texImage2D(i.TEXTURE_2D,ye,ie,Y.width,Y.height,0,W,C,Y.data)}else if(w.isDataArrayTexture)if(he){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,ie,k.width,k.height,k.depth),Me)if(w.layerUpdates.size>0){let ye=rh(k.width,k.height,w.format,w.type);for(let Pe of w.layerUpdates){let qe=k.data.subarray(Pe*ye/k.data.BYTES_PER_ELEMENT,(Pe+1)*ye/k.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pe,k.width,k.height,1,W,C,qe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,W,C,k.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,k.width,k.height,k.depth,0,W,C,k.data);else if(w.isData3DTexture)he?(ue&&t.texStorage3D(i.TEXTURE_3D,Xe,ie,k.width,k.height,k.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,W,C,k.data)):t.texImage3D(i.TEXTURE_3D,0,ie,k.width,k.height,k.depth,0,W,C,k.data);else if(w.isFramebufferTexture){if(ue)if(he)t.texStorage2D(i.TEXTURE_2D,Xe,ie,k.width,k.height);else{let ye=k.width,Pe=k.height;for(let qe=0;qe<Xe;qe++)t.texImage2D(i.TEXTURE_2D,qe,ie,ye,Pe,0,W,C,null),ye>>=1,Pe>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let ye=i.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),k.parentNode!==ye){ye.appendChild(k),d.add(w),ye.onpaint=Pe=>{let qe=Pe.changedElements;for(let be of d)qe.includes(be.image)&&(be.needsUpdate=!0)},ye.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,k);else{let qe=i.RGBA,be=i.RGBA,tt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,qe,be,tt,k)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(he&&ue){let ye=Se(fe[0]);t.texStorage2D(i.TEXTURE_2D,Xe,ie,ye.width,ye.height)}for(let ye=0,Pe=fe.length;ye<Pe;ye++)Y=fe[ye],he?Me&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,W,C,Y):t.texImage2D(i.TEXTURE_2D,ye,ie,W,C,Y);w.generateMipmaps=!1}else if(he){if(ue){let ye=Se(k);t.texStorage2D(i.TEXTURE_2D,Xe,ie,ye.width,ye.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,W,C,k)}else t.texImage2D(i.TEXTURE_2D,0,ie,W,C,k);M(w)&&w.mipmapsAutoUpdate===!0&&v(pe),ge.__version=_e.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function dt(I,w,$){if(w.image.length!==6)return;let pe=He(I,w),le=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+$);let _e=n.get(le);if(le.version!==_e.__version||pe===!0){t.activeTexture(i.TEXTURE0+$);let ge=lt.getPrimaries(lt.workingColorSpace),N=w.colorSpace===Di?null:lt.getPrimaries(w.colorSpace),k=w.colorSpace===Di||ge===N?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);let W=w.isCompressedTexture||w.image[0].isCompressedTexture,C=w.image[0]&&w.image[0].isDataTexture,ie=[];for(let be=0;be<6;be++)!W&&!C?ie[be]=y(w.image[be],!0,s.maxCubemapSize):ie[be]=C?w.image[be].image:w.image[be],ie[be]=ve(w,ie[be]);let Y=ie[0],fe=r.convert(w.format,w.colorSpace),he=r.convert(w.type),ue=S(w.internalFormat,fe,he,w.normalized,w.colorSpace),Me=w.isVideoTexture!==!0,Xe=_e.__version===void 0||pe===!0,ye=le.dataReady,Pe=b(w,Y);Ee(i.TEXTURE_CUBE_MAP,w);let qe;if(w.isDepthTexture){if(ue=x(w.format===Ni,w.type),Xe)if(Me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ue,Y.width,Y.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ue,Y.width,Y.height,0,fe,he,null)}else if(W){Me&&Xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,ue,Y.width,Y.height);for(let be=0;be<6;be++){qe=ie[be].mipmaps;for(let tt=0;tt<qe.length;tt++){let At=qe[tt];w.format!==Gn?fe!==null?Me?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt,0,0,At.width,At.height,fe,At.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt,ue,At.width,At.height,0,At.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt,0,0,At.width,At.height,fe,he,At.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt,ue,At.width,At.height,0,fe,he,At.data)}}}else{if(qe=w.mipmaps,Me&&Xe){qe.length>0&&Pe++;let be=Se(ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,ue,be.width,be.height)}for(let be=0;be<6;be++)if(C){Me?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ie[be].width,ie[be].height,fe,he,ie[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ue,ie[be].width,ie[be].height,0,fe,he,ie[be].data);for(let tt=0;tt<qe.length;tt++){let qn=qe[tt].image[be].image;Me?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt+1,0,0,qn.width,qn.height,fe,he,qn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt+1,ue,qn.width,qn.height,0,fe,he,qn.data)}}else{Me?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,fe,he,ie[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ue,fe,he,ie[be]);for(let tt=0;tt<qe.length;tt++){let At=qe[tt];Me?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt+1,0,0,fe,he,At.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt+1,ue,fe,he,At.image[be])}}}M(w)&&w.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),_e.__version=le.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function We(I,w,$,pe,le,_e){let ge=r.convert($.format,$.colorSpace),N=r.convert($.type),k=S($.internalFormat,ge,N,$.normalized,$.colorSpace),W=n.get(w),C=n.get($);if(C.__renderTarget=w,!W.__hasExternalTextures){let ie=Math.max(1,w.width>>_e),Y=Math.max(1,w.height>>_e);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,_e,k,ie,Y,w.depth,0,ge,N,null):t.texImage2D(le,_e,k,ie,Y,0,ge,N,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ne(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,le,C.__webglTexture,0,et(w)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,le,C.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(I,w,$){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let pe=w.depthTexture,le=pe&&pe.isDepthTexture?pe.type:null,_e=x(w.stencilBuffer,le),ge=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ne(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(w),_e,w.width,w.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(w),_e,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,_e,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,I)}else{let pe=w.textures;for(let le=0;le<pe.length;le++){let _e=pe[le],ge=r.convert(_e.format,_e.colorSpace),N=r.convert(_e.type),k=S(_e.internalFormat,ge,N,_e.normalized,_e.colorSpace);ne(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(w),k,w.width,w.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(w),k,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,k,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ht(I,w,$){let pe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(w.depthTexture);le.__renderTarget=w;let _e=pe?w.depthTexture.image[0]:w.depthTexture.image;(!le.__webglTexture||_e.width!==w.width||_e.height!==w.height)&&(_e.width=w.width,_e.height=w.height,w.depthTexture.needsUpdate=!0),pe?te(w.depthTexture,0):R(w.depthTexture,0);let ge=le.__webglTexture,N=et(w),k=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,W=w.depthTexture.format===Ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===wi)ne(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,k,ge,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,W,k,ge,0);else if(w.depthTexture.format===Ni)ne(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,k,ge,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,W,k,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ut(I){let w=n.get(I),$=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let pe=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),pe){let le=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,pe.removeEventListener("dispose",le)};pe.addEventListener("dispose",le),w.__depthDisposeCallback=le}w.__boundDepthTexture=pe}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if($)for(let pe=0;pe<6;pe++)ht(w.__webglFramebuffer[pe],I,pe);else I.texture.mipmaps.length>0?ht(w.__webglFramebuffer[0],I,0):ht(w.__webglFramebuffer,I,0);else if($){w.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[pe]),w.__webglDepthbuffer[pe]===void 0)w.__webglDepthbuffer[pe]=i.createRenderbuffer(),Rt(w.__webglDepthbuffer[pe],I,!1);else{let le=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=w.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,_e)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Rt(w.__webglDepthbuffer,I,!1);else{let le=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(I,w,$){let pe=n.get(I);w!==void 0&&We(pe.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&ut(I)}function ke(I){let w=I.texture,$=n.get(I),pe=n.get(w);I.addEventListener("dispose",D),E(I);let le=I.textures,_e=I.isWebGLCubeRenderTarget===!0,ge=le.length>1;if(ge||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=w.version,o.memory.textures++),_e){$.__webglFramebuffer=[];for(let N=0;N<6;N++)if(w.mipmaps.length>0){$.__webglFramebuffer[N]=[];for(let k=0;k<w.mipmaps.length;k++)$.__webglFramebuffer[N][k]=i.createFramebuffer()}else $.__webglFramebuffer[N]=i.createFramebuffer()}else{if(w.mipmaps.length>0){$.__webglFramebuffer=[];for(let N=0;N<w.mipmaps.length;N++)$.__webglFramebuffer[N]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(ge)for(let N=0,k=le.length;N<k;N++){let W=n.get(le[N]);W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ne(I)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let N=0;N<le.length;N++){let k=le[N];$.__webglColorRenderbuffer[N]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[N]);let W=r.convert(k.format,k.colorSpace),C=r.convert(k.type),ie=S(k.internalFormat,W,C,k.normalized,k.colorSpace,I.isXRRenderTarget===!0),Y=et(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,ie,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.RENDERBUFFER,$.__webglColorRenderbuffer[N])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Rt($.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),Ee(i.TEXTURE_CUBE_MAP,w);for(let N=0;N<6;N++)if(w.mipmaps.length>0)for(let k=0;k<w.mipmaps.length;k++)We($.__webglFramebuffer[N][k],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+N,k);else We($.__webglFramebuffer[N],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);M(w)?v(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let N=0,k=le.length;N<k;N++){let W=le[N],C=n.get(W),ie=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ie=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,C.__webglTexture),Ee(ie,W),We($.__webglFramebuffer,I,W,i.COLOR_ATTACHMENT0+N,ie,0),M(W)&&v(ie)}t.unbindTexture()}else{let N=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,pe.__webglTexture),Ee(N,w),w.mipmaps.length>0)for(let k=0;k<w.mipmaps.length;k++)We($.__webglFramebuffer[k],I,w,i.COLOR_ATTACHMENT0,N,k);else We($.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,N,0);M(w)?v(N):w.mipmaps.length>0&&i.texParameteri(N,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&ut(I)}function V(I){let w=I.textures;for(let $=0,pe=w.length;$<pe;$++){let le=w[$];if(M(le)&&le.mipmapsAutoUpdate===!0){let _e=T(I),ge=n.get(le).__webglTexture;t.bindTexture(_e,ge),v(_e),t.unbindTexture()}}}let _t=[];function Qe(I){if(I.samples>0){if(ne(I)===!1){let w=I.textures,$=I.width,pe=I.height,le=i.COLOR_BUFFER_BIT,_e=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(I),N=w.length>1;if(N)for(let W=0;W<w.length;W++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let W=0;W<w.length;W++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),N){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[W]);let C=n.get(w[W]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,$,pe,0,0,$,pe,le,i.NEAREST),l===!0&&(_t.length=0,_t.push(i.COLOR_ATTACHMENT0+W),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&_t.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),N)for(let W=0;W<w.length;W++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,ge.__webglColorRenderbuffer[W]);let C=n.get(w[W]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.TEXTURE_2D,C,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function et(I){return Math.min(s.maxSamples,I.samples)}function ne(I){let w=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Re(I){let w=o.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function ve(I,w){let $=I.colorSpace,pe=I.format,le=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||$!==gn&&$!==Di&&(lt.getTransfer($)===wt?(pe!==Gn||le!==En)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",$)),w}function Se(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=se,this.getTextureUnits=F,this.setTextureUnits=j,this.setTexture2D=R,this.setTexture2DArray=G,this.setTexture3D=Q,this.setTextureCube=te,this.rebindTextures=Pt,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=We,this.useMultisampledRTT=ne,this.dispose=B}function qv(i,e){function t(n,s=Di){let r,o=lt.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===Sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ku)return i.BYTE;if(n===zu)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===bl)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===ti)return i.HALF_FLOAT;if(n===Hu)return i.ALPHA;if(n===Wu)return i.RGB;if(n===Gn)return i.RGBA;if(n===wi)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===Tl)return i.RED;if(n===Al)return i.RED_INTEGER;if(n===ns)return i.RG;if(n===El)return i.RG_INTEGER;if(n===Rl)return i.RGBA_INTEGER;if(n===Do||n===Uo||n===Fo||n===Oo)if(o===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Do)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Do)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cl||n===Il||n===Pl||n===Ll)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nl||n===Dl||n===Ul||n===Fl||n===Ol||n===Bo||n===Bl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nl||n===Dl)return o===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ul)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fl)return r.COMPRESSED_R11_EAC;if(n===Ol)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Bo)return r.COMPRESSED_RG11_EAC;if(n===Bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===kl||n===zl||n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Kl||n===Jl||n===$l||n===jl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ql)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$l)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ql||n===ec||n===tc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ql)return o===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nc||n===ic||n===ko||n===sc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ko)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zv=`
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

}`,ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new go(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Et({vertexShader:Yv,fragmentShader:Zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new Nt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mh=class extends oi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,p=null,_=typeof XRWebGLBinding<"u",m=new ph,g={},y=t.getContextAttributes(),M=null,v=null,T=[],S=[],x=new Ue,b=null,E=null,P=new zt;P.viewport=new Tt;let O=new zt;O.viewport=new Tt;let D=[P,O],H=new gl,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let R=T[z];return R===void 0&&(R=new ur,T[z]=R),R.getTargetRaySpace()},this.getControllerGrip=function(z){let R=T[z];return R===void 0&&(R=new ur,T[z]=R),R.getGripSpace()},this.getHand=function(z){let R=T[z];return R===void 0&&(R=new ur,T[z]=R),R.getHandSpace()};function K(z){let R=S.indexOf(z.inputSource);if(R===-1)return;let G=T[R];G!==void 0&&(G.update(z.inputSource,z.frame,c||o),G.dispatchEvent({type:z.type,data:z.inputSource}))}function q(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",ee);for(let z=0;z<T.length;z++){let R=S[z];R!==null&&(S[z]=null,T[z].disconnect(R))}U=null,B=null,m.reset();for(let z in g)delete g[z];if(e.setRenderTarget(M),h=null,f=null,d=null,s=null,v=null,Z.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),E!==null){let z=E.camera;z.fov=E.fov,z.zoom=E.zoom,z.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",q),s.addEventListener("inputsourceschange",ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let G=null,Q=null,te=null;y.depth&&(te=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,G=y.stencil?Ni:wi,Q=y.stencil?Ls:ei);let oe={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(oe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Ln(f.textureWidth,f.textureHeight,{format:Gn,type:En,depthTexture:new Ti(f.textureWidth,f.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let G={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,G),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new Ln(h.framebufferWidth,h.framebufferHeight,{format:Gn,type:En,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(z){for(let R=0;R<z.removed.length;R++){let G=z.removed[R],Q=S.indexOf(G);Q>=0&&(S[Q]=null,T[Q].disconnect(G))}for(let R=0;R<z.added.length;R++){let G=z.added[R],Q=S.indexOf(G);if(Q===-1){for(let oe=0;oe<T.length;oe++)if(oe>=S.length){S.push(G),Q=oe;break}else if(S[oe]===null){S[oe]=G,Q=oe;break}if(Q===-1)break}let te=T[Q];te&&te.connect(G)}}function J(z,R){R===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(R.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let R=z.near,G=z.far;m.texture!==null&&(m.depthNear>0&&(R=m.depthNear),m.depthFar>0&&(G=m.depthFar)),H.near=O.near=P.near=R,H.far=O.far=P.far=G,(U!==H.near||B!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),U=H.near,B=H.far),H.layers.mask=z.layers.mask|6,P.layers.mask=H.layers.mask&-5,O.layers.mask=H.layers.mask&-3;let Q=z.parent,te=H.cameras;J(H,Q);for(let oe=0;oe<te.length;oe++)J(te[oe],Q);H.projectionMatrix.copy(P.projectionMatrix),H.projectionMatrixInverse.copy(P.projectionMatrixInverse),E===null&&z.isPerspectiveCamera&&(E={camera:z,fov:z.fov,zoom:z.zoom}),se(z,H,Q)};function se(z,R,G){G===null?z.matrix.copy(R.matrixWorld):(z.matrix.copy(G.matrixWorld),z.matrix.invert(),z.matrix.multiply(R.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(R.projectionMatrix),z.projectionMatrixInverse.copy(R.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Ss*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(z){l=z,f!==null&&(f.fixedFoveation=z),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(z){return g[z]};let F=null;function j(z,R){if(u=R.getViewerPose(c||o),p=R,u!==null){let G=u.views;h!==null&&(e.setRenderTargetFramebuffer(v,h.framebuffer),e.setRenderTarget(v));let Q=!1;G.length!==H.cameras.length&&(H.cameras.length=0,Q=!0);for(let de=0;de<G.length;de++){let Ee=G[de],He=null;if(h!==null)He=h.getViewport(Ee);else{let Te=d.getViewSubImage(f,Ee);He=Te.viewport,de===0&&(e.setRenderTargetTextures(v,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(v))}let xe=D[de];xe===void 0&&(xe=new zt,xe.layers.enable(de),xe.viewport=new Tt,D[de]=xe),xe.matrix.fromArray(Ee.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(Ee.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(He.x,He.y,He.width,He.height),de===0&&(H.matrix.copy(xe.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Q===!0&&H.cameras.push(xe)}let te=s.enabledFeatures;if(te&&te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let de=d.getDepthInformation(G[0]);de&&de.isValid&&de.texture&&m.init(de,s.renderState)}if(te&&te.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let de=0;de<G.length;de++){let Ee=G[de].camera;if(Ee){let He=g[Ee];He||(He=new go,g[Ee]=He);let xe=d.getCameraImage(Ee);He.sourceTexture=xe}}}}for(let G=0;G<T.length;G++){let Q=S[G],te=T[G];Q!==null&&te!==void 0&&te.update(Q,R,c||o)}F&&F(z,R),R.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:R}),p=null}let Z=new Np;Z.setAnimationLoop(j),this.setAnimationLoop=function(z){F=z},this.dispose=function(){}}},Kv=new De,Hp=new nt;Hp.set(-1,0,0,0,1,0,0,0,1);function Jv(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,nh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&h(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===on&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===on&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),M=y.envMap,v=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Kv.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Hp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===on&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $v(i,e,t,n){let s={},r={};function o(y,M){let v=M.program;n.uniformBlockBinding(y,v,s[y.id])}function a(y,M){let v=s[y.id];v===void 0&&(p(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",m));let T=M.program;n.updateUBOMapping(y,T);let S=e.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let M=i.createBuffer(),v=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,T),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],v=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,x=v.length;S<x;S++){let b=v[S];if(Array.isArray(b))for(let E=0,P=b.length;E<P;E++)u(b[E],S,E,T);else u(b,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,M,v,T){if(f(y,M,v,T)===!0){let S=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let E=0;E<x.length;E++){let P=x[E],O=_(P,!0);d(P,y.__data,b),b+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function d(y,M,v){typeof y=="number"||typeof y=="boolean"?M[v]=y:y.isMatrix3?(M[v]=y.elements[0],M[v+1]=y.elements[1],M[v+2]=y.elements[2],M[v+3]=0,M[v+4]=y.elements[3],M[v+5]=y.elements[4],M[v+6]=y.elements[5],M[v+7]=0,M[v+8]=y.elements[6],M[v+9]=y.elements[7],M[v+10]=y.elements[8],M[v+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-v),v):y.toArray(M,v)}function f(y,M,v,T){let S=y.value,x=M+"_"+v;if(Array.isArray(S)){T[x]===void 0&&(T[x]=[]);let b=T[x],E=!1;for(let P=0;P<S.length;P++)h(S[P],b,P)===!0&&(E=!0);return E}return h(S,T,x)}function h(y,M,v){if(M[v]===void 0)return typeof y=="number"||typeof y=="boolean"?M[v]=y:ArrayBuffer.isView(y)?M[v]=y.slice():M[v]=y.clone(),!0;{let T=M[v];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return M[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function p(y){let M=y.uniforms,v=0,T=16;for(let x=0,b=M.length;x<b;x++){let E=Array.isArray(M[x])?M[x]:[M[x]];for(let P=0,O=E.length;P<O;P++){let D=E[P],H=Array.isArray(D.value)?D.value:[D.value],U=Array.isArray(M[x])||Array.isArray(D.value),B=v;for(let q=0,ee=H.length;q<ee;q++){let J=H[q],se=_(J,U),F=v%T,j=F%se.boundary,Z=F+j;v+=j,Z!==0&&T-Z<se.storage&&(v+=T-Z),q===0&&(B=v),v+=se.storage}let K=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new K((v-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}let S=v%T;return S>0&&(v+=T-S),y.__size=v,y.__cache={},this}function _(y,M){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let M=y.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var jv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function Qv(){return di===null&&(di=new pr(jv,16,16,ns,ti),di.name="DFG_LUT",di.minFilter=Yt,di.magFilter=Yt,di.wrapS=On,di.wrapT=On,di.generateMipmaps=!1,di.needsUpdate=!0),di}var hc=class{constructor(e={}){let{canvas:t=sp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=En}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=h,m=new Set([Rl,El,Al]),g=new Set([En,ei,Er,Ls,Sl,wl]),y=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},T=null,S=null,x=[],b=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,O=!1,D=null,H=null,U=null,B=null;this._outputColorSpace=kt;let K=0,q=0,ee=null,J=-1,se=null,F=new Tt,j=new Tt,Z=null,z=new Ne(0),R=0,G=t.width,Q=t.height,te=1,oe=null,me=null,de=new Tt(0,0,G,Q),Ee=new Tt(0,0,G,Q),He=!1,xe=new Qi,Te=new Ja,Ge=!1,dt=!1,We=new De,Rt=new L,ht=new Tt,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pt=!1;function ke(){return ee===null?te:1}let V=n;function _t(A,X){return t.getContext(A,X)}let Qe,et,ne,Re,ve,Se,I,w,$,pe,le,_e,ge,N,k,W,C,ie,Y,fe,he,ue,Me;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",be,!1),V===null){let X="webgl2";if(V=_t(X,A),V===null)throw _t(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(A){throw t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),$e("WebGLRenderer: "+A.message),A}function Xe(){Qe=new uy(V),Qe.init(),he=new qv(V,Qe),et=new Q_(V,Qe,e,he),ne=new Wv(V,Qe),et.reversedDepthBuffer&&f&&ne.buffers.depth.setReversed(!0),H=V.createFramebuffer(),U=V.createFramebuffer(),B=V.createFramebuffer(),Re=new fy(V),ve=new Iv,Se=new Xv(V,Qe,ne,ve,et,he,Re),I=new cy(P),w=new m0(V),ue=new $_(V,w),$=new hy(V,w,Re,ue),pe=new my(V,$,w,ue,Re),ie=new py(V,et,Se),k=new ey(ve),le=new Cv(P,I,Qe,et,ue,k),_e=new Jv(P,ve),ge=new Lv,N=new Bv(Qe),C=new J_(P,I,ne,pe,p,l),W=new Hv(P,pe,et),Me=new $v(V,Re,et,ne),Y=new j_(V,Qe,Re),fe=new dy(V,Qe,Re),Re.programs=le.programs,P.capabilities=et,P.extensions=Qe,P.properties=ve,P.renderLists=ge,P.shadowMap=W,P.state=ne,P.info=Re}_!==En&&(E=new xy(_,t.width,t.height,a,s,r));let ye=new mh(P,V);this.xr=ye,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let A=Qe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Qe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(A){A!==void 0&&(te=A,this.setSize(G,Q,!1))},this.getSize=function(A){return A.set(G,Q)},this.setSize=function(A,X,ce=!0){if(ye.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}G=A,Q=X,t.width=Math.floor(A*te),t.height=Math.floor(X*te),ce===!0&&(t.style.width=A+"px",t.style.height=X+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(G*te,Q*te).floor()},this.setDrawingBufferSize=function(A,X,ce){G=A,Q=X,te=ce,t.width=Math.floor(A*ce),t.height=Math.floor(X*ce),this.setViewport(0,0,A,X)},this.setEffects=function(A){if(_===En){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let X=0;X<A.length;X++)if(A[X].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(F)},this.getViewport=function(A){return A.copy(de)},this.setViewport=function(A,X,ce,re){A.isVector4?de.set(A.x,A.y,A.z,A.w):de.set(A,X,ce,re),ne.viewport(F.copy(de).multiplyScalar(ke()).round())},this.getScissor=function(A){return A.copy(Ee)},this.setScissor=function(A,X,ce,re){A.isVector4?Ee.set(A.x,A.y,A.z,A.w):Ee.set(A,X,ce,re),ne.scissor(j.copy(Ee).multiplyScalar(ke()).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(A){ne.setScissorTest(He=A)},this.setOpaqueSort=function(A){oe=A},this.setTransparentSort=function(A){me=A},this.getClearColor=function(A){return A.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,ce=!0){let re=0;if(A){let ae=!1;if(ee!==null){let Ae=ee.texture.format;ae=m.has(Ae)}if(ae){let Ae=ee.texture.type,Fe=g.has(Ae),we=C.getClearColor(),Ie=C.getClearAlpha(),ze=we.r,st=we.g,ft=we.b;Fe?(y[0]=ze,y[1]=st,y[2]=ft,y[3]=Ie,V.clearBufferuiv(V.COLOR,0,y)):(M[0]=ze,M[1]=st,M[2]=ft,M[3]=Ie,V.clearBufferiv(V.COLOR,0,M))}else re|=V.COLOR_BUFFER_BIT}X&&(re|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ce&&(re|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&V.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),C.dispose(),ge.dispose(),N.dispose(),Se.dispose(),ve.dispose(),I.dispose(),pe.dispose(),$.dispose(),ue.dispose(),Me.dispose(),le.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Ad),ye.removeEventListener("sessionend",Ed),fs.stop()};function Pe(A){A.preventDefault(),so("WebGLRenderer: Context Lost."),O=!0}function qe(){so("WebGLRenderer: Context Restored."),O=!1;let A=Re.autoReset,X=W.enabled,ce=W.autoUpdate,re=W.needsUpdate,ae=W.type;Xe(),Re.autoReset=A,W.enabled=X,W.autoUpdate=ce,W.needsUpdate=re,W.type=ae}function be(A){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function tt(A){let X=A.target;X.removeEventListener("dispose",tt),At(X)}function At(A){qn(A),ve.remove(A)}function qn(A){let X=ve.get(A).programs;X!==void 0&&(X.forEach(function(ce){le.releaseProgram(ce)}),A.isShaderMaterial&&le.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,ce,re,ae,Ae){X===null&&(X=ut);let Fe=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,we=tg(A,X,ce,re,ae);ne.setMaterial(re,Fe);let Ie=ce.index,ze=1;if(re.wireframe===!0){if(Ie=$.getWireframeAttribute(ce),Ie===void 0)return;ze=2}let st=ce.drawRange,ft=ce.attributes.position,Oe=st.start*ze,pt=(st.start+st.count)*ze;Ae!==null&&(Oe=Math.max(Oe,Ae.start*ze),pt=Math.min(pt,(Ae.start+Ae.count)*ze)),Ie!==null?(Oe=Math.max(Oe,0),pt=Math.min(pt,Ie.count)):ft!=null&&(Oe=Math.max(Oe,0),pt=Math.min(pt,ft.count));let Vt=pt-Oe;if(Vt<0||Vt===1/0)return;ue.setup(ae,re,we,ce,Ie);let Lt,Ct=Y;if(Ie!==null&&(Lt=w.get(Ie),Ct=fe,Ct.setIndex(Lt)),ae.isMesh)re.wireframe===!0?(ne.setLineWidth(re.wireframeLinewidth*ke()),Ct.setMode(V.LINES)):Ct.setMode(V.TRIANGLES);else if(ae.isLine){let an=re.linewidth;an===void 0&&(an=1),ne.setLineWidth(an*ke()),ae.isLineSegments?Ct.setMode(V.LINES):ae.isLineLoop?Ct.setMode(V.LINE_LOOP):Ct.setMode(V.LINE_STRIP)}else ae.isPoints?Ct.setMode(V.POINTS):ae.isSprite&&Ct.setMode(V.TRIANGLES);if(ae.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))Ct.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let an=ae._multiDrawStarts,Be=ae._multiDrawCounts,pn=ae._multiDrawCount,St=Ie?w.get(Ie).bytesPerElement:1,ps=ve.get(re).currentProgram.getUniforms();for(let ln=0;ln<pn;ln++)ps.setValue(V,"_gl_DrawID",ln),Ct.render(an[ln]/St,Be[ln])}else if(ae.isInstancedMesh)Ct.renderInstances(Oe,Vt,ae.count);else if(ce.isInstancedBufferGeometry){let an=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Be=Math.min(ce.instanceCount,an);Ct.renderInstances(Oe,Vt,Be)}else Ct.render(Oe,Vt)};function Td(A,X,ce,re){D!==null&&A.isNodeMaterial&&D.setObject(re,A),Ge===!0&&k.setState(A,ce,!1),A.transparent===!0&&A.side===xt&&A.forceSinglePass===!1?(A.side=on,A.needsUpdate=!0,Hr(A,X,re),A.side=ci,A.needsUpdate=!0,Hr(A,X,re),A.side=xt):Hr(A,X,re)}this.compile=function(A,X,ce=null){ce===null&&(ce=A),D!==null&&D.renderStart(A,X,ce),S=N.get(ce),S.init(X),b.push(S),ce.traverseVisible(function(ae){ae.isLight&&ae.layers.test(X.layers)&&(S.pushLight(ae),ae.castShadow&&S.pushShadow(ae))}),A!==ce&&A.traverseVisible(function(ae){ae.isLight&&ae.layers.test(X.layers)&&(S.pushLight(ae),ae.castShadow&&S.pushShadow(ae))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),dt=this.localClippingEnabled,Ge=k.init(this.clippingPlanes,dt),Ge===!0&&k.setGlobalState(this.clippingPlanes,X),D!==null&&W.render(S.state.shadowsArray,ce,X);let re=new Set;return A.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let Ae=ae.material;if(Ae)if(Array.isArray(Ae))for(let Fe=0;Fe<Ae.length;Fe++){let we=Ae[Fe];Td(we,ce,X,ae),re.add(we)}else Td(Ae,ce,X,ae),re.add(Ae)}),S=b.pop(),D!==null&&D.renderEnd(),re},this.compileAsync=function(A,X,ce=null){let re=this.compile(A,X,ce);return new Promise(ae=>{function Ae(){if(re.forEach(function(Fe){let Ie=ve.get(Fe).currentProgram;(Ie===void 0||Ie.isReady())&&re.delete(Fe)}),re.size===0){ae(A);return}setTimeout(Ae,10)}Qe.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let kc=null;function Qm(A){kc&&kc(A)}function Ad(){fs.stop()}function Ed(){fs.start()}let fs=new Np;fs.setAnimationLoop(Qm),typeof self<"u"&&fs.setContext(self),this.setAnimationLoop=function(A){kc=A,ye.setAnimationLoop(A),A===null?fs.stop():fs.start()},ye.addEventListener("sessionstart",Ad),ye.addEventListener("sessionend",Ed),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;D!==null&&D.renderStart(A,X);let ce=ye.enabled===!0&&ye.isPresenting===!0,re=E!==null&&(ee===null||ce)&&E.begin(P,ee);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(X),X=ye.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,X,ee),S=N.get(A,b.length),S.init(X),S.state.textureUnits=Se.getTextureUnits(),b.push(S),We.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Te.setFromArrayCamera(X):xe.setFromProjectionMatrix(We,Bn,X.reversedDepth),dt=this.localClippingEnabled,Ge=k.init(this.clippingPlanes,dt),T=ge.get(A,x.length),T.init(),x.push(T),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){let Fe=P.xr.getDepthSensingMesh();Fe!==null&&zc(Fe,X,-1/0,P.sortObjects)}zc(A,X,0,P.sortObjects),T.finish(),D!==null&&D.updateLights(S.state.lightsArray),P.sortObjects===!0&&T.sort(oe,me),Pt=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Pt&&C.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),Ge===!0&&k.beginShadows();let ae=S.state.shadowsArray;if(W.render(ae,A,X),Ge===!0&&k.endShadows(),(re&&E.hasRenderPass())===!1){let Fe=T.opaque,we=T.transmissive;if(S.setupLights(),X.isArrayCamera){let Ie=X.cameras;if(we.length>0)for(let ze=0,st=Ie.length;ze<st;ze++){let ft=Ie[ze];Cd(Fe,we,A,ft)}Pt&&C.render(A);for(let ze=0,st=Ie.length;ze<st;ze++){let ft=Ie[ze];Rd(T,A,ft,ft.viewport)}}else we.length>0&&Cd(Fe,we,A,X),Pt&&C.render(A),Rd(T,A,X)}ee!==null&&q===0&&(Se.updateMultisampleRenderTarget(ee),Se.updateRenderTargetMipmap(ee)),re&&E.end(P),A.isScene===!0&&A.onAfterRender(P,A,X),ue.resetDefaultState(),J=-1,se=null,b.pop(),b.length>0?(S=b[b.length-1],Se.setTextureUnits(S.state.textureUnits),Ge===!0&&k.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,D!==null&&D.renderEnd()};function zc(A,X,ce,re){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)ce=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Fe=X.isArrayCamera?Te:xe;if(!A.frustumCulled||A.intersectsFrustum(Fe)){re&&ht.setFromMatrixPosition(A.matrixWorld).applyMatrix4(We);let we=pe.update(A),Ie=A.material;Ie.visible&&T.push(A,we,Ie,ce,ht.z,null,X)}}else if(A.isMesh||A.isLine||A.isPoints){let Fe=X.isArrayCamera?Te:xe;if(!A.frustumCulled||A.intersectsFrustum(Fe)){let we=pe.update(A),Ie=A.material;if(re&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ht.copy(A.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),ht.copy(we.boundingSphere.center)),ht.applyMatrix4(A.matrixWorld).applyMatrix4(We)),Array.isArray(Ie)){let ze=we.groups;for(let st=0,ft=ze.length;st<ft;st++){let Oe=ze[st],pt=Ie[Oe.materialIndex];pt&&pt.visible&&T.push(A,we,pt,ce,ht.z,Oe,X)}}else Ie.visible&&T.push(A,we,Ie,ce,ht.z,null,X)}}}let Ae=A.children;for(let Fe=0,we=Ae.length;Fe<we;Fe++)zc(Ae[Fe],X,ce,re)}function Rd(A,X,ce,re){let{opaque:ae,transmissive:Ae,transparent:Fe}=A;S.setupLightsView(ce),Ge===!0&&k.setGlobalState(P.clippingPlanes,ce),re&&ne.viewport(F.copy(re)),ae.length>0&&ha(ae,X,ce),Ae.length>0&&ha(Ae,X,ce),Fe.length>0&&ha(Fe,X,ce),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Cd(A,X,ce,re){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[re.id]===void 0){let Oe=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[re.id]=new Ln(1,1,{generateMipmaps:!0,type:Oe?ti:En,minFilter:zn,samples:Math.max(4,et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let Ae=S.state.transmissionRenderTarget[re.id],Fe=re.viewport||F;Ae.setSize(Fe.z*P.transmissionResolutionScale,Fe.w*P.transmissionResolutionScale);let we=P.getRenderTarget(),Ie=P.getActiveCubeFace(),ze=P.getActiveMipmapLevel();P.setRenderTarget(Ae),P.getClearColor(z),R=P.getClearAlpha(),R<1&&P.setClearColor(16777215,.5),P.clear(),Pt&&C.render(ce);let st=P.toneMapping;P.toneMapping=ui;let ft=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),S.setupLightsView(re),Ge===!0&&k.setGlobalState(P.clippingPlanes,re),ha(A,ce,re),Se.updateMultisampleRenderTarget(Ae),Se.updateRenderTargetMipmap(Ae),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let pt=0,Vt=X.length;pt<Vt;pt++){let Lt=X[pt],{object:Ct,geometry:an,material:Be,group:pn}=Lt;if(Be.side===xt&&Ct.layers.test(re.layers)){let St=Be.side;Be.side=on,Be.needsUpdate=!0,Id(Ct,ce,re,an,Be,pn),Be.side=St,Be.needsUpdate=!0,Oe=!0}}Oe===!0&&(Se.updateMultisampleRenderTarget(Ae),Se.updateRenderTargetMipmap(Ae))}P.setRenderTarget(we,Ie,ze),P.setClearColor(z,R),ft!==void 0&&(re.viewport=ft),P.toneMapping=st}function ha(A,X,ce){let re=X.isScene===!0?X.overrideMaterial:null;for(let ae=0,Ae=A.length;ae<Ae;ae++){let Fe=A[ae],{object:we,geometry:Ie,group:ze}=Fe,st=Fe.material;st.allowOverride===!0&&re!==null&&(st=re),we.layers.test(ce.layers)&&Id(we,X,ce,Ie,st,ze)}}function Id(A,X,ce,re,ae,Ae){D!==null&&ae.isNodeMaterial&&D.setObject(A,ae),A.onBeforeRender(P,X,ce,re,ae,Ae),A.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ae.onBeforeRender(P,X,ce,re,A,Ae),ae.transparent===!0&&ae.side===xt&&ae.forceSinglePass===!1?(ae.side=on,ae.needsUpdate=!0,P.renderBufferDirect(ce,X,re,ae,A,Ae),ae.side=ci,ae.needsUpdate=!0,P.renderBufferDirect(ce,X,re,ae,A,Ae),ae.side=xt):P.renderBufferDirect(ce,X,re,ae,A,Ae),A.onAfterRender(P,X,ce,re,ae,Ae)}function Pd(A){let X=0;for(let ce of A)ce.texture!==null&&X++;return X}function Hr(A,X,ce){X.isScene!==!0&&(X=ut);let re=ve.get(A),ae=S.state.lights,Ae=S.state.shadowsArray,Fe=ae.state.version,we=le.getParameters(A,ae.state,Ae,X,ce,S.state.lightProbeGridArray),Ie=le.getProgramCacheKey(we),ze=re.programs;re.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?X.environment:null,re.fog=X.fog;let st=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;re.envMap=I.get(A.envMap||re.environment,st),re.envMapRotation=re.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,ze===void 0&&(A.addEventListener("dispose",tt),ze=new Map,re.programs=ze,re.programVariants=new Map);let ft=ze.get(Ie);if(ft!==void 0){if(re.currentProgram===ft&&re.lightsStateVersion===Fe)return Nd(A,we),ft}else we.uniforms=le.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,ce,we),A.onBeforeCompile(we,P),ft=le.acquireProgram(we,Ie),ze.set(Ie,ft),re.uniforms=we.uniforms;let Oe=re.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Oe.clippingPlanes=k.uniform),Nd(A,we),re.needsLights=ig(A),re.lightsStateVersion=Fe,re.needsLights&&(Oe.ambientLightColor.value=ae.state.ambient,Oe.lightProbe.value=ae.state.probe,Oe.sunLights.value=ae.state.sun,Oe.sunLightShadows.value=ae.state.sunShadow,Oe.directionalLights.value=ae.state.directional,Oe.directionalLightShadows.value=ae.state.directionalShadow,Oe.spotLights.value=ae.state.spot,Oe.spotLightShadows.value=ae.state.spotShadow,Oe.rectAreaLights.value=ae.state.rectArea,Oe.ltc_1.value=ae.state.rectAreaLTC1,Oe.ltc_2.value=ae.state.rectAreaLTC2,Oe.pointLights.value=ae.state.point,Oe.pointLightShadows.value=ae.state.pointShadow,Oe.hemisphereLights.value=ae.state.hemi,Oe.sunShadowMatrix.value=ae.state.sunShadowMatrix,Oe.sunShadowCascade.value=ae.state.sunShadowCascade,Oe.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Oe.spotLightMatrix.value=ae.state.spotLightMatrix,Oe.spotLightMap.value=ae.state.spotLightMap,Oe.pointShadowMatrix.value=ae.state.pointShadowMatrix),re.numLightProbeGrids=Pd(S.state.lightProbeGridArray),re.currentProgram=ft,re.uniformsList=null,ft}function eg(A,X,ce,re,ae){let Ae=ve.get(A),Fe=Ae.currentProgram.id+","+re+","+ae,we=Ae.programVariants.get(Fe);return we===void 0?(we=Hr(A,X,ce),Ae.programVariants.set(Fe,we)):(Ae.currentProgram=we,Ae.uniformsList=null,Ae.outputColorSpace=re,Ae.toneMapping=ae),we}function Ld(A){if(A.uniformsList===null){let X=A.currentProgram.getUniforms();A.uniformsList=Cr.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function Nd(A,X){let ce=ve.get(A);ce.outputColorSpace=X.outputColorSpace,ce.batching=X.batching,ce.batchingColor=X.batchingColor,ce.instancing=X.instancing,ce.instancingColor=X.instancingColor,ce.instancingMorph=X.instancingMorph,ce.skinning=X.skinning,ce.morphTargets=X.morphTargets,ce.morphNormals=X.morphNormals,ce.morphColors=X.morphColors,ce.morphTargetsCount=X.morphTargetsCount,ce.numClippingPlanes=X.numClippingPlanes,ce.numIntersection=X.numClipIntersection,ce.vertexAlphas=X.vertexAlphas,ce.vertexTangents=X.vertexTangents,ce.toneMapping=X.toneMapping}function tg(A,X,ce,re,ae){X.isScene!==!0&&(X=ut),Se.resetTextureUnits();let Ae=X.fog,Fe=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?X.environment:null,we=ee===null?P.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:lt.workingColorSpace,Ie=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,ze=I.get(re.envMap||Fe,Ie),st=re.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,ft=!!ce.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Oe=!!ce.morphAttributes.position,pt=!!ce.morphAttributes.normal,Vt=!!ce.morphAttributes.color,Lt=ui;re.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Lt=P.toneMapping);let Ct=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,an=Ct!==void 0?Ct.length:0,Be=ve.get(re),pn=S.state.lights;if(Ge===!0&&(dt===!0||A!==se)){let Ut=A===se&&re.id===J;k.setState(re,A,Ut)}let St=!1,ps=!1;re.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==pn.state.version||ae.isBatchedMesh&&Be.batching===!1||!ae.isBatchedMesh&&Be.batching===!0||ae.isBatchedMesh&&Be.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&Be.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&Be.instancing===!1||!ae.isInstancedMesh&&Be.instancing===!0||ae.isSkinnedMesh&&Be.skinning===!1||!ae.isSkinnedMesh&&Be.skinning===!0||ae.isInstancedMesh&&Be.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Be.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Be.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Be.instancingMorph===!1&&ae.morphTexture!==null||Be.envMap!==ze||re.fog===!0&&Be.fog!==Ae||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==k.numPlanes||Be.numIntersection!==k.numIntersection)||Be.vertexAlphas!==st||Be.vertexTangents!==ft||Be.morphTargets!==Oe||Be.morphNormals!==pt||Be.morphColors!==Vt||Be.morphTargetsCount!==an||Be.numLightProbeGrids!==Pd(S.state.lightProbeGridArray)?St=!0:(Be.outputColorSpace!==we||Be.toneMapping!==Lt)&&(ps=!0):(St=!0,Be.__version=re.version);let ln=Be.currentProgram;(St===!0||ps===!0)&&(ln=ps===!0?eg(re,X,ae,we,Lt):Hr(re,X,ae),D&&re.isNodeMaterial&&D.onUpdateProgram(re,ln,Be));let da=!1,Wi=!1,ms=!1,yt=ln.getUniforms(),rn=Be.uniforms;if(ne.useProgram(ln.program)&&(da=!0,Wi=!0,ms=!0),re.id!==J&&(J=re.id,Wi=!0),da||se!==A){ne.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),yt.setValue(V,"projectionMatrix",A.projectionMatrix),yt.setValue(V,"viewMatrix",A.matrixWorldInverse);let Qt=yt.map.cameraPosition;Qt!==void 0&&Qt.setValue(V,Rt.setFromMatrixPosition(A.matrixWorld)),et.logarithmicDepthBuffer&&yt.setValue(V,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&yt.setValue(V,"isOrthographic",A.isOrthographicCamera===!0),se!==A&&(se=A,Wi=!0,ms=!0)}if(Be.needsLights&&(pn.state.sunShadowMap.length>0&&yt.setValue(V,"sunShadowMap",pn.state.sunShadowMap,Se),pn.state.directionalShadowMap.length>0&&yt.setValue(V,"directionalShadowMap",pn.state.directionalShadowMap,Se),pn.state.spotShadowMap.length>0&&yt.setValue(V,"spotShadowMap",pn.state.spotShadowMap,Se),pn.state.pointShadowMap.length>0&&yt.setValue(V,"pointShadowMap",pn.state.pointShadowMap,Se)),ae.isSkinnedMesh){yt.setOptional(V,ae,"bindMatrix"),yt.setOptional(V,ae,"bindMatrixInverse");let Ut=ae.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),yt.setValue(V,"boneTexture",Ut.boneTexture,Se))}ae.isBatchedMesh&&(yt.setOptional(V,ae,"batchingTexture"),yt.setValue(V,"batchingTexture",ae._matricesTexture,Se),yt.setOptional(V,ae,"batchingIdTexture"),yt.setValue(V,"batchingIdTexture",ae._indirectTexture,Se),yt.setOptional(V,ae,"batchingColorTexture"),ae._colorsTexture!==null&&yt.setValue(V,"batchingColorTexture",ae._colorsTexture,Se));let Yn=ce.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&ie.update(ae,ce,ln),(Wi||Be.receiveShadow!==ae.receiveShadow)&&(Be.receiveShadow=ae.receiveShadow,yt.setValue(V,"receiveShadow",ae.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&X.environment!==null&&(rn.envMapIntensity.value=X.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=Qv()),Wi){if(yt.setValue(V,"toneMappingExposure",P.toneMappingExposure),Be.needsLights&&ng(rn,ms),Ae&&re.fog===!0&&_e.refreshFogUniforms(rn,Ae),_e.refreshMaterialUniforms(rn,re,te,Q,S.state.transmissionRenderTarget[A.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Ut=v,Qt=0;for(let gi of S.state.lightProbeGridArray)gi.texture!==null&&(Ut.textures[Qt]=gi.texture,Ut.min[Qt]=gi.boundingBox.min,Ut.max[Qt]=gi.boundingBox.max,Ut.resolution[Qt]=gi.resolution,Qt++);for(let gi in Ut)Ut[gi].length=Qt;rn.probesSH.value=Ut.textures,rn.probesMin.value=Ut.min,rn.probesMax.value=Ut.max,rn.probesResolution.value=Ut.resolution}Cr.upload(V,Ld(Be),rn,Se)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Cr.upload(V,Ld(Be),rn,Se),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&yt.setValue(V,"center",ae.center),yt.setValue(V,"modelViewMatrix",ae.modelViewMatrix),yt.setValue(V,"normalMatrix",ae.normalMatrix),yt.setValue(V,"modelMatrix",ae.matrixWorld),re.uniformsGroups!==void 0){let Ut=re.uniformsGroups;for(let Qt=0,gi=Ut.length;Qt<gi;Qt++){let Ud=Ut[Qt];Me.update(Ud,ln),Me.bind(Ud,ln)}}return ln}function ng(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.sunLights.needsUpdate=X,A.sunLightShadows.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function ig(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(A,X,ce){let re=ve.get(A);re.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),ve.get(A.texture).__webglTexture=X,ve.get(A.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ce,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){let ce=ve.get(A);ce.__webglFramebuffer=X,ce.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,ce=0){ee=A,K=X,q=ce;let re=null,ae=!1,Ae=!1;if(A){let we=ve.get(A);if(we.__useDefaultFramebuffer!==void 0){ne.bindFramebuffer(V.FRAMEBUFFER,we.__webglFramebuffer),F.copy(A.viewport),j.copy(A.scissor),Z=A.scissorTest,ne.viewport(F),ne.scissor(j),ne.setScissorTest(Z),J=-1;return}else if(we.__webglFramebuffer===void 0)Se.setupRenderTarget(A);else if(we.__hasExternalTextures)Se.rebindTextures(A,ve.get(A.texture).__webglTexture,ve.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let st=A.depthTexture;if(we.__boundDepthTexture!==st){if(st!==null&&ve.has(st)&&(A.width!==st.image.width||A.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(A)}}let Ie=A.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Ae=!0);let ze=ve.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ze[X])?re=ze[X][ce]:re=ze[X],ae=!0):A.samples>0&&Se.useMultisampledRTT(A)===!1?re=ve.get(A).__webglMultisampledFramebuffer:Array.isArray(ze)?re=ze[ce]:re=ze,F.copy(A.viewport),j.copy(A.scissor),Z=A.scissorTest}else F.copy(de).multiplyScalar(te).floor(),j.copy(Ee).multiplyScalar(te).floor(),Z=He;if(ce!==0&&(re=H),ne.bindFramebuffer(V.FRAMEBUFFER,re)&&ne.drawBuffers(A,re),ne.viewport(F),ne.scissor(j),ne.setScissorTest(Z),ae){let we=ve.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+X,we.__webglTexture,ce)}else if(Ae){let we=X;for(let Ie=0;Ie<A.textures.length;Ie++){let ze=ve.get(A.textures[Ie]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ie,ze.__webglTexture,ce,we)}}else if(A!==null&&ce!==0){let we=ve.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,we.__webglTexture,ce)}J=-1};function Dd(A){let X=ve.get(A);return(X.__readFormat!==A.format||X.__readType!==A.type)&&(X.__readFormat=A.format,X.__readType=A.type,X.__formatReadable=et.textureFormatReadable(A.format),X.__typeReadable=et.textureTypeReadable(A.type)),X}this.readRenderTargetPixels=function(A,X,ce,re,ae,Ae,Fe,we=0){if(!(A&&A.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=ve.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ie=Ie[Fe],Array.isArray(Ie)&&(Ie=Ie[0])),Ie){ne.bindFramebuffer(V.FRAMEBUFFER,Ie);try{let ze=A.textures[we],st=ze.format,ft=ze.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+we);let Oe=Dd(ze);if(Oe.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-re&&ce>=0&&ce<=A.height-ae&&V.readPixels(X,ce,re,ae,he.convert(st),he.convert(ft),Ae)}finally{let ze=ee!==null?ve.get(ee).__webglFramebuffer:null;ne.bindFramebuffer(V.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(A,X,ce,re,ae,Ae,Fe,we=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=ve.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ie=Ie[Fe],Array.isArray(Ie)&&(Ie=Ie[0])),Ie)if(X>=0&&X<=A.width-re&&ce>=0&&ce<=A.height-ae){ne.bindFramebuffer(V.FRAMEBUFFER,Ie);let ze=A.textures[we],st=ze.format,ft=ze.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+we);let Oe=Dd(ze);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,pt),V.bufferData(V.PIXEL_PACK_BUFFER,Ae.byteLength,V.STREAM_READ),V.readPixels(X,ce,re,ae,he.convert(st),he.convert(ft),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let Vt=ee!==null?ve.get(ee).__webglFramebuffer:null;ne.bindFramebuffer(V.FRAMEBUFFER,Vt);let Lt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await op(V,Lt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,pt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ae),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(pt),V.deleteSync(Lt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,ce=0){let re=Math.pow(2,-ce),ae=Math.floor(A.image.width*re),Ae=Math.floor(A.image.height*re),Fe=X!==null?X.x:0,we=X!==null?X.y:0;Se.setTexture2D(A,0),V.copyTexSubImage2D(V.TEXTURE_2D,ce,0,0,Fe,we,ae,Ae),ne.unbindTexture()},this.copyTextureToTexture=function(A,X,ce=null,re=null,ae=0,Ae=0){let Fe,we,Ie,ze,st,ft,Oe,pt,Vt,Lt=A.isCompressedTexture?A.mipmaps[Ae]:A.image;if(ce!==null)Fe=ce.max.x-ce.min.x,we=ce.max.y-ce.min.y,Ie=ce.isBox3?ce.max.z-ce.min.z:1,ze=ce.min.x,st=ce.min.y,ft=ce.isBox3?ce.min.z:0;else{let yt=Math.pow(2,-ae);Fe=Math.floor(Lt.width*yt),we=Math.floor(Lt.height*yt),A.isDataArrayTexture?Ie=Lt.depth:A.isData3DTexture?Ie=Math.floor(Lt.depth*yt):Ie=1,ze=0,st=0,ft=0}re!==null?(Oe=re.x,pt=re.y,Vt=re.z):(Oe=0,pt=0,Vt=0);let Ct=he.convert(X.format),an=he.convert(X.type),Be;X.isData3DTexture?(Se.setTexture3D(X,0),Be=V.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Se.setTexture2DArray(X,0),Be=V.TEXTURE_2D_ARRAY):(Se.setTexture2D(X,0),Be=V.TEXTURE_2D),ne.activeTexture(V.TEXTURE0),ne.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,X.flipY),ne.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),ne.pixelStorei(V.UNPACK_ALIGNMENT,X.unpackAlignment);let pn=ne.getParameter(V.UNPACK_ROW_LENGTH),St=ne.getParameter(V.UNPACK_IMAGE_HEIGHT),ps=ne.getParameter(V.UNPACK_SKIP_PIXELS),ln=ne.getParameter(V.UNPACK_SKIP_ROWS),da=ne.getParameter(V.UNPACK_SKIP_IMAGES);ne.pixelStorei(V.UNPACK_ROW_LENGTH,Lt.width),ne.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Lt.height),ne.pixelStorei(V.UNPACK_SKIP_PIXELS,ze),ne.pixelStorei(V.UNPACK_SKIP_ROWS,st),ne.pixelStorei(V.UNPACK_SKIP_IMAGES,ft);let Wi=A.isDataArrayTexture||A.isData3DTexture,ms=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){let yt=ve.get(A),rn=ve.get(X),Yn=ve.get(yt.__renderTarget),Ut=ve.get(rn.__renderTarget);ne.bindFramebuffer(V.READ_FRAMEBUFFER,Yn.__webglFramebuffer),ne.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Qt=0;Qt<Ie;Qt++)Wi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ve.get(A).__webglTexture,ae,ft+Qt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ve.get(X).__webglTexture,Ae,Vt+Qt)),V.blitFramebuffer(ze,st,ze+Fe,st+we,Oe,pt,Oe+Fe,pt+we,V.DEPTH_BUFFER_BIT,V.NEAREST);ne.bindFramebuffer(V.READ_FRAMEBUFFER,null),ne.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(ae!==0||A.isRenderTargetTexture||ve.has(A)){let yt=ve.get(A),rn=ve.get(X);ne.bindFramebuffer(V.READ_FRAMEBUFFER,U),ne.bindFramebuffer(V.DRAW_FRAMEBUFFER,B);for(let Yn=0;Yn<Ie;Yn++)Wi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,yt.__webglTexture,ae,ft+Yn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,yt.__webglTexture,ae),ms?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,rn.__webglTexture,Ae,Vt+Yn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,rn.__webglTexture,Ae),ae!==0?V.blitFramebuffer(ze,st,ze+Fe,st+we,Oe,pt,Oe+Fe,pt+we,V.COLOR_BUFFER_BIT,V.NEAREST):ms?V.copyTexSubImage3D(Be,Ae,Oe,pt,Vt+Yn,ze,st,Fe,we):V.copyTexSubImage2D(Be,Ae,Oe,pt,ze,st,Fe,we);ne.bindFramebuffer(V.READ_FRAMEBUFFER,null),ne.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ms?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(Be,Ae,Oe,pt,Vt,Fe,we,Ie,Ct,an,Lt.data):X.isCompressedArrayTexture?V.compressedTexSubImage3D(Be,Ae,Oe,pt,Vt,Fe,we,Ie,Ct,Lt.data):V.texSubImage3D(Be,Ae,Oe,pt,Vt,Fe,we,Ie,Ct,an,Lt):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ae,Oe,pt,Fe,we,Ct,an,Lt.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ae,Oe,pt,Lt.width,Lt.height,Ct,Lt.data):V.texSubImage2D(V.TEXTURE_2D,Ae,Oe,pt,Fe,we,Ct,an,Lt);ne.pixelStorei(V.UNPACK_ROW_LENGTH,pn),ne.pixelStorei(V.UNPACK_IMAGE_HEIGHT,St),ne.pixelStorei(V.UNPACK_SKIP_PIXELS,ps),ne.pixelStorei(V.UNPACK_SKIP_ROWS,ln),ne.pixelStorei(V.UNPACK_SKIP_IMAGES,da),Ae===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&V.generateMipmap(Be),ne.unbindTexture()},this.initRenderTarget=function(A){ve.get(A).__webglFramebuffer===void 0&&Se.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Se.setTextureCube(A,0):A.isData3DTexture?Se.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Se.setTexture2DArray(A,0):Se.setTexture2D(A,0),ne.unbindTexture()},this.resetState=function(){K=0,q=0,ee=null,ne.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};function Wp(i,e){let t=(u,d)=>[u,null,d],n=i.battle,s=e.events.map(({id:u,name:d,domain:f,heroAId:h,heroBId:p})=>[d,()=>n.start({villainId:u,domain:f,heroAId:h,heroBId:p})]),r="summer",o="clear",a=!1;function l(u,d,f){r=u,o=d,a=f,i.climate(u,d,f)}function c(u){let d=[];i.hasInterior(u)&&d.push(["\u8FDB\u5165\u5BA4\u5185",()=>i.enterInterior(u)],["\u8FD4\u56DE\u8857\u4E0A",()=>i.exitInterior()]);for(let[f,h]of[["upgrade","\u7FFB\u65B0"],["demolish","\u62C6\u9664"],["rebuild","\u91CD\u5EFA"]])d.push([h,()=>i.applyGodAction(u,f)]);return d}return[...s,["\u968F\u673A\u5927\u4E8B\u4EF6",()=>n.start({})],t("\u66F4\u591A\u6218\u5F79",()=>n.getState().villains.map(u=>[u.name,()=>n.start({villainId:u.id})])),["\u4E0B\u4E00\u5E55",()=>n.advanceAct()],["\u7ED3\u675F\u4E8B\u4EF6",()=>n.stop()],["\u590D\u539F\u5EFA\u7B51",()=>n.restoreCity()],["\u968F\u673A\u4E8B\u4EF6\u5F00\u5173",()=>n.setAutoRandom(!n.getState().autoRandom)],t("\u57CE\u5E02\u8B66\u52A1",()=>[["\u53D1\u751F\u65B0\u6848",()=>i.justice.triggerCase()],["\u63A8\u8FDB\u6848\u4EF6",()=>i.justice.advanceStage()]]),t("\u5EFA\u7B51\u4E0E\u5BA4\u5185",()=>Object.keys(i.godHandState().buildingStates).map(u=>t(e.buildings[u]||u,()=>c(u)))),["\u56DE\u5230\u8857\u533A",()=>i.exitInterior()],t("\u5929\u5019",()=>[...Object.entries({clear:"\u6674\u5929",rain:"\u96E8\u5929",snow:"\u4E0B\u96EA"}).map(([u,d])=>[d,()=>l(r,u,a)]),...Object.entries({spring:"\u6625\u5B63",summer:"\u590F\u5B63",autumn:"\u79CB\u5B63",winter:"\u51AC\u5B63"}).map(([u,d])=>[d,()=>l(u,o,a)]),["\u663C\u591C\u5207\u6362",()=>l(r,o,!a)]]),["\u8857\u533A\u97F3\u6548\u5F00\u5173",()=>i.sfx.setEnabled(!i.sfx.isEnabled())]]}function qp(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new gt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<i.length;++u){let d=i[u],f=0,h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p]),h++}if(h!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,d=[];for(let f=0;f<i.length;++f){let h=i[f].index;for(let p=0;p<h.count;++p)d.push(h.getX(p)+u);u+=i[f].attributes.position.count}l.setIndex(d)}for(let u in r){let d=Xp(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<d;++f){let h=[];for(let _=0;_<o[u].length;++_)h.push(o[u][_][f]);let p=Xp(h);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Xp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Wt(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let f=0,h=u.count;f<h;f++)for(let p=0;p<t;p++){let _=u.getComponent(f,p);a.setComponent(f+d,p,_)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function gh(i,e){if(e===Xu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Rr||e===zo){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Rr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Yp(i){let e=new Map,t=new Map,n=i.clone();return Zp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Zp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Zp(i.children[n],e.children[n],t)}var pc=class extends li{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Sh(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new mc(t,ct.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new mc(t,ct.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Oh(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Li.extractUrlBase(e);o=Li.resolveURL(c,this.path)}else o=Li.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new _r(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Qp){try{o[ct.KHR_BINARY_GLTF]=new Bh(e)}catch(d){s&&s(d);return}r=JSON.parse(o[ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Xh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(d){case ct.KHR_MATERIALS_UNLIT:o[d]=new Mh;break;case ct.KHR_DRACO_MESH_COMPRESSION:o[d]=new kh(r,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:o[d]=new zh;break;case ct.KHR_MESH_QUANTIZATION:o[d]=new Gh;break;default:f.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function eM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Ot(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},vh=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ne(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],gn);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Co(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ro(u),c.distance=d;break;case"spot":c=new Eo(u),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),pi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Mh=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return rt}extendParams(e,t,n){let s=[];e.color=new Ne(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],gn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,kt))}return Promise.all(s)}},bh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Sh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ue(r,r)}return Promise.all(s)}},wh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Th=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Ah=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Eh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],gn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,kt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Rh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Ch=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(r[0],r[1],r[2],gn),Promise.all(s)}},Ih=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ph=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(r[0],r[1],r[2],gn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,kt)),Promise.all(s)}},Lh=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Nh=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Ot(this.parser,e,this.name)!==null?vn:null}extendMaterialParams(e,t){let n=Ot(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Dh=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Uh=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Fh=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},mc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,d=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,f,s.mode,s.filter).then(function(h){return h.buffer}):o.ready.then(function(){let h=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(h),u,d,f,s.mode,s.filter),h})})}else return null}},Oh=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Vn.TRIANGLES&&c.mode!==Vn.TRIANGLE_STRIP&&c.mode!==Vn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),d=u.isGroup?u.children:[u],f=c[0].count,h=[];for(let p of d){let _=new De,m=new L,g=new Zt,y=new L(1,1,1),M=new Tn(p.geometry,p.material,f);for(let T=0;T<f;T++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,T),l.SCALE&&y.fromBufferAttribute(l.SCALE,T),M.setMatrixAt(T,_.compose(m,g,y));let v=null;for(let T in l)if(T==="_COLOR_0"){let S=l[T];M.instanceColor=new xn(S.array,S.itemSize,S.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(v===null){let x=M.geometry;v=new gt,v.name=x.name;for(let b in x.attributes)v.setAttribute(b,x.attributes[b]);for(let b in x.morphAttributes)v.morphAttributes[b]=x.morphAttributes[b];x.index!==null&&v.setIndex(x.index),v.morphTargetsRelative=x.morphTargetsRelative;for(let b of x.groups)v.addGroup(b.start,b.count,b.materialIndex);x.boundingBox!==null&&(v.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(v.boundingSphere=x.boundingSphere.clone()),v.drawRange.start=x.drawRange.start,v.drawRange.count=x.drawRange.count,v.userData=Object.assign({},x.userData),M.geometry=v}let S=l[T];v.setAttribute(T,new xn(S.array,S.itemSize,S.normalized))}mt.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),h.push(M)}return u.isGroup?(u.clear(),u.add(...h),u):h[0]}))}},Qp="glTF",Xo=12,Kp={JSON:1313821514,BIN:5130562},Bh=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Xo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Qp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Xo,r=new DataView(e,Xo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Kp.JSON){let c=new Uint8Array(e,Xo+o,a);this.content=n.decode(c)}else if(l===Kp.BIN){let c=Xo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},kh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let d=Hh[u]||u.toLowerCase();a[d]=o[u]}for(let u in e.attributes){let d=Hh[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],h=Pr[f.componentType];c[d]=h.name,l[d]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,f){s.decodeDracoFile(u,function(h){for(let p in h.attributes){let _=h.attributes[p],m=l[p];m!==void 0&&(_.normalized=m)}d(h)},a,c,gn,f)})})}},zh=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Gh=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},gc=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,d=(n-t)/u,f=d*d,h=f*d,p=e*c,_=p-c,m=-2*h+3*f,g=h-f,y=1-m,M=g-f+d;for(let v=0;v!==a;v++){let T=o[_+v+a],S=o[_+v+l]*u,x=o[p+v+a],b=o[p+v]*u;r[v]=y*T+M*S+m*x+g*b}return r}},tM=new Zt,Vh=class extends gc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return tM.fromArray(r).normalize().toArray(r),r}},Vn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Pr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jp={9728:Gt,9729:Yt,9984:Ml,9985:Ar,9986:Ps,9987:zn},$p={33071:On,33648:sr,10497:ji},xh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Hh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},is={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},nM={CUBICSPLINE:void 0,LINEAR:bs,STEP:Ms},_h={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function iM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ft({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ci})),i.DefaultMaterial}function Ds(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function pi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function sM(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let d=e[c];if(n){let f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;o.push(f)}if(s){let f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],d=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function rM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function oM(i){let e,t=i.extensions&&i.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+yh(t.attributes):e=i.indices+":"+yh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+yh(i.targets[n]);return e}function yh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Wh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function aM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var lM=new De,Xh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new eM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new To(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Io(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new _r(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ds(r,a,s),pi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Li.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=xh[s.type],a=Pr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Wt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=xh[s.type],c=Pr[s.componentType],u=c.BYTES_PER_ELEMENT,d=u*l,f=s.byteOffset||0,h=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,_,m;if(h&&h!==d){let g=Math.floor(f/h),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,M=t.cache.get(y);M||(_=new c(a,g*h,s.count*h/u),M=new hr(_,h/u),t.cache.add(y,M)),m=new dr(M,l,f%h/u,p)}else a===null?_=new c(s.count*l):_=new c(a,f,s.count*l),m=new Wt(_,l,p);if(s.sparse!==void 0){let g=xh.SCALAR,y=Pr[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,T=new y(o[1],M,s.sparse.count*g),S=new c(o[2],v,s.sparse.count*l);a!==null&&(m=new Wt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,b=T.length;x<b;x++){let E=T[x];if(m.setX(E,S[x*l]),l>=2&&m.setY(E,S[x*l+1]),l>=3&&m.setZ(E,S[x*l+2]),l>=4&&m.setW(E,S[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Jp[f.magFilter]||Yt,u.minFilter=Jp[f.minFilter]||zn,u.wrapS=$p[f.wrapS]||ji,u.wrapT=$p[f.wrapT]||ji,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Gt&&u.minFilter!==Yt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(h,p){t.parse(f,h,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let h=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(h),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(h,p){let _=h;t.isImageBitmapLoader===!0&&(_=function(m){let g=new Kt(m);g.needsUpdate=!0,h(g)}),t.load(Li.resolveURL(f,r.path),_,void 0,p)})})}let d=u.then(function(f){return c===!0&&a.revokeObjectURL(l),pi(f,o),f.userData.mimeType=o.mimeType||aM(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ct.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new gr,wn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new mr,wn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ft}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ct.KHR_MATERIALS_UNLIT]){let d=s[ct.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),c.push(d.extendParams(a,r,t))}else{let d=r.pbrMetallicRoughness||{};if(a.color=new Ne(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let f=d.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],gn),a.opacity=f[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",d.baseColorTexture,kt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=xt);let u=r.alphaMode||_h.OPAQUE;if(u===_h.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===_h.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==rt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ue(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==rt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==rt){let d=r.emissiveFactor;a.emissive=new Ne().setRGB(d[0],d[1],d[2],gn)}return r.emissiveTexture!==void 0&&o!==rt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,kt)),Promise.all(c).then(function(){let d=new o(a);return r.name&&(d.name=r.name),pi(d,r),t.associations.set(d,{materials:e}),r.extensions&&Ds(s,d,r),d})}createUniqueName(e){let t=It.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return jp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=oM(c),d=s[u];if(d)o.push(d.promise);else{let f;c.extensions&&c.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=jp(new gt,c,t),c.mode===Vn.TRIANGLE_STRIP?f=f.then(h=>gh(h,zo)):c.mode===Vn.TRIANGLE_FAN&&(f=f.then(h=>gh(h,Rr))),s[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?iM(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],d=[];for(let h=0,p=u.length;h<p;h++){let _=u[h],m=o[h],g,y=c[h];if(m.mode===Vn.TRIANGLES||m.mode===Vn.TRIANGLE_STRIP||m.mode===Vn.TRIANGLE_FAN||m.mode===void 0){let M=r.isSkinnedMesh===!0,v=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");M&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=M&&v?new co(_,y):new Ye(_,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Vn.LINES)g=new ho(_,y);else if(m.mode===Vn.LINE_STRIP)g=new Ts(_,y);else if(m.mode===Vn.LINE_LOOP)g=new fo(_,y);else if(m.mode===Vn.POINTS)g=new As(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&rM(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),pi(g,r),m.extensions&&Ds(s,g,m),t.assignFinalMaterial(g),d.push(g)}for(let h=0,p=d.length;h<p;h++)t.associations.set(d[h],{meshes:e,primitives:h});if(d.length===1)return r.extensions&&Ds(s,d[0],r),d[0];let f=new it;r.extensions&&Ds(s,f,r),t.associations.set(f,{meshes:e});for(let h=0,p=d.length;h<p;h++)f.add(d[h]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new zt(ac.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Rs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),pi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let d=o[c];if(d){a.push(d);let f=new De;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new uo(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let d=0,f=s.channels.length;d<f;d++){let h=s.channels[d],p=s.samplers[h.sampler],_=h.target,m=_.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,y=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",y)),c.push(p),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(d){let f=d[0],h=d[1],p=d[2],_=d[3],m=d[4],g=[];for(let M=0,v=f.length;M<v;M++){let T=f[M],S=h[M],x=p[M],b=_[M],E=m[M];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let P=n._createAnimationTracks(T,S,x,b,E);if(P)for(let O=0;O<P.length;O++)g.push(P[O])}let y=new wo(r,void 0,g);return pi(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],d=c[1],f=c[2];f!==null&&u.traverse(function(h){h.isSkinnedMesh&&h.bind(f,lM)});for(let h=0,p=d.length;h<p;h++)u.add(d[h]);if(u.userData.pivot!==void 0&&d.length>0){let h=u.userData.pivot,p=d[0];u.pivot=new L().fromArray(h),u.position.x-=h[0],u.position.y-=h[1],u.position.z-=h[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new fr:c.length>1?u=new it:c.length===1?u=c[0]:u=new mt,u!==c[0])for(let d=0,f=c.length;d<f;d++)u.add(c[d]);if(r.name&&(u.userData.name=r.name,u.name=o),pi(u,r),r.extensions&&Ds(n,u,r),r.matrix!==void 0){let d=new De;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new it;n.name&&(r.name=s.createUniqueName(n.name)),pi(r,n),n.extensions&&Ds(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,d=l.length;u<d;u++){let f=l[u];f.parent!==null?r.add(Yp(f)):r.add(f)}let c=u=>{let d=new Map;for(let[f,h]of s.associations)(f instanceof wn||f instanceof Kt)&&d.set(f,h);return u.traverse(f=>{let h=s.associations.get(f);h!=null&&d.set(f,h)}),d};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(h){h.morphTargetInfluences&&l.push(h.name?h.name:h.uuid)}is[r.path]===is.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(is[r.path]){case is.weights:u=Ci;break;case is.rotation:u=Ii;break;case is.translation:case is.scale:u=es;break;default:n.itemSize===1?u=Ci:u=es;break}let d=s.interpolation!==void 0?nM[s.interpolation]:bs,f=this._getArrayFromAccessor(n);for(let h=0,p=l.length;h<p;h++){let _=new u(l[h]+"."+is[r.path],t.array,f,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Wh(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ii?Vh:gc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function cM(i,e,t){let n=e.attributes,s=new Xt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){let u=Wh(Pr[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,l=new L;for(let c=0,u=r.length;c<u;c++){let d=r[c];if(d.POSITION!==void 0){let f=t.json.accessors[d.POSITION],h=f.min,p=f.max;if(h!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(h[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(h[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(h[2]),Math.abs(p[2]))),f.normalized){let _=Wh(Pr[f.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Sn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function jp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Hh[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return lt.workingColorSpace!==gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),pi(i,e),cM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?sM(i,e.targets,t):i})}var tm=24,nm=3,uM=tm*nm,em=.92,hM=new Set(["peony","ring","star"]);function im(i){let e=new gt;function t(p,_){let m=new Wt(new Float32Array(uM*_),_).setUsage(hn);return e.setAttribute(p,m),m}let n=t("position",3),s=t("tint",3),r=t("shape",2),o=new Et({transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
     attribute vec3 tint;
     attribute vec2 shape;
     varying vec3 sparkColor;
     varying float strength;
     void main() {
       vec4 view = modelViewMatrix * vec4(position, 1.);
       float sceneScale = length(modelViewMatrix[0].xyz);
       gl_Position = projectionMatrix * view;
       gl_PointSize = clamp(shape.x * sceneScale * 650. / max(.12, -view.z), 1., 8.);
       sparkColor = tint;
       strength = shape.y;
     }`,fragmentShader:`
     varying vec3 sparkColor;
     varying float strength;
     void main() {
       vec2 p = abs(gl_PointCoord - .5);
       float diamond = p.x + p.y * .85;
       float edge = 1. - smoothstep(.39, .5, diamond);
       float body = 1. - smoothstep(.30, .44, diamond);
       float core = 1. - smoothstep(.02, .14, diamond);
       gl_FragColor = vec4(mix(sparkColor * mix(.31, 1., body), vec3(1.), core * .23),
                           strength * edge);
       #include <colorspace_fragment>
     }`}),a=new As(e,o);a.name="park-firework-colored-sparks",a.renderOrder=8,a.frustumCulled=!1,a.visible=!1,i.add(a);let l=[],c=0,u=new Ne,d=new Ne;function f(p){e.setDrawRange(0,p),a.visible=p>0}function h(){l.length=0,c=0,f(0)}return h(),{burst({x:p,y:_,z:m,kind:g,power:y,hex:M,accent:v}){!hM.has(g)||l.length>=nm||(c+=1.73,l.push({x:p,y:_,z:m,power:y,hex:M,accentHex:v,age:0,rotation:c}))},step(p){if(!l.length||p<=0)return;let _=0;for(let m=l.length-1;m>=0;m--){let g=l[m];if(g.age+=p,g.age>=em){l.splice(m,1);continue}u.setHex(g.hex),d.setHex(g.accentHex||g.hex);for(let y=0;y<tm;y++){let M=y>=15,v=g.age-(M?.21:.09);if(v<=0)continue;let T=y*2.399963+g.rotation,S=(2.8+y*7%13*.24+v*(M?10:16))*g.power,x=(y%5-2)*(1.1+v);n.setXYZ(_,g.x+Math.cos(T)*S,g.y+Math.sin(T)*S*.72-v*v*3.2,g.z+x);let b=M||y%4===0?d:u;s.setXYZ(_,b.r,b.g,b.b);let E=.92*Math.min(1,v*25,(em-g.age)*6);r.setXY(_,M?.82:1.04,E),_++}}if(f(_),!!_)for(let m of[n,s,r])m.clearUpdateRanges(),m.addUpdateRange(0,_*m.itemSize),m.needsUpdate=!0},clear:h,dispose(){h(),a.removeFromParent(),e.dispose(),o.dispose()}}}function qh(i,e){let t=a=>i.getElementById(a),n=a=>t(a)?.click(),s=a=>[...i.querySelectorAll(a)].map(l=>[l.querySelector("strong")?.textContent||l.textContent.trim(),()=>l.click()]),r=s("button[data-ride]"),o=s("button[data-feature]");return[["\u6E38\u4E50\u8BBE\u65BD",null,()=>r],["\u82B1\u56ED\u4E92\u52A8",null,()=>o],["\u91CD\u6F14\u6216\u63A8\u8FDB\u88C5\u7F6E",()=>n("feature-action")],["\u57CE\u5821\u5BFC\u89C8",()=>n("tour")],["\u5BFC\u89C8\u7AD9\u70B9",null,()=>s("button[data-stop]")],["\u70DF\u82B1\u6F14\u51FA",()=>n(t("app").classList.contains("showing")?"show-exit":"show-button")],["\u65E5\u591C\u5207\u6362",()=>n("time")],...e?[["\u8FD1\u770B\u8F66\u9876\u50F5\u5C38",()=>{i.querySelector('[data-ride="skyline"]')?.click(),e("roof-zombie")}],["\u8FD1\u770B\u56ED\u5185\u50F5\u5C38",()=>e("zombie")],["\u8FD4\u56DE\u4E50\u56ED\u5168\u666F",()=>e(null)]]:[],["\u6682\u505C\u6216\u7EE7\u7EED\u4E58\u5750",()=>n("ride-play")],["\u8C03\u8282\u8F66\u901F",()=>n("ride-speed")],["\u4E0B\u8F66",()=>n("ride-exit")],["\u79BB\u5F00\u5BFC\u89C8",()=>n("exit")],["\u56DE\u5230\u5168\u666F",()=>n("reset")]]}function dM(i){let e=[],t={value:1};function n(s,r){if(!s||i.mode!=="immersive-ar"||e.some(l=>l.mesh===s))return;let o=s.material;if(!o?.isMeshStandardMaterial)return;let a=o.clone();a.color=o.color,a.emissive=o.emissive,a.transparent=!0,a.onBeforeCompile=(l,c)=>{o.onBeforeCompile.call(o,l,c),l.uniforms.mrCoastAmount=t,l.vertexShader=`varying vec3 vMrGround;
`+l.vertexShader.replace("#include <project_vertex>",`vMrGround=transformed;
#include <project_vertex>`),l.fragmentShader=`varying vec3 vMrGround;uniform float mrCoastAmount;
`+l.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
`+r+`
 gl_FragColor.a*=1.-mrCoastAmount*rim;if(gl_FragColor.a<.003)discard;`)},a.customProgramCacheKey=()=>o.customProgramCacheKey()+r,e.push({mesh:s,source:o,shore:a})}return{city(s){n(s?.getObjectByName("estuary"),`
     float radius=length(vMrGround.xz/vec2(96.,87.));
     float rim=max(smoothstep(1.10,1.25,radius),smoothstep(.62,.96,radius)*(1.-smoothstep(-.94,-.73,vMrGround.y)));`)},park(s){s.traverse(r=>{if(!r.isMesh||r.material?.color?.getHex()!==7574118)return;let o=r.geometry;o.boundingBox||o.computeBoundingBox();let a=o.boundingBox;Math.abs(a.max.x-a.min.x-310)>.02||Math.abs(a.max.z-a.min.z-300)>.02||a.max.y-a.min.y>.02||n(r,`float radius=length(vMrGround.xz/vec2(151.,147.));
       float rim=smoothstep(.81,1.,radius);`)})},tick(){t.value=1-(i.surroundMix??0);for(let{mesh:s,shore:r,source:o}of e)s.material=t.value>0?r:o},dispose(){for(let{mesh:s,source:r,shore:o}of e)s.material=r,o.dispose();e.length=0}}}function sm(i,e,t,n){let s=dM(e);s.city(n);let r=new it,o=new it,a=new it;i.add(r),r.add(a,o),o.position.set(1.59,.012,-.45),o.scale.setScalar(.005);let l=new it;l.position.set(.22,.32,-.06),r.add(l);let c=new Map,u=[];function d(Z){l.traverse(R=>{R.isInstancedMesh&&R.dispose()}),l.clear(),u.length=0,e.parkInspect=Z,e.parkInspectDrawn=0;let z=c.get(Z)??[];z.forEach((R,G)=>{let Q=Z==="roof-zombie"?R.parent:R,te=Q.clone(!0),oe=new it;oe.position.set((G-(z.length-1)/2)*(Z==="roof-zombie"?.4:.17),0,0),oe.scale.setScalar(Z==="roof-zombie"?.095:.15),oe.rotation.y=-.71,te.visible=!0,te.position.set(0,0,0),te.quaternion.identity(),oe.add(te),l.add(oe);let me=[],de=[];Q.traverse(xe=>me.push(xe)),te.traverse(xe=>de.push(xe));for(let xe=1;xe<me.length;xe++)u.push([me[xe],de[xe],me[xe]===R]);let Ee=de[me.indexOf(R)];Ee.visible=!0;let He;Ee.traverse(xe=>{!He&&xe.isMesh&&(He=xe)}),He&&(He.onAfterRender=function(){e.parkInspectDrawn++,this.onAfterRender=()=>{}})})}let f=new je,h=[];function p(Z){let z=new Ft({color:Z,roughness:.89});return h.push(z),z}let _=p(9336411),m=p(6707276),g=p(14995103);function y(Z,z,R,G,Q,te,oe){let me=new Ye(f,Z);me.position.set(z,R,G),me.scale.set(Q,te,oe),a.add(me)}let M=new Nt(2,2);M.rotateX(-Math.PI/2);let v={value:0},T=new Et({uniforms:{tide:v},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 coast;void main(){coast=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 coast;uniform float tide;void main(){
     float r=length(coast)+.03*sin(7.*coast.x+1.)*cos(8.*coast.y);
     float wave=.5+.5*sin(54.*coast.y+2.6*sin(9.*coast.x+tide*.34)+tide*.85);
     vec3 water=mix(vec3(.027,.112,.144),vec3(.10,.32,.34),smoothstep(.22,1.,r));
     water+=vec3(.06,.09,.081)*smoothstep(.90,1.,wave)*(.45+.40*cos(15.*coast.x));
     gl_FragColor=vec4(water,.87*(1.-smoothstep(.86,1.,r)));
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
   }`}),S=new Ye(M,T);S.position.set(1.08,-.02,-.45),S.scale.set(1.4,1,.8),a.add(S),y(_,.97,.012,-.43,1.23,.018,.085);for(let Z of[-1,1]){let z=-.43+Z*.047;y(g,.97,.067,z,1.23,.006,.006);for(let R=0;R<9;R++)y(m,.37+R*.15,.025,z,.012,.091,.012)}let x=!1,b=null,E=null,P=null,O=!1,D=!1,H=0,U=0;e.parkHarbor="anchored";let B=new Set;function K(Z){Z.traverse(z=>{z.geometry&&B.add(z.geometry);for(let R of[].concat(z.material||[])){B.add(R);for(let G of Object.values(R))G?.isTexture&&B.add(G)}z.isInstancedMesh&&B.add(z)});for(let z of B)z.dispose();B.clear()}let q=0,ee=!1;function J(){ee=!0,new pc().load("/xr/creation/park-island.glb",({scene:Z})=>{if(x){K(Z);return}let z=new Xt().setFromObject(Z),R=z.getCenter(new L),G=z.getSize(new L),Q=.72/Math.max(G.x,G.z);Z.scale.setScalar(Q),Z.position.set(1.59-R.x*Q,-z.min.y*Q,-.45-R.z*Q),b=Z,b.visible=!O,r.add(Z)},void 0,()=>{})}function se(){D&&(E?.remove(),E=null,P=null),d(null),O=!1,D=!1,b&&(b.visible=!0);let Z=E?.contentDocument;Z?.getElementById("app")?.classList.contains("showing")&&Z.getElementById("show-exit")?.click(),E?.contentWindow?.parkFireworks?.clear(),Z?.getElementById("sound")?.getAttribute("aria-pressed")==="true"&&Z.getElementById("sound").click(),t(null),e.parkHarbor="anchored"}function F(){if(O||D){se();return}E||(E=document.createElement("iframe"),E.title="\u5E7B\u60F3\u4E50\u56ED\u539F\u4F5C",E.setAttribute("aria-hidden","true"),E.tabIndex=-1,E.style.cssText="position:fixed;left:-200vw;top:0;width:640px;height:400px;border:0;pointer-events:none",E.src="/xr/starlight/index.html?harbor=1",document.body.append(E)),D=!0,U=performance.now(),e.parkHarbor="loading"}function j(Z){if(v.value=Z*.001,s.tick(),!ee&&!O&&!D&&++q>3&&J(),!(!D&&!O)){if(P=E?.contentWindow?.parkPierRuntime,P?.tick(E.contentWindow.performance.now()),D&&P?.scene&&E.contentDocument.querySelector("#loading")?.hidden){D=!1,O=!0,H=Z,b&&(b.visible=!1);let z=Object.getPrototypeOf(P.scene);for(;z&&!Object.hasOwn(z,"traverse");)z=Object.getPrototypeOf(z);z&&!z.intersectsFrustum&&Object.defineProperty(z,"intersectsFrustum",{value:function(Q){return this.isSprite?Q.intersectsSprite(this):Q.intersectsObject(this)}});let R=Object.getPrototypeOf(P.scene.matrixWorld);R.determinantAffine||Object.defineProperty(R,"determinantAffine",{value:De.prototype.determinantAffine}),s.park(P.scene),s.tick(),E.contentWindow.parkFireworks??=im(P.scene),c.clear(),P.scene.traverse(Q=>{let te=Q.userData.parkActor;te!=="zombie"&&te!=="roof-zombie"||(c.has(te)||c.set(te,[]),c.get(te).push(Q))}),e.parkActors=Object.fromEntries([...c].map(([Q,te])=>[Q,te.length]));let G=E.contentDocument;t(qh(G,d)),e.parkHarbor="visiting",e.parkRideCount=G.querySelectorAll("button[data-ride]").length,e.parkFeatureCount=G.querySelectorAll("button[data-feature]").length}else D&&performance.now()-U>45e3&&(E.remove(),E=null,P=null,se(),e.parkHarbor="retry");for(let[z,R,G]of u)R.position.copy(z.position),R.quaternion.copy(z.quaternion),R.scale.copy(z.scale),R.visible=G||z.visible;O&&(e.parkTime=Math.round((Z-H)/1e3))}}return{open:F,tick:j,get visiting(){return O},get loading(){return D},get audible(){return E?.contentDocument?.getElementById("sound")?.getAttribute("aria-pressed")==="true"},sound(){E?.contentDocument?.getElementById("sound")?.click()},attach(){if(O&&P?.scene)return o.add(P.scene),P.scene},detach(Z){Z&&(o.remove(Z),Z.updateMatrixWorld(!0))},scale(Z){r.scale.setScalar(Z)},dispose(){x=!0,s.dispose(),d(null),r.removeFromParent(),E?.contentWindow?.parkFireworks?.dispose(),E?.remove(),M.dispose(),T.dispose(),b&&K(b),f.dispose();for(let Z of h)Z.dispose()}}}var qo=null;function Lr(){if(qo&&qo.state!=="closed")return qo;let i=globalThis.AudioContext||globalThis.webkitAudioContext;if(!i)return null;try{return qo=new i,qo}catch{return null}}var Yh=1800;function fM(){let i=[],e=[],t=[];for(let o=0;o<=12;o++){let a=(o/12-.5)*Math.PI,l=Math.sin(a),c=Math.cos(a);for(let u=0;u<=44;u++){let d=75+210*u/44,f=d*Math.PI/180;i.push(18*c*Math.sin(f),18*l,-18*c*Math.cos(f));let h=Math.min(1,Math.max(0,(Math.min(d,360-d)-75)/15));e.push(h*h*(3-2*h));let p=o*45+u;u&&o&&t.push(p-44-2,p-44-1,p,p-44-2,p,p-1)}}let r=new gt;return r.setAttribute("position",new Ke(i,3)),r.setAttribute("coverage",new Ke(e,1)),r.setIndex(t),r}function pM(){let i=null,e=null,t=null,n=0;function s(){if(clearTimeout(n),e)try{e.stop(),e.disconnect()}catch{}if(t)try{t.disconnect()}catch{}e=t=null,i=null}function r(o,a){if(document.hidden)return;let l=Lr();if(l)try{(!e||i!==l)&&(s(),i=l,e=i.createOscillator(),t=i.createGain(),e.type="sine",t.gain.value=0,e.frequency.value=o?196:247,e.connect(t),t.connect(i.destination),e.start()),i.resume().catch(()=>{});let c=i.currentTime,u=Math.max(.22,a),d=t.gain;if(d.cancelAndHoldAtTime)d.cancelAndHoldAtTime(c);else{let f=d.value;d.cancelScheduledValues(c),d.setValueAtTime(f,c)}e.frequency.setTargetAtTime(o?247:196,c,.24),d.linearRampToValueAtTime(.035,c+Math.min(.22,u*.4)),d.linearRampToValueAtTime(0,c+u),clearTimeout(n),n=setTimeout(s,1e3*u+200)}catch{s()}}return{play:r,close:s}}function rm(i=!0){let e=document.createElement("canvas");e.width=768,e.height=144;let t=e.getContext("2d"),n=new _n(e),s=new Ye(new Nt(.94,.176),new rt({map:n,transparent:!0,depthTest:!1,depthWrite:!1,side:xt}));s.userData.pick="@surround",s.renderOrder=10001;function r(o){t.clearRect(0,0,768,144),t.fillStyle="#183839",t.beginPath(),t.roundRect(1,1,766,142,70),t.fill(),t.fillStyle="#ffeac0",t.font="500 48px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(o?i?"\u6253\u5F00\u623F\u95F4 \xB7 180\xB0":"\u8FD4\u56DE 180\xB0 \u666F\u89C2":i?"\u5173\u95ED\u623F\u95F4 \xB7 360\xB0":"\u5C55\u5F00 360\xB0 \u5168\u666F",384,74,685),n.needsUpdate=!0}return r(!1),{mesh:s,rename:r,dispose(){s.removeFromParent(),s.geometry.dispose(),s.material.dispose(),n.dispose()}}}function om(i,e){let t=fM(),n={value:1},s=new Et({side:xt,forceSinglePass:!0,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,blending:xl,blendSrc:e?Lo:No,blendDst:wr,blendSrcAlpha:e?Lo:_l,blendDstAlpha:wr,uniforms:{fade:n},vertexShader:"attribute float coverage;varying float rim;void main(){rim=coverage;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float fade;varying float rim;void main(){gl_FragColor=vec4(.058,.103,.115,rim*fade);}"}),r=new Ye(t,s);r.renderOrder=850,r.frustumCulled=!1,i.add(r);let o=new gt;o.setAttribute("position",new Ke([-1,-1,0,3,-1,0,-1,3,0],3));let a={value:0},l=new Et({blending:jn,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{fill:a},vertexShader:"void main(){gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:"uniform float fill;void main(){vec3 dusk=mix(vec3(.052,.091,.105),vec3(.095,.145,.153),.5);gl_FragColor=vec4(dusk*fill,fill);}"}),c=new Ye(o,l);c.frustumCulled=!1,c.renderOrder=-1e4,c.visible=!1,i.add(c);let u=pM(),d=!1,f=0,h=0,p=null;function _(y=!0){return d=!d,y?u.play(d,Yh*Math.abs(Number(d)-f)/1e3):u.close(),d}function m(y,M,v,T=!0){let S=p===null?0:Math.max(0,Math.min(90,y-p));p=y,f=d?Math.min(1,f+S/Yh):Math.max(0,f-S/Yh),h=f*f*(3-2*f),n.value=1-h,a.value=h,c.visible=T&&e&&h>0,r.visible=T&&h<1,r.visible&&(M.updateWorldMatrix(!0,!1),r.position.copy(v).applyMatrix4(M.matrixWorld),M.getWorldQuaternion(r.quaternion)),T||(p=null)}function g(){u.close(),r.removeFromParent(),c.removeFromParent(),t.dispose(),s.dispose(),o.dispose(),l.dispose()}return{tick:m,toggle:_,dispose:g,silence:u.close,get degrees(){return d?360:180},get mix(){return h}}}var mM=["index","middle","ring","pinky"],gM=.023,am=.036,lm=140;function mi(i,e,t,n){let s=t.hand?.get(n);return s&&i.getJointPose?.(s,e)?.transform.position}function Zh(i,e){return Math.hypot(i.x-e.x,i.y-e.y,i.z-e.z)}function Us(i,e,t){return e&&i.getPose(e,t)?.transform}function xM(i){return i.targetRayMode==="gaze"||i.targetRayMode==="transient-pointer"?i.targetRayMode:i.hand?"hand":"controller"}function Kh(i,e,t){if(t?.targetRayMode==="transient-pointer")return t;for(let n of i.session.inputSources)if(n.targetRayMode==="gaze"&&Us(i,n.targetRaySpace,e))return n;return null}function cm({aim:i,begin:e,move:t,end:n,palm:s,runeDraw:r=null,runeStop:o=null,blocked:a=()=>!1}){let l=new Nn,c=new Nn,u=new L,d=new L,f=new L,h=new L,p=new Map,_=new WeakMap,m=new WeakMap,g=new L,y=null,M=null,v=!1,T=null,S=null,x=null,b=!1,E=!1,P=0,O=0,D=0;function H(F,j){F.origin.copy(j.position),F.direction.set(0,0,-1).applyQuaternion(j.orientation).normalize()}function U(F,j,Z){let z=null,R=null,G=null,Q=-1/0;for(let te of F.session.inputSources){if(te.targetRayMode!=="tracked-pointer")continue;let oe=Us(F,te.targetRaySpace,j);if(!oe)continue;(!G||te.handedness==="right")&&(G=te);let me=m.get(te);g.set(0,0,-1).applyQuaternion(oe.orientation),me?(me.point.distanceToSquared(oe.position)>225e-6||me.direction.dot(g)<.999)&&(me.point.copy(oe.position),me.direction.copy(g),me.moved=Z,R=te):(me={point:new L().copy(oe.position),direction:g.clone(),moved:-1/0},m.set(te,me)),te===S&&(z=te,Q=me.moved)}return S=R&&Z-Q>280?R:z??G,S}function B(F,j,Z){let z=F.session.inputSources,R=Kh(F,j,Z),G=R&&Us(F,R.targetRaySpace,j);if(Z?.targetRayMode==="transient-pointer"&&!G)return null;if(!G&&Z&&(R=Z,G=Us(F,Z.targetRaySpace,j)),!G&&!Z)for(let Q of z){let te=Us(F,Q.targetRaySpace,j);if(te){R=Q,G=te;break}}return T=G?R:null,G?(H(l,G),xM(R)):Z?.targetRayMode==="tracked-pointer"&&!Z.hand?null:E?(l.copy(c),"head"):null}function K(F,j,Z,z=!1){if(Z.hand&&(!z||x==="joints")){let G=mi(F,j,Z,"thumb-tip"),Q=mi(F,j,Z,"index-finger-tip");if(G&&Q)return x="joints",u.copy(G).lerp(Q,.5);if(z||Z.targetRayMode!=="transient-pointer")return null}if(!z||x==="grip"){let G=Us(F,Z.gripSpace,j);if(G)return x="grip",u.copy(G.position);if(z)return null}let R=Us(F,Z.targetRaySpace,j);return R?(x="ray",u.set(0,0,-.35).applyQuaternion(R.orientation).add(R.position)):null}function q(F,j,Z,z){if(!b||y||a(F,Z))return!1;let R=B(F,j,Z),G=K(F,j,Z);return!R||!G||T&&T!==Z&&a(F,T)||!e(l,G,R,Z)?!1:(y=Z,M=null,v=!1,O=z,_.set(Z,!0),!0)}function ee(F){y&&(y=M=x=null,v=!1,n(F))}function J(){ee(!0),p.clear(),b=!1,E=!1,T=S=null,D=0}function se(F,j,Z,z){let R=p.get(Z);R||(R={armed:!1,down:!1,openSince:null,peak:null,lastSeen:z},p.set(Z,R));let G=mi(F,j,Z,"thumb-tip"),Q=mi(F,j,Z,"index-finger-tip");if(!G||!Q){z-R.lastSeen>lm&&(R.armed=!1,R.down=!1),R.openSince=R.peak=null;return}R.lastSeen=z;let te=Zh(G,Q);if(te>=am?(R.down&&y===Z&&M!==Z&&ee(!1),R.down=!1,R.armed=!0):te<=gM&&R.armed&&!R.down&&(R.down=!0,_.set(Z,y===Z),y||q(F,j,Z,z)),te<am||y||z<D){R.openSince=R.peak=null;return}let oe=mi(F,j,Z,"wrist"),me=mi(F,j,Z,"index-finger-phalanx-proximal"),de=mi(F,j,Z,"pinky-finger-phalanx-proximal");if(!oe||!me||!de){R.openSince=R.peak=null;return}let Ee={};for(let ht of mM){let ut=ht==="index"?Q:mi(F,j,Z,ht+"-finger-tip"),Pt=mi(F,j,Z,ht+"-finger-phalanx-intermediate");Ee[ht]=!!(ut&&Pt&&Zh(ut,oe)>Zh(Pt,oe)+.012)}if(r&&Ee.index&&!Ee.ring&&!Ee.pinky&&!a(F,Z)){let ht=Ee.middle?mi(F,j,Z,"middle-finger-tip"):null,ut=ht?2:1;h.copy(Q),ht&&h.lerp(ht,.5),R.drawingRune=!0,r(h,ut,Z,z),R.openSince=R.peak=null;return}else R.drawingRune&&(R.drawingRune=!1,o?.(Z,z));if(d.subVectors(me,oe),f.subVectors(de,oe),!(d.cross(f).normalize().y*(Z.handedness==="left"?-1:1)<-.42&&Ee.index&&Ee.middle&&Ee.ring&&Ee.pinky)){R.openSince=R.peak=null;return}if(R.openSince??=z,R.peak===null||oe.y>=R.peak||z-R.peakTime>600){R.peak=oe.y,R.peakTime=z,R.peakX=oe.x,R.peakZ=oe.z;return}let Te=R.peak-oe.y,Ge=z-R.peakTime,dt=Math.hypot(oe.x-R.peakX,oe.y-R.peak,oe.z-R.peakZ),We=Te>=.065&&Ge>0&&Te/Ge>=22e-5&&Math.hypot(oe.x-R.peakX,oe.z-R.peakZ)<=Te,Rt=r&&dt>=.085&&Ge>0&&dt/Ge>=26e-5;z-R.openSince<95||!We&&!Rt||a(F,Z)||B(F,j,Z)&&!(T&&T!==Z&&a(F,T))&&(s(l,Z)!==!1&&(D=z+850),R.openSince=R.peak=null)}return{update(F,j,Z,z=!0,R){if(!z||F.session.visibilityState==="hidden"||F.session.visibilityState==="visible-blurred"){b&&J();return}let G=R??F.getViewerPose(j);if(!G){b&&J();return}b=!0,E=!0,P=Z,H(c,G.transform);let Q=F.session.inputSources,te=!1;for(let oe of Q)oe===y&&(te=!0),oe.hand&&oe.targetRayMode==="tracked-pointer"&&se(F,j,oe,Z);for(let oe of p.keys()){let me=!1;for(let de of Q)if(de===oe){me=!0;break}me||p.delete(oe)}if(y){if(!te){for(let me of Q)if(me===y){te=!0;break}}let oe=te&&K(F,j,y,!0);oe?(O=Z,t(oe)):(!te||Z-O>lm)&&ee(!0)}else{let oe=B(F,j,U(F,j,Z));oe&&i(l,oe)}},selectStart(F,j){let Z=F.inputSource;return Z.targetRayMode==="tracked-pointer"&&(S=Z),y===Z?(M=Z,!0):(_.set(Z,!1),q(F.frame,j,Z,P)?(M=Z,!0):!1)},selectEnd(F,j){let Z=F.inputSource;if(y===Z){let z=K(F.frame,j,Z,!0);z&&v&&t(z),ee(!z||!v)}return _.get(Z)===!0},consumesSelect(F){return y===F.inputSource&&(v=!0),_.get(F.inputSource)===!0},remove(F){y===F&&ee(!0),p.delete(F),_.delete(F),m.delete(F),S===F&&(S=null)},cancel:J}}function um(i,{tracked:e,start:t,select:n,end:s,interrupt:r,remove:o}){let a=new Set,l=new WeakSet,c=!1;function u(y){if(y=y&&i.visibilityState==="visible",c&&!y){for(let M of a)l.add(M);r()}c=y}function d(y){return y.frame.session!==i||!c?!1:i.visibilityState==="visible"&&e(y.frame)?!0:(u(!1),!1)}function f(y){let M=y.inputSource;a.add(M),d(y)?(l.delete(M),t(y)):l.add(M)}function h(y){d(y)&&!l.has(y.inputSource)&&n(y)}function p(y){let M=y.inputSource;d(y)&&!l.has(M)&&s(y),a.delete(M),l.delete(M)}function _(y){for(let M of y.removed)a.delete(M),l.add(M),o(M)}function m(){i.visibilityState!=="visible"&&u(!1)}let g={selectstart:f,select:h,selectend:p,visibilitychange:m,inputsourceschange:_};for(let[y,M]of Object.entries(g))i.addEventListener(y,M);return{update:u,dispose(){for(let[y,M]of Object.entries(g))i.removeEventListener(y,M);a.clear()}}}var xc={wind:{title:"\u9006\u98CE\u9001\u4FE1",opening:"\u6F0F\u9001\u7684\u4FE1\u627E\u4E0A\u95E8\u6765\u4E86",prompt:"\u518D\u522E\u4E00\u9635\uFF0C\u8FD8\u662F\u7ED9\u4FE1\u5DEE\u9001\u987A\u98CE\uFF1F",press:"\u518D\u522E\u4E00\u9635",pardon:"\u9001\u5C01\u987A\u98CE\u4FE1",pressEnd:"\u4FE1\u5DEE\u9876\u7740\u9006\u98CE\u6295\u5B8C\u4E86\u56DB\u5C01\u4FE1",pardonEnd:"\u987A\u98CE\u628A\u4FE1\u9001\u5230\u4E86\uFF0C\u4FE1\u5DEE\u63D0\u524D\u4E0B\u73ED"},orbit:{title:"\u5931\u91CD\u542C\u8BC1",opening:"\u63D2\u961F\u7684\u5C45\u6C11\u88AB\u8BF7\u4E0A\u5929\u5E73",prompt:"\u52A0\u4E00\u679A\u781D\u7801\uFF0C\u8FD8\u662F\u51C6\u8BB8\u7740\u9646\uFF1F",press:"\u52A0\u4E00\u679A\u781D\u7801",pardon:"\u51C6\u8BB8\u7740\u9646",pressEnd:"\u781D\u7801\u843D\u5B9A\uFF0C\u6392\u961F\u516C\u7EA6\u901A\u8FC7",pardonEnd:"\u5929\u5E73\u653E\u5E73\uFF0C\u5C45\u6C11\u8F7B\u8F7B\u7740\u9646"},bell:{title:"\u949F\u697C\u8FD8\u503A",opening:"\u8FDF\u5230\u7684\u949F\u697C\u6536\u5230\u50AC\u54CD\u5355",prompt:"\u8865\u6572\u4E09\u54CD\uFF0C\u8FD8\u662F\u51C6\u5B83\u514D\u5355\uFF1F",press:"\u8865\u6572\u4E09\u54CD",pardon:"\u514D\u5355\u4E00\u54CD",pressEnd:"\u949F\u697C\u6572\u8DB3\u4E09\u54CD\uFF0C\u6B20\u6761\u7ED3\u6E05",pardonEnd:"\u53EA\u6536\u4E00\u58F0\u949F\u54CD\uFF0C\u6B20\u6761\u4E00\u7B14\u52FE\u9500"}};function Jh(i,e){return i==="bell"?e.kind==="building":i==="orbit"?e.kind==="person":i==="wind"&&(e.kind==="person"||e.kind==="prop")}var $h=i=>Math.min(1,Math.max(0,i)),os=i=>(i=$h(i),i*i*(3-2*i)),_c=16769956,yc=13127480,ss=14001230,Nr=3307897,hm=2966858,Rn=(i,e,t)=>new je(i,e,t),rs=(i,e,t,n=12)=>new yn(i,e,t,n);function Ui(i,e,t){let n=new mt,s=[],r=new Ne;for(let[l,c,u=0,d=0,f=0,h=0,p=0,_=0]of e){let m=l.index?l.toNonIndexed():l;m!==l&&l.dispose(),m.deleteAttribute("uv"),n.position.set(u,d,f),n.rotation.set(h,p,_),n.updateMatrix(),m.applyMatrix4(n.matrix),r.setHex(c);let g=m.attributes.position.count,y=new Float32Array(g*3);for(let M=0;M<g;M++)r.toArray(y,M*3);m.setAttribute("color",new Ke(y,3)),s.push(m)}let o=qp(s);for(let l of s)l.dispose();let a=new Ye(o,t);return a.name=i,a}function _M(i){let e=new gt;return e.setAttribute("position",new Ke([-.57,.29,.047,0,-.11,.08,.57,.29,.047],3)),e.computeVertexNormals(),Ui("\u98DE\u4FE1",[[Rn(1.18,.64,.08),_c],[e,15050077],[Rn(.18,.16,.025),yc,0,-.07,.082]],i)}function yM(i,e){let t=Ui("\u6295\u9012\u7BB1",[[Rn(1.4,1.6,.86),yc,0,.85],[Rn(1.6,.18,1.04),ss,0,1.73],[Rn(.97,.15,.08),hm,0,1.28,.44],[Rn(.63,.32,.07),_c,0,.63,.44]],e);t.position.x=3,i.add(t);let n=_M(e),s=[n,n.clone(),n.clone(),n.clone()];i.add(...s);let r=new L(3,1.32,.43);return(o,a,l,c)=>{let u=Math.sin(o*3);c.set(-.5+.5*u,.18*Math.abs(u),0);for(let d=0;d<s.length;d++){let f=(o*.26+d*.25)%1,h=s[d],p=a==="pardon"?2.8:-2.2,_=2+.78*Math.sin(f*Math.PI)+.3*Math.sin(o*3+d);if(h.position.set(-3.5+4.7*f,_,.66*Math.sin(f*6+d)),h.rotation.set(.1*Math.cos(o+d),-.32+.33*Math.sin(o+d),.16*Math.sin(o*2+d)),a){let m=os((l*1.65-d*.12)/.94);a==="press"&&(h.position.x+=Math.sin(l*Math.PI*4+d)*1.3*(1-m)),h.position.lerp(r,m),h.scale.setScalar(1-.98*m),d===0&&(c.x+=(p*.25-c.x)*os(l))}}}}function vM(i,e){let t=Ui("\u542C\u8BC1\u53F0",[[rs(.55,1.02,.34),Nr,0,.18],[rs(.19,.22,2.16),ss,0,1.33],[new xo(.36,.57,8),_c,0,2.61]],e);i.add(t);let n=new it;n.position.y=2.43,i.add(n),n.add(Ui("\u5929\u5E73\u6A2A\u6881",[[Rn(4.5,.18,.2),ss]],e));let s=()=>{let c=Ui("\u79E4\u76D8",[[rs(.94,.74,.22),Nr,0,-.92],[Rn(.055,.99,.055),ss,-.52,-.43,0,0,0,-.44],[Rn(.055,.99,.055),ss,.52,-.43,0,0,0,.44]],e);return n.add(c),c},r=s(),o=s();r.position.x=-2.1,o.position.x=2.1;let a=Ui("\u8BC1\u7269\u781D\u7801",[[rs(.32,.53,.66),yc,0,.3],[rs(.19,.19,.16),ss,0,.72]],e);o.add(a);let l=a.clone();return o.add(l),(c,u,d,f)=>{let h=os(d),p=.22*Math.sin(c*1.7)*(1-h)+(u==="press"?-.47*h:0);n.rotation.z=p,r.rotation.z=o.rotation.z=-p,a.position.set(-.23,-.77,0),l.visible=u==="press",l.position.set(.35,-.77+(1-os(d*2.3))*2.4,0);let _=u==="pardon"?os(d):0;f.set((2.1-2.1*Math.cos(p))*(1-_),(1.59-2.1*Math.sin(p))*(1-_),0)}}function MM(i,e){i.add(Ui("\u949F\u67B6",[[Rn(.24,3.25,.35),Nr,-1.55,1.63],[Rn(.24,3.25,.35),Nr,1.55,1.63],[Rn(3.6,.32,.48),ss,0,3.24],[Rn(3.65,.24,1.45),Nr,0,.13]],e));let t=[[.05,-.05],[.46,-.18],[.62,-.73],[.79,-1.19],[.95,-1.28],[.95,-1.42],[.75,-1.42],[.52,-.93],[.35,-.35],[.05,-.26]].map(([o,a])=>new Ue(o,a)),n=Ui("\u50AC\u54CD\u94DC\u949F",[[new vo(t,18),ss],[rs(.12,.12,.54),hm,0,-1.38],[rs(.22,.17,.21),yc,0,-1.69]],e);n.position.y=3.06,i.add(n);let s=Ui("\u8FD8\u503A\u94DC\u94B1",[[rs(.31,.31,.09),_c,0,0,0,Math.PI/2],[Rn(.13,.13,.105),Nr]],e),r=[s,s.clone(),s.clone()];return i.add(...r),(o,a,l,c)=>{let u=a==="press"?3:1,d=a?Math.sin(l*Math.PI*2*u):.14*Math.sin(o*2);n.rotation.z=.64*d;for(let f=0;f<r.length;f++){let h=$h(l*u-f);r[f].visible=!!a&&f<u&&h>0,r[f].rotation.y=h*4,r[f].position.set((f-1)*.72,.33+2.33*(1-os(h)),.8)}c.set(0,a?Math.abs(d)*.3:0,0)}}var bM={wind:yM,orbit:vM,bell:MM};function SM(i){if(i?.state!=="running"||!globalThis.meditationCity?.sfx?.isEnabled())return;let e=i.currentTime;for(let[t,n]of[[294,.05],[702,.018]]){let s=i.createOscillator(),r=i.createGain();s.frequency.value=t,r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(n,e+.012),r.gain.exponentialRampToValueAtTime(1e-4,e+.72),s.connect(r),r.connect(i.destination),s.onended=()=>{s.disconnect(),r.disconnect()},s.start(e),s.stop(e+.74)}}function dm(i,e,t,n){let s=xc[i],r=new it;r.name="trial-"+i;let o=new Ft({vertexColors:!0,roughness:.74,metalness:.12}),a=bM[i](r,o);t.add(r),r.visible=!1;let l=0,c=0,u=n,d=null,f=null,h=0,p={kind:i,phase:"opening",targetId:e.id,targetName:e.name,prompt:s.opening,choices:{press:s.press,pardon:s.pardon},decision:null},_=3,m=new L,g=new L,y=new L;function M(S){return p.phase!=="choice"||!["press","pardon"].includes(S)?!1:(d=S,p.phase="resolving",p.decision=S,c=l,p.prompt=s[S],i==="bell"&&globalThis.meditationCity?.sfx?.isEnabled()&&(f=Lr(),f&&f.resume().catch(()=>{})),!0)}function v(S,x,b){l+=Math.max(0,Math.min(.2,(S-u)/1e3)),u=S,p.phase==="opening"&&l>=.9&&(p.phase="choice",p.prompt=s.prompt);let E=d?$h((l-c)/_):0,P=os(l/.75),O=d?1-os((E-.7)/.3):1,D=P*O;r.visible=D>.001,x.getCenter(m),x.getSize(y);let H=i==="bell"?Math.max(1.7,Math.min(3,y.x*.15)):1.55;if(r.position.copy(m),r.position.y=i==="bell"?x.max.y+.08:x.min.y+.1,i==="orbit"&&(r.position.x+=2.1*H),r.scale.setScalar(Math.max(.001,H*D)),a(l,d,E,g),i==="bell"&&d){let U=d==="press"?3:1,B=Math.min(U,Math.floor(E*U+.76));B>h&&(SM(f),h=B)}return g.multiplyScalar(H*D),b(e,g),E===1?s[d+"End"]:null}function T(){r.removeFromParent();let S=new Set;r.traverse(x=>{x.geometry&&S.add(x.geometry)});for(let x of S)x.dispose();o.dispose(),f=null}return{target:e,state:p,scene:r,decide:M,update:v,dispose:T}}var vc=240,wM=4,TM={palm:{colors:[15043897,16759121,14444338],gather:24,burst:100,linger:28,delay:.16},spring:{colors:[5885891,15842407,3316107],gather:18,burst:56,linger:17,delay:.1},parade:{colors:[13279474,9918164,16305041],gather:20,burst:64,linger:24,delay:.14},press:{colors:[15830612,14370861,16762988],gather:20,burst:78,linger:24,delay:.18},pardon:{colors:[5623224,8971444,16111757],gather:20,burst:70,linger:24,delay:.18}},AM=`
varying vec2 chip;
varying vec3 tint;
varying float coverage;
void main() {
  vec2 p=abs(chip);
  float edge=p.x + p.y*.72;
  float shape=1.-smoothstep(.77,1.,edge);
  float rim=smoothstep(.59,.79,edge);
  float core=(1.-smoothstep(.14,.27,abs(chip.x+.13)+abs(chip.y-.28)*1.8))*.43;
  vec3 body=mix(tint,tint*.27,rim);
  gl_FragColor=vec4(mix(body,vec3(1.,.94,.79),core),shape*coverage);
  #include <colorspace_fragment>
}`,EM=`
attribute float opacity;
attribute float spin;
varying vec2 chip;
varying vec3 tint;
varying float coverage;
void main() {
  chip=position.xy*2.;
  coverage=opacity;
  tint=instanceColor;
  mat4 billboard=modelViewMatrix*instanceMatrix;
  vec4 center=billboard[3];
  vec2 extent=vec2(length(billboard[0].xyz),length(billboard[1].xyz));
  float c=cos(spin),s=sin(spin);
  center.xy+=mat2(c,s,-s,c)*(position.xy*extent);
  gl_Position=projectionMatrix*center;
}`;function fm(i){let e=new Nt(1,1),t=new xn(new Float32Array(vc),1).setUsage(hn),n=new xn(new Float32Array(vc),1).setUsage(hn);e.setAttribute("opacity",t),e.setAttribute("spin",n);let s=new Et({vertexShader:EM,fragmentShader:AM,transparent:!0,depthWrite:!1}),r=new Tn(e,s,vc);r.name="divine-action-particles",r.count=0,r.frustumCulled=!1,r.instanceMatrix.setUsage(hn);let o=new Ne;r.setColorAt(0,o),r.instanceColor.setUsage(hn),i.add(r);let a=Array.from({length:vc},()=>({burst:null})),l=[],c=new mt,u=new L,d=new L,f=0;function h(y){let M=l.indexOf(y);M!==-1&&l.splice(M,1);for(let v of a)v.burst===y&&(v.burst=null)}function p(y){for(let M=l.length-1;M>=0;M--)(y==null||l[M].owner===y)&&h(l[M]);l.length||(r.count=0)}function _(y,M,v,T,S,x){p(y);let b=TM[M],E=b.gather+b.burst+b.linger,P=0;for(let q of a)q.burst||P++;for(;l.length&&(l.length===wM||P<E);){let q=l[0];for(let ee of a)ee.burst===q&&P++;h(q)}let O={owner:y,origin:v.clone(),radius:T,time:S,last:S+1220};l.push(O);let D=++f,H=()=>(D=Math.imul(D,1664525)+1013904223>>>0,D/4294967296);u.set(x?.x??0,0,x?.z??-1),u.lengthSq()<1e-4&&u.set(0,0,-1),u.normalize(),d.set(u.z,0,-u.x);let U=0;function B(q,ee,J){for(let se=0;se<q;se++){for(;U<a.length&&a[U].burst;)U++;if(U===a.length)return;let F=a[U++],j=H()*Math.PI*2,Z=Math.sin(j),z=Math.cos(j),R=.36+H()*.68,G=M==="pardon"?.24:.6,Q=(.43+H()*.92)*(J==="linger"?.58:1);F.burst=O,F.phase=J,F.born=ee+H()*.043,F.life=J==="gather"?b.delay-F.born+.063:J==="linger"?.42+H()*.43:.32+H()*.34,F.x=(u.x*z+d.x*Z)*R,F.z=(u.z*z+d.z*Z)*R,F.y=.05+H()*.21,F.dx=(u.x*(z+G)+d.x*Z)*Q,F.dz=(u.z*(z+G)+d.z*Z)*Q,F.dy=.17+H()*.62+(M==="spring"?.28:0),F.width=.034+H()*.065,F.streak=J==="impact"&&se%9===0,F.spin=H()*Math.PI*2,F.color=b.colors[se%b.colors.length]}}B(b.gather,0,"gather");let K=Math.ceil(b.burst*.65);B(K,b.delay,"impact"),B(b.burst-K,b.delay+.08,"impact"),B(b.linger,b.delay+.126,"linger")}function m(y){for(let v=l.length-1;v>=0;v--)y>=l[v].last&&h(l[v]);let M=0;for(let v of a){if(!v.burst)continue;let{time:T,origin:S,radius:x}=v.burst,b=(y-T)*.001-v.born;if(b<0)continue;let E=b/v.life;if(E>=1){v.burst=null;continue}let P=v.phase==="gather",O=v.phase==="linger",D=P?1-E:.3,H=P?0:1-(1-E)**2;c.position.set(S.x+(v.x*D+v.dx*H)*x,S.y+Math.max(.017,v.y*D+(P?(1-E)*.54:v.dy*H-(O?.2:.52)*E*E))*x,S.z+(v.z*D+v.dz*H)*x);let U=Math.min(1,b/.025,(1-E)/.22),B=x*v.width*(O?.65:1);c.scale.set(B,B*(v.streak?2.45:1.15),1),c.updateMatrix(),r.setMatrixAt(M,c.matrix),r.setColorAt(M,o.setHex(v.color)),t.setX(M,U*(O?.64:P?.79:.96)),n.setX(M,v.spin+(v.streak?.5:1.8)*E),M++}r.count=M,M&&(t.clearUpdateRanges(),t.addUpdateRange(0,M),t.needsUpdate=!0,n.clearUpdateRanges(),n.addUpdateRange(0,M),n.needsUpdate=!0,r.instanceMatrix.clearUpdateRanges(),r.instanceMatrix.addUpdateRange(0,M*16),r.instanceMatrix.needsUpdate=!0,r.instanceColor.clearUpdateRanges(),r.instanceColor.addUpdateRange(0,M*3),r.instanceColor.needsUpdate=!0)}function g(){p(),r.removeFromParent(),r.dispose(),e.dispose(),s.dispose()}return{play:_,update:m,clear:p,dispose:g}}var Fi=(i,e,t)=>Math.max(e,Math.min(t,i)),Yo=i=>i*i*(3-2*i),RM=[[-.52,-.12,-.9,.32,.17],[-.36,-.42,-.53,-1.02,.123],[-.08,-.47,-.13,-1.19,.13],[.19,-.45,.28,-1.06,.123],[.42,-.38,.62,-.83,.11]];function pm(i,e){let t=(Math.hypot(i/.61,(e+.02)/.67)-1)*.61;for(let[n,s,r,o,a]of RM){let l=r-n,c=o-s,u=Fi(((i-n)*l+(e-s)*c)/(l*l+c*c),0,1);t=Math.min(t,Math.hypot(i-n-u*l,e-s-u*c)-a)}return t}function CM(){let i=[],e=[],t=[],n=[],o=new Ne;for(let l=0;l<=40;l++)for(let c=0;c<=38;c++){let u=c/38,d=l/40,f=-1.32+2.64*u,h=-1.56+2.64*d,p=pm(f,h),_=Fi((p+.16)/.2,0,1),m=-.32*(1-Yo(_)),g=.105*Math.exp(-((p-.055)**2)/.0042),y=xm(.18,.36,p),M=(m+g)*(1-y)+.018*y,v=.04*Math.sin(c*67.3+l*43.1),T=Fi(1-(p+.06)/.38,0,1);o.setHex(p>.03?6045740:1971730).lerp(new Ne(1182987),T*.65),o.multiplyScalar(.78+.25*_+v),i.push(f,M,h),e.push(f/1.32,h/1.56),t.push(o.r,o.g,o.b)}for(let l=0;l<40;l++)for(let c=0;c<38;c++){let u=-1.32+2.64*(c+.5)/38,d=-1.56+2.64*(l+.5)/40;if(pm(u,d)>.38)continue;let f=l*39+c,h=f+38+1;n.push(f,h,f+1,h,h+1,f+1)}let a=new gt;return a.setAttribute("position",new Ke(i,3)),a.setAttribute("uv",new Ke(e,2)),a.setAttribute("color",new Ke(t,3)),a.setIndex(n),a.computeVertexNormals(),a}function xm(i,e,t){let n=Fi((t-i)/(e-i),0,1);return n*n*(3-2*n)}var mm=`
varying vec2 vUv;
void main() {
  vUv = uv * 2.0 - 1.0;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,gm=`
uniform float uTime;
uniform float uWrite;
uniform float uPower;
uniform float uSeed;
varying vec2 vUv;

float sdSeg(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h);
}

float sdPalm(vec2 p) {
  vec2 q = p * 1.48;
  float d = (length(vec2(q.x / 0.61, (q.y + 0.02) / 0.67)) - 1.0) * 0.61;
  d = min(d, sdSeg(q, vec2(-0.52, -0.12), vec2(-0.90,  0.32)) - 0.16);
  d = min(d, sdSeg(q, vec2(-0.36, -0.42), vec2(-0.53, -1.02)) - 0.115);
  d = min(d, sdSeg(q, vec2(-0.08, -0.47), vec2(-0.13, -1.19)) - 0.12);
  d = min(d, sdSeg(q, vec2( 0.19, -0.45), vec2( 0.28, -1.06)) - 0.115);
  d = min(d, sdSeg(q, vec2( 0.42, -0.38), vec2( 0.62, -0.83)) - 0.105);
  return d;
}

void main() {
  vec2 p = vUv;
  float r = length(p);
  if (r > 1.0 || uWrite <= 0.01) discard;
  float a = atan(p.y, p.x);
  float turn = uTime * 1.1 + uSeed;

  // Outer rotating dial + broken arcane ring + 8-point lotus star
  float ring1 = smoothstep(0.032, 0.0, abs(r - 0.94));
  float ring2 = smoothstep(0.018, 0.0, abs(r - 0.84));
  float ticks = smoothstep(0.28, 0.0, abs(fract((a + turn * 0.5) / 6.2832 * 24.0) - 0.5)) * step(0.84, r) * step(r, 0.94);
  float broken = smoothstep(0.02, 0.0, abs(r - 0.74)) * step(0.32, fract((a - turn * 0.8) / 6.2832 * 12.0));
  float star = smoothstep(0.03, 0.0, abs(r - (0.64 + 0.08 * cos((a + turn * 0.4) * 5.0))));

  // Inner Buddha Palm outline & radiant heart
  float pd = sdPalm(vec2(p.x, -p.y));
  float palmRim = smoothstep(0.065, 0.0, abs(pd)) * 1.45;
  float palmFill = smoothstep(0.03, -0.14, pd) * (0.28 + 0.22 * sin(uTime * 8.0 + r * 9.0));
  float core = exp(-r * r * 6.5) * 0.6;

  // Progressive write sweep around circumference
  float sweep = fract(a / 6.2832 + 0.5);
  float drawn = smoothstep(sweep - 0.08, sweep, uWrite * 1.12);
  float tipSpark = exp(-pow(abs(sweep - fract(uWrite)), 2.0) * 180.0) * (1.0 - smoothstep(0.95, 1.0, uWrite));

  float intensity = (ring1 + ring2 * 0.85 + ticks * 0.7 + broken * 0.8 + star * 0.65 + palmRim + palmFill + core) * drawn + tipSpark * 1.8;
  intensity *= uPower;
  if (intensity < 0.02) discard;

  vec3 fire = mix(vec3(1.0, 0.34, 0.06), vec3(1.0, 0.86, 0.32), clamp(intensity * 0.65, 0.0, 1.0));
  vec3 hot = mix(fire, vec3(1.0, 0.98, 0.90), smoothstep(1.15, 2.1, intensity));
  gl_FragColor = vec4(hot * intensity, clamp(intensity * 0.92, 0.0, 1.0));
}`,IM=`
varying vec3 vColor;
varying vec2 vLocal;
varying vec3 vNormalDir;
void main() {
  vColor = color;
  vLocal = position.xz;
  vNormalDir = normalize(normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,PM=`
uniform float uHeat;
uniform float uTime;
uniform float uSeed;
varying vec3 vColor;
varying vec2 vLocal;
varying vec3 vNormalDir;

void main() {
  vec3 light = normalize(vec3(-0.46, 0.84, 0.27));
  float ndl = 0.58 + 0.46 * max(0.0, dot(vNormalDir, light));
  float r = length(vLocal);
  float a = atan(vLocal.y, vLocal.x);
  // Rune-matched scorched ring & radial fissures glowing with cooling magma/embers
  float runeRing = smoothstep(0.075, 0.0, abs(r - 0.88)) + smoothstep(0.055, 0.0, abs(r - 0.52));
  float cracks = smoothstep(0.08, 0.0, abs(sin(a * 5.0 + uSeed + r * 4.2))) * smoothstep(1.25, 0.15, r);
  float fissure = clamp(runeRing * 0.75 + cracks * 0.9, 0.0, 1.0);
  float emberPulse = 0.75 + 0.25 * sin(uTime * 5.2 + r * 7.0 + a * 3.0);
  float scorch = smoothstep(1.38, 0.55, r);

  vec3 base = mix(vColor * ndl, vec3(0.07, 0.05, 0.045), scorch * 0.72);
  vec3 glowCol = mix(vec3(0.95, 0.24, 0.03), vec3(1.0, 0.82, 0.34), clamp(uHeat * 1.1, 0.0, 1.0));
  // Keep residual dark-red ember glow inside rune cracks even after initial cooling
  float glowStrength = fissure * (0.14 + uHeat * 1.35) * emberPulse;
  vec3 finalCol = base + glowCol * glowStrength;
  float alpha = 1.0 - smoothstep(1.18, 1.44, r);
  if (alpha < 0.02) discard;
  gl_FragColor = vec4(finalCol, alpha);
  #include <colorspace_fragment>
}`,LM=`
attribute float aAlpha;
attribute float aKind;
varying vec2 vQuad;
varying vec3 vTint;
varying float vAlpha;
varying float vKind;
void main() {
  vQuad = position.xy * 2.0;
  vTint = instanceColor;
  vAlpha = aAlpha;
  vKind = aKind;
  mat4 bb = modelViewMatrix * instanceMatrix;
  vec4 center = bb[3];
  vec2 ext = vec2(length(bb[0].xyz), length(bb[1].xyz));
  center.xy += position.xy * ext;
  gl_Position = projectionMatrix * center;
}`,NM=`
varying vec2 vQuad;
varying vec3 vTint;
varying float vAlpha;
varying float vKind;
void main() {
  float r = length(vQuad);
  if (r > 1.0) discard;
  float soft = smoothstep(1.0, 0.15, r);
  float spark = pow(max(1.0 - r, 0.0), 2.4);
  float a = (vKind > 0.5 ? spark : soft * 0.78) * vAlpha;
  if (a < 0.01) discard;
  vec3 col = vKind > 0.5 ? vTint * 1.65 : vTint;
  gl_FragColor = vec4(col, a);
  #include <colorspace_fragment>
}`,as=320;function _m(i){let e=CM(),t=new Nt(2,2),n=new je(1,1,1),s=new rt({color:4930352}),r=new je(.48,.035,.32),o=new rt({color:16774108}),a=new je(.16,2.8,.16),l=new je(1.15,.12,.12),c=new je(.09,.78,.09),u=new rt({color:7293746}),d=new rt({color:15251804}),f=new Ai(.86,1,48);f.rotateX(-Math.PI/2);let h=new Nt(1,1),p=new xn(new Float32Array(as),1).setUsage(hn),_=new xn(new Float32Array(as),1).setUsage(hn);h.setAttribute("aAlpha",p),h.setAttribute("aKind",_);let m=new Et({vertexShader:LM,fragmentShader:NM,transparent:!0,depthWrite:!1}),g=new Tn(h,m,as);g.name="divine-palm-rune-fx",g.count=0,g.frustumCulled=!1,g.renderOrder=6,g.instanceMatrix.setUsage(hn);let y=new Ne;g.setColorAt(0,y),g.instanceColor.setUsage(hn),i.add(g);let M=Array.from({length:as},()=>({owner:null,active:!1,born:0,life:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,size0:.1,size1:.2,grav:0,drag:0,kind:1,color:16762967,alpha:1})),v=0,T=new Et({uniforms:{uTime:{value:0},uWrite:{value:0},uPower:{value:1},uSeed:{value:0}},vertexShader:mm,fragmentShader:gm,transparent:!0,depthWrite:!1,side:xt,blending:Qn}),S=new Ye(t,T);S.name="divine-air-rune",S.visible=!1,S.renderOrder=8,i.add(S);let x={phase:"idle",fingers:1,points:[],length:0,center:new L,normal:new L(0,0,1),angle:Math.PI,scale:1,seed:0,startedAt:0,armedAt:0,lastPointAt:0},b=new mt,E=new L,P=new L,O=0;function D(){return O=Math.imul(O+1,1664525)+1013904223>>>0,O/4294967296}function H(R,G){for(let Q=0;Q<as;Q++){let te=(v+Q)%as,oe=M[te];if(!oe.active||Q===as-1){v=(te+1)%as,oe.owner=R,oe.active=!0,oe.born=G.born,oe.life=G.life??.6,oe.x=G.x,oe.y=G.y,oe.z=G.z,oe.vx=G.vx??0,oe.vy=G.vy??0,oe.vz=G.vz??0,oe.size0=G.size0??.2,oe.size1=G.size1??.05,oe.grav=G.grav??0,oe.drag=G.drag??1.2,oe.kind=G.kind??1,oe.color=G.color??16762967,oe.alpha=G.alpha??.9;return}}}function U(R){let G=!1;for(let Q of M)R==null||Q.owner===R?(Q.active=!1,Q.owner=null):Q.active&&(G=!0);G||(g.count=0)}function B(R,G=1,Q=0){x.phase="drawing",x.fingers=G>=2?2:1,x.points.length=0,x.points.push(R.clone()),x.length=0,x.center.copy(R),x.angle=Math.PI,x.scale=x.fingers===2?1.25:1,x.seed=D()*6.283,x.startedAt=Q,x.lastPointAt=Q,S.visible=!0,S.position.copy(R),S.scale.setScalar(.75),T.uniforms.uWrite.value=.12,T.uniforms.uPower.value=x.fingers===2?1.45:1.1,T.uniforms.uSeed.value=x.seed}function K(R,G=1,Q=0){if(x.phase==="idle")return B(R,G,Q),x;if(x.phase!=="drawing")return x;G>=2&&(x.fingers=2,x.scale=1.28);let oe=x.points[x.points.length-1].distanceTo(R);if(oe<.35)return x;x.points.length<48?x.points.push(R.clone()):x.points[x.points.length-1].copy(R),x.length+=oe,x.lastPointAt=Q,x.center.set(0,0,0);for(let He of x.points)x.center.add(He);x.center.divideScalar(x.points.length);let me=x.points[0];R.distanceToSquared(me)>1&&(x.angle=Math.atan2(R.x-me.x,R.z-me.z));let de=x.fingers===2?5:3;for(let He=0;He<de;He++){let xe=D()*6.283,Te=.6+D()*1.4;H(x,{born:Q,life:.48+D()*.35,x:R.x+(D()-.5)*.45,y:R.y+(D()-.5)*.45,z:R.z+(D()-.5)*.45,vx:Math.cos(xe)*Te,vy:.5+D()*1.1,vz:Math.sin(xe)*Te,size0:x.fingers===2?.68:.48,size1:.08,drag:2.2,kind:1,color:He%2?16768890:x.fingers===2?16743209:16757575,alpha:.95})}let Ee=Fi(x.length/10.5,.15,1);return S.position.copy(x.center),S.scale.setScalar((1.6+1.8*Ee)*x.scale),T.uniforms.uWrite.value=Ee,T.uniforms.uPower.value=(1.05+.55*Ee)*(x.fingers===2?1.25:1),x.length>=9.5&&x.points.length>=4&&(x.phase="armed",x.armedAt=Q,T.uniforms.uWrite.value=1),x}function q(R=0){return x.phase==="drawing"?x.length>=4.2&&x.points.length>=3?(x.phase="armed",x.armedAt=R,T.uniforms.uWrite.value=1,!0):(J(),!1):x.phase==="armed"}function ee(){if(x.phase==="idle")return null;let R={origin:x.center.clone(),angle:x.angle,scale:x.scale,fingers:x.fingers,seed:x.seed};return J(),R}function J(){x.phase="idle",x.points.length=0,x.length=0,S.visible=!1,U(x)}function se(R,G,Q={}){let te=Q.time??0,oe=Q.angle??Math.PI,me=Q.fingers===2?1.28:1,de=Q.seed??D()*6.283,Ee=Q.flightDuration??.26,He=Q.cometOrigin?Q.cometOrigin.clone():new L(R.x-Math.sin(oe)*G*1.4,R.y+Math.max(9.5,G*3.1),R.z-Math.cos(oe)*G*1.4),xe=new it;xe.name="palm-comet-impact",i.add(xe);let Te=new Et({uniforms:{uTime:{value:0},uWrite:{value:1},uPower:{value:1.85*me},uSeed:{value:de}},vertexShader:mm,fragmentShader:gm,transparent:!0,depthWrite:!1,side:xt,blending:Qn}),Ge=new Ye(t,Te);Ge.rotation.x=-Math.PI/2,Ge.scale.setScalar(G*1.18),Ge.renderOrder=8,xe.add(Ge);let dt=new Et({uniforms:{uHeat:{value:1},uTime:{value:0},uSeed:{value:de}},vertexShader:IM,fragmentShader:PM,vertexColors:!0,transparent:!0,depthWrite:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:xt}),We=new it;We.position.copy(R),We.rotation.y=oe,We.scale.setScalar(G*(Q.fingers===2?1.15:1)),We.visible=!1;let Rt=new Ye(e,dt);Rt.renderOrder=3,We.add(Rt),xe.add(We);let ht=new rt({color:16758861,transparent:!0,opacity:.92,side:xt,depthWrite:!1,blending:Qn}),ut=new Ye(f,ht);ut.position.set(R.x,R.y+.14,R.z),ut.visible=!1,ut.renderOrder=5,xe.add(ut);let Pt=Q.fingers===2?26:20,ke=new Tn(n,s,Pt);ke.frustumCulled=!1,ke.visible=!1,xe.add(ke);let V=[];for(let ge=0;ge<Pt;ge++){let N=ge/Pt*6.283+(D()-.5)*.35,k=G*(.52+D()*.85),W=G*(.32+D()*.55)*me;V.push({ax:Math.cos(N),az:Math.sin(N),dist:k,peak:W,sx:(.22+D()*.26)*(G/3.5),sy:(.15+D()*.16)*(G/3.5),sz:(.2+D()*.24)*(G/3.5),rx:D()*6.28,ry:N,rz:D()*6.28,spin:3.5+D()*5.5,dur:.42+D()*.34})}let _t=6,Qe=new Tn(r,o,_t);Qe.name="palm-chain-envelopes",Qe.frustumCulled=!1,Qe.visible=!1,xe.add(Qe);let et=Math.sin(oe),ne=Math.cos(oe),Re=ne,ve=-et,Se=[];for(let ge=0;ge<_t;ge++){let N=G*(.95+ge*.26),k=(ge%2?1:-1)*(.8+ge%3*.9);Se.push({dist:N,x0:R.x+et*N+Re*k,z0:R.z+ne*N+ve*k,pushX:et*(2.2+D()*2.4)+Re*k*.45,pushZ:ne*(2.2+D()*2.4)+ve*k*.45,lift:1.5+D()*1.4,phase:D()*6.28})}let I=Math.max(8.5,G*2.7),w=new it;w.name="palm-chain-windchime",w.position.set(R.x+et*I,R.y,R.z+ne*I),w.rotation.y=oe;let $=new Ye(a,u);$.position.set(-.65,1.4,0);let pe=new Ye(l,u);pe.position.set(0,2.75,0);let le=new it;le.position.set(.05,2.68,0);for(let ge=-1;ge<=1;ge++){let N=new Ye(c,d);N.position.set(ge*.24,-.44,0),N.scale.y=1-Math.abs(ge)*.16,le.add(N)}return w.add($,pe,le),xe.add(w),{site:R.clone(),radius:G,angle:oe,energy:me,seed:de,startTime:te,flightDuration:Ee,waveSpeed:22,waveMax:Math.max(16,G*4.4),cometOrigin:He,visual:xe,cometMesh:Ge,cometMat:Te,craterGroup:We,craterMat:dt,hole:Rt,waveRing:ut,waveMat:ht,rubble:ke,chunks:V,envelopes:Qe,envItems:Se,chimeGroup:w,chimePivot:le,chimeDist:I,lastSmokeAt:0,lastTrailAt:0,impacted:!1,chainTriggered:{envelopes:!1,windChime:!1,affectedActors:0}}}function F(R,G,Q){let te=Fi(Q/R.flightDuration,0,1);if(R.cometMat.uniforms.uTime.value=Q,R.craterMat.uniforms.uTime.value=Q,te<1){let xe=te*te;if(E.lerpVectors(R.cometOrigin,R.site,xe),E.y+=Math.sin(te*Math.PI)*1.1,R.cometMesh.visible=!0,R.cometMesh.position.copy(E),R.cometMesh.rotation.z=Q*5.2,G-R.lastTrailAt>=18){R.lastTrailAt=G;for(let Te=0;Te<4;Te++)H(R,{born:G,life:.28+D()*.22,x:E.x+(D()-.5)*R.radius*.55,y:E.y+(D()-.5)*.6,z:E.z+(D()-.5)*R.radius*.55,vx:(D()-.5)*2.2,vy:2.2+D()*3,vz:(D()-.5)*2.2,size0:R.radius*(.24+D()*.16),size1:.08,drag:1.6,kind:1,color:Te%2?16770180:16734751,alpha:.95})}return 0}R.cometMesh.visible=!1;let oe=Q-R.flightDuration;if(!R.impacted){R.impacted=!0;for(let xe=0;xe<24;xe++){let Te=D()*6.283,Ge=(4+D()*9)*R.energy;H(R,{born:G,life:.45+D()*.5,x:R.site.x+Math.cos(Te)*R.radius*.25,y:R.site.y+.25,z:R.site.z+Math.sin(Te)*R.radius*.25,vx:Math.cos(Te)*Ge,vy:3+D()*6.5,vz:Math.sin(Te)*Ge,size0:R.radius*(.22+D()*.14),size1:.06,grav:9.5,drag:.9,kind:1,color:xe%3===0?16773288:xe%2?16743209:15221016,alpha:1})}}let me=Yo(Fi(oe/.22,0,1));if(R.craterGroup.visible=!0,R.craterGroup.scale.y=Math.max(.04,me*R.radius*(R.energy>1.1?1.15:1)),R.craterMat.uniforms.uHeat.value=Math.exp(-oe*.55),oe<14&&G-R.lastSmokeAt>=120){R.lastSmokeAt=G;let xe=D()*6.283,Te=D()*R.radius*.72;H(R,{born:G,life:1.8+D()*1.4,x:R.site.x+Math.cos(xe)*Te,y:R.site.y+.18,z:R.site.z+Math.sin(xe)*Te,vx:(D()-.5)*.65,vy:1.15+D()*.95,vz:(D()-.5)*.65,size0:R.radius*.24,size1:R.radius*.78,drag:.55,kind:0,color:2367003,alpha:.52*Math.max(.25,1-oe/15)}),oe<6&&H(R,{born:G,life:.9+D()*.6,x:R.site.x+Math.cos(xe)*Te*.7,y:R.site.y+.16,z:R.site.z+Math.sin(xe)*Te*.7,vx:(D()-.5)*1.1,vy:1.8+D()*2,vz:(D()-.5)*1.1,size0:.22,size1:.05,drag:.8,kind:1,color:16747563,alpha:.88*(1-oe/6)})}let de=oe*R.waveSpeed;de<R.waveMax?(R.waveRing.visible=!0,R.waveRing.scale.set(Math.max(.5,de),1,Math.max(.5,de)),R.waveMat.opacity=(1-de/R.waveMax)*.85):R.waveRing.visible=!1,R.rubble.visible=!0;for(let xe=0;xe<R.chunks.length;xe++){let Te=R.chunks[xe],Ge=Fi(oe/Te.dur,0,1),dt=4*Ge*(1-Ge)*Te.peak,We=Te.dist*Yo(Ge);b.position.set(R.site.x+Te.ax*We,R.site.y+Te.sy*.5+dt,R.site.z+Te.az*We),b.rotation.set(Te.rx+Te.spin*Ge,Te.ry,Te.rz+Te.spin*Ge*.7),b.scale.set(Te.sx,Te.sy,Te.sz),b.updateMatrix(),R.rubble.setMatrixAt(xe,b.matrix)}R.rubble.instanceMatrix.needsUpdate=!0;let Ee=!1;for(let xe=0;xe<R.envItems.length;xe++){let Te=R.envItems[xe],Ge=oe-Te.dist/R.waveSpeed;if(Ge<0)b.position.set(Te.x0,R.site.y+.05,Te.z0),b.rotation.set(0,Te.phase,0),b.scale.set(1,1,1);else{Ee=!0,R.chainTriggered.envelopes=!0;let dt=Fi(Ge/1.15,0,1),We=Math.sin(dt*Math.PI)*Te.lift,Rt=Math.sin(Ge*11+Te.phase)*(1-dt);b.position.set(Te.x0+Te.pushX*Yo(dt),R.site.y+.05+We,Te.z0+Te.pushZ*Yo(dt)),b.rotation.set(Rt*1.4,Te.phase+dt*4.5,Rt*1.1),b.scale.set(1,1,1)}b.updateMatrix(),R.envelopes.setMatrixAt(xe,b.matrix)}R.envelopes.visible=Ee||oe>.02,R.envelopes.instanceMatrix.needsUpdate=!0;let He=oe-R.chimeDist/R.waveSpeed;if(He>0){R.chainTriggered.windChime=!0;let xe=Math.sin(He*6.8)*Math.exp(-He*.72)*.62*R.energy;R.chimePivot.rotation.z=xe,R.chimePivot.rotation.x=xe*.45}else R.chimePivot.rotation.set(0,0,0);return de}function j(R){R&&(U(R),R.visual.removeFromParent(),R.cometMat.dispose(),R.craterMat.dispose(),R.waveMat.dispose(),R.rubble.dispose(),R.envelopes.dispose())}function Z(R){if(x.phase!=="idle"&&(T.uniforms.uTime.value=(R-x.startedAt)*.001,x.phase==="armed"&&R-x.lastPointAt>=65)){x.lastPointAt=R;let Q=D()*6.283,te=1.8*x.scale;H(x,{born:R,life:.55,x:x.center.x+Math.cos(Q)*te,y:x.center.y+Math.sin(Q)*te*.5,z:x.center.z+Math.sin(Q)*te,vx:-Math.sin(Q)*1.2,vy:.6,vz:Math.cos(Q)*1.2,size0:.38,size1:.05,drag:1.5,kind:1,color:16769154,alpha:.9})}let G=0;for(let Q of M){if(!Q.active)continue;let te=(R-Q.born)*.001;if(te<0)continue;let oe=te/Q.life;if(oe>=1){Q.active=!1,Q.owner=null;continue}let me=Q.drag,de=me>.001?(1-Math.exp(-me*te))/me:te,Ee=Q.x+Q.vx*de,He=Math.max(.04,Q.y+Q.vy*de-.5*Q.grav*te*te),xe=Q.z+Q.vz*de,Te=Q.size0+(Q.size1-Q.size0)*oe,Ge=xm(0,.1,oe)*(1-oe*oe);b.position.set(Ee,He,xe),b.rotation.set(0,0,0),b.scale.set(Te,Te,1),b.updateMatrix(),g.setMatrixAt(G,b.matrix),g.setColorAt(G,y.setHex(Q.color)),p.setX(G,Ge*Q.alpha),_.setX(G,Q.kind),G++}g.count=G,G>0&&(p.clearUpdateRanges(),p.addUpdateRange(0,G),p.needsUpdate=!0,_.clearUpdateRanges(),_.addUpdateRange(0,G),_.needsUpdate=!0,g.instanceMatrix.clearUpdateRanges(),g.instanceMatrix.addUpdateRange(0,G*16),g.instanceMatrix.needsUpdate=!0,g.instanceColor.clearUpdateRanges(),g.instanceColor.addUpdateRange(0,G*3),g.instanceColor.needsUpdate=!0)}function z(){J(),U(),S.removeFromParent(),g.removeFromParent(),g.dispose(),h.dispose(),m.dispose(),t.dispose(),T.dispose(),e.dispose(),n.dispose(),s.dispose(),r.dispose(),o.dispose(),a.dispose(),l.dispose(),c.dispose(),u.dispose(),d.dispose(),f.dispose()}return{runeState:x,beginRune:B,traceRune:K,finishRune:q,consumeRune:ee,cancelRune:J,createImpact:se,updateImpact:F,removeImpact:j,updateFx:Z,clearFx:U,get fxCount(){return g.count},dispose:z}}var Mn=(i,e,t)=>Math.max(e,Math.min(t,i)),Dr=i=>i*i*(3-2*i),ym={person:"\u5C45\u6C11",cat:"\u732B\u54AA",dog:"\u5C0F\u72D7",car:"\u6C7D\u8F66",prop:"\u8857\u5934\u7269\u4EF6",building:"\u5927\u697C"},DM={bench:"\u957F\u6905",postbox:"\u90AE\u7B52",planter:"\u82B1\u7BB1",crate:"\u6728\u7BB1",bin:"\u5783\u573E\u6876"};function vm(i,e){let t=new it;t.name="divine-session-effects";let n=fm(t),s=_m(t),r=new Ai(.84,1,48);r.rotateX(-Math.PI/2);let o=new rt({color:16764792,transparent:!0,opacity:.94,side:xt,depthWrite:!1}),a=new Ye(r,o);t.add(a),a.visible=!1;let l=new rt({color:15117144}),c=null,u=[],d=null,f=null,h=null,p=null,_=0,m=0,g=!1,y=[],M=[],v=new Map,T=[],S={targetId:null,targetKind:null,targetName:null,heldId:null,trial:null,runePhase:"idle",lastAction:null,message:"",actions:0,undos:0,available:0,effects:0,active:!1},x=new De,b=new De,E=new De,P=new De,O=new De,D=new De,H=new ts,U=[],B=new Nn,K=new Pn(new L(0,1,0),0),q=new L,ee=new L,J=new L,se=new L,F=new L,j=new Xt,Z=new mt,z=new De,R=8;function G(N){return new L().copy(N).applyMatrix4(x)}function Q(){if(u.length||_<m)return;m=_+300,u=(globalThis.meditationCity?.xrTargets?.()??[]).filter(k=>k.object&&ym[k.kind]).map(k=>{let W=[];k.object.traverse(fe=>{fe.userData.xrInstance&&W.push(fe.userData.xrInstance)});let C=k.kind==="building"?globalThis.catIslandCatalogue?.buildings?.[k.id]:k.kind==="prop"?DM[k.propType]:null,ie=k.object,Y=null;if(k.kind==="building"){Y=new Xt().makeEmpty();let fe=new De().copy(ie.matrixWorld).invert(),he=new De;ie.traverse(ue=>{if(!ue.geometry)return;ue.isInstancedMesh&&!ue.boundingBox&&ue.computeBoundingBox(),ue.geometry.boundingBox||ue.geometry.computeBoundingBox();let Me=ue.isInstancedMesh?ue.boundingBox:ue.geometry.boundingBox;Me&&Y.union(Me.clone().applyMatrix4(he.multiplyMatrices(fe,ue.matrixWorld)))}),Y.isEmpty()&&(Y=null)}return{...k,parts:W,localBounds:Y,name:C??ym[k.kind],baseBox:new Xt,shownBox:new Xt,move:new De,original:new De,partOriginals:W.map(()=>new De)}}),S.available=u.length}function te(N){for(let k=N;k;k=k.parent){if(!k.visible)return!1;if(k===e)return!0}return!1}function oe(N){let k=N.object,W=N.baseBox;if(b.multiplyMatrices(x,k.matrixWorld),N.localBounds)W.copy(N.localBounds).applyMatrix4(b);else{let C=N.radius??.65;ee.setFromMatrixPosition(b),W.set(se.set(ee.x-C,ee.y,ee.z-C),J.set(ee.x+C,ee.y+C*(N.kind==="person"?3:1.7),ee.z+C))}N.shownBox.copy(W)}function me(N,k){return k.copy(N.shownBox)}function de(){S.targetId=d?.id??null,S.targetKind=d?.kind??null,S.targetName=d?.name??null,S.heldId=h?.target.id??null,S.trial=p?.state??null,S.runePhase=s.runeState.phase,S.effects=y.length+M.length+(p?1:0),S.active=!!(d||h||S.effects||S.runePhase!=="idle")}function Ee(N,k){S.lastAction=N,S.message=k,S.actions++}function He(N,k,W="grab"){if(h)return h.target;let C=d;if(d=null,f=null,a.visible=!1,!N||!k)return de(),null;Q(),B.origin.copy(N).applyMatrix4(x),B.direction.copy(k).transformDirection(x);let ie=W==="palm"||W==="spring"||W==="bell",Y=1/0,fe=1/0,he=new L;for(let ue of u){if(!te(ue.object)||(me(ue,j),ue.kind==="building"!==ie)||Object.hasOwn(xc,W)&&!Jh(W,ue))continue;j.getCenter(ee);let Me=!!B.intersectBox(j,q);if(!Me){let Pe=ie?.22:Mn(B.origin.distanceTo(ee)*.012,.38,2.4);if(j.expandByScalar(Pe*(ue===C?1.2:1)),!B.intersectBox(j,q))continue}let Xe=q.distanceTo(B.origin),ye=(Me?0:1e4)+(Me?Xe:B.distanceToPoint(ee)+Xe*.012)-(ue===C?.2:0);ye<fe&&(Y=Xe,fe=ye,d=ue,he.copy(q))}if(W==="palm"&&!d&&B.intersectPlane(K,q)&&Math.abs(q.x)<=95&&Math.abs(q.z)<=75&&(q.y=V(q,3.2),d={kind:"street",id:"street",name:"\u8857\u9762\u7A7A\u5730",object:e,point:q.clone()},he.copy(q)),!ie&&d){H.set(N,k);let ue=se.setFromMatrixScale(e.matrixWorld).x;H.far=Math.max(0,(Y-.6)*ue);for(let Me of u)if(!(Me.kind!=="building"||!te(Me.object)||!B.intersectsBox(Me.shownBox))&&(U.length=0,H.intersectObject(Me.object,!0,U),U.length)){d=null;break}}return d&&(f=he.clone(),d.kind==="street"?(a.position.set(he.x,he.y+.12,he.z),a.scale.set(2.4,1,2.4),a.visible=!0):(me(d,j),j.getCenter(ee),j.getSize(J),a.position.set(ee.x,j.min.y+.1,ee.z),a.scale.set(Math.max(.7,J.x*.57),1,Math.max(.7,J.z*.57)),a.visible=!0)),de(),d?{kind:d.kind,id:d.id,name:d.name,point:a.position.clone().applyMatrix4(e.matrixWorld)}:null}function xe(N){return!N||!d||d.kind==="building"||h||p?!1:(me(d,j),j.getCenter(ee),h={target:d,hand:G(N),base:ee.clone(),desired:ee.clone()},Ee("grab","\u62CE\u8D77"+d.name+"\uFF0C\u677E\u624B\u653E\u4E0B"),de(),!0)}function Te(N){return!h||!N?!1:(h.desired.copy(N).applyMatrix4(x).sub(h.hand).add(h.base),h.desired.x=Mn(h.desired.x,-105,105),h.desired.z=Mn(h.desired.z,-84,84),h.desired.y=Mn(h.desired.y,.45,42),!0)}function Ge(N){n.clear(N),N.impact&&s.removeImpact(N.impact),N.visual?.removeFromParent()}function dt(N){y.push(N),y.length>R&&Ge(y.shift()),de()}function We(N){M.push(N),M.length>R&&Ge(M.shift()),de()}function Rt(){if(!h)return!1;let{target:N,desired:k}=h;me(N,j);let W=Math.max(.05,h.base.y-(N.radius??.65)*.85);return dt({mode:"drop",target:N,origin:k.clone(),floor:Math.min(W,3),start:_}),h=null,Ee("drop",N.name+"\u843D\u5730\uFF0C\u91CD\u65B0\u6293\u53D6\u6216\u64A4\u56DE"),de(),!0}function ht(){h=null,de()}function ut(N,k=1){if(!N||h||p)return null;let W=s.traceRune(G(N),k,_);return de(),W}function Pt(){let N=s.finishRune(_);return de(),N}function ke(){s.cancelRune(),de()}function V(N,k){let W=e.getObjectByName("estuary");if(!W)return N.y;let C=N.y,ie=new L(0,-1,0).transformDirection(e.matrixWorld),Y=new ts,fe=[];for(let[he,ue]of[[0,0],[-.45,0],[.45,0],[0,.75],[0,-.45]])if(se.set(N.x+k*he,N.y+3,N.z+k*ue).applyMatrix4(e.matrixWorld),Y.set(se,ie),fe.length=0,Y.intersectObject(W,!1,fe),fe[0]){let Me=se.copy(fe[0].point).applyMatrix4(x).y;Me<N.y+1.8&&(C=Math.max(C,Me))}return C}function _t(N,k){if(!d||h||p)return!1;let W=d;if(N==="parade"&&W.kind!=="building"){me(W,j),j.getCenter(ee);let Pe=ee.clone(),qe=u.filter(tt=>tt!==W&&tt.kind!=="building"&&te(tt.object)).map(tt=>({t:tt,d:me(tt,j).getCenter(ee).distanceToSquared(Pe)})).sort((tt,At)=>tt.d-At.d).slice(0,3).map(tt=>tt.t),be={mode:N,target:W,actors:[W,...qe],pivot:Pe,start:_};return We(be),n.play(be,N,Pe,3.6,_,B.direction),Ee(N,"\u5931\u91CD\u5DE1\u6E38\u5F00\u573A\uFF0C\u961F\u4F0D\u7ED5\u4E00\u5708\u5C31\u56DE\u5BB6"),!0}if(N==="spring"){if(W.kind!=="building")return!1;j.copy(W.baseBox),j.getSize(J),j.getCenter(ee);let Pe=new L(ee.x,j.min.y,ee.z);if(!c){let tt=[];for(let At=0;At<=48;At++){let qn=At*Math.PI/6;tt.push(new L(.45*Math.cos(qn),At/48,.45*Math.sin(qn)))}c=new bo(new xr(tt),48,.035,5,!1)}let qe=new Ye(c,l);qe.position.copy(Pe),qe.scale.set(J.x*.64,.001,J.z*.64);let be={mode:N,target:W,base:Pe,height:J.y,start:_,visual:qe};return t.add(qe),We(be),n.play(be,N,Pe,Mn(Math.max(J.x,J.z)*.56,2.8,7),_,B.direction),Ee(N,"\u5F39\u7C27\u697C\u5F00\u59CB\u97A0\u8EAC\uFF0C\u7A0D\u540E\u5F52\u4F4D"),!0}if(N!=="palm"||W.kind!=="building"&&W.kind!=="street")return!1;let C=s.consumeRune(),ie={time:_,cometOrigin:k?.cometOrigin??C?.origin??null,angle:k?.angle??C?.angle??Math.PI,fingers:k?.fingers??C?.fingers??1,seed:k?.seed??C?.seed},Y,fe=0,he=3.4,ue;W.kind==="building"?(j.copy(W.baseBox),j.getSize(J),j.getCenter(ee),Y=new L(ee.x,j.min.y,ee.z),fe=J.y,he=Mn(Math.max(J.x,J.z)*.48,2.5,6),ue=new L(Y.x,Math.max(.02,Y.y),j.max.z+he*1.05),ue.y=V(ue,he)+.06):(ue=(f??W.point).clone(),ue.y=V(ue,he)+.06,Y=ue.clone());let Me=s.createImpact(ue,he,ie),Xe=[];for(let Pe of u){if(!te(Pe.object)||W.kind==="building"&&Pe===W)continue;me(Pe,j),j.getCenter(ee),j.getSize(J);let qe=ee.x-ue.x,be=ee.z-ue.z,tt=Math.hypot(qe,be);if(tt>Me.waveMax)continue;let At=tt||1;Xe.push({target:Pe,dist:tt,dirX:qe/At,dirZ:be/At,base:new L(ee.x,j.min.y,ee.z),height:J.y})}Xe.sort((Pe,qe)=>Pe.dist-qe.dist);let ye={mode:"palm",target:W.kind==="building"?W:null,base:Y,height:fe,start:_,impact:Me,chainTargets:Xe,energy:Me.energy};return dt(ye),n.play(ye,"palm",ue,he,_,B.direction),Ee("palm",W.kind==="street"?"\u5F57\u661F\u795E\u638C\u7838\u843D\u8857\u9762\uFF0C\u638C\u98CE\u6380\u7FFB\u4FE1\u5C01\u4E0E\u98CE\u94C3\uFF1B\u53EF\u64A4\u56DE":"\u5F57\u661F\u638C\u5370\u7838\u843D\uFF0C\u5927\u697C\u584C\u635F\u7126\u9ED1\u5192\u70DF\uFF1B\u53EF\u64A4\u56DE"),!0}function Qe(N,k){if(!Object.hasOwn(xc,N)||h||p)return!1;Q();let W=ie=>te(ie.object)&&Jh(N,ie),C=k!=null?u.find(ie=>ie.id===k&&W(ie)):d&&W(d)?d:u.find(W);return C?(p=dm(N,C,t,_),Ee("trial-start",p.state.prompt),de(),!0):!1}function et(N){if(!p?.decide(N))return!1;let{position:k,scale:W}=p.scene;return se.copy(k),p.state.kind==="orbit"&&(se.x-=1.1*W.x),p.state.kind==="bell"?se.y+=1.9*W.x:se.y+=.28*W.x,n.play(p,N,se,Math.max(2.8,W.x*1.75),_,new L(N==="press"?1:-1,0,0)),Ee("trial-"+N,p.state.prompt),de(),!0}function ne(){return p?(n.clear(p),p.dispose(),p=null,Ee("trial-cancel","\u5DF2\u6536\u56DE\u88C1\u51B3\uFF0C\u8857\u533A\u6062\u590D\u539F\u72B6"),de(),!0):!1}function Re(){if(p)return S.undos++,ne();if(h)return ht(),!0;let N=M.pop()??y.pop();return N?(Ge(N),S.undos++,Ee("undo","\u521A\u624D\u7684\u53D8\u5316\u5DF2\u64A4\u56DE"),de(),!0):!1}function ve(){n.clear(),s.cancelRune(),p&&(p.dispose(),p=null),h=null,d=null,f=null,a.visible=!1;for(let N of M)Ge(N);M.length=0;for(let N of y)Ge(N);y.length=0,de(),S.message="\u8857\u533A\u5DF2\u590D\u539F",S.lastAction="reset"}function Se(N,k){N.baseBox.getCenter(ee),v.set(N,N.move.makeTranslation(k.x-ee.x,k.y-ee.y,k.z-ee.z))}function I(N,k){z.makeTranslation(k.x,k.y,k.z),v.has(N)?N.move.premultiply(z):v.set(N,N.move.copy(z))}function w(N,k){v.has(N)?N.move.premultiply(k):v.set(N,N.move.copy(k))}function $(N,k){if(N.mode==="spring"){let ie=Math.sin(k*6.6)*Math.exp(-k*.94),Y=1+.24*ie;Z.position.copy(N.base),Z.position.y+=Math.abs(ie)*N.height*.26,Z.rotation.set(0,0,.075*ie);let fe=1/Math.sqrt(Y);Z.scale.set(fe,Y,fe),Z.updateMatrix(),D.copy(Z.matrix).multiply(z.makeTranslation(-N.base.x,-N.base.y,-N.base.z)),w(N.target,D),N.visual.scale.y=Math.max(.002,Math.abs(ie)*N.height*.26);return}let W=s.updateImpact(N.impact,_,k),C=Math.max(0,k-N.impact.flightDuration);if(N.target&&te(N.target.object)){let ie=Dr(Mn(C/.29,0,1)),fe=1-Mn(.77*N.energy,.72,.84)*ie;Z.position.copy(N.base),Z.rotation.set(.12*ie*Math.cos(N.impact.angle),0,-.19*ie*Math.sin(N.impact.angle||1));let he=1+.11*ie;Z.scale.set(he,fe,he),Z.updateMatrix(),D.copy(Z.matrix).multiply(z.makeTranslation(-N.base.x,-N.base.y,-N.base.z)),v.set(N.target,N.target.move.copy(D))}if(W>0&&N.chainTargets?.length){let ie=0;for(let Y of N.chainTargets){if(!te(Y.target.object)||W<Y.dist)continue;ie++;let fe=C-Y.dist/N.impact.waveSpeed,he=Mn(1-Y.dist/N.impact.waveMax,.18,1)*N.energy;if(Y.target.kind==="building"){let ue=Math.sin(fe*7.2)*Math.exp(-fe*1.4)*.14*he,Me=Dr(Mn(fe/.35,0,1))*.18*he;Z.position.copy(Y.base),Z.rotation.set(Y.dirZ*(ue+Me*.4),0,-Y.dirX*(ue+Me*.4)),Z.scale.set(1+Me*.15,Math.max(.68,1-Me*.75),1+Me*.15),Z.updateMatrix(),D.copy(Z.matrix).multiply(z.makeTranslation(-Y.base.x,-Y.base.y,-Y.base.z)),w(Y.target,D)}else{let ue=Math.sin(Mn(fe/.75,0,1)*Math.PI)*1.35*he,Me=Dr(Mn(fe/.55,0,1))*1.45*he,Xe=Math.sin(fe*9.5)*Math.exp(-fe*1.8)*.32*he;Z.position.set(Y.base.x+Y.dirX*Me,Y.base.y+ue,Y.base.z+Y.dirZ*Me),Z.rotation.set(Y.dirZ*Xe,0,-Y.dirX*Xe),Z.scale.set(1,1,1),Z.updateMatrix(),D.copy(Z.matrix).multiply(z.makeTranslation(-Y.base.x,-Y.base.y,-Y.base.z)),w(Y.target,D)}}N.impact.chainTriggered.affectedActors=ie}}function pe(){for(let[N,k]of v){let W=N.object,C=W.parent;if(!C)continue;let ie=W.matrixAutoUpdate;ie&&W.updateMatrix(),N.original.copy(W.matrix),N.originalAuto=ie,T.push(N),N.shownBox.copy(N.baseBox).applyMatrix4(k),E.multiplyMatrices(x,C.matrixWorld),P.copy(E).invert().multiply(k).multiply(E),W.matrix.premultiply(P),W.matrixAutoUpdate=!1,W.updateMatrixWorld(!0);for(let Y=0;Y<N.parts.length;Y++){let{mesh:fe,index:he}=N.parts[Y];fe.getMatrixAt(he,O),N.partOriginals[Y].copy(O),E.multiplyMatrices(x,fe.matrixWorld),P.copy(E).invert().multiply(k).multiply(E),fe.setMatrixAt(he,O.premultiply(P)),fe.instanceMatrix.needsUpdate=!0}}}function le(N){_=N,g||(e.add(t),g=!0),t.visible=!0,e.updateWorldMatrix(!1,!0),x.copy(e.matrixWorld).invert(),Q(),v.clear();for(let k of u)oe(k);for(let k=0;k<y.length;k++){let W=y[k],C=Math.max(0,(_-W.start)*.001);if(W.target&&!te(W.target.object)){W.particlesCleared||(n.clear(W),W.particlesCleared=!0);continue}W.particlesCleared=!1,W.mode==="drop"?(F.copy(W.origin),F.y+=(W.floor-W.origin.y)*Dr(Mn(C/.55,0,1)),Se(W.target,F)):$(W,C)}for(let k=M.length-1;k>=0;k--){let W=M[k],C=Math.max(0,(_-W.start)*.001);if(!te(W.target.object)||W.mode==="parade"&&C>5.6||W.mode==="spring"&&C>3.4){Ge(W),M.splice(k,1);continue}if(W.mode==="parade"){let ie=Math.min(Dr(Mn(C/.55,0,1)),Dr(Mn((5.6-C)/.75,0,1)));W.actors.forEach((Y,fe)=>{let he=C*1.3+fe*1.1;me(Y,j).getCenter(ee),F.set(W.pivot.x+Math.cos(he)*4.8,W.pivot.y+3.1+Math.sin(he*2)*.8,W.pivot.z+Math.sin(he)*3.3),Se(Y,F.lerp(ee,1-ie))})}else $(W,C)}if(p)if(!te(p.target.object))ne();else{let k=p.target;j.copy(k.baseBox),v.has(k)&&j.applyMatrix4(k.move);let W=p.update(N,j,I);W&&(n.clear(p),p.dispose(),p=null,Ee("trial-complete",W))}h&&(Se(h.target,h.desired),a.position.copy(h.desired),a.visible=!0),n.update(_),s.updateFx(_),pe(),de()}function _e(){for(let N of T){let k=N.object;k.matrix.copy(N.original),k.matrixAutoUpdate=N.originalAuto,k.updateMatrixWorld(!0);for(let W=0;W<N.parts.length;W++){let{mesh:C,index:ie}=N.parts[W];C.setMatrixAt(ie,N.partOriginals[W]),C.instanceMatrix.needsUpdate=!0}}T.length=0,t.visible=!1}function ge(){_e(),ve(),t.removeFromParent(),n.dispose(),s.dispose(),r.dispose(),o.dispose(),c?.dispose(),l.dispose()}return{aim:He,frame:le,afterFrame:_e,grab:xe,drag:Te,release:Rt,cancelGrab:ht,traceRune:ut,finishRune:Pt,cancelRune:ke,cast:_t,undo:Re,reset:ve,dispose:ge,startTrial:Qe,decideTrial:et,cancelTrial:ne,status:S,read:()=>({...S})}}function Mm(i){let e=new it,t=new rt({vertexColors:!0,side:xt});e.name="\u5929\u5EAD\u4E66\u540F\u963F\u7C3F",e.position.set(.32,.715,.28),i.add(e);function n(p){let _=[],m=[];for(let[y,...M]of p){let v=new Ne(y);_.push(...M.flat());for(let T of M)m.push(v.r,v.g,v.b)}let g=new gt;return g.setAttribute("position",new Ke(_,3)),g.setAttribute("color",new Ke(m,3)),g}let s=[0,-.011,.017],r=[0,.014,-.018],o=[-.016,.007,0],a=[.016,.007,0],l=[0,.037,.012],c=[0,.024,-.044],u=n([[16770478,s,o,l],[14986343,s,l,a],[10249031,o,r,l],[16767624,a,l,r],[14922877,o,c,r],[16773054,a,r,c],[11490613,l,[.006,.03,.014],[0,.025,.035]],[12142389,s,[-.007,-.024,.013],[.007,-.023,.013]]]),d=n([[16378303,[0,0,0],[-.049,.024,-.016],[-.017,.005,.014]],[9746603,[0,0,0],[-.012,.013,-.025],[-.049,.024,-.016]]]),f=new Ye(d,t),h=new Ye(d,t);return f.position.x=-.01,h.position.x=.01,h.scale.x=-1,e.add(new Ye(u,t),f,h),e.visible=!1,{tick(p,_,m){if(e.visible=p,!p)return;let g=_*.001,y=Math.sin(g*(m?9:2.4))*(m?.36:.11);f.rotation.z=-y,h.rotation.z=y,e.position.y=.715+Math.sin(g*2)*.003},dispose(){e.removeFromParent(),u.dispose(),d.dispose(),t.dispose()}}}var bm=[["grab","\u62CE\u8D77\u6765","\u770B\u5411\u5C45\u6C11\u6216\u7269\u4EF6\uFF0C\u634F\u4F4F\u79FB\u52A8\uFF0C\u677E\u624B\u653E\u4E0B"],["palm","\u5982\u6765\u795E\u638C","\u770B\u5411\u4E00\u680B\u697C\uFF0C\u5F20\u5F00\u624B\u638C\u518D\u5411\u4E0B\u8F7B\u62CD"],["spring","\u5F39\u7C27\u5927\u697C","\u7784\u51C6\u5927\u697C\u540E\u634F\u4E00\u4E0B\uFF0C\u770B\u5B83\u5F39\u8D77\u6765"],["parade","\u5931\u91CD\u5DE1\u6E38","\u9009\u4E2D\u5C45\u6C11\u6216\u7269\u4EF6\uFF0C\u634F\u4E00\u4E0B\u53D1\u8D77\u5DE1\u6E38"]],Zo=[["wind","\u9006\u98CE\u9001\u4FE1","\u770B\u5411\u5C45\u6C11\u6216\u7269\u4EF6\uFF0C\u634F\u4E00\u4E0B\u5F00\u6848"],["orbit","\u5931\u91CD\u542C\u8BC1","\u770B\u5411\u5C45\u6C11\uFF0C\u634F\u4E00\u4E0B\u8BF7\u4ED6\u4E0A\u79E4"],["bell","\u949F\u697C\u8FD8\u503A","\u770B\u5411\u4E00\u680B\u697C\uFF0C\u634F\u4E00\u4E0B\u4F20\u949F"]];function Sm(i,e,t,n,s,r,o){let a=Mm(i),l=!1,c="play",u="grab",d="",f=1,h=null,p="\u7247\u573A\u6311\u6218",_="",m=0,g=document.createElement("canvas");g.width=1024,g.height=160;let y=g.getContext("2d"),M=new _n(g),v=new Ye(new Nt(.99,.155),new rt({map:M,side:xt,transparent:!0,depthTest:!1,depthWrite:!1}));v.renderOrder=1e4,v.position.set(0,.18,.28),i.add(v);let T=[],S=[],x=new Set,b=[];for(let K=0;K<9;K++){let q=e("",0,()=>S[K]?.());q.mesh.userData.fingerButton=!0,x.add(q.mesh),T.push(q)}function E(K,q,ee,J,se){let F=T[K];F.mesh.position.set(ee,J,.28),S[K]=se,b[K]!==q&&(b[K]=q,F.rename(q))}function P(){if(S.fill(null),!l){E(0,"\u795E\u638C\u6E38\u4E50",0,.62,()=>t(!0));return}c==="play"?(E(0,"\u56DE\u5230\u732B\u5C9B\u83DC\u5355",0,.62,()=>t(!1)),bm.forEach(([K,q],ee)=>E(ee+1,(u===K?"\u2713 ":"")+q,(ee-1.5)*.24,.46,()=>n(K))),E(5,p,-.36,.32,r),E(6,"\u5929\u5EAD\u503C\u73ED",0,.32,()=>o.page("court")),E(7,"\u64A4\u9500\u4E0A\u4E00\u6B65",.36,.32,s)):c==="court"?(E(0,"\u8FD4\u56DE\u6E38\u4E50",-.32,.62,()=>o.page("play")),E(8,"\u53EC\u89C1\u4EC6\u4EBA",.32,.62,()=>o.page("steward")),Zo.forEach(([K,q],ee)=>E(ee+1,(u===K?"\u2713 ":"")+q,(ee-1)*.3,.46,()=>n(K))),h&&(E(5,h.press,-.3,.32,()=>o.decide("press")),E(6,h.pardon,0,.32,()=>o.decide("pardon"))),E(7,"\u64A4\u9500",.3,.32,s)):(E(0,"\u56DE\u5230\u503C\u73ED",-.32,.62,()=>o.page("court")),E(8,"\u9000\u573A\u5199\u53E3\u8C15",.32,.62,o.setup),E(1,"\u4EE3\u6211\u5F00\u6848",-.3,.46,()=>o.ask("\u66FF\u6211\u5F00\u4E00\u573A\u65B0\u6848")),E(2,"\u95EE\u6848\u60C5",0,.46,()=>o.ask("\u73B0\u5728\u6848\u60C5\u600E\u6837\uFF1F")),E(3,"\u66FF\u6211\u5BBD\u8D66",.3,.46,()=>o.ask("\u66FF\u6211\u5BBD\u8D66")),E(5,"\u8BF4\u53E5\u53E3\u8C15",-.3,.32,o.speak),E(6,"\u4EA4\u7ED9\u4EC6\u4EBA",0,.32,o.sendDraft),E(7,"\u7FFB\u9605\u56DE\u8BDD",.3,.32,()=>{m=(m+1)%Math.max(1,Math.ceil(Array.from(_).length/40)),d=""}))}function O(K){c=K,d="",B(!1,!0),P()}function D(K){u=K,P()}function H(K="",q=""){if(!l)return;let ee=[...bm,...Zo].find(z=>z[0]===u),J=K||ee?.[2]||"",se=q,F="";if(c==="steward"){let z=Array.from(_||"\u4EC6\u4EBA\u5019\u547D\u3002\u53EF\u4EE5\u95EE\u6848\u60C5\uFF0C\u4E5F\u53EF\u4EE5\u8BA9\u6211\u4EE3\u4F60\u5F00\u6848\u3002"),R=Math.ceil(z.length/40);m=Math.min(m,R-1),J=z.slice(m*40,m*40+20).join(""),se=z.slice(m*40+20,m*40+40).join(""),F=q+(R>1?` \xB7 ${m+1}/${R}`:"")}let j=[J,se,F].join("|");if(d===j)return;d=j,y.clearRect(0,0,1024,160),y.textAlign="center",y.textBaseline="middle",y.lineJoin="round",y.lineWidth=7,y.strokeStyle="#153134";function Z(z,R,G,Q){y.font=G,y.strokeText(z,512,R,1e3),y.fillStyle=Q,y.fillText(z,512,R,1e3)}Z(J,F?36:54,"600 45px sans-serif","#fff0cc"),se&&Z(se,F?88:113,F?"42px sans-serif":"34px sans-serif","#e6fff1"),F&&Z(F,135,"28px sans-serif","#d3e9e2"),M.needsUpdate=!0}function U(K,q,ee,J){K!==l&&(l=K,K||(c="play"),d="",B(!1,!0),P());for(let{mesh:se}of J)x.has(se)||(se.visible=!l);T.forEach((se,F)=>{se.mesh.visible=q&&!ee&&!!S[F]}),v.visible=l,(!l||c==="play")&&a.tick(!1,0,!1)}function B(K,q){let ee=K&&!q?.16:1;f=q?1:f+(ee-f)*.32,Math.abs(f-ee)<.01&&(f=ee);for(let J of T)J.mesh.material.opacity=f;v.material.opacity=f}return P(),{show:U,select:D,status:H,revealAction:B,setPage:O,clerk:a.tick,get page(){return c},get opened(){return l},choices(K){h?.press===K?.press&&h?.pardon===K?.pardon||(h=K,P())},reply(K){_=K,m=0,d=""},challenge(K){p=K,P()},dispose(){a.dispose(),v.removeFromParent(),v.material.dispose(),v.geometry.dispose(),M.dispose()}}}var td=Object.freeze({wind:"\u5F00\u542F\u9006\u98CE\u573A\u6B21",hearing:"\u5F00\u542F\u5931\u91CD\u573A\u6B21",bell:"\u5F00\u542F\u949F\u697C\u573A\u6B21",advance:"\u63A8\u8FDB\u5F53\u524D\u60E9\u6212",pardon:"\u5BBD\u6055\u5E76\u6536\u573A",undo:"\u64A4\u9500\u4E0A\u4E00\u6B65",status:"\u8BE2\u95EE\u73B0\u573A"}),wm={wind:"\u60F3\u7ED9\u8857\u4E0A\u6DFB\u70B9\u4E71\u5B50\uFF1F\u8BF4\u300C\u8D77\u98CE\u300D\uFF0C\u518D\u7528\u624B\u52BF\u6539\u53D8\u8FD9\u573A\u98CE\u3002",hearing:"\u5931\u91CD\u65F6\u8FDE\u8BC1\u4EBA\u90FD\u7AD9\u4E0D\u7A33\u3002\u8BF4\u300C\u5F00\u5931\u91CD\u5EAD\u300D\u5C31\u80FD\u5F00\u573A\u3002",bell:"\u949F\u697C\u6B20\u4E86\u5168\u57CE\u4E00\u4E2A\u51C6\u70B9\u3002\u8BF4\u300C\u4F20\u949F\u697C\u300D\u5C31\u80FD\u8BF7\u5B83\u51FA\u5EAD\u3002"},Ko=["wind","hearing","bell"],UM={type:"function",function:{name:"issue_order",description:"\u4E3A\u7528\u6237\u660E\u786E\u63D0\u51FA\u7684\u672C\u5C40\u64CD\u4F5C\u4F20\u4E00\u9053\u53E3\u8C15\uFF1B\u95F2\u804A\u6216\u8BE2\u95EE\u73A9\u6CD5\u65F6\u76F4\u63A5\u7528\u4E2D\u6587\u56DE\u7B54\u3002",parameters:{type:"object",properties:{action:{type:"string",enum:Object.keys(td)}},required:["action"],additionalProperties:!1}}},FM="\u4F60\u662F\u732B\u5C9B\u7684\u6267\u4E8B\u963F\u7C3F\uFF0C\u5411\u73A9\u5BB6\u6C47\u62A5\u5E76\u542C\u4EE4\u3002\u7528\u81EA\u7136\u3001\u5E7D\u9ED8\u7684\u4E2D\u6587\u77ED\u7B54\uFF0C\u6700\u591A\u4E24\u53E5\u3002\u73A9\u5BB6\u660E\u786E\u8981\u6C42\u52A8\u4F5C\u624D\u4F20\u8FBE\u4E00\u9053 issue_order\uFF0C\u73A9\u6CD5\u95EE\u9898\u3001\u5426\u5B9A\u53E5\u6216\u73A9\u7B11\u53EA\u4F5C\u7B54\u3002\u4E0D\u5F97\u58F0\u79F0\u5DF2\u7ECF\u6267\u884C\uFF1B\u6267\u884C\u7ED3\u679C\u7531\u6E38\u620F\u56DE\u62A5\u3002\u53EA\u719F\u6089\u4EE5\u4E0B\u6E38\u620F\u52A8\u4F5C\uFF1A"+JSON.stringify(td),Am=/怎么|如何|什么|为什么|为啥|区别|玩法|教我|介绍|解释|要诀|能做哪些/,ed=/不要|别再|先别|不许|不想|不可|不用|别(?:开|动|罚|判|赦|饶|撤|走|继续|推进)/,OM=/宽恕|宽赦|赦免|免罚|免单|准予着陆|允许着陆|散庭|饶(?:过|了|他|它|她|这|一|命)|放(?:他|她|它|大家|居民).{0,4}(?:回|走)|放过/,BM=[["wind",/逆风|风场|起风|风神|刮风|风罚/],["hearing",/失重|听证|开庭|飘浮|漂浮|浮空|升空/],["bell",/钟楼|还债|传钟|催债|催钟|敲钟/]],kM={wind:"\u9006\u98CE",hearing:"\u5931\u91CD",orbit:"\u5931\u91CD",bell:"\u949F\u697C"};function jh(i,e){let t=BM.find(([,n])=>n.test(i))?.[0];return/(?:现在|眼下|当前|现场|这案|案子).{0,6}(?:进展|情况|案情|到哪|怎样|怎么样)|问案情|汇报/.test(i)&&!ed.test(i)?{action:"status"}:Am.test(i)?{text:wm[t]||"\u770B\u5411\u76EE\u6807\u518D\u634F\u5408\u3002\u4E09\u573A\u620F\u53EF\u4EE5\u542C\u4F60\u53F7\u4EE4\u63A8\u8FDB\uFF0C\u4E5F\u53EF\u4EE5\u4E2D\u9014\u5BBD\u6055\uFF1B\u95EE\u300C\u73B0\u5728\u4EC0\u4E48\u60C5\u51B5\u300D\u53EF\u542C\u73B0\u573A\u56DE\u62A5\u3002"}:OM.test(i)&&!/(?:别|不要|不能|不许|不想)(?:再)?(?:宽恕|宽赦|赦免|饶|放过|免罚|免单|准予|允许)/.test(i)?{action:"pardon"}:ed.test(i)?{text:"\u6536\u5230\uFF0C\u6211\u5148\u628A\u4EE4\u724C\u6536\u7740\u3002"}:/现状|进展|情况|到哪|到哪步|汇报|报幕|怎么样了/.test(i)?{action:"status"}:/撤销|撤回|悔棋|反悔|回到上一步|还原|收回上一步/.test(i)?{action:"undo"}:/[吗？?]/.test(i)&&!/(请|劳驾|帮我|能不能|可不可以)/.test(i)?{text:wm[t]||"\u6211\u5728\uFF0C\u60F3\u95EE\u73B0\u573A\u5C31\u8BF4\u300C\u6C47\u62A5\u300D\uFF0C\u8981\u52A8\u624B\u5C31\u8BF4\u300C\u7EE7\u7EED\u300D\u3002"}:t?{action:t}:/再来一(?:场|遍|次)|再玩一回/.test(i)&&Ko.includes(e)?{action:e}:/换(?:个|一|种)|下一场|开.{0,4}新案/.test(i)?{action:Ko[(Ko.indexOf(e)+1)%Ko.length]}:/继续|下一步|推进|加码|执行|宣判|开罚|再罚/.test(i)?{action:"advance"}:/在吗|你好|阿簿|仆人|执事|在不在/.test(i)?{text:"\u963F\u7C3F\u5728\u3002\u4ECA\u5929\u60F3\u4F20\u949F\u697C\uFF0C\u5F00\u5931\u91CD\u5EAD\uFF0C\u8FD8\u662F\u8BA9\u8857\u574A\u5439\u4E00\u9635\u98CE\uFF1F"}:/谢谢|辛苦|干得好/.test(i)?{text:"\u9886\u8D4F\u4E86\u3002\u4E0B\u4E00\u573A\u5F00\u620F\uFF0C\u8FD8\u8BF7\u60A8\u70B9\u4E2A\u5934\u3002"}:{text:"\u8FD9\u53E5\u6211\u8FD8\u6CA1\u542C\u51FA\u8981\u529E\u54EA\u4EF6\u4E8B\u3002\u60A8\u53EF\u4EE5\u8BF4\u300C\u8D77\u98CE\u300D\u300C\u4F20\u949F\u697C\u300D\u300C\u7EE7\u7EED\u300D\u300C\u5BBD\u6055\u300D\u6216\u300C\u64A4\u9500\u300D\u3002"}}function Tm(i){let e=Object.hasOwn(kM,i?.trial)?i.trial:"none",t=typeof i?.phase=="string"&&/^[a-zA-Z0-9_-]{1,32}$/.test(i.phase)?i.phase:"idle";return{trial:e,phase:t}}function zM(i){let e=i?.tool_calls;if(e===void 0||Array.isArray(e)&&!e.length)return null;if(!Array.isArray(e)||e.length!==1)return!1;let t=e[0]?.function;if(e[0].type!=="function"||t?.name!=="issue_order"||typeof t.arguments!="string")return!1;let n;try{n=JSON.parse(t.arguments)}catch{return!1}return!n||Object.keys(n).length!==1||typeof n.action!="string"||!Object.hasOwn(td,n.action)?!1:n.action}function Qh(i,e){return typeof i=="string"?i.replace(/[\u0000-\u001f\u007f]/g," ").trim().slice(0,e):""}function Em({execute:i,context:e=()=>({}),fetchImpl:t=globalThis.fetch,timeoutMs:n=9e3}){let s="",r="",o=0,a=null,l=!1;function c(){o++,a?.abort(),a=null}function u(p,_,m=null,g=!1){return{text:p,source:_,action:m,executed:g}}function d(p,_){let m;try{m=i(p)}catch{return u("\u8FD9\u9053\u6307\u4EE4\u6267\u884C\u5931\u8D25\u4E86\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21\u3002",_,p)}let g=m?.ok===!0;return g&&Ko.includes(p)&&(r=p),u(Qh(m?.text,120)||(g?"\u529E\u59A5\u4E86\u3002":"\u773C\u4E0B\u529E\u4E0D\u4E86\u8FD9\u9053\u6307\u4EE4\u3002"),_,p,g)}function f(p,_,m=""){let g=jh(p,r),y=g.action?d(g.action,_):u(g.text,_);return m&&(y.text=m+" "+y.text),y}async function h(p){c();let _=o,m=Qh(p,320);if(l)return u("\u4EC6\u4EBA\u5DF2\u9000\u573A\u3002","cancelled");if(!m)return u("\u963F\u7C3F\u542C\u7740\uFF0C\u8BF7\u8BF4\u3002","offline");if(!s)return f(m,"offline");let g=e()??{},y=Tm(g),M=g.revision,v=new AbortController;a=v;let T=!1,S=setTimeout(()=>{T=!0,v.abort()},n);function x(){let b=e()??{};return JSON.stringify(y)===JSON.stringify(Tm(b))&&M===b.revision}try{let b=await t("https://api.deepseek.com/chat/completions",{method:"POST",credentials:"omit",redirect:"error",referrerPolicy:"no-referrer",cache:"no-store",signal:v.signal,headers:{"Content-Type":"application/json",Authorization:"Bearer "+s},body:JSON.stringify({model:"deepseek-flash",thinking:{type:"disabled"},max_tokens:200,messages:[{role:"system",content:FM},{role:"user",content:JSON.stringify({scene:y,previousMode:r,utterance:m})}],tools:[UM],tool_choice:"auto",stream:!1})});if(!b.ok)throw Error(String(b.status));let E=(await b.json())?.choices?.[0]?.message;if(_!==o)return u("\u4E0A\u4E00\u9053\u53E3\u8C15\u5DF2\u53D6\u6D88\u3002","cancelled");if(T)throw Error("timeout");if(!E||typeof E!="object")throw Error("format");let P=zM(E);if(P===!1)return u("\u4E91\u7AEF\u53E3\u8C15\u7684\u683C\u5F0F\u65E0\u6CD5\u8BC6\u522B\uFF0C\u8BF7\u6362\u4E2A\u8BF4\u6CD5\u3002","deepseek");if(P)return x()?(Am.test(m)||ed.test(m))&&!jh(m,r).action?u(jh(m,r).text,"deepseek"):d(P,"deepseek"):u("\u73B0\u573A\u5DF2\u7ECF\u53D8\u5316\uFF0C\u8FD9\u9053\u65E7\u53E3\u8C15\u5DF2\u6536\u56DE\u3002","deepseek",P);let O=Qh(E.content,120);if(!O)throw Error("format");return/已(?:经)?(?:帮您|为您|为你|替您)?(?:执行|开启|开庭|施放|完成|发动|撤销|判罚|宽恕)/.test(O)?u("\u963F\u7C3F\u542C\u89C1\u4E86\uFF0C\u4F46\u8FD9\u6761\u56DE\u590D\u6CA1\u6709\u9644\u4E0A\u6E38\u620F\u6307\u4EE4\u3002","deepseek"):u(O,"deepseek")}catch(b){if(_!==o)return u("\u4E0A\u4E00\u9053\u53E3\u8C15\u5DF2\u53D6\u6D88\u3002","cancelled");if(!x())return u("\u73B0\u573A\u5DF2\u7ECF\u53D8\u5316\uFF0C\u8FD9\u9053\u65E7\u53E3\u8C15\u5DF2\u6536\u56DE\u3002","fallback");let E=T?"\u4E91\u7AEF\u8D85\u65F6\uFF0C\u6539\u7531\u672C\u673A\u63A5\u4EE4\u3002":b.message==="401"?"\u5BC6\u94A5\u672A\u83B7\u6388\u6743\uFF0C\u6539\u7531\u672C\u673A\u63A5\u4EE4\u3002":"\u4E91\u7AEF\u6682\u4E0D\u53EF\u7528\uFF0C\u6539\u7531\u672C\u673A\u63A5\u4EE4\u3002";return f(m,"fallback",E)}finally{clearTimeout(S),a===v&&(a=null)}}return{ask:h,cancel:c,get connected(){return!!s},configure(p){c(),s=l?"":String(p??"").trim()},dispose(){c(),l=!0,s="",r=""}}}var GM=`
:host{color-scheme:dark;font:16px/1.5 system-ui,"Microsoft YaHei",sans-serif}
dialog{box-sizing:border-box;width:min(510px,calc(100dvw - 24px));max-height:calc(100dvh - 24px);overflow:auto;overscroll-behavior:contain;
 margin:auto;padding:clamp(16px,4vw,28px);border:1px solid #597672;border-radius:18px;color:#edfaef;background:#152f30;box-shadow:0 12px 60px #08161780}
dialog::backdrop{background:#061b1ecc}
form{display:grid;gap:13px}h2,p{margin:0}h2{color:#fff1ce;font-size:1.4rem}
label{display:grid;gap:4px;font-weight:650}small,p{font-size:.88rem;color:#bed4ce;font-weight:400}
textarea,input,button{box-sizing:border-box;font:inherit}textarea,input{width:100%;padding:9px 11px;border:1px solid #728f86;border-radius:8px;color:#edf9ef;background:#0d2424}
textarea{resize:vertical;min-height:64px}button{min-height:44px;padding:7px 15px;border:1px solid #758e87;background:transparent;color:#ecf7ee;border-radius:22px}
button[type=submit]{border-color:#e5cea0;background:#e5cea0;color:#18322e;font-weight:650}
button:focus-visible,input:focus-visible,textarea:focus-visible{outline:3px solid #fff1ce;outline-offset:2px}
footer{display:flex;align-items:center;gap:8px;flex-wrap:wrap}#offline{margin-inline-end:auto}
@media(max-height:460px){dialog{padding:12px 18px}form{gap:7px}textarea{min-height:48px}h2{font-size:1.1rem}}
`,Jo=null;function Rm(i,{initialDraft:e="",onDraft:t=()=>{},onClose:n=()=>{}}={}){if(Jo)return Jo.focus(),Jo.close;let s=document.activeElement,r=document.createElement("div");r.id="steward-settings",r.style.setProperty("visibility","visible","important");let o=r.attachShadow({mode:"closed"}),a=document.createElement("style");a.textContent=GM,o.append(a);let l=document.createElement("dialog");o.append(l),l.setAttribute("aria-label","\u4EC6\u4EBA\u53E3\u8C15\u4E0E\u8054\u7F51\u8BBE\u7F6E"),l.innerHTML=`<form>
    <h2>\u7ED9\u963F\u7C3F\u5199\u53E3\u8C15</h2>
    <label>\u53E3\u8C15<textarea maxlength="320" rows="2" placeholder="\u6BD4\u5982\uFF1A\u4F20\u949F\u697C\u4E0A\u5EAD"></textarea></label>
    <small>\u56DE\u5230\u5C9B\u4E0A\uFF0C\u70B9\u300C\u4EA4\u7ED9\u4EC6\u4EBA\u300D\u624D\u53D1\u4EE4\u3002</small>
    <label>DeepSeek API Key\uFF08\u53EF\u9009\uFF09<input type="password" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="240"></label>
    <p class="state"></p><small>\u8054\u7F51\u65F6\uFF0C\u5F53\u524D\u53E3\u8C15\u3001\u6848\u540D\u548C\u8FDB\u5EA6\u4F1A\u53D1\u9001\u7ED9 DeepSeek\u3002\u5BC6\u94A5\u4EC5\u5728\u6B64\u6B21\u6253\u5F00\u7684\u732B\u5C9B\u9875\u9762\u5185\u4F7F\u7528\u3002</small>
    <footer><button type="button" id="offline">\u5207\u6362\u79BB\u7EBF</button><button type="button" id="back">\u53D6\u6D88</button><button type="submit">\u4FDD\u5B58\u5E76\u8FD4\u56DE</button></footer>
  </form>`;let c=l.querySelector("form"),u=c.querySelector("textarea"),d=c.querySelector("input"),f=c.querySelector(".state"),h=c.querySelector("#offline");function p(){f.textContent=i.connected?"\u5DF2\u542F\u7528\u8054\u7F51\uFF0C\u7559\u7A7A\u6CBF\u7528\u5F53\u524D\u5BC6\u94A5\u3002":"\u5F53\u524D\u7531\u672C\u673A\u963F\u7C3F\u63A5\u4EE4\u3002",h.hidden=!i.connected}u.value=String(e??"").slice(0,320);let _=!1;function m(){_||(_=!0,d.value="",r.remove(),Jo=null,s?.isConnected&&s.focus?.(),n())}return c.onsubmit=g=>{g.preventDefault(),d.value.trim()&&i.configure(d.value),t(u.value.trim()),m()},h.onclick=()=>{i.configure(""),d.value="",p()},c.querySelector("#back").onclick=m,l.addEventListener("cancel",g=>{g.preventDefault(),m()}),document.body.append(r),Jo={focus:()=>u.focus(),close:m},p(),l.showModal(),m}function Cm(){let i=new L,e=new L,t=new WeakMap;function n(s,r,o,a,l,c){if(!s.hand||!r.getJointPose)return;let u=m=>{let g=s.hand.get(m);return g&&r.getJointPose(g,o)?.transform.position},d=u("index-finger-tip"),f=u("thumb-tip"),h=t.get(s);if(h||(h={ready:null,until:0},t.set(s,h)),!d||!f){h.ready=null;return}if(i.copy(d),i.distanceTo(e.copy(f))<.027){h.ready=null;return}a.worldToLocal(i);let p=l.find(({mesh:m})=>m.visible&&m.userData.fingerButton&&Math.abs(i.x-m.position.x)<.099&&Math.abs(i.y-m.position.y)<.024);if(!p){h.ready=null;return}let _=i.z-p.mesh.position.z;if(_>.018&&_<.085){h.ready=p;return}if(_>.085||_<-.035){h.ready=null;return}_>.008||h.ready!==p||c<h.until||(h.ready=null,h.until=c+380,p.action())}return{sample:n,consumed:(s,r)=>r<(t.get(s)?.until??0),remove:s=>t.delete(s),reset(){t=new WeakMap}}}function VM(i){let e=document.createElement("canvas");e.width=1024,e.height=112;let t=e.getContext("2d"),n=new _n(e),s=new Nt(.64,.07),r=new rt({map:n,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1}),o=new Ye(s,r);o.position.set(0,.73,.18),o.renderOrder=10001,i.add(o);let a="";return o.visible=!1,{mesh:o,show(l){o.visible=!!l,!(!l||l===a)&&(a=l,t.clearRect(0,0,e.width,e.height),t.font="600 43px sans-serif",t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.lineWidth=7,t.strokeStyle="#153235",t.fillStyle="#fff1d5",t.strokeText(l,512,56,980),t.fillText(l,512,56,980),n.needsUpdate=!0)},dispose(){o.removeFromParent(),n.dispose(),r.dispose(),s.dispose()}}}var HM={place:"\u770B\u5411\u684C\u9762\u6216\u5730\u677F \xB7 \u634F\u5408\u6216\u6309\u6273\u673A\u653E\u7F6E",placed:"\u770B\u5411\u300C\u795E\u638C\u6E38\u4E50\u300D\u634F\u5408 \xB7 \u4E5F\u53EF\u6E21\u6D77\u53BB\u4E50\u56ED",crossing:"\u6B63\u5728\u51C6\u5907\u4E50\u56ED \xB7 \u70B9\u300C\u53D6\u6D88\u6E21\u6D77\u300D\u53EF\u7559\u5728\u732B\u5C9B",retry:"\u4E50\u56ED\u6682\u672A\u5C31\u7EEA \xB7 \u70B9\u300C\u91CD\u8BD5\u6E21\u6D77\u300D\u518D\u51FA\u53D1",park:"\u70B9\u300C\u6E38\u4E50\u8BBE\u65BD\u300D\u9009\u9879\u76EE \xB7 \u70B9\u300C\u56DE\u5230\u732B\u5C9B\u300D\u8FD4\u822A",play:""};function Im(i){let e=VM(i),t="",n=0;return{update(s,r,o,a){let l=r?o==="loading"?"crossing":o==="retry"?"retry":o==="visiting"?"park":a?"play":"placed":"place";l!==t&&(t=l,n=s);let c=(t==="placed"||t==="park")&&s-n>=6500;e.show(c?"":HM[t])},dispose:e.dispose}}var WM=2.85,XM=[[-23.6,4.4],[-12,4.1],[2,4],[16,4.2],[23.8,5.2],[24.4,12],[24.2,21.4],[18.5,22.7],[6,22.6],[-4.8,23],[-5.8,29.2],[-6.2,34.8],[-14.5,35.4],[-23.4,34.2],[-24.4,24],[-24.4,13]],Lm=[{id:"memory",name:"\u6863\u6848\u9986",minX:-4.3,maxX:4.3,minZ:-8.3,maxZ:.7},{id:"dispatch",name:"\u8C03\u5EA6\u6240",minX:-17.6,maxX:-8.4,minZ:-6.6,maxZ:1.2},{id:"film",name:"\u653E\u6620\u6E2F",minX:8.1,maxX:18,minZ:-6.3,maxZ:1.7},{id:"desk-assistant",name:"\u5E02\u653F\u5385",minX:-22.4,maxX:-13.6,minZ:11.8,maxZ:20.2},{id:"reading-radar",name:"\u5411\u91CF\u77E9\u9635",minX:-10.4,maxX:-1.6,minZ:11.8,maxZ:20.2},{id:"project-atlas",name:"\u4F5C\u54C1\u661F\u4E91",minX:1.6,maxX:10.4,minZ:11.8,maxZ:20.6},{id:"skill-alignment",name:"\u89C4\u5219\u5B9E\u9A8C",minX:13.6,maxX:22.4,minZ:11.8,maxZ:20.2},{id:"tongpin-knowledge",name:"\u540C\u9891\u9986",minX:-22.4,maxX:-13.6,minZ:24.8,maxZ:33.2},{id:"skill-learning",name:"\u5B66\u5B66\u9986",minX:1.6,maxX:10.4,minZ:24.8,maxZ:33.3},{id:"absorber",name:"\u5916\u4E8B\u9986",minX:13.6,maxX:22.4,minZ:24.8,maxZ:33.2},{id:"stone-cloud",name:"\u77F3\u7EB9\u4E91",minX:-33.6,maxX:-26.8,minZ:8.3,maxZ:14.5},{id:"cehua-agent",name:"\u7B56\u5212\u8005",minX:-42.6,maxX:-35.8,minZ:8.3,maxZ:14.5},{id:"daily-news",name:"AI\u65E5\u62A5",minX:-33.6,maxX:-26.8,minZ:-.9,maxZ:5.3},{id:"podcast-neo",name:"\u64AD\u5BA2\u9601",minX:-42.6,maxX:-35.8,minZ:-.9,maxZ:5.3},{id:"cognitive-lego",name:"\u8BA4\u77E5\u4E50\u9AD8",minX:-42.6,maxX:-35.8,minZ:17.3,maxZ:23.5},{id:"project-graph",name:"\u9879\u76EE\u56FE\u8C31\u5854",minX:25.8,maxX:32.6,minZ:4.3,maxZ:10.5},{id:"demo-composer",name:"\u6F14\u793A\u5DE5\u5382",minX:34.4,maxX:41.2,minZ:4.3,maxZ:10.5},{id:"agent-gateway",name:"Agent\u9A7F\u7AD9",minX:42.4,maxX:49.2,minZ:4.3,maxZ:10.5},{id:"opc-roadshow",name:"OPC\u8DEF\u6F14",minX:34.4,maxX:41.2,minZ:13.3,maxZ:19.5},{id:"community-os",name:"\u793E\u533AOS",minX:42.4,maxX:49.2,minZ:13.3,maxZ:19.5}],qM=[...Lm.map(i=>({id:i.id,name:i.name,x:(i.minX+i.maxX)*.5,z:(i.minZ+i.maxZ)*.5})),{id:"harbor-ferris",name:"\u6EE8\u6D77\u6469\u5929\u8F6E",x:-25,z:36.5},{id:"central-plaza",name:"\u6D77\u6E2F\u4E2D\u592E\u5E7F\u573A",x:-5.8,z:30},{id:"north-boulevard",name:"\u732B\u5C9B\u5317\u5927\u9053",x:0,z:4}],Mc={minX:-26.2,maxX:26.2,minZ:2,maxZ:36.8};function Oi(i){for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i}function Pm(i,e,t,n,s){let r=s*s,o=r*s;return .5*(2*e+(-i+t)*s+(2*i-5*e+4*t-n)*r+(-i+3*e-3*t+n)*o)}var $o=class{constructor(e=1.8){this.scale=e,this.roadHalfWidth=WM,this.surfaceY=.08*e,this.points=[],this.cumS=[],this.totalLength=0,this.buildings=Lm.map(t=>({id:t.id,name:t.name,minX:t.minX*e,maxX:t.maxX*e,minZ:t.minZ*e,maxZ:t.maxZ*e})),this.landmarks=qM.map(t=>({id:t.id,name:t.name,x:t.x*e,z:t.z*e})),this.bounds={minX:Mc.minX*e,maxX:Mc.maxX*e,minZ:Mc.minZ*e,maxZ:Mc.maxZ*e},this._buildSpline()}_buildSpline(){let e=XM.map(([o,a])=>[o*this.scale,a*this.scale]),t=e.length,n=20,s=[];for(let o=0;o<t;o++){let a=e[(o-1+t)%t],l=e[o],c=e[(o+1)%t],u=e[(o+2)%t];for(let d=0;d<n;d++){let f=d/n;s.push([Pm(a[0],l[0],c[0],u[0],f),Pm(a[1],l[1],c[1],u[1],f)])}}let r=0;this.points=s,this.cumS=[0];for(let o=1;o<s.length;o++)r+=Math.hypot(s[o][0]-s[o-1][0],s[o][1]-s[o-1][1]),this.cumS.push(r);r+=Math.hypot(s[0][0]-s[s.length-1][0],s[0][1]-s[s.length-1][1]),this.totalLength=r,this.yaws=new Float32Array(s.length),this.curvatures=new Float32Array(s.length);for(let o=0;o<s.length;o++){let a=s[(o-1+s.length)%s.length],l=s[(o+1)%s.length];this.yaws[o]=Math.atan2(l[0]-a[0],l[1]-a[1])}for(let o=0;o<s.length;o++){let a=(o-2+s.length)%s.length,l=(o+2)%s.length,c=Oi(this.yaws[l]-this.yaws[a]),u=Math.max(.5,this.totalLength/s.length*4);this.curvatures[o]=c/u}}wrapS(e){let t=this.totalLength;return(e%t+t)%t}sampleAtS(e){let t=this.wrapS(e),n=this.points.length,s=0,r=n-1;for(;s<r;){let v=s+r+1>>1;this.cumS[v]<=t?s=v:r=v-1}let o=(s+1)%n,a=this.cumS[s],l=o===0?this.totalLength:this.cumS[o],c=Math.max(1e-4,l-a),u=Math.max(0,Math.min(1,(t-a)/c)),d=this.points[s],f=this.points[o],h=d[0]+(f[0]-d[0])*u,p=d[1]+(f[1]-d[1])*u,_=Oi(this.yaws[o]-this.yaws[s]),m=Oi(this.yaws[s]+_*u),g=this.curvatures[s]+(this.curvatures[o]-this.curvatures[s])*u,y=Math.sin(m),M=Math.cos(m);return{s:t,pos:[h,this.surfaceY,p],yaw:m,curv:g,fwd:[y,0,M],right:[-M,0,y]}}projectToTrack(e,t){let n=1/0,s=0;for(let c=0;c<this.points.length;c++){let u=e-this.points[c][0],d=t-this.points[c][1],f=u*u+d*d;f<n&&(n=f,s=c)}let r=this.sampleAtS(this.cumS[s]),o=e-r.pos[0],a=t-r.pos[2],l=o*r.right[0]+a*r.right[2];return{s:r.s,lat:l,dist:Math.sqrt(n),sample:r}}getUpcomingPaceNote(e,t=52){let n=0,s=0;for(let l=10;l<=t;l+=4){let c=this.sampleAtS(e+l);Math.abs(c.curv)>Math.abs(n)&&(n=c.curv,s=l)}let r=Math.abs(n);if(r<.032)return{severity:"fast",dir:"straight",label:"\u5168\u6CB9\u76F4\u9053",mod:"\u4FDD\u6301\u7EBF\u8DEF",dist:Math.round(t)};let o=n>0?"left":"right",a=o==="left"?"\u5DE6":"\u53F3";return r>=.105?{severity:"danger",dir:o,label:`\u53D1\u5361${a}\u5F2F`,mod:"\u624B\u5239\u6F02\u79FB",dist:Math.round(s)}:r>=.068?{severity:"sharp",dir:o,label:`2\u7EA7${a}\u6025\u5F2F`,mod:"\u51CF\u901F\u5207\u5F2F",dist:Math.round(s)}:{severity:"medium",dir:o,label:`4\u7EA7${a}\u5F2F`,mod:"\u987A\u52BF\u4FA7\u6ED1",dist:Math.round(s)}}nearestLandmark(e,t){let n=this.landmarks[0],s=1/0;for(let r of this.landmarks){let o=e-r.x,a=t-r.z,l=o*o+a*a;l<s&&(s=l,n=r)}return{id:n.id,name:n.name,dist:Math.sqrt(s)}}resolveFreeRoamCollision(e,t,n,s,r=1.35){let o=e,a=t,l=n,c=s,u=!1;o<this.bounds.minX+r?(o=this.bounds.minX+r,l=Math.max(0,-l*.35),u=!0):o>this.bounds.maxX-r&&(o=this.bounds.maxX-r,l=Math.min(0,-l*.35),u=!0),a<this.bounds.minZ+r?(a=this.bounds.minZ+r,c=Math.max(0,-c*.35),u=!0):a>this.bounds.maxZ-r&&(a=this.bounds.maxZ-r,c=Math.min(0,-c*.35),u=!0);for(let d of this.buildings){let f=Math.max(d.minX,Math.min(o,d.maxX)),h=Math.max(d.minZ,Math.min(a,d.maxZ)),p=o-f,_=a-h,m=p*p+_*_;if(m<r*r)if(u=!0,m>1e-6){let g=Math.sqrt(m),y=p/g,M=_/g,v=r-g;o+=y*v,a+=M*v;let T=l*y+c*M;T<0&&(l-=1.32*T*y,c-=1.32*T*M)}else{let g=o-d.minX,y=d.maxX-o,M=a-d.minZ,v=d.maxZ-a,T=Math.min(g,y,M,v);T===g?o=d.minX-r:T===y?o=d.maxX+r:T===M?a=d.minZ-r:a=d.maxZ+r,l*=.4,c*=.4}}return{x:o,z:a,vx:l,vz:c,hit:u}}},jo=class{constructor(e){this.track=e,this.mode="rally",this.weather="rain",this.reset()}reset(){this.s=14,this.lat=0,this.latVel=0,this.speed=18,this.yawRate=0,this.driftAngle=0,this.steerInput=0,this.wheelSpin=0,this.bodyRoll=0,this.bodyRollVel=0,this.bodyPitch=0,this.bodyPitchVel=0,this.suspBounce=0,this.suspVel=0,this.weightShift=0,this.boosting=!1,this.boost=100,this.isBraking=!1,this.brakeGlow=0,this.backfireEvent=!1,this.backfireTimer=0,this.prevThrottle=0,this.autoDemo=!0,this.driftScore=0,this.driftCombo=1,this.driftBank=0,this.laps=0,this.totalDistance=0,this.collisionImpact=0,this.simTime=0;let e=this.track.sampleAtS(this.s);this.pos=[e.pos[0],e.pos[1],e.pos[2]],this.yaw=e.yaw,this.headingYaw=e.yaw,this.velX=Math.sin(this.yaw)*this.speed,this.velZ=Math.cos(this.yaw)*this.speed,this.fwd=[Math.sin(this.yaw),0,Math.cos(this.yaw)],this.right=[-Math.cos(this.yaw),0,Math.sin(this.yaw)],this.paceNote=this.track.getUpcomingPaceNote(this.s),this.landmark=this.track.nearestLandmark(this.pos[0],this.pos[2])}setMode(e){if(!(e!=="rally"&&e!=="freeroam")&&e!==this.mode)if(this.mode=e,e==="freeroam")this.autoDemo=!1,this.headingYaw=this.yaw-this.driftAngle,this.velX=Math.sin(this.headingYaw)*this.speed,this.velZ=Math.cos(this.headingYaw)*this.speed;else{let t=this.track.projectToTrack(this.pos[0],this.pos[2]);this.s=t.s;let n=Math.max(-this.track.roadHalfWidth+1,Math.min(this.track.roadHalfWidth-1,t.lat));this.lat=n,this.latVel=0,this.driftAngle*=.4;let s=this.track.sampleAtS(this.s);this.pos[0]=s.pos[0]+s.right[0]*this.lat,this.pos[2]=s.pos[2]+s.right[2]*this.lat,this.yaw=s.yaw+this.driftAngle}}setWeather(e){this.weather=e==="clear"?"clear":"rain"}getTelemetry(){let e=Math.round(Math.abs(this.speed)*3.6),t=e<5?"N":String(Math.min(6,1+Math.floor(e/24))),n=24,s=e%n/n,r=e<5?.16:Math.max(.22,Math.min(1,.25+s*.52+e/155*.3));return{kmh:e,gear:t,rpmNorm:r,boost:Math.round(this.boost),boosting:this.boosting,driftScore:Math.round(this.driftScore),driftCombo:Number(this.driftCombo.toFixed(1)),driftBank:Math.round(this.driftBank),drifting:Math.abs(this.driftAngle)>.13&&this.speed>9,laps:this.laps,mode:this.mode,weather:this.weather,autoDemo:this.autoDemo,paceNote:this.paceNote,landmark:this.landmark}}step(e,t={}){let n=Math.min(.05,Math.max(.001,e));this.simTime+=n,this.backfireEvent=!1,this.collisionImpact=Math.max(0,this.collisionImpact-n*4.5);let s=Math.max(-1,Math.min(1,Number(t.steer)||0)),r=Math.max(0,Math.min(1,Number(t.throttle)||0)),o=Math.max(0,Math.min(1,Number(t.brake)||0)),a=!!t.handbrake,l=!!t.boost;(Math.abs(s)>.06||r>.06||o>.06||a||l)&&(this.autoDemo=!1);let u=s,d=r,f=o,h=a,p=l,m=1-(this.weather==="rain"?.55:.08)*.28;this.mode==="rally"?this._stepRally(n,{steer:u,throttle:d,brake:f,handbrake:h,wantBoost:p},m):this._stepFreeRoam(n,{steer:u,throttle:d,brake:f,handbrake:h,wantBoost:p},m);let g=Math.min(1,Math.abs(this.speed)/16),M=74*(Math.max(-.075,Math.min(.075,(this.driftAngle*.14+this.steerInput*.04)*g))-this.bodyRoll)-11.2*this.bodyRollVel;this.bodyRollVel+=M*n,this.bodyRoll=Math.max(-.085,Math.min(.085,this.bodyRoll+this.bodyRollVel*n));let T=66*(Math.max(-.045,Math.min(.045,this.weightShift*.036))-this.bodyPitch)-10.5*this.bodyPitchVel;this.bodyPitchVel+=T*n,this.bodyPitch=Math.max(-.055,Math.min(.055,this.bodyPitch+this.bodyPitchVel*n));let x=86*((Math.sin(this.totalDistance*1.45)*.009+Math.sin(this.totalDistance*3.9)*.005)*g-this.suspBounce)-12*this.suspVel;this.suspVel+=x*n,this.suspBounce=Math.max(-.025,Math.min(.045,this.suspBounce+this.suspVel*n)),this.wheelSpin+=this.speed/.36*n;let b=Math.cos(this.yaw),E=Math.sin(this.yaw);this.fwd=[E,0,b],this.right=[-b,0,E],this.landmark=this.track.nearestLandmark(this.pos[0],this.pos[2])}_stepRally(e,t,n){let s=this.track.sampleAtS(this.s),{steer:r,throttle:o,brake:a,handbrake:l,wantBoost:c}=t;if(this.autoDemo){let O=this.track.sampleAtS(this.s+15),D=Oi(O.yaw-s.yaw);r=Math.max(-.85,Math.min(.85,-D*2.1-this.lat*.35));let U=24.5-Math.min(1,Math.abs(D)*1.4)*8.5;o=this.speed<U?.85:.25,a=this.speed>U+3?.35:0,l=Math.abs(D)>.42&&this.speed>17,c=Math.abs(D)<.08&&this.boost>65}this._applyPowertrain(e,r,o,a,l,c,n,34,44);let u=Math.max(4,this.speed*.24),d=this.track.sampleAtS(this.s+u),h=Oi(d.yaw-s.yaw)/u,p=Math.min(1,this.speed/12),_=1/(1+this.speed*.018),m=1+Math.max(0,this.weightShift)*.28,g=n*(l?.42:1-o*.14),y=-this.steerInput*_*(l?2.35:1.45)*m*p,M=l?4.4:6.4*(.65+.35*g);this.yawRate+=(y-this.yawRate)*Math.min(1,e*M);let v=Math.max(-.58,Math.min(.58,this.yawRate*(l?.34:.22)/Math.max(.45,g)));if(this.driftAngle+=(v-this.driftAngle)*Math.min(1,e*(l?4.8:5.6)),this.autoDemo){let O=Math.max(-1.2,Math.min(1.2,h*22));this.lat+=(O-this.lat)*Math.min(1,e*3.4),this.latVel=(O-this.lat)*2}else{let O=h*this.speed*this.speed*.022,D=this.steerInput*_*13*m*p,H=(3.4+3*n)*(l?.56:1),U=(D+O)*(.58+.42*n)-this.latVel*H;this.latVel=Math.max(-11,Math.min(11,this.latVel+U*e)),this.lat+=this.latVel*e}let T=Math.abs(this.driftAngle),S=.92*Math.cos(T)+1.85*Math.sin(T),x=Math.max(1.05,this.track.roadHalfWidth-S*.52);if(Math.abs(this.lat)>x){let O=Math.abs(this.lat)-x;this.lat=Math.sign(this.lat)*x,this.latVel=-Math.sign(this.lat)*Math.min(2.8,Math.abs(this.latVel)*.35+O*3.5),this.suspVel+=.95,this.speed=Math.max(8,this.speed*(1-.45*e)),this.driftCombo=1,this.driftBank=0,this.collisionImpact=Math.min(1,this.collisionImpact+.6)}let b=Math.max(0,this.speed*Math.cos(this.driftAngle*.65)*e),E=this.s;this.s=this.track.wrapS(this.s+b),this.totalDistance+=b,E+b>=this.track.totalLength&&this.laps++,this._accumulateDrift(e);let P=this.track.sampleAtS(this.s);this.pos[0]=P.pos[0]+P.right[0]*this.lat,this.pos[1]=P.pos[1],this.pos[2]=P.pos[2]+P.right[2]*this.lat,this.yaw=Oi(P.yaw+this.driftAngle),this.headingYaw=P.yaw,this.paceNote=this.track.getUpcomingPaceNote(this.s)}_stepFreeRoam(e,t,n){let{steer:s,throttle:r,brake:o,handbrake:a,wantBoost:l}=t;this.speed<=.4&&o>.2&&r<.05?(this.speed=Math.max(-9,this.speed-9.5*e),this.steerInput+=(s-this.steerInput)*Math.min(1,e*7.5),this.boosting=!1,this.isBraking=!0,this.brakeGlow+=(1-this.brakeGlow)*Math.min(1,e*10)):this._applyPowertrain(e,s,r,o,a,l,n,30,40);let u=Math.abs(this.speed),d=Math.min(1,u/8),f=this.speed>=0?1:-1,h=1/(1+u*.025),p=-this.steerInput*h*(a?2.5:1.75)*d*f;this.yawRate+=(p-this.yawRate)*Math.min(1,e*(a?5:8)),this.headingYaw=Oi(this.headingYaw+this.yawRate*e);let _=this.speed>5?Math.max(-.56,Math.min(.56,this.yawRate*(a?.34:.16)/Math.max(.5,n))):0;this.driftAngle+=(_-this.driftAngle)*Math.min(1,e*(a?5:6.5));let m=Oi(this.headingYaw-this.driftAngle*.42),g=Math.sin(m)*this.speed,y=Math.cos(m)*this.speed,M=Math.min(1,e*(a?3.2:7.5*n));this.velX+=(g-this.velX)*M,this.velZ+=(y-this.velZ)*M;let v=this.pos[0]+this.velX*e,T=this.pos[2]+this.velZ*e,S=this.track.resolveFreeRoamCollision(v,T,this.velX,this.velZ,1.35);if(this.pos[0]=S.x,this.pos[1]=this.track.surfaceY,this.pos[2]=S.z,this.velX=S.vx,this.velZ=S.vz,S.hit){let x=Math.hypot(this.velX,this.velZ);this.speed=f*Math.min(Math.abs(this.speed),x),this.suspVel+=.9,this.collisionImpact=Math.min(1,this.collisionImpact+.65),this.driftCombo=1,this.driftBank=0}this.totalDistance+=Math.hypot(this.velX,this.velZ)*e,this.yaw=Oi(this.headingYaw+this.driftAngle*.65),this._accumulateDrift(e),this.paceNote={severity:"fast",dir:"straight",label:"\u81EA\u7531\u901B\u5C9B",mod:`\u9644\u8FD1 \xB7 ${this.landmark?.name||"\u732B\u5C9B\u8857\u533A"}`,dist:Math.round(this.landmark?.dist||0)}}_applyPowertrain(e,t,n,s,r,o,a,l,c){this.prevThrottle>.6&&n<.2&&this.speed>14?(this.backfireEvent=!0,this.backfireTimer=.16):this.backfireTimer=Math.max(0,this.backfireTimer-e),this.prevThrottle=n,this.isBraking=s>.12||r,this.brakeGlow+=((this.isBraking?1:0)-this.brakeGlow)*Math.min(1,e*12);let u=Math.abs(t)>Math.abs(this.steerInput)?7.2:10.2;this.steerInput+=(t-this.steerInput)*Math.min(1,e*u);let d=o&&this.boost>4&&n>.05;this.boosting=d,d?this.boost=Math.max(0,this.boost-24*e):this.boost=Math.min(100,this.boost+7.5*e);let f=d?c:l,h=Math.abs(this.driftAngle)*4.4*(this.speed/26),p=n*(d?22:15)*(.76+.24*a)-s*(22*(.7+.3*a))-(r?3.5:0)-h,_=.0075*this.speed*this.speed+1.1;this.speed+=(p-_*.24)*e,this.speed=Math.max(0,Math.min(f,this.speed));let m=Math.max(-1,Math.min(1,s*1.1+(r?.3:0)-n*.85));this.weightShift+=(m-this.weightShift)*Math.min(1,e*7.2)}_accumulateDrift(e){let t=Math.abs(this.driftAngle);if(t>.13&&this.speed>9){let n=t*this.speed*5.2*e;this.driftBank+=n,this.driftCombo=Math.min(5,this.driftCombo+e*.38),this.driftScore+=n*this.driftCombo,this.boost=Math.min(100,this.boost+t*e*18)}else this.driftCombo=Math.max(1,this.driftCombo-e*.65),this.driftBank=Math.max(0,this.driftBank-e*160)}};var YM=`
varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vViewDir;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vNormalW = normalize(mat3(modelMatrix) * normal);
  vViewDir = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,ZM=`
precision mediump float;
varying vec2 vUv;
varying vec3 vNormalW;
varying vec3 vViewDir;
uniform float uTime;
uniform float uRain;
uniform float uSpeed;
uniform float uWiperAngle;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

// Evaluate one crisp animated drop cell (single-pass mobile-friendly)
float rainDropMask(vec2 uv, vec2 grid, float t) {
  vec2 st = uv * grid;
  float colId = floor(st.x);
  float colSeed = hash21(vec2(colId, 7.13));
  st.y += t * (0.45 + colSeed * 0.55);
  vec2 id = floor(st);
  vec2 f = fract(st) - 0.5;
  float h = hash21(id + colSeed * 19.0);
  if (h < 0.44) return 0.0;
  float wobble = sin(st.y * 2.6 + h * 6.2831) * 0.12;
  float dropY = sin(t * 1.4 + h * 6.2831) * 0.22;
  vec2 d = (f - vec2(wobble, dropY)) * vec2(1.0, 1.45);
  float r = mix(0.14, 0.28, fract(h * 11.7));
  float body = smoothstep(r, r * 0.35, length(d));
  // Subtle trailing streak above each drop
  float trail = smoothstep(r * 0.55, 0.0, abs(f.x - wobble)) *
                smoothstep(dropY, dropY + 0.42, f.y) *
                smoothstep(0.5, dropY + 0.1, f.y) * 0.35;
  return clamp(body + trail, 0.0, 1.0);
}

void main() {
  float fres = pow(1.0 - abs(dot(normalize(vNormalW), normalize(vViewDir))), 3.0);
  // Black ceramic frit border & top sun strip (classic rally windshield detail)
  float fritX = smoothstep(0.455, 0.494, abs(vUv.x - 0.5));
  float fritY = smoothstep(0.470, 0.496, abs(vUv.y - 0.5));
  float topTint = smoothstep(0.82, 0.98, vUv.y) * 0.34;
  float frit = clamp(fritX + fritY, 0.0, 1.0);

  // Compute swept wiper clearing zone for left & right wiper pivots along bottom edge
  vec2 pL = vUv - vec2(0.28, 0.02);
  vec2 pR = vUv - vec2(0.72, 0.02);
  float rL = length(pL);
  float rR = length(pR);
  float aL = atan(pL.y, pL.x);
  float aR = atan(pR.y, pR.x);
  // Wiper trails clear a bright arc behind the moving blade
  float sweepCenter = mix(0.32, 2.65, uWiperAngle);
  float clearedL = smoothstep(0.62, 0.56, rL) * smoothstep(0.55, 0.05, abs(aL - sweepCenter));
  float clearedR = smoothstep(0.62, 0.56, rR) * smoothstep(0.55, 0.05, abs(aR - sweepCenter));
  float wiperClear = clamp(max(clearedL, clearedR) * 0.85, 0.0, 0.85);

  float drop = 0.0;
  if (uRain > 0.02) {
    float spdFlow = 1.0 + uSpeed * 0.04;
    float d1 = rainDropMask(vUv, vec2(18.0, 10.0), uTime * spdFlow);
    float d2 = rainDropMask(vUv + vec2(0.37, 0.19), vec2(29.0, 16.0), uTime * 0.72 * spdFlow);
    drop = clamp((d1 * 0.85 + d2 * 0.55) * uRain * (1.0 - wiperClear), 0.0, 1.0);
  }

  vec3 glassTint = mix(vec3(0.56, 0.72, 0.84), vec3(0.03, 0.035, 0.045), clamp(frit + topTint * 0.75, 0.0, 1.0));
  vec3 dropHighlight = vec3(0.86, 0.94, 1.0) * drop * (0.55 + fres * 0.45);
  vec3 col = glassTint * (0.28 + fres * 0.45) + dropHighlight;
  float alpha = clamp(0.04 + fres * 0.16 + topTint * 0.42 + frit * 0.88 + drop * 0.42, 0.03, 0.94);
  gl_FragColor = vec4(col, alpha);
}
`;function KM(){let e=[],t=[],n=[];for(let r=0;r<=12;r++){let o=r/12,a=o*2-1,l=(1-a*a)*.055;e.push(a*.68,.7+l*.3,.76+l),t.push(o,0),e.push(a*.56,1.24+l*.85,.3+l*.55),t.push(o,1)}for(let r=0;r<12;r++){let o=r*2,a=o+1,l=o+2,c=o+3;n.push(o,l,a,a,l,c)}let s=new gt;return s.setAttribute("position",new Ke(e,3)),s.setAttribute("uv",new Ke(t,2)),s.setIndex(n),s.computeVertexNormals(),s}function nd(){let i=new it;i.name="cat-rally-cockpit";let e=new it;e.name="rally-cockpit-chassis",i.add(e);let t=[],n=[],s=[],r=ne=>(t.push(ne),ne),o=ne=>(n.push(ne),ne),a=o(new Ft({color:1711652,roughness:.88,metalness:.08})),l=o(new Ft({color:1119515,roughness:.38,metalness:.25})),c=o(new Ft({color:1789322,roughness:.32,metalness:.55})),u=o(new Ft({color:9345446,roughness:.28,metalness:.82})),d=o(new Ft({color:1990824,roughness:.26,metalness:.35})),f=o(new Ft({color:16739096,emissive:6693376,roughness:.35,metalness:.2})),h=o(new Ft({color:1316378,roughness:.94,metalness:.02})),p=o(new Ft({color:16739096,emissive:10040064,roughness:.4})),_=(ne,Re,ve,Se,I,w,$=0,pe=0,le=0)=>{let _e=new Ye(r(Re),ve);return _e.position.set(Se,I,w),_e.rotation.set($,pe,le),ne.add(_e),_e},m=.28;_(e,new je(1.38,.28,.44),a,0,.58,.62),_(e,new je(1.36,.04,.28),l,0,.72,.72,.08,0,0),_(e,new je(.38,.14,.16),l,m,.76,.5,-.06,0,0),_(e,new je(.24,.36,.65),l,-.04,.38,.38,.12,0,0);let g=_(e,new yn(.012,.014,.26,8),u,-.09,.52,.24,-.22,0,0);_(g,new yn(.018,.018,.08,8),f,0,.14,0),_(e,new je(1.34,.06,1.05),d,0,.64,1.34,.05,0,0),_(e,new je(.42,.075,.34),d,0,.7,1.24,.04,0,0),_(e,new je(.36,.04,.04),l,0,.7,1.42);for(let ne of[-1,1])_(e,new je(.16,.09,.92),d,ne*.62,.67,1.3,.05,0,ne*-.14);for(let ne of[-1,1])_(e,new yn(.024,.028,.74,8),c,ne*.61,.98,.52,-.7,0,ne*.16),_(e,new yn(.022,.022,.92,8),c,ne*.55,1.26,-.14,Math.PI*.5,0,0),_(e,new je(.06,.42,1.05),l,ne*.69,.52,.22),_(e,new je(.14,.09,.07),d,ne*.79,.76,.54,0,ne*.22,0);_(e,new yn(.022,.022,1.12,8),c,0,1.26,.3,0,0,Math.PI*.5),_(e,new je(1.14,.05,.26),l,0,1.29,.18,.14,0,0),_(e,new je(.22,.052,.024),l,.02,1.16,.34,.06,.12,0);let y=document.createElement("canvas");y.width=512,y.height=256;let M=y.getContext("2d"),v=new _n(y);v.colorSpace=kt,s.push(v);let T=o(new rt({map:v}));_(e,new Nt(.32,.145),T,m,.745,.418,-.14,Math.PI,0);let S=new it;S.position.set(m,.66,.32),S.rotation.set(-.24,0,0),e.add(S),_(S,new Ei(.145,.016,10,32),h,0,0,0),_(S,new je(.022,.036,.036),p,0,.145,0),_(S,new je(.26,.028,.012),u,0,-.01,.012),_(S,new je(.034,.13,.012),u,0,-.07,.012),_(S,new yn(.052,.056,.032,14),l,0,0,.014,Math.PI*.5,0,0);let x=o(new rt({color:2287227}));_(S,new je(.068,.01,.006),x,0,.032,-.004);let b=o(new rt({color:3718648,transparent:!0,opacity:.9})),E=o(new rt({color:3718648,transparent:!0,opacity:.9})),P=_(S,new Ei(.028,.006,8,18),b,.145,.01,0,0,Math.PI*.5,0),O=_(S,new Ei(.028,.006,8,18),E,-.145,.01,0,0,Math.PI*.5,0);P.visible=!1,O.visible=!1;let D=o(new rt({color:16739096,transparent:!0,opacity:.9})),H=_(g,new Ei(.032,.006,8,18),D,0,.14,0,Math.PI*.5,0,0);H.visible=!1;for(let ne of[-1,1])_(S,new je(.026,.065,.006),u,ne*.092,.012,.042);_(e,new yn(.036,.042,.22,10),l,m,.64,.44,Math.PI*.5-.24,0,0);let U=new it;U.position.set(.32,.7,.8),U.rotation.set(-.72,0,0),e.add(U),_(U,new je(.014,.44,.01),l,0,.22,0);let B=new it;B.position.set(-.24,.7,.8),B.rotation.set(-.72,0,0),e.add(B),_(B,new je(.014,.42,.01),l,0,.21,0);let K=o(new Et({vertexShader:YM,fragmentShader:ZM,transparent:!0,depthWrite:!1,side:xt,uniforms:{uTime:{value:0},uRain:{value:1},uSpeed:{value:0},uWiperAngle:{value:.1}}})),q=new Ye(r(KM()),K);q.renderOrder=20,e.add(q);let ee=380,J=r(new je(.012,.46,.012)),se=o(new rt({color:13362431,transparent:!0,opacity:.48,depthWrite:!1,blending:Qn})),F=new Tn(J,se,ee);F.instanceMatrix.setUsage(hn),F.frustumCulled=!1,F.renderOrder=15,i.add(F);let j=[];for(let ne=0;ne<ee;ne++)j.push({x:(Math.random()-.5)*16,y:Math.random()*9.5,z:1.6+Math.random()*20,vy:13.5+Math.random()*6});let Z=64,z=r(new je(.055,.055,.16)),R=o(new rt({color:16755268,transparent:!0,opacity:.85,depthWrite:!1,blending:Qn})),G=new Tn(z,R,Z);G.instanceMatrix.setUsage(hn),G.frustumCulled=!1,G.renderOrder=16,i.add(G);let Q=Array.from({length:Z},()=>({active:!1,x:0,y:-99,z:0,vx:0,vy:0,vz:0,life:0,maxLife:.45})),te=0,oe=o(new rt({color:329741,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,side:xt})),me=new Ye(r(new Ai(.3,.72,32)),oe);me.position.set(m,1.04,.25),me.rotation.y=Math.PI,me.renderOrder=9500,me.visible=!1,i.add(me);let de=new it;de.name="rally-exterior-car",de.visible=!1,i.add(de);let Ee=o(new Ft({color:1451058,roughness:.12,metalness:.7})),He=o(new Ft({color:16720401,emissive:6686720,roughness:.3})),xe=o(new rt({color:16774614})),Te=o(new rt({color:16773314,transparent:!0,opacity:.24,depthWrite:!1,side:xt,blending:Qn})),Ge=o(new Ft({color:1579550,roughness:.9}));_(de,new je(1.74,.54,3.75),d,0,.56,.12),_(de,new je(1.46,.48,1.76),Ee,0,1.02,-.05),_(de,new je(1.5,.09,1.28),d,0,1.28,-.08),_(de,new je(.32,.04,3.45),f,0,.85,.18),_(de,new je(.32,.04,1.22),f,0,1.33,-.08),_(de,new je(1.68,.07,.3),f,0,1.26,-1.56,.18,0,0);for(let ne of[-1,1])_(de,new je(.06,.3,.24),l,ne*.64,1.06,-1.52),_(de,new je(.28,.11,.06),He,ne*.58,.68,-1.78),_(de,new je(.3,.12,.06),xe,ne*.58,.64,2.02),_(de,new Nt(1.25,4.6),Te,ne*.62,.12,4.25,-Math.PI*.5,0,0);let dt=[];for(let[ne,Re]of[[.84,1.18],[-.84,1.18],[.84,-1.08],[-.84,-1.08]]){let ve=_(de,new yn(.34,.34,.26,14),Ge,ne,.34,Re,0,0,Math.PI*.5);dt.push(ve)}let We=new it;We.name="rally-hand-twist-gizmo",We.visible=!1;let Rt=o(new rt({color:3718648,transparent:!0,opacity:.82,depthTest:!1})),ht=o(new rt({color:16739096,transparent:!0,opacity:.92,depthTest:!1}));_(We,new Ei(.052,.0045,8,24),Rt,0,0,0),_(We,new je(.012,.036,.008),ht,0,.055,0),We.renderOrder=10001;let ut=new mt,Pt=new De().makeScale(0,0,0),ke=new Ne,V=0;function _t(ne){if(!M)return;let Re=512,ve=256;M.fillStyle="#080c12",M.fillRect(0,0,Re,ve),M.strokeStyle=ne.boosting?"#ff6b18":"#223447",M.lineWidth=6,M.strokeRect(8,8,Re-16,ve-16);for(let I=0;I<14;I++){let w=I/13<=ne.rpmNorm;M.fillStyle=w?I<8?"#22e67b":I<11?"#ffaa22":"#ff2e2e":"#17202b",M.fillRect(28+I*33,24,24,18)}M.fillStyle="#111a24",M.fillRect(204,58,104,112),M.strokeStyle="#ff6b18",M.lineWidth=3,M.strokeRect(204,58,104,112),M.fillStyle="#ffffff",M.font="900 78px sans-serif",M.textAlign="center",M.textBaseline="middle",M.fillText(ne.gear,256,118),M.fillStyle="#ffefd3",M.font="900 66px sans-serif",M.textAlign="left",M.fillText(String(ne.kmh).padStart(3,"0"),28,114),M.fillStyle="#ff6b18",M.font="700 20px sans-serif",M.fillText("KM/H",30,158),M.textAlign="right",M.fillStyle=ne.mode==="rally"?"#45d9ff":"#5ef2a5",M.font="700 22px sans-serif",M.fillText(ne.mode==="rally"?"\u73AF\u5C9B\u62C9\u529B":"\u81EA\u7531\u901B\u5C9B",Re-28,84),M.fillStyle="#f5f3ee",M.font="900 28px sans-serif",M.fillText(`x${ne.driftCombo.toFixed(1)}`,Re-28,124),M.fillStyle="#ffaa44",M.font="700 18px sans-serif",M.fillText(`\u6C2E\u6C14 ${ne.boost}%`,Re-28,158),M.fillStyle="#121c26",M.fillRect(24,190,Re-48,44),M.fillStyle=ne.paceNote?.severity==="danger"?"#ff4433":"#ffe6a8",M.font="700 22px sans-serif",M.textAlign="center";let Se=ne.mode==="rally"?`${ne.paceNote?.label||"\u76F4\u9053"} \xB7 ${ne.paceNote?.dist||0}m \xB7 ${ne.landmark?.name||"\u732B\u5C9B"}`:`\u6B63\u5728\u7ECF\u8FC7 \xB7 ${ne.landmark?.name||"\u732B\u5C9B\u8857\u533A"}`;M.fillText(Se,Re*.5,214,Re-64),v.needsUpdate=!0}function Qe(ne,Re,{isCockpit:ve=!0,isXr:Se=!1,comfortVignette:I=!0,handWheel:w=null}={}){let $=ne.getTelemetry(),pe=ne.weather==="rain";e.visible=ve,de.visible=!ve,e.position.set(0,ne.suspBounce,0),e.rotation.set(ne.bodyPitch,0,ne.bodyRoll),S.rotation.z=ne.steerInput*1.45-ne.driftAngle*.9,g.rotation.x=ne.isBraking?-.45:-.22,x.color.setHex($.rpmNorm>.84?16723502:$.boosting?3718648:2287227);let le=w;if(P.visible=!!(ve&&le?.leftGripping),O.visible=!!(ve&&le?.rightGripping),H.visible=!!(ve&&le?.handbrake),P.visible&&b.color.setHex(le.boost?16739096:3718648),O.visible&&E.color.setHex(le.boost?16739096:3718648),le?.gestureType==="one-hand-twist"&&(le.rightLocal||le.leftLocal)){let W=le.rightLocal||le.leftLocal;We.visible=!0,We.position.set(W.x,W.y,W.z),We.rotation.set(0,0,le.steer*1.15),Rt.color.setHex(le.boost?16739096:le.brake>.2?16726832:3718648)}else We.visible=!1;let _e=pe?.5+.5*Math.sin(ne.simTime*(3.6+Math.min(2.2,ne.speed*.06))):.04,ge=-.95+_e*1.85;if(U.rotation.z=ge,B.rotation.z=ge*.92,K.uniforms.uTime.value=ne.simTime,K.uniforms.uRain.value=pe?1:0,K.uniforms.uSpeed.value=ne.speed,K.uniforms.uWiperAngle.value=_e,!ve){de.position.set(0,ne.suspBounce,0),de.rotation.set(ne.bodyPitch,0,ne.bodyRoll),He.emissive.setHex(ne.brakeGlow>.25?16720384:3343360);for(let W of dt)W.rotation.x=ne.wheelSpin}if((V++&3)===0&&_t($),F.visible=pe,pe){let W=Math.max(4,ne.speed*.85),C=Math.min(.45,ne.speed*.012);for(let ie=0;ie<ee;ie++){let Y=j[ie];Y.y-=Y.vy*Re,Y.z-=W*Re,Y.x-=ne.driftAngle*ne.speed*.22*Re,(Y.y<.1||Y.z<1.2||Math.abs(Y.x)>8.5)&&(Y.x=(Math.random()-.5)*16,Y.y=5.5+Math.random()*4.5,Y.z=3.5+Math.random()*19),ut.position.set(Y.x,Y.y,Y.z),ut.rotation.set(C,0,-ne.driftAngle*.35),ut.scale.set(1,1+ne.speed*.025,1),ut.updateMatrix(),F.setMatrixAt(ie,ut.matrix)}F.instanceMatrix.needsUpdate=!0}let N=$.drifting||ne.boosting?ne.boosting?3:2:0;for(let W=0;W<N;W++){let C=Q[te++%Z],ie=te&1?.82:-.82;C.active=!0,C.x=ie+(Math.random()-.5)*.25,C.y=.16,C.z=ve?1.8:-1.55,C.vx=(Math.random()-.5)*2.2-ne.driftAngle*4.5,C.vy=1.2+Math.random()*1.8,C.vz=-ne.speed*.45-Math.random()*3,C.life=0,C.maxLife=.32+Math.random()*.22}R.color.copy(ke.setHex(ne.boosting?5623039:pe?12115199:16755268));let k=!1;for(let W=0;W<Z;W++){let C=Q[W];if(!C.active){G.setMatrixAt(W,Pt);continue}if(C.life+=Re,C.life>=C.maxLife){C.active=!1,G.setMatrixAt(W,Pt);continue}k=!0,C.vy-=7.5*Re,C.x+=C.vx*Re,C.y=Math.max(.05,C.y+C.vy*Re),C.z+=C.vz*Re;let ie=1-C.life/C.maxLife;ut.position.set(C.x,C.y,C.z),ut.rotation.set(0,0,0),ut.scale.set(ie,ie,ie*1.6),ut.updateMatrix(),G.setMatrixAt(W,ut.matrix)}if(G.visible=k,k&&(G.instanceMatrix.needsUpdate=!0),Se&&ve&&I){let W=Math.min(1,Math.abs(ne.yawRate)*.45+Math.abs(ne.driftAngle)*.85),C=W>.22?Math.min(.58,(W-.22)*.72):0;oe.opacity+=(C-oe.opacity)*Math.min(1,Re*8),me.visible=oe.opacity>.015}else me.visible=!1,oe.opacity=0}function et(){i.removeFromParent(),We.removeFromParent();for(let ne of t)ne.dispose();for(let ne of n)ne.dispose();for(let ne of s)ne.dispose();F.dispose?.(),G.dispose?.(),t.length=0,n.length=0,s.length=0}return{root:i,handGizmo:We,driverEyeLocal:new L(m,1.02,-.14),update:Qe,dispose:et}}function JM(i,e=2){let t=Math.floor(i.sampleRate*e),n=i.createBuffer(1,t,i.sampleRate),s=n.getChannelData(0),r=0,o=0,a=0,l=0,c=0,u=0,d=0;for(let f=0;f<t;f++){let h=Math.random()*2-1;r=.99886*r+h*.0555179,o=.99332*o+h*.0750759,a=.969*a+h*.153852,l=.8665*l+h*.3104856,c=.55*c+h*.5329522,u=-.7616*u-h*.016898,s[f]=(r+o+a+l+c+u+d+h*.5362)*.045,d=h*.115926}return n}function id(){let i=!1,e=!1,t=null,n="",s=0;function r(){if(t)return t;let h=Lr();if(!h)return null;h.state==="suspended"&&h.resume().catch(()=>{});let p=h.createGain();p.gain.value=1e-4,p.connect(h.destination);let _=h.createBiquadFilter();_.type="lowpass",_.frequency.value=380,_.Q.value=2.4;let m=h.createGain();m.gain.value=.16,_.connect(m),m.connect(p);let g=h.createOscillator();g.type="sawtooth",g.frequency.value=62;let y=h.createOscillator();y.type="triangle",y.frequency.value=31;let M=h.createGain();M.gain.value=.85,g.connect(_),y.connect(M),M.connect(_);let v=JM(h,2),T=h.createBufferSource();T.buffer=v,T.loop=!0;let S=h.createBiquadFilter();S.type="bandpass",S.frequency.value=980,S.Q.value=1.8;let x=h.createGain();x.gain.value=1e-4,T.connect(S),S.connect(x),x.connect(p);let b=h.createBufferSource();b.buffer=v,b.loop=!0;let E=h.createBiquadFilter();E.type="lowpass",E.frequency.value=950;let P=h.createGain();return P.gain.value=1e-4,b.connect(E),E.connect(P),P.connect(p),g.start(),y.start(),T.start(),b.start(),t={ctx:h,master:p,engFilter:_,engGain:m,oscMain:g,oscSub:y,driftSrc:T,driftBand:S,driftGain:x,rainSrc:b,rainFilter:E,rainGain:P},t}function o(){if(!t||e||!i)return;let{ctx:h,master:p}=t,_=h.currentTime,m=h.createOscillator(),g=h.createGain();m.type="triangle",m.frequency.setValueAtTime(145,_),m.frequency.exponentialRampToValueAtTime(38,_+.09),g.gain.setValueAtTime(.28,_),g.gain.exponentialRampToValueAtTime(.001,_+.11),m.connect(g),g.connect(p),m.start(_),m.stop(_+.12)}function a(h){if(e||!i||!h||h.severity==="fast"||typeof window>"u"||!("speechSynthesis"in window))return;let p=performance.now(),_=`${h.label}:${Math.floor((h.dist||0)/25)}`;if(!(_===n||p-s<3400)){n=_,s=p;try{let m=new SpeechSynthesisUtterance(`${h.label}\uFF0C${h.mod}`);m.lang="zh-CN",m.rate=1.25,m.volume=.45,window.speechSynthesis.cancel(),window.speechSynthesis.speak(m)}catch{}}}function l(h,{isCockpit:p=!0,voice:_=!1}={}){if(!i)return;let m=r();if(!m)return;let g=m.ctx.currentTime,y=h.getTelemetry();m.master.gain.setTargetAtTime(e?1e-4:.34,g,.06);let M=44+y.rpmNorm*135+(h.boosting?26:0);m.oscMain.frequency.setTargetAtTime(M,g,.04),m.oscSub.frequency.setTargetAtTime(M*.5,g,.04);let v=(p?310:620)+y.rpmNorm*(p?420:880)+(h.boosting?350:0);m.engFilter.frequency.setTargetAtTime(v,g,.05),m.engGain.gain.setTargetAtTime(.16+y.rpmNorm*.18,g,.05);let T=Math.min(1,Math.max(0,(Math.abs(h.driftAngle)-.08)*2.6))*Math.min(1,h.speed/16);m.driftGain.gain.setTargetAtTime(T*(h.weather==="rain"?.34:.24),g,.05),m.driftBand.frequency.setTargetAtTime(h.weather==="rain"?720+h.speed*18:1180+T*450,g,.06);let S=h.weather==="rain"?p?.22:.32:1e-4;m.rainGain.gain.setTargetAtTime(S,g,.12),m.rainFilter.frequency.setTargetAtTime(p?620:1650,g,.12),h.backfireEvent&&o(),_&&h.mode==="rally"&&a(y.paceNote)}function c(){i=!0,r()}function u(){if(i=!1,t){let h=t.ctx.currentTime;t.master.gain.setTargetAtTime(1e-4,h,.04)}try{window.speechSynthesis?.cancel?.()}catch{}}function d(h){if(e=!!h,e)try{window.speechSynthesis?.cancel?.()}catch{}}function f(){if(u(),!t)return;let h=t;t=null;for(let p of[h.oscMain,h.oscSub,h.driftSrc,h.rainSrc])try{p.stop(),p.disconnect()}catch{}for(let p of[h.engFilter,h.engGain,h.driftBand,h.driftGain,h.rainFilter,h.rainGain,h.master])try{p.disconnect()}catch{}}return{start:c,stop:u,update:l,setMuted:d,get muted(){return e},dispose:f}}var sd={x:.28,y:.66,z:.32},rd={x:-.09,y:.56,z:.24},$M=140,jM=.038,QM=.056,eb=.092,tb=.118;function Qo(i){for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return i}function Fs(i,e,t){return Math.max(e,Math.min(t,i))}function Nm(i={}){let e=i.wheelX??sd.x,t=i.wheelY??sd.y,n=i.wheelZ??sd.z,s=i.hbX??rd.x,r=i.hbY??rd.y,o=i.hbZ??rd.z,a={left:{mode:"idle",lastSeen:-1e9,pos:new L,anchorAngle:0,gripZ0:n,anchorRoll:0,anchorYaw:0,curRoll:0,curYaw:0},right:{mode:"idle",lastSeen:-1e9,pos:new L,anchorAngle:0,gripZ0:n,anchorRoll:0,anchorYaw:0,curRoll:0,curYaw:0}},l=0,c=new L,u=new L,d=new L,f=new L,h=new L,p=new L,_=new L,m=new L,g=new L,y=new L;function M(b,E,P,O,D){let H=b.hand?.get(O);if(!H)return!1;let U=E.getJointPose?.(H,P);if(!U)return!1;let B=U.transform.position;return D.set(B.x,B.y,B.z),!0}function v(b,E,P,O,D,H,U){let B=a[b];B.pos.copy(E),B.curRoll=O,B.curYaw=D,B.lastSeen=H;let K=E.x-e,q=E.y-t,ee=E.z-n,J=Math.hypot(K,q),se=!U&&J>=.045&&J<=.34&&Math.abs(ee)<=.26,F=Math.hypot(E.x-s,E.y-r,E.z-o),j=!U&&b==="right"&&F<=.2;B.mode==="idle"?P&&(j&&!se?B.mode="handbrake":se?(B.mode="wheel",B.anchorAngle=Math.atan2(q,K),B.anchorRoll=O,B.anchorYaw=D,B.gripZ0=E.z):(B.mode="twist",B.anchorRoll=O,B.anchorYaw=D,B.gripZ0=E.z)):B.mode==="wheel"?(!P||J>.48||Math.abs(ee)>.38||U)&&(B.mode=P&&U?"twist":"idle",B.mode==="twist"&&(B.anchorRoll=O,B.anchorYaw=D,B.gripZ0=E.z)):B.mode==="twist"?P||(B.mode="idle"):B.mode==="handbrake"&&(!P||F>.34||U)&&(B.mode="idle")}function T(b,E,P="cockpit"){let O=P==="topdown";for(let G of["left","right"]){let Q=b?.[G],te=a[G];if(Q&&Q.pos){m.set(Q.pos.x,Q.pos.y,Q.pos.z);let oe=Number(Q.roll)||0,me=Number(Q.yaw)||0;v(G,m,!!Q.gripping,oe,me,E,O)}else te.mode!=="idle"&&E-te.lastSeen>$M&&(te.mode="idle")}let D=a.left,H=a.right,U=D.mode==="wheel",B=H.mode==="wheel",K=D.mode==="twist",q=H.mode==="twist",ee=H.mode==="handbrake",J=U||B||K||q||ee,se=0,F=0,j="none";if(U&&B){j="two-hand-wheel";let G=D.pos.x-H.pos.x,Q=D.pos.y-H.pos.y;if(Math.hypot(G,Q)>.04){let te=Math.atan2(Q,G);se=Fs(te/.82,-1,1)}F=(D.pos.z-D.gripZ0+(H.pos.z-H.gripZ0))*.5}else if(K||q){j="one-hand-twist";let G=q?H:D,Q=Qo(G.curRoll-G.anchorRoll),te=Qo(G.curYaw-G.anchorYaw),oe=Q*.8+te*.9;se=Fs(oe/.72,-1,1),F=G.pos.z-G.gripZ0}else if(U||B){j="one-hand-wheel";let G=U?D:H,Q=Math.atan2(G.pos.y-t,G.pos.x-e),te=Qo(Q-G.anchorAngle),oe=Qo(G.curRoll-G.anchorRoll)*.75+Qo(G.curYaw-G.anchorYaw)*.85,me=Math.abs(oe)>Math.abs(te)?oe:te;se=Fs(me/.85,-1,1),F=G.pos.z-G.gripZ0}l+=(se-l)*(J?.38:.22),!J&&Math.abs(l)<.01&&(l=0);let Z=0,z=0,R=!1;return j==="one-hand-twist"?F>.025?(Z=Fs(.28+(F-.025)/.115*.72,.28,1),R=F>.135):F<-.025?(z=Fs((-F-.025)/.095,0,1),Z=0,F<-.09&&Math.abs(l)>.36&&(ee=!0)):Z=.24:(U||B)&&(F<-.075?(z=Fs((-F-.075)/.11,0,1),Z=0):(Z=Fs(.76+Math.max(0,F)*3,.72,1),R=F>.105)),{active:J,gestureType:j,handsOnWheel:(U||K?1:0)+(B||q?1:0),leftGripping:U||K,rightGripping:B||q,leftLocal:U||K?{x:D.pos.x,y:D.pos.y,z:D.pos.z}:null,rightLocal:B||q?{x:H.pos.x,y:H.pos.y,z:H.pos.z}:null,pushZ:Number(F.toFixed(3)),steer:l,throttle:Z,brake:z,handbrake:ee,boost:R}}function S(b,E,P,O,D,H="cockpit"){let U={};if(!b||!E||!P||!O||!E.getJointPose)return T(U,D,H);O.updateMatrixWorld(!0);for(let B of b.inputSources){if(!B.hand)continue;let K=B.handedness==="left"?"left":B.handedness==="right"?"right":null;if(!K)continue;let q=M(B,E,P,"index-finger-tip",c),ee=M(B,E,P,"thumb-tip",u),J=M(B,E,P,"middle-finger-tip",d),se=M(B,E,P,"wrist",f);if(!q||!ee)continue;let j=a[K].mode!=="idle",z=c.distanceTo(u)<(j?QM:jM),R=!1;J&&se&&(R=d.distanceTo(f)<(j?tb:eb));let G=0,Q=0,te=M(B,E,P,"index-finger-metacarpal",h),oe=M(B,E,P,"pinky-finger-metacarpal",p);te&&oe&&(O.worldToLocal(h),O.worldToLocal(p),K==="right"?g.subVectors(h,p):g.subVectors(p,h),Math.hypot(g.x,g.y)>.015&&(G=Math.atan2(g.y,g.x)));let me=M(B,E,P,"middle-finger-metacarpal",_);se&&me&&(O.worldToLocal(f),O.worldToLocal(_),y.subVectors(_,f),Math.hypot(y.x,y.z)>.015&&(Q=Math.atan2(-y.x,y.z))),m.copy(c).add(u).multiplyScalar(.5),O.worldToLocal(m),U[K]={pos:{x:m.x,y:m.y,z:m.z},gripping:z||R,roll:G,yaw:Q}}return T(U,D,H)}function x(){a.left.mode="idle",a.right.mode="idle",a.left.lastSeen=-1e9,a.right.lastSeen=-1e9,l=0}return{sampleXr:S,stepLocal:T,reset:x}}var Dm=new Ne(1450544),Um=new Ne(8170198);function nb(i){return i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2}function ib(){if(document.getElementById("cat-rally-style"))return;let i=document.createElement("style");i.id="cat-rally-style",i.textContent=`
#cat-rally-launch {
  position: fixed; bottom: 16px; right: 16px; z-index: 2147483644;
  padding: 10px 18px; border: 2px solid #f5f3ee; border-radius: 12px;
  background: #0e1720; color: #ffefd3; font: 800 14px/1.2 system-ui, sans-serif;
  box-shadow: 4px 4px 0 #ff6b18; cursor: pointer; letter-spacing: 0.6px;
}
#cat-rally-launch:hover { background: #ff6b18; color: #0b0d11; border-color: #0b0d11; }
#cat-rally-overlay {
  position: fixed; inset: 0; z-index: 2147483645; background: #162230;
  display: none; overflow: hidden; user-select: none;
  font-family: "Segoe UI", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
}
#cat-rally-overlay.open { display: block; }
#cat-rally-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.cr-hud { position: absolute; inset: 0; pointer-events: none; color: #f5f3ee; }
.cr-box {
  background: rgba(11, 15, 22, 0.88); border: 2px solid #f5f3ee;
  box-shadow: 4px 4px 0 #090b0f; transform: skewX(-9deg);
}
.cr-box > * { transform: skewX(9deg); }
.cr-drift { position: absolute; top: 16px; left: 18px; padding: 8px 14px; min-width: 170px; }
.cr-drift-lbl { font-size: 11px; font-weight: 800; letter-spacing: 1.2px; color: #ff9c55; }
.cr-drift-val { font-size: 32px; font-weight: 900; font-style: italic; line-height: 1.02; color: #fff; }
.cr-drift-sub { font-size: 11px; font-weight: 800; color: #0b0d11; background: #f5f3ee; display: inline-block; padding: 1px 6px; margin-top: 3px; }
.cr-pace {
  position: absolute; top: 16px; left: 50%; transform: translateX(-50%) skewX(-9deg);
  display: flex; align-items: center; gap: 10px; padding: 7px 16px;
  background: #f5f3ee; color: #0b0d11; border: 2px solid #0b0d11; box-shadow: 4px 4px 0 #0b0d11;
}
.cr-pace > * { transform: skewX(9deg); }
.cr-pace-badge { padding: 3px 8px; background: #ff6b18; color: #0b0d11; font-weight: 900; font-size: 13px; }
.cr-pace[data-sev="danger"] .cr-pace-badge { background: #e52521; color: #fff; }
.cr-pace-main { font-size: 16px; font-weight: 900; font-style: italic; }
.cr-pace-mod { font-size: 11px; font-weight: 800; color: #4a5568; }
.cr-boost { position: absolute; top: 16px; right: 18px; padding: 8px 14px; width: 196px; }
.cr-boost-bar { height: 10px; background: rgba(255,255,255,0.16); margin-top: 5px; overflow: hidden; }
.cr-boost-fill { height: 100%; background: linear-gradient(90deg, #ff6b18, #38bdf8); width: 100%; }
.cr-map-wrap { position: absolute; bottom: 18px; left: 18px; display: flex; flex-direction: column; gap: 5px; }
.cr-map-ring {
  width: 132px; height: 132px; border-radius: 50%; overflow: hidden;
  border: 3px solid #0b0d11; box-shadow: 0 0 0 2px #f5f3ee, 4px 4px 0 #090b0f; background: #141c24;
}
.cr-map-tag { font-size: 11px; font-weight: 800; background: #0b0d11; border: 1.5px solid #f5f3ee; padding: 2px 8px; display: inline-block; }
.cr-speed {
  position: absolute; bottom: 18px; left: 50%; transform: translateX(-50%) skewX(-9deg);
  padding: 6px 18px; display: flex; align-items: baseline; gap: 10px;
}
#cat-rally-overlay.cockpit-view .cr-speed { display: none; }
.cr-speed-num { font-size: 40px; font-weight: 900; font-style: italic; line-height: 0.95; }
.cr-speed-gear { padding: 2px 9px; background: #ff6b18; color: #0b0d11; font-size: 18px; font-weight: 900; }
.cr-controls {
  position: absolute; bottom: 18px; right: 18px; pointer-events: auto;
  display: flex; flex-direction: column; align-items: flex-end; gap: 7px;
}
.cr-btn-row { display: flex; flex-wrap: wrap; gap: 6px; justify-content: flex-end; }
.cr-btn {
  cursor: pointer; padding: 6px 11px; border: 2px solid #0b0d11;
  background: #f5f3ee; color: #0b0d11; box-shadow: 2.5px 2.5px 0 #0b0d11;
  font: 800 12px/1.1 system-ui, sans-serif; transform: skewX(-8deg);
}
.cr-btn:hover { background: #ff6b18; color: #0b0d11; }
.cr-btn.primary { background: #ff6b18; color: #0b0d11; }
.cr-btn.exit { background: #1c2836; color: #f5f3ee; border-color: #f5f3ee; }
.cr-hints { font-size: 11px; font-weight: 700; color: #e2e8f0; text-shadow: 1px 1px 0 #0b0d11; }
`,document.head.append(i)}function sb(i,e,t){if(!i)return;let n=i.canvas.width,s=i.canvas.height,r=n*.5,o=s*.5;i.clearRect(0,0,n,s),i.fillStyle="#121a24",i.fillRect(0,0,n,s),i.save(),i.translate(r,o),i.rotate(t.yaw-Math.PI);let a=1.15;i.fillStyle="rgba(148, 163, 184, 0.28)";for(let l of e.buildings){let c=(l.minX-t.pos[0])*a,u=(l.minZ-t.pos[2])*a,d=(l.maxX-l.minX)*a,f=(l.maxZ-l.minZ)*a;i.fillRect(c,u,d,f)}i.beginPath();for(let l=0;l<e.points.length;l+=2){let c=(e.points[l][0]-t.pos[0])*a,u=(e.points[l][1]-t.pos[2])*a;l===0?i.moveTo(c,u):i.lineTo(c,u)}i.closePath(),i.strokeStyle=t.mode==="rally"?"#ff6b18":"rgba(255, 107, 24, 0.45)",i.lineWidth=3.5,i.stroke(),i.restore(),i.fillStyle="#38bdf8",i.beginPath(),i.moveTo(r,o-8),i.lineTo(r-5.5,o+6),i.lineTo(r+5.5,o+6),i.closePath(),i.fill(),i.strokeStyle="#ffffff",i.lineWidth=1.5,i.stroke()}function Fm(i,e=null){ib();let t=!1,n="cockpit",s=0,r=0,o=null,a=null,l=null,c=null,u=null,d=null,f=null,h=null,p=0,_=new Set,m=document.createElement("button");m.id="cat-rally-launch",m.type="button",m.textContent="\u{1F3CE}\uFE0F \u732B\u5C9B\u98DE\u8F66",m.title="\u7B2C\u4E00\u4EBA\u79F0\u96E8\u591C\u62C9\u529B / \u81EA\u7531\u901B\u5C9B\u98DE\u8F66",m.hidden=!0;let g=document.createElement("div");g.id="cat-rally-overlay",g.innerHTML=`
    <canvas id="cat-rally-canvas"></canvas>
    <div class="cr-hud">
      <div class="cr-box cr-drift">
        <div class="cr-drift-lbl">\u2726 \u732B\u5C9B\u6F02\u79FB\u5206 \xB7 <span id="cr-lap">\u7B2C 1 \u5708</span></div>
        <div class="cr-drift-val" id="cr-drift-val">0</div>
        <div class="cr-drift-sub" id="cr-drift-sub">\u81EA\u52A8\u5DE1\u822A\u4E2D \xB7 \u6309 WASD \u63A5\u7BA1</div>
      </div>
      <div class="cr-pace" id="cr-pace" data-sev="fast">
        <span class="cr-pace-badge" id="cr-pace-dist">50m</span>
        <div>
          <div class="cr-pace-main" id="cr-pace-label">\u5168\u6CB9\u76F4\u9053</div>
          <div class="cr-pace-mod" id="cr-pace-mod">\u4FDD\u6301\u7EBF\u8DEF</div>
        </div>
      </div>
      <div class="cr-box cr-boost">
        <div class="cr-drift-lbl">\u26A1 \u6C2E\u6C14 BOOST \xB7 <span id="cr-boost-pct">100%</span></div>
        <div class="cr-boost-bar"><div class="cr-boost-fill" id="cr-boost-fill"></div></div>
      </div>
      <div class="cr-map-wrap">
        <div class="cr-map-ring"><canvas id="cr-minimap" width="132" height="132"></canvas></div>
        <div class="cr-map-tag" id="cr-landmark">\u732B\u5C9B\u5317\u5927\u9053</div>
      </div>
      <div class="cr-box cr-speed">
        <span class="cr-speed-gear" id="cr-gear">3</span>
        <span class="cr-speed-num" id="cr-speed">0</span>
        <span style="font-size:12px;font-weight:900;color:#ff6b18">KM/H</span>
      </div>
      <div class="cr-controls">
        <div class="cr-hints">WASD \u9A7E\u9A76 \xB7 SPACE \u6F02\u79FB \xB7 SHIFT \u6C2E\u6C14 \xB7 V \u5207\u89C6\u89D2 \xB7 M \u73AF\u5C9B/\u81EA\u7531 \xB7 T \u96E8\u591C/\u6674\u6717 \xB7 ESC \u8FD4\u56DE</div>
        <div class="cr-btn-row">
          <button class="cr-btn primary" id="cr-mode-btn">\u73AF\u5C9B\u62C9\u529B</button>
          <button class="cr-btn" id="cr-view-btn">\u7B2C\u4E00\u4EBA\u79F0\u5EA7\u8231</button>
          <button class="cr-btn" id="cr-weather-btn">\u96E8\u591C</button>
          <button class="cr-btn" id="cr-audio-btn">\u{1F50A} \u58F0\u6D6A</button>
          <button class="cr-btn exit" id="cr-exit-btn">\u8FD4\u56DE\u732B\u5C9B</button>
        </div>
      </div>
    </div>
  `;let y=F=>g.querySelector("#"+F),M=y("cat-rally-canvas"),v=y("cr-minimap").getContext("2d"),T=new L,S=new L,x=new L(0,1,0);function b(){if(h&&(g.classList.toggle("cockpit-view",n==="cockpit"),y("cr-mode-btn").textContent=h.mode==="rally"?"\u6A21\u5F0F\uFF1A\u73AF\u5C9B\u62C9\u529B":"\u6A21\u5F0F\uFF1A\u81EA\u7531\u901B\u5C9B",y("cr-view-btn").textContent=n==="cockpit"?"\u89C6\u89D2\uFF1A\u7B2C\u4E00\u4EBA\u79F0\u5EA7\u8231":n==="topdown"?"\u89C6\u89D2\uFF1A\u4E0A\u5E1D\u4FEF\u89C6":"\u89C6\u89D2\uFF1A\u8F66\u5916\u8FFD\u5C3E",y("cr-weather-btn").textContent=h.weather==="rain"?"\u5929\u6C14\uFF1A\u96E8\u591C":"\u5929\u6C14\uFF1A\u6674\u6717",y("cr-audio-btn").textContent=d?.muted?"\u{1F507} \u9759\u97F3":"\u{1F50A} \u58F0\u6D6A",l)){let F=h.weather==="rain";l.background=F?Dm:Um,l.fog=new oo(F?1779512:10075611,F?.0082:.003)}}function E(){h&&(h.setMode(h.mode==="rally"?"freeroam":"rally"),b())}function P(){let F=["cockpit","topdown","chase"];n=F[(F.indexOf(n)+1)%F.length],b()}function O(){h&&(h.setWeather(h.weather==="rain"?"clear":"rain"),b())}function D(){d&&(d.setMuted(!d.muted),b())}function H(F){if(!t)return;let j=F.code;_.add(j),["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(j)&&F.preventDefault(),j==="KeyV"?P():j==="KeyM"?E():j==="KeyT"?O():j==="Escape"&&J()}function U(F){_.delete(F.code)}function B(){if(!o||!a||!t)return;let F=window.innerWidth,j=window.innerHeight;o.setSize(F,j,!1),a.aspect=F/Math.max(1,j),a.updateProjectionMatrix()}function K(){let F=_.has("KeyA")||_.has("ArrowLeft")?1:0;return{steer:(_.has("KeyD")||_.has("ArrowRight")?1:0)-F,throttle:_.has("KeyW")||_.has("ArrowUp")?1:0,brake:_.has("KeyS")||_.has("ArrowDown")?1:0,handbrake:_.has("Space"),boost:_.has("ShiftLeft")||_.has("ShiftRight")}}function q(F){if(!t)return;s=window.requestAnimationFrame(q);let j=Math.min(.05,Math.max(.001,(F-r)*.001));r=F;let Z=i();if(!Z?.scene||!o||!l||!u||!h)return;h.step(j,K()),u.root.position.set(h.pos[0],h.pos[1],h.pos[2]),u.root.rotation.set(0,h.yaw,0),u.root.updateMatrixWorld(!0);let z=n==="cockpit";if(u.update(h,j,{isCockpit:z,isXr:!1,comfortVignette:!1}),d?.update(h,{isCockpit:z,voice:!1}),z){let de=70+Math.min(1,h.speed/34)*5+(h.boosting?5:0);a.fov+=(de-a.fov)*Math.min(1,j*6),a.near=.05,a.updateProjectionMatrix(),T.copy(u.driverEyeLocal),T.x+=Math.max(-.02,Math.min(.02,-h.driftAngle*.03)),T.y+=h.suspBounce*.45,u.root.localToWorld(T),a.position.copy(T),S.set(u.driverEyeLocal.x-h.steerInput*.9-h.driftAngle*1.6,u.driverEyeLocal.y-.14,12),u.root.localToWorld(S),a.up.copy(x),a.lookAt(S)}else if(n==="topdown"){let me=h.headingYaw-p;for(;me>Math.PI;)me-=Math.PI*2;for(;me<-Math.PI;)me+=Math.PI*2;p+=me*Math.min(1,j*4.5);let de=Math.sin(p),Ee=Math.cos(p);a.fov+=(52-a.fov)*Math.min(1,j*6),a.near=.5,a.updateProjectionMatrix(),a.position.set(h.pos[0]-de*12.5,h.pos[1]+18.5,h.pos[2]-Ee*12.5),a.up.copy(x),a.lookAt(h.pos[0]+de*4,h.pos[1]+.6,h.pos[2]+Ee*4)}else{let me=h.headingYaw-p;for(;me>Math.PI;)me-=Math.PI*2;for(;me<-Math.PI;)me+=Math.PI*2;p+=me*Math.min(1,j*7.5);let de=Math.sin(p),Ee=Math.cos(p),He=4.3+(h.boosting?.55:0);a.fov+=(60+(h.boosting?6:0)-a.fov)*Math.min(1,j*6),a.near=.2,a.updateProjectionMatrix();let xe=h.pos[0]-de*He,Te=h.pos[2]-Ee*He,Ge=f.resolveFreeRoamCollision(xe,Te,0,0,.85);xe=Ge.x,Te=Ge.z,a.position.set(xe,h.pos[1]+2.45,Te),a.up.copy(x),a.lookAt(h.pos[0]+de*10,h.pos[1]+1,h.pos[2]+Ee*10)}let R=Z.scene,G=R.parent,Q=[];R.traverseVisible(me=>{(me.isPointLight||me.isSpotLight)&&(Q.push([me,me.intensity,me.distance]),me.intensity*=1.8**me.decay,me.distance*=1.8)}),c.add(R);try{o.render(l,a)}finally{c.remove(R),G&&G.add(R);for(let[me,de,Ee]of Q)me.intensity=de,me.distance=Ee;R.updateMatrixWorld(!0)}let te=h.getTelemetry();y("cr-drift-val").textContent=te.driftScore.toLocaleString(),y("cr-lap").textContent=te.mode==="rally"?`\u7B2C ${te.laps+1} \u5708`:"\u81EA\u7531\u6F2B\u6E38",y("cr-drift-sub").textContent=te.autoDemo?"\u81EA\u52A8\u5DE1\u822A\u4E2D \xB7 \u6309 WASD \u63A5\u7BA1":te.drifting?`\u6F02\u79FB\u8FDE\u51FB x${te.driftCombo.toFixed(1)} (+${te.driftBank})`:`\u5F53\u524D\u4F4D\u7F6E \xB7 ${te.landmark?.name||"\u732B\u5C9B"}`,y("cr-speed").textContent=String(te.kmh),y("cr-gear").textContent=te.gear,y("cr-boost-pct").textContent=`${te.boost}%`,y("cr-boost-fill").style.width=`${te.boost}%`,y("cr-landmark").textContent=`${te.mode==="rally"?"\u73AF\u5C9B\u62C9\u529B":"\u81EA\u7531\u901B\u5C9B"} \xB7 ${te.landmark?.name||"\u732B\u5C9B"}`;let oe=y("cr-pace");oe.dataset.sev=te.paceNote?.severity||"fast",y("cr-pace-dist").textContent=`${te.paceNote?.dist||0}m`,y("cr-pace-label").textContent=te.paceNote?.label||"\u76F4\u9053",y("cr-pace-mod").textContent=te.paceNote?.mod||"",sb(v,f,h)}function ee(F="rally"){let j=i();return t||!j?.scene?!1:(t=!0,_.clear(),f=new $o(1.8),h=new jo(f),h.setMode(F),p=h.yaw,o=new hc({canvas:M,antialias:!0,powerPreference:"high-performance"}),o.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),o.toneMapping=j.renderer.toneMapping,o.toneMappingExposure=j.renderer.toneMappingExposure,o.outputColorSpace=j.renderer.outputColorSpace,a=new zt(70,window.innerWidth/Math.max(1,window.innerHeight),.05,260),l=new ws,l.environment=j.scene.environment,c=new it,c.scale.setScalar(1.8),l.add(c),l.add(new yr(13624575,2503232,1.35)),u=nd(),l.add(u.root),d=id(),d.start(),g.classList.add("open"),m.hidden=!0,B(),b(),window.addEventListener("keydown",H),window.addEventListener("keyup",U),window.addEventListener("resize",B),r=performance.now(),s=window.requestAnimationFrame(q),!0)}function J(){t&&(t=!1,window.cancelAnimationFrame(s),window.removeEventListener("keydown",H),window.removeEventListener("keyup",U),window.removeEventListener("resize",B),_.clear(),g.classList.remove("open"),m.hidden=!1,d?.dispose(),d=null,u?.dispose(),u=null,o?.dispose(),o=null,l=null,c=null,a=null)}y("cr-mode-btn").onclick=E,y("cr-view-btn").onclick=P,y("cr-weather-btn").onclick=O,y("cr-audio-btn").onclick=D,y("cr-exit-btn").onclick=J,m.onclick=()=>{e&&e()||ee("rally")};function se(){m.isConnected||document.body.append(m,g)}return{mount:se,showButton(F){m.hidden=!F||t},open:ee,close:J,setMode(F){h?.setMode(F),b()},setView(F){(F==="cockpit"||F==="topdown"||F==="chase")&&(n=F,b())},setWeather(F){h?.setWeather(F),b()},get active(){return t},get state(){return h?{active:t,view:n,...h.getTelemetry()}:{active:!1}}}}var rb=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,ob=`
precision mediump float;
varying vec3 vDir;
uniform float uImmersion;
uniform float uRain;
uniform float uTime;
void main() {
  float elev = clamp(vDir.y, -0.25, 1.0);
  // Rainy twilight vs crisp clear sky gradient
  vec3 rainHoriz = vec3(0.14, 0.21, 0.30);
  vec3 rainZenith = vec3(0.035, 0.062, 0.105);
  vec3 clearHoriz = vec3(0.62, 0.78, 0.90);
  vec3 clearZenith = vec3(0.18, 0.42, 0.72);
  vec3 horiz = mix(clearHoriz, rainHoriz, uRain);
  vec3 zenith = mix(clearZenith, rainZenith, uRain);

  float hT = smoothstep(-0.08, 0.65, elev);
  vec3 sky = mix(horiz, zenith, hT);
  // Subtle distant Cat Island city-glow band along horizon in rain/night
  float cityGlow = exp(-abs(elev - 0.03) * 14.0) * (0.20 + 0.05 * sin(vDir.x * 6.0 + uTime * 0.4));
  sky += mix(vec3(0.22, 0.24, 0.26), vec3(0.36, 0.22, 0.14), uRain) * cityGlow;

  // Horizon-up smooth immersion curtain: as uImmersion glides 0 -> 1, the virtual sky
  // rises seamlessly from the street horizon up over the zenith into 100% opaque VR.
  float curtain = smoothstep(uImmersion * 1.45 - 0.45, uImmersion * 1.45 + 0.05, clamp(elev, 0.0, 1.0));
  float alpha = clamp((1.0 - curtain) * smoothstep(0.0, 0.08, uImmersion), 0.0, 1.0);
  if (uImmersion >= 0.995) alpha = 1.0;
  // Premultiplied alpha for alpha-blend XR compositor
  gl_FragColor = vec4(sky * alpha, alpha);
}
`;function Om(i,e){let t=new $o(1.8),n=new jo(t),s=nd(),r=id(),o=Nm(),a={active:!1,handsOnWheel:0,leftGripping:!1,rightGripping:!1,handbrake:!1},l=new it;l.name="xr-rally-rig",l.visible=!1,l.add(s.root),l.add(s.handGizmo),l.add(new yr(13624575,2503232,1.35)),i.add(l);let c=new Mo(98,24,16),u=new Et({vertexShader:rb,fragmentShader:ob,side:on,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:jn,uniforms:{uImmersion:{value:e?0:1},uRain:{value:1},uTime:{value:0}}}),d=new Ye(c,u);d.name="xr-rally-immersion-dome",d.frustumCulled=!1,d.renderOrder=-1e4,d.visible=!1,l.add(d);let f=new it;f.name="xr-rally-world-pivot";let h=new it;h.scale.setScalar(1.8),f.add(h),l.add(f);let p=[],_=[],m=[],g=[];function y(ke,V,_t,Qe,et){let ne=document.createElement("canvas");ne.width=320,ne.height=84;let Re=ne.getContext("2d"),ve=new _n(ne);g.push(ve);function Se(le){Re.clearRect(0,0,320,84),Re.fillStyle="rgba(14, 24, 34, 0.92)",Re.beginPath(),Re.roundRect(2,2,316,80,22),Re.fill(),Re.strokeStyle="#ff6b18",Re.lineWidth=4,Re.stroke(),Re.fillStyle="#ffefd3",Re.textAlign="center",Re.textBaseline="middle",Re.font="700 32px sans-serif",Re.fillText(le,160,44,296),ve.needsUpdate=!0}Se(ke);let I=new Nt(.18,.048),w=new rt({map:ve,side:xt,transparent:!0,depthTest:!1,depthWrite:!1});_.push(I),m.push(w);let $=new Ye(I,w);$.position.set(V,_t,Qe),$.rotation.y=Math.PI,$.renderOrder=10002,$.userData.fingerButton=!0,l.add($);let pe={mesh:$,action:et,rename:Se};return p.push(pe),pe}let M="idle",v="cockpit",T=0,S=0,x=!0,b=1,E=e?0:1,P=!1,O=0,D=.048,H={x:.28,y:.52,z:.94},U=new L,B=new Zt,K=new L(.01,.01,.01),q=new L,ee=new Zt,J=new L(1.8,1.8,1.8),se=new L,F=new Zt,j=new L,Z=new $n(0,0,0,"YXZ"),z=new L,R=new L,G=new De;function Q(ke){v=ke==="topdown"?"topdown":"cockpit",te.rename(v==="topdown"?"\u4E0A\u5E1D\u4FEF\u89C6":"\u8F66\u5185\u5EA7\u8231"),T=n.headingYaw}let te=y("\u8F66\u5185\u5EA7\u8231",.74,1.18,.4,()=>{Q(v==="cockpit"?"topdown":"cockpit")}),oe=y("\u73AF\u5C9B\u62C9\u529B",.54,1.18,.44,()=>{n.setMode(n.mode==="rally"?"freeroam":"rally"),oe.rename(n.mode==="rally"?"\u73AF\u5C9B\u62C9\u529B":"\u81EA\u7531\u901B\u5C9B")}),me=y("\u96E8\u591C",.34,1.18,.46,()=>{n.setWeather(n.weather==="rain"?"clear":"rain"),me.rename(n.weather==="rain"?"\u96E8\u591C":"\u6674\u6717")}),de=y("\u6697\u89D2:\u5F00",.14,1.18,.46,()=>{x=!x,de.rename(x?"\u6697\u89D2:\u5F00":"\u6697\u89D2:\u5173")}),Ee=[{val:1,label:"\u5168VR\u6C89\u6D78"},{val:.55,label:"MR\u6E10\u53D8"},{val:0,label:"\u7EAFMR\u900F\u89C6"}];function He(ke){return ke>=.85?"\u5168VR\u6C89\u6D78":ke<=.15?"\u7EAFMR\u900F\u89C6":`MR\u6E10\u53D8 ${Math.round(ke*100)}%`}function xe(ke){b=e?Math.max(0,Math.min(1,Number(ke)||0)):1,Te?.rename(He(b))}let Te=e?y("\u5168VR\u6C89\u6D78",-.06,1.18,.46,()=>{let ke=Ee.findIndex(_t=>Math.abs(_t.val-b)<.15),V=Ee[(ke+1)%Ee.length];xe(V.val)}):null;y("\u9000\u56DE\u6C99\u76D8",e?-.26:-.06,1.18,.42,()=>Rt());function Ge(ke){let V=0,_t=0,Qe=0,et=!1,ne=!1,Re=!1;for(let ve of ke.inputSources){let Se=ve.gamepad;if(!Se)continue;let I=Se.axes.length>=4?Se.axes[2]:Se.axes[0]||0,w=Se.axes.length>=4?Se.axes[3]:Se.axes[1]||0;Math.abs(I)>Math.abs(V)&&(V=Math.abs(I)>.12?I:0);let $=Se.buttons[0]?.value||0,pe=Se.buttons[1]?.value||0,le=!!Se.buttons[4]?.pressed,_e=!!Se.buttons[5]?.pressed;ve.handedness==="right"?(_t=Math.max(_t,$,w<-.15?-w:0),(pe>.5||le)&&(ne=!0),_e&&(Re=!0)):ve.handedness==="left"?(Qe=Math.max(Qe,$,w>.15?w:0),(pe>.5||le)&&(et=!0)):_t=Math.max(_t,$)}return Re&&!P&&(n.setMode(n.mode==="rally"?"freeroam":"rally"),oe.rename(n.mode==="rally"?"\u73AF\u5C9B\u62C9\u529B":"\u81EA\u7531\u901B\u5C9B")),P=Re,{steer:V,throttle:_t,brake:Qe,handbrake:et,boost:ne}}function dt(ke,V,_t="rally",Qe={}){if(M==="entering"||M==="driving")return;let et=!!Qe.immediate,ne=typeof Qe.immersion=="number"?Qe.immersion:1;if(V.updateMatrixWorld(!0),V.matrixWorld.decompose(U,B,K),ke){let Re=ke.transform;z.set(Re.position.x,Re.position.y,Re.position.z),We(Re.orientation,ee),Z.setFromQuaternion(ee,"YXZ");let ve=Z.y+Math.PI;l.rotation.set(0,ve,0),R.copy(s.driverEyeLocal).applyAxisAngle(new L(0,1,0),ve),l.position.copy(z).sub(R)}else l.position.set(-s.driverEyeLocal.x,.45,-s.driverEyeLocal.z),l.rotation.set(0,Math.PI,0);l.updateMatrixWorld(!0),n.reset(),o.reset(),n.setMode(_t),Q(Qe.view==="topdown"?"topdown":"cockpit"),oe.rename(n.mode==="rally"?"\u73AF\u5C9B\u62C9\u529B":"\u81EA\u7531\u901B\u5C9B"),xe(ne),E=et?b:e?0:1,M=et?"driving":"entering",S=et?1:0,O=performance.now(),l.visible=!0,d.visible=!0,r.start()}function We(ke,V){V.set(ke.x,ke.y,ke.z,ke.w)}function Rt(){M==="idle"||M==="exiting"||(M="exiting",S=1,r.stop())}function ht(ke,V,_t,Qe,et,ne){if(M==="idle")return null;let Re=Math.min(.05,Math.max(.001,(ke-O)*.001));if(O=ke,M==="entering")S=Math.min(1,S+Re/.85),S>=1&&(M="driving");else if(M==="exiting"&&(S=Math.max(0,S-Re/.72),S<=0))return M="idle",l.visible=!1,d.visible=!1,o.reset(),null;let ve=M==="driving"?Ge(V):{},Se=M==="driving"?o.sampleXr(V,_t,Qe,l,ke,v):{active:!1,gestureType:"none",handsOnWheel:0};a=Se;let I=Se.active?{steer:Math.abs(ve.steer||0)>.14?ve.steer:Se.steer,throttle:Math.max(ve.throttle||0,Se.throttle),brake:Math.max(ve.brake||0,Se.brake),handbrake:!!(ve.handbrake||Se.handbrake),boost:!!(ve.boost||Se.boost)}:ve;n.step(Re,I);let w=v==="cockpit";s.update(n,Re,{isCockpit:w,isXr:!0,comfortVignette:w&&x,handWheel:Se}),M==="driving"&&r.update(n,{isCockpit:w,voice:!0});let $=nb(S),pe=M==="exiting"?e?0:1:e?b*$:1;E+=(pe-E)*Math.min(1,Re*3.8),Math.abs(pe-E)<.004&&(E=pe),u.uniforms.uImmersion.value=E,u.uniforms.uRain.value=n.weather==="rain"?1:0,u.uniforms.uTime.value=n.simTime,d.visible=E>.005;let le=1.8;if(w){h.scale.setScalar(1.8),s.root.position.set(0,0,0),s.root.rotation.set(0,0,0),s.root.scale.setScalar(1);let k=-n.yaw,W=Math.cos(k),C=Math.sin(k),ie=-(n.pos[0]*W+n.pos[2]*C),Y=-(-n.pos[0]*C+n.pos[2]*W);f.position.set(ie,-n.pos[1],Y),f.rotation.set(0,k,0)}else{le=D;let k=D/1.8,W=n.headingYaw-T;for(;W>Math.PI;)W-=Math.PI*2;for(;W<-Math.PI;)W+=Math.PI*2;T+=W*Math.min(1,Re*5),h.scale.setScalar(D),s.root.position.set(H.x,H.y,H.z),s.root.rotation.set(0,n.yaw-T,0),s.root.scale.setScalar(k);let C=-T,ie=Math.cos(C),Y=Math.sin(C),fe=n.pos[0]*k,he=n.pos[1]*k,ue=n.pos[2]*k,Me=-(fe*ie+ue*Y),Xe=-(-fe*Y+ue*ie);f.position.set(H.x+Me,H.y-he,H.z+Xe),f.rotation.set(0,C,0)}l.updateMatrixWorld(!0),s.root.visible=$>.25;for(let k of p)k.mesh.visible=$>.7;let _e=!e,ge=_e?n.weather==="rain"?Dm:Um:null,N=_e?1:0;return $>=.999?(h.add(et),{attachedTo:h,scaleFactor:le,skyColor:ge,clearAlpha:N,state:{active:!0,phase:M,view:v,transition:1,immersion:Number(E.toFixed(2)),immersionTarget:Number(b.toFixed(2)),comfortVignette:x,handsOnWheel:a.handsOnWheel||0,handSteering:!!a.active,gestureType:a.gestureType||"none",...n.getTelemetry()}}):(ne.updateMatrixWorld(!0),ne.matrixWorld.decompose(U,B,K),h.updateMatrixWorld(!0),h.matrixWorld.decompose(q,ee,J),se.lerpVectors(U,q,$),F.slerpQuaternions(B,ee,$),j.lerpVectors(K,J,$),G.compose(se,F,j),et.matrixAutoUpdate=!1,et.matrix.copy(G),i.add(et),{attachedTo:i,restoreMatrixAuto:!0,scaleFactor:j.x,skyColor:ge,clearAlpha:N,state:{active:!0,phase:M,view:v,transition:Number($.toFixed(2)),immersion:Number(E.toFixed(2)),immersionTarget:Number(b.toFixed(2)),comfortVignette:x,handsOnWheel:a.handsOnWheel||0,handSteering:!!a.active,gestureType:a.gestureType||"none",...n.getTelemetry()}})}function ut(ke,V){ke&&(ke.attachedTo.remove(V),ke.restoreMatrixAuto&&(V.matrixAutoUpdate=!0,V.position.set(0,0,0),V.rotation.set(0,0,0),V.scale.set(1,1,1),V.updateMatrix()))}function Pt(){r.dispose(),s.dispose(),l.removeFromParent(),c.dispose(),u.dispose();for(let ke of _)ke.dispose();for(let ke of m)ke.dispose();for(let ke of g)ke.dispose();p.length=0}return{enter:dt,exit:Rt,step:ht,detach:ut,dispose:Pt,setImmersion:xe,setView:Q,setMode(ke){n.setMode(ke),oe.rename(n.mode==="rally"?"\u73AF\u5C9B\u62C9\u529B":"\u81EA\u7531\u901B\u5C9B")},setWeather(ke){n.setWeather(ke),me.rename(n.weather==="rain"?"\u96E8\u591C":"\u6674\u6717")},controls:p,get active(){return M!=="idle"},get state(){return{active:M!=="idle",phase:M,view:v,immersion:Number(E.toFixed(2)),immersionTarget:Number(b.toFixed(2)),comfortVignette:x,handsOnWheel:a.handsOnWheel||0,handSteering:!!a.active,gestureType:a.gestureType||"none",...n.getTelemetry()}}}}var fn=location.pathname.includes("cat-city"),ea=fn?.01:.009,Oc=!fn&&new URLSearchParams(location.search).get("harbor")==="1";if(Oc&&window.parent!==window)for(let i of["Float32Array","Float64Array","Int8Array","Uint8Array","Uint8ClampedArray","Int16Array","Uint16Array","Int32Array","Uint32Array"])window[i]=parent[i];var tn=null,Rc=null,Cc=null,Bt=null,ia=null,bd=[];function Ic(i){let e=document.getElementById("island-lesson");e&&(e.hidden=!i,i&&(e.textContent=i))}var Ze=null,Je=null,ds=null,Mt="grab",Os="",aa="",gd=0,xd=0,sa=0,Pc=0,Br=new WeakMap,la=[["grab","\u642C\u573A\uFF1A\u628A\u5C45\u6C11\u6216\u9053\u5177\u632A\u5F00\u4E00\u70B9\u518D\u653E\u4E0B"],["spring","\u8BD5\u620F\uFF1A\u8BA9\u4E00\u680B\u5927\u697C\u8DF3\u8D77\u6765"],["parade","\u5F00\u6F14\uFF1A\u53EC\u96C6\u5931\u91CD\u5DE1\u6E38"],["palm","\u538B\u8F74\uFF1A\u4E00\u638C\u7ED9\u697C\u4E0B\u76D6\u4E2A\u624B\u5370"],["undo","\u6536\u5DE5\uFF1A\u64A4\u9500\u638C\u5370\uFF0C\u91CD\u642D\u5E03\u666F"]],Xn=-1,od=0,Bm=new L,km=new L,bc=new L,Ur=!1,ta=!1,Sc=0,Bs=0,zs=null,Gs="",Fr=null,ks=0,ab=0,ad=new L,zm=new L,Gm=new L,us=null,Bi=null,_d=!1,ld="",cd=0,ni={reply:"\u4EC6\u4EBA\u5019\u547D\u3002\u53EF\u4EE5\u95EE\u6848\u60C5\uFF0C\u4E5F\u53EF\u4EE5\u4EA4\u7ED9\u6211\u529E\u3002",source:"offline",action:null,executed:!1,busy:!1},wc={wind:"\u9006\u98CE\u9001\u4FE1",orbit:"\u5931\u91CD\u542C\u8BC1",bell:"\u949F\u697C\u8FD8\u503A"},lb={wind:"\u634F\u4F4F\u53F3\u62E8\u52A0\u98CE\uFF0C\u5DE6\u62E8\u9001\u987A\u98CE",orbit:"\u634F\u4F4F\u4E0B\u538B\u52A0\u7801\uFF0C\u4E0A\u63D0\u51C6\u8BB8\u7740\u9646",bell:"\u5F20\u638C\u8F7B\u62CD\u50AC\u949F\uFF0C\u634F\u4F4F\u4E0A\u63D0\u514D\u5355"},Dt=document.createElement("button"),Un=fn&&new URLSearchParams(location.search).get("entry")==="island";Dt.id="enter-spatial";var Le={frames:0,locked:!1,mode:null,anchor:!1,rally:null};window.meditationSpatial=Le;var ii={ar:!1,vr:!1},zi=fn?Fm(()=>sn,()=>ii.vr||ii.ar?(Vr(!1,{sessionMode:ii.ar?"immersive-ar":"immersive-vr",startRally:!0,immersion:1}),!0):!1):null;zi&&(window.meditationRally=zi);Object.assign(Dt.style,{position:"fixed",top:"7px",left:"50%",transform:"translateX(-50%)",zIndex:2147483646,background:"#172e32",color:"white",borderRadius:"12px",padding:"10px 18px",cursor:"pointer"});var Lc=new URLSearchParams(location.search).get("mode")==="vr"?"immersive-vr":"immersive-ar";Dt.title="\u8FDB\u5165\u540E\uFF0C\u9762\u5411\u653E\u7F6E\u4F4D\u7F6E\uFF0C\u6309\u6273\u673A\u6216\u634F\u5408\u56FA\u5B9A\u3002";Dt.textContent=Lc==="immersive-ar"?"\u8FDB\u5165 MR \xB7 \u653E\u7F6E\u573A\u666F":"\u8FDB\u5165 VR \xB7 \u653E\u7F6E\u573A\u666F";Dt.disabled=!0;var Vi=document.createElement("button");Vi.id="enter-vr-rally";Vi.type="button";Vi.textContent="\u5168 VR \u732B\u5C9B\u98DE\u8F66";Vi.hidden=!0;Object.assign(Vi.style,{position:"fixed",top:"7px",left:"calc(50% + 148px)",transform:"translateX(-50%)",zIndex:2147483646,background:"#ff6b18",color:"#0b0d11",fontWeight:"800",border:"2px solid #f5f3ee",borderRadius:"12px",padding:"9px 15px",cursor:"pointer"});var Hi=document.createElement("button");Hi.id="enter-mr-rally";Hi.type="button";Hi.textContent="MR \u6E10\u53D8\u98DE\u8F66";Hi.hidden=!0;Object.assign(Hi.style,{position:"fixed",top:"7px",left:"calc(50% - 148px)",transform:"translateX(-50%)",zIndex:2147483646,background:"#153642",color:"#ffefd3",fontWeight:"800",border:"2px solid #ff6b18",borderRadius:"12px",padding:"9px 15px",cursor:"pointer"});Vi.onclick=()=>Vr(!1,{sessionMode:ii.vr?"immersive-vr":"immersive-ar",startRally:!0,immersion:1});Hi.onclick=()=>Vr(!1,{sessionMode:"immersive-ar",startRally:!0,immersion:.55});function Nc(){let i=fn&&!bt&&(ii.vr||ii.ar);Vi.hidden=!i,Hi.hidden=!(i&&ii.ar)}if(fn&&new URLSearchParams(location.search).has("mode")){let i=document.createElement("style");i.id="spatial-boot-hide",i.textContent="html,body{background:transparent!important}body>*:not(#enter-spatial):not(script){visibility:hidden!important}#enter-spatial{top:50%!important;transform:translate(-50%,-50%)!important;border:0}",document.head.append(i)}function kr(){delete document.documentElement.dataset.islandBoot,document.getElementById("spatial-boot-hide")?.remove(),Ic("")}navigator.xr?Promise.all([navigator.xr.isSessionSupported("immersive-ar").catch(()=>!1),navigator.xr.isSessionSupported("immersive-vr").catch(()=>!1)]).then(([i,e])=>{ii.ar=!!i,ii.vr=!!e,Nc(),!(Lc==="immersive-ar"?ii.ar:ii.vr)&&!bt&&(Dt.hidden=!0,kr())}):(Dt.hidden=!0,kr());document.addEventListener("DOMContentLoaded",()=>{document.body.append(Dt,Vi,Hi),zi?.mount()});var sn,nn,bt,cs,jt,vt,qt,ud;var yd,hs=!0,hd=!1,bn=[],ra=null,Tc=null,ls=null,cb=new L(0,.39,1.2),ca=null,vd=0,Vm=!1,dd=new De,ub=new De,hb=new L(1,1,1),Gi=new Map,Dc=window.requestAnimationFrame.bind(window),Sd=window.cancelAnimationFrame.bind(window),db=0;window.islandBootFrame=i=>{if(!Un||sn){Dc(i);return}let e=!1,t=r=>{e||(e=!0,clearTimeout(s),Sd(n),i(r))},n=Dc(t),s=setTimeout(()=>t(performance.now()),120)};window.worldRAF=i=>{let e=++db,t={fn:i,native:0};if(Gi.set(e,t),!bt&&!Oc){let n=s=>{Gi.delete(e)&&i(s)};Un&&!sn?window.islandBootFrame(n):t.native=Dc(n)}return e};window.worldCancel=i=>{let e=Gi.get(i);e&&(Sd(e.native),Gi.delete(i))};function Zm(i){for(let[e,t]of[...Gi])Gi.delete(e)&&t.fn(i)}Oc&&(window.requestAnimationFrame=window.worldRAF,window.cancelAnimationFrame=window.worldCancel,window.parkPierRuntime={get scene(){return sn?.scene},tick:Zm});window.meditationCapture=(i,e)=>{if(zi?.active||bt&&sn?.renderer===i)return!0;if(!(!e?.isScene||!e.children.some(t=>t.isGroup)||e.children.length<3))return(!sn||e.children.length>sn.scene.children.length)&&(sn={scene:e,renderer:i},Dt.disabled=!1,zi?.showButton(!bt),Un&&!Vm&&(Vm=!0,navigator.xr?(Ic("\u732B\u5C9B\u5DF2\u5C31\u7EEA \xB7 \u51C6\u5907\u8FDB\u5165\u7A7A\u95F4"),queueMicrotask(()=>Vr(!0))):(kr(),Dt.hidden=!0))),Oc};function Wn(i,e,t){let n=document.createElement("canvas");n.width=384,n.height=96;let s=n.getContext("2d");function r(a){s.clearRect(0,0,384,96),s.fillStyle="rgba(25,50,52,.91)",s.beginPath(),s.roundRect(1,1,382,94,39),s.fill(),s.fillStyle="#fff1d5",s.textAlign="center",s.font="40px sans-serif",s.fillText(a,192,62,370)}r(i);let o=new Ye(new Nt(.215,.054),new rt({map:new _n(n),side:xt,transparent:!0,depthTest:!1,depthWrite:!1}));return o.position.set(e,-.08,.28),vt.add(o),o.renderOrder=1e4,bn.push({mesh:o,action:t}),{mesh:o,rename(a){r(a),o.material.map.needsUpdate=!0}}}var ua=window.history.back.bind(window.history),fb=new URLSearchParams(location.search).get("from")==="creation",Uc={memory:["lamp","\u501F\u5149\u5BA4"],film:["film","\u7A97\u8FB9\u5BA4"],"skill-learning":["bell","\u94DC\u4F5C\u95F4"],absorber:["leaf","\u80B2\u82D7\u95F4"]};function pb(){let i=window.meditationCity?.activeInterior?.(),e=Uc[i];if(!e)return;sessionStorage.setItem("creation.returnRoom",e[0]);let t=ua;bt?bt.end().then(t):t()}function Hm(i="lamp"){sessionStorage.setItem("creation.returnRoom",i),bt?bt.end().then(ua):ua()}function Km(){let i=[];if(fn){let o=window.meditationCity;if(o&&i.push(...Wp(o,window.catIslandCatalogue)),fb&&o)for(let[a,[,l]]of Object.entries(Uc))i.push(["\u8FDB"+l,()=>{o.activeInterior?.()!==a&&o.enterInterior(a),sessionStorage.setItem("creation.returnRoom",Uc[a][0]),bt.end().then(ua)}]);i.push(["\u732B\u5C9B\u98DE\u8F66",()=>{Bt&&(Ze&&oa(!1),Bt.enter(ia,qt,"rally"))}])}else i.push(...qh(document));if(!i.length)return;let e=i,t=0,n=[];function s(o){n.push([e,t]),e=[...o,["\u8FD4\u56DE\u4E0A\u7EA7",()=>{[e,t]=n.pop()}]],t=0}let r=Wn(e[0][0],0,()=>{let[o,a,l]=e[t];l?s(l()):a(),Le.lastAction=o,r.rename(e[t][0])});r.mesh.position.y-=.152;for(let o of[-1,1]){let a=Wn(o<0?"\u4E0A\u4E00\u9879":"\u4E0B\u4E00\u9879",o*.24,()=>{t=(t+o+e.length)%e.length,r.rename(e[t][0])});a.mesh.position.y-=.152}return Le.programs=i.length,o=>{e=o??i,t=0,n.length=0,Le.programs=e.length,r.rename(e[0][0])}}function Wm(i){document.querySelector(i)?.click()}window.addEventListener("meditation-city-ready",()=>{if(!fn||!bt||!vt||Le.programs)return;let i=bn.length;Rc=Km();for(let{mesh:e}of bn.slice(i))Un&&(e.position.y+=.36),Bc.push(e)});var mb=new L,gb=new L,xb=new L(0,1,0);function _b(i,e){let t=i.getViewerPose(e);if(!t)return;let n=t.transform,s=n.position,r=n.orientation,o=gb.set(0,0,-1).applyQuaternion(r);if(Un){let a=ca?i.getHitTestResults(ca):[],l;for(let u of a){let d=u.getPose(e)?.transform;if(d&&mb.copy(xb).applyQuaternion(d.orientation).y>.966){l=d;break}}let c=o.y<-.06?-s.y/o.y:1/0;l?(vt.position.copy(l.position),Le.placement="surface"):c>0&&c<=4?(vt.position.copy(s).addScaledVector(o,c),vt.position.y=0,Le.placement="floor"):(o.y=0,o.lengthSq()<.001&&o.set(0,0,-1),o.normalize(),vt.position.set(s.x+1.2*o.x,0,s.z+1.2*o.z),Le.placement="floor"),vt.rotation.y=Math.atan2(-o.x,-o.z);return}o.y=0,o.lengthSq()<.001&&o.set(0,0,-1),o.normalize(),vt.position.set(s.x+o.x*1.2,s.y-.39,s.z+o.z*1.2),vt.rotation.y=Math.atan2(-o.x,-o.z)}async function yb(i){if(!hs)return;hs=!1,Le.locked=!0;let e=bt,t=++vd;if(i.createAnchor&&typeof XRRigidTransform<"u")try{let n=vt.position,s=vt.quaternion,r=await i.createAnchor(new XRRigidTransform({x:n.x,y:n.y,z:n.z},{x:s.x,y:s.y,z:s.z,w:s.w}),jt);if(e!==bt||t!==vd||hs){r.delete();return}cs=r,ra=null,Le.anchor=!0}catch{}}function Ac(){Bi?.update(!1),vd++,cs?.delete(),cs=null,Tc=null,ra=null,hs=!0,Le.anchor=!1,Le.locked=!1}var Fc=new ts,Jm=new Zt,fd=[],Bc=[];function wd(i,e){Un&&(e=Kh(i,jt,e)??e);let t=i.getPose(e.targetRaySpace,jt);if(!t)return;let n=t.transform;return Fc.ray.origin.copy(n.position),Fc.ray.direction.set(0,0,-1).applyQuaternion(Jm.copy(n.orientation)),$m()}function $m(){fd.length=0;let i=Bt?.active?bd:Bc;return Fc.intersectObjects(i,!1,fd),fd.find(e=>e.object.visible)?.object}function Xm(i){let e=Bt?.active?Bt.controls:bn;for(let{mesh:t}of bn)t.userData.focused=!1;if(Bt)for(let{mesh:t}of Bt.controls)t.userData.focused=!1;if(!hs)for(let t of bt.inputSources){let n=wd(i,t);n&&(n.userData.focused=!0)}Le.focused=e.some(({mesh:t})=>t.userData.focused);for(let{mesh:t}of e)t.material.color.setHex(t.userData.focused?8454061:16777215)}function vb(i){if(us?.consumed(i.inputSource,performance.now()))return;if(ds?.consumesSelect(i)||Br.has(i.inputSource)){Br.delete(i.inputSource);return}if(!jt||!Le.frames)return;if(hs){i.frame.getPose(i.inputSource.targetRaySpace,jt)&&yb(i.frame);return}let e=wd(i.frame,i.inputSource);(Bt?.active?Bt.controls:bn).find(({mesh:n})=>n===e)?.action()}var Mb={gaze:"\u89C6\u7EBF\u7784\u51C6",head:"\u5934\u5411\u7784\u51C6",hand:"\u624B\u90E8\u7784\u51C6",controller:"\u624B\u67C4\u7784\u51C6","transient-pointer":"\u7CFB\u7EDF\u9009\u62E9\u5C04\u7EBF"};function Or(i){aa=i,gd=performance.now()+1650}function na(i){return!i||(Fc.ray.copy(i),$m())?Je?.aim(null,null):Je?.aim(i.origin,i.direction,Mt)}function Ec(i){let e=i?.gamepad?.hapticActuators?.[0];e&&e.pulse(Mt==="palm"?.42:.16,Mt==="palm"?70:24).catch(()=>{})}function Md(i){la[Xn]?.[0]===i&&(Xn++,Xn===la.length&&(Ze.challenge("\u518D\u62CD\u4E00\u6B21"),Or("\u6740\u9752\uFF01\u6574\u5EA7\u57CE\u90FD\u662F\u7FA4\u6F14")))}function pd(i,e){let t=performance.now();return Mt==="palm"&&t<Pc||!na(i)||!Je.cast(Mt)?!1:(Mt==="palm"&&(Pc=t+850),Ec(e),Md(Mt),!0)}function zr(){Ur=!1,ta=!1,Sc=0,Br=new WeakMap,ds?.cancel(),Je?.cancelGrab(),Je?.cancelRune?.(),Je?.aim(null,null)}function bb(i){if(Ze.page==="court"&&Je?.status.trial&&Je.status.trial.kind!==i){Or("\u8FD9\u6848\u4ECD\u5728\u5BA1\uFF0C\u53EF\u4EE5\u5148\u7ED3\u6848\u6216\u64A4\u9500");return}zr(),Mt=i,aa="",sa=0,Ze.select(i)}function jm(i){Bs++,zr(),Gr(),zs?.cancel(),ks++,ni.busy=!1,i==="play"?(Je?.cancelTrial(),Mt="grab"):wc[Mt]||(Mt=Je?.status.trial?.kind??"wind"),Ze.setPage(i),Ze.select(Mt),i==="steward"&&Ze.reply(ni.reply)}function md(i){let e=Je?.decideTrial(i);return e||Or("\u7B49\u4EC6\u4EBA\u5BA3\u8BFB\u5B8C\u6848\u60C5\u518D\u5224"),!!e}function Sb(i){if(!Ze?.opened||Ze.page!=="steward"||!Le.locked)return{ok:!1,text:"\u503C\u73ED\u5E2D\u5DF2\u5173\u95ED\u3002"};let e=Je.status.trial;if(i==="status")return{ok:!0,text:e?`${wc[e.kind]}\uFF0C\u5F53\u4E8B\u4EBA\u662F${e.targetName}\u3002${e.prompt}`:"\u8857\u533A\u65E0\u6848\u3002\u60A8\u53EF\u4EE5\u4EB2\u81EA\u9009\u4EBA\uFF0C\u6216\u53EB\u6211\u4EE3\u5F00\u4E00\u573A\u3002"};if(i==="wind"||i==="hearing"||i==="bell"){let t=i==="hearing"?"orbit":i;if(e)return{ok:!1,text:`${wc[e.kind]}\u8FD8\u5728\u5BA1\u3002\u53EF\u4EE5\u5148\u5BBD\u8D66\u6216\u64A4\u9500\u3002`};let n=Je.startTrial(t);return n&&(Mt=t,Ze.select(Mt)),{ok:n,text:n?`\u5DF2\u66FF\u60A8\u4F20\u5230${Je.status.trial.targetName}\uFF0C\u5F00\u5BA1${wc[t]}\u3002\u53EF\u56DE\u503C\u73ED\u5E2D\u4EB2\u81EA\u6539\u5224\u3002`:"\u8857\u4E0A\u6682\u65F6\u6CA1\u6709\u5408\u9002\u7684\u5F53\u4E8B\u4EBA\u3002"}}if(i==="advance"||i==="pardon"){let t=Je.decideTrial(i==="advance"?"press":"pardon");return{ok:t,text:t?i==="advance"?"\u5DF2\u7167\u60A8\u7684\u610F\u601D\u52A0\u5224\uFF0C\u6B63\u5728\u6267\u884C\u3002":"\u5DF2\u5BA3\u8BFB\u5BBD\u8D66\uFF0C\u5F53\u4E8B\u4EBA\u6B63\u5728\u5F52\u4F4D\u3002":e?"\u73B0\u5728\u8FD8\u4E0D\u80FD\u6539\u5224\u3002"+e.prompt:"\u5F53\u524D\u6CA1\u6709\u672A\u7ED3\u7684\u6848\u5B50\u3002"}}if(i==="undo"){let t=Je.undo();return{ok:t,text:t?"\u5DF2\u64A4\u9500\u521A\u624D\u7684\u5904\u7F6E\u3002":"\u76EE\u524D\u6CA1\u6709\u53EF\u64A4\u9500\u7684\u52A8\u4F5C\u3002"}}return{ok:!1,text:"\u8FD9\u4EF6\u4E8B\u4E0D\u5728\u6211\u7684\u804C\u6743\u5185\u3002"}}function ki(i,e="offline",t=null,n=!1){ni={reply:i,source:e,action:t,executed:n,busy:!1},Ze?.reply(i)}async function qm(i){if(!i?.trim()||Ze?.page!=="steward")return;Gr();let e=++ks;ni.busy=!0,Ze.reply("\u4EC6\u4EBA\u6B63\u7FFB\u9605\u6848\u7C3F\u2026\u2026");try{let t=await zs.ask(i);if(e!==ks||Ze?.page!=="steward")return;ki(t.text,t.source,t.action,t.executed)}catch{e===ks&&ki("\u6CA1\u80FD\u4F20\u5230\u3002\u6848\u7C3F\u6CA1\u6709\u53D8\u5316\uFF0C\u53EF\u4EE5\u518D\u8BD5\u3002")}}function Gr(){if(!Fr)return;let i=Fr;Fr=null,i.onresult=i.onerror=i.onend=null,i.abort()}async function wb(){Gr();let i=window.SpeechRecognition??window.webkitSpeechRecognition,e=Bs;try{if(!i?.available||await i.available({langs:["zh-CN"],processLocally:!0})!=="available"){e===Bs&&ki("\u672C\u673A\u4E2D\u6587\u542C\u5199\u4E0D\u53EF\u7528\u3002\u70B9\u300C\u9000\u573A\u5199\u53E3\u8C15\u300D\u53EF\u7528\u7CFB\u7EDF\u952E\u76D8\uFF0C\u5199\u597D\u540E\u56DE\u5230\u8FD9\u91CC\u4F20\u4EE4\u3002");return}if(e!==Bs)return;let t=new i;Fr=t,t.lang="zh-CN",t.processLocally=!0,t.interimResults=!1,Ze.reply("\u6211\u5728\u542C\u3002\u8BF4\u5B8C\u4E00\u53E5\u540E\u4F1A\u8BFB\u56DE\uFF0C\u70B9\u300C\u4EA4\u7ED9\u4EC6\u4EBA\u300D\u786E\u8BA4\u3002"),t.onresult=n=>{Gs=n.results[0][0].transcript.slice(0,240),ki("\u542C\u5230\uFF1A"+Gs+"\u3002\u8BF7\u70B9\u300C\u4EA4\u7ED9\u4EC6\u4EBA\u300D\u3002")},t.onerror=()=>ki("\u6CA1\u6709\u542C\u6E05\u3002\u53EF\u4EE5\u91CD\u8BD5\u6216\u7528\u7CFB\u7EDF\u952E\u76D8\u5199\u53E3\u8C15\u3002"),t.onend=()=>{Fr===t&&(Fr=null)},t.start()}catch{e===Bs&&ki("\u542C\u5199\u672A\u542F\u52A8\u3002\u53EF\u4EE5\u7528\u300C\u9000\u573A\u5199\u53E3\u8C15\u300D\u8F93\u5165\u3002")}}async function Tb(){let i=bt;Gr(),zs?.cancel(),ks++;try{i&&await i.end()}catch{ki("\u672A\u80FD\u9000\u51FA\u7A7A\u95F4\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002");return}Rm(zs,{initialDraft:Gs,onDraft:e=>{Gs=e},onClose:()=>{_d=!0,Dt.hidden=!1,Vr()}})}function oa(i){zr(),aa="",Os="",sa=0,Pc=0,i||(Je?.cancelTrial(),Mt="grab",Bs++,ks++,Gr(),zs?.cancel(),ni.busy=!1),Ze.show(i,Le.locked,tn?.visiting||tn?.loading,bn),i&&(Je??=vm(vt,sn.scene),Ze.select(Mt),Ze.status())}function Ab(){us=Cm(),zs??=Em({execute:Sb,context:()=>{let i=Je?.status.trial;return{trial:i?.kind==="orbit"?"hearing":i?.kind??null,phase:i?.phase??null,revision:Je?.status.actions??0}}}),Ze=Sm(vt,Wn,oa,bb,()=>{let i=!!Je?.status.heldId;if(zr(),i){Or("\u5DF2\u53D6\u6D88\u6293\u53D6");return}let e=Je.undo();Or(e===!1?"\u8FD8\u6CA1\u6709\u53EF\u64A4\u9500\u7684\u52A8\u4F5C":"\u5DF2\u64A4\u9500\u4E0A\u4E00\u6B65"),e!==!1&&Md("undo")},()=>{Xn=Xn<0||Xn===la.length?0:-1,Ze.challenge(Xn<0?"\u7247\u573A\u6311\u6218":"\u9000\u51FA\u6311\u6218")},{page:jm,decide:md,setup:Tb,speak:wb,ask:i=>{i==="\u66FF\u6211\u5F00\u4E00\u573A\u65B0\u6848"&&(i="\u66FF\u6211\u5F00\u6848\uFF1A"+Zo[ab++%Zo.length][1]),qm(i)},sendDraft:()=>{Gs.trim()?qm(Gs):ki("\u5C1A\u672A\u5199\u53E3\u8C15\u3002\u53EF\u70B9\u300C\u8BF4\u53E5\u53E3\u8C15\u300D\u6216\u300C\u9000\u573A\u5199\u53E3\u8C15\u300D\u3002")}}),ds=cm({blocked:(i,e)=>!!(e&&(us?.consumed(e,performance.now())||wd(i,e))),aim:(i,e)=>(Os=e,Ze.page==="steward"||Je?.status.trial?Je?.aim(null,null):na(i)),begin:(i,e,t,n)=>{if(Ze.page==="steward")return!1;if(Ze.page==="court"){let s=Je.status.trial;if(s)return s.phase!=="choice"?!1:(Ur=!0,km.copy(e),bc.set(0,0,0),!0);let r=na(i);return!r||!Je.startTrial(Mt,r.id)?!1:(Ec(n),!0)}return Mt==="palm"&&n?.hand&&n.targetRayMode==="tracked-pointer"?!1:Mt==="palm"?(zm.copy(i.origin),Gm.copy(i.direction),na(i)?(ta=!0,Sc=0,ad.copy(e),Je.traceRune(e,1),!0):!1):Mt!=="grab"?pd(i,n):!na(i)||!Je.grab(e)?!1:(Bm.copy(e),od=0,Ec(n),!0)},move:i=>{if(Ur){bc.copy(i).sub(km).applyQuaternion(Jm.copy(vt.quaternion).invert());return}if(ta){Sc+=i.distanceTo(ad),ad.copy(i),Je?.traceRune(i,1);return}Mt==="grab"&&(od=i.distanceTo(Bm),Je?.drag(i))},end:i=>{if(ta){if(ta=!1,i){Je?.cancelRune();return}Sc<.06?Je?.cancelRune():Je?.finishRune(),pd({origin:zm,direction:Gm},null);return}if(Ur){if(Ur=!1,i)return;let t=(Je?.status.trial?.kind??Mt)==="wind"?bc.x:-bc.y;Math.abs(t)>=.055?md(t>0?"press":"pardon"):Or("\u634F\u4F4F\u518D\u79FB\u52A8\u7EA6\u4E00\u638C\u5BBD\uFF0C\u6216\u70B9\u5224\u51B3\u6309\u94AE");return}Mt!=="grab"||!Je||(i?Je.cancelGrab():(Je.release(),od>=.04&&Md("grab")))},runeDraw:(i,e)=>{Ze.page==="play"&&Mt==="palm"&&Je?.traceRune(i,e)},runeStop:()=>{Ze.page==="play"&&Mt==="palm"&&Je?.finishRune()},palm:(i,e)=>Ze.page==="court"&&Je.status.trial?.kind==="bell"&&Je.status.trial?.phase==="choice"?md("press")?(Ec(e),!0):!1:Ze.page==="play"&&Mt==="palm"?pd(i,e):!1}),Ze.show(!1,!1,!1,bn)}function Ym(i,e){let t=i.inputSource;if(e&&Br.delete(t),!Ze?.opened||!Le.locked)return;let n=sn.scene;qt.add(n),n.updateMatrixWorld(!0);try{(e?ds.selectStart(i,jt):ds.selectEnd(i,jt))&&Br.set(t,!0)}finally{qt.remove(n),n.updateMatrixWorld(!0)}}function Eb(){Bt?.dispose(),Bt=null,bd.length=0,ia=null,Le.rally=null,delete Le.enterRally,delete Le.exitRally,delete Le.setRallyImmersion,delete Le.setRallyView,Bi?.dispose(),Bi=null,Cc?.dispose(),Cc=null,kr(),us=null,Bs++,ks++,Gr(),zs?.cancel(),ni.busy=!1,zr(),Ze?.dispose(),Je?.dispose(),Ze=Je=ds=null,Mt="grab",Xn=-1,xd=0,Pc=0,Le.divine=null,Rc=null,tn?.dispose(),tn=null,ls?.dispose(),ls=null,ca?.cancel(),ca=null,nn?.setAnimationLoop(null),nn?.dispose(),nn?.forceContextLoss(),nn=null,jt?.removeEventListener("reset",yd),Ac(),bn.splice(0).forEach(({mesh:i})=>{i.geometry.dispose(),i.material.map.dispose(),i.material.dispose()}),Bc.length=0,Le.focused=!1,Le.lastLocked=null,bt=null,jt=null,vt=null,qt=null,Le.mode=null,Le.frames=0,Le.programs=0;for(let[i,e]of Gi)e.native=Dc(t=>{Gi.delete(i)&&e.fn(t)});Dt.disabled=!1,Dt.hidden=!1,Nc(),zi?.showButton(!0)}async function Vr(i=!1,e=null){if(!sn||hd||bt)return;let t=e?.sessionMode||Lc,n=!!e?.startRally,s=typeof e?.immersion=="number"?e.immersion:1,r=n;zi?.close(),zi?.showButton(!1),Vi.hidden=!0,Hi.hidden=!0,hd=!0,Dt.disabled=!0;try{if(!navigator.xr||!await navigator.xr.isSessionSupported(t)){let h=new Error("\u5F53\u524D\u8FD0\u884C\u73AF\u5883\u4E0D\u652F\u6301\u6240\u9009 XR \u6A21\u5F0F");throw h.name="NotSupportedError",h}let o=fn||Un?["anchors","hit-test","hand-tracking"]:["anchors"];bt=await navigator.xr.requestSession(t,{requiredFeatures:["local-floor"],optionalFeatures:o}),bt.addEventListener("end",()=>queueMicrotask(Eb),{once:!0});for(let h of Gi.values())Sd(h.native);nn=new sn.renderer.constructor({alpha:!0,antialias:!0,powerPreference:"high-performance"}),nn.toneMapping=sn.renderer.toneMapping,nn.toneMappingExposure=sn.renderer.toneMappingExposure,nn.outputColorSpace=sn.renderer.outputColorSpace,nn.xr.enabled=!0,nn.xr.setReferenceSpaceType("local-floor"),nn.xr.setFramebufferScaleFactor(.8),await nn.xr.setSession(bt),jt=nn.xr.getReferenceSpace();let a=await bt.requestReferenceSpace("viewer");if(Un&&bt.requestHitTestSource){let h=bt;h.requestHitTestSource({space:a,entityTypes:["plane"]}).then(p=>{bt===h?ca=p:p?.cancel()}).catch(()=>{})}if(Le.mode=t,Le.blend=bt.environmentBlendMode,t==="immersive-ar"&&Le.blend==="opaque")throw Error("\u5F53\u524D\u8BBE\u5907\u672A\u63D0\u4F9B\u900F\u89C6\u5408\u6210");ud=new zt(65,1,.025,120),vt=new it,qt=new it,vt.add(qt),qt.scale.setScalar(ea),qt.position.z=fn?-.32:0;let l=new ws;l.add(vt),l.environment=sn.scene.environment,ls=om(l,t==="immersive-ar");let c=rm(t==="immersive-ar");vt.add(c.mesh),c.mesh.scale.setScalar(.62),c.mesh.position.set(.36,.12,.28);let u=()=>tn?.visiting?tn.audible:document.querySelector(fn?"#street3-audio":"#sound")?.getAttribute("aria-pressed")==="true";bn.push({mesh:c.mesh,action:()=>c.rename(ls.toggle(u()))});let d=Wn("\u634F\u5408\u6216\u6309\u6273\u673A\u653E\u7F6E",-.36,Ac);Wn("\u573A\u666F\u5927\u5C0F",0,()=>{qt.scale.setScalar(qt.scale.x>ea*1.01?ea:ea*2.5),Le.scale=qt.scale.x,tn?.scale(qt.scale.x/ea)}),bn.at(-1).mesh.position.y-=.077,Wn(fn?"\u57CE\u5E02\u4E8B\u4EF6":"\u70DF\u82B1\u6F14\u51FA",-.12,()=>Wm(fn?"#street3-random-battle-btn":document.querySelector("#app.showing")?"#show-exit":"#show-button")),Wn("\u58F0\u97F3",.12,()=>{tn?.visiting?tn.sound():Wm(fn?"#street3-audio":"#sound"),u()||ls.silence()}),Wn("\u9000\u51FA\u7A7A\u95F4",.36,()=>bt.end()),Rc=Km();let f;if(Un){f=Wn("\u6E21\u6D77\u53BB\u5E7B\u60F3\u4E50\u56ED",0,()=>{tn?.open()}),f.mesh.position.set(0,.1,.28),Wn("\u8FDB\u5165\u501F\u5149\u5BA4",-.36,()=>Hm("lamp")).mesh.position.set(-.36,.1,.28),Wn("\u8FDB\u5165\u80B2\u82D7\u95F4",-.36,()=>Hm("leaf")).mesh.position.set(-.36,.18,.28),Wn("\u732B\u5C9B\u98DE\u8F66",.36,()=>{Ze&&oa(!1),Bt?.enter(ia,qt,"rally")}).mesh.position.set(.36,.21,.28);for(let{mesh:m}of bn)m.position.y+=.36}fn&&(Bt=Om(l,t==="immersive-ar"),bd.push(...Bt.controls.map(({mesh:h})=>h)),Le.enterRally=(h="rally",p={})=>{Ze&&oa(!1),Bt?.enter(ia,qt,h,p)},Le.exitRally=()=>Bt?.exit(),Le.setRallyImmersion=h=>Bt?.setImmersion(h),Le.setRallyView=h=>Bt?.setView(h)),Un&&(tn=sm(vt,Le,h=>Rc?.(h),sn.scene)),Un&&Ab(),Un&&(Cc=Im(vt)),Bc.push(...bn.map(({mesh:h})=>h)),Bi=um(bt,{tracked:h=>!!h.getPose(a,jt)&&(!cs||!!h.getPose(cs.anchorSpace,jt)),start:h=>Ym(h,!0),select:vb,end:h=>Ym(h,!1),interrupt(){us?.reset(),zr()},remove(h){us?.remove(h),ds?.remove(h),Br.delete(h)}}),yd=()=>{Bi.update(!1),cs||Ac()},jt.addEventListener("reset",yd),Dt.hidden=!0,Dt.disabled=!1,Ic(""),nn.setAnimationLoop((h,p)=>{if(!p)return;let _=p.getViewerPose(jt);if(!_){Bi.update(!1);return}ia=_,r&&Bt&&(r=!1,hs=!1,Le.locked=!0,Bt.enter(_,qt,"rally",{immediate:!0,immersion:s})),Zm(h);let m=sn.scene;if(Bt?.active){vt.visible=!1,Bi.update(!0),Xm(p);let v=Bt.step(h,bt,p,jt,m,qt);if(v){Le.rally=v.state,l.background=v.skyColor,l.environment=m.environment,nn.setClearColor(v.skyColor?v.skyColor.getHex():0,v.clearAlpha);let T=[];m.traverseVisible(S=>{(S.isPointLight||S.isSpotLight)&&(T.push([S,S.intensity,S.distance]),S.intensity*=v.scaleFactor**S.decay,S.distance*=v.scaleFactor)});try{nn.render(l,ud)}finally{Bt.detach(v,m);for(let[S,x,b]of T)S.intensity=x,S.distance=b;m.updateMatrixWorld(!0)}Le.frames++,Le.skyAlpha=v.state.immersion??v.clearAlpha,Le.eye=[_.transform.position.x,_.transform.position.y,_.transform.position.z];return}vt.visible=!0,Le.rally=null}vt.visible=!0,Le.rally=null,tn?.tick(h),Cc?.update(h,Le.locked,Le.parkHarbor,Ze?.opened),f&&f.last!==Le.parkHarbor&&(f.last=Le.parkHarbor,f.rename(tn.visiting?"\u56DE\u5230\u732B\u5C9B":tn.loading?"\u53D6\u6D88\u6E21\u6D77":Le.parkHarbor==="retry"?"\u91CD\u8BD5\u6E21\u6D77":"\u6E21\u6D77\u53BB\u5E7B\u60F3\u4E50\u56ED")),hs&&_b(p,jt);let g=Le.locked?"\u91CD\u65B0\u653E\u7F6E":Un?Le.placement==="surface"?"\u786E\u8BA4\u5E73\u9762\u4F4D\u7F6E":"\u786E\u8BA4\u5730\u677F\u4F4D\u7F6E":"\u634F\u5408\u6216\u6309\u6273\u673A\u653E\u7F6E";if(Le.lastPrompt!==g&&(d.rename(g),Le.lastPrompt=g),Le.lastLocked=Le.locked,cs){let v=p.getPose(cs.anchorSpace,jt);if(!v){Bi.update(!1),Tc??=h,h-Tc>=1200&&Ac();return}Tc=null,dd.fromArray(v.transform.matrix),ra||(vt.updateMatrix(),ra=dd.clone().invert().multiply(vt.matrix)),ub.multiplyMatrices(dd,ra).decompose(vt.position,vt.quaternion,hb)}if(Bi.update(!0),_d&&Ze&&Le.locked&&(_d=!1,oa(!0),jm("steward"),Gs&&ki("\u53E3\u8C15\u5DF2\u5907\u597D\uFF0C\u70B9\u300C\u4EA4\u7ED9\u4EC6\u4EBA\u300D\u4F20\u4EE4\u3002")),Ze&&Ze.show(Ze.opened,Le.locked,tn.visiting||tn.loading,bn),vt.updateMatrixWorld(!0),Xm(p),us&&Le.locked&&bt.visibilityState==="visible"&&!Je?.status.heldId&&!Ur)for(let v of bt.inputSources)us.sample(v,p,jt,vt,bn,performance.now());ls.tick(h,vt,cb),Le.landscapeDegrees=ls.degrees,Le.surroundMix=ls.mix,l.background=t==="immersive-ar"?null:m.background,l.environment=m.environment,nn.setClearColor(1386549,t==="immersive-ar"?0:1);let y=[];m.traverseVisible(v=>{(v.isPointLight||v.isSpotLight)&&(y.push([v,v.intensity,v.distance]),v.intensity*=qt.scale.x**v.decay,v.distance*=qt.scale.x)}),qt.add(m);let M=tn?.attach();try{if(Je&&(Ze.opened||Je.status.active)){m.updateWorldMatrix(!0,!1),Je.frame(h),ds.update(p,jt,h,Ze.opened&&Le.locked,_);let v=Je.status;Le.divine={...v,open:Ze.opened,mode:Mt,input:Os,take:Xn,page:Ze.page,steward:ni};let T=Mb[Os]??"",S=performance.now();v.actions!==xd&&(xd=v.actions,sa=S+1700);let x=S<gd?aa:v.heldId||S<sa?v.message:"";!x&&Mt==="palm"&&v.runePhase==="drawing"&&(x="\u7A7A\u4E2D\u753B\u7B26\u4E2D\u2026 \u677E\u624B\u6216\u63A8\u638C\u7838\u5411\u8857\u533A"),!x&&Mt==="palm"&&v.runePhase==="armed"&&(x="\u5982\u6765\u638C\u7B26\u5DF2\u6210\uFF01\u5411\u524D\u63A8\u638C\u6216\u4E0B\u62CD\u7838\u5411\u76EE\u6807"),!x&&Mt==="palm"&&Os==="controller"&&(x="\u7784\u51C6\u8857\u9762\u6216\u697C\u4F53\uFF0C\u6309\u4F4F\u6325\u52A8\u7A7A\u4E2D\u753B\u7B26\uFF0C\u677E\u624B\u7838\u843D"),!x&&Mt==="palm"&&Os==="transient-pointer"&&(x="\u770B\u5411\u8857\u9762\u6216\u697C\u4F53\uFF0C\u634F\u5408\u843D\u638C"),!x&&Mt==="grab"&&Os==="controller"&&(x="\u5BF9\u51C6\u5C45\u6C11\u6216\u7269\u4EF6\uFF0C\u6309\u4F4F\u6273\u673A\u79FB\u52A8");let b=la[Xn]?`\u7B2C ${Xn+1} \u955C \xB7 ${la[Xn][1]}`:[T,v.targetName].filter(Boolean).join(" \xB7 ");if(Ze.choices(v.trial?.phase==="choice"?v.trial.choices:null),Ze.page==="court")if(v.trial){x=S<gd?aa:v.trial.prompt,b=v.trial.phase==="choice"?lb[v.trial.kind]:v.trial.targetName;let E=v.trial.kind+v.trial.phase+v.trial.targetId;E!==ld&&(ld=E,cd=S),v.trial.phase==="choice"&&S-cd>7e3&&S-cd<11e3&&(b="\u963F\u7C3F\uFF1A\u4E5F\u53EF\u4EE5\u70B9\u4E0B\u65B9\u5224\u8BCD\uFF0C\u6216\u4EA4\u7ED9\u6211\u529E")}else ld="",b="\u5929\u5EAD\u503C\u73ED \xB7 "+(v.targetName??"\u9009\u6848\u4EF6\uFF0C\u518D\u6307\u5411\u8857\u533A");else Ze.page==="steward"&&(b=ni.busy?"\u6B63\u5728\u4F20\u4EE4":ni.source==="deepseek"?"DeepSeek \u56DE\u8BDD":ni.source==="fallback"?"\u79BB\u7EBF\u63A5\u529E":"\u672C\u673A\u4EC6\u4EBA");if(Ze.status(x,b),Ze.clerk(Ze.opened&&Ze.page!=="play",h,ni.busy||v.trial?.phase==="opening"),Ze.opened){let E=!!v.heldId||S<sa&&["palm","spring","parade"].includes(v.lastAction);Ze.revealAction(E,Le.focused)}}else Le.divine&&(Le.divine.open=!1);nn.render(l,ud)}finally{Je?.afterFrame(),tn?.detach(M),qt.remove(m);for(let[v,T,S]of y)v.intensity=T,v.distance=S;m.updateMatrixWorld(!0)}Le.frames++,Le.skyAlpha=t==="immersive-ar"?0:1,Le.orientation=vt.quaternion.toArray(),Le.position=vt.position.toArray(),Le.eye=[_.transform.position.x,_.transform.position.y,_.transform.position.z]})}catch(o){bt&&await bt.end().catch(()=>{}),Nc(),zi?.showButton(!0),!navigator.xr||o?.name==="NotSupportedError"?(kr(),Dt.hidden=!0):i&&(o?.name==="SecurityError"||/user activation/i.test(o?.message||""))?(kr(),Dt.textContent=Lc==="immersive-ar"?"\u8FDB\u5165 MR \xB7 \u653E\u7F6E\u732B\u5C9B":"\u8FDB\u5165 VR \xB7 \u653E\u7F6E\u732B\u5C9B",Dt.disabled=!1,Dt.hidden=!1,Nc()):(Ic("\u7A7A\u95F4\u5C1A\u672A\u5F00\u542F \xB7 \u53EF\u70B9\u4E0B\u65B9\u6309\u94AE\u91CD\u8BD5"),Dt.textContent="\u91CD\u8BD5 \xB7 "+o.message,Dt.disabled=!1,Dt.hidden=!1)}finally{hd=!1}}Dt.onclick=()=>Vr(!1);new URLSearchParams(location.search).get("from")==="creation"&&document.addEventListener("DOMContentLoaded",()=>{let i=document.createElement("button");if(i.textContent="\u8FD4\u56DE\u521B\u4E16\u6D77\u6E7E",Object.assign(i.style,{position:"fixed",top:"8px",left:"8px",zIndex:2147483646}),i.onclick=ua,document.body.append(i),fn){let e=i.cloneNode(!1);e.style.top="58px",e.onclick=pb,document.body.append(e);let t=()=>{let s=Uc[window.meditationCity?.activeInterior?.()];e.hidden=!s,s&&(e.textContent="\u8FDB\u5165"+s[1])};t();let n=setInterval(t,450);window.addEventListener("pagehide",()=>clearInterval(n),{once:!0})}});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
