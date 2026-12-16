"use strict";(()=>{var Hd=0,uu=1,Wd=2;var Fa=1,qd=2,Lr=3,ei=0,Wt=1,lt=2,Ji=0,bs=1,Yi=2,hu=3,du=4,ic=5;var Hs=100,Xd=101,jd=102,Kd=103,Jd=104,Na=200,sc=201,Yd=202,Zd=203,Ua=204,Dr=205,$d=206,Qd=207,ef=208,tf=209,nf=210,sf=211,rf=212,af=213,of=214,Do=0,Fo=1,No=2,xr=3,Uo=4,Oo=5,Bo=6,ko=7,fu=0,cf=1,lf=2,Si=0,pu=1,mu=2,gu=3,bu=4,xu=5,vu=6,_u=7,Zl="attached",uf="detached",yu=300,Ws=301,Fr=302,rc=303,ac=304,Pn=1e3,$n=1001,vr=1002,Yt=1003,oc=1004;var qs=1005;var Zt=1006,Nr=1007;var Bn=1008;var kn=1009,Mu=1010,Su=1011,Ur=1012,cc=1013,di=1014,Xn=1015,fi=1016,lc=1017,uc=1018,Xs=1020,wu=35902,Tu=35899,Au=1021,Eu=1022,ti=1023,Bi=1026,Zi=1027,hc=1028,dc=1029,xs=1030,fc=1031;var pc=1033,Oa=33776,Ba=33777,ka=33778,za=33779,mc=35840,gc=35841,bc=35842,xc=35843,vc=36196,_c=37492,yc=37496,Mc=37488,Sc=37489,Ga=37490,wc=37491,Tc=37808,Ac=37809,Ec=37810,Rc=37811,Cc=37812,Pc=37813,Ic=37814,Lc=37815,Dc=37816,Fc=37817,Nc=37818,Uc=37819,Oc=37820,Bc=37821,kc=36492,zc=36494,Gc=36495,Vc=36283,Hc=36284,Va=36285,Wc=36286;var Fs=2300,Ns=2301,Io=2302,$l=2303,Ql=2400,eu=2401,tu=2402,hf=2500;var Ru=0,Ha=1,Or=2,df=3200;var qc=0,ff=1,$i="",Rt="srgb",In="srgb-linear",fa="linear",Lt="srgb";var Lo=7680;var pf=519,mf=512,gf=513,bf=514,Cu=515,xf=516,vf=517,Pu=518,Iu=519,Lu=35044,Xc=35048;var Du="300 es",Qn=2e3,_r=2001;function wm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Tm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _f(){let i=yr("canvas");return i.style.display="block",i}var td={},Mr=null;function pa(...i){let e="THREE."+i.shift();Mr?Mr("log",e,...i):console.log(e,...i)}function yf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=yf(i);let e="THREE."+i.shift();if(Mr)Mr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=yf(i);let e="THREE."+i.shift();if(Mr)Mr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ds(...i){let e=i.join(" ");e in td||(td[e]=!0,Je(...i))}function Mf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Sf={[Do]:Do,[No]:Bo,[Uo]:Uo,[xr]:Oo,[Fo]:Fo,[Bo]:No,[ko]:ko,[Oo]:xr},xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nd=1234567,ha=Math.PI/180,Us=180/Math.PI;function wi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function Fu(i,e){return(i%e+e)%e}function Am(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Em(i,e,t){return i!==e?(t-i)/(e-i):0}function da(i,e,t){return(1-t)*i+t*e}function Rm(i,e,t,n){return da(i,e,1-Math.exp(-t*n))}function Cm(i,e=1){return e-Math.abs(Fu(i,e*2)-e)}function Pm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Im(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Lm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Dm(i,e){return i+Math.random()*(e-i)}function Fm(i){return i*(.5-Math.random())}function Nm(i){i!==void 0&&(nd=i);let e=nd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Um(i){return i*ha}function Om(i){return i*Us}function Bm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function km(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Nu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zm(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*d,c*h,o*l);break;case"YZY":i.set(c*h,o*u,c*d,o*l);break;case"ZXZ":i.set(c*d,c*h,o*u,o*l);break;case"XZX":i.set(o*u,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*u,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*u,o*l);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uu(i,e){if(e.constructor===Float32Array)return i;let t=jc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ou(i,e){if(e.constructor===Float32Array)return i;let t=jc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var qt={DEG2RAD:ha,RAD2DEG:Us,generateUUID:wi,clamp:yt,euclideanModulo:Fu,mapLinear:Am,inverseLerp:Em,lerp:da,damp:Rm,pingpong:Cm,smoothstep:Pm,smootherstep:Im,randInt:Lm,randFloat:Dm,randFloatSpread:Fm,seededRandom:Nm,degToRad:Um,radToDeg:Om,isPowerOfTwo:Bm,ceilPowerOfTwo:km,floorPowerOfTwo:Nu,setQuaternionFromProperEuler:zm,normalize:Ou,denormalize:Uu},at=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(d!==y||c!==h||l!==f||u!==g){let m=c*h+l*f+u*g+d*y;m<0&&(h=-h,f=-f,g=-g,y=-y,m=-m);let p=1-o;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);p=Math.sin(p*v)/S,o=Math.sin(o*v)/S,c=c*p+h*o,l=l*p+f*o,u=u*p+g*o,d=d*p+y*o}else{c=c*p+h*o,l=l*p+f*o,u=u*p+g*o,d=d*p+y*o;let v=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=v,l*=v,u*=v,d*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*d+c*f-l*h,e[t+1]=c*g+u*h+l*d-o*f,e[t+2]=l*g+u*f+o*h-c*d,e[t+3]=u*g-o*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),d=o(r/2),h=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"YZX":this._x=h*u*d+l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d-h*f*g;break;case"XZY":this._x=h*u*d-l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d+h*f*g;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(id.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(id.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return El.copy(this).projectOnVector(e),this.sub(El)}reflect(e){return this.sub(El.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},El=new G,id=new zt,ct=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],y=s[0],m=s[3],p=s[6],v=s[1],S=s[4],x=s[7],_=s[2],w=s[5],b=s[8];return r[0]=a*y+o*v+c*_,r[3]=a*m+o*S+c*w,r[6]=a*p+o*x+c*b,r[1]=l*y+u*v+d*_,r[4]=l*m+u*S+d*w,r[7]=l*p+u*x+d*b,r[2]=h*y+f*v+g*_,r[5]=h*m+f*S+g*w,r[8]=h*p+f*x+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,h=o*c-u*r,f=l*r-a*c,g=t*d+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*l-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=h*y,e[4]=(u*t-s*c)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Ds("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rl.makeScale(e,t)),this}rotate(e){return Ds("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rl.makeRotation(-e)),this}translate(e,t){return Ds("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rl=new ct,sd=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rd=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gm(){let i={enabled:!0,workingColorSpace:In,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Lt&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Lt&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[In]:{primaries:e,whitePoint:n,transfer:fa,toXYZ:sd,fromXYZ:rd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:e,whitePoint:n,transfer:Lt,toXYZ:sd,fromXYZ:rd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),i}var xt=Gm();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ir,zo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ir===void 0&&(ir=yr("canvas")),ir.width=e.width,ir.height=e.height;let s=ir.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ir}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Oi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Oi(t[n]/255)*255):t[n]=Oi(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vm=0,Sr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=wi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Cl(s[a].image)):r.push(Cl(s[a]))}else r=Cl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Cl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var Hm=0,Pl=new G,ln=class i extends xi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=$n,s=$n,r=Zt,a=Bn,o=ti,c=kn,l=i.DEFAULT_ANISOTROPY,u=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=wi(),this.name="",this.source=new Sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pl).x}get height(){return this.source.getSize(Pl).y}get depth(){return this.source.getSize(Pl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pn:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case vr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pn:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case vr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=yu;ln.DEFAULT_ANISOTROPY=1;var Ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],g=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,x=(f+1)/2,_=(p+1)/2,w=(u+h)/4,b=(d+y)/4,M=(g+m)/4;return S>x&&S>_?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=b/n):x>_?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=M/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=b/r,s=M/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-y)/v,this.z=(h-u)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Go=class extends xi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Sr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends Go{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ma=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vo=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ve=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,u,d,h,f,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,d,h,f,g,y,m)}set(e,t,n,s,r,a,o,c,l,u,d,h,f,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/sr.setFromMatrixColumn(e,0).length(),r=1/sr.setFromMatrixColumn(e,1).length(),a=1/sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,g=o*u,y=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=h-y*l,t[9]=-o*c,t[2]=y-h*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,f=c*d,g=l*u,y=l*d;t[0]=h+y*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=y+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,f=c*d,g=l*u,y=l*d;t[0]=h-y*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=y-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,f=a*d,g=o*u,y=o*d;t[0]=c*u,t[4]=g*l-f,t[8]=h*l+y,t[1]=c*d,t[5]=y*l+h,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,f=a*l,g=o*c,y=o*l;t[0]=c*u,t[4]=y-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*d+g,t[10]=h-y*d}else if(e.order==="XZY"){let h=a*c,f=a*l,g=o*c,y=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+y,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=y*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wm,e,qm)}lookAt(e,t,n){let s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),rs.crossVectors(n,Vn),rs.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),rs.crossVectors(n,Vn)),rs.normalize(),ro.crossVectors(Vn,rs),s[0]=rs.x,s[4]=ro.x,s[8]=Vn.x,s[1]=rs.y,s[5]=ro.y,s[9]=Vn.y,s[2]=rs.z,s[6]=ro.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],y=n[6],m=n[10],p=n[14],v=n[3],S=n[7],x=n[11],_=n[15],w=s[0],b=s[4],M=s[8],P=s[12],I=s[1],A=s[5],E=s[9],N=s[13],C=s[2],F=s[6],H=s[10],W=s[14],j=s[3],k=s[7],B=s[11],O=s[15];return r[0]=a*w+o*I+c*C+l*j,r[4]=a*b+o*A+c*F+l*k,r[8]=a*M+o*E+c*H+l*B,r[12]=a*P+o*N+c*W+l*O,r[1]=u*w+d*I+h*C+f*j,r[5]=u*b+d*A+h*F+f*k,r[9]=u*M+d*E+h*H+f*B,r[13]=u*P+d*N+h*W+f*O,r[2]=g*w+y*I+m*C+p*j,r[6]=g*b+y*A+m*F+p*k,r[10]=g*M+y*E+m*H+p*B,r[14]=g*P+y*N+m*W+p*O,r[3]=v*w+S*I+x*C+_*j,r[7]=v*b+S*A+x*F+_*k,r[11]=v*M+S*E+x*H+_*B,r[15]=v*P+S*N+x*W+_*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15],v=c*f-l*h,S=o*f-l*d,x=o*h-c*d,_=a*f-l*u,w=a*h-c*u,b=a*d-o*u;return t*(y*v-m*S+p*x)-n*(g*v-m*_+p*w)+s*(g*S-y*_+p*b)-r*(g*x-y*w+m*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],v=t*o-n*a,S=t*c-s*a,x=t*l-r*a,_=n*c-s*o,w=n*l-r*o,b=s*l-r*c,M=u*y-d*g,P=u*m-h*g,I=u*p-f*g,A=d*m-h*y,E=d*p-f*y,N=h*p-f*m,C=v*N-S*E+x*A+_*I-w*P+b*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/C;return e[0]=(o*N-c*E+l*A)*F,e[1]=(s*E-n*N-r*A)*F,e[2]=(y*b-m*w+p*_)*F,e[3]=(h*w-d*b-f*_)*F,e[4]=(c*I-a*N-l*P)*F,e[5]=(t*N-s*I+r*P)*F,e[6]=(m*x-g*b-p*S)*F,e[7]=(u*b-h*x+f*S)*F,e[8]=(a*E-o*I+l*M)*F,e[9]=(n*I-t*E-r*M)*F,e[10]=(g*w-y*x+p*v)*F,e[11]=(d*x-u*w-f*v)*F,e[12]=(o*P-a*A-c*M)*F,e[13]=(t*A-n*P+s*M)*F,e[14]=(y*S-g*_-m*v)*F,e[15]=(u*_-d*S+h*v)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,d=o+o,h=r*l,f=r*u,g=r*d,y=a*u,m=a*d,p=o*d,v=c*l,S=c*u,x=c*d,_=n.x,w=n.y,b=n.z;return s[0]=(1-(y+p))*_,s[1]=(f+x)*_,s[2]=(g-S)*_,s[3]=0,s[4]=(f-x)*w,s[5]=(1-(h+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+S)*b,s[9]=(m-v)*b,s[10]=(1-(h+y))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=sr.set(s[0],s[1],s[2]).length(),o=sr.set(s[4],s[5],s[6]).length(),c=sr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ri.copy(this);let l=1/a,u=1/o,d=1/c;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=u,ri.elements[5]*=u,ri.elements[6]*=u,ri.elements[8]*=d,ri.elements[9]*=d,ri.elements[10]*=d,t.setFromRotationMatrix(ri),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Qn,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),g,y;if(c)g=r/(a-r),y=a*r/(a-r);else if(o===Qn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===_r)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Qn,c=!1){let l=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),g,y;if(c)g=1/(a-r),y=a/(a-r);else if(o===Qn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===_r)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},sr=new G,ri=new Ve,Wm=new G(0,0,0),qm=new G(1,1,1),rs=new G,ro=new G,Vn=new G,ad=new Ve,od=new zt,li=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-yt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ad,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return od.setFromEuler(this),this.setFromQuaternion(od,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var wr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xm=0,cd=new G,rr=new zt,Ii=new Ve,ao=new G,na=new G,jm=new G,Km=new zt,ld=new G(1,0,0),ud=new G(0,1,0),hd=new G(0,0,1),dd={type:"added"},Jm={type:"removed"},ar={type:"childadded",child:null},Il={type:"childremoved",child:null},Tt=class i extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new li,n=new zt,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new ct}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.multiply(rr),this}rotateOnWorldAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.premultiply(rr),this}rotateX(e){return this.rotateOnAxis(ld,e)}rotateY(e){return this.rotateOnAxis(ud,e)}rotateZ(e){return this.rotateOnAxis(hd,e)}translateOnAxis(e,t){return cd.copy(e).applyQuaternion(this.quaternion),this.position.add(cd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ld,e)}translateY(e){return this.translateOnAxis(ud,e)}translateZ(e){return this.translateOnAxis(hd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ao.copy(e):ao.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(na,ao,this.up):Ii.lookAt(ao,na,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),rr.setFromRotationMatrix(Ii),this.quaternion.premultiply(rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dd),ar.child=e,this.dispatchEvent(ar),ar.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jm),Il.child=e,this.dispatchEvent(Il),Il.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dd),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,e,jm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,Km,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Tt.DEFAULT_UP=new G(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var et=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ym={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ym)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},oo={h:0,s:0,l:0};function Ll(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=Fu(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ll(a,r,e+1/3),this.g=Ll(a,r,e),this.b=Ll(a,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=Rt){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rt){let n=wf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rt){return xt.workingToColorSpace(wn.copy(this),e),Math.round(yt(wn.r*255,0,255))*65536+Math.round(yt(wn.g*255,0,255))*256+Math.round(yt(wn.b*255,0,255))}getHexString(e=Rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(wn.copy(this),t);let n=wn.r,s=wn.g,r=wn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=Rt){xt.workingToColorSpace(wn.copy(this),e);let t=wn.r,n=wn.g,s=wn.b;return e!==Rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(as),this.setHSL(as.h+e,as.s+t,as.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(as),e.getHSL(oo);let n=da(as.h,oo.h,t),s=da(as.s,oo.s,t),r=da(as.l,oo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Ie;Ie.NAMES=wf;var Os=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ai=new G,Li=new G,Dl=new G,Di=new G,or=new G,cr=new G,fd=new G,Fl=new G,Nl=new G,Ul=new G,Ol=new Ut,Bl=new Ut,kl=new Ut,hs=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ai.subVectors(e,t),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ai.subVectors(s,t),Li.subVectors(n,t),Dl.subVectors(e,t);let a=ai.dot(ai),o=ai.dot(Li),c=ai.dot(Dl),l=Li.dot(Li),u=Li.dot(Dl),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(l*c-o*u)*h,g=(a*u-o*c)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Di.x),c.addScaledVector(a,Di.y),c.addScaledVector(o,Di.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ol.setScalar(0),Bl.setScalar(0),kl.setScalar(0),Ol.fromBufferAttribute(e,t),Bl.fromBufferAttribute(e,n),kl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ol,r.x),a.addScaledVector(Bl,r.y),a.addScaledVector(kl,r.z),a}static isFrontFacing(e,t,n,s){return ai.subVectors(n,t),Li.subVectors(e,t),ai.cross(Li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ai.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;or.subVectors(s,n),cr.subVectors(r,n),Fl.subVectors(e,n);let c=or.dot(Fl),l=cr.dot(Fl);if(c<=0&&l<=0)return t.copy(n);Nl.subVectors(e,s);let u=or.dot(Nl),d=cr.dot(Nl);if(u>=0&&d<=u)return t.copy(s);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(or,a);Ul.subVectors(e,r);let f=or.dot(Ul),g=cr.dot(Ul);if(g>=0&&f<=g)return t.copy(r);let y=f*l-c*g;if(y<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(cr,o);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return fd.subVectors(r,s),o=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(fd,o);let p=1/(m+y+h);return a=y*p,o=h*p,t.copy(n).addScaledVector(or,a).addScaledVector(cr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),co.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(e.matrixWorld),this.union(co)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ia),lo.subVectors(this.max,ia),lr.subVectors(e.a,ia),ur.subVectors(e.b,ia),hr.subVectors(e.c,ia),os.subVectors(ur,lr),cs.subVectors(hr,ur),Cs.subVectors(lr,hr);let t=[0,-os.z,os.y,0,-cs.z,cs.y,0,-Cs.z,Cs.y,os.z,0,-os.x,cs.z,0,-cs.x,Cs.z,0,-Cs.x,-os.y,os.x,0,-cs.y,cs.x,0,-Cs.y,Cs.x,0];return!zl(t,lr,ur,hr,lo)||(t=[1,0,0,0,1,0,0,0,1],!zl(t,lr,ur,hr,lo))?!1:(uo.crossVectors(os,cs),t=[uo.x,uo.y,uo.z],zl(t,lr,ur,hr,lo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fi=[new G,new G,new G,new G,new G,new G,new G,new G],oi=new G,co=new vn,lr=new G,ur=new G,hr=new G,os=new G,cs=new G,Cs=new G,ia=new G,lo=new G,uo=new G,Ps=new G;function zl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ps.fromArray(i,r);let o=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),c=e.dot(Ps),l=t.dot(Ps),u=n.dot(Ps);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var nn=new G,ho=new at,Zm=0,sn=class extends xi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lu,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=e!==void 0?jc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ho.fromBufferAttribute(this,t),ho.applyMatrix3(e),this.setXY(t,ho.x,ho.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ou(e,this.array)}};var ga=class extends sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ba=class extends sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ae=class extends sn{constructor(e,t,n){super(new Float32Array(e),t,n)}},$m=new vn,sa=new G,Gl=new G,Nn=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$m.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sa.subVectors(e,this.center);let t=sa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(sa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sa.copy(e.center).add(Gl)),this.expandByPoint(sa.copy(e.center).sub(Gl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qm=0,Zn=new Ve,Vl=new Tt,dr=new G,Hn=new vn,ra=new vn,bn=new G,Ye=class i extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wm(e)?ba:ga)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return Vl.lookAt(e),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ae(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ra.setFromBufferAttribute(o),this.morphTargetsRelative?(bn.addVectors(Hn.min,ra.min),Hn.expandByPoint(bn),bn.addVectors(Hn.max,ra.max),Hn.expandByPoint(bn)):(Hn.expandByPoint(ra.min),Hn.expandByPoint(ra.max))}Hn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)bn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(bn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)bn.fromBufferAttribute(o,l),c&&(dr.fromBufferAttribute(e,l),bn.add(dr)),s=Math.max(s,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new G,c[P]=new G;let u=new G,d=new G,h=new G,f=new at,g=new at,y=new at,m=new G,p=new G;function v(P,I,A){l[P]=l[I]=l[A]=1,u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,I),h.fromBufferAttribute(n,A),f.fromBufferAttribute(r,P),g.fromBufferAttribute(r,I),y.fromBufferAttribute(r,A),d.sub(u),h.sub(u),g.sub(f),y.sub(f);let E=1/(g.x*y.y-y.x*g.y);isFinite(E)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(h,-g.y).multiplyScalar(E),p.copy(h).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(E),o[P].add(m),o[I].add(m),o[A].add(m),c[P].add(p),c[I].add(p),c[A].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,I=S.length;P<I;++P){let A=S[P],E=A.start,N=A.count;for(let C=E,F=E+N;C<F;C+=3)v(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let x=new G,_=new G,w=new G,b=new G;function M(P){w.fromBufferAttribute(s,P),b.copy(w);let I=o[P];x.copy(I),x.sub(w.multiplyScalar(w.dot(I))).normalize(),_.crossVectors(b,I);let E=_.dot(c[P])<0?-1:1;a.setXYZW(P,x.x,x.y,x.z,E)}for(let P=0,I=n.count;P<I;++P)l[P]&&M(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new G,r=new G,a=new G,o=new G,c=new G,l=new G,u=new G,d=new G;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bn.fromBufferAttribute(e,t),bn.normalize(),e.setXYZ(t,bn.x,bn.y,bn.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u),f=0,g=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?f=c[y]*o.data.stride+o.offset:f=c[y]*u;for(let p=0;p<u;p++)h[g++]=l[f++]}return new sn(h,u,d)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ar=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Lu,this.updateRanges=[],this.version=0,this.uuid=wi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function pd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=wi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Cn=new G,Er=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?jc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){pa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new sn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){pa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ou(e,this.data.array)}},Hl=new G,eg=new G,tg=new ct,ci=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Hl.subVectors(n,t).cross(eg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Hl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||tg.getNormalMatrix(e),s=this.coplanarPoint(Hl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ng=0,Un=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=wi(),this.name="",this.type="Material",this.blending=bs,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ua,this.blendDst=Dr,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lo,this.stencilZFail=Lo,this.stencilZPass=Lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ci().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new at().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ni=new G,Wl=new G,fo=new G,po=new G,ds=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Wl.copy(e).add(t).multiplyScalar(.5),fo.copy(t).sub(e).normalize(),po.copy(this.origin).sub(Wl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(fo),o=po.dot(this.direction),c=-po.dot(fo),l=po.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*c-o,h=a*o-c,g=r*u,d>=0)if(h>=-g)if(h<=g){let y=1/u;d*=y,h*=y,f=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Wl).addScaledVector(fo,h),f}intersectSphere(e,t){if(e.radius<0)return null;Ni.subVectors(e.center,this.origin);let n=Ni.dot(this.direction),s=Ni.dot(Ni)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,g=t.x-a.x,y=t.y-a.y,m=t.z-a.z,p=n.x-a.x,v=n.y-a.y,S=n.z-a.z,x=Math.abs(c),_=Math.abs(l),w=Math.abs(u),b,M,P,I,A,E,N,C,F,H,W,j;if(x>=_&&x>=w?(P=c,E=d,F=g,j=p,c>=0?(b=l,M=u,I=h,A=f,N=y,C=m,H=v,W=S):(b=u,M=l,I=f,A=h,N=m,C=y,H=S,W=v)):_>=w?(P=l,E=h,F=y,j=v,l>=0?(b=u,M=c,I=f,A=d,N=m,C=g,H=S,W=p):(b=c,M=u,I=d,A=f,N=g,C=m,H=p,W=S)):(P=u,E=f,F=m,j=S,u>=0?(b=c,M=l,I=d,A=h,N=g,C=y,H=p,W=v):(b=l,M=c,I=h,A=d,N=y,C=g,H=v,W=p)),P===0)return null;let k=b/P,B=M/P,O=1/P,Y=I-k*E,Q=A-B*E,z=N-k*F,X=C-B*F,$=H-k*j,ee=W-B*j,J=$*X-ee*z,ne=Y*ee-Q*$,Ce=z*Q-X*Y;if(s){if(J<0||ne<0||Ce<0)return null}else if((J<0||ne<0||Ce<0)&&(J>0||ne>0||Ce>0))return null;let ge=J+ne+Ce;if(ge===0)return null;let le=O*(J*E+ne*F+Ce*j);return(ge>0?le<0:le>0)?null:this.at(le/ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dt=class extends Un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},md=new Ve,Is=new ds,mo=new Nn,gd=new G,go=new G,bo=new G,xo=new G,ql=new G,vo=new G,bd=new G,_o=new G,Ne=class extends Tt{constructor(e=new Ye,t=new dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){vo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],d=r[c];u!==0&&(ql.fromBufferAttribute(d,e),a?vo.addScaledVector(ql,u):vo.addScaledVector(ql.sub(t),u))}t.add(vo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(r),Is.copy(e.ray).recast(e.near),!(mo.containsPoint(Is.origin)===!1&&(Is.intersectSphere(mo,gd)===null||Is.origin.distanceToSquared(gd)>(e.far-e.near)**2))&&(md.copy(r).invert(),Is.copy(e.ray).applyMatrix4(md),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=h.length;g<y;g++){let m=h[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,_=S;x<_;x+=3){let w=o.getX(x),b=o.getX(x+1),M=o.getX(x+2);s=yo(this,p,e,n,l,u,d,w,b,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let v=o.getX(m),S=o.getX(m+1),x=o.getX(m+2);s=yo(this,a,e,n,l,u,d,v,S,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,y=h.length;g<y;g++){let m=h[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),S=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,_=S;x<_;x+=3){let w=x,b=x+1,M=x+2;s=yo(this,p,e,n,l,u,d,w,b,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let v=m,S=m+1,x=m+2;s=yo(this,a,e,n,l,u,d,v,S,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function ig(i,e,t,n,s,r,a,o){let c;if(e.side===Wt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ei,o),c===null)return null;_o.copy(o),_o.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(_o);return l<t.near||l>t.far?null:{distance:l,point:_o.clone(),object:i}}function yo(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,go),i.getVertexPosition(c,bo),i.getVertexPosition(l,xo);let u=ig(i,e,t,n,go,bo,xo,bd);if(u){let d=new G;hs.getBarycoord(bd,go,bo,xo,d),s&&(u.uv=hs.getInterpolatedAttribute(s,o,c,l,d,new at)),r&&(u.uv1=hs.getInterpolatedAttribute(r,o,c,l,d,new at)),a&&(u.normal=hs.getInterpolatedAttribute(a,o,c,l,d,new G),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new G,materialIndex:0};hs.getNormal(go,bo,xo,h.normal),u.face=h,u.barycoord=d}return u}var aa=new Ut,xd=new Ut,vd=new Ut,sg=new Ut,_d=new Ve,Mo=new G,Xl=new Nn,yd=new Ve,jl=new ds,xa=class extends Ne{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zl,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new vn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Mo),this.boundingBox.expandByPoint(Mo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Nn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Mo),this.boundingSphere.expandByPoint(Mo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xl.copy(this.boundingSphere),Xl.applyMatrix4(s),e.ray.intersectsSphere(Xl)!==!1&&(yd.copy(s).invert(),jl.copy(e.ray).applyMatrix4(yd),!(this.boundingBox!==null&&jl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,jl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ut,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===uf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Je("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;xd.fromBufferAttribute(s.attributes.skinIndex,e),vd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(aa.copy(t),t.set(0,0,0,0)):(aa.set(t.x,t.y,t.z,1),t.set(0,0,0)),aa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=vd.getComponent(r);if(a!==0){let o=xd.getComponent(r);_d.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(sg.copy(aa).applyMatrix4(_d),a)}}return t.isVector4&&(t.w=aa.w),t.applyMatrix4(this.bindMatrixInverse)}},Rr=class extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}},fs=class extends ln{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Yt,u=Yt,d,h){super(null,a,o,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Md=new Ve,rg=new Ve,va=class i{constructor(e=[],t=[]){this.uuid=wi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Je("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:rg;Md.multiplyMatrices(o,t[r]),Md.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new fs(t,e,e,ti,Xn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Je("Skeleton: No bone found with UUID:",r),a=new Rr),this.bones.push(a),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},ui=class extends sn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fr=new Ve,Sd=new Ve,So=[],wd=new vn,ag=new Ve,oa=new Ne,ca=new Nn,_n=class extends Ne{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ag)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fr),wd.copy(e.boundingBox).applyMatrix4(fr),this.boundingBox.union(wd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fr),ca.copy(e.boundingSphere).applyMatrix4(fr),this.boundingSphere.union(ca)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(oa.geometry=this.geometry,oa.material=this.material,oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(n),e.ray.intersectsSphere(ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fr),Sd.multiplyMatrices(n,fr),oa.matrixWorld=Sd,oa.raycast(e,So);for(let a=0,o=So.length;a<o;a++){let c=So[a];c.instanceId=r,c.object=this,t.push(c)}So.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fs(new Float32Array(s*this.count),s,this.count,hc,Xn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ls=new Nn,og=new at(.5,.5),wo=new G,ps=class{constructor(e=new ci,t=new ci,n=new ci,s=new ci,r=new ci,a=new ci){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],y=r[9],m=r[10],p=r[11],v=r[12],S=r[13],x=r[14],_=r[15];if(s[0].setComponents(l-a,f-u,p-g,_-v).normalize(),s[1].setComponents(l+a,f+u,p+g,_+v).normalize(),s[2].setComponents(l+o,f+d,p+y,_+S).normalize(),s[3].setComponents(l-o,f-d,p-y,_-S).normalize(),n)s[4].setComponents(c,h,m,x).normalize(),s[5].setComponents(l-c,f-h,p-m,_-x).normalize();else if(s[4].setComponents(l-c,f-h,p-m,_-x).normalize(),t===Qn)s[5].setComponents(l+c,f+h,p+m,_+x).normalize();else if(t===_r)s[5].setComponents(c,h,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);let t=og.distanceTo(e.center);return Ls.radius=.7071067811865476+t,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(wo.x=s.normal.x>0?e.max.x:e.min.x,wo.y=s.normal.y>0?e.max.y:e.min.y,wo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Td=new Ve,Ho=class i{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Td.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ps),n[s].setFromProjectionMatrix(Td,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ps),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var vi=class extends Un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wo=new G,qo=new G,Ad=new Ve,la=new ds,To=new Nn,Kl=new G,Ed=new G,ki=class extends Tt{constructor(e=new Ye,t=new vi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Wo.fromBufferAttribute(t,s-1),qo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Wo.distanceTo(qo);e.setAttribute("lineDistance",new Ae(n,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(s),To.radius+=r,e.ray.intersectsSphere(To)===!1)return;Ad.copy(s).invert(),la.copy(e.ray).applyMatrix4(Ad);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=f,m=g-1;y<m;y+=l){let p=u.getX(y),v=u.getX(y+1),S=Ao(this,e,la,c,p,v,y);S&&t.push(S)}if(this.isLineLoop){let y=u.getX(g-1),m=u.getX(f),p=Ao(this,e,la,c,y,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=f,m=g-1;y<m;y+=l){let p=Ao(this,e,la,c,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=Ao(this,e,la,c,g-1,f,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ao(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Wo.fromBufferAttribute(o,s),qo.fromBufferAttribute(o,r),t.distanceSqToSegment(Wo,qo,Kl,Ed)>n)return;Kl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Kl);if(!(l<e.near||l>e.far))return{distance:l,point:Ed.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Rd=new G,Cd=new G,_a=class extends ki{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Rd.fromBufferAttribute(t,s),Cd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Rd.distanceTo(Cd);e.setAttribute("lineDistance",new Ae(n,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Bs=class extends ki{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},_i=class extends Un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pd=new Ve,nu=new ds,Eo=new Nn,Ro=new G,qn=class extends Tt{constructor(e=new Ye,t=new _i){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(s),Eo.radius+=r,e.ray.intersectsSphere(Eo)===!1)return;Pd.copy(s).invert(),nu.copy(e.ray).applyMatrix4(Pd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=h,y=f;g<y;g++){let m=l.getX(g);Ro.fromBufferAttribute(d,m),Id(Ro,m,c,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,y=f;g<y;g++)Ro.fromBufferAttribute(d,g),Id(Ro,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Id(i,e,t,n,s,r,a){let o=nu.distanceSqToPoint(i);if(o<t){let c=new G;nu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ya=class extends ln{constructor(e=[],t=Ws,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$t=class extends ln{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zi=class extends ln{constructor(e,t,n=di,s,r,a,o=Yt,c=Yt,l,u=Bi,d=1){if(u!==Bi&&u!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ma=class extends zi{constructor(e,t=di,n=Ws,s,r,a=Yt,o=Yt,c,l=Bi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sa=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},un=class i extends Ye{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(u,3)),this.setAttribute("uv",new Ae(d,2));function g(y,m,p,v,S,x,_,w,b,M,P){let I=x/b,A=_/M,E=x/2,N=_/2,C=w/2,F=b+1,H=M+1,W=0,j=0,k=new G;for(let B=0;B<H;B++){let O=B*A-N;for(let Y=0;Y<F;Y++){let Q=Y*I-E;k[y]=Q*v,k[m]=O*S,k[p]=C,l.push(k.x,k.y,k.z),k[y]=0,k[m]=0,k[p]=w>0?1:-1,u.push(k.x,k.y,k.z),d.push(Y/b),d.push(1-B/M),W+=1}}for(let B=0;B<M;B++)for(let O=0;O<b;O++){let Y=h+O+F*B,Q=h+O+F*(B+1),z=h+(O+1)+F*(B+1),X=h+(O+1)+F*B;c.push(Y,Q,X),c.push(Q,z,X),j+=6}o.addGroup(f,j,P),f+=j,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var wa=class i extends Ye{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new G,u=new at;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ae(a,3)),this.setAttribute("normal",new Ae(o,3)),this.setAttribute("uv",new Ae(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ht=class i extends Ye{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,y=[],m=n/2,p=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Ae(d,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(f,2));function v(){let x=new G,_=new G,w=0,b=(t-e)/n;for(let M=0;M<=r;M++){let P=[],I=M/r,A=I*(t-e)+e;for(let E=0;E<=s;E++){let N=E/s,C=N*c+o,F=Math.sin(C),H=Math.cos(C);_.x=A*F,_.y=-I*n+m,_.z=A*H,d.push(_.x,_.y,_.z),x.set(F,b,H).normalize(),h.push(x.x,x.y,x.z),f.push(N,1-I),P.push(g++)}y.push(P)}for(let M=0;M<s;M++)for(let P=0;P<r;P++){let I=y[P][M],A=y[P+1][M],E=y[P+1][M+1],N=y[P][M+1];(e>0||P!==0)&&(u.push(I,A,N),w+=3),(t>0||P!==r-1)&&(u.push(A,E,N),w+=3)}l.addGroup(p,w,0),p+=w}function S(x){let _=g,w=new at,b=new G,M=0,P=x===!0?e:t,I=x===!0?1:-1;for(let E=1;E<=s;E++)d.push(0,m*I,0),h.push(0,I,0),f.push(.5,.5),g++;let A=g;for(let E=0;E<=s;E++){let C=E/s*c+o,F=Math.cos(C),H=Math.sin(C);b.x=P*H,b.y=m*I,b.z=P*F,d.push(b.x,b.y,b.z),h.push(0,I,0),w.x=F*.5+.5,w.y=H*.5*I+.5,f.push(w.x,w.y),g++}for(let E=0;E<s;E++){let N=_+E,C=A+E;x===!0?u.push(C,C+1,N):u.push(C+1,C,N),M+=3}l.addGroup(p,M,x===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ta=class i extends Ht{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Aa=class i extends Ye{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new Ae(r,3)),this.setAttribute("normal",new Ae(r.slice(),3)),this.setAttribute("uv",new Ae(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new G,x=new G,_=new G;for(let w=0;w<t.length;w+=3)f(t[w+0],S),f(t[w+1],x),f(t[w+2],_),c(S,x,_,v)}function c(v,S,x,_){let w=_+1,b=[];for(let M=0;M<=w;M++){b[M]=[];let P=v.clone().lerp(x,M/w),I=S.clone().lerp(x,M/w),A=w-M;for(let E=0;E<=A;E++)E===0&&M===w?b[M][E]=P:b[M][E]=P.clone().lerp(I,E/A)}for(let M=0;M<w;M++)for(let P=0;P<2*(w-M)-1;P++){let I=Math.floor(P/2);P%2===0?(h(b[M][I+1]),h(b[M+1][I]),h(b[M][I])):(h(b[M][I+1]),h(b[M+1][I+1]),h(b[M+1][I]))}}function l(v){let S=new G;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(v),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function u(){let v=new G;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let x=m(v)/2/Math.PI+.5,_=p(v)/Math.PI+.5;a.push(x,1-_)}g(),d()}function d(){for(let v=0;v<a.length;v+=6){let S=a[v+0],x=a[v+2],_=a[v+4],w=Math.max(S,x,_),b=Math.min(S,x,_);w>.9&&b<.1&&(S<.2&&(a[v+0]+=1),x<.2&&(a[v+2]+=1),_<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function f(v,S){let x=v*3;S.x=e[x+0],S.y=e[x+1],S.z=e[x+2]}function g(){let v=new G,S=new G,x=new G,_=new G,w=new at,b=new at,M=new at;for(let P=0,I=0;P<r.length;P+=9,I+=6){v.set(r[P+0],r[P+1],r[P+2]),S.set(r[P+3],r[P+4],r[P+5]),x.set(r[P+6],r[P+7],r[P+8]),w.set(a[I+0],a[I+1]),b.set(a[I+2],a[I+3]),M.set(a[I+4],a[I+5]),_.copy(v).add(S).add(x).divideScalar(3);let A=m(_);y(w,I+0,v,A),y(b,I+2,S,A),y(M,I+4,x,A)}}function y(v,S,x,_){_<0&&v.x===1&&(a[S]=v.x-1),x.x===0&&x.z===0&&(a[S]=_/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ms=class i extends Aa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ks=class i extends Aa{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ot=class i extends Ye{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,d=e/o,h=t/c,f=[],g=[],y=[],m=[];for(let p=0;p<u;p++){let v=p*h-a;for(let S=0;S<l;S++){let x=S*d-r;g.push(x,-v,0),y.push(0,0,1),m.push(S/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){let S=v+l*p,x=v+l*(p+1),_=v+1+l*(p+1),w=v+1+l*p;f.push(S,x,w),f.push(x,_,w)}this.setIndex(f),this.setAttribute("position",new Ae(g,3)),this.setAttribute("normal",new Ae(y,3)),this.setAttribute("uv",new Ae(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Gi=class i extends Ye{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],u=[],d=e,h=(t-e)/s,f=new G,g=new at;for(let y=0;y<=s;y++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let y=0;y<s;y++){let m=y*(n+1);for(let p=0;p<n;p++){let v=p+m,S=v,x=v+n+1,_=v+n+2,w=v+1;o.push(S,x,w),o.push(x,_,w)}}this.setIndex(o),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(l,3)),this.setAttribute("uv",new Ae(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Gt=class i extends Ye{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new G,h=new G,f=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let v=[],S=p/n,x=a+S*o,_=e*Math.cos(x),w=Math.sqrt(e*e-_*_),b=0;p===0&&a===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let M=0;M<=t;M++){let P=M/t,I=s+P*r;d.x=-w*Math.cos(I),d.y=_,d.z=w*Math.sin(I),g.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),m.push(P+b,1-S),v.push(l++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let S=u[p][v+1],x=u[p][v],_=u[p+1][v],w=u[p+1][v+1];(p!==0||a>0)&&f.push(S,x,w),(p!==n-1||c<Math.PI)&&f.push(x,_,w)}this.setIndex(f),this.setAttribute("position",new Ae(g,3)),this.setAttribute("normal",new Ae(y,3)),this.setAttribute("uv",new Ae(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function js(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ld(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ld(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Tn(i){let e={};for(let t=0;t<i.length;t++){let n=js(i[t]);for(let s in n)e[s]=n[s]}return e}function Ld(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function cg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var Tf={clone:js,merge:Tn},lg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ot=class extends Un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lg,this.fragmentShader=ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=cg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new at().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Xo=class extends ot{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},St=class extends Un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ln=class extends St{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ds('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ds('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var jo=class extends Un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ko=class extends Un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function us(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ua(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function hg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Dd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function dg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var yi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jo=class extends yi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ql,endingEnd:Ql}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case eu:r=e,o=2*t-n;break;case tu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case eu:a=e,c=2*n-t;break;case tu:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,m=y*g,p=-h*m+2*h*y-h*g,v=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*g+1,S=(-1-f)*m+(1.5+f)*y+.5*g,x=f*m-f*y;for(let _=0;_!==o;++_)r[_]=p*a[u+_]+v*a[l+_]+S*a[c+_]+x*a[d+_];return r}},Yo=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*d+a[c+h]*u;return r}},Zo=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$o=class extends yi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(n-t)/(s-t),y=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*y+a[c+m]*g;return r}let h=o*2,f=e-1;for(let g=0;g!==o;++g){let y=a[l+g],m=a[c+g],p=f*h+g*2,v=d[p],S=d[p+1],x=e*h+g*2,_=u[x],w=u[x+1],b=pg(n,t,v,_,s);r[g]=Af(b,y,S,w,m)}return r}};function Af(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function fg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function pg(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Af(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=fg(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var On=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=us(t,this.TimeBufferType),this.values=us(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:us(e.times,Array),values:us(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ua(e.settings)&&(n.settings={inTangents:us(e.settings.inTangents,Array),outTangents:us(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new $o(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fs:t=this.InterpolantFactoryMethodDiscrete;break;case Ns:t=this.InterpolantFactoryMethodLinear;break;case Io:t=this.InterpolantFactoryMethodSmooth;break;case $l:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return Ns;case this.InterpolantFactoryMethodSmooth:return Io;case this.InterpolantFactoryMethodBezier:return $l}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ua(this.settings)&&(Fd(this.settings.inTangents,e),Fd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ua(this.settings)&&(Nd(this.settings.inTangents,e),Nd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){rt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){rt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Tm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){rt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Io,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let y=t[d+g];if(y!==t[h+g]||y!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ua(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Nd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Ns;var Vi=class extends On{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Fs;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};Ea.prototype.ValueTypeName="color";var Hi=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};Hi.prototype.ValueTypeName="number";var Qo=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)zt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Wi=class extends On{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Qo(this.times,this.values,this.getValueSize(),e)}};Wi.prototype.ValueTypeName="quaternion";Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends On{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Fs;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};gs.prototype.ValueTypeName="vector";var Ra=class{constructor(e="",t=-1,n=[],s=hf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=wi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(gg(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(On.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=hg(c);c=Dd(c,1,u),l=Dd(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Hi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let d=u[1],h=s[d];h||(s[d]=h=[]),h.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function mg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Hi;case"vector":case"vector2":case"vector3":case"vector4":return gs;case"color":return Ea;case"quaternion":return Wi;case"bool":case"boolean":return Vi;case"string":return qi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function gg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=mg(i.type);if(i.times===void 0){let n=[],s=[];dg(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ua(i.settings)&&(t.settings={inTangents:us(i.settings.inTangents,Float32Array),outTangents:us(i.settings.outTangents,Float32Array)}),t}var bi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ud(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ud(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ud(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ec=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ef=new ec,Mi=class{constructor(e){this.manager=e!==void 0?e:Ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ui={},iu=class extends Error{constructor(e,t){super(e),this.response=t}},Cr=class extends Mi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=bi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ui[e]!==void 0){Ui[e].push({onLoad:t,onProgress:n,onError:s});return}Ui[e]=[],Ui[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Je("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Ui[e],d=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=h?parseInt(h):0,g=f!==0,y=0,m=new ReadableStream({start(p){v();function v(){d.read().then(({done:S,value:x})=>{if(S)p.close();else{y+=x.byteLength;let _=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:f});for(let w=0,b=u.length;w<b;w++){let M=u[w];M.onProgress&&M.onProgress(_)}p.enqueue(x),v()}},S=>{p.error(S)})}}});return new Response(m)}else throw new iu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{bi.add(`file:${e}`,l);let u=Ui[e];delete Ui[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=Ui[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ui[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var pr=new WeakMap,tc=class extends Mi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=bi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=pr.get(a);d===void 0&&(d=[],pr.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=yr("img");function c(){u(),t&&t(this);let d=pr.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}pr.delete(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),bi.remove(`image:${e}`);let h=pr.get(this)||[];for(let f=0;f<h.length;f++){let g=h[f];g.onError&&g.onError(d)}pr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),bi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Xi=class extends Mi{constructor(e){super(e)}load(e,t,n,s){let r=new ln,a=new tc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},zs=class extends Tt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ji=class extends zs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Jl=new Ve,Od=new G,Bd=new G,Pr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Od.setFromMatrixPosition(e.matrixWorld),t.position.copy(Od),Bd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Jl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===_r||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Jl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Co=new G,Po=new zt,gi=new G,Ca=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Co,Po,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,Po,gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Co,Po,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,Po,gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ls=new G,kd=new at,zd=new at,cn=class extends Ca{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ha*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,kd,zd),t.subVectors(zd,kd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ha*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},su=class extends Pr{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Us*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Pa=class extends zs{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new su}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ru=class extends Pr{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}},Gs=class extends zs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ru}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Vs=class extends Ca{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},au=class extends Pr{constructor(){super(new Vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hi=class extends zs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new au}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ki=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ia=class extends Ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Yl=new WeakMap,La=class extends Mi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Je("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Je("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=bi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Yl.has(a)===!0?(s&&s(Yl.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return bi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Yl.set(c,l),bi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});bi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var mr=-90,gr=1,Ir=class extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(mr,gr,e,t);s.layers=this.layers,this.add(s);let r=new cn(mr,gr,e,t);r.layers=this.layers,this.add(r);let a=new cn(mr,gr,e,t);a.layers=this.layers,this.add(a);let o=new cn(mr,gr,e,t);o.layers=this.layers,this.add(o);let c=new cn(mr,gr,e,t);c.layers=this.layers,this.add(c);let l=new cn(mr,gr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},nc=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ku="\\[\\]\\.:\\/",bg=new RegExp("["+ku+"]","g"),zu="[^"+ku+"]",xg="[^"+ku.replace("\\.","")+"]",vg=/((?:WC+[\/:])*)/.source.replace("WC",zu),_g=/(WCOD+)?/.source.replace("WCOD",xg),yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zu),Mg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zu),Sg=new RegExp("^"+vg+_g+yg+Mg+"$"),wg=["material","materials","bones","map"],ou=class{constructor(e,t,n){let s=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bg,"")}static parseTrackName(e){let t=Sg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=ou;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yy=new Float32Array(1);var Gd=new Ve,Da=class{constructor(e,t,n=0,s=1/0){this.ray=new ds(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Gd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gd),this}intersectObject(e,t=!0,n=[]){return cu(e,this,n,t),n.sort(Vd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)cu(e[s],this,n,t);return n.sort(Vd),n}};function Vd(i,e){return i.distance-e.distance}function cu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)cu(r[a],e,t,!0)}}var lu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Gu(i,e,t,n){let s=Tg(n);switch(t){case Au:return i*e;case hc:return i*e/s.components*s.byteLength;case dc:return i*e/s.components*s.byteLength;case xs:return i*e*2/s.components*s.byteLength;case fc:return i*e*2/s.components*s.byteLength;case Eu:return i*e*3/s.components*s.byteLength;case ti:return i*e*4/s.components*s.byteLength;case pc:return i*e*4/s.components*s.byteLength;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ka:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gc:case xc:return Math.max(i,16)*Math.max(e,8)/4;case mc:case bc:return Math.max(i,8)*Math.max(e,8)/2;case vc:case _c:case Mc:case Sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yc:case Ga:case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case kc:case zc:case Gc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Vc:case Hc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Va:case Wc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tg(i){switch(i){case kn:case Mu:return{byteLength:1,components:1};case Ur:case Su:case fi:return{byteLength:2,components:1};case lc:case uc:return{byteLength:2,components:4};case di:case cc:case Xn:return{byteLength:4,components:1};case wu:case Tu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Jf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Eg(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],y=d[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++h,d[h]=y)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let y=d[f];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Rg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cg=`#ifdef USE_ALPHAHASH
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
#endif`,Pg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ig=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fg=`#ifdef USE_AOMAP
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
#endif`,Ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ug=`#ifdef USE_BATCHING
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
#endif`,Og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gg=`#ifdef USE_IRIDESCENCE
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
#endif`,Vg=`#ifdef USE_BUMPMAP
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
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zg=`#define PI 3.141592653589793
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
} // validated`,$g=`vec3 transformedNormal = objectNormal;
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
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i0="gl_FragColor = linearToOutputTexel( gl_FragColor );",s0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p0=`#ifdef USE_GRADIENTMAP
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
}`,m0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,v0=`#ifdef USE_ENVMAP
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
#endif`,_0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w0=`PhysicalMaterial material;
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
#endif`,T0=`uniform sampler2D dfgLUT;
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
}`,A0=`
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
#endif`,E0=`#if defined( RE_IndirectDiffuse )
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
#endif`,R0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,C0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,P0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,O0=`#if defined( USE_POINTS_UV )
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
#endif`,B0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G0=`#if defined( USE_MORPHCOLORS )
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
#endif`,V0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H0=`#ifdef USE_MORPHTARGETS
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
#endif`,W0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,j0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Y0=`#ifdef USE_NORMALMAP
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
#endif`,Z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ib=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ab=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ob=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ub=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,db=`float getShadowMask() {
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
}`,fb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pb=`#ifdef USE_SKINNING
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
#endif`,mb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gb=`#ifdef USE_SKINNING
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
#endif`,bb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_b=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yb=`#ifdef USE_TRANSMISSION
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
#endif`,Mb=`#ifdef USE_TRANSMISSION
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
#endif`,Sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ab=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Eb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rb=`uniform sampler2D t2D;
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
}`,Cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pb=`uniform float backgroundBlurriness;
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
}`,Ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Db=`#include <common>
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
}`,Fb=`#if DEPTH_PACKING == 3200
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
}`,Nb=`#define DISTANCE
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
}`,Ub=`#define DISTANCE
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
}`,Ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kb=`uniform float scale;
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
}`,zb=`uniform vec3 diffuse;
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
}`,Gb=`#include <common>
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
}`,Vb=`uniform vec3 diffuse;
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
}`,Hb=`#define LAMBERT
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
}`,Wb=`#define LAMBERT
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
}`,qb=`#define MATCAP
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
}`,Xb=`#define MATCAP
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
}`,jb=`#define NORMAL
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
}`,Kb=`#define NORMAL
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
}`,Jb=`#define PHONG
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
}`,Yb=`#define PHONG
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
}`,Zb=`#define STANDARD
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
}`,$b=`#define STANDARD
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
}`,Qb=`#define TOON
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
}`,ex=`#define TOON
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
}`,tx=`uniform float size;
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#include <common>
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
}`,sx=`uniform vec3 color;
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
}`,rx=`uniform float rotation;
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
}`,ax=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:Rg,alphahash_pars_fragment:Cg,alphamap_fragment:Pg,alphamap_pars_fragment:Ig,alphatest_fragment:Lg,alphatest_pars_fragment:Dg,aomap_fragment:Fg,aomap_pars_fragment:Ng,batching_pars_vertex:Ug,batching_vertex:Og,begin_vertex:Bg,beginnormal_vertex:kg,bsdfs:zg,iridescence_fragment:Gg,bumpmap_pars_fragment:Vg,clipping_planes_fragment:Hg,clipping_planes_pars_fragment:Wg,clipping_planes_pars_vertex:qg,clipping_planes_vertex:Xg,color_fragment:jg,color_pars_fragment:Kg,color_pars_vertex:Jg,color_vertex:Yg,common:Zg,defaultnormal_vertex:$g,displacementmap_pars_vertex:Qg,displacementmap_vertex:e0,emissivemap_fragment:t0,emissivemap_pars_fragment:n0,colorspace_fragment:i0,colorspace_pars_fragment:s0,envmap_fragment:r0,envmap_common_pars_fragment:a0,envmap_pars_fragment:o0,envmap_pars_vertex:c0,envmap_physical_pars_fragment:v0,envmap_vertex:l0,fog_vertex:u0,fog_pars_vertex:h0,fog_fragment:d0,fog_pars_fragment:f0,gradientmap_pars_fragment:p0,lightmap_pars_fragment:m0,lights_lambert_fragment:g0,lights_lambert_pars_fragment:b0,lights_pars_begin:x0,lights_toon_fragment:_0,lights_toon_pars_fragment:y0,lights_phong_fragment:M0,lights_phong_pars_fragment:S0,lights_physical_fragment:w0,lights_physical_pars_fragment:T0,lights_fragment_begin:A0,lights_fragment_maps:E0,lights_fragment_end:R0,lightprobes_pars_fragment:C0,logdepthbuf_fragment:P0,logdepthbuf_pars_fragment:I0,logdepthbuf_pars_vertex:L0,logdepthbuf_vertex:D0,map_fragment:F0,map_pars_fragment:N0,map_particle_fragment:U0,map_particle_pars_fragment:O0,metalnessmap_fragment:B0,metalnessmap_pars_fragment:k0,morphinstance_vertex:z0,morphcolor_vertex:G0,morphnormal_vertex:V0,morphtarget_pars_vertex:H0,morphtarget_vertex:W0,normal_fragment_begin:q0,normal_fragment_maps:X0,normal_pars_fragment:j0,normal_pars_vertex:K0,normal_vertex:J0,normalmap_pars_fragment:Y0,clearcoat_normal_fragment_begin:Z0,clearcoat_normal_fragment_maps:$0,clearcoat_pars_fragment:Q0,iridescence_pars_fragment:eb,opaque_fragment:tb,packing:nb,premultiplied_alpha_fragment:ib,project_vertex:sb,dithering_fragment:rb,dithering_pars_fragment:ab,roughnessmap_fragment:ob,roughnessmap_pars_fragment:cb,shadowmap_pars_fragment:lb,shadowmap_pars_vertex:ub,shadowmap_vertex:hb,shadowmask_pars_fragment:db,skinbase_vertex:fb,skinning_pars_vertex:pb,skinning_vertex:mb,skinnormal_vertex:gb,specularmap_fragment:bb,specularmap_pars_fragment:xb,tonemapping_fragment:vb,tonemapping_pars_fragment:_b,transmission_fragment:yb,transmission_pars_fragment:Mb,uv_pars_fragment:Sb,uv_pars_vertex:wb,uv_vertex:Tb,worldpos_vertex:Ab,background_vert:Eb,background_frag:Rb,backgroundCube_vert:Cb,backgroundCube_frag:Pb,cube_vert:Ib,cube_frag:Lb,depth_vert:Db,depth_frag:Fb,distance_vert:Nb,distance_frag:Ub,equirect_vert:Ob,equirect_frag:Bb,linedashed_vert:kb,linedashed_frag:zb,meshbasic_vert:Gb,meshbasic_frag:Vb,meshlambert_vert:Hb,meshlambert_frag:Wb,meshmatcap_vert:qb,meshmatcap_frag:Xb,meshnormal_vert:jb,meshnormal_frag:Kb,meshphong_vert:Jb,meshphong_frag:Yb,meshphysical_vert:Zb,meshphysical_frag:$b,meshtoon_vert:Qb,meshtoon_frag:ex,points_vert:tx,points_frag:nx,shadow_vert:ix,shadow_frag:sx,sprite_vert:rx,sprite_frag:ax},De={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},Ai={basic:{uniforms:Tn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Tn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Tn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Tn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Tn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ie(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Tn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Tn([De.points,De.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Tn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Tn([De.common,De.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Tn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Tn([De.sprite,De.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:Tn([De.common,De.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:Tn([De.lights,De.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Ai.physical={uniforms:Tn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var Kc={r:0,b:0,g:0},ox=new Ve,Yf=new ct;Yf.set(-1,0,0,0,1,0,0,0,1);function cx(i,e,t,n,s,r){let a=new Ie(0),o=s===!0?0:1,c,l,u=null,d=0,h=null;function f(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let x=v.backgroundBlurriness>0;S=e.get(S,x)}return S}function g(v){let S=!1,x=f(v);x===null?m(a,o):x&&x.isColor&&(m(x,1),S=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(v,S){let x=f(S);x&&x.isCubeTexture?(l===void 0&&(l=new Ne(new un(1,1,1),new ot({name:"BackgroundCubeMaterial",uniforms:js(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ox.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Yf),l.material.toneMapped=xt.getTransfer(x.colorSpace)!==Lt,(u!==x||d!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ne(new Ot(2,2),new ot({name:"BackgroundMaterial",uniforms:js(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=xt.getTransfer(x.colorSpace)!==Lt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,S){v.getRGB(Kc,Bu(i)),t.buffers.color.setClear(Kc.r,Kc.g,Kc.b,S,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),o=S,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:g,addToRenderList:y,dispose:p}}function lx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(A,E,N,C,F){let H=!1,W=d(A,C,N,E);r!==W&&(r=W,l(r.object)),H=f(A,C,N,F),H&&g(A,C,N,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,x(A,E,N,C),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return i.createVertexArray()}function l(A){return i.bindVertexArray(A)}function u(A){return i.deleteVertexArray(A)}function d(A,E,N,C){let F=C.wireframe===!0,H=n[E.id];H===void 0&&(H={},n[E.id]=H);let W=A.isInstancedMesh===!0?A.id:0,j=H[W];j===void 0&&(j={},H[W]=j);let k=j[N.id];k===void 0&&(k={},j[N.id]=k);let B=k[F];return B===void 0&&(B=h(c()),k[F]=B),B}function h(A){let E=[],N=[],C=[];for(let F=0;F<t;F++)E[F]=0,N[F]=0,C[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:N,attributeDivisors:C,object:A,attributes:{},index:null}}function f(A,E,N,C){let F=r.attributes,H=E.attributes,W=0,j=N.getAttributes();for(let k in j)if(j[k].location>=0){let O=F[k],Y=H[k];if(Y===void 0&&(k==="instanceMatrix"&&A.instanceMatrix&&(Y=A.instanceMatrix),k==="instanceColor"&&A.instanceColor&&(Y=A.instanceColor)),O===void 0||O.attribute!==Y||Y&&O.data!==Y.data)return!0;W++}return r.attributesNum!==W||r.index!==C}function g(A,E,N,C){let F={},H=E.attributes,W=0,j=N.getAttributes();for(let k in j)if(j[k].location>=0){let O=H[k];O===void 0&&(k==="instanceMatrix"&&A.instanceMatrix&&(O=A.instanceMatrix),k==="instanceColor"&&A.instanceColor&&(O=A.instanceColor));let Y={};Y.attribute=O,O&&O.data&&(Y.data=O.data),F[k]=Y,W++}r.attributes=F,r.attributesNum=W,r.index=C}function y(){let A=r.newAttributes;for(let E=0,N=A.length;E<N;E++)A[E]=0}function m(A){p(A,0)}function p(A,E){let N=r.newAttributes,C=r.enabledAttributes,F=r.attributeDivisors;N[A]=1,C[A]===0&&(i.enableVertexAttribArray(A),C[A]=1),F[A]!==E&&(i.vertexAttribDivisor(A,E),F[A]=E)}function v(){let A=r.newAttributes,E=r.enabledAttributes;for(let N=0,C=E.length;N<C;N++)E[N]!==A[N]&&(i.disableVertexAttribArray(N),E[N]=0)}function S(A,E,N,C,F,H,W){W===!0?i.vertexAttribIPointer(A,E,N,F,H):i.vertexAttribPointer(A,E,N,C,F,H)}function x(A,E,N,C){y();let F=C.attributes,H=N.getAttributes(),W=E.defaultAttributeValues;for(let j in H){let k=H[j];if(k.location>=0){let B=F[j];if(B===void 0&&(j==="instanceMatrix"&&A.instanceMatrix&&(B=A.instanceMatrix),j==="instanceColor"&&A.instanceColor&&(B=A.instanceColor)),B!==void 0){let O=B.normalized,Y=B.itemSize,Q=e.get(B);if(Q===void 0)continue;let z=Q.buffer,X=Q.type,$=Q.bytesPerElement,ee=X===i.INT||X===i.UNSIGNED_INT||B.gpuType===cc;if(B.isInterleavedBufferAttribute){let J=B.data,ne=J.isInterleavedBuffer===!0?J.stride:J.itemSize,Ce=B.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let ge=0;ge<k.locationSize;ge++)p(k.location+ge,J.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ge=0;ge<k.locationSize;ge++)m(k.location+ge);i.bindBuffer(i.ARRAY_BUFFER,z);for(let ge=0;ge<k.locationSize;ge++)S(k.location+ge,Y/k.locationSize,X,O,ne*$,(Ce+Y/k.locationSize*ge)*$,ee)}else{if(B.isInstancedBufferAttribute){for(let J=0;J<k.locationSize;J++)p(k.location+J,B.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let J=0;J<k.locationSize;J++)m(k.location+J);i.bindBuffer(i.ARRAY_BUFFER,z);for(let J=0;J<k.locationSize;J++)S(k.location+J,Y/k.locationSize,X,O,Y*$,Y/k.locationSize*J*$,ee)}}else if(W!==void 0){let O=W[j];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(k.location,O);break;case 3:i.vertexAttrib3fv(k.location,O);break;case 4:i.vertexAttrib4fv(k.location,O);break;default:i.vertexAttrib1fv(k.location,O)}}}}v()}function _(){P();for(let A in n){let E=n[A];for(let N in E){let C=E[N];for(let F in C){let H=C[F];for(let W in H)u(H[W].object),delete H[W];delete C[F]}}delete n[A]}}function w(A){if(n[A.id]===void 0)return;let E=n[A.id];for(let N in E){let C=E[N];for(let F in C){let H=C[F];for(let W in H)u(H[W].object),delete H[W];delete C[F]}}delete n[A.id]}function b(A){for(let E in n){let N=n[E];for(let C in N){let F=N[C];if(F[A.id]===void 0)continue;let H=F[A.id];for(let W in H)u(H[W].object),delete H[W];delete F[A.id]}}}function M(A){for(let E in n){let N=n[E],C=A.isInstancedMesh===!0?A.id:0,F=N[C];if(F!==void 0){for(let H in F){let W=F[H];for(let j in W)u(W[j].object),delete W[j];delete F[H]}delete N[C],Object.keys(N).length===0&&delete n[E]}}}function P(){I(),a=!0,r!==s&&(r=s,l(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:I,dispose:_,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:b,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function ux(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function hx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==ti&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let M=b===fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==kn&&b!==Xn&&!M&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Je("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:x,maxSamples:_,samples:w}}function dx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ci,o=new ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let v=r?0:n,S=v*4,x=p.clippingState||null;c.value=x,x=u(g,h,S,f);for(let _=0;_!==S;++_)x[_]=t[_];p.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let p=f+y*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,x=f;S!==y;++S,x+=4)a.copy(d[S]).applyMatrix4(v,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Xa=class extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ya(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new un(5,5,5),r=new ot({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:Ji});r.uniforms.tEquirect.value=t;let a=new Ne(s,r),o=t.minFilter;return t.minFilter===Bn&&(t.minFilter=Zt),new Ir(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Rf=256,fx=3,px=20,Zf=256,$f=16,mx=3,gx=new G,bx=new Ie,Yc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ir(1,10,null),this._boxMesh=new Ne(new un(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=gx}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,h=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(bx));let m=new Ir(n,s,u);return m.position.copy(o),m.update(c,e),c.autoClear=d,c.autoClearColor=h,c.autoClearDepth=f,c.autoClearStencil=g,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=If(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Rf,Nu(e))}_fromTexture(e,t){e.mapping===Ws||e.mapping===Fr?this._setSize(e.image.length===0?Rf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Cf(e,!1,!1),n=Math.log2(e)-fx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ws||e.mapping===Fr?(this._cubemapMaterial===null&&(this._cubemapMaterial=If()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=xx(),this._integrationMaterial=vx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/$f);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-mx)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Zf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_x());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Cf(i,e,t){return new Xa(i,{minFilter:Bn,generateMipmaps:e,type:fi,colorSpace:In,depthBuffer:t})}function ja(i,e,t){return new ot({name:i,uniforms:e,vertexShader:gt.cube_vert,fragmentShader:t,side:Wt,blending:Ji,depthTest:!1,depthWrite:!1})}function xx(){return ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zf}u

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
	`)}function vx(){return ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$f}},`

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
	`)}function _x(){return ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${px}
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
	`)}function Pf(){return ja("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function If(){return ja("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function yx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===rc||f===ac)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let y=new Xa(g.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",l),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===rc||f===ac,y=f===Ws||f===Fr;if(g||y){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new Yc(i)),m=g?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return g&&v&&v.height>0||y&&v&&c(v)?(n===null&&(n=new Yc(i)),m=g?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===rc?h.mapping=Ws:f===ac&&(h.mapping=Fr),h}function c(h){let f=0,g=6;for(let y=0;y<g;y++)h[y]!==void 0&&f++;return f===g}function l(h){let f=h.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Mx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ds("WebGLRenderer: "+n+" extension not supported."),s}}}function Sx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(g){let y=g.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function d(g){let y=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=y!==null?y.array.length:m.array.length/3-1,S=m.count>=65535?ba:ga,x=new S(Math.ceil(v/3)*6,1),_=x.array;if(y!==null){let b=y.array;p=y.version;for(let M=0,P=0;M<v;M+=3){let I=b[M+0],A=b[M+1],E=b[M+2];_[P++]=I,_[P++]=A,_[P++]=A,_[P++]=E,_[P++]=E,_[P++]=I}}else{p=m.version;for(let b=0,M=0;b<v;b+=3){let P=b+0,I=b+1,A=b+2;_[M++]=P,_[M++]=I,_[M++]=I,_[M++]=A,_[M++]=A,_[M++]=P}}x.version=p;let w=r.get(g);w&&e.remove(w),r.set(g,x)}function h(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&c(y)}}return{get:l,update:u,getWireframeAttribute:h,dispose:f}}function wx(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function l(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let y=0;for(let m=0;m<f;m++)y+=h[m];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Tx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ax(i,e,t){let n=new WeakMap,s=new Ut;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let P=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),y===!0&&(S=3);let x=o.attributes.position.count*S,_=1;x>e.maxTextureSize&&(_=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*_*4*d),b=new ma(w,x,_,d);b.type=Xn,b.needsUpdate=!0;let M=S*4;for(let I=0;I<d;I++){let A=m[I],E=p[I],N=v[I],C=x*_*4*I;for(let F=0;F<A.count;F++){let H=F*M;f===!0&&(s.fromBufferAttribute(A,F),w[C+H+0]=s.x,w[C+H+1]=s.y,w[C+H+2]=s.z,w[C+H+3]=0),g===!0&&(s.fromBufferAttribute(E,F),w[C+H+4]=s.x,w[C+H+5]=s.y,w[C+H+6]=s.z,w[C+H+7]=0),y===!0&&(s.fromBufferAttribute(N,F),w[C+H+8]=s.x,w[C+H+9]=s.y,w[C+H+10]=s.z,w[C+H+11]=N.itemSize===4?s.w:1)}}h={count:d,texture:b,size:new at(x,_)},n.set(o,h),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Ex(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Rx={[pu]:"LINEAR_TONE_MAPPING",[mu]:"REINHARD_TONE_MAPPING",[gu]:"CINEON_TONE_MAPPING",[bu]:"ACES_FILMIC_TONE_MAPPING",[vu]:"AGX_TONE_MAPPING",[_u]:"NEUTRAL_TONE_MAPPING",[xu]:"CUSTOM_TONE_MAPPING"};function Cx(i,e,t,n,s,r){let a=new Wn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new Ye;u.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ae([0,2,0,0,2,0],2));let d=new Xo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ne(u,d),f=new Vs(-1,1,1,-1,0,1),g=null,y=null,m=!1,p,v=null,S=[],x=!1;this.setSize=function(_,w){a.setSize(_,w),o!==null&&o.setSize(_,w),c!==null&&c.setSize(_,w);for(let b=0;b<S.length;b++){let M=S[b];M.setSize&&M.setSize(_,w)}},this.setEffects=function(_){S=_,x=S.length>0&&S[0].isRenderPass===!0;let w=a.width,b=a.height;S.length>0&&o===null&&(o=new Wn(w,b,{type:fi,depthBuffer:!1,stencilBuffer:!1}),c=new Wn(w,b,{type:fi,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&S.some(P=>P.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&l===null&&(l=new zi(w,b),r===!0&&(l.format=Zi,l.type=Xs)),a.dispose(),a.depthTexture=M?l:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let P=0;P<S.length;P++){let I=S[P];I.setSize&&I.setSize(w,b),M&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(_,w){if(m||_.toneMapping===Si&&S.length===0)return!1;if(v=w,w!==null){let b=w.width,M=w.height;(a.width!==b||a.height!==M)&&this.setSize(b,M)}return x===!1&&_.setRenderTarget(a),p=_.toneMapping,_.toneMapping=Si,!0},this.hasRenderPass=function(){return x},this.end=function(_,w){_.toneMapping=p,m=!0;let b=a,M=o;for(let P=0;P<S.length;P++){let I=S[P];I.enabled!==!1&&(I.render(_,M,b,w),I.needsSwap!==!1&&(b=M,M=M===o?c:o))}if(g!==_.outputColorSpace||y!==_.toneMapping){g=_.outputColorSpace,y=_.toneMapping,d.defines={},xt.getTransfer(g)===Lt&&(d.defines.SRGB_TRANSFER="");let P=Rx[y];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,_.setRenderTarget(v),_.render(h,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Qf=new ln,ep=new zi(1,1),tp=new Ma(1),np=new ma,ip=new Vo,sp=new ya,Lf=[],Df=[],Ff=new Float32Array(16),Nf=new Float32Array(9),Uf=new Float32Array(4);function kr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Lf[s];if(r===void 0&&(r=new Float32Array(s),Lf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function hn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function dn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $c(i,e){let t=Df[e];t===void 0&&(t=new Int32Array(e),Df[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Px(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2fv(this.addr,e),dn(t,e)}}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;i.uniform3fv(this.addr,e),dn(t,e)}}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4fv(this.addr,e),dn(t,e)}}function Fx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(hn(t,n))return;Uf.set(n),i.uniformMatrix2fv(this.addr,!1,Uf),dn(t,n)}}function Nx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(hn(t,n))return;Nf.set(n),i.uniformMatrix3fv(this.addr,!1,Nf),dn(t,n)}}function Ux(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(hn(t,n))return;Ff.set(n),i.uniformMatrix4fv(this.addr,!1,Ff),dn(t,n)}}function Ox(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2iv(this.addr,e),dn(t,e)}}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3iv(this.addr,e),dn(t,e)}}function zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4iv(this.addr,e),dn(t,e)}}function Gx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2uiv(this.addr,e),dn(t,e)}}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3uiv(this.addr,e),dn(t,e)}}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4uiv(this.addr,e),dn(t,e)}}function Qc(i){return i.version===0&&(i.compareFunction=Iu,i.needsUpdate=!0),i}function qx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Qc(ep):r=Qf,t.setTexture2D(e||r,s)}function Xx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ip,s)}function jx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Qc(tp):r=sp,t.setTextureCube(e||r,s)}function Kx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||np,s)}function Jx(i){switch(i){case 5126:return Px;case 35664:return Ix;case 35665:return Lx;case 35666:return Dx;case 35674:return Fx;case 35675:return Nx;case 35676:return Ux;case 5124:case 35670:return Ox;case 35667:case 35671:return Bx;case 35668:case 35672:return kx;case 35669:case 35673:return zx;case 5125:return Gx;case 36294:return Vx;case 36295:return Hx;case 36296:return Wx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Xx;case 35680:case 36300:case 36308:case 36293:return jx;case 36289:case 36303:case 36311:case 36292:return Kx}}function Yx(i,e){i.uniform1fv(this.addr,e)}function Zx(i,e){let t=kr(e,this.size,2);i.uniform2fv(this.addr,t)}function $x(i,e){let t=kr(e,this.size,3);i.uniform3fv(this.addr,t)}function Qx(i,e){let t=kr(e,this.size,4);i.uniform4fv(this.addr,t)}function ev(i,e){let t=kr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function tv(i,e){let t=kr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function nv(i,e){let t=kr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function iv(i,e){i.uniform1iv(this.addr,e)}function sv(i,e){i.uniform2iv(this.addr,e)}function rv(i,e){i.uniform3iv(this.addr,e)}function av(i,e){i.uniform4iv(this.addr,e)}function ov(i,e){i.uniform1uiv(this.addr,e)}function cv(i,e){i.uniform2uiv(this.addr,e)}function lv(i,e){i.uniform3uiv(this.addr,e)}function uv(i,e){i.uniform4uiv(this.addr,e)}function hv(i,e,t){let n=this.cache,s=e.length,r=$c(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Qc(ep):a=Qf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function dv(i,e,t){let n=this.cache,s=e.length,r=$c(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ip,r[a])}function fv(i,e,t){let n=this.cache,s=e.length,r=$c(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Qc(tp):a=sp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function pv(i,e,t){let n=this.cache,s=e.length,r=$c(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||np,r[a])}function mv(i){switch(i){case 5126:return Yx;case 35664:return Zx;case 35665:return $x;case 35666:return Qx;case 35674:return ev;case 35675:return tv;case 35676:return nv;case 5124:case 35670:return iv;case 35667:case 35671:return sv;case 35668:case 35672:return rv;case 35669:case 35673:return av;case 5125:return ov;case 36294:return cv;case 36295:return lv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return pv}}var Wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Jx(t.type)}},qu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mv(t.type)}},Xu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Vu=/(\w+)(\])?(\[|\.)?/g;function Of(i,e){i.seq.push(e),i.map[e.id]=e}function gv(i,e,t){let n=i.name,s=n.length;for(Vu.lastIndex=0;;){let r=Vu.exec(n),a=Vu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Of(t,l===void 0?new Wu(o,i,e):new qu(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Xu(o),Of(t,d)),t=d}}}var Br=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);gv(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Bf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var bv=37297,xv=0;function vv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var kf=new ct;function _v(i){xt._getMatrix(kf,xt.workingColorSpace,i);let e=`mat3( ${kf.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case fa:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+vv(i.getShaderSource(e),o)}else return r}function yv(i,e){let t=_v(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Mv={[pu]:"Linear",[mu]:"Reinhard",[gu]:"Cineon",[bu]:"ACESFilmic",[vu]:"AgX",[_u]:"Neutral",[xu]:"Custom"};function Sv(i,e){let t=Mv[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jc=new G;function wv(){xt.getLuminanceCoefficients(Jc);let i=Jc.x.toFixed(4),e=Jc.y.toFixed(4),t=Jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qa).join(`
`)}function Av(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ev(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function qa(i){return i!==""}function Gf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ju(i){return i.replace(Rv,Cv)}function Cv(i,e){let t=gt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ju(t)}var Pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hf(i){return i.replace(Pv,Iv)}function Iv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Lv={[Fa]:"SHADOWMAP_TYPE_PCF",[Lr]:"SHADOWMAP_TYPE_VSM"};function Dv(i){return Lv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fv={[Fr]:"ENVMAP_MODE_REFRACTION"};function Nv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Fv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Uv={[fu]:"ENVMAP_BLENDING_MULTIPLY",[cf]:"ENVMAP_BLENDING_MIX",[lf]:"ENVMAP_BLENDING_ADD"};function Ov(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Uv[i.combine]||"ENVMAP_BLENDING_NONE"}function Bv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Dv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Nv(t),d=Ov(t),h=Tv(t),f=Av(r),g=s.createProgram(),y,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(qa).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(qa).join(`
`),m.length>0&&(m+=`
`)):(y=[Wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qa).join(`
`),m=[Wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?gt.tonemapping_pars_fragment:"",t.toneMapping!==Si?Sv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,yv("linearToOutputTexel",t.outputColorSpace),wv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qa).join(`
`)),a=ju(a),a=Gf(a,t),a=Vf(a,t),o=ju(o),o=Gf(o,t),o=Vf(o,t),a=Hf(a),o=Hf(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+y+a,S=p+m+o,x=Bf(s,s.VERTEX_SHADER,v),_=Bf(s,s.FRAGMENT_SHADER,S);s.attachShader(g,x),s.attachShader(g,_),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(I){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(g)||"",E=s.getShaderInfoLog(x)||"",N=s.getShaderInfoLog(_)||"",C=A.trim(),F=E.trim(),H=N.trim(),W=!0,j=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,x,_);else{let k=zf(s,x,"vertex"),B=zf(s,_,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+C+`
`+k+`
`+B)}else C!==""?Je("WebGLProgram: Program Info Log:",C):(F===""||H==="")&&(j=!1);j&&(I.diagnostics={runnable:W,programLog:C,vertexShader:{log:F,prefix:y},fragmentShader:{log:H,prefix:m}})}s.deleteShader(x),s.deleteShader(_),b=new Br(s,g),M=Ev(s,g)}let b;this.getUniforms=function(){return b===void 0&&w(this),b};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,bv)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=_,this}var kv=0,Ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ju(e),t.set(e,n)),n}},Ju=class{constructor(e){this.id=kv++,this.code=e,this.usedTimes=0}};function zv(i){return i===xs||i===Ga||i===Va}function Gv(i,e,t,n,s,r){let a=new wr,o=new Ku,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,P,I,A,E){let N=I.fog,C=A.geometry,F=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?I.environment:null,H=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,W=e.get(b.envMap||F,H),j=h[b.type],k=n.precision;b.precision!==null&&(k=n.getMaxPrecision(b.precision),k!==b.precision&&Je("WebGLProgram.getParameters:",b.precision,"not supported, using",k,"instead."));let B=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,O=B!==void 0?B.length:0,Y=0;C.morphAttributes.position!==void 0&&(Y=1),C.morphAttributes.normal!==void 0&&(Y=2),C.morphAttributes.color!==void 0&&(Y=3);let Q,z,X,$;if(j){let Re=Ai[j];Q=Re.vertexShader,z=Re.fragmentShader}else{Q=b.vertexShader,z=b.fragmentShader;let Re=o.getVertexShaderStage(b),_t=o.getFragmentShaderStage(b);o.update(b,Re,_t),X=Re.id,$=_t.id}let ee=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),ne=A.isInstancedMesh===!0,Ce=A.isBatchedMesh===!0,ge=!!b.map,le=!!b.matcap,xe=!!W,ye=xe&&W.isPMREMTexture===!0,Qe=!!b.aoMap,Fe=!!b.lightMap,Xe=!!b.bumpMap&&b.wireframe===!1,ke=!!b.normalMap,Pt=!!b.displacementMap,Ke=!!b.emissiveMap,Ft=!!b.metalnessMap,mt=!!b.roughnessMap,ht=b.anisotropy>0,K=b.clearcoat>0,Qt=b.diffuseRoughness>0,Mt=b.dispersion>0,ft=b.retroreflectivity>0,Me=b.iridescence>0,Te=b.sheen>0,Ge=b.transmission>0,Ue=ht&&!!b.anisotropyMap,D=K&&!!b.clearcoatMap,T=K&&!!b.clearcoatNormalMap,Z=K&&!!b.clearcoatRoughnessMap,he=Qt&&!!b.diffuseRoughnessMap,re=Me&&!!b.iridescenceMap,be=Me&&!!b.iridescenceThicknessMap,we=Te&&!!b.sheenColorMap,oe=Te&&!!b.sheenRoughnessMap,ue=!!b.specularMap,_e=!!b.specularColorMap,V=!!b.specularIntensityMap,ce=Ge&&!!b.transmissionMap,ie=Ge&&!!b.thicknessMap,Se=!!b.gradientMap,ve=!!b.alphaMap,me=b.alphaTest>0,Be=!!b.alphaHash,it=!!b.extensions,pe=Si;b.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(pe=i.toneMapping);let He=ye?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,tt={shaderID:j,shaderType:b.type,shaderName:b.name,vertexShader:Q,fragmentShader:z,defines:b.defines,customVertexShaderID:X,customFragmentShaderID:$,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:k,batching:Ce,batchingColor:Ce&&A._colorsTexture!==null,instancing:ne,instancingColor:ne&&A.instanceColor!==null,instancingMorph:ne&&A.morphTexture!==null,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:ge,matcap:le,envMap:xe,envMapMode:xe&&W.mapping,envMapPMREM:ye,envMapMaxLod:ye?He.length-1:null,envMapSize:ye?He[0].width:null,aoMap:Qe,lightMap:Fe,bumpMap:Xe,normalMap:ke,displacementMap:Pt,emissiveMap:Ke,normalMapObjectSpace:ke&&b.normalMapType===ff,normalMapTangentSpace:ke&&b.normalMapType===qc,packedNormalMap:ke&&b.normalMapType===qc&&zv(b.normalMap.format),metalnessMap:Ft,roughnessMap:mt,anisotropy:ht,anisotropyMap:Ue,clearcoat:K,clearcoatMap:D,clearcoatNormalMap:T,clearcoatRoughnessMap:Z,diffuseRoughness:Qt,diffuseRoughnessMap:he,dispersion:Mt,retroreflection:ft,iridescence:Me,iridescenceMap:re,iridescenceThicknessMap:be,sheen:Te,sheenColorMap:we,sheenRoughnessMap:oe,specularMap:ue,specularColorMap:_e,specularIntensityMap:V,transmission:Ge,transmissionMap:ce,thicknessMap:ie,gradientMap:Se,opaque:b.transparent===!1&&b.blending===bs&&b.alphaToCoverage===!1,alphaMap:ve,alphaTest:me,alphaHash:Be,combine:b.combine,mapUv:ge&&f(b.map.channel),aoMapUv:Qe&&f(b.aoMap.channel),lightMapUv:Fe&&f(b.lightMap.channel),bumpMapUv:Xe&&f(b.bumpMap.channel),normalMapUv:ke&&f(b.normalMap.channel),displacementMapUv:Pt&&f(b.displacementMap.channel),emissiveMapUv:Ke&&f(b.emissiveMap.channel),metalnessMapUv:Ft&&f(b.metalnessMap.channel),roughnessMapUv:mt&&f(b.roughnessMap.channel),anisotropyMapUv:Ue&&f(b.anisotropyMap.channel),clearcoatMapUv:D&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:re&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:be&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:we&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:oe&&f(b.sheenRoughnessMap.channel),specularMapUv:ue&&f(b.specularMap.channel),specularColorMapUv:_e&&f(b.specularColorMap.channel),specularIntensityMapUv:V&&f(b.specularIntensityMap.channel),transmissionMapUv:ce&&f(b.transmissionMap.channel),thicknessMapUv:ie&&f(b.thicknessMap.channel),alphaMapUv:ve&&f(b.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ke||ht),vertexNormals:!!C.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!C.attributes.uv&&(ge||ve),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||C.attributes.normal===void 0&&ke===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:J,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:Y,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:E.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:ge&&b.map.isVideoTexture===!0&&xt.getTransfer(b.map.colorSpace)===Lt,decodeVideoTextureEmissive:Ke&&b.emissiveMap.isVideoTexture===!0&&xt.getTransfer(b.emissiveMap.colorSpace)===Lt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===lt,flipSided:b.side===Wt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:it&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&b.extensions.multiDraw===!0||Ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return tt.vertexUv1s=c.has(1),tt.vertexUv2s=c.has(2),tt.vertexUv3s=c.has(3),c.clear(),tt}function y(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)M.push(P),M.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(m(M,b),p(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function m(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapPMREM),b.push(M.envMapMaxLod),b.push(M.envMapSize),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.diffuseRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.numSunLights),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numSunLightShadows),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.numLightProbeGrids),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function p(b,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function v(b){let M=h[b.type],P;if(M){let I=Ai[M];P=Tf.clone(I.uniforms)}else P=b.uniforms;return P}function S(b,M){let P=u.get(M);return P!==void 0?++P.usedTimes:(P=new Bv(i,M,b,s),l.push(P),u.set(M,P)),P}function x(b){if(--b.usedTimes===0){let M=l.indexOf(b);l[M]=l[l.length-1],l.pop(),u.delete(b.cacheKey),b.destroy()}}function _(b){o.remove(b)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:v,acquireProgram:S,releaseProgram:x,releaseShaderCache:_,programs:l,dispose:w}}function Vv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Hv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function qf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,y,m,p){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:p},i[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=g,v.materialVariant=a(h),v.groupOrder=y,v.renderOrder=h.renderOrder,v.z=m,v.group=p),e++,v}function c(h,f,g,y,m,p,v){v.reversedDepth===!0&&(m=-m);let S=o(h,f,g,y,m,p);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):t.push(S)}function l(h,f,g,y,m,p){let v=o(h,f,g,y,m,p);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,f){t.length>1&&t.sort(h||Hv),n.length>1&&n.sort(f||qf),s.length>1&&s.sort(f||qf)}function d(){for(let h=e,f=i.length;h<f;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function Wv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Xf,i.set(n,[a])):s>=r.length?(a=new Xf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function qv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Ie};break;case"SpotLight":t={position:new G,direction:new G,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function Xv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var jv=0;function Kv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Jv(i){let e=new qv,t=Xv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);let s=new G,r=new Ve,a=new Ve;function o(l){let u=0,d=0,h=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,v=0,S=0,x=0,_=0,w=0,b=0,M=0,P=0,I=0;l.sort(Kv);for(let E=0,N=l.length;E<N;E++){let C=l[E],F=C.color,H=C.intensity,W=C.distance,j=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===xs?j=C.shadow.map.texture:j=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=F.r*H,d+=F.g*H,h+=F.b*H;else if(C.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(C.sh.coefficients[k],H);I++}else if(C.isSunLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let B=C.shadow,O=t.get(C);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[g]=O,n.sunShadowMap[g]=j;let Y=B.getViewportCount();for(let Q=0;Q<Y;Q++)n.sunShadowMatrix[y+Q]=B.getMatrix(Q),n.sunShadowCascade[y+Q]=B._cascadeData[Q];y+=Y,g++}n.sun[f]=k,f++}else if(C.isDirectionalLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let B=C.shadow,O=t.get(C);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,n.directionalShadow[m]=O,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=C.shadow.matrix,_++}n.directional[m]=k,m++}else if(C.isSpotLight){let k=e.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(F).multiplyScalar(H),k.distance=W,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,n.spot[v]=k;let B=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,B.updateMatrices(C),C.castShadow&&P++),n.spotLightMatrix[v]=B.matrix,C.castShadow){let O=t.get(C);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=j,b++}v++}else if(C.isRectAreaLight){let k=e.get(C);k.color.copy(F).multiplyScalar(H),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),n.rectArea[S]=k,S++}else if(C.isPointLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let B=C.shadow,O=t.get(C);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,O.shadowCameraNear=B.camera.near,O.shadowCameraFar=B.camera.far,n.pointShadow[p]=O,n.pointShadowMap[p]=j,n.pointShadowMatrix[p]=C.shadow.matrix,w++}n.point[p]=k,p++}else if(C.isHemisphereLight){let k=e.get(C);k.skyColor.copy(C.color).multiplyScalar(H),k.groundColor.copy(C.groundColor).multiplyScalar(H),n.hemi[x]=k,x++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==p||A.spotLength!==v||A.rectAreaLength!==S||A.hemiLength!==x||A.numSunShadows!==g||A.numDirectionalShadows!==_||A.numPointShadows!==w||A.numSpotShadows!==b||A.numSpotMaps!==M||A.numLightProbes!==I)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=S,n.point.length=p,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+M-P,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=I,A.sunLength=f,A.directionalLength=m,A.pointLength=p,A.spotLength=v,A.rectAreaLength=S,A.hemiLength=x,A.numSunShadows=g,A.numDirectionalShadows=_,A.numPointShadows=w,A.numSpotShadows=b,A.numSpotMaps=M,A.numLightProbes=I,n.version=jv++)}function c(l,u){let d=0,h=0,f=0,g=0,y=0,m=0,p=u.matrixWorldInverse;for(let v=0,S=l.length;v<S;v++){let x=l[v];if(x.isSunLight){let _=n.sun[d];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(p),d++}else if(x.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),h++}else if(x.isSpotLight){let _=n.spot[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),g++}else if(x.isRectAreaLight){let _=n.rectArea[y];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),y++}else if(x.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){let _=n.hemi[m];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function jf(i){let e=new Jv(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Yv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new jf(i),e.set(s,[o])):r>=a.length?(o=new jf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$v=`uniform sampler2D shadow_pass;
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
}`,Qv=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],e_=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Kf=new Ve,Wa=new G,Hu=new G;function t_(i,e,t){let n=new ps,s=new at,r=new at,a=new Ut,o=new jo,c=new Ko,l={},u=t.maxTextureSize,d={[ei]:Wt,[Wt]:ei,[lt]:lt},h=new ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Zv,fragmentShader:$v}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ye;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ne(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fa;let p=this.type;this.render=function(w,b,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===qd&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fa);let P=i.getRenderTarget(),I=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),E=i.state;E.setBlending(Ji),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let N=p!==this.type;N&&b.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(F=>F.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,F=w.length;C<F;C++){let H=w[C],W=H.shadow;if(W===void 0){Je("WebGLShadowMap:",H,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let j=W.getFrameExtents();s.multiply(j),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,W.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=k,W.map===null||N===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Lr){if(H.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Wn(s.x,s.y,{format:xs,type:fi,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),W.map.texture.name=H.name+".shadowMap",W.map.depthTexture=new zi(s.x,s.y,Xn),W.map.depthTexture.name=H.name+".shadowMapDepth",W.map.depthTexture.format=Bi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Yt,W.map.depthTexture.magFilter=Yt}else H.isPointLight?(W.map=new Xa(s.x),W.map.depthTexture=new Ma(s.x,di)):(W.map=new Wn(s.x,s.y),W.map.depthTexture=new zi(s.x,s.y,di)),W.map.depthTexture.name=H.name+".shadowMap",W.map.depthTexture.format=Bi,this.type===Fa?(W.map.depthTexture.compareFunction=k?Pu:Cu,W.map.depthTexture.minFilter=Zt,W.map.depthTexture.magFilter=Zt):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Yt,W.map.depthTexture.magFilter=Yt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let B=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();H.isPointLight!==!0&&W.updateMatrices(H,M);let O=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:M.layers;for(let Y=0;Y<B;Y++){let Q=W.getCamera(Y);if(H.isPointLight){let z=W.camera,X=W.matrix,$=H.distance||z.far;$!==z.far&&(z.far=$,z.updateProjectionMatrix()),Wa.setFromMatrixPosition(H.matrixWorld),z.position.copy(Wa),Hu.copy(z.position),Hu.add(Qv[Y]),z.up.copy(e_[Y]),z.lookAt(Hu),z.updateMatrixWorld(),X.makeTranslation(-Wa.x,-Wa.y,-Wa.z),Kf.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Kf,z.coordinateSystem,z.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(W.map),i.clear());let z=W.getViewport(Y);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),E.viewport(a)}n=W.getFrustum(Y),x(b,M,Q,H,O,this.type)}W.isPointLightShadow!==!0&&this.type===Lr&&v(W,M),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(P,I,A)};function v(w,b){let M=e.update(y);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Wn(s.x,s.y,{format:xs,type:fi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(b,null,M,h,y,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(b,null,M,f,y,null)}function S(w,b,M,P){let I=null,A=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)I=A;else if(I=M.isPointLight===!0?c:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let E=I.uuid,N=b.uuid,C=l[E];C===void 0&&(C={},l[E]=C);let F=C[N];F===void 0&&(F=I.clone(),C[N]=F,b.addEventListener("dispose",_)),I=F}if(I.visible=b.visible,I.wireframe=b.wireframe,P===Lr?I.side=b.shadowSide!==null?b.shadowSide:b.side:I.side=b.shadowSide!==null?b.shadowSide:d[b.side],I.alphaMap=b.alphaMap,I.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,I.map=b.map,I.clipShadows=b.clipShadows,I.clippingPlanes=b.clippingPlanes,I.clipIntersection=b.clipIntersection,I.displacementMap=b.displacementMap,I.displacementScale=b.displacementScale,I.displacementBias=b.displacementBias,I.wireframeLinewidth=b.wireframeLinewidth,I.linewidth=b.linewidth,M.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let E=i.properties.get(I);E.light=M}return I}function x(w,b,M,P,I,A){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===Lr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let C=e.update(w),F=w.material;if(Array.isArray(F)){let H=C.groups;for(let W=0,j=H.length;W<j;W++){let k=H[W],B=F[k.materialIndex];if(B&&B.visible){let O=S(w,B,P,A);w.onBeforeShadow(i,w,b,M,C,O,k),i.renderBufferDirect(M,null,C,O,w,k),w.onAfterShadow(i,w,b,M,C,O,k)}}}else if(F.visible){let H=S(w,F,P,A);w.onBeforeShadow(i,w,b,M,C,H,null),i.renderBufferDirect(M,null,C,H,w,null),w.onAfterShadow(i,w,b,M,C,H,null)}}let N=w.children;for(let C=0,F=N.length;C<F;C++)x(N[C],b,M,P,I,A)}function _(w){w.target.removeEventListener("dispose",_);for(let M in l){let P=l[M],I=w.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}function n_(i,e){function t(){let V=!1,ce=new Ut,ie=null,Se=new Ut(0,0,0,0);return{setMask:function(ve){ie!==ve&&!V&&(i.colorMask(ve,ve,ve,ve),ie=ve)},setLocked:function(ve){V=ve},setClear:function(ve,me,Be,it,pe){pe===!0&&(ve*=it,me*=it,Be*=it),ce.set(ve,me,Be,it),Se.equals(ce)===!1&&(i.clearColor(ve,me,Be,it),Se.copy(ce))},reset:function(){V=!1,ie=null,Se.set(-1,0,0,0)}}}function n(){let V=!1,ce=!1,ie=null,Se=null,ve=null;return{setReversed:function(me){if(ce!==me){let Be=e.get("EXT_clip_control");me?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),ce=me;let it=ve;ve=null,this.setClear(it)}},getReversed:function(){return ce},setTest:function(me){me?J(i.DEPTH_TEST):ne(i.DEPTH_TEST)},setMask:function(me){ie!==me&&!V&&(i.depthMask(me),ie=me)},setFunc:function(me){if(ce&&(me=Sf[me]),Se!==me){switch(me){case Do:i.depthFunc(i.NEVER);break;case Fo:i.depthFunc(i.ALWAYS);break;case No:i.depthFunc(i.LESS);break;case xr:i.depthFunc(i.LEQUAL);break;case Uo:i.depthFunc(i.EQUAL);break;case Oo:i.depthFunc(i.GEQUAL);break;case Bo:i.depthFunc(i.GREATER);break;case ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=me}},setLocked:function(me){V=me},setClear:function(me){ve!==me&&(ve=me,ce&&(me=1-me),i.clearDepth(me))},reset:function(){V=!1,ie=null,Se=null,ve=null,ce=!1}}}function s(){let V=!1,ce=null,ie=null,Se=null,ve=null,me=null,Be=null,it=null,pe=null;return{setTest:function(He){V||(He?J(i.STENCIL_TEST):ne(i.STENCIL_TEST))},setMask:function(He){ce!==He&&!V&&(i.stencilMask(He),ce=He)},setFunc:function(He,tt,Re){(ie!==He||Se!==tt||ve!==Re)&&(i.stencilFunc(He,tt,Re),ie=He,Se=tt,ve=Re)},setOp:function(He,tt,Re){(me!==He||Be!==tt||it!==Re)&&(i.stencilOp(He,tt,Re),me=He,Be=tt,it=Re)},setLocked:function(He){V=He},setClear:function(He){pe!==He&&(i.clearStencil(He),pe=He)},reset:function(){V=!1,ce=null,ie=null,Se=null,ve=null,me=null,Be=null,it=null,pe=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],y=null,m=!1,p=null,v=null,S=null,x=null,_=null,w=null,b=null,M=new Ie(0,0,0),P=0,I=!1,A=null,E=null,N=null,C=null,F=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,j=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(k)[1]),W=j>=1):k.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),W=j>=2);let B=null,O={},Y=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),z=new Ut().fromArray(Y),X=new Ut().fromArray(Q);function $(V,ce,ie,Se){let ve=new Uint8Array(4),me=i.createTexture();i.bindTexture(V,me),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<ie;Be++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(ce+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return me}let ee={};ee[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),ee[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ee[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(xr),Xe(!1),ke(uu),J(i.CULL_FACE),Qe(Ji);function J(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function ne(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function Ce(V,ce){return h[V]!==ce?(i.bindFramebuffer(V,ce),h[V]=ce,V===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ce),V===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function ge(V,ce){let ie=g,Se=!1;if(V){ie=f.get(ce),ie===void 0&&(ie=[],f.set(ce,ie));let ve=V.textures;if(ie.length!==ve.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Be=ve.length;me<Be;me++)ie[me]=i.COLOR_ATTACHMENT0+me;ie.length=ve.length,Se=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,Se=!0);Se&&i.drawBuffers(ie)}function le(V){return y!==V?(i.useProgram(V),y=V,!0):!1}let xe={[Hs]:i.FUNC_ADD,[Xd]:i.FUNC_SUBTRACT,[jd]:i.FUNC_REVERSE_SUBTRACT};xe[Kd]=i.MIN,xe[Jd]=i.MAX;let ye={[Na]:i.ZERO,[sc]:i.ONE,[Yd]:i.SRC_COLOR,[Ua]:i.SRC_ALPHA,[nf]:i.SRC_ALPHA_SATURATE,[ef]:i.DST_COLOR,[$d]:i.DST_ALPHA,[Zd]:i.ONE_MINUS_SRC_COLOR,[Dr]:i.ONE_MINUS_SRC_ALPHA,[tf]:i.ONE_MINUS_DST_COLOR,[Qd]:i.ONE_MINUS_DST_ALPHA,[sf]:i.CONSTANT_COLOR,[rf]:i.ONE_MINUS_CONSTANT_COLOR,[af]:i.CONSTANT_ALPHA,[of]:i.ONE_MINUS_CONSTANT_ALPHA};function Qe(V,ce,ie,Se,ve,me,Be,it,pe,He){if(V===Ji){m===!0&&(ne(i.BLEND),m=!1);return}if(m===!1&&(J(i.BLEND),m=!0),V!==ic){if(V!==p||He!==I){if((v!==Hs||_!==Hs)&&(i.blendEquation(i.FUNC_ADD),v=Hs,_=Hs),He)switch(V){case bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yi:i.blendFunc(i.ONE,i.ONE);break;case hu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case du:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",V);break}else switch(V){case bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hu:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case du:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",V);break}S=null,x=null,w=null,b=null,M.set(0,0,0),P=0,p=V,I=He}return}ve=ve||ce,me=me||ie,Be=Be||Se,(ce!==v||ve!==_)&&(i.blendEquationSeparate(xe[ce],xe[ve]),v=ce,_=ve),(ie!==S||Se!==x||me!==w||Be!==b)&&(i.blendFuncSeparate(ye[ie],ye[Se],ye[me],ye[Be]),S=ie,x=Se,w=me,b=Be),(it.equals(M)===!1||pe!==P)&&(i.blendColor(it.r,it.g,it.b,pe),M.copy(it),P=pe),p=V,I=!1}function Fe(V,ce){V.side===lt?ne(i.CULL_FACE):J(i.CULL_FACE);let ie=V.side===Wt;ce&&(ie=!ie),Xe(ie),V.blending===bs&&V.transparent===!1?Qe(Ji):Qe(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let Se=V.stencilWrite;o.setTest(Se),Se&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ke(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(V){A!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),A=V)}function ke(V){V!==Hd?(J(i.CULL_FACE),V!==E&&(V===uu?i.cullFace(i.BACK):V===Wd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ne(i.CULL_FACE),E=V}function Pt(V){V!==N&&(W&&i.lineWidth(V),N=V)}function Ke(V,ce,ie){V?(J(i.POLYGON_OFFSET_FILL),(C!==ce||F!==ie)&&(C=ce,F=ie,a.getReversed()&&(ce=-ce,ie=-ie),i.polygonOffset(ce,ie))):ne(i.POLYGON_OFFSET_FILL)}function Ft(V){V?J(i.SCISSOR_TEST):ne(i.SCISSOR_TEST)}function mt(V){V===void 0&&(V=i.TEXTURE0+H-1),B!==V&&(i.activeTexture(V),B=V)}function ht(V,ce,ie){ie===void 0&&(B===null?ie=i.TEXTURE0+H-1:ie=B);let Se=O[ie];Se===void 0&&(Se={type:void 0,texture:void 0},O[ie]=Se),(Se.type!==V||Se.texture!==ce)&&(B!==ie&&(i.activeTexture(ie),B=ie),i.bindTexture(V,ce||ee[V]),Se.type=V,Se.texture=ce)}function K(){let V=O[B];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Qt(){try{i.compressedTexImage2D(...arguments)}catch(V){rt("WebGLState:",V)}}function Mt(){try{i.compressedTexImage3D(...arguments)}catch(V){rt("WebGLState:",V)}}function ft(){try{i.texSubImage2D(...arguments)}catch(V){rt("WebGLState:",V)}}function Me(){try{i.texSubImage3D(...arguments)}catch(V){rt("WebGLState:",V)}}function Te(){try{i.compressedTexSubImage2D(...arguments)}catch(V){rt("WebGLState:",V)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(V){rt("WebGLState:",V)}}function Ue(){try{i.texStorage2D(...arguments)}catch(V){rt("WebGLState:",V)}}function D(){try{i.texStorage3D(...arguments)}catch(V){rt("WebGLState:",V)}}function T(){try{i.texImage2D(...arguments)}catch(V){rt("WebGLState:",V)}}function Z(){try{i.texImage3D(...arguments)}catch(V){rt("WebGLState:",V)}}function he(V){return d[V]!==void 0?d[V]:i.getParameter(V)}function re(V,ce){d[V]!==ce&&(i.pixelStorei(V,ce),d[V]=ce)}function be(V){z.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),z.copy(V))}function we(V){X.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),X.copy(V))}function oe(V,ce){let ie=l.get(ce);ie===void 0&&(ie=new WeakMap,l.set(ce,ie));let Se=ie.get(V);Se===void 0&&(Se=i.getUniformBlockIndex(ce,V.name),i.uniformBlockBinding(ce,Se,Se),ie.set(V,Se))}function ue(V,ce,ie){let ve=l.get(ce).get(V);c[ve]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,ie),c[ve]=ie)}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},B=null,O={},h={},c={},f=new WeakMap,g=[],y=null,m=!1,p=null,v=null,S=null,x=null,_=null,w=null,b=null,M=new Ie(0,0,0),P=0,I=!1,A=null,E=null,N=null,C=null,F=null,z.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:ne,bindFramebuffer:Ce,drawBuffers:ge,useProgram:le,setBlending:Qe,setMaterial:Fe,setFlipSided:Xe,setCullFace:ke,setLineWidth:Pt,setPolygonOffset:Ke,setScissorTest:Ft,activeTexture:mt,bindTexture:ht,unbindTexture:K,compressedTexImage2D:Qt,compressedTexImage3D:Mt,texImage2D:T,texImage3D:Z,pixelStorei:re,getParameter:he,updateUBOMapping:oe,uniformBlockBinding:ue,texStorage2D:Ue,texStorage3D:D,texSubImage2D:ft,texSubImage3D:Me,compressedTexSubImage2D:Te,compressedTexSubImage3D:Ge,scissor:be,viewport:we,reset:_e}}function i_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,y=new FinalizationRegistry(D=>g.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,T){return m?new OffscreenCanvas(D,T):yr("canvas")}function v(D,T,Z){let he=1,re=Ue(D);if((re.width>Z||re.height>Z)&&(he=Z/Math.max(re.width,re.height)),he<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let be=Math.floor(he*re.width),we=Math.floor(he*re.height);h===void 0&&(h=p(be,we));let oe=T?p(be,we):h;return oe.width=be,oe.height=we,oe.getContext("2d").drawImage(D,0,0,be,we),Je("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+be+"x"+we+")."),oe}else return"data"in D&&Je("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),D;return D}function S(D){return D.generateMipmaps}function x(D){i.generateMipmap(D)}function _(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(D,T,Z,he,re,be=!1){if(D!==null){if(i[D]!==void 0)return i[D];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let we;he&&(we=e.get("EXT_texture_norm16"),we||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=T;if(T===i.RED&&(Z===i.FLOAT&&(oe=i.R32F),Z===i.HALF_FLOAT&&(oe=i.R16F),Z===i.UNSIGNED_BYTE&&(oe=i.R8),Z===i.UNSIGNED_SHORT&&we&&(oe=we.R16_EXT),Z===i.SHORT&&we&&(oe=we.R16_SNORM_EXT)),T===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.R8UI),Z===i.UNSIGNED_SHORT&&(oe=i.R16UI),Z===i.UNSIGNED_INT&&(oe=i.R32UI),Z===i.BYTE&&(oe=i.R8I),Z===i.SHORT&&(oe=i.R16I),Z===i.INT&&(oe=i.R32I)),T===i.RG&&(Z===i.FLOAT&&(oe=i.RG32F),Z===i.HALF_FLOAT&&(oe=i.RG16F),Z===i.UNSIGNED_BYTE&&(oe=i.RG8),Z===i.UNSIGNED_SHORT&&we&&(oe=we.RG16_EXT),Z===i.SHORT&&we&&(oe=we.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.RG8UI),Z===i.UNSIGNED_SHORT&&(oe=i.RG16UI),Z===i.UNSIGNED_INT&&(oe=i.RG32UI),Z===i.BYTE&&(oe=i.RG8I),Z===i.SHORT&&(oe=i.RG16I),Z===i.INT&&(oe=i.RG32I)),T===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),Z===i.UNSIGNED_INT&&(oe=i.RGB32UI),Z===i.BYTE&&(oe=i.RGB8I),Z===i.SHORT&&(oe=i.RGB16I),Z===i.INT&&(oe=i.RGB32I)),T===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),Z===i.UNSIGNED_INT&&(oe=i.RGBA32UI),Z===i.BYTE&&(oe=i.RGBA8I),Z===i.SHORT&&(oe=i.RGBA16I),Z===i.INT&&(oe=i.RGBA32I)),T===i.RGB&&(Z===i.UNSIGNED_SHORT&&we&&(oe=we.RGB16_EXT),Z===i.SHORT&&we&&(oe=we.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),T===i.RGBA){let ue=be?fa:xt.getTransfer(re);Z===i.FLOAT&&(oe=i.RGBA32F),Z===i.HALF_FLOAT&&(oe=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(oe=ue===Lt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&we&&(oe=we.RGBA16_EXT),Z===i.SHORT&&we&&(oe=we.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function b(D,T){let Z;return D?T===null||T===di||T===Xs?Z=i.DEPTH24_STENCIL8:T===Xn?Z=i.DEPTH32F_STENCIL8:T===Ur&&(Z=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===di||T===Xs?Z=i.DEPTH_COMPONENT24:T===Xn?Z=i.DEPTH_COMPONENT32F:T===Ur&&(Z=i.DEPTH_COMPONENT16),Z}function M(D,T){return S(D)===!0||D.isFramebufferTexture&&D.minFilter!==Yt&&D.minFilter!==Zt?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function P(D){let T=new WeakRef(D);n.get(D).__ref=T,g.add(T),y.register(D,T,T)}function I(D){let T=n.get(D).__ref;T!==void 0&&(g.delete(T),y.unregister(T))}function A(D){N(D.target)}function E(D){C(D.target)}function N(D){D.removeEventListener("dispose",A),I(D),H(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&d.delete(D)}function C(D){D.removeEventListener("dispose",E),I(D),j(D)}function F(){for(let D of g){let T=D.deref();T!==void 0&&(T.isRenderTarget===!0?C(T):N(T))}g.clear(),d.clear()}function H(D){let T=n.get(D);if(T.__webglInit===void 0)return;let Z=D.source,he=f.get(Z);if(he){let re=he[T.__cacheKey];re.usedTimes--,re.usedTimes===0&&W(D),Object.keys(he).length===0&&f.delete(Z)}n.remove(D)}function W(D){let T=n.get(D);i.deleteTexture(T.__webglTexture);let Z=D.source,he=f.get(Z);delete he[T.__cacheKey],a.memory.textures--}function j(D){let T=n.get(D);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Z=D.depthTexture;if(Z&&Z.renderTarget===D&&N(Z),D.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(T.__webglFramebuffer[re]))for(let be=0;be<T.__webglFramebuffer[re].length;be++)i.deleteFramebuffer(T.__webglFramebuffer[re][be]);else i.deleteFramebuffer(T.__webglFramebuffer[re]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[re])}else{if(Array.isArray(T.__webglFramebuffer))for(let re=0;re<T.__webglFramebuffer.length;re++)i.deleteFramebuffer(T.__webglFramebuffer[re]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let re=0;re<T.__webglColorRenderbuffer.length;re++)T.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[re]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let he=D.textures;for(let re=0,be=he.length;re<be;re++){let we=n.get(he[re]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),a.memory.textures--),n.remove(he[re])}n.remove(D)}let k=0;function B(){k=0}function O(){return k}function Y(D){k=D}function Q(){let D=k;return D>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,D}function z(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.mipmapsAutoUpdate),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function X(D,T){let Z=n.get(D);if(D.isVideoTexture&&Te(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Z.__version!==D.version){let he=D.image;if(he===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(Z,D,T);return}}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+T)}function $(D,T){let Z=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){Fe(Z,D,T);return}else D.isExternalTexture&&(Z.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+T)}function ee(D,T){let Z=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){Fe(Z,D,T);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+T)}function J(D,T){let Z=n.get(D);if(D.version>0&&Z.__version!==D.version){Xe(Z,D,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+T)}let ne={[Pn]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[vr]:i.MIRRORED_REPEAT},Ce={[Yt]:i.NEAREST,[oc]:i.NEAREST_MIPMAP_NEAREST,[qs]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[Nr]:i.LINEAR_MIPMAP_NEAREST,[Bn]:i.LINEAR_MIPMAP_LINEAR},ge={[mf]:i.NEVER,[Iu]:i.ALWAYS,[gf]:i.LESS,[Cu]:i.LEQUAL,[bf]:i.EQUAL,[Pu]:i.GEQUAL,[xf]:i.GREATER,[vf]:i.NOTEQUAL};function le(D,T){if(T.type===Xn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Zt||T.magFilter===Nr||T.magFilter===qs||T.magFilter===Bn||T.minFilter===Zt||T.minFilter===Nr||T.minFilter===qs||T.minFilter===Bn)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,ne[T.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,ne[T.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,ne[T.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Ce[T.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Ce[T.minFilter]),T.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ge[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Yt||T.minFilter!==qs&&T.minFilter!==Bn||T.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function xe(D,T){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",A),P(T));let he=T.source,re=f.get(he);re===void 0&&(re={},f.set(he,re));let be=z(T);if(be!==D.__cacheKey){re[be]===void 0&&(re[be]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),re[be].usedTimes++;let we=re[D.__cacheKey];we!==void 0&&(re[D.__cacheKey].usedTimes--,we.usedTimes===0&&W(T)),D.__cacheKey=be,D.__webglTexture=re[be].texture}return Z}function ye(D,T,Z){return Math.floor(Math.floor(D/Z)/T)}function Qe(D,T,Z,he){let be=D.updateRanges;if(be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Z,he,T.data);else{be.sort((V,ce)=>V.start-ce.start);let we=0;for(let V=1;V<be.length;V++){let ce=be[we],ie=be[V],Se=ce.start+ce.count,ve=ye(ie.start,T.width,4),me=ye(ce.start,T.width,4);ie.start<=Se+1&&ve===me&&ye(ie.start+ie.count-1,T.width,4)===ve?ce.count=Math.max(ce.count,ie.start+ie.count-ce.start):(++we,be[we]=ie)}be.length=we+1;let oe=t.getParameter(i.UNPACK_ROW_LENGTH),ue=t.getParameter(i.UNPACK_SKIP_PIXELS),_e=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let V=0,ce=be.length;V<ce;V++){let ie=be[V],Se=Math.floor(ie.start/4),ve=Math.ceil(ie.count/4),me=Se%T.width,Be=Math.floor(Se/T.width),it=ve,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(i.TEXTURE_2D,0,me,Be,it,pe,Z,he,T.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,oe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e)}}function Fe(D,T,Z){let he=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(he=i.TEXTURE_3D);let re=xe(D,T),be=T.source;t.bindTexture(he,D.__webglTexture,i.TEXTURE0+Z);let we=n.get(be);if(be.version!==we.__version||re===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let pe=xt.getPrimaries(xt.workingColorSpace),He=T.colorSpace===$i?null:xt.getPrimaries(T.colorSpace),tt=T.colorSpace===$i||pe===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ue=v(T.image,!1,s.maxTextureSize);ue=Ge(T,ue);let _e=r.convert(T.format,T.colorSpace),V=r.convert(T.type),ce=w(T.internalFormat,_e,V,T.normalized,T.colorSpace,T.isVideoTexture);le(he,T);let ie,Se=T.mipmaps,ve=T.isVideoTexture!==!0,me=we.__version===void 0||re===!0,Be=be.dataReady,it=M(T,ue);if(T.isDepthTexture)ce=b(T.format===Zi,T.type),me&&(ve?t.texStorage2D(i.TEXTURE_2D,1,ce,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,ce,ue.width,ue.height,0,_e,V,null));else if(T.isDataTexture)if(Se.length>0){ve&&me&&t.texStorage2D(i.TEXTURE_2D,it,ce,Se[0].width,Se[0].height);for(let pe=0,He=Se.length;pe<He;pe++)ie=Se[pe],ve?Be&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ie.width,ie.height,_e,V,ie.data):t.texImage2D(i.TEXTURE_2D,pe,ce,ie.width,ie.height,0,_e,V,ie.data);T.generateMipmaps=!1}else ve?(me&&t.texStorage2D(i.TEXTURE_2D,it,ce,ue.width,ue.height),Be&&Qe(T,ue,_e,V)):t.texImage2D(i.TEXTURE_2D,0,ce,ue.width,ue.height,0,_e,V,ue.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ve&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,ce,Se[0].width,Se[0].height,ue.depth);for(let pe=0,He=Se.length;pe<He;pe++)if(ie=Se[pe],T.format!==ti)if(_e!==null)if(ve){if(Be)if(T.layerUpdates.size>0){let tt=Gu(ie.width,ie.height,T.format,T.type);for(let Re of T.layerUpdates){let _t=ie.data.subarray(Re*tt/ie.data.BYTES_PER_ELEMENT,(Re+1)*tt/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Re,ie.width,ie.height,1,_e,_t)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,ie.width,ie.height,ue.depth,_e,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,ce,ie.width,ie.height,ue.depth,0,ie.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,ie.width,ie.height,ue.depth,_e,V,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,ce,ie.width,ie.height,ue.depth,0,_e,V,ie.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ve&&me&&t.texStorage2D(i.TEXTURE_2D,it,ce,Se[0].width,Se[0].height);for(let pe=0,He=Se.length;pe<He;pe++)ie=Se[pe],T.format!==ti?_e!==null?ve?Be&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,ie.width,ie.height,_e,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,ce,ie.width,ie.height,0,ie.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Be&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ie.width,ie.height,_e,V,ie.data):t.texImage2D(i.TEXTURE_2D,pe,ce,ie.width,ie.height,0,_e,V,ie.data)}else if(T.isDataArrayTexture)if(ve){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,ce,ue.width,ue.height,ue.depth),Be)if(T.layerUpdates.size>0){let pe=Gu(ue.width,ue.height,T.format,T.type);for(let He of T.layerUpdates){let tt=ue.data.subarray(He*pe/ue.data.BYTES_PER_ELEMENT,(He+1)*pe/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,ue.width,ue.height,1,_e,V,tt)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,_e,V,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,ue.width,ue.height,ue.depth,0,_e,V,ue.data);else if(T.isData3DTexture)ve?(me&&t.texStorage3D(i.TEXTURE_3D,it,ce,ue.width,ue.height,ue.depth),Be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,_e,V,ue.data)):t.texImage3D(i.TEXTURE_3D,0,ce,ue.width,ue.height,ue.depth,0,_e,V,ue.data);else if(T.isFramebufferTexture){if(me)if(ve)t.texStorage2D(i.TEXTURE_2D,it,ce,ue.width,ue.height);else{let pe=ue.width,He=ue.height;for(let tt=0;tt<it;tt++)t.texImage2D(i.TEXTURE_2D,tt,ce,pe,He,0,_e,V,null),pe>>=1,He>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let pe=i.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),ue.parentNode!==pe){pe.appendChild(ue),d.add(T),pe.onpaint=He=>{let tt=He.changedElements;for(let Re of d)tt.includes(Re.image)&&(Re.needsUpdate=!0)},pe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ue);else{let tt=i.RGBA,Re=i.RGBA,_t=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,tt,Re,_t,ue)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(ve&&me){let pe=Ue(Se[0]);t.texStorage2D(i.TEXTURE_2D,it,ce,pe.width,pe.height)}for(let pe=0,He=Se.length;pe<He;pe++)ie=Se[pe],ve?Be&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,_e,V,ie):t.texImage2D(i.TEXTURE_2D,pe,ce,_e,V,ie);T.generateMipmaps=!1}else if(ve){if(me){let pe=Ue(ue);t.texStorage2D(i.TEXTURE_2D,it,ce,pe.width,pe.height)}Be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,V,ue)}else t.texImage2D(i.TEXTURE_2D,0,ce,_e,V,ue);S(T)&&T.mipmapsAutoUpdate===!0&&x(he),we.__version=be.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Xe(D,T,Z){if(T.image.length!==6)return;let he=xe(D,T),re=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Z);let be=n.get(re);if(re.version!==be.__version||he===!0){t.activeTexture(i.TEXTURE0+Z);let we=xt.getPrimaries(xt.workingColorSpace),oe=T.colorSpace===$i?null:xt.getPrimaries(T.colorSpace),ue=T.colorSpace===$i||we===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let _e=T.isCompressedTexture||T.image[0].isCompressedTexture,V=T.image[0]&&T.image[0].isDataTexture,ce=[];for(let Re=0;Re<6;Re++)!_e&&!V?ce[Re]=v(T.image[Re],!0,s.maxCubemapSize):ce[Re]=V?T.image[Re].image:T.image[Re],ce[Re]=Ge(T,ce[Re]);let ie=ce[0],Se=r.convert(T.format,T.colorSpace),ve=r.convert(T.type),me=w(T.internalFormat,Se,ve,T.normalized,T.colorSpace),Be=T.isVideoTexture!==!0,it=be.__version===void 0||he===!0,pe=re.dataReady,He=M(T,ie);le(i.TEXTURE_CUBE_MAP,T);let tt;if(T.isDepthTexture){if(me=b(T.format===Zi,T.type),it)if(Be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,me,ie.width,ie.height);else for(let Re=0;Re<6;Re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,me,ie.width,ie.height,0,Se,ve,null)}else if(_e){Be&&it&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,me,ie.width,ie.height);for(let Re=0;Re<6;Re++){tt=ce[Re].mipmaps;for(let _t=0;_t<tt.length;_t++){let At=tt[_t];T.format!==ti?Se!==null?Be?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,_t,0,0,At.width,At.height,Se,At.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,_t,me,At.width,At.height,0,At.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,_t,0,0,At.width,At.height,Se,ve,At.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,_t,me,At.width,At.height,0,Se,ve,At.data)}}}else{if(tt=T.mipmaps,Be&&it){tt.length>0&&He++;let Re=Ue(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,me,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(V){Be?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,ce[Re].width,ce[Re].height,Se,ve,ce[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,me,ce[Re].width,ce[Re].height,0,Se,ve,ce[Re].data);for(let _t=0;_t<tt.length;_t++){let on=tt[_t].image[Re].image;Be?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,_t+1,0,0,on.width,on.height,Se,ve,on.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,_t+1,me,on.width,on.height,0,Se,ve,on.data)}}else{Be?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,Se,ve,ce[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,me,Se,ve,ce[Re]);for(let _t=0;_t<tt.length;_t++){let At=tt[_t];Be?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,_t+1,0,0,Se,ve,At.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,_t+1,me,Se,ve,At.image[Re])}}}S(T)&&T.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),be.__version=re.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function ke(D,T,Z,he,re,be){let we=r.convert(Z.format,Z.colorSpace),oe=r.convert(Z.type),ue=w(Z.internalFormat,we,oe,Z.normalized,Z.colorSpace),_e=n.get(T),V=n.get(Z);if(V.__renderTarget=T,!_e.__hasExternalTextures){let ce=Math.max(1,T.width>>be),ie=Math.max(1,T.height>>be);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,be,ue,ce,ie,T.depth,0,we,oe,null):t.texImage2D(re,be,ue,ce,ie,0,we,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),Me(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,re,V.__webglTexture,0,ft(T)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,re,V.__webglTexture,be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(D,T,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,D),T.depthBuffer){let he=T.depthTexture,re=he&&he.isDepthTexture?he.type:null,be=b(T.stencilBuffer,re),we=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(T),be,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(T),be,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,be,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,D)}else{let he=T.textures;for(let re=0;re<he.length;re++){let be=he[re],we=r.convert(be.format,be.colorSpace),oe=r.convert(be.type),ue=w(be.internalFormat,we,oe,be.normalized,be.colorSpace);Me(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(T),ue,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(T),ue,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ue,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ke(D,T,Z){let he=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(T.depthTexture);re.__renderTarget=T;let be=he?T.depthTexture.image[0]:T.depthTexture.image;(!re.__webglTexture||be.width!==T.width||be.height!==T.height)&&(be.width=T.width,be.height=T.height,T.depthTexture.needsUpdate=!0),he?J(T.depthTexture,0):X(T.depthTexture,0);let we=re.__webglTexture,oe=ft(T),ue=he?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,_e=T.depthTexture.format===Zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Bi)Me(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,ue,we,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,_e,ue,we,0);else if(T.depthTexture.format===Zi)Me(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,ue,we,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,_e,ue,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ft(D){let T=n.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let he=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),he){let re=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,he.removeEventListener("dispose",re)};he.addEventListener("dispose",re),T.__depthDisposeCallback=re}T.__boundDepthTexture=he}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(Z)for(let he=0;he<6;he++)Ke(T.__webglFramebuffer[he],D,he);else D.texture.mipmaps.length>0?Ke(T.__webglFramebuffer[0],D,0):Ke(T.__webglFramebuffer,D,0);else if(Z){T.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[he]),T.__webglDepthbuffer[he]===void 0)T.__webglDepthbuffer[he]=i.createRenderbuffer(),Pt(T.__webglDepthbuffer[he],D,!1);else{let re=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=T.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,be)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Pt(T.__webglDepthbuffer,D,!1);else{let re=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(D,T,Z){let he=n.get(D);T!==void 0&&ke(he.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Ft(D)}function ht(D){let T=D.texture,Z=n.get(D),he=n.get(T);D.addEventListener("dispose",E),P(D);let re=D.textures,be=D.isWebGLCubeRenderTarget===!0,we=re.length>1;if(we||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=T.version,a.memory.textures++),be){Z.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(T.mipmaps.length>0){Z.__webglFramebuffer[oe]=[];for(let ue=0;ue<T.mipmaps.length;ue++)Z.__webglFramebuffer[oe][ue]=i.createFramebuffer()}else Z.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let oe=0;oe<T.mipmaps.length;oe++)Z.__webglFramebuffer[oe]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(we)for(let oe=0,ue=re.length;oe<ue;oe++){let _e=n.get(re[oe]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&Me(D)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let oe=0;oe<re.length;oe++){let ue=re[oe];Z.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[oe]);let _e=r.convert(ue.format,ue.colorSpace),V=r.convert(ue.type),ce=w(ue.internalFormat,_e,V,ue.normalized,ue.colorSpace,D.isXRRenderTarget===!0),ie=ft(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,ce,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,Z.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Pt(Z.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(be){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),le(i.TEXTURE_CUBE_MAP,T);for(let oe=0;oe<6;oe++)if(T.mipmaps.length>0)for(let ue=0;ue<T.mipmaps.length;ue++)ke(Z.__webglFramebuffer[oe][ue],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ue);else ke(Z.__webglFramebuffer[oe],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);S(T)?x(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(we){for(let oe=0,ue=re.length;oe<ue;oe++){let _e=re[oe],V=n.get(_e),ce=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ce=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,V.__webglTexture),le(ce,_e),ke(Z.__webglFramebuffer,D,_e,i.COLOR_ATTACHMENT0+oe,ce,0),S(_e)&&x(ce)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(oe=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,he.__webglTexture),le(oe,T),T.mipmaps.length>0)for(let ue=0;ue<T.mipmaps.length;ue++)ke(Z.__webglFramebuffer[ue],D,T,i.COLOR_ATTACHMENT0,oe,ue);else ke(Z.__webglFramebuffer,D,T,i.COLOR_ATTACHMENT0,oe,0);S(T)?x(oe):T.mipmaps.length>0&&i.texParameteri(oe,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Ft(D)}function K(D){let T=D.textures;for(let Z=0,he=T.length;Z<he;Z++){let re=T[Z];if(S(re)&&re.mipmapsAutoUpdate===!0){let be=_(D),we=n.get(re).__webglTexture;t.bindTexture(be,we),x(be),t.unbindTexture()}}}let Qt=[];function Mt(D){if(D.samples>0){if(Me(D)===!1){let T=D.textures,Z=D.width,he=D.height,re=i.COLOR_BUFFER_BIT,be=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(D),oe=T.length>1;if(oe)for(let _e=0;_e<T.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let _e=0;_e<T.length;_e++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[_e]);let V=n.get(T[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,Z,he,0,0,Z,he,re,i.NEAREST),c===!0&&(Qt.length=0,Qt.push(i.COLOR_ATTACHMENT0+_e),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Qt.push(be),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let _e=0;_e<T.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,we.__webglColorRenderbuffer[_e]);let V=n.get(T[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,V,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let T=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ft(D){return Math.min(s.maxSamples,D.samples)}function Me(D){let T=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Te(D){let T=a.render.frame;u.get(D)!==T&&(u.set(D,T),D.update())}function Ge(D,T){let Z=D.colorSpace,he=D.format,re=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==In&&Z!==$i&&(xt.getTransfer(Z)===Lt?(he!==ti||re!==kn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",Z)),T}function Ue(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=Q,this.resetTextureUnits=B,this.getTextureUnits=O,this.setTextureUnits=Y,this.setTexture2D=X,this.setTexture2DArray=$,this.setTexture3D=ee,this.setTextureCube=J,this.rebindTextures=mt,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=Me,this.dispose=F}function s_(i,e){function t(n,s=$i){let r,a=xt.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===lc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mu)return i.BYTE;if(n===Su)return i.SHORT;if(n===Ur)return i.UNSIGNED_SHORT;if(n===cc)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===fi)return i.HALF_FLOAT;if(n===Au)return i.ALPHA;if(n===Eu)return i.RGB;if(n===ti)return i.RGBA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===hc)return i.RED;if(n===dc)return i.RED_INTEGER;if(n===xs)return i.RG;if(n===fc)return i.RG_INTEGER;if(n===pc)return i.RGBA_INTEGER;if(n===Oa||n===Ba||n===ka||n===za)if(a===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mc||n===gc||n===bc||n===xc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vc||n===_c||n===yc||n===Mc||n===Sc||n===Ga||n===wc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vc||n===_c)return a===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Mc)return r.COMPRESSED_R11_EAC;if(n===Sc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ga)return r.COMPRESSED_RG11_EAC;if(n===wc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Tc||n===Ac||n===Ec||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Fc||n===Nc||n===Uc||n===Oc||n===Bc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ac)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ec)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ic)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bc)return a===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kc||n===zc||n===Gc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===kc)return a===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vc||n===Hc||n===Va||n===Wc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var r_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a_=`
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

}`,Yu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Sa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ot({vertexShader:r_,fragmentShader:a_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new Ot(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zu=class extends xi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,g=null,y=typeof XRWebGLBinding<"u",m=new Yu,p={},v=t.getContextAttributes(),S=null,x=null,_=[],w=[],b=new at,M=null,P=null,I=new cn;I.viewport=new Ut;let A=new cn;A.viewport=new Ut;let E=[I,A],N=new nc,C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let X=_[z];return X===void 0&&(X=new Tr,_[z]=X),X.getTargetRaySpace()},this.getControllerGrip=function(z){let X=_[z];return X===void 0&&(X=new Tr,_[z]=X),X.getGripSpace()},this.getHand=function(z){let X=_[z];return X===void 0&&(X=new Tr,_[z]=X),X.getHandSpace()};function H(z){let X=w.indexOf(z.inputSource);if(X===-1)return;let $=_[X];$!==void 0&&($.update(z.inputSource,z.frame,l||a),$.dispatchEvent({type:z.type,data:z.inputSource}))}function W(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",j);for(let z=0;z<_.length;z++){let X=w[z];X!==null&&(w[z]=null,_[z].disconnect(X))}C=null,F=null,m.reset();for(let z in p)delete p[z];if(e.setRenderTarget(S),f=null,h=null,d=null,s=null,x=null,Q.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(b.width,b.height,!1),P!==null){let z=P.camera;z.fov=P.fov,z.zoom=P.zoom,z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",W),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(b),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,ee=null,J=null;v.depth&&(J=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=v.stencil?Zi:Bi,ee=v.stencil?Xs:di);let ne={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ne),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new Wn(h.textureWidth,h.textureHeight,{format:ti,type:kn,depthTexture:new zi(h.textureWidth,h.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let $={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,$),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Wn(f.framebufferWidth,f.framebufferHeight,{format:ti,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Q.setContext(s),Q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(z){for(let X=0;X<z.removed.length;X++){let $=z.removed[X],ee=w.indexOf($);ee>=0&&(w[ee]=null,_[ee].disconnect($))}for(let X=0;X<z.added.length;X++){let $=z.added[X],ee=w.indexOf($);if(ee===-1){for(let ne=0;ne<_.length;ne++)if(ne>=w.length){w.push($),ee=ne;break}else if(w[ne]===null){w[ne]=$,ee=ne;break}if(ee===-1)break}let J=_[ee];J&&J.connect($)}}function k(z,X){X===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(X.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let X=z.near,$=z.far;m.texture!==null&&(m.depthNear>0&&(X=m.depthNear),m.depthFar>0&&($=m.depthFar)),N.near=A.near=I.near=X,N.far=A.far=I.far=$,(C!==N.near||F!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),C=N.near,F=N.far),N.layers.mask=z.layers.mask|6,I.layers.mask=N.layers.mask&-5,A.layers.mask=N.layers.mask&-3;let ee=z.parent,J=N.cameras;k(N,ee);for(let ne=0;ne<J.length;ne++)k(J[ne],ee);N.projectionMatrix.copy(I.projectionMatrix),N.projectionMatrixInverse.copy(I.projectionMatrixInverse),P===null&&z.isPerspectiveCamera&&(P={camera:z,fov:z.fov,zoom:z.zoom}),B(z,N,ee)};function B(z,X,$){$===null?z.matrix.copy(X.matrixWorld):(z.matrix.copy($.matrixWorld),z.matrix.invert(),z.matrix.multiply(X.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(X.projectionMatrix),z.projectionMatrixInverse.copy(X.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Us*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(z){c=z,h!==null&&(h.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(z){return p[z]};let O=null;function Y(z,X){if(u=X.getViewerPose(l||a),g=X,u!==null){let $=u.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let ee=!1;$.length!==N.cameras.length&&(N.cameras.length=0,ee=!0);for(let ge=0;ge<$.length;ge++){let le=$[ge],xe=null;if(f!==null)xe=f.getViewport(le);else{let Qe=d.getViewSubImage(h,le);xe=Qe.viewport,ge===0&&(e.setRenderTargetTextures(x,Qe.colorTexture,Qe.depthStencilTexture),e.setRenderTarget(x))}let ye=E[ge];ye===void 0&&(ye=new cn,ye.layers.enable(ge),ye.viewport=new Ut,E[ge]=ye),ye.matrix.fromArray(le.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(le.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(xe.x,xe.y,xe.width,xe.height),ge===0&&(N.matrix.copy(ye.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ee===!0&&N.cameras.push(ye)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let ge=d.getDepthInformation($[0]);ge&&ge.isValid&&ge.texture&&m.init(ge,s.renderState)}if(J&&J.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let ge=0;ge<$.length;ge++){let le=$[ge].camera;if(le){let xe=p[le];xe||(xe=new Sa,p[le]=xe);let ye=d.getCameraImage(le);xe.sourceTexture=ye}}}}for(let $=0;$<_.length;$++){let ee=w[$],J=_[$];ee!==null&&J!==void 0&&J.update(ee,X,l||a)}O&&O(z,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),g=null}let Q=new Jf;Q.setAnimationLoop(Y),this.setAnimationLoop=function(z){O=z},this.dispose=function(){}}},o_=new Ve,rp=new ct;rp.set(-1,0,0,0,1,0,0,0,1);function c_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Bu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,S,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,v,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Wt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Wt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),S=v.envMap,x=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(o_.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(rp),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Wt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function l_(i,e,t,n){let s={},r={};function a(v,S){let x=S.program;n.uniformBlockBinding(v,x,s[v.id])}function o(v,S){let x=s[v.id];x===void 0&&(g(v),x=c(v),s[v.id]=x,v.addEventListener("dispose",m));let _=S.program;n.updateUBOMapping(v,_);let w=e.render.frame;r[v.id]!==w&&(l(v),r[v.id]=w)}function c(v){let S=i.createBuffer(),x=v.__size,_=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,x,_),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(v){let S=s[v.id],x=v.uniforms,_=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,b=x.length;w<b;w++){let M=x[w];if(Array.isArray(M))for(let P=0,I=M.length;P<I;P++)u(M[P],w,P,_);else u(M,w,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,S,x,_){if(h(v,S,x,_)===!0){let w=v.__offset,b=v.value;if(Array.isArray(b)){let M=0;for(let P=0;P<b.length;P++){let I=b[P],A=y(I,!0);d(I,v.__data,M),M+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function d(v,S,x){typeof v=="number"||typeof v=="boolean"?S[x]=v:v.isMatrix3?(S[x]=v.elements[0],S[x+1]=v.elements[1],S[x+2]=v.elements[2],S[x+3]=0,S[x+4]=v.elements[3],S[x+5]=v.elements[4],S[x+6]=v.elements[5],S[x+7]=0,S[x+8]=v.elements[6],S[x+9]=v.elements[7],S[x+10]=v.elements[8],S[x+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-x),x):v.toArray(S,x)}function h(v,S,x,_){let w=v.value,b=S+"_"+x;if(Array.isArray(w)){_[b]===void 0&&(_[b]=[]);let M=_[b],P=!1;for(let I=0;I<w.length;I++)f(w[I],M,I)===!0&&(P=!0);return P}return f(w,_,b)}function f(v,S,x){if(S[x]===void 0)return typeof v=="number"||typeof v=="boolean"?S[x]=v:ArrayBuffer.isView(v)?S[x]=v.slice():S[x]=v.clone(),!0;{let _=S[x];if(typeof v=="number"||typeof v=="boolean"){if(_!==v)return S[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(_.equals(v)===!1)return _.copy(v),!0}}return!1}function g(v){let S=v.uniforms,x=0,_=16;for(let b=0,M=S.length;b<M;b++){let P=Array.isArray(S[b])?S[b]:[S[b]];for(let I=0,A=P.length;I<A;I++){let E=P[I],N=Array.isArray(E.value)?E.value:[E.value],C=Array.isArray(S[b])||Array.isArray(E.value),F=x;for(let W=0,j=N.length;W<j;W++){let k=N[W],B=y(k,C),O=x%_,Y=O%B.boundary,Q=O+Y;x+=Y,Q!==0&&_-Q<B.storage&&(x+=_-Q),W===0&&(F=x),x+=B.storage}let H=E.type==="int"?Int32Array:E.type==="uint"?Uint32Array:Float32Array;E.__data=new H((x-F)/Float32Array.BYTES_PER_ELEMENT),E.__offset=F}}let w=x%_;return w>0&&(x+=_-w),v.__size=x,v.__cache={},this}function y(v,S){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(v){let S=v.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var u_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function h_(){return Ti===null&&(Ti=new fs(u_,16,16,xs,fi),Ti.name="DFG_LUT",Ti.minFilter=Zt,Ti.magFilter=Zt,Ti.wrapS=$n,Ti.wrapT=$n,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var Zc=class{constructor(e={}){let{canvas:t=_f(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=kn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=f,m=new Set([pc,fc,dc]),p=new Set([kn,di,Ur,Xs,lc,uc]),v=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},_=null,w=null,b=[],M=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,A=!1,E=null,N=null,C=null,F=null;this._outputColorSpace=Rt;let H=0,W=0,j=null,k=-1,B=null,O=new Ut,Y=new Ut,Q=null,z=new Ie(0),X=0,$=t.width,ee=t.height,J=1,ne=null,Ce=null,ge=new Ut(0,0,$,ee),le=new Ut(0,0,$,ee),xe=!1,ye=new ps,Qe=new Ho,Fe=!1,Xe=!1,ke=new Ve,Pt=new G,Ke=new Ut,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function ht(){return j===null?J:1}let K=n;function Qt(R,q){return t.getContext(R,q)}let Mt,ft,Me,Te,Ge,Ue,D,T,Z,he,re,be,we,oe,ue,_e,V,ce,ie,Se,ve,me,Be;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",Re,!1),K===null){let q="webgl2";if(K=Qt(q,R),K===null)throw Qt(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(R){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),rt("WebGLRenderer: "+R.message),R}function it(){Mt=new Mx(K),Mt.init(),ve=new s_(K,Mt),ft=new hx(K,Mt,e,ve),Me=new n_(K,Mt),ft.reversedDepthBuffer&&h&&Me.buffers.depth.setReversed(!0),N=K.createFramebuffer(),C=K.createFramebuffer(),F=K.createFramebuffer(),Te=new Tx(K),Ge=new Vv,Ue=new i_(K,Mt,Me,Ge,ft,ve,Te),D=new yx(I),T=new Eg(K),me=new lx(K,T),Z=new Sx(K,T,Te,me),he=new Ex(K,Z,T,me,Te),ce=new Ax(K,ft,Ue),ue=new dx(Ge),re=new Gv(I,D,Mt,ft,me,ue),be=new c_(I,Ge),we=new Wv,oe=new Yv(Mt),V=new cx(I,D,Me,he,g,c),_e=new t_(I,he,ft),Be=new l_(K,Te,ft,Me),ie=new ux(K,Mt,Te),Se=new wx(K,Mt,Te),Te.programs=re.programs,I.capabilities=ft,I.extensions=Mt,I.properties=Ge,I.renderLists=we,I.shadowMap=_e,I.state=Me,I.info=Te}y!==kn&&(P=new Cx(y,t.width,t.height,o,s,r));let pe=new Zu(I,K);this.xr=pe,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let R=Mt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Mt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(R){R!==void 0&&(J=R,this.setSize($,ee,!1))},this.getSize=function(R){return R.set($,ee)},this.setSize=function(R,q,te=!0){if(pe.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}$=R,ee=q,t.width=Math.floor(R*J),t.height=Math.floor(q*J),te===!0&&(t.style.width=R+"px",t.style.height=q+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set($*J,ee*J).floor()},this.setDrawingBufferSize=function(R,q,te){$=R,ee=q,J=te,t.width=Math.floor(R*te),t.height=Math.floor(q*te),this.setViewport(0,0,R,q)},this.setEffects=function(R){if(y===kn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let q=0;q<R.length;q++)if(R[q].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(O)},this.getViewport=function(R){return R.copy(ge)},this.setViewport=function(R,q,te,L){R.isVector4?ge.set(R.x,R.y,R.z,R.w):ge.set(R,q,te,L),Me.viewport(O.copy(ge).multiplyScalar(ht()).round())},this.getScissor=function(R){return R.copy(le)},this.setScissor=function(R,q,te,L){R.isVector4?le.set(R.x,R.y,R.z,R.w):le.set(R,q,te,L),Me.scissor(Y.copy(le).multiplyScalar(ht()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(R){Me.setScissorTest(xe=R)},this.setOpaqueSort=function(R){ne=R},this.setTransparentSort=function(R){Ce=R},this.getClearColor=function(R){return R.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(R=!0,q=!0,te=!0){let L=0;if(R){let U=!1;if(j!==null){let se=j.texture.format;U=m.has(se)}if(U){let se=j.texture.type,fe=p.has(se),ae=V.getClearColor(),de=V.getClearAlpha(),Le=ae.r,$e=ae.g,ut=ae.b;fe?(v[0]=Le,v[1]=$e,v[2]=ut,v[3]=de,K.clearBufferuiv(K.COLOR,0,v)):(S[0]=Le,S[1]=$e,S[2]=ut,S[3]=de,K.clearBufferiv(K.COLOR,0,S))}else L|=K.COLOR_BUFFER_BIT}q&&(L|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(L|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L!==0&&K.clear(L)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),E=R},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),V.dispose(),we.dispose(),oe.dispose(),Ue.dispose(),Ge.dispose(),D.dispose(),he.dispose(),Z.dispose(),me.dispose(),Be.dispose(),re.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",qe),pe.removeEventListener("sessionend",Ze),Nt.stop()};function He(R){R.preventDefault(),pa("WebGLRenderer: Context Lost."),A=!0}function tt(){pa("WebGLRenderer: Context Restored."),A=!1;let R=Te.autoReset,q=_e.enabled,te=_e.autoUpdate,L=_e.needsUpdate,U=_e.type;it(),Te.autoReset=R,_e.enabled=q,_e.autoUpdate=te,_e.needsUpdate=L,_e.type=U}function Re(R){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function _t(R){let q=R.target;q.removeEventListener("dispose",_t),At(q)}function At(R){on(R),Ge.remove(R)}function on(R){let q=Ge.get(R).programs;q!==void 0&&(q.forEach(function(te){re.releaseProgram(te)}),R.isShaderMaterial&&re.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,te,L,U,se){q===null&&(q=Ft);let fe=U.isMesh&&U.matrixWorld.determinantAffine()<0,ae=As(R,q,te,L,U);Me.setMaterial(L,fe);let de=te.index,Le=1;if(L.wireframe===!0){if(de=Z.getWireframeAttribute(te),de===void 0)return;Le=2}let $e=te.drawRange,ut=te.attributes.position,Pe=$e.start*Le,st=($e.start+$e.count)*Le;se!==null&&(Pe=Math.max(Pe,se.start*Le),st=Math.min(st,(se.start+se.count)*Le)),de!==null?(Pe=Math.max(Pe,0),st=Math.min(st,de.count)):ut!=null&&(Pe=Math.max(Pe,0),st=Math.min(st,ut.count));let Jt=st-Pe;if(Jt<0||Jt===1/0)return;me.setup(U,L,ae,te,de);let Vt,Bt=ie;if(de!==null&&(Vt=T.get(de),Bt=Se,Bt.setIndex(Vt)),U.isMesh)L.wireframe===!0?(Me.setLineWidth(L.wireframeLinewidth*ht()),Bt.setMode(K.LINES)):Bt.setMode(K.TRIANGLES);else if(U.isLine){let yn=L.linewidth;yn===void 0&&(yn=1),Me.setLineWidth(yn*ht()),U.isLineSegments?Bt.setMode(K.LINES):U.isLineLoop?Bt.setMode(K.LINE_LOOP):Bt.setMode(K.LINE_STRIP)}else U.isPoints?Bt.setMode(K.POINTS):U.isSprite&&Bt.setMode(K.TRIANGLES);if(U.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))Bt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let yn=U._multiDrawStarts,ze=U._multiDrawCounts,Rn=U._multiDrawCount,Et=de?T.get(de).bytesPerElement:1,Es=Ge.get(L).currentProgram.getUniforms();for(let Mn=0;Mn<Rn;Mn++)Es.setValue(K,"_gl_DrawID",Mn),Bt.render(yn[Mn]/Et,ze[Mn])}else if(U.isInstancedMesh)Bt.renderInstances(Pe,Jt,U.count);else if(te.isInstancedBufferGeometry){let yn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,ze=Math.min(te.instanceCount,yn);Bt.renderInstances(Pe,Jt,ze)}else Bt.render(Pe,Jt)};function Jn(R,q,te,L){E!==null&&R.isNodeMaterial&&E.setObject(L,R),Fe===!0&&ue.setState(R,te,!1),R.transparent===!0&&R.side===lt&&R.forceSinglePass===!1?(R.side=Wt,R.needsUpdate=!0,Yn(R,q,L),R.side=ei,R.needsUpdate=!0,Yn(R,q,L),R.side=lt):Yn(R,q,L)}this.compile=function(R,q,te=null){te===null&&(te=R),E!==null&&E.renderStart(R,q,te),w=oe.get(te),w.init(q),M.push(w),te.traverseVisible(function(U){U.isLight&&U.layers.test(q.layers)&&(w.pushLight(U),U.castShadow&&w.pushShadow(U))}),R!==te&&R.traverseVisible(function(U){U.isLight&&U.layers.test(q.layers)&&(w.pushLight(U),U.castShadow&&w.pushShadow(U))}),w.setupLights(),E!==null&&E.updateLights(w.state.lightsArray),Xe=this.localClippingEnabled,Fe=ue.init(this.clippingPlanes,Xe),Fe===!0&&ue.setGlobalState(this.clippingPlanes,q),E!==null&&_e.render(w.state.shadowsArray,te,q);let L=new Set;return R.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let se=U.material;if(se)if(Array.isArray(se))for(let fe=0;fe<se.length;fe++){let ae=se[fe];Jn(ae,te,q,U),L.add(ae)}else Jn(se,te,q,U),L.add(se)}),w=M.pop(),E!==null&&E.renderEnd(),L},this.compileAsync=function(R,q,te=null){let L=this.compile(R,q,te);return new Promise(U=>{function se(){if(L.forEach(function(fe){let de=Ge.get(fe).currentProgram;(de===void 0||de.isReady())&&L.delete(fe)}),L.size===0){U(R);return}setTimeout(se,10)}Mt.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let Ee=null;function We(R){Ee&&Ee(R)}function qe(){Nt.stop()}function Ze(){Nt.start()}let Nt=new Jf;Nt.setAnimationLoop(We),typeof self<"u"&&Nt.setContext(self),this.setAnimationLoop=function(R){Ee=R,pe.setAnimationLoop(R),R===null?Nt.stop():Nt.start()},pe.addEventListener("sessionstart",qe),pe.addEventListener("sessionend",Ze),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;E!==null&&E.renderStart(R,q);let te=pe.enabled===!0&&pe.isPresenting===!0,L=P!==null&&(j===null||te)&&P.begin(I,j);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(q),q=pe.getCamera()),R.isScene===!0&&R.onBeforeRender(I,R,q,j),w=oe.get(R,M.length),w.init(q),w.state.textureUnits=Ue.getTextureUnits(),M.push(w),ke.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Qe.setFromArrayCamera(q):ye.setFromProjectionMatrix(ke,Qn,q.reversedDepth),Xe=this.localClippingEnabled,Fe=ue.init(this.clippingPlanes,Xe),_=we.get(R,b.length),_.init(),b.push(_),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let fe=I.xr.getDepthSensingMesh();fe!==null&&je(fe,q,-1/0,I.sortObjects)}je(R,q,0,I.sortObjects),_.finish(),E!==null&&E.updateLights(w.state.lightsArray),I.sortObjects===!0&&_.sort(ne,Ce),mt=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,mt&&V.addToRenderList(_,R),this.info.autoReset===!0&&this.info.reset(),Fe===!0&&ue.beginShadows();let U=w.state.shadowsArray;if(_e.render(U,R,q),Fe===!0&&ue.endShadows(),(L&&P.hasRenderPass())===!1){let fe=_.opaque,ae=_.transmissive;if(w.setupLights(),q.isArrayCamera){let de=q.cameras;if(ae.length>0)for(let Le=0,$e=de.length;Le<$e;Le++){let ut=de[Le];mn(fe,ae,R,ut)}mt&&V.render(R);for(let Le=0,$e=de.length;Le<$e;Le++){let ut=de[Le];It(_,R,ut,ut.viewport)}}else ae.length>0&&mn(fe,ae,R,q),mt&&V.render(R),It(_,R,q)}j!==null&&W===0&&(Ue.updateMultisampleRenderTarget(j),Ue.updateRenderTargetMipmap(j)),L&&P.end(I),R.isScene===!0&&R.onAfterRender(I,R,q),me.resetDefaultState(),k=-1,B=null,M.pop(),M.length>0?(w=M[M.length-1],Ue.setTextureUnits(w.state.textureUnits),Fe===!0&&ue.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,b.pop(),b.length>0?_=b[b.length-1]:_=null,E!==null&&E.renderEnd()};function je(R,q,te,L){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)te=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){let fe=q.isArrayCamera?Qe:ye;if(!R.frustumCulled||R.intersectsFrustum(fe)){L&&Ke.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ke);let ae=he.update(R),de=R.material;de.visible&&_.push(R,ae,de,te,Ke.z,null,q)}}else if(R.isMesh||R.isLine||R.isPoints){let fe=q.isArrayCamera?Qe:ye;if(!R.frustumCulled||R.intersectsFrustum(fe)){let ae=he.update(R),de=R.material;if(L&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ke.copy(R.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),Ke.copy(ae.boundingSphere.center)),Ke.applyMatrix4(R.matrixWorld).applyMatrix4(ke)),Array.isArray(de)){let Le=ae.groups;for(let $e=0,ut=Le.length;$e<ut;$e++){let Pe=Le[$e],st=de[Pe.materialIndex];st&&st.visible&&_.push(R,ae,st,te,Ke.z,Pe,q)}}else de.visible&&_.push(R,ae,de,te,Ke.z,null,q)}}}let se=R.children;for(let fe=0,ae=se.length;fe<ae;fe++)je(se[fe],q,te,L)}function It(R,q,te,L){let{opaque:U,transmissive:se,transparent:fe}=R;w.setupLightsView(te),Fe===!0&&ue.setGlobalState(I.clippingPlanes,te),L&&Me.viewport(O.copy(L)),U.length>0&&Xt(U,q,te),se.length>0&&Xt(se,q,te),fe.length>0&&Xt(fe,q,te),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function mn(R,q,te,L){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[L.id]===void 0){let Pe=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[L.id]=new Wn(1,1,{generateMipmaps:!0,type:Pe?fi:kn,minFilter:Bn,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let se=w.state.transmissionRenderTarget[L.id],fe=L.viewport||O;se.setSize(fe.z*I.transmissionResolutionScale,fe.w*I.transmissionResolutionScale);let ae=I.getRenderTarget(),de=I.getActiveCubeFace(),Le=I.getActiveMipmapLevel();I.setRenderTarget(se),I.getClearColor(z),X=I.getClearAlpha(),X<1&&I.setClearColor(16777215,.5),I.clear(),mt&&V.render(te);let $e=I.toneMapping;I.toneMapping=Si;let ut=L.viewport;if(L.viewport!==void 0&&(L.viewport=void 0),w.setupLightsView(L),Fe===!0&&ue.setGlobalState(I.clippingPlanes,L),Xt(R,te,L),Ue.updateMultisampleRenderTarget(se),Ue.updateRenderTargetMipmap(se),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let st=0,Jt=q.length;st<Jt;st++){let Vt=q[st],{object:Bt,geometry:yn,material:ze,group:Rn}=Vt;if(ze.side===lt&&Bt.layers.test(L.layers)){let Et=ze.side;ze.side=Wt,ze.needsUpdate=!0,en(Bt,te,L,yn,ze,Rn),ze.side=Et,ze.needsUpdate=!0,Pe=!0}}Pe===!0&&(Ue.updateMultisampleRenderTarget(se),Ue.updateRenderTargetMipmap(se))}I.setRenderTarget(ae,de,Le),I.setClearColor(z,X),ut!==void 0&&(L.viewport=ut),I.toneMapping=$e}function Xt(R,q,te){let L=q.isScene===!0?q.overrideMaterial:null;for(let U=0,se=R.length;U<se;U++){let fe=R[U],{object:ae,geometry:de,group:Le}=fe,$e=fe.material;$e.allowOverride===!0&&L!==null&&($e=L),ae.layers.test(te.layers)&&en(ae,q,te,de,$e,Le)}}function en(R,q,te,L,U,se){E!==null&&U.isNodeMaterial&&E.setObject(R,U),R.onBeforeRender(I,q,te,L,U,se),R.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),U.onBeforeRender(I,q,te,L,R,se),U.transparent===!0&&U.side===lt&&U.forceSinglePass===!1?(U.side=Wt,U.needsUpdate=!0,I.renderBufferDirect(te,q,L,U,R,se),U.side=ei,U.needsUpdate=!0,I.renderBufferDirect(te,q,L,U,R,se),U.side=lt):I.renderBufferDirect(te,q,L,U,R,se),R.onAfterRender(I,q,te,L,U,se)}function zn(R){let q=0;for(let te of R)te.texture!==null&&q++;return q}function Yn(R,q,te){q.isScene!==!0&&(q=Ft);let L=Ge.get(R),U=w.state.lights,se=w.state.shadowsArray,fe=U.state.version,ae=re.getParameters(R,U.state,se,q,te,w.state.lightProbeGridArray),de=re.getProgramCacheKey(ae),Le=L.programs;L.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?q.environment:null,L.fog=q.fog;let $e=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;L.envMap=D.get(R.envMap||L.environment,$e),L.envMapRotation=L.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,Le===void 0&&(R.addEventListener("dispose",_t),Le=new Map,L.programs=Le,L.programVariants=new Map);let ut=Le.get(de);if(ut!==void 0){if(L.currentProgram===ut&&L.lightsStateVersion===fe)return tn(R,ae),ut}else ae.uniforms=re.getUniforms(R),E!==null&&R.isNodeMaterial&&E.build(R,te,ae),R.onBeforeCompile(ae,I),ut=re.acquireProgram(ae,de),Le.set(de,ut),L.uniforms=ae.uniforms;let Pe=L.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Pe.clippingPlanes=ue.uniform),tn(R,ae),L.needsLights=Al(R),L.lightsStateVersion=fe,L.needsLights&&(Pe.ambientLightColor.value=U.state.ambient,Pe.lightProbe.value=U.state.probe,Pe.sunLights.value=U.state.sun,Pe.sunLightShadows.value=U.state.sunShadow,Pe.directionalLights.value=U.state.directional,Pe.directionalLightShadows.value=U.state.directionalShadow,Pe.spotLights.value=U.state.spot,Pe.spotLightShadows.value=U.state.spotShadow,Pe.rectAreaLights.value=U.state.rectArea,Pe.ltc_1.value=U.state.rectAreaLTC1,Pe.ltc_2.value=U.state.rectAreaLTC2,Pe.pointLights.value=U.state.point,Pe.pointLightShadows.value=U.state.pointShadow,Pe.hemisphereLights.value=U.state.hemi,Pe.sunShadowMatrix.value=U.state.sunShadowMatrix,Pe.sunShadowCascade.value=U.state.sunShadowCascade,Pe.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Pe.spotLightMatrix.value=U.state.spotLightMatrix,Pe.spotLightMap.value=U.state.spotLightMap,Pe.pointShadowMatrix.value=U.state.pointShadowMatrix),L.numLightProbeGrids=zn(w.state.lightProbeGridArray),L.currentProgram=ut,L.uniformsList=null,ut}function Gn(R,q,te,L,U){let se=Ge.get(R),fe=se.currentProgram.id+","+L+","+U,ae=se.programVariants.get(fe);return ae===void 0?(ae=Yn(R,q,te),se.programVariants.set(fe,ae)):(se.currentProgram=ae,se.uniformsList=null,se.outputColorSpace=L,se.toneMapping=U),ae}function ea(R){if(R.uniformsList===null){let q=R.currentProgram.getUniforms();R.uniformsList=Br.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function tn(R,q){let te=Ge.get(R);te.outputColorSpace=q.outputColorSpace,te.batching=q.batching,te.batchingColor=q.batchingColor,te.instancing=q.instancing,te.instancingColor=q.instancingColor,te.instancingMorph=q.instancingMorph,te.skinning=q.skinning,te.morphTargets=q.morphTargets,te.morphNormals=q.morphNormals,te.morphColors=q.morphColors,te.morphTargetsCount=q.morphTargetsCount,te.numClippingPlanes=q.numClippingPlanes,te.numIntersection=q.numClipIntersection,te.vertexAlphas=q.vertexAlphas,te.vertexTangents=q.vertexTangents,te.toneMapping=q.toneMapping}function As(R,q,te,L,U){q.isScene!==!0&&(q=Ft),Ue.resetTextureUnits();let se=q.fog,fe=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?q.environment:null,ae=j===null?I.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:xt.workingColorSpace,de=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap,Le=D.get(L.envMap||fe,de),$e=L.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,ut=!!te.attributes.tangent&&(!!L.normalMap||L.anisotropy>0),Pe=!!te.morphAttributes.position,st=!!te.morphAttributes.normal,Jt=!!te.morphAttributes.color,Vt=Si;L.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Vt=I.toneMapping);let Bt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,yn=Bt!==void 0?Bt.length:0,ze=Ge.get(L),Rn=w.state.lights;if(Fe===!0&&(Xe===!0||R!==B)){let jt=R===B&&L.id===k;ue.setState(L,R,jt)}let Et=!1,Es=!1;L.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==Rn.state.version||U.isBatchedMesh&&ze.batching===!1||!U.isBatchedMesh&&ze.batching===!0||U.isBatchedMesh&&ze.batchingColor===!0&&U._colorsTexture===null||U.isBatchedMesh&&ze.batchingColor===!1&&U._colorsTexture!==null||U.isInstancedMesh&&ze.instancing===!1||!U.isInstancedMesh&&ze.instancing===!0||U.isSkinnedMesh&&ze.skinning===!1||!U.isSkinnedMesh&&ze.skinning===!0||U.isInstancedMesh&&ze.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&ze.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&ze.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&ze.instancingMorph===!1&&U.morphTexture!==null||ze.envMap!==Le||L.fog===!0&&ze.fog!==se||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ue.numPlanes||ze.numIntersection!==ue.numIntersection)||ze.vertexAlphas!==$e||ze.vertexTangents!==ut||ze.morphTargets!==Pe||ze.morphNormals!==st||ze.morphColors!==Jt||ze.morphTargetsCount!==yn||ze.numLightProbeGrids!==zn(w.state.lightProbeGridArray)?Et=!0:(ze.outputColorSpace!==ae||ze.toneMapping!==Vt)&&(Es=!0):(Et=!0,ze.__version=L.version);let Mn=ze.currentProgram;(Et===!0||Es===!0)&&(Mn=Es===!0?Gn(L,q,U,ae,Vt):Yn(L,q,U),E&&L.isNodeMaterial&&E.onUpdateProgram(L,Mn,ze));let so=!1,ss=!1,Rs=!1,wt=Mn.getUniforms(),xn=ze.uniforms;if(Me.useProgram(Mn.program)&&(so=!0,ss=!0,Rs=!0),L.id!==k&&(k=L.id,ss=!0),so||B!==R){Me.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),wt.setValue(K,"projectionMatrix",R.projectionMatrix),wt.setValue(K,"viewMatrix",R.matrixWorldInverse);let gn=wt.map.cameraPosition;gn!==void 0&&gn.setValue(K,Pt.setFromMatrixPosition(R.matrixWorld)),ft.logarithmicDepthBuffer&&wt.setValue(K,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(L.isMeshPhongMaterial||L.isMeshToonMaterial||L.isMeshLambertMaterial||L.isMeshBasicMaterial||L.isMeshStandardMaterial||L.isShaderMaterial)&&wt.setValue(K,"isOrthographic",R.isOrthographicCamera===!0),B!==R&&(B=R,ss=!0,Rs=!0)}if(ze.needsLights&&(Rn.state.sunShadowMap.length>0&&wt.setValue(K,"sunShadowMap",Rn.state.sunShadowMap,Ue),Rn.state.directionalShadowMap.length>0&&wt.setValue(K,"directionalShadowMap",Rn.state.directionalShadowMap,Ue),Rn.state.spotShadowMap.length>0&&wt.setValue(K,"spotShadowMap",Rn.state.spotShadowMap,Ue),Rn.state.pointShadowMap.length>0&&wt.setValue(K,"pointShadowMap",Rn.state.pointShadowMap,Ue)),U.isSkinnedMesh){wt.setOptional(K,U,"bindMatrix"),wt.setOptional(K,U,"bindMatrixInverse");let jt=U.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),wt.setValue(K,"boneTexture",jt.boneTexture,Ue))}U.isBatchedMesh&&(wt.setOptional(K,U,"batchingTexture"),wt.setValue(K,"batchingTexture",U._matricesTexture,Ue),wt.setOptional(K,U,"batchingIdTexture"),wt.setValue(K,"batchingIdTexture",U._indirectTexture,Ue),wt.setOptional(K,U,"batchingColorTexture"),U._colorsTexture!==null&&wt.setValue(K,"batchingColorTexture",U._colorsTexture,Ue));let si=te.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&ce.update(U,te,Mn),(ss||ze.receiveShadow!==U.receiveShadow)&&(ze.receiveShadow=U.receiveShadow,wt.setValue(K,"receiveShadow",U.receiveShadow)),(L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial)&&L.envMap===null&&q.environment!==null&&(xn.envMapIntensity.value=q.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=h_()),ss){if(wt.setValue(K,"toneMappingExposure",I.toneMappingExposure),ze.needsLights&&nr(xn,Rs),se&&L.fog===!0&&be.refreshFogUniforms(xn,se),be.refreshMaterialUniforms(xn,L,J,ee,w.state.transmissionRenderTarget[R.id]),ze.needsLights&&ze.numLightProbeGrids>0){let jt=x,gn=0;for(let Pi of w.state.lightProbeGridArray)Pi.texture!==null&&(jt.textures[gn]=Pi.texture,jt.min[gn]=Pi.boundingBox.min,jt.max[gn]=Pi.boundingBox.max,jt.resolution[gn]=Pi.resolution,gn++);for(let Pi in jt)jt[Pi].length=gn;xn.probesSH.value=jt.textures,xn.probesMin.value=jt.min,xn.probesMax.value=jt.max,xn.probesResolution.value=jt.resolution}Br.upload(K,ea(ze),xn,Ue)}if(L.isShaderMaterial&&L.uniformsNeedUpdate===!0&&(Br.upload(K,ea(ze),xn,Ue),L.uniformsNeedUpdate=!1),L.isSpriteMaterial&&wt.setValue(K,"center",U.center),wt.setValue(K,"modelViewMatrix",U.modelViewMatrix),wt.setValue(K,"normalMatrix",U.normalMatrix),wt.setValue(K,"modelMatrix",U.matrixWorld),L.uniformsGroups!==void 0){let jt=L.uniformsGroups;for(let gn=0,Pi=jt.length;gn<Pi;gn++){let ed=jt[gn];Be.update(ed,Mn),Be.bind(ed,Mn)}}return Mn}function nr(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.sunLights.needsUpdate=q,R.sunLightShadows.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function Al(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(R,q,te){let L=Ge.get(R);L.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,L.__autoAllocateDepthBuffer===!1&&(L.__useRenderToTexture=!1),Ge.get(R.texture).__webglTexture=q,Ge.get(R.depthTexture).__webglTexture=L.__autoAllocateDepthBuffer?void 0:te,L.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,q){let te=Ge.get(R);te.__webglFramebuffer=q,te.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(R,q=0,te=0){j=R,H=q,W=te;let L=null,U=!1,se=!1;if(R){let ae=Ge.get(R);if(ae.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(K.FRAMEBUFFER,ae.__webglFramebuffer),O.copy(R.viewport),Y.copy(R.scissor),Q=R.scissorTest,Me.viewport(O),Me.scissor(Y),Me.setScissorTest(Q),k=-1;return}else if(ae.__webglFramebuffer===void 0)Ue.setupRenderTarget(R);else if(ae.__hasExternalTextures)Ue.rebindTextures(R,Ge.get(R.texture).__webglTexture,Ge.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let $e=R.depthTexture;if(ae.__boundDepthTexture!==$e){if($e!==null&&Ge.has($e)&&(R.width!==$e.image.width||R.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(R)}}let de=R.texture;(de.isData3DTexture||de.isDataArrayTexture||de.isCompressedArrayTexture)&&(se=!0);let Le=Ge.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Le[q])?L=Le[q][te]:L=Le[q],U=!0):R.samples>0&&Ue.useMultisampledRTT(R)===!1?L=Ge.get(R).__webglMultisampledFramebuffer:Array.isArray(Le)?L=Le[te]:L=Le,O.copy(R.viewport),Y.copy(R.scissor),Q=R.scissorTest}else O.copy(ge).multiplyScalar(J).floor(),Y.copy(le).multiplyScalar(J).floor(),Q=xe;if(te!==0&&(L=N),Me.bindFramebuffer(K.FRAMEBUFFER,L)&&Me.drawBuffers(R,L),Me.viewport(O),Me.scissor(Y),Me.setScissorTest(Q),U){let ae=Ge.get(R.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+q,ae.__webglTexture,te)}else if(se){let ae=q;for(let de=0;de<R.textures.length;de++){let Le=Ge.get(R.textures[de]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+de,Le.__webglTexture,te,ae)}}else if(R!==null&&te!==0){let ae=Ge.get(R.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,ae.__webglTexture,te)}k=-1};function ta(R){let q=Ge.get(R);return(q.__readFormat!==R.format||q.__readType!==R.type)&&(q.__readFormat=R.format,q.__readType=R.type,q.__formatReadable=ft.textureFormatReadable(R.format),q.__typeReadable=ft.textureTypeReadable(R.type)),q}this.readRenderTargetPixels=function(R,q,te,L,U,se,fe,ae=0){if(!(R&&R.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let de=Ge.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&fe!==void 0&&(de=de[fe],Array.isArray(de)&&(de=de[0])),de){Me.bindFramebuffer(K.FRAMEBUFFER,de);try{let Le=R.textures[ae],$e=Le.format,ut=Le.type;R.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+ae);let Pe=ta(Le);if(Pe.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-L&&te>=0&&te<=R.height-U&&K.readPixels(q,te,L,U,ve.convert($e),ve.convert(ut),se)}finally{let Le=j!==null?Ge.get(j).__webglFramebuffer:null;Me.bindFramebuffer(K.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(R,q,te,L,U,se,fe,ae=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let de=Ge.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&fe!==void 0&&(de=de[fe],Array.isArray(de)&&(de=de[0])),de)if(q>=0&&q<=R.width-L&&te>=0&&te<=R.height-U){Me.bindFramebuffer(K.FRAMEBUFFER,de);let Le=R.textures[ae],$e=Le.format,ut=Le.type;R.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+ae);let Pe=ta(Le);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,st),K.bufferData(K.PIXEL_PACK_BUFFER,se.byteLength,K.STREAM_READ),K.readPixels(q,te,L,U,ve.convert($e),ve.convert(ut),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);let Jt=j!==null?Ge.get(j).__webglFramebuffer:null;Me.bindFramebuffer(K.FRAMEBUFFER,Jt);let Vt=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await Mf(K,Vt,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,st),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,se),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(st),K.deleteSync(Vt),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,q=null,te=0){let L=Math.pow(2,-te),U=Math.floor(R.image.width*L),se=Math.floor(R.image.height*L),fe=q!==null?q.x:0,ae=q!==null?q.y:0;Ue.setTexture2D(R,0),K.copyTexSubImage2D(K.TEXTURE_2D,te,0,0,fe,ae,U,se),Me.unbindTexture()},this.copyTextureToTexture=function(R,q,te=null,L=null,U=0,se=0){let fe,ae,de,Le,$e,ut,Pe,st,Jt,Vt=R.isCompressedTexture?R.mipmaps[se]:R.image;if(te!==null)fe=te.max.x-te.min.x,ae=te.max.y-te.min.y,de=te.isBox3?te.max.z-te.min.z:1,Le=te.min.x,$e=te.min.y,ut=te.isBox3?te.min.z:0;else{let wt=Math.pow(2,-U);fe=Math.floor(Vt.width*wt),ae=Math.floor(Vt.height*wt),R.isDataArrayTexture?de=Vt.depth:R.isData3DTexture?de=Math.floor(Vt.depth*wt):de=1,Le=0,$e=0,ut=0}L!==null?(Pe=L.x,st=L.y,Jt=L.z):(Pe=0,st=0,Jt=0);let Bt=ve.convert(q.format),yn=ve.convert(q.type),ze;q.isData3DTexture?(Ue.setTexture3D(q,0),ze=K.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Ue.setTexture2DArray(q,0),ze=K.TEXTURE_2D_ARRAY):(Ue.setTexture2D(q,0),ze=K.TEXTURE_2D),Me.activeTexture(K.TEXTURE0),Me.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,q.flipY),Me.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Me.pixelStorei(K.UNPACK_ALIGNMENT,q.unpackAlignment);let Rn=Me.getParameter(K.UNPACK_ROW_LENGTH),Et=Me.getParameter(K.UNPACK_IMAGE_HEIGHT),Es=Me.getParameter(K.UNPACK_SKIP_PIXELS),Mn=Me.getParameter(K.UNPACK_SKIP_ROWS),so=Me.getParameter(K.UNPACK_SKIP_IMAGES);Me.pixelStorei(K.UNPACK_ROW_LENGTH,Vt.width),Me.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Vt.height),Me.pixelStorei(K.UNPACK_SKIP_PIXELS,Le),Me.pixelStorei(K.UNPACK_SKIP_ROWS,$e),Me.pixelStorei(K.UNPACK_SKIP_IMAGES,ut);let ss=R.isDataArrayTexture||R.isData3DTexture,Rs=q.isDataArrayTexture||q.isData3DTexture;if(R.isDepthTexture){let wt=Ge.get(R),xn=Ge.get(q),si=Ge.get(wt.__renderTarget),jt=Ge.get(xn.__renderTarget);Me.bindFramebuffer(K.READ_FRAMEBUFFER,si.__webglFramebuffer),Me.bindFramebuffer(K.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let gn=0;gn<de;gn++)ss&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Ge.get(R).__webglTexture,U,ut+gn),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Ge.get(q).__webglTexture,se,Jt+gn)),K.blitFramebuffer(Le,$e,Le+fe,$e+ae,Pe,st,Pe+fe,st+ae,K.DEPTH_BUFFER_BIT,K.NEAREST);Me.bindFramebuffer(K.READ_FRAMEBUFFER,null),Me.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(U!==0||R.isRenderTargetTexture||Ge.has(R)){let wt=Ge.get(R),xn=Ge.get(q);Me.bindFramebuffer(K.READ_FRAMEBUFFER,C),Me.bindFramebuffer(K.DRAW_FRAMEBUFFER,F);for(let si=0;si<de;si++)ss?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,wt.__webglTexture,U,ut+si):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,wt.__webglTexture,U),Rs?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,xn.__webglTexture,se,Jt+si):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,xn.__webglTexture,se),U!==0?K.blitFramebuffer(Le,$e,Le+fe,$e+ae,Pe,st,Pe+fe,st+ae,K.COLOR_BUFFER_BIT,K.NEAREST):Rs?K.copyTexSubImage3D(ze,se,Pe,st,Jt+si,Le,$e,fe,ae):K.copyTexSubImage2D(ze,se,Pe,st,Le,$e,fe,ae);Me.bindFramebuffer(K.READ_FRAMEBUFFER,null),Me.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Rs?R.isDataTexture||R.isData3DTexture?K.texSubImage3D(ze,se,Pe,st,Jt,fe,ae,de,Bt,yn,Vt.data):q.isCompressedArrayTexture?K.compressedTexSubImage3D(ze,se,Pe,st,Jt,fe,ae,de,Bt,Vt.data):K.texSubImage3D(ze,se,Pe,st,Jt,fe,ae,de,Bt,yn,Vt):R.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,se,Pe,st,fe,ae,Bt,yn,Vt.data):R.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,se,Pe,st,Vt.width,Vt.height,Bt,Vt.data):K.texSubImage2D(K.TEXTURE_2D,se,Pe,st,fe,ae,Bt,yn,Vt);Me.pixelStorei(K.UNPACK_ROW_LENGTH,Rn),Me.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Et),Me.pixelStorei(K.UNPACK_SKIP_PIXELS,Es),Me.pixelStorei(K.UNPACK_SKIP_ROWS,Mn),Me.pixelStorei(K.UNPACK_SKIP_IMAGES,so),se===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&K.generateMipmap(ze),Me.unbindTexture()},this.initRenderTarget=function(R){Ge.get(R).__webglFramebuffer===void 0&&Ue.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ue.setTextureCube(R,0):R.isData3DTexture?Ue.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ue.setTexture2DArray(R,0):Ue.setTexture2D(R,0),Me.unbindTexture()},this.resetState=function(){H=0,W=0,j=null,Me.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var An={shore:"\u6D77\u8FB9",deep:"\u6C34\u4E0B",stars:"\u661F\u7A7A",forest:"\u68EE\u6797\u8424\u706B\u866B",aurora:"\u6781\u5149",fireworks:"\u793C\u82B1",citynight:"\u6D77\u4E0A\u770B\u591C\u57CE",waves:"\u6D77\u6D6A",spring:"\u6CC9\u6C34",camp:"\u7BDD\u706B\u65C1"},el=["shore","deep","stars"],Ka=["forest","aurora","fireworks","citynight","waves","spring","camp"];var ap={room:"\u7A97\u8FB9\u5367\u5BA4",...An};function d_(i,e,t,n){let s=new Ne(new un(...e),new St({color:n,roughness:.93}));return s.position.set(...t),i.add(s),s}function f_(i){i.removeFromParent(),i.traverse(e=>{e.geometry?.dispose(),e.material?.map?.dispose(),e.material?.dispose()})}var op=[["room",82,181,150,188],["spring",90,414,169,99],["camp",282,395,129,134],["forest",274,164,173,186],["shore",493,145,401,228],["waves",476,420,227,113],["deep",737,417,141,137],["stars",945,132,212,155],["aurora",1190,142,191,104],["citynight",940,354,272,160],["fireworks",1242,317,127,184]],tl=()=>location.origin==="http://127.0.0.1:18743",Ja=1500,Ya=650,$u=6,Qu=2.6,cp=-.75,zr=["shore","forest","stars"];function lp(i,e=!1){let t=new et,n=[],s=document.createElement("canvas");s.width=3e3,s.height=1300;let r=s.getContext("2d");r.scale(2,2);let a=new $t(s);a.colorSpace=Rt;let o=new Ne(new Ot($u,Qu),new dt({map:a,toneMapped:!1,transparent:e,alphaTest:e?.1:0}));o.position.set(0,.16,cp),t.add(o),e||d_(t,[7,.08,4.5],[0,-1.18,1.3],10319963);let c=new Image,l=Object.keys(ap),u=!1,d=new Set,h=null,f=!1,g=!1;function y(_,w,b,M,P){r.font=M,r.fillStyle=P,r.fillText(_,w,b)}function m(){g=!1;let _=r.createLinearGradient(0,0,1470,600);_.addColorStop(0,"#ddcbb5"),_.addColorStop(.27,"#f3e8d7"),_.addColorStop(.68,"#eee0cd"),_.addColorStop(1,"#c8b7a5"),r.clearRect(0,0,Ja,Ya),e||(r.fillStyle=_,r.fillRect(0,0,Ja,Ya)),y("\u6D77\u5CB8\u6765\u4FE1",82,105,"500 52px serif","#322f29"),y("\u7A97\u8FB9\u3001\u6F6E\u95F4\u4E0E\u591C\u7A7A\u7684\u6444\u5F71\u5C55",295,100,"20px serif","#655a49"),!e&&tl()&&y("\u6E38\u89C8\u624B\u8BB0  \u2197",1040,85,"22px sans-serif","#554b40"),e||y("\u2190  \u56DE\u732B\u5C9B",1245,85,"22px sans-serif","#554b40");for(let[M,P,I,A,E]of op){r.save(),r.shadowColor="#46342268",r.shadowBlur=13,r.shadowOffsetX=4,r.shadowOffsetY=8,r.fillStyle="#594b40",r.fillRect(P-2,I-2,A+4,E+4),r.restore(),r.fillStyle="#fff9ec",r.fillRect(P,I,A,E);let N=A>280?9:6,C=A-N*2,F=E-N*2;if(c.naturalWidth){let H=l.indexOf(M),W=H%4*320,j=Math.floor(H/4)*180,k=Math.min(320,180*C/F),B=Math.min(180,320*F/C);r.drawImage(c,W+(320-k)/2,j+(180-B)/2,k,B,P+N,I+N,C,F)}M==="shore"&&f&&(r.fillStyle="#f5ebd6",r.fillRect(P+N,I+N,C,F),y("\u5BC4\u81EA\u6D77\u8FB9",P+30,I+52,"30px serif","#624f3d"),y("\u7EB8\u8239\u9760\u5CB8\u4E86\u3002",P+30,I+103,"24px serif","#3d4f49"),y("\u6797\u95F4\u7684\u8424\u706B\uFF0C\u6210\u4E86\u591C\u91CC\u7684\u4E09\u9897\u661F\u3002",P+30,I+142,"20px serif","#3d4f49"),y("\u8F7B\u70B9\u7FFB\u56DE\u7167\u7247  \u2197",P+30,I+192,"16px serif","#776550")),y(ap[M],P,I+E+20,"17px serif","#3f382e"),d.has(M)&&y("\u2727",P+A-17,I+E+21,"20px serif","#955331")}let w=zr.filter(M=>d.has(M)).length;y(w===3?"\u62C6\u9605\u6D77\u5CB8\u6765\u4FE1  \u2197":"\u62FE\u5149\u624B\u8BB0   "+w+" / 3",84,602,"22px serif","#6e4937");let b=zr.find(M=>!d.has(M));y(b?{shore:"\u53BB\u6D77\u8FB9\u653E\u4E0B\u7EB8\u8239",forest:"\u53BB\u6797\u95F4\u5524\u6765\u6D41\u8424",stars:"\u53BB\u591C\u7A7A\u8FDE\u8D77\u4E09\u661F"}[b]+"   \u2192":"\u518D\u53BB\u542C\u6F6E   \u2192",344,602,"19px serif","#614e3c"),a.needsUpdate=!0,i()}let p=new dt({visible:!1});function v(_,w,b,M,P){let I=new Ne(new Ot(M*$u/Ja,P*Qu/Ya),p);I.position.set((w+M/2-Ja/2)*$u/Ja,.16+(Ya/2-b-P/2)*Qu/Ya,cp+.006),I.userData.pick=_,t.add(I),n.push(I)}for(let[_,w,b,M,P]of op)v("wall-"+_,w-4,b-4,M+8,P+31);!e&&tl()&&v("guide",1022,38,183,79),e||v("island",1222,38,196,79),v("letter",73,563,247,75),v("trail",326,563,301,75);let S=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].map(([_,w])=>new G(_,w,0)),x=new Bs(new Ye().setFromPoints(S),new vi({color:9723961}));return x.visible=!1,t.add(x),m(),c.onload=()=>{u||m()},c.src="nature/yoga-wall.jpg",{group:t,targets:n,focus(_){if(h===_)return;h=_;let w=n.find(b=>b.userData.pick===_);x.visible=!!w,w&&(x.position.copy(w.position),x.position.z+=.002,x.scale.set(w.geometry.parameters.width,w.geometry.parameters.height,1)),i()},stamp(_){d.has(_)||(d.add(_),g=!0,t.visible&&m())},refresh(){g&&m()},flip(){f=!f,m()},get flipped(){return f},dispose(){u=!0,c.onload=null,f_(t)}}}var pn={lamp:{name:"\u501F\u5149\u5BA4",house:"\u501F\u5149\u9986",track:"library",object:"\u7EB8\u706F",surface:"\u7A97\u8FB9\u684C",image:"\u706F\u7F69\u7EB9\u6837"},film:{name:"\u7A97\u8FB9\u5BA4",house:"\u501F\u5149\u9986",track:"library",object:"\u6302\u753B",surface:"\u753B\u6846",image:"\u9EC4\u660F\u753B\u9762"},bell:{name:"\u94DC\u4F5C\u95F4",house:"\u4FEE\u7406\u94FA",track:"workshop",object:"\u98CE\u94C3",surface:"\u94DC\u67B6",image:"\u94DC\u7247\u7EB9\u7406"},leaf:{name:"\u80B2\u82D7\u95F4",house:"\u6E29\u5BA4",track:"greenhouse",object:"\u5E7C\u82D7",surface:"\u82B1\u69FD",image:"\u53F6\u9762\u7EB9\u7406"}},vs=["\u96E8\u591C\u6696\u7A97","\u6D77\u6E7E\u6668\u5149","\u79CB\u65E5\u94DC\u58F0"];function Za(i,e=0){if(!vs.includes(i))throw Error("\u672A\u77E5\u7684\u57CE\u5E02\u79CD\u5B50");let t=Object.fromEntries(Object.keys(pn).map(n=>[n,{style:0,image:"",music:"",turn:0}]));return t.lamp.style=[1,2].includes(e)?e:0,{id:crypto.randomUUID(),seed:i,revision:0,lastRoom:"lamp",past:[],future:[],receipts:[],retired:[],scene:{rooms:t,street:!1,garden:!1,buildings:{library:1,workshop:1,greenhouse:1}}}}function Gr(i,e){if(e.worldId!==i.id||typeof e.id!="string"||!/^[a-f0-9-]{36}$/i.test(e.id))throw Error("\u547D\u4EE4\u8EAB\u4EFD\u4E0D\u5339\u914D");if(!Number.isSafeInteger(i.revision)||i.revision<0||i.revision>=Number.MAX_SAFE_INTEGER)throw Error("\u4E16\u754C\u7248\u672C\u5F02\u5E38");if(!Object.hasOwn(pn,e.room))throw Error("\u623F\u95F4\u4E0D\u5B58\u5728");let t=JSON.stringify([e.type,e.room,e.value??null]),n=i.receipts.find(l=>l.id===e.id);if(n){if(n.signature!==t)throw Error("\u547D\u4EE4\u5185\u5BB9\u4E0D\u4E00\u81F4");return i}if(i.retired.includes(e.id))throw Error("\u8BE5\u64CD\u4F5C\u5DF2\u7ECF\u6267\u884C");if(e.revision!==i.revision)throw Error("\u4E16\u754C\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u9884\u89C8");let s=structuredClone(i),r=s.scene,a=r.rooms[e.room],{type:o,value:c}=e;if(o==="undo"||o==="redo"){let[l,u]=o==="undo"?[s.past,s.future]:[s.future,s.past];if(!l.length)throw Error("\u6CA1\u6709\u66F4\u591A\u8BB0\u5F55");u.push(s.scene),s.scene=l.pop()}else if(o==="visit"){if(!a||!r.buildings[pn[e.room].track])throw Error("\u623F\u95F4\u4E0D\u5B58\u5728");s.lastRoom=e.room}else{if(!a)throw Error("\u623F\u95F4\u4E0D\u5B58\u5728");let l=pn[e.room].track;if(o!=="building"&&!r.buildings[l])throw Error("\u5EFA\u7B51\u5C1A\u672A\u5EFA\u6210");if(o==="create"||o==="renew"||o==="remove"){if(o==="create"==!!a.style)throw Error("\u7269\u4EF6\u72B6\u6001\u5DF2\u7ECF\u6539\u53D8");a.style=o==="remove"?0:o==="create"?1:a.style%3+1,a.style||(Object.assign(a,{image:"",music:"",turn:0}),e.room==="lamp"&&(r.street=!1),e.room==="leaf"&&(r.garden=!1))}else if(o==="rotate"&&a.style)a.turn=(a.turn+1)%8;else if(o==="grow"&&a.style&&["lamp","leaf"].includes(e.room)){let u=e.room==="lamp"?"street":"garden";if(r[u])throw Error("\u8FD9\u91CC\u5DF2\u7ECF\u751F\u957F\u8FC7\u4E86");r[u]=!0}else if(["image","music"].includes(o)&&a.style&&typeof c=="string"&&/^(builtin:[0-2]|asset:[a-f0-9]{64})$/.test(c))a[o]=c;else if(o==="building"&&Number.isInteger(c)&&c>=0&&c<=3){if(r.buildings[l]=c,c===0){for(let[u,d]of Object.entries(pn))d.track===l&&Object.assign(r.rooms[u],{style:0,image:"",music:"",turn:0});l==="library"&&(r.street=!1),l==="greenhouse"&&(r.garden=!1)}}else throw Error("\u64CD\u4F5C\u4E0E\u5F53\u524D\u7269\u4EF6\u4E0D\u5339\u914D");s.past.push(structuredClone(i.scene)),s.past=s.past.slice(-24),s.future=[]}return s.revision++,s.receipts.length===48&&(s.retired.push(s.receipts.shift().id),s.retired.length>256&&(s.retired=s.retired.slice(-256))),s.receipts.push({id:e.id,signature:t}),s}var p_=new Set(["shore","deep","stars","forest","spring","camp","waves","aurora","fireworks","citynight"]);function up(){let i=null,e=null,t=0,n="",s=0,r=new Map;function a(h){clearTimeout(h.retire),h.retire=null;try{h.source?.stop()}catch{}h.source?.disconnect(),h.gain?.disconnect(),h.source&&(h.source.buffer=null),h.source=null,h.gain=null}function o(h,f){if(!h.gain||!i)return;let g=h.gain.gain,y=i.currentTime;g.cancelScheduledValues(y),g.setTargetAtTime(f,y,.65)}function c(){++t,e?.abort(),e=null;for(let f of r.values())a(f);r.clear();let h=i;i=null,n="",s=0,h&&h.state!=="closed"&&h.close().catch(()=>{})}function l(h,f,g){if(!g||!p_.has(h)){i&&c();return}let y=Math.max(0,Math.min(1,Number.isFinite(f)?f:0));if(!i&&y===0)return;if(!i){let x=globalThis.AudioContext||globalThis.webkitAudioContext;if(!x)return;try{i=new x,e=new AbortController}catch{return}}i.state==="suspended"&&i.resume().catch(()=>{});let m=n!==h||s!==y;if(n=h,s=y,m)for(let[x,_]of r)o(_,x===n?s*.55:0),x===n?(clearTimeout(_.retire),_.retire=null):_.retire||(_.retire=setTimeout(()=>{n===x||r.get(x)!==_||(a(_),r.delete(x))},3250));if(r.has(h))return;let p={},v=i,S=t;r.set(h,p),fetch(new URL(`sound/${h}.ogg`,document.baseURI),{signal:e.signal}).then(x=>{if(!x.ok)throw Error(`Ambience ${x.status}`);return x.arrayBuffer()}).then(x=>v.decodeAudioData(x)).then(x=>{if(S!==t||i!==v||v.state==="closed"||r.get(h)!==p)return;let _=v.createBufferSource(),w=v.createGain();_.buffer=x,_.loop=!0,w.gain.value=0,_.connect(w),w.connect(v.destination),p.source=_,p.gain=w,_.start(),o(p,n===h?s*.55:0)}).catch(x=>{S===t&&x.name!=="AbortError"&&console.warn("Meditation ambience unavailable:",h,x.message)})}let u;function d(){if(globalThis.AudioContext)try{u??=new AudioContext,u.resume().catch(()=>{});let h=u.currentTime,f=u.createOscillator(),g=u.createGain();f.frequency.setValueAtTime(330,h),f.frequency.exponentialRampToValueAtTime(196,h+.36),g.gain.setValueAtTime(.001,h),g.gain.exponentialRampToValueAtTime(.07,h+.045),g.gain.exponentialRampToValueAtTime(.001,h+.36),f.connect(g),g.connect(u.destination),f.start(),f.stop(h+.37),f.onended=()=>{f.disconnect(),g.disconnect()}}catch{}}return{update:l,stop:c,cue:d}}function hp(i,e=()=>{}){let t=new ot({uniforms:{amount:{value:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform float amount;void main(){gl_FragColor=vec4(.035,.055,.065,amount);}",transparent:!0,depthTest:!1,depthWrite:!1}),n=new Ne(new Ot(2,2),t);n.frustumCulled=!1,n.renderOrder=1e5,n.visible=!1,i.add(n);let s=0,r=0,a=!0,o=!1;function c(d,h){return a=d,s=performance.now(),r=h,n.visible=!0,l(),e(),new Promise(f=>setTimeout(f,h))}function l(){if(!n.visible)return;let d=Math.min(1,(performance.now()-s)/r),h=d*d*(3-2*d);t.uniforms.amount.value=a?h:1-h}async function u(d){if(o)return;o=!0;let h=matchMedia("(prefers-reduced-motion: reduce)").matches;try{await c(!0,h?48:180),await d()}finally{await c(!1,h?48:250),n.visible=!1,o=!1,e()}}return{cross:u,update:l,get active(){return n.visible},dispose(){i.remove(n),n.geometry.dispose(),t.dispose()}}}var Ei=["wrist","thumb-metacarpal","thumb-phalanx-proximal","thumb-phalanx-distal","thumb-tip","index-finger-metacarpal","index-finger-phalanx-proximal","index-finger-phalanx-intermediate","index-finger-phalanx-distal","index-finger-tip","middle-finger-metacarpal","middle-finger-phalanx-proximal","middle-finger-phalanx-intermediate","middle-finger-phalanx-distal","middle-finger-tip","ring-finger-metacarpal","ring-finger-phalanx-proximal","ring-finger-phalanx-intermediate","ring-finger-phalanx-distal","ring-finger-tip","pinky-finger-metacarpal","pinky-finger-phalanx-proximal","pinky-finger-phalanx-intermediate","pinky-finger-phalanx-distal","pinky-finger-tip"],eh=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[8,9],[0,10],[10,11],[11,12],[12,13],[13,14],[0,15],[15,16],[16,17],[17,18],[18,19],[0,20],[20,21],[21,22],[22,23],[23,24],[6,11],[11,16],[16,21]],m_=[[0,-.01,.045],[-.026,-.008,.022],[-.044,-.006,-.002],[-.052,-.004,-.024],[-.054,-.002,-.042],[-.024,.002,.008],[-.026,.006,-.024],[-.027,.005,-.055],[-.027,.001,-.078],[-.026,-.004,-.095],[-.005,.004,.008],[-.005,.008,-.027],[-.005,.006,-.062],[-.005,.001,-.088],[-.005,-.005,-.106],[.014,.002,.011],[.016,.005,-.023],[.017,.003,-.055],[.018,-.002,-.079],[.018,-.007,-.096],[.031,-.002,.016],[.034,0,-.015],[.036,-.003,-.041],[.037,-.008,-.06],[.038,-.013,-.074]],g_={2:[-.036,-.01,-.01],3:[-.034,-.01,-.036],4:[-.028,-.009,-.056],7:[-.026,-.002,-.048],8:[-.027,-.008,-.058],9:[-.027,-.01,-.059]},b_=.028,x_=.044,v_=140,th=i=>i===0?.017:i===4||i===9||i===14||i===19||i===24?.0078:i===1||i===5||i===10||i===15||i===20?.011:.009;function dp(i){let e=new et;e.name="xr-dual-hand-visuals",e.renderOrder=9e3,i.add(e);let t=Ei.length*2,n=eh.length*2,s=new Gt(1,8,6),r=new St({color:14677759,emissive:1793658,emissiveIntensity:.72,roughness:.3,metalness:.15,transparent:!0,opacity:.92}),a=new _n(s,r,t);a.instanceMatrix.setUsage(Xc),a.frustumCulled=!1,a.renderOrder=9001,e.add(a);let o=new Ht(.85,1,1,8),c=new St({color:10281727,emissive:1329507,emissiveIntensity:.58,roughness:.34,metalness:.18,transparent:!0,opacity:.86}),l=new _n(o,c,n);l.instanceMatrix.setUsage(Xc),l.frustumCulled=!1,l.renderOrder=9e3,e.add(l);let u=new Ht(.0014,.0032,1,6);u.translate(0,.5,0),u.rotateX(Math.PI*.5);let d={left:h(5432831),right:h(16757844)};function h(j){let k=new dt({color:j,transparent:!0,opacity:.36,blending:Yi,depthWrite:!1}),B=new Ne(u,k);return B.visible=!1,B.renderOrder=9002,e.add(B),{ray:B,rayMat:k,pinching:!1,pinchBlend:0,lastSeen:-1e9,lastPinchFire:-1e9,positions:Array.from({length:Ei.length},()=>new G),radii:new Float32Array(Ei.length),valid:new Uint8Array(Ei.length),jointSpaces:null,trackedHand:null,poseMatrices:new Float32Array(Ei.length*16)}}let f=new WeakMap;function g(j,k){j&&f.set(j,!!k)}let y={left:new zt,right:new zt},m=new Ve,p=new G,v=new G,S=new G,x=new G,_=new G,w=new zt,b=new G,M=new zt,P=new G(0,1,0),I=new G(0,0,1),A=new G(0,0,-1),E={left:!1,right:!1,leftPinch:!1,rightPinch:!1,leftRotation:null,rightRotation:null,leftPinchPos:new G,rightPinchPos:new G,leftRayActive:!1,leftRayOrigin:new G,leftRayDir:new G(0,0,-1),rightRayActive:!1,rightRayOrigin:new G,rightRayDir:new G(0,0,-1),leftInput:null,rightInput:null,joints:0,mode:"none",sourceCount:0};function N(j){let k=j?.gamepad?.buttons?.[0];return!!(k&&(k.pressed||k.value>.55))}function C(j,k,B,O){let Y=k==="left"?-1:1;b.set(B.position.x,B.position.y,B.position.z),M.set(B.orientation.x,B.orientation.y,B.orientation.z,B.orientation.w);for(let Q=0;Q<Ei.length;Q++){let z=m_[Q],X=g_[Q],$=X?z[0]+(X[0]-z[0])*O:z[0],ee=X?z[1]+(X[1]-z[1])*O:z[1],J=X?z[2]+(X[2]-z[2])*O:z[2];v.set($*Y,ee,J).applyQuaternion(M).add(b),j.positions[Q].copy(v),j.radii[Q]=th(Q),j.valid[Q]=1}return Ei.length}function F(j,k,B,O,Y,Q,z,X,$,ee){for(let Ce=0;Ce<Ei.length;Ce++)if(j.valid[Ce]){let ge=j.radii[Ce];_.set(ge,ge,ge),w.identity(),m.compose(j.positions[Ce],w,_),$(m)}for(let Ce=0;Ce<eh.length;Ce++){let[ge,le]=eh[Ce];if(!j.valid[ge]||!j.valid[le])continue;let xe=j.positions[ge],ye=j.positions[le];S.subVectors(ye,xe);let Qe=S.length();if(Qe<.002)continue;x.copy(xe).add(ye).multiplyScalar(.5),S.multiplyScalar(1/Qe),w.setFromUnitVectors(P,S);let Fe=Math.max(.004,Math.min(j.radii[ge],j.radii[le])*.78);_.set(Fe,Qe,Fe),m.compose(x,w,_),ee(m)}j.valid[4]&&j.valid[9]&&(x.copy(j.positions[4]).add(j.positions[9]).multiplyScalar(.5),k==="left"?E.leftPinchPos.copy(x):E.rightPinchPos.copy(x));let J=!1,ne=B.targetRaySpace?O.getPose?.(B.targetRaySpace,Y):null;if(ne){let Ce=ne.transform;p.set(Ce.position.x,Ce.position.y,Ce.position.z),w.set(Ce.orientation.x,Ce.orientation.y,Ce.orientation.z,Ce.orientation.w),S.copy(A).applyQuaternion(w).normalize(),J=!0}else j.valid[6]&&j.valid[9]&&(p.copy(j.positions[9]),S.subVectors(j.positions[9],j.positions[6]).normalize(),J=!0);k==="left"?(E.leftRayActive=J,J&&(E.leftRayOrigin.copy(p),E.leftRayDir.copy(S))):(E.rightRayActive=J,J&&(E.rightRayOrigin.copy(p),E.rightRayDir.copy(S))),z&&J?(j.ray.visible=!0,j.ray.position.copy(p),j.ray.quaternion.setFromUnitVectors(I,S),j.ray.scale.set(1,1,j.pinching?1.85:1.45),j.rayMat.opacity=j.pinching?.78:.36):j.ray.visible=!1,j.pinching&&X&&Q-j.lastPinchFire>320&&(j.lastPinchFire=Q,X(B,k))}function H(j,k,B,O,{showRays:Y=!0,onHandPinch:Q=null}={}){let z=0,X=0,$=0,ee=!1,J=!1,ne={left:!1,right:!1};E.leftRotation=E.rightRotation=null,E.leftInput=null,E.rightInput=null,E.leftRayActive=!1,E.rightRayActive=!1,E.sourceCount=j?.inputSources?.length||0;let Ce=le=>{z<t&&a.setMatrixAt(z++,le)},ge=le=>{X<n&&l.setMatrixAt(X++,le)};if(j&&k&&B){if(k.getJointPose)for(let le of j.inputSources){if(!le.hand)continue;let xe=le.handedness==="left"?"left":le.handedness==="right"?"right":ne.right?ne.left?null:"left":"right";if(!xe||ne[xe])continue;let ye=d[xe],Qe=0;ye.trackedHand!==le.hand&&(ye.trackedHand=le.hand,ye.jointSpaces=Ei.map(Xe=>le.hand.get(Xe)));let Fe=ye.jointSpaces;if(k.fillPoses&&Fe.every(Boolean)&&k.fillPoses(Fe,B,ye.poseMatrices)){let Xe=k.fillJointRadii?.(Fe,ye.radii);for(let ke=0;ke<Fe.length;ke++)ye.positions[ke].fromArray(ye.poseMatrices,ke*16+12),ye.radii[ke]=Xe?qt.clamp(ye.radii[ke],.0045,.025):th(ke),ye.valid[ke]=1;E[xe+"Rotation"]=y[xe].setFromRotationMatrix(m.fromArray(ye.poseMatrices)),Qe=Fe.length}else for(let Xe=0;Xe<Ei.length;Xe++){let ke=Fe[Xe],Pt=ke?k.getJointPose(ke,B):null;if(Pt){Xe===0&&Pt.transform.orientation&&(E[xe+"Rotation"]=y[xe].copy(Pt.transform.orientation));let Ke=Pt.transform.position;ye.positions[Xe].set(Ke.x,Ke.y,Ke.z),ye.radii[Xe]=Math.max(.0045,Math.min(.025,Pt.radius||th(Xe))),ye.valid[Xe]=1,Qe++}else ye.valid[Xe]=0}if(Qe>=5){ne[xe]=!0,ee=!0,ye.lastSeen=O,$+=Qe,xe==="left"?E.leftInput=le:E.rightInput=le;let Xe=ye.pinching;if(ye.valid[4]&&ye.valid[9]){let Pt=ye.positions[4].distanceTo(ye.positions[9]);ye.pinching=Pt<(Xe?x_:b_)}let ke=ye.pinching&&!Xe;F(ye,xe,le,k,B,O,Y,ke?Q:null,Ce,ge)}}for(let le of j.inputSources){if(le.targetRayMode==="gaze"||le.targetRayMode==="screen")continue;let xe=le.handedness==="left"?"left":le.handedness==="right"?"right":ne.right?ne.left?null:"left":"right";if(!xe||ne[xe])continue;let ye=(le.gripSpace?k.getPose?.(le.gripSpace,B):null)||(le.targetRaySpace?k.getPose?.(le.targetRaySpace,B):null);if(!ye||E.leftInput===le||E.rightInput===le)continue;E[xe+"Rotation"]=y[xe].copy(ye.transform.orientation);let Qe=d[xe];ne[xe]=!0,J=!0,Qe.lastSeen=O,xe==="left"?E.leftInput=le:E.rightInput=le;let Fe=Qe.pinching;Qe.pinching=!!f.get(le)||N(le),Qe.pinchBlend+=((Qe.pinching?1:0)-Qe.pinchBlend)*.45,$+=C(Qe,xe,ye.transform,Qe.pinchBlend);let Xe=Qe.pinching&&!Fe;F(Qe,xe,le,k,B,O,Y,Xe?Q:null,Ce,ge)}}for(let le of["left","right"]){let xe=d[le];ne[le]||(xe.ray.visible=!1,O-xe.lastSeen>v_&&(xe.pinching=!1,xe.pinchBlend=0))}return a.count=z,l.count=X,a.visible=z>0,l.visible=X>0,(z>0||E.joints>0)&&(a.instanceMatrix.needsUpdate=!0,l.instanceMatrix.needsUpdate=!0),E.left=ne.left,E.right=ne.right,E.leftPinch=d.left.pinching,E.rightPinch=d.right.pinching,E.joints=$,E.mode=ee?"xr-hand":J?"grip-hand":"none",E}function W(){e.removeFromParent(),s.dispose(),r.dispose(),o.dispose(),c.dispose(),u.dispose();for(let j of["left","right"])d[j].rayMat.dispose();a.dispose?.(),l.dispose?.()}return{root:e,update:H,setPointerPinch:g,status:E,dispose:W}}function Ks(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Ye;c.morphTargetsRelative=o;let l=0;for(let u=0;u<i.length;++u){let d=i[u],h=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,u),l+=g}}if(t){let u=0,d=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+u);u+=i[h].attributes.position.count}c.setIndex(d)}for(let u in r){let d=fp(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let y=0;y<a[u].length;++y)f.push(a[u][y][h]);let g=fp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}}return c}function fp(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new sn(a,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let d=c/t;for(let h=0,f=u.count;h<f;h++)for(let g=0;g<t;g++){let y=u.getComponent(h,g);o.setComponent(h+d,g,y)}}else a.set(u.array,c);c+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function nh(i,e){if(e===Ru)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Or||e===Ha){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Or)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function pp(i){let e=new Map,t=new Map,n=i.clone();return mp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function mp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)mp(i.children[n],e.children[n],t)}var Qi=class extends Mi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new lh(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new nl(t,vt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new nl(t,vt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Sh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Ki.extractUrlBase(e);a=Ki.resolveURL(l,this.path)}else a=Ki.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Cr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===_p){try{a[vt.KHR_BINARY_GLTF]=new wh(e)}catch(d){s&&s(d);return}r=JSON.parse(a[vt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Ih(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(d){case vt.KHR_MATERIALS_UNLIT:a[d]=new oh;break;case vt.KHR_DRACO_MESH_COMPRESSION:a[d]=new Th(r,this.dracoLoader);break;case vt.KHR_TEXTURE_TRANSFORM:a[d]=new Ah;break;case vt.KHR_MESH_QUANTIZATION:a[d]=new Eh;break;default:h.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function __(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Kt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var vt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ah=class{constructor(e){this.parser=e,this.name=vt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Ie(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],In);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new hi(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Gs(u),l.distance=d;break;case"spot":l=new Pa(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ri(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},oh=class{constructor(){this.name=vt.KHR_MATERIALS_UNLIT}getMaterialType(){return dt}extendParams(e,t,n){let s=[];e.color=new Ie(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],In),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Rt))}return Promise.all(s)}},ch=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},lh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new at(r,r)}return Promise.all(s)}},uh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},hh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},dh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},fh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],In)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Rt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},ph=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},mh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(r[0],r[1],r[2],In),Promise.all(s)}},gh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_IOR}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},bh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(r[0],r[1],r[2],In),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Rt)),Promise.all(s)}},xh=class{constructor(e){this.parser=e,this.name=vt.EXT_MATERIALS_BUMP}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},vh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=Kt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},_h=class{constructor(e){this.parser=e,this.name=vt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},yh=class{constructor(e){this.parser=e,this.name=vt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Mh=class{constructor(e){this.parser=e,this.name=vt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},nl=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,d=s.byteStride,h=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,d,h,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*d);return a.decodeGltfBuffer(new Uint8Array(f),u,d,h,s.mode,s.filter),f})})}else return null}},Sh=class{constructor(e){this.name=vt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==ni.TRIANGLES&&l.mode!==ni.TRIANGLE_STRIP&&l.mode!==ni.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),d=u.isGroup?u.children:[u],h=l[0].count,f=[];for(let g of d){let y=new Ve,m=new G,p=new zt,v=new G(1,1,1),S=new _n(g.geometry,g.material,h);for(let _=0;_<h;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&v.fromBufferAttribute(c.SCALE,_),S.setMatrixAt(_,y.compose(m,p,v));let x=null;for(let _ in c)if(_==="_COLOR_0"){let w=c[_];S.instanceColor=new ui(w.array,w.itemSize,w.normalized)}else if(_!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"){if(x===null){let b=S.geometry;x=new Ye,x.name=b.name;for(let M in b.attributes)x.setAttribute(M,b.attributes[M]);for(let M in b.morphAttributes)x.morphAttributes[M]=b.morphAttributes[M];b.index!==null&&x.setIndex(b.index),x.morphTargetsRelative=b.morphTargetsRelative;for(let M of b.groups)x.addGroup(M.start,M.count,M.materialIndex);b.boundingBox!==null&&(x.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(x.boundingSphere=b.boundingSphere.clone()),x.drawRange.start=b.drawRange.start,x.drawRange.count=b.drawRange.count,x.userData=Object.assign({},b.userData),S.geometry=x}let w=c[_];x.setAttribute(_,new ui(w.array,w.itemSize,w.normalized))}Tt.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),f.push(S)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},_p="glTF",$a=12,gp={JSON:1313821514,BIN:5130562},wh=class{constructor(e){this.name=vt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,$a),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==_p)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-$a,r=new DataView(e,$a),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===gp.JSON){let l=new Uint8Array(e,$a+a,o);this.content=n.decode(l)}else if(c===gp.BIN){let l=$a+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Th=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=vt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let d=Ch[u]||u.toLowerCase();o[d]=a[u]}for(let u in e.attributes){let d=Ch[u]||u.toLowerCase();if(a[u]!==void 0){let h=n.accessors[e.attributes[u]],f=Vr[h.componentType];l[d]=f.name,c[d]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,h){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let y=f.attributes[g],m=c[g];m!==void 0&&(y.normalized=m)}d(f)},o,l,In,h)})})}},Ah=class{constructor(){this.name=vt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Eh=class{constructor(){this.name=vt.KHR_MESH_QUANTIZATION}},il=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,d=(n-t)/u,h=d*d,f=h*d,g=e*l,y=g-l,m=-2*f+3*h,p=f-h,v=1-m,S=p-h+d;for(let x=0;x!==o;x++){let _=a[y+x+o],w=a[y+x+c]*u,b=a[g+x+o],M=a[g+x]*u;r[x]=v*_+S*w+m*b+p*M}return r}},y_=new zt,Rh=class extends il{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return y_.fromArray(r).normalize().toArray(r),r}},ni={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Vr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},bp={9728:Yt,9729:Zt,9984:oc,9985:Nr,9986:qs,9987:Bn},xp={33071:$n,33648:vr,10497:Pn},ih={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ch={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},_s={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},M_={CUBICSPLINE:void 0,LINEAR:Ns,STEP:Fs},sh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function S_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new St({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ei})),i.DefaultMaterial}function Js(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ri(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function w_(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let d=e[l];if(n){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(h)}if(s){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(h)}if(r){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],d=l[1],h=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function T_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function A_(i){let e,t=i.extensions&&i.extensions[vt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+rh(t.attributes):e=i.indices+":"+rh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+rh(i.targets[n]);return e}function rh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ph(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function E_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var R_=new Ve,Ih=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new __,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Xi(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new La(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Cr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Js(r,o,s),Ri(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[vt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ki.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=ih[s.type],o=Vr[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new sn(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=ih[s.type],l=Vr[s.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,h=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,y,m;if(f&&f!==d){let p=Math.floor(h/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,S=t.cache.get(v);S||(y=new l(o,p*f,s.count*f/u),S=new Ar(y,f/u),t.cache.add(v,S)),m=new Er(S,c,h%f/u,g)}else o===null?y=new l(s.count*c):y=new l(o,h,s.count*c),m=new sn(y,c,g);if(s.sparse!==void 0){let p=ih.SCALAR,v=Vr[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,_=new v(a[1],S,s.sparse.count*p),w=new l(a[2],x,s.sparse.count*c);o!==null&&(m=new sn(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,M=_.length;b<M;b++){let P=_[b];if(m.setX(P,w[b*c]),c>=2&&m.setY(P,w[b*c+1]),c>=3&&m.setZ(P,w[b*c+2]),c>=4&&m.setW(P,w[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let h=(r.samplers||{})[a.sampler]||{};return u.magFilter=bp[h.magFilter]||Zt,u.minFilter=bp[h.minFilter]||Bn,u.wrapS=xp[h.wrapS]||Pn,u.wrapT=xp[h.wrapT]||Pn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Yt&&u.minFilter!==Zt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(h){return new Promise(function(f,g){t.parse(h,f,g)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(h){return new Promise(function(f,g){let y=f;t.isImageBitmapLoader===!0&&(y=function(m){let p=new ln(m);p.needsUpdate=!0,f(p)}),t.load(Ki.resolveURL(h,r.path),y,void 0,g)})})}let d=u.then(function(h){return l===!0&&o.revokeObjectURL(c),Ri(h,a),h.userData.mimeType=a.mimeType||E_(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[vt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[vt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[vt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new _i,Un.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new vi,Un.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return St}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[vt.KHR_MATERIALS_UNLIT]){let d=s[vt.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new Ie(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],In),o.opacity=h[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,Rt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=lt);let u=r.alphaMode||sh.OPAQUE;if(u===sh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===sh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==dt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new at(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==dt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==dt){let d=r.emissiveFactor;o.emissive=new Ie().setRGB(d[0],d[1],d[2],In)}return r.emissiveTexture!==void 0&&a!==dt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Rt)),Promise.all(l).then(function(){let d=new a(o);return r.name&&(d.name=r.name),Ri(d,r),t.associations.set(d,{materials:e}),r.extensions&&Js(s,d,r),d})}createUniqueName(e){let t=kt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[vt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return vp(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=A_(l),d=s[u];if(d)a.push(d.promise);else{let h;l.extensions&&l.extensions[vt.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=vp(new Ye,l,t),l.mode===ni.TRIANGLE_STRIP?h=h.then(f=>nh(f,Ha)):l.mode===ni.TRIANGLE_FAN&&(h=h.then(f=>nh(f,Or))),s[u]={primitive:l,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?S_(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let f=0,g=u.length;f<g;f++){let y=u[f],m=a[f],p,v=l[f];if(m.mode===ni.TRIANGLES||m.mode===ni.TRIANGLE_STRIP||m.mode===ni.TRIANGLE_FAN||m.mode===void 0){let S=r.isSkinnedMesh===!0,x=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");S&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=S&&x?new xa(y,v):new Ne(y,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===ni.LINES)p=new _a(y,v);else if(m.mode===ni.LINE_STRIP)p=new ki(y,v);else if(m.mode===ni.LINE_LOOP)p=new Bs(y,v);else if(m.mode===ni.POINTS)p=new qn(y,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&T_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ri(p,r),m.extensions&&Js(s,p,m),t.assignFinalMaterial(p),d.push(p)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&Js(s,d[0],r),d[0];let h=new et;r.extensions&&Js(s,h,r),t.associations.set(h,{meshes:e});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new cn(qt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Vs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ri(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let d=a[l];if(d){o.push(d);let h=new Ve;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new va(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let d=0,h=s.channels.length;d<h;d++){let f=s.channels[d],g=s.samplers[f.sampler],y=f.target,m=y.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;y.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(g),u.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){let h=d[0],f=d[1],g=d[2],y=d[3],m=d[4],p=[];for(let S=0,x=h.length;S<x;S++){let _=h[S],w=f[S],b=g[S],M=y[S],P=m[S];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let I=n._createAnimationTracks(_,w,b,M,P);if(I)for(let A=0;A<I.length;A++)p.push(I[A])}let v=new Ra(r,void 0,p);return Ri(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],d=l[1],h=l[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,R_)});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);if(u.userData.pivot!==void 0&&d.length>0){let f=u.userData.pivot,g=d[0];u.pivot=new G().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new Rr:l.length>1?u=new et:l.length===1?u=l[0]:u=new Tt,u!==l[0])for(let d=0,h=l.length;d<h;d++)u.add(l[d]);if(r.name&&(u.userData.name=r.name,u.name=a),Ri(u,r),r.extensions&&Js(n,u,r),r.matrix!==void 0){let d=new Ve;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new et;n.name&&(r.name=s.createUniqueName(n.name)),Ri(r,n),n.extensions&&Js(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,d=c.length;u<d;u++){let h=c[u];h.parent!==null?r.add(pp(h)):r.add(h)}let l=u=>{let d=new Map;for(let[h,f]of s.associations)(h instanceof Un||h instanceof ln)&&d.set(h,f);return u.traverse(h=>{let f=s.associations.get(h);f!=null&&d.set(h,f)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}_s[r.path]===_s.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(_s[r.path]){case _s.weights:u=Hi;break;case _s.rotation:u=Wi;break;case _s.translation:case _s.scale:u=gs;break;default:n.itemSize===1?u=Hi:u=gs;break}let d=s.interpolation!==void 0?M_[s.interpolation]:Ns,h=this._getArrayFromAccessor(n);for(let f=0,g=c.length;f<g;f++){let y=new u(c[f]+"."+_s[r.path],t.array,h,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ph(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Wi?Rh:il;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function C_(i,e,t){let n=e.attributes,s=new vn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new G(c[0],c[1],c[2]),new G(l[0],l[1],l[2])),o.normalized){let u=Ph(Vr[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new G,c=new G;for(let l=0,u=r.length;l<u;l++){let d=r[l];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],f=h.min,g=h.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){let y=Ph(Vr[h.componentType]);c.multiplyScalar(y)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Nn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function vp(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Ch[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return xt.workingColorSpace!==In&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${xt.workingColorSpace}" not supported.`),Ri(i,e),C_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?w_(i,e.targets,t):i})}var Hr=[15904596,8640455,15503746],yp=[13609080,12150601,7386271],Mp={library:[-.64,-.02],workshop:[.05,-.35],greenhouse:[.62,.07]};function Sp(i){let e=new et,t=[],n=new Map,s=new Map,r,a,o,c=!1,l,u="lamp",d=null,h=null,f=[],g=[],y=[],m=0,p=!1;function v(B){return n.has(B)||n.set(B,new St({color:B,roughness:.78})),n.get(B)}function S(B,O){return s.has(B)||s.set(B,O()),s.get(B)}function x(B,O,Y,Q,z,X,$,ee,J){let ne=new Ne(O,v(Y));return ne.position.set(Q,z,X),ne.scale.set($,ee,J),B.add(ne),ne}let _=(B,O,Y,Q,z,X,$,ee)=>x(B,S("box",()=>new un),O,Y,Q,z,X,$,ee),w=(B,O,Y,Q,z,X,$,ee)=>x(B,S("cyl",()=>new Ht(.5,.5,1,20)),O,Y,Q,z,X,$,ee),b=(B,O,Y,Q,z,X,$,ee)=>x(B,S("sphere",()=>new Gt(.5,16,12)),O,Y,Q,z,X,$,ee),M=(B,O,Y,Q,z,X,$,ee)=>x(B,S("cone",()=>new Ta(.5,1,7)),O,Y,Q,z,X,$,ee);function P(B,O){B.traverse(Y=>{Y.isMesh&&(Y.userData.pick=O,t.push(Y))})}function I(B,O,Y){w(e,8872270,B,.13*Y,O,.035*Y,.26*Y,.035*Y),b(e,6327670,B,.32*Y,O,.19*Y,.32*Y,.19*Y),b(e,8758406,B+.045*Y,.37*Y,O,.13*Y,.2*Y,.13*Y)}function A(B,O,Y){let[Q,z]=Mp[B],X=new et;e.add(X),X.position.set(Q,0,z);let $=Y.buildings[B];if(!$){P(_(X,11441789,0,.016,0,.43,.032,.34),"house:"+B);return}let ee=.32+$*.065;if(_(X,yp[O],0,ee/2,0,.45,ee,.34),_(X,5786955,0,ee+.012,0,.5,.035,.39),O===1&&w(X,9787977,.14,ee+.095,-.055,.072,.19,.072),O===2){let J=M(X,11721165,0,ee+.085,0,.53,.18,.43);J.rotation.y=.4}for(let J=0;J<2;J++)for(let ne=0;ne<4;ne++){let Ce=O===0?ne===3?"film":"lamp":O===1?"bell":"leaf",ge=Y.rooms[Ce],le=_(X,ge.style?Hr[ge.style-1]:5466984,-.158+ne*.105,.105+J*.15,.175,.068,.092,.013);_(X,14076327,le.position.x,le.position.y-.05,.187,.081,.012,.027)}_(X,7888972,0,.095,.182,.078,.19,.018),P(X,"house:"+B)}function E(B,O,Y,Q=e){w(Q,6186589,B,.15,O,.014,.3,.014),b(Q,Y,B,.31,O,.067,.075,.067)}function N(B,O,Y){let Q=Y==="\u79CB\u65E5\u94DC\u58F0";w(e,Y==="\u6D77\u6E7E\u6668\u5149"?7907757:5406339,0,-.126,0,2.74,.1,1.9),w(e,Q?12294514:9742986,-.05,-.055,0,2.44,.115,1.56),_(e,12892321,-.03,.009,.29,1.98,.024,.12);for(let X=0;X<11;X++)_(e,15326402,-.91+X*.17,.024,.29,.075,.003,.011);Object.keys(Mp).forEach((X,$)=>A(X,$,B));for(let[X,$,ee]of[[-.98,.06,.85],[-.91,-.29,.94],[-.35,-.48,1],[.37,-.5,.86],[.97,-.12,.86],[.93,.32,.7]])I(X,$,ee);for(let X=0;X<8;X++)_(e,9926486,.8+X*.047,.018,.53,.04,.042,.13);if(r?(r.position.set(-.57,.008,.55),e.add(r)):a||(a=new Qi().loadAsync("park-island.glb").then(({scene:X})=>{let $=new vn().setFromObject(X),ee=$.getSize(new G),J=$.getCenter(new G);r=new et;let ne=.49/Math.max(ee.x,ee.z);X.scale.setScalar(ne),X.position.set(-J.x*ne,-$.min.y*ne,-J.z*ne),r.add(X),l||(r.position.set(-.57,.008,.55),e.add(r),i())}).catch(()=>{})),(B.street||O==="lamp")&&E(-.36,.24,Hr[(B.rooms.lamp.style||1)-1]),B.garden||O==="leaf"){let X=Hr[(B.rooms.leaf.style||1)-1],$=new et;$.name="city-rain-garden",e.add($),_($,5602910,.56,.014,.33,.54,.028,.22);for(let ee=0;ee<4;ee++){let J=.38+ee*.11,ne=.33+(ee%2?.045:-.035);I(J,ne,.48+ee%2*.08),b($,X,J,.22,ne+.02,.085,.075,.085),b($,16643032,J+.03,.25,ne-.01,.045,.045,.045)}}o=new et,e.add(o),w(o,11893855,0,.04,0,.032,.08,.032),b(o,15847339,0,.098,0,.04,.04,.04),u=O==="leaf"||B.garden&&!B.street&&O!=="lamp"?"leaf":"lamp",o.position.set(u==="leaf"?.2:-.81,0,.27),c=!!O||B.street||B.garden}let C,F,H;function W(B){if(F){d==="leaf"&&(B=!1),B?F.removeFromParent():e.add(F),H&&(H.position.set(...B?[-2.5/3.5,.51/3.5,-2.96/3.5]:[-.12,.35,-.18]),H.scale.setScalar(B?.48:1));for(let O of t)O.userData.bedroomHit?O.layers.set(B?0:1):O.userData.artHit||O.layers.set(B?1:0)}}function j(B,O,Y,Q){F=new et,e.add(F);let z=B==="leaf"?2:B==="bell"?1:0,X=yp[z];_(F,7956055,0,-.025,0,1.72,.08,1.16);for(let le=0;le<15;le++)_(F,le%2?13479303:12952190,-.8+le*.114,.023,0,.11,.023,1.14);_(F,X,-.82,.38,0,.06,.72,1.16);for(let[le,xe]of[[-.63,.33],[.63,.33]])_(F,X,le,.38,-.53,xe,.72,.06);_(F,X,0,.14,-.53,.99,.24,.06),_(F,X,0,.68,-.53,1,.13,.06);for(let le=0;le<5;le++)_(F,7362888,-.46+le*.23,.45,-.53,.016,.38,.065);if(_(F,7362888,0,.42,-.53,.99,.018,.065),_(F,14666664,0,.265,-.5,1.04,.031,.16),B==="leaf"){let le=new St({color:Q==="leaf"?7972013:10996675,transparent:!0,opacity:.22,roughness:.25,depthWrite:!1});l=new Ne(S("box",()=>new un),le),l.position.set(0,.45,-.56),l.scale.set(.98,.34,.012),F.add(l),g.push({material:le,isGlass:!0});let xe=new et;xe.name="nursery-window-garden",F.add(xe),_(xe,Q==="leaf"?3889250:5600634,0,.46,-1.12,1.35,.66,.02),_(xe,4996916,0,.29,-.84,1.16,.06,.48);let ye=Hr[(O.style||1)-1],Qe=Y.garden||Q==="leaf";for(let Fe=0;Fe<5;Fe++){let Xe=new et;Xe.position.set(-.34+Fe*.17,.31,-.78-Fe%2*.07),w(Xe,4422745,0,.07,0,.022,.14,.022),b(Xe,6532472,0,.15,0,.115,.13,.115),Qe&&(b(Xe,9359767,-.042,.2,.02,.082,.09,.082),b(Xe,ye,.036,.225,.02,.076,.076,.076),b(Xe,16774100,-.015,.245,.03,.042,.042,.042)),Xe.scale.setScalar(Q==="leaf"?.25:Qe?1:.38),xe.add(Xe),y.push(Xe)}if(Q==="leaf"){p=!0,m=0,h=new et,h.name="nursery-rain-preview",F.add(h);for(let Fe=0;Fe<18;Fe++){let Xe=_(h,14480636,-.44+Fe%9*.11,.58-Math.floor(Fe/9)*.14,-.64-Fe%3*.05,.009,.095,.009);Xe.rotation.z=-.14,Xe.userData.phase=Fe*.17,f.push(Xe)}for(let Fe=0;Fe<2;Fe++){let Xe=new Ne(S("ripple",()=>new Gi(.055,.072,24).rotateX(-Math.PI/2)),new dt({color:14874364,transparent:!0,opacity:.75,side:lt,depthWrite:!1}));Xe.position.set(-.12,.355,-.18),Xe.userData.phase=Fe*.5,F.add(Xe),g.push(Xe)}}}else l=_(F,9745065,0,.45,-.59,.98,.34,.012);B==="lamp"&&Y.street&&E(.28,-.565,Hr[(Y.rooms.lamp.style||1)-1],F);let $=new et;F.add($),_($,11634530,-.12,.32,-.18,.74,.046,.38);for(let le of[-.42,.17])for(let xe of[-.32,-.035])_($,8807756,le,.17,xe,.032,.32,.032);P($,"object");let ee=new et;F.add(ee),w(ee,10318673,.36,.16,.22,.25,.11,.25),w(ee,6837315,.36,.075,.22,.12,.15,.12),P(ee,"sit");for(let[le,xe,ye,Qe,Fe,Xe,ke]of[["object",-2.65,.46,-3.03,1.78,.28,.92],["sit",.12,.38,-2.04,1.94,.52,2.26]]){let Pt=_(e,0,xe/3.5,ye/3.5,Qe/3.5,Fe/3.5,Xe/3.5,ke/3.5);Pt.visible=!1,Pt.userData.bedroomHit=!0,Pt.layers.set(1),P(Pt,le)}if(!O.style)return;let J=new et;H=J,e.add(J),J.position.set(-.12,.35,-.18),J.rotation.y=O.turn*Math.PI/4;let ne=O.image.startsWith("builtin:")?Number(O.image.at(-1)):O.style-1,Ce=Hr[ne],ge=[];if(B==="lamp"){w(J,7955278,0,.018,0,.2,.036,.2),ge.push(w(J,Ce,0,.142,0,.23,.22,.23));for(let le=0;le<8;le++){let xe=le*Math.PI/4;_(J,12753513,Math.sin(xe)*.113,.14,Math.cos(xe)*.113,.008,.215,.008)}w(J,9927510,0,.257,0,.22,.018,.22)}else if(B==="leaf"){w(J,11564114,0,.06,0,.22,.12,.22);for(let le=0;le<5;le++){let xe=le*1.26,ye=b(J,le%2?8566665:5738099,Math.sin(xe)*.064,.18+le*.02,Math.cos(xe)*.064,.1,.22,.08);ye.rotation.z=Math.cos(xe)*.55,ge.push(ye)}}else if(B==="bell"){_(J,6967619,0,.2,0,.025,.4,.025),_(J,11373409,0,.4,0,.4,.023,.024);for(let le=0;le<3;le++){let xe=-.15+le*.15;_(J,10849649,xe,.36,0,.006,.08,.006),ge.push(w(J,Ce,xe,.24,0,.041,.16+le*.036,.041))}}else _(J,7954507,0,.18,0,.42,.35,.034),ge.push(_(J,Ce,0,.18,.022,.37,.3,.012));C=v(Ce).clone();for(let le of ge)le.material=C;P(J,"object"),J.traverse(le=>le.userData.artHit=!0)}function k(){for(let B of g)B.material.dispose();g.length=0,f.length=0,y.length=0,h=null,p=!1}return{group:e,targets:t,bedroom:W,animated:()=>!!o&&c||p,show(B,O,Y,Q){k(),e.clear(),t.length=0,o=null,l=null,F=null,H=null,d=O??null,C?.dispose(),C=null,O?j(O,B.rooms[O],B,Y):N(B,Y,Q)},texture(B){C&&(C.map=B,C.color.set(16777215),C.needsUpdate=!0)},tick(B){if(o&&c){let O=Math.min(1,B%10/5);o.position.x=u==="leaf"?.2+O*.36:-.81+O*.45}if(p){m||(m=B);let O=Math.max(0,B-m),Y=Math.min(1,O/1.8),Q=Y*Y*(3-2*Y);for(let z=0;z<y.length;z++){let X=.25+.75*Math.min(1,Q*(1+z*.08));y[z].scale.setScalar(X)}for(let z of f){let X=(O*1.9+z.userData.phase)%1;z.position.y=.62-X*.36}for(let z of g){if(z.isGlass)continue;let X=(O*.85+z.userData.phase)%1;z.scale.setScalar(.8+X*2.4),z.material.opacity=(1-X)*.75}}},dispose(){k(),C?.dispose(),C=null;for(let B of n.values())B.dispose();n.clear();for(let B of s.values())B.dispose();s.clear(),e.clear(),t.length=0}}}var Qa=null;function wp(){if(Qa&&Qa.state!=="closed")return Qa;let i=globalThis.AudioContext||globalThis.webkitAudioContext;if(!i)return null;try{return Qa=new i,Qa}catch{return null}}var Lh=1800;function P_(){let i=[],e=[],t=[];for(let a=0;a<=12;a++){let o=(a/12-.5)*Math.PI,c=Math.sin(o),l=Math.cos(o);for(let u=0;u<=44;u++){let d=75+210*u/44,h=d*Math.PI/180;i.push(18*l*Math.sin(h),18*c,-18*l*Math.cos(h));let f=Math.min(1,Math.max(0,(Math.min(d,360-d)-75)/15));e.push(f*f*(3-2*f));let g=a*45+u;u&&a&&t.push(g-44-2,g-44-1,g,g-44-2,g,g-1)}}let r=new Ye;return r.setAttribute("position",new Ae(i,3)),r.setAttribute("coverage",new Ae(e,1)),r.setIndex(t),r}function I_(){let i=null,e=null,t=null,n=0;function s(){if(clearTimeout(n),e)try{e.stop(),e.disconnect()}catch{}if(t)try{t.disconnect()}catch{}e=t=null,i=null}function r(a,o){if(document.hidden)return;let c=wp();if(c)try{(!e||i!==c)&&(s(),i=c,e=i.createOscillator(),t=i.createGain(),e.type="sine",t.gain.value=0,e.frequency.value=a?196:247,e.connect(t),t.connect(i.destination),e.start()),i.resume().catch(()=>{});let l=i.currentTime,u=Math.max(.22,o),d=t.gain;if(d.cancelAndHoldAtTime)d.cancelAndHoldAtTime(l);else{let h=d.value;d.cancelScheduledValues(l),d.setValueAtTime(h,l)}e.frequency.setTargetAtTime(a?247:196,l,.24),d.linearRampToValueAtTime(.035,l+Math.min(.22,u*.4)),d.linearRampToValueAtTime(0,l+u),clearTimeout(n),n=setTimeout(s,1e3*u+200)}catch{s()}}return{play:r,close:s}}function Tp(i=!0){let e=document.createElement("canvas");e.width=768,e.height=144;let t=e.getContext("2d"),n=new $t(e),s=new Ne(new Ot(.94,.176),new dt({map:n,transparent:!0,depthTest:!1,depthWrite:!1,side:lt}));s.userData.pick="@surround",s.renderOrder=10001;function r(a){t.clearRect(0,0,768,144),t.fillStyle="#183839",t.beginPath(),t.roundRect(1,1,766,142,70),t.fill(),t.fillStyle="#ffeac0",t.font="500 48px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(a?i?"\u6253\u5F00\u623F\u95F4 \xB7 180\xB0":"\u8FD4\u56DE 180\xB0 \u666F\u89C2":i?"\u5173\u95ED\u623F\u95F4 \xB7 360\xB0":"\u5C55\u5F00 360\xB0 \u5168\u666F",384,74,685),n.needsUpdate=!0}return r(!1),{mesh:s,rename:r,dispose(){s.removeFromParent(),s.geometry.dispose(),s.material.dispose(),n.dispose()}}}function Ap(i,e){let t=P_(),n={value:1},s=new ot({side:lt,forceSinglePass:!0,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,blending:ic,blendSrc:e?Na:Ua,blendDst:Dr,blendSrcAlpha:e?Na:sc,blendDstAlpha:Dr,uniforms:{fade:n},vertexShader:"attribute float coverage;varying float rim;void main(){rim=coverage;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float fade;varying float rim;void main(){gl_FragColor=vec4(.058,.103,.115,rim*fade);}"}),r=new Ne(t,s);r.renderOrder=850,r.frustumCulled=!1,i.add(r);let a=new Ye;a.setAttribute("position",new Ae([-1,-1,0,3,-1,0,-1,3,0],3));let o={value:0},c=new ot({blending:Ji,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{fill:o},vertexShader:"void main(){gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:"uniform float fill;void main(){vec3 dusk=mix(vec3(.052,.091,.105),vec3(.095,.145,.153),.5);gl_FragColor=vec4(dusk*fill,fill);}"}),l=new Ne(a,c);l.frustumCulled=!1,l.renderOrder=-1e4,l.visible=!1,i.add(l);let u=I_(),d=!1,h=0,f=0,g=null;function y(v=!0){return d=!d,v?u.play(d,Lh*Math.abs(Number(d)-h)/1e3):u.close(),d}function m(v,S,x,_=!0){let w=g===null?0:Math.max(0,Math.min(90,v-g));g=v,h=d?Math.min(1,h+w/Lh):Math.max(0,h-w/Lh),f=h*h*(3-2*h),n.value=1-f,o.value=f,l.visible=_&&e&&f>0,r.visible=_&&(!e||f>0)&&f<1,r.visible&&(S.updateWorldMatrix(!0,!1),r.position.copy(x).applyMatrix4(S.matrixWorld),S.getWorldQuaternion(r.quaternion)),_||(g=null)}function p(){u.close(),r.removeFromParent(),l.removeFromParent(),t.dispose(),s.dispose(),a.dispose(),c.dispose()}return{tick:m,toggle:y,dispose:p,silence:u.close,get degrees(){return d?360:180},get mix(){return f}}}var es=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var v=new Uint8Array(p.length),S=0;S<p.length;++S){var x=p.charCodeAt(S);v[S]=x>96?x-97:x>64?x-39:x+4}for(var _=0,S=0;S<p.length;++S)v[_++]=v[S]<60?n[v[S]]:(v[S]-60)*64+v[++S];return v.buffer.slice(0,_)}function c(p,v,S,x,_,w,b){var M=p.exports.sbrk,P=x+3&-4,I=M(P*_),A=M(w.length),E=new Uint8Array(p.exports.memory.buffer);E.set(w,A);var N=v(I,x,_,A,w.length);if(N==0&&b&&b(I,P,_),S.set(E.subarray(I,I+x*_)),M(I-M(0)),N!=0)throw new Error("Malformed buffer data: "+N)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],h=0;function f(p){var v={object:new Worker(p),pending:0,requests:{}};return v.object.onmessage=function(S){var x=S.data;v.pending-=x.count,v.requests[x.id][x.action](x.value),delete v.requests[x.id]},v}function g(p){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),S=new Blob([v],{type:"text/javascript"}),x=URL.createObjectURL(S),_=d.length;_<p;++_)d[_]=f(x);for(var _=p;_<d.length;++_)d[_].object.postMessage({});d.length=p,URL.revokeObjectURL(x)}function y(p,v,S,x,_){for(var w=d[0],b=1;b<d.length;++b)d[b].pending<w.pending&&(w=d[b]);return new Promise(function(M,P){var I=new Uint8Array(S),A=++h;w.pending+=p,w.requests[A]={resolve:M,reject:P},w.object.postMessage({id:A,count:p,size:v,source:I,mode:x,filter:_},[I.buffer])})}function m(p){var v=p.data;self.ready.then(function(S){if(!v.id)return self.close();try{var x=new Uint8Array(v.count*v.size);c(S,S.exports[v.mode],x,v.count,v.size,v.source,S.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:x},[x.buffer])}catch(_){self.postMessage({id:v.id,count:v.count,action:"reject",value:_})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,v,S,x,_){c(r,r.exports.meshopt_decodeVertexBuffer,p,v,S,x,r.exports[l[_]])},decodeIndexBuffer:function(p,v,S,x){c(r,r.exports.meshopt_decodeIndexBuffer,p,v,S,x)},decodeIndexSequence:function(p,v,S,x){c(r,r.exports.meshopt_decodeIndexSequence,p,v,S,x)},decodeGltfBuffer:function(p,v,S,x,_,w){c(r,r.exports[u[_]],p,v,S,x,r.exports[l[w]])},decodeGltfBufferAsync:function(p,v,S,x,_){return d.length>0?y(p,v,S,u[x],l[_]):a.then(function(){var w=new Uint8Array(p*v);return c(r,r.exports[u[x]],w,p,v,S,r.exports[l[_]]),w})}}})();function Ep(i,e){let t={value:new Ve},n={value:0},s=new Set;i.traverse(h=>{h.material&&s.add(h.material)});for(let h of s){let f=h.name.replace(/^Glade_/,"");(f==="Canopy"||f==="Fronds")&&(h.transparent=!1,h.alphaTest=.32,h.depthWrite=!0),h.onBeforeCompile=g=>{Object.assign(g.uniforms,{forestLocal:t,forestTime:n});let y=`uniform mat4 forestLocal; varying vec3 forestPoint;
`;g.vertexShader=y+g.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
        forestPoint=(forestLocal*modelMatrix*vec4(transformed,1.)).xyz;`),g.fragmentShader=y+`uniform float forestTime;
#define GLADE_`+f+`
`+g.fragmentShader.replace("#include <opaque_fragment>",`
       vec3 p=forestPoint;
       vec3 n=normalize(mat3(forestLocal)*(normal*mat3(viewMatrix)));
       float range=length(p.xz);
       float slot=exp(-pow((p.x+0.24*p.z-1.2)/4.5,2.));
       float breakup=.5+.5*sin(p.x*2.6+p.z*.72+sin(p.z*1.7))*sin(p.z*2.1-p.x*.84);
       float sky=.19+.23*max(n.y,0.)+.30*max(dot(n,normalize(vec3(.61,.49,-.72))),0.);
       vec3 lit=diffuseColor.rgb*vec3(.60,.81,1.)*sky*(.61+.33*slot+.17*breakup);
       #ifdef GLADE_Litter
         float hollow=exp(-abs(p.x-(1.05-.22*p.z+.75*sin(-p.z*.41-.8)))*.83);
         lit*=mix(vec3(.60,.77,.74),vec3(.39,.54,.60),hollow);
         vec2 fall=p.xz-vec2(-1.95,-1.20);
         float along=clamp(dot(fall,vec2(.35,-.937)),0.,4.95);
         lit*=.54+.46*smoothstep(.18,.90,length(fall-along*vec2(.35,-.937)));
         lit+=vec3(.008,.012,.016)*hollow*smoothstep(3.,7.,-p.z)*pow(max(0.,n.y),8.)*smoothstep(.68,.99,breakup);
       #endif
       #ifdef GLADE_Fallen
         float fleck=.5+.5*sin(p.x*37.+p.z*18.)*cos(p.z*42.-p.x*11.);
         lit*=vec3(.70,.85,.78)*(.33+.53*fleck);
       #endif
       #ifdef GLADE_Fern
         lit*=vec3(.85,1.25,.97);
       #endif
       #ifdef GLADE_Sapwood
         float grain=.58+.34*abs(sin(p.y*79.+p.x*58.+sin(p.x*27.)));
         lit*=grain;
       #endif
       #ifdef GLADE_Water
         float drift=sin(p.z*4.4+p.x*3.2+forestTime*.23+sin(p.x*5.8+p.z*1.2));
         float cloud=.5+.5*sin(p.x*6.85+sin(p.z*1.28)*1.17+drift*.11);
         float window=exp(-pow((p.x-2.35+p.z*.10)/1.45,2.))*.74+.1;
         float shimmer=smoothstep(.42,.96,cloud)*window*(.47+.23*drift);
         lit=mix(vec3(.009,.017,.019),vec3(.075,.115,.165),shimmer);

       #endif
       float mist=1.-exp(-max(0.,range-5.)*(.031+.008*slot));
       vec3 haze=mix(vec3(.020,.043,.059),vec3(.068,.123,.185),slot*.66+.18);
       outgoingLight=mix(lit,haze,mist);
       #ifdef GLADE_Distance
         float back=smoothstep(29.,35.,range);
         outgoingLight=mix(vec3(dot(diffuseColor.rgb,vec3(.21,.72,.07))),diffuseColor.rgb,.44)*mix(vec3(.40,.51,.52),vec3(.57,.64,.71),back)+mix(vec3(.007,.013,.020),vec3(.017,.030,.044),back);
       #endif
       #include <opaque_fragment>`)},h.customProgramCacheKey=()=>"rain-hollow-"+f}for(let h of e.children)h.visible=!1;let r=new Ne(new Gt(45,32,16),new ot({side:Wt,depthWrite:!1,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;void main(){vec3 d=normalize(v);
     float opening=pow(max(dot(d,normalize(vec3(.42,.25,-1.))),0.),9.);
     vec3 c=mix(vec3(.040,.073,.105),vec3(.10,.17,.26),smoothstep(-.03,.48,d.y));
     c+=vec3(.073,.11,.15)*opening;gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
   }`}));r.renderOrder=-100,i.add(r);let a=211,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,c=[],l=[];for(let[h,f,g,y]of[[-.15,-4.55,1.12,23],[.6,-6.8,1.15,7],[4.2,-15,2,4],[-5,4,1.6,6]])for(let m=0;m<y;m++)c.push(h+(o()-.5)*2*g,.25+o()**1.6*1.25,f+(o()-.5)*2*g),l.push(o()*6.28);let u=new Ye;u.setAttribute("position",new Ae(c,3)),u.setAttribute("phase",new Ae(l,1));let d=new qn(u,new ot({transparent:!0,depthWrite:!1,uniforms:{time:n},vertexShader:"attribute float phase;uniform float time;varying float a;void main(){vec3 p=position;p.x+=.11*sin(time*.29+phase);p.y+=.085*cos(time*.37+phase);vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;a=.22+.76*pow(.5+.5*sin(phase+time*.79),2.);gl_PointSize=clamp(42./max(1.,-mv.z),2.,7.);}",fragmentShader:"varying float a;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>=1.)discard;gl_FragColor=vec4(mix(vec3(.47,.72,.21),vec3(.91,.97,.53),1.-smoothstep(0.,.44,r)),a*(1.-smoothstep(.12,1.,r)));}"}));return i.add(d),h=>{e.updateWorldMatrix(!0,!1),t.value.copy(e.matrixWorld).invert(),n.value=h}}function Rp(i){let e;try{e=new Worker("room-decoder.js")}catch{return{decoder:es,close(){}}}let t=new Map,n=0;function s(){e?.terminate(),e=null,i.removeEventListener("abort",s);for(let o of t.values())o.reject(new DOMException("Room closed","AbortError"));t.clear()}function r(){e?.terminate(),e=null;for(let o of t.values())o.retry();t.clear()}return e.onerror=o=>{o.preventDefault(),r()},e.onmessageerror=r,e.onmessage=({data:o})=>{let c=t.get(o.id);c&&(t.delete(o.id),o.error?c.retry():c.resolve(o.result))},i.addEventListener("abort",s,{once:!0}),{decoder:{supported:es.supported,ready:es.ready,decodeGltfBufferAsync(o,c,l,u,d){i.throwIfAborted();let h=()=>es.decodeGltfBufferAsync(o,c,l,u,d);return e?new Promise((f,g)=>{let y=++n,m=l.slice();t.set(y,{resolve:f,reject:g,retry:()=>h().then(f,g)});try{e.postMessage({id:y,count:o,stride:c,bytes:m,mode:u,filter:d},[m.buffer])}catch{r()}}):h()}},close:s}}var L_=new Qi().setMeshoptDecoder(es);async function Cp(i){let{decoder:e,close:t}=Rp(i),n;try{let s=await fetch("nature/seated-room.glb",{signal:i});if(!s.ok)throw Error("Room bundle "+s.status);let r=await s.arrayBuffer();i.throwIfAborted(),{scene:n}=await new Qi().setMeshoptDecoder(e).parseAsync(r,new URL(".",s.url).href)}finally{t()}return i.aborted&&(ys(n),i.throwIfAborted()),n.traverse(s=>{for(let r of[].concat(s.material??[]))r.userData.drawState&&Object.assign(r,r.userData.drawState),r.transparent||(r.forceSinglePass=!0)}),n}var D_={forest:.34,camp:.43,aurora:.42,stars:.4,fireworks:.42,citynight:.48};function F_(i,e){if(!e)return;let t=new Set;i.traverse(n=>{let s=n.material;if(!n.geometry?.hasAttribute("branchUV")||t.has(s))return;t.add(s);let r=s.onBeforeCompile,a=s.customProgramCacheKey();s.onBeforeCompile=function(o,c){r.call(this,o,c),o.uniforms.boughMap={value:e},o.vertexShader=`attribute vec2 branchUV;varying vec2 boughUV;
`+o.vertexShader.replace(/void main\s*\(\s*\)\s*\{/,u=>u+"boughUV=branchUV;");let l=`if(boughUV.x>=0.){vec4 leaf=texture2D(boughMap,boughUV);if(leaf.a<.115)discard;
       gl_FragColor.rgb*=.73+.48*clamp(leaf.g*2.5,0.,1.);}
     `;o.fragmentShader=`uniform sampler2D boughMap;varying vec2 boughUV;
`+o.fragmentShader.replace("#include <tonemapping_fragment>",l+"#include <tonemapping_fragment>")},s.customProgramCacheKey=()=>a+"|bough-cutout",s.needsUpdate=!0})}function ys(i){let e=new Set,t=new Set,n=[];i.removeFromParent(),i.traverse(r=>{r.isInstancedMesh&&n.push(r),r.geometry&&e.add(r.geometry);for(let a of[].concat(r.material||[]))t.add(a)}),n.forEach(r=>r.dispose()),e.forEach(r=>r.dispose());let s=new Set;t.forEach(r=>{for(let a of Object.values(r))a?.isTexture&&s.add(a);if(r.uniforms)for(let a of Object.values(r.uniforms))a?.value?.isTexture&&s.add(a.value);r.dispose()}),s.forEach(r=>{r.dispose(),r.source?.data?.close?.()})}function Dh(i,e,t){let n=new AbortController,s=null,r=null,a=!1,o="loading",c=setTimeout(()=>{o==="loading"&&(o="fallback",n.abort(),t())},5e3);async function l(){try{let u=await fetch("/xr/creation/nature/"+e+"-atelier.glb",{signal:n.signal});if(!u.ok)throw Error("HTTP "+u.status);let d=await u.arrayBuffer();if(a||o!=="loading")return;let h=await L_.parseAsync(d,new URL(".",u.url).href);if(a||o!=="loading"){ys(h.scene);return}r=h.scene;let f=new Set;r.traverse(m=>{for(let p of[].concat(m.material||[]))f.add(p)});let g=[...f].find(m=>m.name==="Glade_PropSurface"),y=[...f].filter(m=>m.name.startsWith("Boughs ")||m.name.startsWith("Grove bark ")||m.name==="Glade_Canopy"||m.name==="Glade_Bark");if(!g?.map||!g.normalMap||!g.roughnessMap||y.some(m=>!m.map))throw ys(r),r=null,Error("Incomplete landscape surface atlas");e==="forest"?s=Ep(r,i.root):(f.forEach(m=>{m.color.multiplyScalar(D_[e]??1),e==="deep"&&m.color.multiply({r:.73,g:.93,b:1.05})}),F_(i.root,[...f].find(m=>m.name.startsWith("Boughs "))?.map)),i.root.traverse(m=>{m.userData.coarseBank&&(m.visible=!1)}),r.visible=!1,i.root.add(r),o="ready",t()}catch(u){!a&&o==="loading"&&(o="fallback",console.warn("Blender landscape unavailable",e,u.message),t())}finally{clearTimeout(c)}}return l(),{root:i.root,get ready(){return i.ready&&o!=="loading"},get error(){return i.error},get detail(){return o},update(u,d,h){i.update(u,d,h),r&&(r.visible=h),h&&s&&s(u)},dispose(){a=!0,clearTimeout(c),n.abort(),r&&ys(r),i.dispose()}}}function Pp(i=0){let e=(Math.imul(i+1,2654435761)^2654435769)>>>0;function t(){return e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296}function n(F,H){return F+(H-F)*t()}let s=new et,r=new G(0,1,0),a=n(3.9,5.3),o=n(.5,1.2),c=t()*Math.PI*2,l=Math.cos(c),u=Math.sin(c),d=6+Math.floor(t()*4),h=n(.16,.2),f=h*.55;function g(F){let H=Math.pow(F,1.7);return new G(l*o*H,F*a,u*o*H)}function y(F){return h+(f-h)*F}let m=new St({color:9071178,roughness:.95}),p=new St({color:7690558,roughness:.95});for(let F=0;F<d;F++){let H=F/d,W=(F+1)/d,j=g(H),k=g(W),B=new G().subVectors(k,j),O=B.length();B.normalize();let Y=new Ht(y(W),y(H),O*1.08,7,1,!0),Q=new Ne(Y,F%2===0?m:p);Q.quaternion.setFromUnitVectors(r,B),Q.position.copy(j).add(k).multiplyScalar(.5),s.add(Q)}let v=new et,S=g(1),x=g(1-1/d),_=new G().subVectors(S,x).normalize();v.position.copy(S),v.quaternion.setFromUnitVectors(r,_),s.add(v);let w=new Ie(2972714).lerp(new Ie(3832373),t()),b=w.clone().offsetHSL(.01,.05,.035),M=new St({color:w,roughness:.9,side:lt}),P=new St({color:b,roughness:.9,side:lt});function I(F,H){let W=[],j=[],k=[],B=2.4/F;function O(Q,z,X,$){let ee=W.length/3;return W.push(Q,z,X),j.push($,$*.97,$*.79),ee}for(let Q=0;Q<=20;Q++){let z=Q/20,X=z*F,$=B*Math.sin(X),ee=B*(1-Math.cos(X)),J=.026*(1-.82*z),ne=O(-J,$,ee,1.2);O(J,$,ee,.98),Q&&k.push(ne-2,ne-1,ne,ne-1,ne+1,ne)}for(let Q=0;Q<19;Q++)for(let z of[-1,1]){let X=.06+(Q+n(0,.4))*.047,$=X*F,ee=B*Math.sin($),J=B*(1-Math.cos($)),ne=(.12+.42*Math.sin(Math.PI*X)**.65)*n(.79,1.1),Ce=.16+.19*X,ge=.038+.019*(1-X),le=n(.7,1.14),xe=z*ne,ye=Ce*Math.cos($),Qe=Ce*Math.sin($)+ne*H,Fe=O(0,ee,J,le*.63);O(xe*.48,ee+.5*ye-ge,J+.5*Qe,le*.75),O(xe*.46,ee+.54*ye,J+.55*Qe+ge*.36,le),O(xe*.43,ee+.55*ye+ge,J+.51*Qe,le*.93),O(xe,ee+ye-ne*.22,J+Qe+ne*.26,le*.94),k.push(Fe,Fe+1,Fe+2,Fe,Fe+2,Fe+3,Fe+1,Fe+4,Fe+2,Fe+2,Fe+4,Fe+3)}let Y=new Ye;return Y.setAttribute("position",new Ae(W,3)),Y.setAttribute("color",new Ae(j,3)),Y.setIndex(k),Y.computeVertexNormals(),Y}let A=11+Math.floor(t()*3);for(let F=0;F<A;F++){let H=F/A*Math.PI*2+n(-.25,.25),W=t(),j=.4+W*.95,k=.85+W*.8+n(-.1,.1),B=new Ne(I(k,n(.15,.3)),F%2===0?M:P);B.scale.setScalar(n(.85,1.1)),B.rotation.order="YXZ",B.rotation.y=H,B.rotation.x=j,B.rotation.z=n(-.15,.15),B.position.y=.05,v.add(B)}let E=new St({color:6047017,roughness:.85}),N=new Gt(.11,7,5),C=2+Math.floor(t()*3);for(let F=0;F<C;F++){let H=new Ne(N,E),W=t()*Math.PI*2,j=n(.12,.22);H.position.set(Math.cos(W)*j,n(-.14,-.04),Math.sin(W)*j),H.scale.setScalar(n(.8,1.1)),v.add(H)}return s.traverse(function(F){F.isMesh&&(F.castShadow=!0)}),s}function sl(i){let e=[],t=[],n=[],s=i==="stars",r=i==="deep",a=(s?[1976374,3753044,5595248]:r?[2713203,3306882,4358283]:[7761241,7636087,10726320]).map(c=>new Ie(c));for(let c=0;c<3;c++){let l=e.length/3,u=192;for(let d=0;d<=u;d++){let h=d/u*Math.PI*2,f=Math.max(0,Math.cos(h*3+c*1.7)*.38+Math.sin(h*5+.65)*.27+.42),g=Math.sin(h*13+.9*c)*.23+Math.sin(h*29+c)*.1+Math.cos(h*47)*.06,y=19+c*5+1.9*Math.sin(h*5+c),m=r?1.4+1.2*f+g:Math.max(-.15,(c===0?2.3:3.8)*f+g-.57),p=Math.max(0,m)*.042*(Math.sin(h*73+c)+.7*Math.sin(h*86-c)),v=Math.sin(h),S=-Math.cos(h);for(let x=0;x<3;x++){let _=x*.5,w=y+_*(c===0?3.2:2.3);e.push(v*w,x===0?-.25:(m+p)*(x===1?.53:1),S*w);let b=a[c].clone().multiplyScalar(.65+.35*_+.12*Math.sin(h*12+.8*_)+.085*Math.sin(h*38+1.7*_));t.push(b.r,b.g,b.b)}if(d)for(let x=0;x<2;x++){let _=l+d*3+x;n.push(_-3,_,_-2,_,_+1,_-2)}}}let o=new Ye;return o.setAttribute("position",new Ae(e,3)),o.setAttribute("color",new Ae(t,3)),o.setIndex(n),new Ne(o,new dt({vertexColors:!0,side:lt}))}function Ip(i){let e=[],t=[],n=[],s=[],r=[3965540,4621939,6851940,5472105].map(c=>new Ie(c));for(let c=0;c<60;c++){let l=i()*Math.PI*2,u=3+i()*11,d=Math.cos(l)*u,h=Math.sin(l)*u;for(let f=0;f<4;f++){let g=.38+i()*1.55,y=(i()-.5)*.85,m=.035+i()*.08,p=i()*6.28,v=Math.cos(p),S=Math.sin(p),x=r[(c+f)%r.length],_=e.length/3;for(let w=0;w<7;w++){let b=w/6,M=Math.sin(b*6+p)*.13*b+b*b*y,P=m*(.15+.85*Math.sin(Math.PI*b)**.68)*(1-.6*b);for(let I of[-1,1]){e.push(d+v*(P*I+M)-S*b*.16,-.8+g*b,h+S*(P*I+M)+v*b*.16),s.push(b*b);let A=x.clone().multiplyScalar(.46+.52*b+.08*I);t.push(A.r,A.g,A.b)}if(w){let I=_+w*2;n.push(I-2,I,I-1,I,I+1,I-1)}}}}let a=new Ye;a.setAttribute("position",new Ae(e,3)),a.setAttribute("color",new Ae(t,3)),a.setAttribute("bend",new Ae(s,1)),a.setIndex(n);let o=new ot({vertexColors:!0,side:lt,uniforms:{time:{value:0}},vertexShader:`attribute float bend;uniform float time;varying vec3 tint;
 void main(){vec3 p=position;p.x+=bend*.16*sin(p.z*.8+time*.47);p.z+=bend*.08*cos(p.x+time*.38);tint=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 tint;void main(){gl_FragColor=vec4(tint,1.);
 #include <colorspace_fragment>
 }`});return new Ne(a,o)}var Fh=`
vec2 skyUV(vec3 n){
 return vec2(fract(.5+(atan(n.x,-n.z)+.382)/6.2831853),clamp(asin(clamp(n.y,0.,1.))*.63662,.002,.998));
}`,Nh=`
varying vec3 p,eye;
void main(){
 p=position;
 vec4 view=modelViewMatrix*vec4(position,1.);
 eye=vec3(dot(-view.xyz,modelViewMatrix[0].xyz),dot(-view.xyz,modelViewMatrix[1].xyz),dot(-view.xyz,modelViewMatrix[2].xyz));
 gl_Position=projectionMatrix*view;
}`,Lp=`
varying vec3 p,eye;
uniform float t,detailMix,skyMix;
uniform sampler2D detailMap,skyMap;
uniform int kind;
`+Fh+`
void main(){
 vec2 q=p.xz;
 vec3 viewDir=normalize(eye);
 vec2 ripples=texture2D(detailMap,q*.13+vec2(.013,-.008)*t).rg+
              texture2D(detailMap,q*mat2(.181,.138,-.138,.181)+vec2(-.009,.012)*t).gr-1.;
 float swell=sin(q.y*.95+q.x*.37+t*.52);
 vec3 normal=normalize(vec3(ripples.x*.19*detailMix+.026*swell,1.,ripples.y*.19*detailMix+.037*cos(q.y*1.6-t*.45)));
 vec3 reflected=reflect(-viewDir,normal),sunDir=normalize(vec3(-.37,.28,-.92));
 float fresnel=.035+.89*pow(1.-clamp(dot(viewDir,normal),0.,1.),4.);
 float spec=clamp(dot(reflected,sunDir),0.,1.);
 bool night=kind==1;
 vec3 sky=night?mix(vec3(.1,.13,.23),vec3(.025,.035,.085),clamp(reflected.y*2.,0.,1.)):mix(vec3(.8,.46,.26),vec3(.27,.50,.65),clamp(reflected.y*2.,0.,1.));
 if(!night)sky=mix(sky,texture2D(skyMap,skyUV(reflected)).rgb,skyMix*.9);
 float shore=q.y+3.6-.75*sin(q.x*.35)-.21*sin(q.x*1.05);
 float depth=smoothstep(0.,8.,-shore);
 vec3 water=night?vec3(.009,.024,.044):mix(vec3(.13,.50,.40),vec3(.026,.20,.26),depth);
 vec3 c=mix(water,sky,fresnel*.72);
 c+=(night?vec3(.45,.52,.66):vec3(1.3,.78,.42))*(.28*pow(spec,48.)+.88*pow(spec,480.));
 if(!night){
   float grain=texture2D(detailMap,q*.68).b;
   float crest=shore+.20*swell+.09*ripples.x;
   float foam=(1.-smoothstep(.035,.20,abs(crest)))*(.34+.6*grain);
   vec3 sand=mix(vec3(.42,.27,.14),vec3(.72,.52,.32),smoothstep(0.,1.7,crest));
   sand+=.025*ripples.x+.028*grain;
   vec2 foot=q-vec2(-3.6,-3.5),axis=vec2(.35,.94);
   float along=dot(foot,axis),across=abs(dot(foot,vec2(axis.y,-axis.x)));
   float shadow=(1.-smoothstep(.07,.23,across))*smoothstep(-.1,.2,along)*(1.-smoothstep(3.8,4.6,along));
   vec2 crown=foot-axis*4.;float angle=atan(crown.y,crown.x);
   float vein=sin(angle*4.5+.35*length(crown))*3.;
   float leaf=exp(-vein*vein)*(1.-smoothstep(.1,1.25,length(crown)));
   sand*=1.-.19*max(shadow,leaf);
   c=mix(c,sand,smoothstep(.05,.27,crest));c=mix(c,vec3(.9,.87,.70),foam);
 }
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`,Dp=`
varying vec3 p,eye;
uniform float t,detailMix;
uniform sampler2D detailMap;
void main(){
 vec2 q=p.xz;
 float caustic=texture2D(detailMap,q*.18+vec2(.009,-.004)*t).b;
 float crossWave=texture2D(detailMap,q*.117-vec2(.003,.006)*t).b;
 float dune=.5+.5*sin(q.x*3.2+q.y*1.8+1.4*sin(q.y*.8));
 vec3 sand=mix(vec3(.10,.30,.26),vec3(.19,.40,.32),dune);
 sand+=vec3(.28,.53,.39)*caustic*(.2+.8*crossWave)*detailMix;
 gl_FragColor=vec4(mix(sand,vec3(.033,.17,.21),smoothstep(3.,23.,length(eye))),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;var N_=new Qi().setMeshoptDecoder(es),U_=new G(-.37,.28,-.92).normalize(),O_=i=>new Ie(i),B_={shore:[4288154,16499601,5667714],deep:[3575449,1335924,1191746],stars:[725035,5595268,1647160]};function k_(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function z_(i,e){let[t,n,s]=B_[i].map(O_),r=new ot({side:Wt,depthWrite:!1,transparent:!0,uniforms:{...e,top:{value:t},horizon:{value:n},bottom:{value:s},sunDir:{value:U_},alpha:{value:0},kind:{value:["shore","deep","stars"].indexOf(i)}},vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Fh+`uniform sampler2D skyMap,detailMap;uniform float skyMix,detailMix,t; varying vec3 dir; uniform vec3 top,horizon,bottom,sunDir; uniform float alpha; uniform int kind;
 void main(){vec3 n=normalize(dir);float h=n.y;vec3 c=mix(horizon,top,pow(clamp(h,0.,1.),.48));if(h<0.)c=mix(horizon,bottom,min(1.,-h*3.));
 float d=max(0.,dot(n,sunDir));if(kind==0){
   vec3 clouds=texture2D(skyMap,skyUV(n)).rgb;
   c=mix(c,clouds,skyMix*smoothstep(-.05,.065,h)*.96);
   float rays=.5+.5*cos(14.*atan(n.x-sunDir.x,n.y-sunDir.y)+2.*sin(n.x*11.));
   c+=vec3(.12,.074,.037)*pow(d,9.)*rays*smoothstep(-.02,.10,h);
   c+=vec3(.81,.42,.16)*(.19*pow(d,12.)+.36*pow(d,128.)+.43*smoothstep(.9994,.99985,d));
 }
 if(kind==1){
   vec2 cap=n.xz/max(.2,n.y+.65);
   float folds=texture2D(detailMap,cap*1.03+vec2(.005,-.002)*t).b;
   c+=vec3(.15,.41,.37)*smoothstep(.02,.96,h)*(.34+folds*.32*detailMix);
 }
 if(kind==2){float offset=(n.x*.43+n.y*.60+n.z*.52-.25)*4.5;float band=exp(-offset*offset);float mist=texture2D(detailMap,n.xz*.49+n.y*.43).g;
 c+=vec3(.075,.047,.11)*band*(.23+.77*mist*detailMix);
 float curtain=exp(-abs(h-.29-.13*sin(n.x*4.+n.z*2.))*9.);
 c+=vec3(.016,.10,.076)*curtain*(.25+.75*mist*detailMix);c+=vec3(.48,.49,.44)*smoothstep(.99965,.9999,d);}
 gl_FragColor=vec4(c,alpha);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),a=new Ne(new Gt(46,34,16),r);return a.renderOrder=-100,a}function G_(i,e){let t=[],n=[],s=new G;for(let o=0;o<2e3;o++){s.set(e()-.5,e(),e()-.5).normalize().multiplyScalar(39),t.push(s.x,s.y,s.z);let c=.17+.82*e()**2;n.push(c,c*(.84+.15*e()),c*(.77+.24*e()))}let r=new Ye;r.setAttribute("position",new Ae(t,3)),r.setAttribute("color",new Ae(n,3));let a=new qn(r,new _i({size:.13,vertexColors:!0,sizeAttenuation:!0,transparent:!0,depthWrite:!1}));a.renderOrder=-90,i.add(a)}function Fp(i,e){let t=new Ot(75,75);t.rotateX(-Math.PI/2);let n=new ot({uniforms:{...e,kind:{value:i==="stars"?1:0}},vertexShader:Nh,fragmentShader:Lp}),s=new Ne(t,n);return s.position.y=-.08,s}function V_(i,e,t,n){let s=new _n(e,new St({color:t,flatShading:!0,roughness:.88}),n.length),r=new Tt;return n.forEach(([a,o,c,l,u,d,h=0],f)=>{r.position.set(a,o,c),r.scale.set(l,u,d),r.rotation.z=h,r.updateMatrix(),s.setMatrixAt(f,r.matrix)}),i.add(s),s}function H_(i){let e=Pp(4);e.scale.setScalar(.75),e.position.set(-3.6,-.12,-3.5),e.rotation.y=-.65,e.updateMatrixWorld(!0);let t=new Map;e.traverse(n=>{if(!n.isMesh)return;let s=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();s.applyMatrix4(n.matrixWorld),s.deleteAttribute("uv");let r=n.material.color.getHex();t.has(r)||t.set(r,[]),t.get(r).push(s)});for(let[n,s]of t){let r=Ks(s);if(r){let a=new Ne(r,new St({color:n,side:lt,vertexColors:r.hasAttribute("color")}));i.add(a)}for(let a of s)a.dispose()}Uh(e)}function Uh(i){let e=new Set,t=new Set,n=new Set;i.traverse(s=>{s.isInstancedMesh&&s.dispose(),s.geometry&&e.add(s.geometry);for(let r of[].concat(s.material||[])){t.add(r);for(let a of Object.values(r))a?.isTexture&&n.add(a)}}),n.forEach(s=>{s.dispose(),s.source?.data?.close?.()}),t.forEach(s=>s.dispose()),e.forEach(s=>s.dispose())}function Np(i,e){let t={t:{value:0},skyMap:{value:null},detailMap:{value:null},skyMix:{value:0},detailMix:{value:0}},n=new et,s=new et,r=z_(i,t);n.add(r,s);let a=[],o={},c=new AbortController;async function l(v){let S=await fetch("/xr/creation/nature/"+v,{signal:c.signal});if(!S.ok)throw Error(v+" HTTP "+S.status);return S}async function u(v,S,x){let _;try{let w=await(await l(v)).blob();if(!h)return;_=URL.createObjectURL(w);let b=await new Xi().loadAsync(_);if(!h){b.dispose();return}b.wrapS=Pn,S==="detailMap"?b.wrapT=Pn:b.colorSpace=Rt,a.push(b),t[S].value=b,o[x]=null,e()}catch(w){h&&console.warn("Optional environment texture unavailable:",v,w.message)}finally{_&&URL.revokeObjectURL(_)}}let d=k_(18341),h=!0,f,g,y,m=!1,p="";if(u("water-detail.png","detailMap","detailMix"),i==="shore"&&u("evening-sky.jpg","skyMap","skyMix"),s.add(sl(i)),i==="stars"&&(G_(s,d),f=Fp(i,t),s.add(f),m=!0),i==="shore"&&(f=Fp(i,t),s.add(f),H_(s)),i==="deep"){let v=new Ot(75,75,36,36);v.rotateX(-Math.PI/2);let S=v.getAttribute("position");for(let M=0;M<S.count;M++){let P=S.getX(M),I=S.getZ(M);S.setY(M,-.75+.12*Math.sin(P*1.2+I*.9)+.18*Math.sin(I*.45+P*.3))}s.add(new Ne(v,new ot({uniforms:t,vertexShader:Nh,fragmentShader:Dp}))),y=Ip(d),s.add(y);let x=[];for(let M=0;M<45;M++){let P=d()*6.283,I=3+d()*14;x.push([Math.cos(P)*I,-.68,Math.sin(P)*I,.45+d()*.8,.25+d()*.35,.68])}V_(s,new ms(1,1),10062709,x).userData.coarseBank=!0;let _=new Ye,w=[],b=[];for(let M=0;M<11;M++){let P=d()*19-9,I=-3-d()*10,A=.35+d()*.65;w.push(P-A,7,I,P-2*A-2,-.55,I+.5,P+A,7,I,P+A,7,I,P-2*A-2,-.55,I+.5,P+2*A-2,-.55,I+.5),b.push(0,1,0,0,1,1,1,1,0,0,1,0)}_.setAttribute("position",new Ae(w,3)),_.setAttribute("uv",new Ae(b,2)),s.add(new Ne(_,new ot({uniforms:t,transparent:!0,depthWrite:!1,side:lt,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float t;void main(){float a=sin(v.x*3.14159);gl_FragColor=vec4(.48,.88,.78,.105*a*a*smoothstep(0.,.73,v.y)*(.84+.16*sin(v.y*4.+t*.32)));}"})))}if(i!=="stars"){let v=i==="deep";l((v?"emperor_angelfish":"coast_land_rocks_03_lod2")+".glb").then(x=>x.arrayBuffer()).then(x=>N_.parseAsync(x,new URL("/xr/creation/nature/",document.baseURI).href)).then(({scene:x})=>{if(!h){Uh(x);return}let _=new vn().setFromObject(x),w=_.getSize(new G),b=_.getCenter(new G),M=(v?.82:3.4)/Math.max(w.x,w.y,w.z);x.scale.setScalar(M),x.position.copy(b).multiplyScalar(-M);let P=new et;if(P.add(x),v){g=new et,P.updateMatrixWorld(!0);let I=new Tt,A=new Ve;P.traverse(E=>{if(!E.isMesh)return;let N=new _n(E.geometry,E.material,7);for(let C=0;C<7;C++)I.position.set(C%4*.81,C%3*.21,-Math.floor(C/3)*.77),I.rotation.y=.18*Math.sin(C*3),I.scale.setScalar(.74+.26*Math.cos(C*2)),I.updateMatrix(),N.setMatrixAt(C,A.multiplyMatrices(I.matrix,E.matrixWorld));g.add(N)}),s.add(g)}else{x.traverse(I=>{I.isMesh&&I.material.color.multiplyScalar(.48)});for(let[I,A,E,N]of[[-4,.15,-3.4,1],[7,.1,-8,.62],[-6,.1,2,.67]]){let C=P.clone(!0);C.position.set(I,A,E),C.scale.setScalar(N),s.add(C)}}m=!0,e()}).catch(x=>{h&&(p=String(x?.message||"\u6A21\u578B\u8BFB\u53D6\u5931\u8D25"),e())})}return{root:n,update(v,S,x){r.material.uniforms.alpha.value=S,r.visible=S>.001,s.visible=x,t.t.value=v;for(let _ in o)o[_]===null&&(o[_]=v),t[_].value=Math.min(1,Math.max(0,(v-o[_])/.7));y&&(y.material.uniforms.time.value=v),g&&(g.position.set(-2.6+Math.sin(v*.095)*1.65,1.15+.16*Math.sin(v*.35),-3.9),g.rotation.y=.5+.12*Math.sin(v*.14))},get ready(){return m},get error(){return p},dispose(){h=!1,c.abort(),n.removeFromParent(),Uh(n),a.forEach(v=>v.dispose())}}}function*Up(){let i=new et,e=new Map,t=new Ve,n=new zt,s=407,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;function*a(A){let E=document.createElement("canvas");E.width=E.height=128;let N=E.getContext("2d");N.fillStyle="#e7e1d5",N.fillRect(0,0,128,128);for(let F=0;F<750;F++){N.globalAlpha=.025+r()*.075,N.strokeStyle=F%2?"#534b42":"#ffffff",N.lineWidth=.4+r()*.6;let H=r()*128,W=r()*128;N.beginPath(),N.moveTo(H,W),A==="wood"?N.bezierCurveTo(H+20,W+r()*3,H+54,W-2,H+90,W):A==="cloth"?(N.moveTo(F%128,0),N.lineTo(F%128,128),F%2&&(N.moveTo(0,F%128),N.lineTo(128,F%128))):N.lineTo(H+r()*3,W+r()*2),N.stroke(),F%24===23&&(yield)}N.globalAlpha=1;let C=new $t(E);return C.colorSpace=Rt,C.wrapS=C.wrapT=Pn,yield C,C}let o={wood:new St({map:yield*a("wood"),vertexColors:!0,roughness:.86}),plaster:new St({map:yield*a("plaster"),vertexColors:!0,roughness:1}),cloth:new St({map:yield*a("cloth"),vertexColors:!0,roughness:1}),solid:new St({vertexColors:!0,roughness:.76}),linen:new St({map:yield*a("cloth"),vertexColors:!0,roughness:1,transparent:!0,opacity:.82,side:lt})},c=new un,l=new Ht(.5,.5,1,12),u=new Gt(.5,10,7);function d(A,E,N,C,F,H,W,j,k,B=0,O=0){let Y=A.clone().toNonIndexed();n.setFromEuler(new li(0,O,B)),t.compose(new G(C,F,H),n,new G(W,j,k)),Y.applyMatrix4(t);let Q=Y.attributes.position.count,z=new Ie(N),X=new Float32Array(Q*3);for(let $=0;$<Q;$++)X.set([z.r,z.g,z.b],$*3);Y.setAttribute("color",new sn(X,3)),e.has(E)||e.set(E,[]),e.get(E).push(Y)}let h=(A,E,N,C,F,H,W,j,k=0,B=0)=>d(c,A,E,N,C,F,H,W,j,k,B),f=(A,E,N,C,F,H)=>d(l,"solid",A,E,N,C,F,H,F);h("plaster",14075303,.84,.385,0,.055,.77,1.18),h("plaster",13351324,0,.385,.57,1.72,.77,.055),h("plaster",15128767,0,.754,0,1.74,.045,1.18);for(let A of[-.44,-.2,.04,.28,.52])h("wood",7890002,0,.722,A,1.7,.032,.024);for(let A of[-.795,.808]){h("wood",8218966,A,.067,0,.018,.068,1.13),h("wood",11902588,A,.244,0,.018,.014,1.13);for(let E of[-.43,.02,.47])h("wood",12823687,A,.15,E,.018,.14,.015)}h("wood",9007964,0,.068,.535,1.65,.07,.018),yield,h("cloth",9349792,.09,.038,.25,.91,.005,.44);for(let A of[.052,.075,.425,.447])h("cloth",14207653,.09,.041,A,.88,.0015,.008);for(let A of[-.365,.545])for(let E=0;E<21;E++)h("cloth",12039584,A,.039,.06+E*.019,.026,.002,.003);yield,h("wood",7692620,0,.672,-.468,1.32,.014,.018);for(let A of[-1,1])for(let E=0;E<7;E++){let N=A*(.51+E*.019);d(l,"linen",E%2?14800830:15261125,N,.452,-.462+E%2*.004,.028,.405,.021)}let g=document.createElement("canvas");g.width=256,g.height=128;let y=g.getContext("2d"),m=y.createLinearGradient(0,0,0,128);m.addColorStop(0,"#8aafb8"),m.addColorStop(.64,"#d6d8ba"),m.addColorStop(1,"#e9c49b"),y.fillStyle=m,y.fillRect(0,0,256,128),y.fillStyle="rgba(255,242,213,.46)";for(let[A,E,N,C]of[[37,22,45,7],[125,31,64,9],[214,17,29,5]])y.beginPath(),y.ellipse(A,E,N,C,0,0,Math.PI*2),y.fill();let p=new $t(g);p.colorSpace=Rt;let v=new Ne(new Ot(.98,.34),new dt({map:p}));v.position.set(0,.45,-.579),i.add(v);for(let A=0;A<7;A++){let E=-.422+A*.135,N=[.095,.147,.115,.172,.128,.1,.148][A],C=.282+N/2;h("solid",[10988192,12037528,11646627,10660251,12692628,11122345,11971992][A],E,C,-.573,.118,N,.007),h("solid",8359303,E,.282+N+.004,-.571,.126,.012,.008);for(let F=0;F<2;F++)for(let H=0;H<3;H++)h("solid",(F+H+A)%4?7572615:14008207,E-.035+H*.035,.306+F*.038,-.567,.018,.025,.004)}for(let[A,E,N]of[[-.44,.398,.13],[-.3,.366,.15],[-.18,.354,.1],[.43,.396,.12]]){h("solid",8227186,A,E-.043,-.562,.008,.09,.005);for(let C=0;C<3;C++)d(u,"solid",C%2?9609604:7638908,A+(C-1)*N*.24,E+C%2*.02,-.558,N*.62,.08,.009)}yield;for(let A of[.31,.54]){h("wood",10058585,-.714,A,-.06,.17,.018,.56);for(let E of[-.25,.12])h("wood",7100999,-.762,A-.035,E,.054,.065,.017)}for(let A=0;A<5;A++)h("cloth",[6913654,12692869,9335910,11973786,4811628][A],-.71,.371,-.22+A*.029,.085,.105-A*.006,.024,0,0);f(11770492,-.71,.588,.08,.075,.078),f(7242099,-.705,.576,-.17,.06,.053),yield,h("wood",7166279,.803,.472,-.1,.017,.265,.34),h("cloth",14734780,.792,.472,-.1,.006,.239,.313);for(let A=0;A<13;A++){let E=-.238+A*.022,N=.03+.025*Math.sin(A*.8)+r()*.018;h("solid",8230280,.787,.435+N/2,E,.003,N,.024)}h("solid",13018232,.784,.537,-.02,.003,.035,.035),h("wood",9598548,.675,.146,.27,.23,.22,.43),h("wood",11373926,.675,.266,.27,.25,.022,.45);for(let A of[.17,.37])h("wood",8217932,.554,.148,A,.008,.177,.18),f(5525313,.545,.151,A,.016,.016);yield,h("wood",6968642,.12,.348,-.16,.19,.014,.13,0,.1);for(let A of[-.195,-.12])f(14012344,.13,.365,A,.039,.026),f(7103314,.13,.379,A,.027,.002);h("cloth",12891029,-.32,.351,-.15,.11,.009,.14,0,-.14),yield,f(10978917,.58,.097,-.33,.13,.125),f(5328444,.58,.164,-.33,.115,.01);for(let A=0;A<11;A++){yield;let E=A*2.4,N=.13+r()*.11,C=.58+Math.sin(E)*.065,F=-.33+Math.cos(E)*.055;h("solid",6518106,(C+.58)/2,.16+N*.36,(F-.33)/2,.005,N*.8,.005,-Math.sin(E)*.22),d(u,"solid",A%2?8165495:5141341,C,.16+N*.72,F,.055,N,.025,Math.sin(E)*.45,E)}yield,h("wood",9139030,-.34,.11,.444,.47,.15,.17),h("cloth",11971723,-.34,.197,.444,.46,.035,.175),d(u,"cloth",7638401,-.4,.239,.438,.18,.068,.14,.08);for(let A=0;A<4;A++)h("cloth",A%2?13156259:11050368,-.15+A*.017,.212,.45,.022,.034,.17);yield;for(let[A,E]of e){yield;let N=Ks(E);E.forEach(C=>C.dispose()),i.add(new Ne(N,o[A]))}c.dispose(),l.dispose(),u.dispose(),yield;let S=document.createElement("canvas");S.width=512,S.height=256;let x=S.getContext("2d"),_=x.createRadialGradient(126,100,15,126,100,145);_.addColorStop(0,"rgba(255,222,154,.32)"),_.addColorStop(1,"rgba(255,222,154,0)"),x.fillStyle=_,x.fillRect(0,0,256,256),x.fillStyle="rgba(255,230,176,.28)";for(let A=0;A<2;A++)for(let E=0;E<4;E++){let N=39+E*43,C=32+A*77;x.beginPath(),x.moveTo(N,C),x.lineTo(N+36,C),x.lineTo(N+64,C+64),x.lineTo(N+23,C+64),x.closePath(),x.fill()}let w=x.createRadialGradient(384,128,5,384,128,116);w.addColorStop(0,"rgba(44,36,27,.34)"),w.addColorStop(.45,"rgba(44,36,27,.18)"),w.addColorStop(1,"rgba(44,36,27,0)"),x.fillStyle=w,x.fillRect(256,0,256,256);let b=new $t(S);b.colorSpace=Rt,yield b;let M=[];function P(A,E,N,C,F,H=!0,W=!1){let j=new Ot(C,F),k=j.attributes.uv;for(let B=0;B<k.count;B++)k.setX(B,k.getX(B)*.496+.002+(H?.5:0));j.rotateX(W?Math.PI/2:-Math.PI/2),j.translate(A,E,N),M.push(j)}P(-.18,.043,.04,.95,.82,!1),P(-.12,.344,-.18,.33,.22),P(.12,.344,-.16,.25,.17),P(-.32,.344,-.15,.16,.19),P(.58,.0357,-.33,.22,.19),P(.36,.044,.22,.37,.3);for(let A of[-.44,-.2,.04,.28,.52])P(0,.7311,A,1.68,.095,!0,!0);for(let A of[.3005,.5305])P(-.714,A,-.06,.17,.55,!0,!0);let I=Ks(M);return M.forEach(A=>A.dispose()),i.add(new Ne(I,new dt({map:b,transparent:!0,opacity:.68,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}))),i.name="seated-room-detail",i.userData={materialBatches:e.size,generatedTextures:6,drawCalls:7},i}function Op(i,e){let t={value:new Ve},n={value:1},s=new WeakMap,r=/void\s+main\s*\(\s*(?:void)?\s*\)\s*\{/;function a(u,d){if(s.has(u)){s.get(u).value=d;return}let h={value:d},f=u.onBeforeCompile,g=u.customProgramCacheKey();u.onBeforeCompile=function(y,m){f.call(this,y,m),Object.assign(y.uniforms,{gateMatrix:t,gateEye:{value:e},gateEdge:n,gateSide:h});let p=y.vertexShader.lastIndexOf("}"),v=`
       vec3 gateView=vec3((gl_Position.x+projectionMatrix[2][0]*gl_Position.w)/projectionMatrix[0][0],
         (gl_Position.y+projectionMatrix[2][1]*gl_Position.w)/projectionMatrix[1][1],-gl_Position.w);
       gateRay=mat3(gateMatrix)*(gateView*mat3(viewMatrix));
       gateOrigin=(gateMatrix*vec4(cameraPosition,1.)).xyz-gateEye;
     `;y.vertexShader=`uniform mat4 gateMatrix; uniform vec3 gateEye; varying vec3 gateRay,gateOrigin;
`+y.vertexShader.slice(0,p)+v+y.vertexShader.slice(p),y.fragmentShader=`uniform float gateEdge,gateSide; varying vec3 gateRay,gateOrigin;
`+y.fragmentShader.replace(r,S=>S+`
       if(gateSide!=0.){
         vec3 ray=normalize(gateRay);float b=dot(ray,gateOrigin);
         float distanceToRim=-b+sqrt(max(0.,b*b-dot(gateOrigin,gateOrigin)+16.));
         vec3 point=gateOrigin+ray*max(.001,distanceToRim);
         if(gateSide*(-normalize(point).z-gateEdge)<0.)discard;
       }
     `)},u.customProgramCacheKey=()=>g+"|seat-aperture",u.needsUpdate=!0,s.set(u,h)}function o(u,d){u?.traverse(h=>{for(let f of[].concat(h.material||[]))a(f,d)})}let c=new Ne(new Gt(4,48,32),new ot({side:Wt,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{angle:{value:0},clock:{value:0},strength:{value:0}},vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;uniform float angle,clock,strength;void main(){
    vec3 d=normalize(dir);float a=acos(clamp(-d.z,-1.,1.)),b=atan(d.y,d.x);
    float delta=a-angle; if(abs(delta)>.083)discard;
    float curl=.006*sin(11.*b+clock*.75)+.003*sin(23.*b-clock);
    float silk=exp(-abs(delta-curl)*230.);
    float filament=exp(-abs(delta+.014+.004*sin(17.*b+clock))*390.);
    float dust=pow(max(0.,sin(61.*b-clock*1.7)*cos(9.*b+clock)),6.)*exp(-abs(delta-.028)*95.);
    float glow=.18*exp(-abs(delta)*45.);
    vec3 color=mix(vec3(.38,.83,.8),vec3(1.,.72,.35),.5+.5*sin(3.*b+clock*.15));
    gl_FragColor=vec4(color,min(.9,silk*.83+filament*.38+dust+glow)*strength);
  }`}));c.position.copy(e),c.visible=!1,c.renderOrder=3,i.add(c);function l(u,d){i.updateWorldMatrix(!0,!1),t.value.copy(i.matrixWorld).invert();let h=Math.PI*u;n.value=Math.cos(h),c.visible=u>.001&&u<.999,c.material.uniforms.angle.value=h,c.material.uniforms.clock.value=d,c.material.uniforms.strength.value=Math.min(1,u*20,(1-u)*20)}return{assign:o,prepare:a,rim:c,update:l,disable(u){s.has(u)&&(s.get(u).value=0)}}}function Bp(){let i=[],e=[],t=[],n=[[-.17,.01,.33,.11,.4],[.12,-.08,.46,.13,1.8],[-.07,-.1,.59,.11,2.6],[.04,.12,.37,.1,3.2],[.21,.06,.29,.085,4.1],[-.21,-.11,.22,.085,5.2],[.02,-.01,.72,.1,6.4]];for(let[a,o,c,l,u]of n){let d=i.length/3;for(let h=0;h<=9;h++){let f=h/9,g=l*(.51+.68*Math.sin(Math.PI*f**.7))*(1-f*.98);for(let y=0;y<7;y++){let m=y*Math.PI*2/7+u+.76*f;if(i.push(a+g*Math.cos(m)+.1*f*f*Math.sin(u+3*f),c*f,o+g*Math.sin(m)+.055*f*Math.cos(u+f)),e.push(f,u,m),h){let p=d+h*7+y,v=d+h*7+(y+1)%7;t.push(p-7,p,v-7,v-7,p,v)}}}}let s=new Ye;s.setAttribute("position",new Ae(i,3)),s.setAttribute("profile",new Ae(e,3)),s.setIndex(t);let r=new ot({transparent:!0,depthWrite:!1,blending:Yi,side:lt,uniforms:{t:{value:0}},vertexShader:`attribute vec3 profile;varying vec3 shape;uniform float t;
   void main(){shape=profile;vec3 v=position;float h=shape.x,phase=shape.y;
     v.x+=h*h*(.07*sin(t*1.8+phase+h*4.)+.044*sin(t*2.95-phase));
     v.z+=h*h*.038*cos(t*1.45+phase);v.y*=.95+.11*h*sin(t*2.2+phase);
     gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}`,fragmentShader:`varying vec3 shape;uniform float t;void main(){
     float h=shape.x,vein=.5+.5*sin(shape.z*2.+3.8*h+shape.y+t*1.4);
     float flame=(.42+.58*vein)*(1.-smoothstep(.48,.997,h));
     vec3 c=mix(vec3(1.,.65,.19),vec3(.98,.12,.018),clamp(h*1.4+.12*vein,0.,1.));
     gl_FragColor=vec4(c,flame*(.44+.25*vein));
     #include <colorspace_fragment>
   }`});return new Ne(s,r)}function kp(){let i=new Ht(.229,.276,1.8,16,6),e=i.attributes.position,t=[];for(let n=0;n<e.count;n++){let s=e.getX(n),r=e.getY(n),a=e.getZ(n),o=Math.atan2(a,s),c=Math.abs(i.attributes.normal.getY(n))>.9,l=.024*(r*r-.5),u=.055*Math.sin(9*o+.91*r)+.044*Math.sin(5*o-1.4*r);e.setXYZ(n,s*(1+u)+l,r,a*(1+u)-.03*r*r);let d=c?new Ie(11174229):new Ie(7758156);d.multiplyScalar(c?.88:.66+.26*Math.cos(o*7+.72*r)+.16*Math.sin(o*5-r)),t.push(d.r,d.g,d.b)}return i.setAttribute("color",new Ae(t,3)),i.computeVertexNormals(),i}function W_(){let e=[],t=[],n=[],s=(a,o,c)=>{for(let l=0;l<c;l++)n.push(a+(o-a)*l/c)};s(-42.5,-9,10),s(-9,2.3,54),s(2.3,42.5,5),n.push(42.5);for(let a=0;a<n.length;a++)for(let o=0;o<=64;o++){let c=2*o/64-1;if(e.push(42.5*(.12*c+.88*c*c*c),0,n[a]),a&&o){let l=a*65+o;t.push(l-64-2,l-1,l-64-1,l-64-1,l-1,l)}}let r=new Ye;return r.setAttribute("position",new Ae(e,3)),r.setIndex(t),r.computeBoundingSphere(),r}var zp=`
 uniform float time;
 float beach(vec2 p){return p.y+2.20+.34*sin(p.x*.71)+.15*sin(p.x*1.42-.63);}
 float localPhase(vec2 p){return fract(time/7.6+.059*sin(p.x*.53-.8)+.027*sin(p.x*1.22));}
 float shoreRock(vec2 p){
  float left=length((p-vec2(-3.64,-2.59))/vec2(1.43,.72));
  float right=length((p-vec2(3.48,-4.04))/vec2(1.56,.70));
  return min(left,right);
 }
 float crestAt(float phase){return -4.9+9.85*phase;}
 float breaker(float d,float phase){
  float lip=crestAt(phase),diff=d-lip;
  float width=mix(.86,.23,smoothstep(-.18,.18,diff));
  return exp(-diff*diff/(width*width))*smoothstep(-4.9,-3.9,lip)*(1.-smoothstep(-1.05,.13,lip));
 }
 float reachAt(float phase){
  float surge=smoothstep(.365,.655,phase)*(1.-smoothstep(.68,1.,phase));
  return -.86+1.81*surge;
 }`;function Gp(i){let e=W_(),t=new ot({uniforms:{time:{value:0},grain:{value:i}},vertexShader:zp+`
  varying vec2 surfPoint;varying float elevation;
  void main(){
   surfPoint=position.xz;float rock=shoreRock(surfPoint);
   float d=beach(surfPoint)+.23*exp(-rock*rock),phase=localPhase(surfPoint);
   float offshore=1.-smoothstep(-1.70,-.54,d);
   float swell=sin(d*1.24-time*1.06+.44*sin(surfPoint.x*.53));
   float lee=clamp(rock*.56,.45,1.);
   float lift=(.044*swell+.021*sin(d*2.53+surfPoint.x*.41-time*1.51))*offshore*lee;
   lift+=.31*breaker(d,phase)*(.78+.22*sin(surfPoint.x*.91+.7));
   // The dry-beach fallback extends below the water. Keep offshore troughs
   // above it so a falling swell never exposes strips of sand in deep water.
   lift=max(-.042,lift);
   vec3 v=position;v.y+=lift;v.z+=.083*breaker(d,phase);
   elevation=lift;gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
  }`,fragmentShader:zp+`
  uniform sampler2D grain;varying vec2 surfPoint;varying float elevation;
  void main(){
   vec2 p=surfPoint;float phase=localPhase(p),rock=shoreRock(p);
   float d=beach(p)+.23*exp(-rock*rock);
   vec3 grainA=texture2D(grain,p*vec2(.136,.194)+vec2(.003,-.012)*time).rgb;
   vec2 ripple=texture2D(grain,p*mat2(.13,.19,-.19,.13)+vec2(.009,-.015)*time).rg;
   float facets=.54*grainA.r+.23*ripple.r+.23*grainA.g;
   float runup=smoothstep(.39,.67,phase)*(1.-smoothstep(.68,.83,phase));
   float backwash=smoothstep(.64,.82,phase)*(1.-smoothstep(.92,1.,phase));
   float reach=reachAt(phase)+.14*sin(p.x*3.1+.57*ripple.r)+.23*(grainA.r-.5);
   float depth=reach-d;
   float breakPos=crestAt(phase),distanceToLip=d-breakPos;
   float breaking=breaker(d,phase);
   float offshore=1.-smoothstep(-3.8,.48,d);
   float swell=sin(d*1.24-time*1.06+.44*sin(p.x*.53));
   vec3 sea=mix(vec3(.038,.144,.163),vec3(.081,.235,.247),facets+.16*swell);
   vec3 shallow=mix(vec3(.16,.31,.31),vec3(.218,.365,.35),facets);
   vec3 water=mix(shallow,sea,offshore);
   water+=vec3(.09,.14,.132)*max(0.,elevation*2.1);
   water+=vec3(.36,.22,.102)*exp(-abs(p.x+.34*abs(p.y))*.40)*smoothstep(.51,.85,facets+.13*swell);
   // Previous uprush leaves a gradually drying strip of reflective sand above the water.
   float dry=smoothstep(.42,1.36,d+.11*grainA.g);
   vec3 sand=mix(vec3(.235,.17,.117),vec3(.65,.49,.32),dry)
     *(.82+.23*grainA.g+.10*texture2D(grain,p*.59).b);
   float film=exp(-max(0.,d-reach)*2.7)*(1.-dry)*(.44+.46*backwash);
   sand=mix(sand,vec3(.32,.29,.228)+vec3(.31,.21,.13)*facets,film);
   vec3 c=mix(sand,water,smoothstep(-.016,.16,depth));
   // Two noise scales travel with the tongue. Their intersections perforate the
   // draining froth and leave narrow, detached streams behind the breaking edge.
   vec2 flow=p*vec2(.44,.69)-vec2(.023*time,.39*reach+.035*time);
   vec2 lace=texture2D(grain,flow).rg;
   vec2 bubbles=texture2D(grain,flow*2.52+vec2(.086,-.033)*time).gb;
   float cell=lace.r*.53+lace.g*.27+bubbles.x*.20;
   float network=1.-smoothstep(.022,.121,abs(cell-.48));
   float openLace=mix(.09,.89,network)*(.48+.52*bubbles.y);
   float wetMask=smoothstep(-.028,.04,depth);
   float edge=(1.-smoothstep(.035,.21,abs(depth-.035)))*(.30+.70*smoothstep(.20,.75,lace.g));
   float wake=exp(-max(depth,0.)/(.23+.49*runup))*(.32+.66*runup+.34*backwash);
   float curtain=exp(-abs(distanceToLip+.10)*4.2)*breaking*(.21+.79*smoothstep(.18,.72,cell));
   float washLine=.40+.60*network;
   float rockLace=exp(-abs(rock-1.)*6.3)*(.25+.75*breaking)*washLine*smoothstep(.02,.35,depth);
   float drains=backwash*(1.-smoothstep(.05,.76,depth))*smoothstep(.55,.75,lace.g)*.42;
   float foam=clamp(wetMask*(edge*(.31+.42*runup)+openLace*wake+curtain*.88+rockLace*.63+drains),0.,.93);
   c=mix(c,mix(vec3(.70,.79,.75),vec3(.90,.87,.75),.43+.32*lace.g),foam);
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`});return{geometry:e,material:t}}function rl(i,e,t){let n=[],s=[],r=[],a=[],o=Math.PI*2,c=new G(0,1,0),l=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,u=new Ie(t[0]),d=new Ie(t[1]),h=new Ie(t[2]);function f(_,w,b=-1,M=-1){let P=n.length/3;return n.push(_.x,_.y,_.z),s.push(w.r,w.g,w.b),r.push(b,M),P}function g(_,w,b){let M=w.clone().sub(_).normalize(),P=Math.abs(M.y)>.92?new G(1,0,0):c,I=M.clone().cross(P).normalize(),A=M.clone().cross(I),E=n.length/3;for(let[N,C]of[[_,b],[w,b*.35]])for(let F=0;F<4;F++){let H=N.clone().addScaledVector(I,C*Math.cos(o*F/4)).addScaledVector(A,C*Math.sin(o*F/4));f(H,u.clone().multiplyScalar(.75+.25*(F%3)/2))}for(let N=0;N<4;N++){let C=E+N,F=E+(N+1)%4;a.push(C,F,F+4,C,F+4,C+4)}}function y(_,w,b,M,P){let I=w.clone().sub(_),A=I.clone().cross(c).normalize();A.applyAxisAngle(I.clone().normalize(),M);let E=n.length/3;for(let N=0;N<6;N++){let C=N/5,F=_.clone().addScaledVector(I,C);F.y+=Math.sin(Math.PI*C)*I.length()*(i?-.2:.09);let H=b*(.02+Math.sin(Math.PI*C)**.57)*(N%2?.7:1.15),W=d.clone().lerp(h,Math.min(.95,P*.52+C*.36));if(f(F.clone().addScaledVector(A,-H),W.clone().multiplyScalar(.81),.08,1-C),F.y+=H*.25,f(F,W,.5,1-C),F.y-=H*.25,f(F.addScaledVector(A,H*(.8+.33*l())),W.clone().multiplyScalar(.94),.92,1-C),N)for(let j=0;j<2;j++){let k=E+(N-1)*3+j;a.push(k,k+1,k+3,k+1,k+4,k+3)}}}let m=(l()-.5)*.12,p=_=>new G(m*_*_,_,m*.43*_*_);g(p(-.02),p(.85),.025),g(p(.7),p(1),.009);let v=o*l(),S=i?18:10;for(let _=0;_<S;_++){let w=.22+.71*(_+l()*.6)/S,b=v+_*2.4+(l()-.5)*.5,M=new G(Math.cos(b),0,Math.sin(b)),P=M.clone().cross(c),I=(i?.31*(1.09-w):.18+.12*Math.sin(Math.PI*w))*(.77+.4*l()),A=p(w),E=A.clone().addScaledVector(M,I*.55);E.y+=i?-.014:.09,g(A,E,i?.008:.014);for(let N of[-1,1]){let C=E.clone().addScaledVector(M,I*.7).addScaledVector(P,N*I*.3);C.y+=i?(l()-.55)*.12:.11+.13*l(),y(E,C,I*(i?.43:.5),(l()-.5)*1.8,l())}}let x=new Ye;return x.setAttribute("position",new Ae(n,3)),x.setAttribute("color",new Ae(s,3)),x.setAttribute("branchUV",new Ae(r,2)),x.setIndex(a),x.computeVertexNormals(),x}function Vp(){let i=[],e=[];for(let n=0;n<9;n++){let s=2.399*n,r=.47+.43*(.5+.5*Math.sin(n*23)),a=Math.cos(s),o=Math.sin(s),c=a*.13,l=o*.13,u=.045+.013*(n%3),d=i.length/3;i.push(c-o*u,0,l+a*u,c+o*u,0,l-a*u,c+a*.18-o*u*.76,r*.64,l+o*.18+a*u*.76,c+a*.18+o*u*.76,r*.64,l+o*.18-a*u*.76,c+a*.39,r,l+o*.39),e.push(d,d+1,d+2,d+1,d+3,d+2,d+2,d+3,d+4)}let t=new Ye;return t.setAttribute("position",new Ae(i,3)),t.setIndex(e),t.computeVertexNormals(),t}function al(){let i=Oh(),e;do e=i.next();while(!e.done);return e.value}function*Oh(){let e=new Uint8Array(65536),t=50739,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=c=>{let l=Float32Array.from({length:c*c},n);return(u,d)=>{let h=u*c/128,f=d*c/128,g=Math.floor(h),y=Math.floor(f),m=h-g,p=f-y,v=m*m*(3-2*m),S=p*p*(3-2*p),x=y*c,_=(y+1)%c*c,w=(g+1)%c;return(1-S)*((1-v)*l[x+g]+v*l[x+w])+S*((1-v)*l[_+g]+v*l[_+w])}},r=s(8),a=s(32);for(let c=0;c<128;c++){c%8===0&&(yield);for(let l=0;l<128;l++){let u=(c*128+l)*4;e[u]=255*r(l,c),e[u+1]=255*a(l,c),e[u+2]=255*n(),e[u+3]=255}}let o=new fs(e,128,128);return o.wrapS=o.wrapT=Pn,o.minFilter=Bn,o.magFilter=Zt,o.generateMipmaps=!0,o.needsUpdate=!0,o}function ol(){let i=new ms(1,1),e=i.attributes.position,t=[];for(let n=0;n<e.count;n++){let s=e.getX(n),r=e.getY(n),a=e.getZ(n),o=Math.sin(3*s+4*a)*.1+.07*Math.cos(5*r-3*a);e.setXYZ(n,s*(1+o)+.18*r,Math.max(-.76,Math.min(.74,r*(1+o)))+.09*s,a*(.92-o));let c=.71+.19*r+.1*Math.sin(9*s+6*a+2*r);t.push(c*.96,c,c*.95)}return i.setAttribute("color",new Ae(t,3)),i.computeVertexNormals(),i}function eo(i,e){let t=i.onBeforeCompile,n=i.customProgramCacheKey();return i.onBeforeCompile=function(s,r){t.call(this,s,r),s.uniforms.groundGrain={value:e},s.vertexShader=`varying vec3 terrainPoint;
`+s.vertexShader.replace(/void main\s*\(\s*\)\s*\{/,o=>o+`
     #ifdef USE_INSTANCING
       terrainPoint=(instanceMatrix*vec4(position,1.)).xyz;
     #else
       terrainPoint=position;
     #endif
   `);let a=`
     vec2 uvStone=vec2(terrainPoint.x+.29*terrainPoint.y,terrainPoint.z+.72*terrainPoint.y);
     vec3 groundSample=texture2D(groundGrain,uvStone*.30).rgb;
     float grit=texture2D(groundGrain,uvStone*2.7).g;
     vec3 stoneTint=mix(vec3(.60,.62,.65),vec3(1.13,1.08,.98),groundSample.r);
     stoneTint*=.75+.24*groundSample.g+.19*grit+.06*groundSample.b;
   `;s.fragmentShader=`uniform sampler2D groundGrain;varying vec3 terrainPoint;
`+s.fragmentShader,s.fragmentShader.includes("#include <color_fragment>")?s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+a+"diffuseColor.rgb*=stoneTint;"):s.fragmentShader=s.fragmentShader.replace("#include <tonemapping_fragment>",a+`gl_FragColor.rgb*=stoneTint;
#include <tonemapping_fragment>`)},i.customProgramCacheKey=()=>n+"|terrain-grain-v1",i}function Bh(i){return 3.75+.43*Math.sin(3*i+.8)+.35*Math.cos(5*i-.6)+.13*Math.sin(11*i)}function Hp(){let i=[],e=[],t=[],s=[[.01,.055],[.58,.052],[.85,.024],[1,-.035],[1.11,-.32]];for(let[o,c]of s)for(let l=0;l<80;l++){let u=l*2*Math.PI/80,d=o*Bh(u),h=Math.sin(u)*d,f=Math.cos(u)*d;i.push(h,c+.06*o*Math.sin(7*u+.6)+.021*Math.cos(2*h-f),f);let g=.68+.21*Math.cos(2*h+1.4*f)+.09*Math.sin(3*h-f)-.16*o;e.push(g*.96,g,g*1.05)}for(let o=1;o<s.length;o++)for(let c=0;c<80;c++){let l=(o-1)*80+c,u=(o-1)*80+(c+1)%80,d=l+80,h=u+80;t.push(l,d,u,u,d,h)}i.push(0,.055,0),e.push(.71,.73,.75);let r=i.length/3-1;for(let o=0;o<80;o++)t.push(r,o,(o+1)%80);let a=new Ye;return a.setAttribute("position",new Ae(i,3)),a.setAttribute("color",new Ae(e,3)),a.setIndex(t),a.computeVertexNormals(),a}var Wp={forest:[399907,1848887,1057563],spring:[8236727,14868413,6654823],camp:[527645,2630957,1382678],waves:[6589861,15778710,5073784]},q_=()=>{let i=6137;return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296},kh=i=>new Ie(i);function qp(i,e){if(!Object.hasOwn(Wp,i))throw new Error("Unknown wild scene: "+i);let t=new et;t.name="wild-"+i;let n=q_(),s=[],r=new Set,a=new Set,o=!1,c=O=>(r.add(O),O),l=O=>(a.add(O),O);function u(O,Y={}){return l(i!=="forest"&&i!=="camp"?new St({color:O,roughness:.94,...Y}):new ot({vertexColors:!!Y.vertexColors,side:Y.side??ei,uniforms:{tint:{value:kh(O)},camp:{value:i==="camp"?1:0}},vertexShader:`varying vec3 n,p,vc;void main(){vec4 v=vec4(position,1.);n=normal;
     #ifdef USE_INSTANCING
       v=instanceMatrix*v;n=normalize(mat3(instanceMatrix)*n);
     #endif
     vc=vec3(1.);
     #ifdef USE_COLOR
       vc=color;
     #endif
     p=v.xyz;gl_Position=projectionMatrix*modelViewMatrix*v;}`,fragmentShader:`varying vec3 n,p,vc;uniform vec3 tint;uniform float camp;void main(){float moon=.19+.26*max(0.,dot(normalize(n),normalize(vec3(-.5,1.,-.3))));vec3 c=tint*vc*moon*vec3(.62,.88,1.);
     vec3 f=vec3(0.,.65,-2.4)-p;float warm=camp*2.1/(1.+dot(f,f)*.85)*(.3+.7*max(0.,dot(normalize(n),normalize(f))));c+=tint*vc*vec3(1.5,.62,.16)*warm;
     gl_FragColor=vec4(c,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
     }`}))}function d(O,Y,Q=0,z=0,X=0){let $=new Ne(O,Y);return $.position.set(Q,z,X),t.add($),$}function h(O,Y,Q){let z=new _n(O,Y,Q.length),X=new Tt;return Q.forEach(($,ee)=>{X.position.set($[0],$[1],$[2]),X.scale.set($[3],$[4],$[5]),X.rotation.set($[6]||0,$[7]||0,$[8]||0),X.updateMatrix(),z.setMatrixAt(ee,X.matrix)}),z.instanceMatrix.needsUpdate=!0,z.computeBoundingSphere(),t.add(z),z}let f=i==="forest"||i==="camp",g=i==="forest"?null:e??al();t.add(new ji(f?10863045:16774101,f?2436649:6911576,f?.9:.95));let y=new hi(i==="camp"?11845337:16768942,f?.55:1.1);y.position.set(-8,12,-9),t.add(y);let[m,p,v]=Wp[i].map(kh),S=l(new ot({side:Wt,depthWrite:!1,uniforms:{top:{value:m},horizon:{value:p},bottom:{value:v},night:{value:f?1:0},cloudMap:{value:g},cloudWeight:{value:i==="forest"?0:f?.13:.46}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform vec3 top,horizon,bottom;uniform float night,cloudWeight;uniform sampler2D cloudMap;
   void main(){vec3 n=normalize(p);float y=n.y;vec3 c=mix(horizon,top,pow(clamp(y,0.,1.),.6));if(y<0.)c=mix(horizon,bottom,min(1.,-y*4.));
   float d=max(0.,dot(n,normalize(vec3(-.42,.19,-1.))));c+=mix(vec3(.45,.20,.055),vec3(.12,.14,.16),night)*pow(d,60.);
   if(cloudWeight>0. && y>0.){
     vec2 uvCloud=n.xz*vec2(.10,.22)/(y+.20);
     float body=texture2D(cloudMap,uvCloud).r*.78+texture2D(cloudMap,uvCloud*2.2+.21).g*.22;
     float veil=smoothstep(.41,.76,body)*smoothstep(0.,.12,y);
     vec3 air=mix(horizon*.81,vec3(.91,.82,.66),clamp(d*d,0.,1.))*(1.-.78*night);
     c=mix(c,air,veil*cloudWeight);
   }
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   }`})),x=d(c(new Gt(47,32,16)),S);x.renderOrder=-100;let _=c(new Ot(88,88,36,36));_.rotateX(-Math.PI/2);let w=_.attributes.position,b=[],M=kh(i==="waves"?12690557:i==="spring"?7106900:i==="camp"?6182212:4545858);for(let O=0;O<w.count;O++){let Y=w.getX(O),Q=w.getZ(O);i==="spring"&&(Y=Math.sign(Y)*44*(Math.abs(Y)/44)**1.7,Q=Math.sign(Q)*44*(Math.abs(Q)/44)**1.7-3,w.setX(O,Y),w.setZ(O,Q));let z=Math.hypot(Y,Q),X=z<4?-.1:-.1+Math.sin(Y*.43)*Math.cos(Q*.37)*Math.min(.5,(z-4)*.07);if(i==="waves"&&(X=-.12),i==="spring"){let ee=Math.atan2(Q+3,Y),J=Math.hypot(Y,Q+3),ne=3.8+.42*Math.sin(ee*3+.4)+.27*Math.cos(ee*5-.3),Ce=qt.smoothstep(J,ne-.96,ne+.5);X+=-.48+.79*Ce-.21*qt.smoothstep(J,ne+.7,ne+3.2)}w.setY(O,X);let $=M.clone().multiplyScalar(.89+n()*.2);if(i==="spring"){let ee=1-qt.smoothstep(X,-.17,.12),J=.82+.18*Math.sin(.71*Y+.39*Q)*Math.cos(.82*Q);$.multiplyScalar(J*(1-.33*ee)),$.r*=1+.12*ee,$.g*=1-.13*ee}b.push($.r,$.g,$.b)}_.setAttribute("color",new Ae(b,3)),_.computeVertexNormals();let P=O=>g?eo(O,g):O;d(_,P(u(16777215,{vertexColors:!0})));let I=c(ol()),A=P(u(i==="waves"?8358790:7635316,{vertexColors:!0})),E=[[],[]],N=[],C=[],F=i==="waves"?17:i==="spring"?36:44;for(let O=0;O<F;O++){let Y=O/F*Math.PI*2+n()*.22,Q=12+n()*19,z=Math.sin(Y)*Q,X=Math.cos(Y)*Q,$=3.5+n()*5;if(i==="waves"&&X<2)continue;let ee=i==="waves"?-.12:-.1+Math.sin(z*.43)*Math.cos(X*.37)*Math.min(.5,(Q-4)*.07);E[O%2].push([z,ee,X,$*(.83+.26*n()),$,$,0,n()*6.28])}let H=f?[5919301,2574389,6649945]:[7431509,4020290,8555872],W=u(16777215,{vertexColors:!0,side:lt});E.forEach((O,Y)=>h(c(rl(i==="camp",340+Y*41,H)),W,O));for(let O=0;O<100;O++){let Y=n()*Math.PI*2,Q=3.6+n()*22,z=Math.cos(Y)*Q,X=Math.sin(Y)*Q;if(i==="waves"&&X<-1.5||i==="spring"&&Math.hypot(z,X+3)<4.4)continue;O%3===0&&N.push([z,.05,X,.23+n()*.55,.15+n()*.32,.25+n()*.65,0,n()*4]);let $=i==="waves"?-.12:-.1+Math.sin(z*.43)*Math.cos(X*.37)*Math.min(.5,Math.max(0,(Q-4)*.07));C.push([z,$-.015,X,.47,.35+n()*.45,.47,0,n()*6,(n()-.5)*.12])}h(I,A,N),h(c(Vp()),u(i==="waves"?9607532:7112277,{side:lt}),C);let j=[];for(let O=0;O<32;O++){let Y=O*Math.PI/16,Q=Math.sin(Y)*36,z=Math.cos(Y)*36;i==="waves"&&z<-9||j.push([Q,0,z,5+n()*4,2+n()*4,4+n()*4])}h(I,u(f?3361605:8230281),j);function k(){let O=c(new wa(4.8,64));O.rotateX(-Math.PI/2);let Y=l(new ot({transparent:!0,uniforms:{t:{value:0},grain:{value:g}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform float t;uniform sampler2D grain;
     void main(){vec2 q=p.xz;
       vec3 grainA=texture2D(grain,q*.13+vec2(t*.006,0.)).rgb;
       vec2 capillary=texture2D(grain,q*mat2(.18,.11,-.11,.18)-vec2(0.,t*.008)).rg;
       float facets=.52*grainA.r+.30*capillary.r+.18*capillary.g;
       vec3 c=mix(vec3(.032,.128,.144),vec3(.105,.27,.26),facets);
       float dist=length(q-vec2(-1.,-.9));
       float ring=sin(dist*15.-t*1.25+.6*grainA.r);
       c=mix(c,vec3(.23,.33,.23),smoothstep(2.4,4.,length(q))*.7);
       c+=vec3(.13,.16,.12)*smoothstep(.85,1.,ring)*exp(-dist*1.1)*(.3+.7*facets);
       c+=vec3(.06,.11,.09)*smoothstep(.48,.82,facets);
       gl_FragColor=vec4(c,.49+.24*facets);
       #include <tonemapping_fragment>
       #include <colorspace_fragment>
     }`}));d(O,Y,0,-.035,-3),s.push(Q=>Y.uniforms.t.value=Q)}if(i==="waves"){let O=Gp(g);d(c(O.geometry),l(O.material),0,-.06,0),s.push(Q=>O.material.uniforms.time.value=Q);let Y=[];for(let Q=0;Q<11;Q++)Y.push([-5.8+Q*.34,.05,-1.7+Math.sin(Q)*.35,.35+n()*.25,.2+n()*.3,.4]);h(I,A,Y).userData.coarseBank=!0}if(i==="spring"){k();let O=[],Y=[];for(let J=0;J<34;J++){let ne=J/34*Math.PI*2+.09*Math.sin(J*7),Ce=3.83+.35*Math.sin(3*ne)+.12*Math.cos(7*ne),ge=.47+.53*(.5+.5*Math.sin(5*ne+.3));O.push([Math.sin(ne)*Ce,-.045,-3+Math.cos(ne)*Ce,(.38+n()*.25)*ge,(.2+n()*.3)*ge,.42*ge,0,ne])}for(let J=0;J<40;J++){let ne=n()*6.28,Ce=n()*3.4;Y.push([Math.sin(ne)*Ce,-.2,-3+Math.cos(ne)*Ce,.12+n()*.13,.08,.15])}h(I,A,O).userData.coarseBank=!0,h(I,u(10660234),Y);let Q=l(new dt({color:10471868,transparent:!0,opacity:.48})),z=d(c(new Ht(.035,.065,.52,8)),Q,-1,.22,-3.9);z.rotation.z=-.18,h(I,A,[[-1.12,.22,-4.05,.43,.4,.4],[-.72,.12,-4.07,.3,.22,.34]]);let X=[],$=[],ee=[];for(let J=0;J<16;J++){let ne=1.3+J*.17,Ce=2.8+n()*.55;X.push([Math.sin(ne)*Ce,-.022,-3+Math.cos(ne)*Ce,.2+n()*.14,.012,.18+n()*.1,0,ne])}h(c(new Ht(.5,.5,1,12)),u(4949608),X);for(let[J,ne]of[[-3.5,-3.7],[3.6,-4.2],[-2.6,-5.7]])for(let Ce=0;Ce<12;Ce++)$.push([J+(n()-.5)*.7,.35,ne+(n()-.5)*.6,.018,.5+n()*.45,.018,0,0,(n()-.5)*.24]);h(c(new Ht(.45,.8,1,5)),u(6914897),$);for(let J=0;J<12;J++){let ne=J/12*6.28;ee.push([Math.sin(ne)*4.05,.17,-3+Math.cos(ne)*4.05,.34,.08,.33,0,ne])}h(I,u(6520923),ee),s.push(J=>{Q.opacity=.47+.035*Math.sin(J*.65)})}function B(O){let Y=[],Q=[],z=O?180:380;for(let ee=0;ee<z;ee++){let J=n()*6.28,ne=O?3+n()*17:38;Y.push(Math.sin(J)*ne,O?.5+n()*3.4:5+n()*26,Math.cos(J)*ne),Q.push(n()*6.28)}let X=c(new Ye);X.setAttribute("position",new Ae(Y,3)),X.setAttribute("phase",new Ae(Q,1));let $=l(new ot({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},flies:{value:O?1:0}},vertexShader:"attribute float phase;uniform float t,flies;varying float alpha;void main(){vec3 p=position;p.y+=flies*.08*sin(t*.24+phase);p.x+=flies*.09*sin(t*.16+phase);vec4 mv=modelViewMatrix*vec4(p,1.);alpha=.65+.12*sin(t*.29+phase);gl_Position=projectionMatrix*mv;gl_PointSize=clamp((flies>.5?58.:16.)/max(1.,-mv.z),flies>.5?2.:1.,8.);}",fragmentShader:"varying float alpha;uniform float flies;void main(){float d=length(gl_PointCoord-.5);float glow=1.-smoothstep(.05,.5,d);vec3 c=mix(vec3(.72,.79,.91),vec3(.86,.98,.29),flies);c=mix(c,vec3(1.,1.,.78),flies*(1.-smoothstep(.02,.16,d)));gl_FragColor=vec4(c,glow*alpha);}"}));t.add(new qn(X,$)),s.push(ee=>$.uniforms.t.value=ee)}if(i==="forest"){B(!0);let O=[];for(let[Q,z]of[[-2.6,-1.7],[2.7,-2.9],[-3,2.7],[3.2,2.5]])for(let X=0;X<9;X++){let $=X*.7;O.push([Q+Math.sin($)*.25,.28,z+Math.cos($)*.25,.1,.75,.13,Math.sin($)*.55,$,Math.cos($)*.55])}h(c(new Gt(1,6,7)),u(6195291),O);let Y=d(c(new Ht(.23,.29,2.3,10)),u(6707528),-2.9,.2,-4);Y.rotation.z=Math.PI/2,Y.rotation.y=.4}if(i==="camp"){B(!1);let O=[];for(let J=0;J<15;J++){let ne=J/15*Math.PI*2;O.push([Math.sin(ne)*.67,.08,-2.4+Math.cos(ne)*.67,.16,.12,.21,0,ne])}h(I,u(8420978),O);let Y=[];for(let J=0;J<4;J++){let ne=J*Math.PI/4;Y.push([0,.12,-2.4,.1,.94,.1,Math.PI/2,ne])}h(c(new Ht(1,1,1,9)),u(5718064),Y);let Q=Bp();c(Q.geometry),l(Q.material),Q.position.set(0,.11,-2.4),t.add(Q);let z=[];for(let J=0;J<24;J++){let ne=n()*6.28,Ce=n()*.42;z.push([Math.sin(ne)*Ce,.08,-2.4+Math.cos(ne)*Ce,.045+n()*.055,.025,.06,0,ne])}h(I,l(new dt({color:12012057})),z),s.push(J=>Q.material.uniforms.t.value=J);let X=new Gs(16757852,2.1,7,2);X.position.set(0,.65,-2.4),t.add(X);let $=c(kp()),ee=P(u(16777215,{vertexColors:!0}));for(let[J,ne,Ce]of[[-2,-1.8,.35],[1.9,-2.2,-.45],[.3,-4.4,1.5]]){let ge=d($,ee,J,.19,ne);ge.rotation.z=Math.PI/2,ge.rotation.y=Ce}}return t.userData={theme:i,offline:!0,originalProceduralMaterials:!0},{root:t,update(O){if(o)return;let Y=Number.isFinite(O)?O:0;for(let Q of s)Q(Y)},dispose(){o||(o=!0,t.removeFromParent(),t.traverse(O=>{O.isInstancedMesh&&O.dispose()}),r.forEach(O=>O.dispose()),a.forEach(O=>O.dispose()),e||g?.dispose(),t.clear(),s.length=0)}}}var Xp=[[-4,9,-18],[7,12,-23],[-13,11,-21],[12,11,15]],X_=[16760159,7136472,15310814,10932875].map(i=>new Ie(i)),j_=[0,1.48,0,0],cl=Object.freeze({period:19,phaseStep:4.3,secondWave:.24,hold:.78}),K_=`
attribute vec3 origin, direction, tint;
attribute vec4 motion;
attribute vec3 shape;
uniform float t, period, hold;
varying vec2 mark;
varying vec3 shade;
varying float opacity, kind, trailStrength;

vec3 flight(float age) {
  return origin + direction * motion.z * (1. - exp(-age * .66))
    - vec3(0., .105 * age * age, 0.);
}
void main() {
  kind = shape.x;
  shade = tint;
  mark = position.xy;
  trailStrength = 1.;
  float age = mod(t + motion.x, period) - motion.y;
  float progress = age / motion.w;
  opacity = smoothstep(0., .035, age) * (1. - smoothstep(hold, 1., progress));
  if (opacity <= 0.) {
    gl_Position = vec4(2., 2., 2., 1.);
    return;
  }
  vec4 head = modelViewMatrix * vec4(flight(age), 1.);
  if (kind == 2.) {
    // Three connected spans sample the same falling arc as their carrier.
    float headAge = max(0., age - shape.z * .32);
    head = modelViewMatrix * vec4(flight(headAge), 1.);
    vec4 tail = modelViewMatrix * vec4(flight(max(0., headAge - .32)), 1.);
    vec2 delta = head.xy - tail.xy;
    vec2 crosswise = vec2(delta.y, -delta.x) / max(.0001, length(delta));
    float along = mark.y * .5 + .5;
    trailStrength = (1. - (shape.z + 1. - along) / 3.) * smoothstep(0., .12, headAge);
    head = mix(tail, head, along);
    head.xy += crosswise * mark.x * shape.y * mix(.13, 1., trailStrength);
  } else {
    float angle = direction.x * 5. + direction.y * age * .65;
    if (kind == 4.) {
      head.xy += mark * shape.y * mix(.40, 1., progress);
    } else {
      vec2 q = mark * vec2(1., kind == 3. ? 1. : 1.24);
      head.xy += mat2(cos(angle), sin(angle), -sin(angle), cos(angle)) * q * shape.y;
    }
  }
  gl_Position = projectionMatrix * head;
}
`,J_=`
varying vec2 mark;
varying vec3 shade;
varying float opacity, kind, trailStrength;
void main() {
  float alpha;
  vec3 colour;
  #ifdef FIREWORK_ACCENT
    float circle = length(mark);
    alpha = opacity * (1. - smoothstep(.12, 1., circle));
    colour = mix(shade, vec3(1., .94, .82), kind == 4. ? .31 : .16);
    alpha *= kind == 4. ? .55 : .52;
  #else
    float diamond = abs(mark.x) + abs(mark.y);
    float star = diamond + min(abs(mark.x), abs(mark.y)) * 2.1;
    float contour = kind == 2. ? abs(mark.x) : (kind == 1. ? star : diamond);
    float edge = max(fwidth(contour), .025);
    float inside = 1. - smoothstep(.72 - edge, .72 + edge, contour);
    float core = 1. - smoothstep(.16, .35, contour);
    vec3 body = min(shade * 1.28, vec3(1.));
    colour = mix(shade * .25, body, inside);
    colour = mix(colour, mix(body, vec3(1.), .32), core * .72);
    alpha = opacity * (1. - smoothstep(1. - edge, 1. + edge, contour));
    alpha *= kind == 2. ? .90 * trailStrength : .96;
  #endif
  gl_FragColor = vec4(colour, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  // Transform colour first so the blended output remains correctly premultiplied.
  #include <premultiplied_alpha_fragment>
}
`;function jp(i,e,t,n,s){let r=n(new Ia);r.setAttribute("position",new Ae([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);for(let[c,l]of[["origin",3],["direction",3],["tint",3],["motion",4],["shape",3]])r.setAttribute(c,new ui(new Float32Array(i.flatMap(u=>u[c])),l));r.instanceCount=i.length;let a=s(new ot({transparent:!0,depthWrite:!1,premultipliedAlpha:!e,blending:e?Yi:bs,defines:e?{FIREWORK_ACCENT:1}:{},uniforms:{t,period:{value:cl.period},hold:{value:cl.hold}},vertexShader:K_,fragmentShader:J_})),o=new Ne(r,a);return o.name=e?"firework-accents":"firework-colour-and-trails",o.renderOrder=e?7:6,o.frustumCulled=!1,o}function Kp(i,e){let t=[],n=[],s={value:0},r=7007,a=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let c=0;c<Xp.length;c++){let l=Xp[c],u=X_[c].toArray(),d=c*cl.phaseStep;n.push({origin:l,tint:u,direction:[0,0,0],motion:[d,0,0,.13],shape:[4,.2,0]});for(let h=0;h<112;h++){let f=h*2.399963+a()*.54,g=1-2*(h+.5)/112,y=Math.sqrt(1-g*g),m=[Math.cos(f)*y,g,Math.sin(f)*y],p=h%3===0?cl.secondWave:0,v=(p?2.4:3.1)+a()*2.1,S=h%7===0,x=4+a()*1.08+(S?.96:0)+j_[c],_=h%5===0,w=(_?.145:.101)+a()*.05;if(S)for(let b=2;b>=0;b--)t.push({origin:l,tint:u,direction:m,motion:[d,p,v,x],shape:[2,.109,b]});if(t.push({origin:l,tint:u,direction:m,motion:[d,p,v,x],shape:[_?1:0,w,0]}),h%5===0){let b=p+.38+h%9*.06,M=4.65+h%11*.104;n.push({origin:l,tint:u,direction:m,motion:[d,b,v*.81,M],shape:[3,.085,0]})}}}return{layers:[jp(t,!1,s,i,e),jp(n,!0,s,i,e)],update(c){s.value=c}}}function Y_(i){let n=document.createElement("canvas");n.width=n.height=512;let s=n.getContext("2d",{alpha:!1}),r=[],a=["#beb392","#b7bdb2","#d1b18a","#91a7a9","#cfbd98","#879ba5"];function o(l,u,d,h,f){s.fillStyle=f,s.fillRect(l,u,d,h)}for(let l=0;l<16;l++){s.save(),s.translate(l%4*128,Math.floor(l/4)*128);let u=Math.floor(l/4),d=l%4,h=[["#4c4548","#4a4442","#50474a","#434347"],["#43505a","#555553","#4b5054","#51545c"],["#294251","#293f52","#344954","#314855"],["#42505c","#444b55","#46535c","#3b4854"]][u][d];o(0,0,128,128,h);let f=0,g=[[4,5,3,6],[3,6,4,5],[8,9,7,10],[5,4,6,5]][u][d],y=[[2,3,2,3],[4,6,3,7],[15,16,14,18],[11,10,12,14]][u][d],m=u===0?19:8,p=120/g,v=(119-m)/y;if(u===0){for(let S=0;S<270;S++)o(i()*128,i()*128,2+i()*4,1,i()<.5?"#534b48":"#474141");o(0,5,128,3,"#646266"),o(0,9,128,3,"#333b40")}for(let S=0;S<y;S++){let x=7+S*v;(u===1||u===2)&&o(1,x+v-1,126,u===1?2:1,"#28363e");let _=i();for(let w=0;w<g;w++){let b=4+w*p,M=p*(u===0?.56:u===1?.71:u===2?.83:.54),P=v*(u===0?.58:u===2?.75:.65),I=b+(p-M)*.5,A=x+v*.1,E=i()<(u===0?.31:u===1?.36:u===2?.19:.27)+(_>.72?.2:0);o(I-1,A-1,M+2,P+2,u===0?"#70615b":"#23303a");let N=E?a[Math.floor(i()*a.length)]:u===2?["#405969","#3e5363","#344a59"][Math.floor(i()*3)]:"#28353f";o(I,A,M,P,N),E&&(f++,i()<.46&&o(I,A,M,P*(.16+i()*.33),"#837b70")),u!==2&&(o(I+M*.51,A,1,P,"#454847"),o(I-1,A+P,M+2,1,"#64676a")),u===1&&(w+d)%3!==0&&(d!==2||S%2===0)&&(o(I-2,A+P-2,M+4,2,"#606669"),o(I-2,A+P+1,M+4,2,"#29363b"))}}if(u===2)for(let S=1;S<g;S++)o(4+S*p,4,1.4,118,"#72828b");else if(u===3){for(let S of[6,9,116,119])o(S,2,1.5,121,"#70787d");o(0,7,128,2,"#798183")}o(0,121-m*.68,128,m*.7,"#313b41");for(let S=0;S<(u===0?4:6);S++){let x=6+S*(u===0?29:20);o(x,123-m*.65,u===0?20:12,m*.56,S%3===d%3?"#9e8e71":"#46515a"),o(x+6,123-m*.65,1,m*.56,"#39454b")}r[l]=f,s.restore()}let c=new $t(n);return c.colorSpace=Rt,c.anisotropy=2,{texture:c,occupied:r}}function Jp(i){let{texture:e,occupied:t}=Y_(i),n=[],s=[],r=[],a=[],o=0;function c(m,p,v,S,x){let _=n.length/3,w=v%4/4,b=(3-Math.floor(v/4))/4;for(let M=0;M<m.length;M++)n.push(...m[M]),s.push(w+(.012+.976*p[M][0])*.25,b+(.012+.976*p[M][1])*.25),r.push(S,x??0);for(let M=2;M<m.length;M++)a.push(_,_+M-1,_+M)}let l=[[0,0],[1,0],[1,1],[0,1]];function u(m,p){let v=Math.sin(m),S=Math.cos(m),x=v*p,_=-S*p,w=(A,E,N)=>[x+S*A-v*N,E,_+v*A+S*N],b=(A,E)=>[[-A/2,-E/2],[-A/2,E/2],[A/2,E/2],[A/2,-E/2]];function M(A,E,N,C,{taper:F=1,x:H=0,z:W=0,solid:j=0,crop:k=1,cropV:B=1}={}){let O=A.map(([Q,z])=>w(H+Q,E,W+z)),Y=A.map(([Q,z])=>w(H+Q*F,N,W+z*F));for(let Q=0;Q<O.length;Q++){let z=(Q+1)%O.length,X=A[z][0]-A[Q][0],$=A[z][1]-A[Q][1],ee=.72+.27*Math.max(0,(X*.76+$*.64)/Math.hypot(X,$)),J=(C%4+Q%3+4)%4+4*Math.floor(C/4);c([O[Q],O[z],Y[z],Y[Q]],[[0,0],[k,0],[k,B],[0,B]],J,ee,j),j||(o+=Math.round(t[J]*k*B))}c(Y,Y.map(()=>[.5,.5]),C,.84,1)}function P(A,E,N,C,F,H){M(b(A,E),N,N+C,F,H)}function I(A,E,N,C,F){P(A,E,-.12,N+.12,F);let H=(W,j,k=0)=>w(W,N+k,j);for(let W of[-1,1])c([H(-A/2,W*E/2),H(A/2,W*E/2),H(0,W*E/2,C)],[[0,.72],[1,.72],[.5,1]],F,.83);for(let W of[-1,1])c([H(W*A*.53,-E*.54),H(W*A*.53,E*.54),H(0,E*.54,C+.04),H(0,-E*.54,C+.04)],l,F,W<0?.7:.9,1)}return{box:P,gable:I,shell:M,rectangle:b}}for(let m=0;m<38;m++){let p=(m+.19*Math.sin(m*2.77))*Math.PI*2/38,v=19.2+.94*Math.sin(3*p+.3)+i()*.85,S=u(p,v),x=[0,3,1,5,2,6,4,1,3,0,6][m%11],_=1.81+i()*1.7,w=1.48+i()*.7;if(x<3){let b=1.21+i()*.75;S.gable(_,w,b,.37+i()*.45,m%4),x===1&&S.box(_*.7,.42,b*.48,.077,0,{x:_*.08,z:w*.51,solid:1})}else{let b=2.02+i()*2.24,M=x===5?b*.61:b;S.box(_,w,-.12,M,4+m%4),S.box(_*1.035,w*1.035,M-.12,.085,4,{solid:1}),x===5?S.box(_*.67,w*.75,M-.035,b-M,4+(m+1)%4,{x:-_*.13,z:-w*.08,cropV:.5}):x===6&&(S.shell(S.rectangle(_*1.02,w),b-.035,b+.43,0,{taper:.73,solid:1}),S.box(_*.35,w*.44,b+.39,.19,4,{x:_*.08,solid:1}))}}for(let m=0;m<35;m++){let p=(m+.19*Math.sin(m*1.83))*Math.PI*2/35,v=(1+Math.cos(p*4+2.32))*.5,S=24.3+i()*2.9,x=u(p,S),_=1.55+i()*1.1,w=1.45+i()*.9,b=3.82+v*(3.45+i()*2.3)+i()*1.94,M=(m*13+4)%7,P=(M%2?12:8)+m%4;if(M===0||M===3){let I=Array.from({length:8},(A,E)=>{let N=-E*Math.PI/4;return[Math.cos(N)*_*.57,Math.sin(N)*w*.57]});x.shell(I,-.1,b,P,{crop:.47}),x.shell(I.map(([A,E])=>[A*.89,E*.89]),b,b+.5,P,{taper:.66,solid:1})}else M===1||M===4?(x.box(_*1.25,w,-.1,b*.57,P),x.box(_*.93,w*.9,b*.57-.1,b*.31,P,{x:-_*.12}),x.box(_*.63,w*.7,b*.88-.1,b*.15,P,{x:-_*.23}),x.box(_*.46,w*.55,b*1.03-.1,.18,P,{x:-_*.23,solid:1})):(x.box(_,w,-.1,b,P),x.box(_*.6,w*.7,b-.1,.3+i()*.42,P,{x:_*.12,solid:1}),M===2&&x.box(.046,.046,b+.2,.82,P,{x:_*.12,solid:1}))}for(let m=0;m<48;m++){let p=m*Math.PI/24;u(p,18.1+.5*Math.sin(3*p+.3)).box(2.47,.32,-.24,.42,0,{solid:1})}let d=new Ye;d.setAttribute("position",new Ae(n,3)),d.setAttribute("uv",new Ae(s,2)),d.setAttribute("faceData",new Ae(r,2)),d.setIndex(a),d.computeBoundingSphere();let h=`
 attribute vec2 faceData;varying vec2 panel,data;varying vec3 worldPoint;
 void main(){panel=uv;data=faceData;worldPoint=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,f=`
 uniform sampler2D elevation;varying vec2 panel,data;varying vec3 worldPoint;
 vec3 facade(vec2 uv){vec3 albedo=texture2D(elevation,uv).rgb;
 return mix(albedo*data.x,vec3(.047,.063,.069)*data.x,data.y);}`,g=new ot({side:lt,uniforms:{elevation:{value:e}},vertexShader:h,fragmentShader:f+`void main(){
   vec3 c=facade(panel);float mist=smoothstep(18.,29.,length(worldPoint.xz));
   gl_FragColor=vec4(mix(c,vec3(.062,.086,.111),mist*.13),1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}),y=new ot({side:lt,transparent:!0,depthWrite:!1,uniforms:{elevation:{value:e},time:{value:0}},vertexShader:h,fragmentShader:f+`uniform float time;void main(){
   float h=max(worldPoint.y,0.);float a=atan(worldPoint.x,worldPoint.z);
   float wave=sin(h*15.+a*45.+time*.90+sin(a*39.-time*.45));
   vec2 uv=panel+vec2(.0019*wave,.0012*sin(h*13.+time*.72));
   vec3 c=facade(uv);float brightness=dot(c,vec3(.21,.70,.09));
   float glint=smoothstep(.018,.30,brightness)*(.44+.56*smoothstep(-.68,.65,wave));
   gl_FragColor=vec4(c*vec3(.83,.95,1.)+.012,glint*.79*exp(-h*.06));
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`});return{geometry:d,land:g,reflection:y,texture:e,litWindows:o}}function Yp(i,e){if(!["aurora","fireworks","citynight"].includes(i))throw Error("Unknown night scene: "+i);let t=new et;t.name="night-"+i;let n=new Set,s=new Set,r=[],a=!1,o=923,c=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,l=E=>(n.add(E),E),u=E=>(s.add(E),E),d=(E,N={})=>u(new dt({color:E,...N}));function h(E,N,C=0,F=0,H=0){let W=new Ne(E,N);return W.position.set(C,F,H),t.add(W),W}function f(E,N,C){let F=new _n(E,N,C.length),H=new Tt;return C.forEach((W,j)=>{H.position.set(W[0],W[1],W[2]),H.scale.set(W[3],W[4],W[5]),H.rotation.set(0,W[6]||0,0),H.updateMatrix(),F.setMatrixAt(j,H.matrix),W[7]!==void 0&&F.setColorAt(j,new Ie(W[7]))}),F.instanceMatrix.needsUpdate=!0,F.computeBoundingSphere(),t.add(F),F}let g=u(new ot({side:Wt,depthWrite:!1,uniforms:{city:{value:i==="citynight"?1:0}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform float city;void main(){vec3 n=normalize(p);float h=max(0.,n.y);vec3 c=mix(vec3(.048,.085,.125),vec3(.009,.018,.045),pow(h,.48));
   c+=city*vec3(.05,.035,.022)*exp(-h*8.);float moon=dot(n,normalize(vec3(-.42,.36,-1.)));c+=vec3(.34,.39,.42)*smoothstep(.9993,.99975,moon);c+=vec3(.016,.022,.031)*pow(max(0.,moon),70.);
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   }`})),y=h(l(new Gt(48,32,18)),g);y.renderOrder=-100,t.add(new ji(9217730,2303789,.72));let m=new hi(11192282,.6);m.position.set(-6,12,-8),t.add(m);let p=[],v=[];for(let E=0;E<650;E++){let N=c()*Math.PI*2,C=.12+c()*.88,F=Math.sqrt(1-C*C)*43;p.push(Math.cos(N)*F,C*43,Math.sin(N)*F);let H=.22+c()*.34;v.push(H*.82,H*.9,H)}let S=l(new Ye);S.setAttribute("position",new Ae(p,3)),S.setAttribute("color",new Ae(v,3)),t.add(new qn(S,u(new _i({vertexColors:!0,size:.065,transparent:!0,opacity:i==="citynight"?.45:.75,depthWrite:!1}))));let x=e??al();h(l(Hp()),eo(d(i==="aurora"?5004128:4344396,{vertexColors:!0}),x),0,-.06,1.3);let _=[];for(let E=0;E<34;E++){let N=E*2.4+.26*c(),C=Bh(N)*(.81+.24*c()),F=.1+.26*c()**2;_.push([Math.sin(N)*C,-.055,1.3+Math.cos(N)*C,F*1.5,F*.67,F,c()*6])}let w=l(ol());f(w,eo(d(5726570,{vertexColors:!0}),x),_);let b=sl("stars");b.scale.set(1.4,.81,1.4),b.material.color.setRGB(.29,.33,.38),l(b.geometry),u(b.material),t.add(b);let M=u(new ot({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},grain:{value:x},kind:{value:i==="citynight"?1:0}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform float t,kind;uniform sampler2D grain;void main(){
   vec2 slope=texture2D(grain,p.xz*vec2(.11,.27)+vec2(.007,-.012)*t).rg;
   float w=.54*sin(p.z*4.6+t*.31+4.*slope.r)+.46*sin(p.x*.7-p.z*7.2-t*.22+3.*slope.g);
   vec3 c=vec3(.014,.034,.047)+vec3(.004,.009,.012)*w;
   float stripe=exp(-abs(p.x+.42*abs(p.z))*.45)*smoothstep(.44,.91,w);c+=vec3(.023,.030,.038)*stripe;
   gl_FragColor=vec4(c,kind>.5?.57+.20*w:.89);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   }`})),P=l(new Ot(90,90));P.rotateX(-Math.PI/2);let I=h(P,M,0,-.12,0);I.renderOrder=5,r.push(E=>M.uniforms.t.value=E);let A=null;if(i==="citynight"){let E=l(new Gi(17.2,31,72));E.rotateX(-Math.PI/2),h(E,d(2241082),0,-.095,0);let N=Jp(c);A=N.texture;let C=l(N.geometry);h(C,u(N.land));let F=h(C,u(N.reflection),0,-.24,0);F.scale.y=-1,r.push(H=>N.reflection.uniforms.time.value=H),t.userData.litWindows=N.litWindows,t.userData.correspondingReflections=N.litWindows}if(i==="aurora"){for(let C=0;C<3;C++){let F=l(new Ot(1,1,80,10)),H=F.attributes.position;for(let j=0;j<H.count;j++){let k=H.getX(j)+.5,B=H.getY(j)+.5,O=(k-.5)*Math.PI*1.55+C*.37,Y=18+C*5;H.setXYZ(j,Math.sin(O)*Y,6+B*(7+C)+Math.sin(k*9+C)*1.8,-Math.cos(O)*Y)}F.computeVertexNormals();let W=u(new ot({transparent:!0,depthWrite:!1,side:lt,uniforms:{t:{value:0},layer:{value:C}},vertexShader:"varying vec2 v;uniform float t,layer;void main(){v=uv;vec3 p=position;p.x+=.4*sin(t*.06+v.x*8.+layer);p.y+=.25*sin(t*.09+v.x*12.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`varying vec2 v;uniform float t,layer;void main(){float edge=smoothstep(0.,.12,v.x)*(1.-smoothstep(.85,1.,v.x));float vertical=pow(sin(v.y*3.14159),1.35);float folds=.62+.22*sin(v.x*72.+sin(v.x*19.+t*.10)*1.6)+.10*sin(v.x*151.-t*.07);
       vec3 c=mix(vec3(.18,.66,.48),vec3(.40,.31,.65),smoothstep(.35,1.,v.y)+layer*.1);gl_FragColor=vec4(c,edge*vertical*folds*.30);
       #include <tonemapping_fragment>
       #include <colorspace_fragment>
       }`}));h(F,W),r.push(j=>W.uniforms.t.value=j)}let E=[],N=[];for(let C=0;C<33;C++){let F=c()*6.28,H=14+c()*16,W=2+c()*4,j=Math.sin(F)*H,k=Math.cos(F)*H;E.push([j,.17,k,W,W,W,c()*6.28]),N.push([j,-.03,k,1.8+c(),.3,1.8+c(),0])}f(w,d(2505536),N),f(l(rl(!0,735,[4277825,1979960,3493194])),d(16777215,{vertexColors:!0,side:lt}),E)}if(i==="fireworks"){let E=Kp(l,u);t.add(...E.layers),r.push(E.update),o=455706921;let N=[];for(let C of[-.95,.24,1.6,3.3,4.6])for(let F=0;F<6;F++){let H=C+c()*.15,W=21+c()*1.4;N.push([Math.sin(H)*W,.08+c()*.18,-Math.cos(H)*W,.055,.04,.055,0,c()>.4?10847574:6915210])}f(l(new un),d(16777215),N)}return Object.assign(t.userData,{theme:i,offline:!0,originalProceduralMaterials:!0}),{root:t,update(E){if(!a)for(let N of r)N(Number.isFinite(E)?E:0)},dispose(){a||(a=!0,t.removeFromParent(),t.traverse(E=>{E.isInstancedMesh&&E.dispose()}),n.forEach(E=>E.dispose()),s.forEach(E=>E.dispose()),e||x.dispose(),A?.dispose(),t.clear(),r.length=0)}}}var Z_=2*Math.PI,$_=()=>new dt({vertexColors:!0,side:lt}),ts=(i,e,t)=>new G(i,e,t);function Ys(i){let e=i.map(([n,s])=>{let r=n.index?n.toNonIndexed():n;r!==n&&n.dispose();let a=r.getAttribute("position"),o=r.getAttribute("normal"),c=[],l=new Ie(s);for(let u=0;u<a.count;u++){let d=o?.78+.2*o.getY(u)+.1*o.getZ(u):1;c.push(l.r*d,l.g*d,l.b*d)}for(let u of Object.keys(r.attributes))u!=="position"&&r.deleteAttribute(u);return r.setAttribute("color",new Ae(c,3)),r}),t=Ks(e);return e.forEach(n=>n.dispose()),new Ne(t,$_())}function Wr(i,e){let t=new Ye;return t.setAttribute("position",new Ae(i.flat(),3)),t.setIndex(e),t.computeVertexNormals(),t}function Ci(i,e,t,n=7){let s=ts(...i),r=ts(...e).sub(s),a=new Ht(t*.83,t,r.length(),n);return a.applyQuaternion(new zt().setFromUnitVectors(ts(0,1,0),r.clone().normalize())),a.translate(...s.addScaledVector(r,.5).toArray())}function Zs(i,e,t,n,s){return i.position.set(t,n,s),i.add(e),e}function Q_(i){let e=[-.64,.28,0],t=[.64,.28,0],n=[0,0,0],s=[];for(let a of[-1,1]){let o=[-.26,.1,a*.22],c=[.26,.1,a*.22];s.push([Wr([e,o,n,c,t],[0,1,2,1,3,2,2,3,4]),a>0?13937783:11771011],[Wr([e,o,[0,.48,0],c,t],[0,1,2,2,3,4]),a>0?16771259:14404782],[Wr([o,c,[0,.48,0]],[0,1,2]),a>0?13146469:16445655])}let r=Zs(i,Ys(s),1.58,.02,-4.55);return(a,o)=>{r.position.set(.28*Math.sin(a*.2),.48*(1-o)+.025*Math.sin(a*.9),.9*(1-o)),r.rotation.set(.045*Math.sin(a),.28+.14*Math.sin(a*.3),.045*Math.cos(a*.78))}}function Zp(i,e){let t=e?26:13,n=new Tt,s=e?new ks(1):new Gt(1,12,8),r=e?new dt({color:16768886}):new ot({transparent:!0,depthWrite:!1,vertexShader:`
    varying vec3 n,v; void main(){vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);
    n=normalize(normalMatrix*mat3(instanceMatrix)*normal);v=-p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec3 n,v;void main(){float edge=pow(1.-abs(dot(normalize(n),normalize(v))),1.5);
    float glint=pow(max(0.,dot(normalize(n),normalize(vec3(-.45,.58,.67)))),32.);
    gl_FragColor=vec4(mix(vec3(.48,.83,.89),vec3(1.),glint),.08+.64*edge+.62*glint);}`}),a=new _n(s,r,t);return a.frustumCulled=!1,i.add(a),i.position.set(e?-.58:.21,e?1.36:.27,e?-2.8:-3.5),(o,c)=>{for(let l=0;l<t;l++){let u=l*2.39996,d=(o*.17+l/t)%1;if(e){let h=1+1.4*(1-c);n.position.set(Math.sin(u+o*.36)*(.24+l/t*.68)*h,.32*Math.cos(u*2+o*.56),Math.cos(u+o*.31)*.42),n.scale.setScalar(.012+.013*(.5+.5*Math.sin(u+o*1.1)))}else n.position.set(.22*Math.sin(u+d*6)+.22*d,2.2*d,.18*Math.cos(u)),n.scale.setScalar((.055+.063*(l%4)/3)*Math.min(1,d*14,(1-d)*14));n.updateMatrix(),a.setMatrixAt(l,n.matrix)}a.instanceMatrix.needsUpdate=!0}}function ey(i){let e=[[-1.8,.13,-.1],[-.45,.92,.1],[1.6,-.15,-.4]],t=[];e.forEach(([s,r,a])=>t.push([new ks(.095).translate(s,r,a),16769184]));for(let s=1;s<e.length;s++)t.push([Ci(e[s-1],e[s],.019),15911314]);let n=Zs(i,Ys(t),-.42,3,-8.5);return(s,r)=>{n.scale.x=.02+.98*r}}function ty(i){let e=[],t=[],n=[];for(let o=0;o<=54;o++){let c=o/54,l=(c-.5)*8,u=.5*Math.sin(c*6)+.22*Math.sin(c*13),d=.64*Math.cos(c*8),h=1.4+.6*Math.sin(c*9),f=.66+.34*Math.sin(c*68+.8*Math.sin(c*14));for(let[g,y]of[[0,0],[.12,.96],[.42,.63],[1,0]])e.push(l,u+h*g,d-.53*g),n.push(.22+.12*g,.91-.36*g,.56+.34*g,y*f*Math.min(1,c*10,(1-c)*10));if(o)for(let g=0;g<3;g++){let y=4*o+g;t.push(y-4,y-3,y,y,y-3,y+1)}}let s=Wr(e,t);s.setAttribute("color",new Ae(n,4));let r=new dt({vertexColors:!0,transparent:!0,opacity:.8,side:lt,depthWrite:!1}),a=Zs(i,new Ne(s,r),-.4,2.9,-10);return(o,c)=>{a.scale.set(.04+.96*c,.9+.1*Math.sin(o*.43),1),a.rotation.y=.06*Math.sin(o*.27),r.opacity=.8+.05*Math.sin(o*.52)}}function ny(i){let e=[];for(let n=0;n<2;n++){let s=n?13:22;for(let r=0;r<s;r++){let a=r*Z_/s+n*.2,o=(n?.82:1.38)*(.89+.11*Math.sin(r*2.4)),c=.86+Math.cos(a)*.64+n*.26,l=Math.sin(a)*o*.7,u=[],d=[],h;for(let f=0;f<=6;f++){let g=f/6,y=.006+.014*(1-g),m=Math.cos(a)*o*g,p=c*(1-Math.pow(1-g,2))-(n?.88:1.62)*g*g;if(h=[m,p,l*g],u.push([m-y,p,l*g],[m+y,p,l*g]),f){let v=2*f;d.push(v-2,v-1,v,v,v-1,v+1)}}e.push([Wr(u,d),n?16770460:16758342],[new ks(.035).translate(...h),16768903])}}let t=Zs(i,Ys(e),2,3.87,-6.6);return(n,s)=>{t.scale.setScalar((.18+.82*s)*(1+.025*Math.sin(n*1.16))),t.position.y=-1.15*(1-s),t.rotation.y=.045*Math.sin(n*.38)}}function iy(i){let e=(s,r,a,o,c,l)=>new un(s,r,a).translate(o,c,l),t=[[e(2.2,2.7,1.3,0,1.36,-.66),3163475],[e(2.38,.15,1.58,0,2.76,-.65),5596017]];for(let s=0;s<3;s++)for(let r=0;r<4;r++){let a=(r-1.5)*.45,o=.57+s*.75;t.push([e(.31,.42,.03,a,o,.013),(s+r)%3===0?16764547:16768924],[e(.025,.42,.035,a,o,.031),5261116])}for(let s=0;s<3;s++)for(let r=0;r<4;r++){let a=(r-1.5)*.45,o=-.69-s*.75;t.push([e(.26,.33,.02,a,o,.02),12029524])}let n=Zs(i,Ys(t),1.75,-.03,-12.3);return(s,r)=>{n.scale.y=.95+.05*r}}function sy(i){let e=[[new Ht(.16,.23,.28,14).translate(0,.11,0),12603448],[new Ht(.15,.16,.16,14).translate(0,.33,0),16770491],[new Ht(.025,.035,.58,8).translate(0,.66,0),7755586],[new Gt(.07,8,6).translate(0,.97,0),16433782]],t=Zs(i,Ys(e),1.45,-.04,-4.45);return(n,s)=>{t.position.y=(1-s)*.42+.041*Math.sin(n*1.23),t.rotation.z=.12*Math.sin(n*.81)}}var to=.65,ll=4.2,zh=ts(-.38,-.027,-2.18),ry=ts(.23,.055,-3.38);function Qp(){let i=[0,.055,.015],e=[0,0,-.37],t=[0,0,.3],n=[e,[-.14,.006,-.2],[-.2,.013,.02],[-.13,.006,.18],t],s=[e,[.15,.006,-.19],[.216,.008,-.08],[.074,.031,-.027],[.215,.008,.076],[.13,.006,.18],t],r=a=>Wr([i,...a],a.slice(1).flatMap((o,c)=>[0,c+1,c+2]));return Ys([[r(n),12743977],[r(s),15378755],[Ci([0,.01,-.3],i,.009),16766075],[Ci(i,[0,.015,.29],.011),16766075],[Ci(i,[-.16,.027,-.095],.006),16369493],[Ci(i,[.15,.028,.119],.006),16766075],[Ci([0,.015,.29],[.04,.021,.42],.011),10642740]])}function ay(i){let e=Qp(),t=[];i.add(e);let n=ts(.04,.021,.42).applyAxisAngle(ts(0,1,0),.12).add(zh);n.y=-.028;let s=new Gi(.93,1,48);s.rotateX(-Math.PI/2);for(let l=0;l<2;l++){let u=new dt({color:12117201,transparent:!0,depthWrite:!1,side:lt}),d=new Ne(l?s.clone():s,u);d.position.copy(n),i.add(d),t.push(d)}let r=(l,u)=>{let d=Math.max(0,l-to),h=qt.smoothstep(l,to,ll),f=Math.max(0,l-ll),g=1-qt.smoothstep(l,0,to),y=1-u;e.position.copy(zh).lerp(ry,h),e.position.x+=.16*Math.sin(Math.PI*h)+.07*Math.sin(f*.9),e.position.y+=(g+y)*.48+.008*Math.sin(d*2.1),e.rotation.set((g+y)*.28+.32*h,.12+.56*h+.17*Math.sin(f*.64),.4*(g+y));for(let m=0;m<t.length;m++){let p=t[m],v=l-to-m*.23;p.visible=v>=0&&v<1.25&&u===1,p.visible&&(p.scale.setScalar(.035+.64*v),p.material.opacity=.62*(1-v/1.25))}},a=ts(.12,1.25,.82),o=ts(0,0,0),c=!1;return r.grip=l=>{c=!1,e.position.copy(l??a),e.rotation.set(.52,.12,0),e.scale.setScalar(.28);for(let u of t)u.visible=!1},r.release=()=>{o.copy(e.position),c=!0},r.position=e.position,Object.assign((l,u)=>{r(l,u);let d=c?qt.smoothstep(l,0,to):1;d<1&&(e.position.copy(o).lerp(zh,d),e.rotation.set(.52*(1-d),.12,0)),e.scale.setScalar(.28+.72*d)},{grip:r.grip,release:r.release,position:e.position})}function oy(i){let e=Qp();return i.add(e),t=>{let n=qt.smoothstep(t,0,1.6);e.position.set(.7+.25*(1-n),.054+.015*Math.sin(t*1.6),-4.73+.42*(1-n)),e.rotation.set(.32+.04*Math.sin(t),.68,.055*Math.sin(t*1.6))}}function cy(i){let e=[[Ci([-.47,0,.28],[.47,.16,-.25],.13,10),10380624],[Ci([-.475,0,.285],[-.448,.005,.264],.121,10),14722924],[Ci([.1,.1,-.04],[.22,.29,.035],.052),11107157]];for(let n=0;n<4;n++)e.push([Ci([-.37+n*.1,.089,.22-n*.045],[.15+n*.06,.19,-.08-n*.09],.015),n%2?16755791:14048555]);let t=Zs(i,Ys(e),.25,.17,-2.02);return(n,s)=>{t.position.set(.63*(1-s),.6*(1-s),.38*(1-s)),t.rotation.z=.48*(1-s)}}var $p={shore:Q_,deep:i=>Zp(i,!1),stars:ey,forest:i=>Zp(i,!0),aurora:ty,fireworks:ny,citynight:iy,waves:sy,spring:ay,camp:cy,downstream:oy};function Gh(i){if(!Object.hasOwn($p,i))throw new RangeError("Unknown story theme: "+i);let e=new et;e.name="story-"+i,e.visible=!1;let t=$p[i](e),n=!1;return{group:e,position:t.position,grip(s){n||!t.grip||(e.visible=!0,t.grip(s))},release:t.release,update(s,r){if(n)return;let a=Number.isFinite(r)?qt.clamp(r,0,1):0;e.visible=a>0,e.visible&&(i!=="spring"&&e.scale.setScalar(Math.min(1,a*4)),t(Number.isFinite(s)?Math.max(0,s):0,a))},dispose(){n||(n=!0,e.visible=!1,e.removeFromParent(),e.traverse(s=>{s.isInstancedMesh&&s.dispose(),s.geometry?.dispose(),s.material?.dispose()}),e.clear())}}}function*qr(i,e,t,n,s,r,a,o=!1,c=null){let l=new Os,u=i.getContext(),d=new Set,h=new Set;l.matrixWorldAutoUpdate=!1;let f=[];function g(x,_){x.material&&!x.userData.bedroomHit&&!h.has(x)&&(h.add(x),f.push([x,_]))}n?.traverse(x=>g(x,"destination")),s?.traverse(x=>g(x,"room")),o||(g(r.rim,"rim"),t.traverseVisible(x=>g(x,"visible")));let y=new Set;t.traverseVisible(x=>{x.isLight&&y.add(x)}),n?.traverse(x=>{x.isLight&&y.add(x)}),l.children.push(...y);function m(x){let _=i.xr.enabled,w=i.autoClear,b=x.visible,M=x.frustumCulled,P=u.isEnabled(u.RASTERIZER_DISCARD),{start:I,count:A}=x.geometry.drawRange;try{c&&x.geometry.setDrawRange(I,Math.min(A,3)),i.xr.enabled=!1,i.autoClear=!1,x.visible=!0,x.frustumCulled=!1,l.children.push(x),u.enable(u.RASTERIZER_DISCARD),i.render(l,e)}finally{c&&x.geometry.setDrawRange(I,A),P||u.disable(u.RASTERIZER_DISCARD),l.children.pop(),x.visible=b,x.frustumCulled=M,i.autoClear=w,i.xr.enabled=_}}let p=new Set;function v(x){return JSON.stringify([x.type,!!x.isInstancedMesh,!!x.instanceColor,x.geometry.attributes.color?.itemSize,...[].concat(x.material).map(_=>[_.type,_.customProgramCacheKey(),_.vertexShader,_.fragmentShader,_.side,_.transparent,!!_.vertexColors,_.alphaTest,!!_.map,!!_.normalMap,!!_.roughnessMap,!!_.metalnessMap,!!_.emissiveMap,!!_.alphaMap,_.flatShading])])}function*S(x){let _=v(x),w=!p.has(_);if(p.add(_),!(!w&&!c)){if(w&&i.extensions.has("KHR_parallel_shader_compile")){let b=!1,M;for(i.compileAsync(x,e,l).then(()=>{b=!0},P=>{M=P,b=!0});!b;)yield;if(M)throw M}m(x),yield}}for(let[x,_]of f){let w=[].concat(x.material);for(let b of w){for(let M of[...Object.values(b),...Object.values(b.uniforms??{}).map(P=>P.value)])!M?.isTexture||d.has(M)||(d.add(M),i.initTexture(M),yield);(_==="destination"||_==="room")&&r.prepare(b,_==="destination"?1:0)}if(c){let b=x.material,M=b.transparent,P=b.depthWrite;try{c.blended()&&!M&&(b.transparent=!0,b.depthWrite=!1,b.needsUpdate=!0),yield*S(x)}finally{b.transparent!==M&&(b.transparent=M,b.depthWrite=P,b.needsUpdate=!0)}continue}if(yield*S(x),_==="room"){let b=x.material;if(Array.isArray(b)||a.get(b)?.transparent||!o&&!b.transparent)continue;let M=b.transparent;try{if(b.transparent=!M,b.needsUpdate=!0,o)yield*S(x);else{let P=v(x);p.has(P)||(p.add(P),m(x))}}finally{b.transparent=M,b.needsUpdate=!0}yield}}if(c&&c.blended()){let x=new Set;for(let[_]of f){let w=_.material,b=c.depthMaterials.get(w.side);if(!(w.transparent||!b||x.has(b))){x.add(b),_.material=b;try{yield*S(_)}finally{_.material=w}}}}if(c){let x=u.fenceSync(u.SYNC_GPU_COMMANDS_COMPLETE,0);if(x)try{for(u.flush();u.clientWaitSync(x,0,0)===u.TIMEOUT_EXPIRED;)yield}finally{u.deleteSync(x)}}}function em(i,e,t){if(el.includes(i))return Dh(Np(i,e),i,e);let n=["aurora","citynight","fireworks"].includes(i)?Yp(i,t):qp(i,t);return Dh({root:n.root,ready:!0,error:"",update(s,r,a){n.root.visible=a,a&&n.update(s)},dispose:n.dispose},i,e)}function Vh(i){let e=[];return i.traverse(t=>{t.isLight&&e.push([t,t.intensity])}),t=>{for(let[n,s]of e)n.intensity=s*t}}var ul=new G(.12,1.48,1.23),ly=new G(0,1,0),$s=(i,e,t)=>qt.smoothstep(t,i,e);function tm(i,e,t,n,s,r,a,o,c=!1){let l=new et,u=new et,d=new et;i.add(l),l.add(u),u.add(d),l.visible=!1,u.scale.setScalar(3.5);let h=Op(l,ul);function f(Ee,We){if(Ee!=="camp"&&Ee!=="fireworks"){let Xt=em(Ee,t);if(!We||!Ue)return Xt;let en=null,zn=!1;Xt.prepare=()=>{if(!(zn||!Xt.ready||!z)){if(ht>0||mt>=12.8){en?.return(),zn=!0;return}en??=qr(a,o,i,Xt.root,u,h,Z),zn=en.next().done}};let Yn=Xt.dispose;return Xt.dispose=()=>{en?.return(),Yn()},Xt}let qe=new et,Ze=null,Nt=null,je=!1;function*It(){for(Nt=yield*Oh(),s(Nt),yield,Ze=em(Ee,t,Nt),qe.add(Ze.root);!Ze.ready&&!Ze.error;)yield;if(Ze.root.visible=!0,We)for(;!z;)yield;yield*qr(a,o,i,qe,We?u:null,h,Z),je=!0}let mn=It();return{root:qe,get ready(){return je&&Ze.ready},get error(){return Ze?.error},get detail(){return Ze?.detail??"loading"},prepare(){je||mn.next()},update(Xt,en,zn){qe.visible=zn,je&&Ze.update(Xt,en,zn)},dispose(){mn.return(),Ze?.dispose(),Ze=null,Nt?.dispose(),Nt=null,qe.removeFromParent()}}}let g=null,y=!1,m=null,p=null,v=null,S=!1,x=0,_=0,w="",b=!1,M=!1,P=null,I=null;function A(){return ke&&re&&!T&&!ft&&!g&&!Ft&&!Me&&ht>=.999&&Te?.ready}function E(){return A()?b?"return":Ke==="spring"&&S&&_>=ll?"follow":null:null}function N(){let Ee=A()?JSON.stringify([Ke,S,E(),M,P]):"";w!==Ee&&(w=Ee,queueMicrotask(r))}function C(){v&&(l.remove(v.group),v.dispose(),v=null),S=!1,x=0,_=0,b=!1,M=!1,P=null,I=null}function F(Ee){v=Gh(Ee),l.add(v.group)}function H(){return!A()||Ke!=="spring"||S||x>0?null:(v||(F("spring"),P="offered",v.grip(),N()),P==="offered"?v.position:null)}function W(Ee,We){return P!=="offered"&&P!=="held"||!A()||Ke!=="spring"?!1:(P="held",I=Ee,v.grip(We),N(),!0)}function j(){return P!=="held"||!A()?!1:(v.release(),S=!0,P="released",I=null,N(),!0)}function k(){(P==="offered"||P==="held")&&(C(),N())}function B(){!A()||b||P==="held"||((!v||!S&&Ke==="spring")&&(C(),F(Ke),v.update(0,0)),M=!1,S=!S,S||(P=null),N(),t())}function O(){g?.warmup?.return(),g?.arrival?.dispose(),g?.scene.dispose(),g=null}function Y(){let Ee=E();Ee&&At(Ee==="follow"?"shore":"spring",Ee)}function Q(){y=!1,m=null,h.update(0,0)}let z=null,X=null,$=null,ee=!1,J=new un,ne=new St({color:14075303,roughness:1}),Ce=new et;d.add(Ce);for(let[Ee,We,qe,Ze,Nt,je]of[[.84,.385,0,.055,.77,1.18],[0,.385,.57,1.72,.77,.055],[0,.754,0,1.74,.045,1.18]]){let It=new Ne(J,ne);It.position.set(Ee,We,qe),It.scale.set(Ze,Nt,je),Ce.add(It)}let ge=null,le=null,xe=!1,ye=new Set;function Qe(){le?.abort(),le=null}function Fe(){if(z||!ke||document.hidden)return;if(ge){let{detail:We,work:qe,depthMaterials:Ze}=ge;if(!qe.next().done)return;ge=null,Xe(We,Ze);return}if(!xe){if(!le){let We=new AbortController;le=We;let qe=setTimeout(()=>{le===We&&(xe=!0,We.abort(),t())},12e3);Cp(We.signal).then(Ze=>{if(We.signal.aborted||le!==We){ys(Ze);return}Ze.userData.roomSource="baked",$?.return(),$=null;for(let It of ye)It.dispose();ye.clear();let Nt=new Map;Ze.traverse(({material:It})=>{It&&!It.transparent&&!Nt.has(It.side)&&Nt.set(It.side,new dt({side:It.side,colorWrite:!1,depthWrite:!0}))}),ge={detail:Ze,depthMaterials:Nt,work:qr(a,o,i,null,Ze,h,Z,!0,{depthMaterials:Nt,blended:()=>K<.999})},t()}).catch(()=>{le===We&&(xe=!0)}).finally(()=>{clearTimeout(qe),le===We&&(le=null,t())})}return}Qe(),$??=Up();let Ee=performance.now()+2;do{let We=$.next();if(We.done){let qe=We.value;$=null,ke&&(Ke==="camp"||Ke==="fireworks")?ge={detail:qe,work:qr(a,o,i,null,qe,h,Z,!0)}:Xe(qe);return}if(We.value?.isTexture){ye.add(We.value),s(We.value);break}}while(performance.now()<Ee)}function Xe(Ee,We){if(ye.clear(),z=Ee,d.remove(Ce),d.add(z),Ee.userData.roomSource==="baked"){X=Ee.clone(!0);let qe=[];X.traverse(Ze=>{if(Ze.isMesh){if(Ze.material.transparent){qe.push(Ze);return}Ze.material=We.get(Ze.material.side),Ze.userData.roomDepth=!0,Ze.renderOrder=-100}});for(let Ze of qe)Ze.removeFromParent();X.visible=!1,d.add(X)}ke&&(He(),t())}let ke=!1,Pt=!1,Ke="shore",Ft=null,mt=0,ht=0,K=.4,Qt=0,Mt="outside",ft=!1,Me=!1,Te=null,Ge=null,Ue=null,D=!1,T=!1,Z=new Map,he=null,re=!0,be=new G,we=new zt,oe=new Ve,ue=new Ve,_e=new Ve,V=new G(1,1,1),ce=!1,ie=null;function Se(){ie=null;for(let[Ee,We]of Z)h.disable(Ee),Object.assign(Ee,We),Ee.needsUpdate=!0;Z.clear()}function ve(){ie=null;for(let Ee of[d,e.group])Ee.traverse(We=>{if(!(We.userData.roomDepth||We.userData.bedroomHit))for(let qe of[].concat(We.material||[]))Z.has(qe)||Z.set(qe,{opacity:qe.opacity,transparent:qe.transparent,depthWrite:qe.depthWrite})});y&&h.assign(u,-1)}function me(Ee){if(ie!==Ee){ie=Ee,u.visible=Ee>.001,X&&(X.visible=u.visible&&Ee<.999);for(let[We,qe]of Z){We.opacity=qe.opacity*Ee;let Ze=Ee<.999||qe.transparent;Ze!==We.transparent&&(We.transparent=Ze,We.depthWrite=Ze?!1:qe.depthWrite,We.needsUpdate=!0)}}}function Be(Ee,We){be.set(0,0,-1).applyQuaternion(We);let qe=Math.atan2(-be.x,-be.z);l.quaternion.setFromAxisAngle(ly,qe),l.position.copy(Ee).sub(be.copy(ul).applyQuaternion(l.quaternion)),l.updateMatrixWorld(!0),Pt=!0,he=l.position.toArray()}function it(Ee){return ue.compose(Ee.position,Ee.quaternion,V)}function pe(Ee,We,qe){(!Pt||!qe&&ce)&&Be(Ee.transform.position,Ee.transform.orientation),qe?(ce||(l.updateMatrix(),oe.copy(it(We)).invert().multiply(l.matrix),ce=!0),_e.multiplyMatrices(it(We),oe).decompose(l.position,l.quaternion,be)):ce=!1}function He(){ke&&(e.bedroom(z?.userData.roomSource==="baked"),u.add(e.group),ve(),me(K))}function tt(){Ge=null}function Re(Ee,We=!1){ee=We,p=null,ke=!0,Pt=!1,ce=!1,l.visible=!0,Ue=Ee,mt=0,ht=0,Qt=0,K=.4,Mt="room",Ge=null,ft=!1,Me=!1,Ft=null,ee&&(ft=!0,K=Ee==="immersive-ar"?.4:1,Mt="preview"),!z&&!ge&&!le&&!xe&&Fe(),Ee||Be(ul,new zt),He(),n(Ke,0,!1),t()}function _t(Ee,We=!1){if(We){Qe(),ge&&(ge.work.return(),ge.depthMaterials?.forEach(qe=>qe.dispose()),ys(ge.detail),ge=null),$?.return(),$=null;for(let qe of ye)qe.dispose();ye.clear(),xe=!1}if(C(),O(),Q(),ke=!1,l.visible=!1,Ee.add(e.group),Se(),Te?.dispose(),Te=null,We&&z){if(X){let qe=new Set;X.traverse(Ze=>{Ze.material&&qe.add(Ze.material)}),X.removeFromParent(),qe.forEach(Ze=>Ze.dispose()),X=null}ys(z),z=null,d.add(Ce)}Ke="shore",Ft=null,Mt="outside",ht=0,Qt=0,ft=!1,Pt=!1,ce=!1,Ge=null,n(Ke,0,!1),N()}function At(Ee,We=null){if(ke&&!(Ee!=="room"&&!Object.hasOwn(An,Ee))){if(!We&&(Ee!==Ke||Ke==="spring"||b||g?.journey)&&C(),g)g.request=Ee,g.journey&&(g.cancelled=!0,g.warmup?.return(),g.warmup=null);else if(Ee==="room")ft=!0,Me=!0,Ft=null;else if(Te?.ready&&ht>=.999&&Ee!==Ke){let qe=f(Ee,!1);l.add(qe.root),qe.root.visible=!1;let Ze=We==="follow"?Gh("downstream"):null;Ze&&(qe.root.add(Ze.group),Ze.update(0,1)),g={scene:qe,to:Ee,request:Ee,time:0,progress:0,masked:!1,journey:We,arrival:Ze,warmed:!We,fromLight:Vh(Te.root),toLight:Vh(qe.root)},g.toLight(0),M=!1,ft=!1,Me=!1,Ft=null}else p&&Ee===Ke&&(mt=13+12*(.5-Math.sin(Math.asin(1-2*ht)/3)),p=null),ft=!1,Me=!1,Ft=Ee!==Ke?Ee:null,mt>=13&&ht===0&&(mt=13);N(),t()}}function on(Ee){!v||P==="offered"||P==="held"||(S&&(_+=Ee),x=Ke==="spring"&&S?1:qt.clamp(x+(S?1:-1)*Ee/1.25,0,1),v.update(Ke==="spring"||b?_:mt,$s(0,1,x)),!S&&x===0&&C())}function Jn(Ee,We=!0){if(!ke)return;if(re=We,l.visible=We,!We||T){tt(),n(Ke,0,!1),N();return}let qe=Ge===null?0:Math.max(0,Math.min(1,(Ee-Ge)/1e3));if(Ge=Ee,Fe(),ee)return;if(mt+=qe*(c?4:1),Te&&!Te.ready&&mt>13&&(mt=13),g){let je=g,It=je.cancelled||je.request!==je.to;if(It||je.scene.prepare?.(),!It&&je.scene.ready&&!je.warmed)try{je.warmup??=qr(a,o,i,je.scene.root,null,h,Z),je.warmed=je.warmup.next().done}catch(Xt){je.warmupError=Xt}let mn=je.scene.ready&&je.warmed;if(mn&&!je.masked&&(je.toLight=Vh(je.scene.root),h.assign(Te.root,-1),h.assign(je.scene.root,1),je.masked=!0,v&&h.assign(v.group,-1)),(mn||It)&&(je.time=qt.clamp(je.time+(It?-qe:qe)/5,0,1)),je.progress=$s(0,1,je.time),je.fromLight(1-je.progress),je.toLight(je.progress),h.update(je.progress,mt),Te.update(mt,1,!0),on(qe),mn&&(je.scene.root.visible=!0,je.scene.update(mt,1,!0)),n(je.progress>=.5?je.to:Ke,1,D),je.time>=1)C(),Te.dispose(),Te=je.scene,Ke=je.to,g=null,ht=1,je.arrival&&(v=je.arrival,S=!0,x=1,b=!0),h.assign(Te.root,0),Q();else if(It&&je.time<=0||je.scene.error||je.warmupError){let Xt=je.request,en=!!(je.scene.error||je.warmupError);O(),h.assign(Te.root,0),v&&h.assign(v.group,0),Q(),en&&je.journey&&!je.cancelled?M=!0:(!en||Xt!==je.to)&&At(Xt)}N();return}(Ft||Me)&&ht>0?(p??={start:ht,time:0},p.time+=qe,ht=p.start*(1-$s(0,3.2,p.time))):Ft?(p=null,Te?.dispose(),Te=null,Ke=Ft,Ft=null,mt>13&&(mt=13)):ft?(ht=0,p=null):ht=Te?.ready?$s(13,25,mt):0;let Ze=$s(2,10,mt);Qt=$s(2,10,mt),K=(.4+.6*Ze)*(1-$s(.82,1,ht)),!Te&&!ft&&(mt>=6||Ke==="camp"||Ke==="fireworks")&&(Te=f(Ke,!0),l.add(Te.root)),Te?.prepare?.(),Te?.update(mt,Qt,ht>1e-5);let Nt=ht>1e-5&&ht<.99999;Nt!==y&&(y=Nt,h.assign(u,Nt?-1:0)),Te?.ready&&m!==(Nt?Te:null)&&(h.assign(Te.root,Nt?1:0),m=Nt?Te:null),h.update(ht,mt),me(K),Mt=ht>=.999?"nature":ht>.001?"dissolving":mt<2?"room":mt<10?"enclosing":"enclosed",n(Ke,ht,D),on(qe),N()}return{root:l,eye:ul,start:Re,stop:_t,beforeArt:Se,choose:At,advance:Jn,updatePlace:pe,refreshArt:He,resetClock:tt,toggleStory:B,travelLeaf:Y,offerLeaf:H,holdLeaf:W,releaseLeaf:j,cancelLeaf:k,get leafPhase(){return P},get springReady(){return Ke==="spring"&&A()},readLeaf(){return P?{phase:P,owner:I,position:l.localToWorld(v.position.clone()).toArray()}:null},get loadingHint(){return!ke||!re||T||ft?"":g&&(!g.scene.ready||!g.warmed)?"\u4E0B\u4E00\u5904\u98CE\u666F\u6B63\u5728\u51C6\u5907 \xB7 \u53EF\u7EE7\u7EED\u73AF\u987E\u773C\u524D\u7684\u98CE\u666F":Te?.error?"\u98CE\u666F\u6682\u672A\u5C31\u7EEA \xB7 \u53EF\u4ECE\u83DC\u5355\u53E6\u9009\u4E00\u5904":ht===0&&!Te?.ready?"\u5750\u7A33\u540E\u73AF\u987E\u623F\u95F4 \xB7 \u53EF\u4ECE\u83DC\u5355\u9009\u62E9\u98CE\u666F":""},get bedroomLight(){return ke&&z?.userData.roomSource==="baked"?1-ht:0},get active(){return ke},get animated(){return ee?ke&&!z&&!le:ke&&(!!Ft||!ft&&!Te?.error||mt<12||ht>0)},audio(Ee){D=Ee,ke&&n(Ke,ht,Ee&&!T)},pause(Ee){T=Ee,tt(),Ee?n(Ke,0,!1):t()},read(){return{theme:Ke,roomSource:z?.userData.roomSource??(z?"procedural":"loading"),storyReady:!!A(),storyActive:S,storyAmount:x,journeyAction:E(),journeyDestination:g?.journey?g.to:null,journeyError:M,blenderDetail:Te?.detail??null,destination:g?.to||Ft||null,portalProgress:g?.progress??ht,phase:Mt,elapsed:mt,roomOpacity:K,backgroundOpacity:Qt,nature:ht,paused:ft,inside:ke&&!ee,roomPreview:ke&&ee,origin:he,mode:Ue,tracking:re,modelReady:Te?.ready||!1,assetError:Te?.error||""}}}}function nm(i){let e=document.createElement("canvas");e.width=1024,e.height=112;let t=e.getContext("2d"),n=new $t(e),s=new Ot(.64,.07),r=new dt({map:n,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1}),a=new Ne(s,r);a.position.set(0,.73,.18),a.renderOrder=10001,i.add(a);let o="";return a.visible=!1,{mesh:a,show(c){a.visible=!!c,!(!c||c===o)&&(o=c,t.clearRect(0,0,e.width,e.height),t.font="600 43px sans-serif",t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.lineWidth=7,t.strokeStyle="#153235",t.fillStyle="#fff1d5",t.strokeText(c,512,56,980),t.fillText(c,512,56,980),n.needsUpdate=!0)},dispose(){a.removeFromParent(),n.dispose(),r.dispose(),s.dispose()}}}var uy=.023,Hh=.036,hl=.075,hy=140;function im(i){let e=new G,t=new G,n=new WeakMap,s=null,r=0,a=!1,o=new WeakMap;function c(h,f,g){let y=v=>{let S=g.hand?.get(v);return S&&h.getJointPose?.(S,f)?.transform.position},m=y("thumb-tip"),p=y("index-finger-tip");return!m||!p?null:{thumb:m,index:p,gap:Math.hypot(m.x-p.x,m.y-p.y,m.z-p.z)}}function l(){s&&o.set(s,performance.now()+250),s=null,r=0,a&&(n=new WeakMap,a=!1),i.cancelLeaf()}function u(h,f,g,y=()=>{},m=performance.now()){s&&i.leafPhase!=="held"&&l();let p=!1,v=!1,S=!1;for(let x of g){if(!x.hand)continue;s===x&&(S=!0);let _=c(h,f,x);if(!_){s!==x&&n.delete(x);continue}p=!0,a=!0;let{thumb:w,index:b,gap:M}=_;i.root.worldToLocal(t.copy(e.copy(w).lerp(b,.5)));let P=i.offerLeaf(),I=!!P&&P.distanceToSquared(t)<=hl*hl;if(y(_,x.handedness,I||s===x),s===x){v=!0,r=m,M>=Hh?(i.releaseLeaf(),s=null,r=0,o.set(x,m+250),n.set(x,!0)):i.holdLeaf(x.handedness,t);continue}if(M>=Hh){n.set(x,!0);continue}M>uy||!n.get(x)||(n.set(x,!1),!s&&I&&i.holdLeaf(x.handedness,t)&&(s=x,v=!0,r=m))}if(s&&!v){if(!S||m-r>hy){l();return}return}p||l()}function d(h,f,g){if(s===g||performance.now()<(o.get(g)??0))return!0;if(!g.hand||!n.get(g))return!1;let y=i.offerLeaf(),m=y&&c(h,f,g);return!m||m.gap>Hh?!1:(i.root.worldToLocal(t.copy(e.copy(m.thumb).lerp(m.index,.5))),y.distanceToSquared(t)<=hl*hl)}return{step:u,cancel:l,claimsSelect:d}}function sm(i,e,t,n,s){let r=new Zc({canvas:i,alpha:!0,antialias:!0});r.debug.checkShaderErrors=new URLSearchParams(location.search).has("debugShaders"),r.setPixelRatio(Math.min(devicePixelRatio,1.6)),r.xr.enabled=!0,r.xr.setReferenceSpaceType("local-floor");let a=new Os,o=new Ie(2242873),c=new cn(40,1,.02,60);a.background=o;let l=new ji(16773333,9679788,2.15);a.add(l);let u=new hi(16771259,2.4);u.position.set(-3,6,3),a.add(u);let d=[l.color.clone(),l.groundColor.clone(),u.color.clone()],h=[16053752,16773599,16774632].map(L=>new Ie(L)),f=0;function g(L){L!==f&&(f=L,l.color.lerpColors(d[0],h[0],L),l.groundColor.lerpColors(d[1],h[1],L),u.color.lerpColors(d[2],h[2],L),u.intensity=2.4-1.15*L)}let y=new et;a.add(y);let m=null,p=!1,v=null,S=0,x=0,_=new WeakSet,w=new WeakMap;function b(L){let U=v?.status;if(U?.[L+"RayActive"])return Fe.ray.set(U[L+"RayOrigin"],U[L+"RayDir"]),Yn()}let M=0;function P(){!Te&&!document.hidden&&!M&&(M=requestAnimationFrame(L=>{M=0,te(L),(W.active||!p&&(j.animated()||k.animated))&&P()}))}let I=new URLSearchParams(location.search).get("visit"),A=I==="tour",E=A||["bedroom","yoga"].includes(I),N=!1,C=0,F=!0,H=null,W=hp(a,P),j=Sp(P);y.add(j.group);let k=tm(a,j,P,n,L=>r.initTexture(L),s,r,c,A),B=im(k),O=new Gt(.009,10,6),Y=new dt({color:15915708,depthTest:!1,depthWrite:!1}),Q=new dt({color:10803642,depthTest:!1,depthWrite:!1}),z={};for(let L of["left","right"])z[L]=["thumb","index"].map(()=>{let U=new Ne(O,Y);return U.visible=!1,U.renderOrder=4,a.add(U),U});function X(L,U,se){Z!=="immersive-vr"||!["offered","held"].includes(k.leafPhase)||!z[U]||z[U].forEach((fe,ae)=>{fe.position.copy(ae?L.index:L.thumb),fe.material=se?Q:Y,fe.visible=!0})}function $(){for(let L of Object.values(z))for(let U of L)U.visible=!1}let ee=new et;y.add(ee);let J=null,ne=null,Ce=!1,ge=!1,le=null;function xe(){le?.dispose(),le=null,J?.dispose(),ne?.dispose(),J=ne=null}function ye(){if(!Te||!re){xe();return}if(!J){let L=Z==="immersive-ar";J=Ap(a,L),ne=Tp(L);let U=ne.mesh;k.root.add(U),U.scale.setScalar(.68),U.position.copy(k.eye),U.position.y+=-.26+.34*.68,U.position.z+=-1.75+.78*.68,le=nm(k.root),le.mesh.position.copy(k.eye),le.mesh.position.y+=.18,le.mesh.position.z-=1.45}ne.mesh.visible=T&&!Ce}function Qe(){let L=k.leafPhase==="held";if(L!==Ce){Ce=L,ee.visible=!L,ne&&(ne.mesh.visible=T&&!L);for(let U of ke)U.visible=!L;Gn()}}let Fe=new Da,Xe=new at,ke=[],Pt=[],Ke=[],Ft=new Ve,mt=new Ve,ht=new Ve,K=new G(1,1,1),Qt=new G,Mt=!1,ft=!1,Me=null,Te=null,Ge=!1,Ue,D,T=!1,Z=null,he=!1,re=!1,be=0,we=0,oe=.52,ue=2.9,_e=[],V=!0,ce=0,ie=new Set,Se=new Map,ve=new G,me=new G,Be=new zt;function it(){if(p&&!Te){let L=c.aspect>=1.45?Math.max(2.62,5.75/c.aspect):2.86;x=L*c.aspect/2;let U=Math.max(0,3.02-x);S=qt.clamp(S,-U,U),c.position.set(S,.12,-.75+L/(2*Math.tan(qt.degToRad(c.fov/2)))),c.lookAt(S,.12,-.75),P();return}if(he&&!Te){c.position.copy(k.eye),c.rotation.order="YXZ",c.rotation.set(we,be,0,"YXZ"),P();return}c.position.set(Math.sin(oe)*ue,he?.93:1.67,Math.cos(oe)*ue),c.lookAt(0,he?.29:.03,0),P()}let pe=()=>{if(Te)return;let L=i.getBoundingClientRect();if(!L.width||!L.height)return;let U=L.width/L.height;c.aspect=U,c.fov=Math.max(he?72:37,2*qt.radToDeg(Math.atan((he?.7:.416)/U))),c.updateProjectionMatrix(),r.setSize(L.width,L.height,!1),it()},He=new ResizeObserver(pe);He.observe(i),pe();let tt="",Re=0,_t=!1,At=null,on=new Map,Jn=null;function Ee(L,U){if(U==="\u6444\u5F71\u5C55\u5899"||U==="\u6258\u8D77\u732B\u5C9B"){let se=L.createLinearGradient(0,0,0,112);se.addColorStop(0,"#503629"),se.addColorStop(1,"#30251f"),L.fillStyle=se,L.beginPath(),L.roundRect(6,7,500,98,12),L.fill(),L.strokeStyle="#b39466",L.lineWidth=3,L.strokeRect(16,18,480,76),L.fillStyle="#f2e4c7",L.font="40px serif",L.textAlign="center",L.fillText(U,256,72);return}L.fillStyle="#182b28",L.beginPath(),L.roundRect(3,4,506,103,16),L.fill(),L.strokeStyle="#aa936d",L.lineWidth=2,L.stroke(),L.fillStyle="#fff0d5",L.font="43px sans-serif",L.textAlign="center",L.fillText(U,256,72,466)}function We(){if(Jn)return Jn;let L=document.createElement("canvas");L.width=1024,L.height=448;let U=L.getContext("2d");return U.fillStyle="#163c3a",U.fillRect(0,0,L.width,L.height),Ka.forEach((se,fe)=>{U.save(),U.translate(fe%2*512,Math.floor(fe/2)*112),Ee(U,An[se]),U.restore()}),Jn=new $t(L),Jn}function qe(L){L.material.map!==Jn&&L.material.map.dispose(),L.material.dispose(),L.geometry.dispose()}function Ze(){if(At&&qe(At),Ke.length=0,At=null,ee.clear(),!Te){for(let L of on.values())qe(L);on.clear(),Jn?.dispose(),Jn=null}}function Nt(){tt="",At&&(ee.remove(At),qe(At),At=null,P())}function je(){let L=tt.match(/.{1,20}/gu);if(!L)return;let U=document.createElement("canvas");U.width=1024,U.height=L.length*58+16;let se=U.getContext("2d");se.fillStyle="#163c3a",se.fillRect(0,0,U.width,U.height),se.fillStyle="#ffebc6",se.font="46px sans-serif",se.textAlign="center",L.forEach((Le,$e)=>se.fillText(Le,512,53+$e*58));let fe=1.42,ae=fe*U.height/U.width,de=new Ne(new Ot(fe,ae),new dt({map:new $t(U),side:lt,depthTest:!1,depthWrite:!1}));de.position.set(0,.04+ae/2,.78),de.renderOrder=1e3,ee.add(de),At=de}function It(L,U,se,fe){let ae=JSON.stringify([U,L]),de=on.get(ae);if(!de){let Le=Ka.indexOf(U),$e=new Ot(.46,.103),ut;if(Le>=0&&An[U]===L){ut=We();let Pe=$e.attributes.uv;for(let st=0;st<Pe.count;st++)Pe.setXY(st,(Le%2+Pe.getX(st))/2,(3-Math.floor(Le/2)+Pe.getY(st))/4)}else{let Pe=document.createElement("canvas");Pe.width=512,Pe.height=112,Ee(Pe.getContext("2d"),L),ut=new $t(Pe)}if(de=new Ne($e,new dt({map:ut,side:lt,transparent:!0,depthTest:!1,depthWrite:!1})),on.size>=48){for(let[Pe,st]of on)if(!st.parent){qe(st),on.delete(Pe);break}}on.set(ae,de)}de.position.set(se,fe,.78),de.renderOrder=1e3,de.userData.pick=U,ee.add(de),Ke.push(de)}function mn(){if(Ze(),Gn(),A&&Te&&T){y.add(ee),ee.scale.setScalar(.85),ee.position.set(0,1.29,-1.17);let U=6,se=Math.max(1,Math.ceil(_e.length/U));C%=se,_e.slice(C*U,(C+1)*U).forEach(({title:fe,key:ae},de)=>It(fe,ae,(de%3-1)*.48,-Math.floor(de/3)*.115)),se>1&&It("\u4E0B\u4E00\u7EC4 \xB7 "+(C+1)+"/"+se,"@next",0,-.24),tt&&je(),Gn();return}if(E&&!A&&he&&!re){k.root.add(ee),ee.scale.setScalar(.74),ee.position.copy(k.eye),ee.position.y-=.22,ee.position.z-=1.9,It("\u6444\u5F71\u5C55\u5899","back",-.31,-.1),It("\u6258\u8D77\u732B\u5C9B","island",.2,-.1),Gn();return}if(!Te)return;if(re?(k.root.add(ee),ee.scale.setScalar(.68),ee.position.copy(k.eye),ee.position.y-=.26,ee.position.z-=1.75):(y.add(ee),ee.scale.setScalar(1),ee.position.set(0,0,0)),!T){A||It("\u786E\u8BA4\u653E\u7F6E","@lock",0,.12),Gn();return}if(p){Gn();return}if(re&&_t){It("\u5C55\u5F00\u83DC\u5355","@unfold",-.48,-.371),Gn();return}re&&tt&&je(),[..._e.filter(U=>!p||!U.key.startsWith("wall-")),...re?[]:[{key:"@move",title:"\u91CD\u65B0\u653E\u7F6E"}],{key:"@exit",title:"\u9000\u51FA\u7A7A\u95F4"},...re?[{key:"@fold",title:"\u6536\u8D77\u83DC\u5355"}]:[]].forEach(({title:U,key:se},fe)=>It(U,se,(fe%3-1)*.48,-.035-Math.floor(fe/3)*.112)),Gn()}function Xt(L){if(V){if(L==="@next"){C++,mn(),P();return}if(L==="@surround"&&J){ne.rename(J.toggle(ge)),P();return}if(L==="@fold"||L==="@unfold"){_t=L==="@fold",mn(),P();return}if(L==="@exit"){Te?.end();return}if(L==="@move"){As();return}L&&L!=="@lock"&&e(L)}}let en=[],zn=[];function Yn(){return zn.length=0,Fe.intersectObjects(en,!1,zn),zn[0]?.object}function Gn(){en.length=0,!Ce&&(en.push(...Ke),p?(!Te||T)&&en.push(...m.targets):re||en.push(...j.targets),N&&m&&(!Te||T)&&en.push(...m.targets),ne?.mesh.visible&&T&&Te&&en.push(ne.mesh))}function ea(L){let U=i.getBoundingClientRect();return Xe.set(2*(L.clientX-U.left)/U.width-1,1-2*(L.clientY-U.top)/U.height),Fe.setFromCamera(Xe,c),Yn()}let tn;i.addEventListener("pointerdown",L=>{tn={x:L.clientX,y:L.clientY,start:oe,wallX:S,yaw:be,pitch:we,moved:!1},i.setPointerCapture(L.pointerId)}),i.addEventListener("pointermove",L=>{if(tn&&Math.hypot(L.clientX-tn.x,L.clientY-tn.y)>6)tn.moved=!0,p?S=tn.wallX-(L.clientX-tn.x)*2*x/i.clientWidth:he?(be=tn.yaw-(L.clientX-tn.x)*.006,we=qt.clamp(tn.pitch-(L.clientY-tn.y)*.006,-1.3,1.3)):oe=tn.start-(L.clientX-tn.x)*.008,it();else{let U=ea(L);if(E&&he&&!re){for(let se of Ke)se.material.color.setHex(U===se?16770730:16777215);P()}i.style.cursor=U?"pointer":"grab",(p||N)&&m.focus(U?.userData.pick)}}),i.addEventListener("pointerup",L=>{tn&&!tn.moved&&Xt(ea(L)?.userData.pick),tn=null}),i.addEventListener("pointercancel",()=>tn=null),i.addEventListener("pointerleave",()=>{(p||N)&&m.focus(null)});function As(){B.cancel(),$(),D?.delete(),D=null,Me=null,Mt=!1,ft=!1,T=!1,ce++,Qe(),mn()}function nr(L){let U=L.transform;me.set(0,0,-1).applyQuaternion(Be.copy(U.orientation)),me.y=0,me.normalize(),me.lengthSq()||me.set(0,0,-1),ve.copy(U.position).addScaledVector(me,1.22),ve.y-=.3,y.position.copy(ve),y.rotation.set(0,Math.atan2(-me.x,-me.z),0)}async function Al(L,U){nr(U),T=!0,mn(),e("@placed");let se=++ce;try{let fe=y.position,ae=y.quaternion,de=await L.createAnchor(new XRRigidTransform({x:fe.x,y:fe.y,z:fe.z},{x:ae.x,y:ae.y,z:ae.z,w:ae.w}),Ue);se===ce&&T?D=de:de.delete()}catch{}}for(let L=0;L<2;L++){let U=r.xr.getController(L);a.add(U),Pt.push(U);let se=new ki(new Ye().setFromPoints([new G,new G(0,0,-1.15)]),new vi({color:15128743,transparent:!0,opacity:.5}));U.add(se),ke.push(se)}function ta(L,U){let se=L.getPose(U.targetRaySpace,Ue);if(se)return Fe.ray.origin.copy(se.transform.position),Fe.ray.direction.set(0,0,-1).applyQuaternion(Be.copy(se.transform.orientation)),Yn()}function R(){D||As()}async function q(L,U=null){if(Te||Ge)return;Ge=!0;let se;try{if(!navigator.xr||!A&&!await navigator.xr.isSessionSupported(L))throw Error("\u5F53\u524D\u6D4F\u89C8\u5668\u672A\u63D0\u4F9B\u8BE5\u7A7A\u95F4\u6A21\u5F0F");se=await navigator.xr.requestSession(L,{requiredFeatures:["local-floor"],optionalFeatures:["anchors","hand-tracking"]}),Te=se}finally{Ge=!1}se.addEventListener("visibilitychange",()=>{let fe=document.hidden||se.visibilityState!=="visible";fe&&(B.cancel(),$()),k.pause(fe)}),se.addEventListener("end",()=>{v?.dispose(),v=null,F=!0,H=null,xe(),k.pause(document.hidden),r.setAnimationLoop(null),Ue?.removeEventListener("reset",R),As(),Te=null,Ue=null,Z=null,y.add(ee),he&&(k.stop(y),k.start(null,!re),re&&k.choose(U??"room")),Ze(),Gn(),ie.clear(),Se.clear(),a.background=o,r.setClearColor(o,1),y.visible=!0,y.position.set(0,0,0),y.rotation.set(0,0,0),y.scale.setScalar(1),it(),t(),requestAnimationFrame(pe)},{once:!0});try{if(L==="immersive-ar"&&se.environmentBlendMode==="opaque")throw Error("\u5F53\u524D\u8BBE\u5907\u672A\u63D0\u4F9B\u900F\u89C6\u5408\u6210");Z=L,cancelAnimationFrame(M),M=0,r.setAnimationLoop(te),await r.xr.setSession(se),Ue=r.xr.getReferenceSpace(),Ue.addEventListener("reset",R),y.scale.setScalar(E&&L==="immersive-vr"?1:.65),he&&(k.stop(y),k.start(L,!re),re&&U&&k.choose(U)),a.background=L==="immersive-ar"?null:o,r.setClearColor(o,L==="immersive-ar"?0:1),mn(),(E||m)&&(v=dp(a),se.addEventListener("selectstart",ae=>v?.setPointerPinch(ae.inputSource,!0)),se.addEventListener("selectend",ae=>v?.setPointerPinch(ae.inputSource,!1)));let fe=await se.requestReferenceSpace("viewer");se.addEventListener("select",ae=>{if(se!==Te||se.visibilityState!=="visible")return;let de=ae.frame.getPose(fe,Ue);if(!(!de||D&&(!ft||!ae.frame.getPose(D.anchorSpace,Ue)))){if(!T){A||Al(ae.frame,de);return}if(!(A&&(ae.inputSource.hand||ae.inputSource.targetRayMode==="transient-pointer"||ae.inputSource.profiles?.some(Le=>Le.includes("hand"))))&&!(re&&B.claimsSelect(ae.frame,Ue,ae.inputSource))){if(v&&ae.inputSource.hand){if(_.delete(ae.inputSource))return;w.set(ae.inputSource,performance.now())}Xt(ta(ae.frame,ae.inputSource)?.userData.pick??(A?H:null))}}})}catch(fe){throw await se.end(),fe}}document.addEventListener("visibilitychange",()=>{k.pause(document.hidden||!!Te&&Te.visibilityState!=="visible"),document.hidden?(B.cancel(),$(),cancelAnimationFrame(M),M=0):P()});function te(L,U){if(Te&&re&&Z){let fe=ne?.mesh.visible;ye(),fe!==ne.mesh.visible&&Gn()}else J&&(xe(),Gn());let se=!0;if(U&&Ue){let fe=U.getViewerPose(Ue);if(y.visible=!!fe,fe&&!T&&(E&&Z==="immersive-vr"?(nr(fe),T=!0,mn()):nr(fe)),fe&&D){let ae=U.getPose(D.anchorSpace,Ue);ft=!!ae,ae?(Me=null,Ft.fromArray(ae.transform.matrix),Mt||(ht.compose(y.position,y.quaternion,K),mt.copy(Ft).invert().multiply(ht),Mt=!0),ht.multiplyMatrices(Ft,mt).decompose(y.position,y.quaternion,Qt)):(Me??=L,y.visible=!1,L-Me>=1200&&(As(),nr(fe),y.visible=!0))}if(se=!!fe&&y.visible,se&&he&&k.updatePlace(fe,y,T),y.updateMatrixWorld(!0),ie.clear(),v){if(v.root.visible=se&&Te.visibilityState==="visible",v.update(Te,U,Ue,L,{showRays:se,onHandPinch(ae,de){if(A||!p&&!E||!ae.hand||!se||!T||Te.visibilityState!=="visible"||performance.now()-(w.get(ae)??-1/0)<180)return;let Le=b(de);Le&&(_.add(ae),Xt(Le.userData.pick))}}),se&&T)for(let ae of["left","right"]){let de=b(ae);de&&ie.add(de.userData.pick)}ke.forEach((ae,de)=>{ae.visible=!Te.inputSources[de]?.hand})}if(fe&&T)for(let ae of Te.inputSources){let de=ta(U,ae);de&&ie.add(de.userData.pick)}if(A)if(H=null,se&&T&&Te.visibilityState==="visible"){Fe.ray.origin.copy(fe.transform.position),Fe.ray.direction.set(0,0,-1).applyQuaternion(Be.copy(fe.transform.orientation)),H=Yn()?.userData.pick??null,H&&ie.add(H);let ae=v?.status.leftPinch,de=v?.status.rightPinch;if(!ae&&!de)F=!1;else if(ae&&de&&!F){F=!0;let Le=H??b("right")?.userData.pick??b("left")?.userData.pick;Xt(Le)}}else F=!0;(p||N)&&m.focus(ie.values().next().value);for(let ae of Ke)ae.material.color.setHex(ie.has(ae.userData.pick)?8716208:16777215)}he&&k.advance(L,se),U&&Ue&&($(),se&&T&&re&&k.springReady&&!document.hidden&&Te.visibilityState==="visible"?B.step(U,Ue,Te.inputSources,X):B.cancel(),Qe()),le?.show(se&&T&&!_t?k.loadingHint:""),J&&(J.tick(L,k.root,k.eye,se&&k.root.visible),ne.mesh.material.color.setHex(ie.has("@surround")?8716208:16777215),(document.hidden||Te.visibilityState==="hidden")&&J.silence()),g(k.bedroomLight),p||j.tick(L/1e3),W.update(),r.render(a,c)}return{start:q,cross:W.cross,stamp:L=>m?.stamp(L),flipLetter:()=>m?.flip(),get letterFlipped(){return m?.flipped},environment:()=>({...k.read(),drawCalls:r.info.render.calls,triangles:r.info.render.triangles,leafHand:k.readLeaf(),landscapeDegrees:J?.degrees??180,surroundMix:J?.mix??0,menuFolded:!!Te&&re&&_t}),chooseTheme:L=>k.choose(L),toggleStory:k.toggleStory,travelLeaf:k.travelLeaf,storyMenu(L,U){_e=L,clearTimeout(Re),tt=U,mn(),P(),Te&&U&&(Re=setTimeout(Nt,12e3))},sound:L=>{ge=L,L||J?.silence(),k.audio(L)},reposition:()=>{Te&&As()},end:()=>Te?.end(),get mode(){return Z},get locked(){return T},show(L,U,se,fe,ae,de=!1){let Le=p!==de;p=de,N=A&&!!U&&!ae,(p||N)&&!m&&(m=lp(P,A),A?(k.root.add(m.group),m.group.position.set(3.2,1.48,-.35),m.group.rotation.y=-Math.PI/2,m.group.scale.setScalar(.55)):y.add(m.group)),m&&(m.group.visible=p||N,m.group.visible&&m.refresh()),Te||o.setHex(p?13220260:2242873);let $e=!re&&ae,ut=re&&!ae;($e||ut||!Te)&&(_t=!1);let Pe=he!==!!U,st=Pe&&!!U;ut||he&&!U?(y.add(ee),k.stop(y,!U),ke.forEach(Jt=>Jt.visible=!0)):he&&k.beforeArt(),($e||st)&&(be=0,we=0),(he!==!!U||re!==ae)&&(oe=U?.23:.52,ue=ae?1.65:U?2.25:2.9,he=!!U,re=ae,it()),j.show(L.scene,U,se,L.seed),U&&($e||ut||st?k.start(Z,!ae):k.refreshArt()),j.group.visible=!p,(Pe||$e||ut||Le)&&(C=0,pe()),_e=fe,mn(),P()},texture:L=>{j.texture(L),P()},busy:L=>V=!L,dispose(){cancelAnimationFrame(M),M=0,clearTimeout(Re),W.dispose(),He.disconnect(),m?.dispose(),xe(),Ze(),j.dispose?.(),O.dispose(),Y.dispose(),Q.dispose();for(let L of ke)L.geometry.dispose(),L.material.dispose();r.dispose()}}}var om=location.hash.slice(1),cm=location.port==="18743"||/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(om),lm={"X-World-Session":om},Wh="meditation.creation.v1",rm=Promise.resolve();function dy(i){if(typeof navigator<"u"&&navigator.locks?.request)return navigator.locks.request(Wh,i);let e=rm.then(i,i);return rm=e.catch(()=>{}),e}function am(i){if(!Number.isSafeInteger(i?.version)||i.version<0||i.version>=Number.MAX_SAFE_INTEGER||!i.catalog||Array.isArray(i.catalog)||typeof i.catalog!="object")throw Error("\u5B58\u6863\u683C\u5F0F\u5F02\u5E38\uFF0C\u5DF2\u4FDD\u7559\u539F\u6587\u4EF6");return i}async function dl(){if(!cm)return am(JSON.parse(localStorage.getItem(Wh)||'{"version":0,"legacy":0,"catalog":{}}'));let i=await fetch("state",{headers:lm,cache:"no-store"});if(!i.ok)throw Error("\u8BF7\u4ECE\u5E94\u7528\u7684\u521B\u4E16\u51A5\u60F3\u5165\u53E3\u91CD\u65B0\u8FDB\u5165");return am(await i.json())}async function um(i,e){if(!cm)return dy(async()=>{if((await dl()).version!==i.version)throw Error("\u53E6\u4E00\u7A97\u53E3\u5DF2\u4FEE\u6539\u4E16\u754C\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165");let a={...i,version:i.version+1,catalog:e};return localStorage.setItem(Wh,JSON.stringify(a)),a});let t=JSON.stringify({version:i.version,catalog:e}).replace(/[^\x00-\x7F]/g,r=>"\\u"+r.charCodeAt(0).toString(16).padStart(4,"0")),n=await fetch("state",{method:"POST",headers:{...lm,"Content-Type":"application/json"},body:t});if(!n.ok)throw Error(n.status===409?"\u53E6\u4E00\u7A97\u53E3\u5DF2\u4FEE\u6539\u4E16\u754C\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165":"\u4FDD\u5B58\u5931\u8D25\uFF0C\u539F\u5B58\u6863\u4ECD\u7136\u53EF\u7528");let s=await n.json();if(s.version!==i.version+1)throw Error("\u4FDD\u5B58\u56DE\u6267\u5F02\u5E38\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165");return{...i,version:s.version,catalog:e}}var Xr=null;function hm(){return Xr||(Xr=new Promise((i,e)=>{let t=indexedDB.open("creation-media",1);t.onupgradeneeded=()=>t.result.createObjectStore("assets"),t.onsuccess=()=>i(t.result),t.onerror=()=>{Xr=null,e(t.error)},t.onblocked=()=>{Xr=null,e(Error("\u5A92\u4F53\u5B58\u50A8\u88AB\u5360\u7528\uFF0C\u8BF7\u91CD\u8BD5"))}}),Xr)}async function fy(i){let e=await i.arrayBuffer(),t=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",e)),s=>s.toString(16).padStart(2,"0")).join(""),n=await hm();return await new Promise((s,r)=>{let a=n.transaction("assets","readwrite");a.objectStore("assets").put(i,t),a.oncomplete=s,a.onerror=()=>r(a.error),a.onabort=()=>r(a.error)}),"asset:"+t}async function qh(i){let e=await hm();return new Promise((t,n)=>{let s=e.transaction("assets").objectStore("assets").get(i.slice(6));s.onsuccess=()=>t(s.result),s.onerror=()=>n(s.error)})}async function dm(i,e,t,n){let s=new URL(i);if(s.protocol!=="https:"&&!["localhost","127.0.0.1"].includes(s.hostname))throw Error("\u751F\u6210\u670D\u52A1\u9700\u8981 HTTPS \u5730\u5740");let r={"Content-Type":"application/json"};e&&(r.Authorization="Bearer "+e);let a=await fetch(s,{method:"POST",headers:r,body:JSON.stringify(t),signal:n,redirect:"error",credentials:"omit",referrerPolicy:"no-referrer"});if(!a.ok)throw Error("\u751F\u6210\u670D\u52A1\u8FD4\u56DE "+a.status);let o=16*1024*1024,c=a.body.getReader(),l=[],u=0;try{for(;;){let{value:h,done:f}=await c.read();if(f)break;if(u+=h.length,u>o)throw await c.cancel(),Error("\u7D20\u6750\u8D85\u8FC7 16 MB");l.push(h)}}finally{c.releaseLock()}let d=new Blob(l,{type:a.headers.get("Content-Type")?.split(";")[0]||""});if(d.size===0||d.size>16*1024*1024)throw Error("\u7D20\u6750\u5927\u5C0F\u4E0D\u9002\u5408\u5934\u663E");if(t.kind==="image"){if(!["image/png","image/jpeg","image/webp"].includes(d.type))throw Error("\u8BF7\u8FD4\u56DE PNG\u3001JPEG \u6216 WebP");let h=await createImageBitmap(d),f=h.width<=4096&&h.height<=4096;if(h.close(),!f)throw Error("\u7EB9\u7406\u8D85\u8FC7 4096 \u50CF\u7D20")}else{if(!d.type.startsWith("audio/"))throw Error("\u8BF7\u8FD4\u56DE\u97F3\u9891\u6587\u4EF6");let h=new AudioContext;try{if((await h.decodeAudioData(await d.arrayBuffer())).duration>120)throw Error("\u5FAA\u73AF\u97F3\u8F68\u6700\u957F\u4E24\u5206\u949F")}finally{await h.close()}}return fy(d)}var Ms={shore:{opening:"\u5C0F\u65F6\u5019\u6298\u7684\u8239\uFF0C\u603B\u820D\u4E0D\u5F97\u4E0B\u6C34\u3002\u8FD9\u4E00\u53EA\u6298\u597D\u4E86\uFF0C\u6D77\u5C31\u5728\u811A\u8FB9\u3002",action:"\u653E\u4E0B\u7EB8\u8239",changed:"\u8239\u5E95\u78B0\u5230\u4E86\u6D77\u3002\u90A3\u9053\u6298\u75D5\uFF0C\u539F\u6765\u771F\u80FD\u6258\u4F4F\u4E00\u6761\u8239\u3002",undo:"\u6536\u56DE\u7EB8\u8239"},deep:{opening:"\u5C0F\u65F6\u5019\u8DB4\u5728\u9C7C\u7F38\u524D\uFF0C\u4F60\u6700\u7231\u770B\u90A3\u4E32\u4ECE\u77F3\u7F1D\u91CC\u5192\u51FA\u7684\u6CE1\u6CE1\u3002\u5982\u4ECA\u4F60\u5750\u5728\u6C34\u91CC\u3002",action:"\u653E\u51FA\u6C14\u6CE1",changed:"\u6C14\u6CE1\u4ECE\u773C\u524D\u5347\u8D77\u3002\u8FD9\u56DE\uFF0C\u4F60\u770B\u89C1\u4E86\u5B83\u4EEC\u7684\u5E95\u9762\u3002",undo:"\u6536\u8D77\u6C14\u6CE1"},stars:{opening:"\u4ED6\u6559\u4F60\u8BA4\u661F\u7684\u90A3\u4E2A\u665A\u4E0A\uFF0C\u53EA\u6559\u4E86\u4E09\u9897\u3002\u4F60\u8FD8\u8BB0\u5F97\u624B\u6307\u5212\u8FC7\u7684\u987A\u5E8F\u3002",action:"\u8FDE\u8D77\u4E09\u661F",changed:"\u4E09\u9897\u661F\u4E4B\u95F4\u6709\u4E86\u7EC6\u7EBF\u3002\u9694\u4E86\u8FD9\u4E48\u591A\u5E74\uFF0C\u4F60\u7684\u624B\u8FD8\u8BB0\u5F97\u3002",undo:"\u89E3\u5F00\u661F\u7EBF"},forest:{opening:"\u7B2C\u4E00\u6B21\u8FDB\u6797\u5B50\uFF0C\u4F60\u5E26\u4E86\u4E2A\u6349\u8424\u706B\u866B\u7684\u74F6\u5B50\u3002\u8FD9\u6B21\u4F60\u7A7A\u7740\u624B\u6765\u3002",action:"\u5524\u6765\u6D41\u8424",changed:"\u51E0\u70B9\u8424\u706B\u805A\u5230\u8FD1\u5904\u3002\u624B\u8FD8\u7A7A\u7740\uFF0C\u5DF2\u7ECF\u770B\u5F97\u5F88\u6E05\u695A\u3002",undo:"\u653E\u5F52\u6D41\u8424"},aurora:{opening:"\u5BC4\u6765\u7684\u660E\u4FE1\u7247\u4E0A\uFF0C\u6781\u5149\u88AB\u7EB8\u8FB9\u622A\u53BB\u4E86\u4E00\u534A\u3002\u4ECA\u591C\u7EC8\u4E8E\u770B\u5230\u4E86\u8FD9\u7247\u5929\u3002",action:"\u5C55\u5F00\u5149\u5E26",changed:"\u5149\u5E26\u5728\u591C\u7A7A\u8212\u5C55\u5F00\u6765\u3002\u76EE\u5149\u8D8A\u8FC7\u4E86\u8BB0\u5FC6\u91CC\u90A3\u9053\u7EB8\u8FB9\u3002",undo:"\u6536\u62E2\u5149\u5E26"},fireworks:{opening:"\u4ECE\u524D\u5B88\u5C81\uFF0C\u4F60\u603B\u5728\u6700\u540E\u4E00\u6735\u793C\u82B1\u524D\u7761\u7740\u3002\u4ECA\u591C\u7ED9\u81EA\u5DF1\u7559\u4E86\u4E00\u6735\u3002",action:"\u70B9\u4EAE\u793C\u82B1",changed:"\u90A3\u6735\u793C\u82B1\u5F00\u4E86\u3002\u8FD9\u4E00\u56DE\uFF0C\u4F60\u770B\u5230\u4E86\u3002",undo:"\u6536\u8D77\u793C\u82B1"},citynight:{opening:"\u591C\u8239\u9760\u5CB8\u524D\uFF0C\u4F60\u4E60\u60EF\u4ECE\u4E00\u57CE\u706F\u706B\u91CC\uFF0C\u627E\u90A3\u6247\u66FF\u665A\u5F52\u7684\u4EBA\u7559\u7740\u7684\u7A97\u3002",action:"\u70B9\u4EAE\u7A97\u706F",changed:"\u5CB8\u4E0A\u591A\u4E86\u4E00\u5904\u4EAE\u7A97\u3002\u4ECA\u665A\uFF0C\u6362\u4F60\u6765\u7559\u706F\u3002",undo:"\u7184\u706D\u7A97\u706F"},waves:{opening:"\u8DDF\u5916\u516C\u770B\u6D77\u65F6\uFF0C\u4ED6\u95EE\uFF0C\u4E24\u9053\u6D6A\u4E4B\u95F4\u7684\u6D77\u9762\u6709\u591A\u9AD8\uFF1F\u4F60\u4E00\u76F4\u6CA1\u627E\u7740\u53C2\u7167\u3002",action:"\u653E\u4E0B\u6D6E\u6807",changed:"\u6D6E\u6807\u968F\u6D6A\u8D77\u4F0F\u3002\u6D6A\u5934\u8FC7\u53BB\uFF0C\u4F60\u8FD8\u770B\u5F97\u89C1\u6C34\u5F80\u4E0B\u843D\u4E86\u591A\u5C11\u3002",undo:"\u6536\u56DE\u6D6E\u6807"},spring:{opening:"\u4F60\u4EEC\u5C0F\u65F6\u5019\u770B\u6CC9\u6C34\u6BD4\u8D5B\uFF0C\u8C01\u5148\u731C\u4E2D\u4E00\u7247\u843D\u53F6\u4F1A\u5F80\u54EA\u513F\u53BB\uFF0C\u8C01\u5C31\u8D62\u3002",action:"\u653E\u4E0B\u843D\u53F6",changed:"\u53F6\u5B50\u843D\u5728\u6C34\u9762\u4E0A\u3002\u4F60\u76EF\u7740\u5B83\uFF0C\u5DEE\u70B9\u628A\u731C\u597D\u7684\u7B54\u6848\u8BF4\u51FA\u58F0\u6765\u3002",undo:"\u62FE\u56DE\u843D\u53F6",atOutlet:"\u7F3A\u4E86\u4E00\u89D2\u7684\u53F6\u5B50\u5728\u6CC9\u53E3\u6253\u8F6C\u3002",follow:"\u53BB\u4E0B\u6E38\u770B\u770B",atSea:"\u6728\u821F\u65C1\u6F02\u6765\u4E00\u7247\u53F6\u5B50\u3002\u53F3\u8FB9\u4E5F\u7F3A\u4E86\u4E00\u89D2\u3002",return:"\u56DE\u5230\u6CC9\u8FB9"},camp:{opening:"\u5B88\u591C\u7684\u4EBA\u4EA4\u73ED\u65F6\uFF0C\u7279\u610F\u7559\u4E86\u4E00\u6839\u597D\u67F4\u3002\u8F6E\u5230\u4F60\u5750\u5728\u706B\u8FB9\u4E86\u3002",action:"\u6DFB\u6839\u67F4",changed:"\u90A3\u6839\u67F4\u8FDB\u4E86\u706B\u5806\u3002\u7B49\u4E0B\u4E00\u4F4D\u6765\uFF0C\u706B\u8FD8\u4F1A\u4EAE\u7740\u3002",undo:"\u62BD\u56DE\u6728\u67F4"}};function fm(i,e,t="leaf"){let n=String(i??"").trim(),s=!!e?.scene?.rooms?.[t]?.style,r=!!e?.scene?.garden;return!n||/发生什么|会怎样|怎么变|看看|解释|说明|预览/.test(n)?s?r?{action:"explain",commits:!1,reply:"\u7A97\u5916\u7684\u96E8\u540E\u82B1\u56ED\u5DF2\u7ECF\u7559\u5728\u4E86\u8FD9\u5EA7\u57CE\u91CC\uFF1B\u51FA\u95E8\u56DE\u5230\u8857\u533A\u6E29\u5BA4\u65C1\u5C31\u80FD\u770B\u89C1\u6210\u7247\u82B1\u4E1B\uFF0C\u4E5F\u53EF\u4EE5\u968F\u65F6\u64A4\u9500\u3002"}:{action:"explain",commits:!1,reply:"\u8FD9\u573A\u7EC6\u96E8\u4F1A\u6CBF\u82B1\u69FD\u6E17\u5165\u6E29\u5BA4\u5916\u7684\u6CE5\u571F\uFF0C\u7A97\u5916\u5E7C\u82D7\u4F1A\u62BD\u51FA\u65B0\u53F6\u5E76\u7EFD\u51FA\u4E0E\u5E7C\u82D7\u540C\u8272\u7684\u82B1\u4E1B\u3002\u5F53\u524D\u4EC5\u4F5C\u9884\u6F14\uFF0C\u4E0D\u4F1A\u6539\u5199\u4E16\u754C\uFF1B\u8BF4\u300C\u7559\u4E0B\u8FD9\u6B21\u751F\u957F\u300D\u6216\u70B9\u51FB\u786E\u8BA4\u624D\u4F1A\u4FDD\u5B58\u3002"}:{action:"explain",commits:!1,reply:"\u82B1\u69FD\u91CC\u8FD8\u6CA1\u6709\u5E7C\u82D7\u3002\u5148\u521B\u9020\u4E00\u682A\u5E7C\u82D7\uFF0C\u518D\u63A8\u6F14\u4E00\u573A\u96E8\u3002"}:/撤销|恢复|还原|收回/.test(n)?e?.past?.length?{action:"undo",commits:!0,commandType:"undo",reply:"\u5DF2\u64A4\u9500\u4E0A\u4E00\u6B65\u6539\u52A8\uFF0C\u80B2\u82D7\u95F4\u4E0E\u8857\u533A\u82B1\u56ED\u72B6\u6001\u5DF2\u540C\u6B65\u8FD8\u539F\u3002"}:{action:"noop",commits:!1,reply:"\u5F53\u524D\u6CA1\u6709\u53EF\u64A4\u9500\u7684\u4E16\u754C\u53D8\u66F4\u3002"}:/留下|确认|保存|种下|让它长/.test(n)?s?r?{action:"noop",commits:!1,reply:"\u8FD9\u6B21\u96E8\u540E\u751F\u957F\u5DF2\u7ECF\u7559\u5728\u4E16\u754C\u91CC\u4E86\uFF0C\u65E0\u9700\u91CD\u590D\u63D0\u4EA4\u3002"}:{action:"commit",commits:!0,commandType:"grow",reply:"\u5DF2\u5C06\u8FD9\u573A\u96E8\u540E\u7684\u751F\u957F\u5199\u5165\u8FD9\u5EA7\u57CE\u3002\u51FA\u95E8\u56DE\u5230\u6E29\u5BA4\u8857\u533A\uFF0C\u5C31\u80FD\u8BA4\u51FA\u4F60\u7684\u82B1\u56ED\u3002"}:{action:"noop",commits:!1,reply:"\u8BF7\u5148\u5728\u80B2\u82D7\u95F4\u79CD\u4E0B\u5E7C\u82D7\uFF0C\u518D\u786E\u8BA4\u96E8\u540E\u751F\u957F\u3002"}:{action:"explain",commits:!1,reply:"\u6211\u53EA\u8D1F\u8D23\u8BB2\u89E3\u82B1\u69FD\u4E0E\u96E8\u540E\u82B1\u56ED\u7684\u53D8\u5316\uFF0C\u6216\u5728\u60A8\u660E\u786E\u8BF4\u300C\u7559\u4E0B\u8FD9\u6B21\u751F\u957F\u300D\u65F6\u63D0\u4EA4\u4FDD\u5B58\u3002"}}var $h=new URLSearchParams(location.search).get("visit"),Dn=$h==="tour",pl=$h==="bedroom",mi=Dn||pl||$h==="yoga";async function pm(){bt.mode&&await bt.end(),location.assign("../cat-city/index.html?entry=island&mode=mr")}var ws=new Set;if(mi)try{for(let i of JSON.parse(localStorage.getItem("yoga.letters")||"[]"))Object.hasOwn(An,i)&&ws.add(i)}catch{}function fl(i){if(i==="shore"&&bt.letterFlipped){bt.flipLetter();return}i==="room"?(Fn=!1,Ct("room")):(ii=i,Fn=!0,Ct("quiet"),Kr(i))}var no=!1,ii="shore",is=!1,bm=!1,Kh;function Kr(i){ii=i,bt.chooseTheme(i),Tl()}var jn=i=>document.getElementById(i),En,pt,nt="home",Dt="lamp",Ts="library",bl=0,xl,Qs=null,vl=null,er=null,tr="image",ns="builtin:0",_l=0,ml=!1,Fn=!1,Kn=!0,$r=[],Jh,xm=0,Jr,io="",Yr="",Qr="",gl=0,pi=new Audio;pi.loop=!0;var yl=()=>Za(vs[bl],Object.keys(En?.catalog||{}).length?0:En?.legacy),vm={library:["lamp","film"],workshop:["bell"],greenhouse:["leaf"]},Ml={library:"\u501F\u5149\u9986",workshop:"\u4FEE\u7406\u94FA",greenhouse:"\u6E29\u5BA4"},Sl=up(),bt=sm(document.querySelector("canvas"),Sm,()=>{Kn=!0,++gl,pi.pause(),Sl.stop(),Yr="",an(""),rn()},(i,e,t)=>{pi.volume=Fn?.32*(1-e):.5,Sl.update(i,e,t&&!document.hidden)},Tl);window.meditationEnvironment=()=>bt.environment();var Zr=(i,e)=>jn(i).textContent=e;function an(i){Zr("status",i)}function Oe(i,e,t){return{key:i,title:e,fn:t}}function py(i){if(i.leafHand?.phase==="offered")return"\u7528\u62C7\u6307\u548C\u98DF\u6307\u634F\u4F4F\u773C\u524D\u7684\u53F6\u5B50\u3002";if(i.leafHand?.phase==="held")return"\u677E\u5F00\u624B\uFF0C\u8BA9\u53F6\u5B50\u843D\u8FDB\u6CC9\u6C34\u3002";if(i.journeyError)return"\u98CE\u666F\u6682\u672A\u5C31\u7EEA\uFF0C\u53EF\u4EE5\u518D\u8BD5\u4E00\u6B21\u3002";if(i.journeyAction==="return")return Ms.spring.atSea;if(i.journeyAction==="follow")return Ms.spring.atOutlet;let e=Ms[i.theme];return i.storyActive?e.changed:e.opening}function _m(){let i=jn("actions").contains(document.activeElement)?document.activeElement.dataset.key:null,e=jn("actions");e.replaceChildren(...$r.map(t=>{let n=document.createElement("button");return n.textContent=t.title,n.dataset.key=t.key,n.disabled=ml,n.onclick=()=>Sm(t.key),t.key==="story"&&(n.dataset.storyAction="",n.setAttribute("aria-pressed",String(bt.environment().storyActive))),n})),i&&queueMicrotask(()=>{document.activeElement===document.body&&e.querySelector('[data-key="'+CSS.escape(i)+'"]')?.focus({preventScroll:!0})})}function Tl(){if(!En||nt!=="quiet")return;let i=bt.environment();if(mi&&i.storyActive&&Object.hasOwn(An,i.theme)&&!ws.has(i.theme)){ws.add(i.theme),bt.stamp(i.theme);try{localStorage.setItem("yoga.letters",JSON.stringify([...ws]))}catch{}}let e=i.storyReady?py(i):"",t=i.journeyDestination||ii,n=is?"\u5750\u7A33\u540E\u73AF\u987E\u56DB\u5468\uFF0C"+An[t]+"\u6B63\u5728\u5C55\u5F00\u3002":t==="room"?"\u7559\u5728\u623F\u95F4\u91CC\uFF0C\u968F\u65F6\u53EF\u4EE5\u518D\u9009\u4E00\u5904\u98CE\u666F\u3002":"\u76EE\u7684\u5730 \xB7 "+An[t]+"\u3002\u5750\u7A33\u540E\u73AF\u987E\u56DB\u5468\u3002";Zr("hint",e||n),$r=Mm(),_m(),bt.storyMenu($r,e)}function Ct(i){i!=="preview"&&(Qr="",Qs=null),i!=="media"&&Jr?.abort(),nt=i,xl=null,vl=null,i==="draft"||i==="place"?er??=yl():er=null,i==="growth"&&pt&&!pt.scene[Dt==="lamp"?"street":"garden"]&&pt.scene.rooms[Dt].style&&(vl=Gr(pt,{type:"grow",id:crypto.randomUUID(),worldId:pt.id,revision:pt.revision,room:Dt})),an(""),rn()}function mm(i){if(Fn=!1,is){pt=Kh,Kh=null,is=!1,Kn=!0;let e=new URL(location.href);e.searchParams.delete("journey"),history.replaceState(null,"",e),Ct("home");return}Ct(i)}function Qh(){return Object.values(En.catalog)}function ym(){try{localStorage.setItem("creation.last",pt.id)}catch{}}async function wl(i){En=await um(En,{...En.catalog,[i.id]:i}),pt=i,ym()}async function Ss(i,e){await wl(Gr(pt,{id:crypto.randomUUID(),worldId:pt.id,revision:pt.revision,type:i,room:Dt,value:e}))}async function Yh(i){Dt=i,Ts=pn[i].track,await Ss("visit"),Ct("room")}async function my(){if(bt.mode&&await bt.end(),!location.hash){an("\u8BF7\u4ECE PICO \u5E94\u7528\u6253\u5F00\u9759\u6620\u94F6\u5E55");return}if(pi.pause(),Yr="",!(await fetch("cinema",{method:"POST",headers:{"X-World-Session":location.hash.slice(1)}})).ok)throw Error("\u9759\u6620\u94F6\u5E55\u6682\u65F6\u65E0\u6CD5\u6253\u5F00")}function gy(i){Ts=i,Dt=vm[i][0],Ct("door")}function by(){return nt==="draft"||nt==="place"||!pt?er??(er=yl()):nt==="preview"&&xl?xl:nt==="growth"&&vl?vl:pt}var Zh=()=>["room","edit","preview","media","quiet","themes"].includes(nt)&&Qr!=="building"||nt==="growth"&&Dt==="leaf"||nt==="room"||nt==="quiet";function jr(i,e){Qr=i;let t={id:crypto.randomUUID(),worldId:pt.id,revision:pt.revision,room:Dt,type:i,value:e};xl=Gr(pt,t),Qs=t,nt="preview",an(""),rn()}function Mm(){if(Dn){let s=(o,c)=>Oe(o,c,()=>{Fn=!1,Ct(o)}),r=Object.entries(An).filter(([o])=>nt!=="quiet"||o!==ii).map(([o,c])=>Oe("wall-"+o,c,()=>fl(o))),a=bt.environment();return[...nt==="room"?[Oe("sit","\u5750\u5728\u5E8A\u8FB9",()=>{Fn=!0,Ct("quiet"),Kr("room")})]:[s("room",nt==="city"?"\u8FDB\u5165\u7A97\u8FB9\u5367\u5BA4":ii==="room"?"\u4ECE\u5E8A\u8FB9\u8D77\u8EAB":"\u56DE\u7A97\u8FB9\u5367\u5BA4")],...nt==="city"?[]:[s("city","\u56DE\u732B\u5C9B\u57CE\u5E02")],...nt==="quiet"&&a.storyReady?[Oe("story",Ms[a.theme][a.storyActive?"undo":"action"],()=>bt.toggleStory())]:[],...nt==="quiet"&&a.journeyAction?[Oe("leaf-"+a.journeyAction,Ms.spring[a.journeyAction],()=>bt.travelLeaf())]:[],Oe("sound",Kn?"\u5F00\u542F\u58F0\u97F3":"\u5173\u95ED\u58F0\u97F3",Xh),...r]}let i=(s,r="\u8FD4\u56DE")=>Oe("back",r,()=>Ct(s)),e=pt,t=e?.scene.rooms[Dt],n=pn[Dt];if(mi&&nt==="gallery")return[...Object.entries({room:"\u7A97\u8FB9\u5367\u5BA4",...An}).map(([s,r])=>Oe("wall-"+s,r,()=>{fl(s)})),...tl()?[Oe("guide","\u6E38\u89C8\u624B\u8BB0",()=>{let s=document.createElement("a");s.href="cat-island://guide",s.click()})]:[],Oe("letter","\u6D77\u5CB8\u6765\u4FE1",()=>{let s=zr.find(r=>!ws.has(r));s?fl(s):bt.flipLetter()}),Oe("trail","\u62FE\u5149\u624B\u8BB0",()=>{bt.letterFlipped&&bt.flipLetter(),fl(zr.find(s=>!ws.has(s))||"shore")}),Oe("island","\u56DE\u732B\u5C9B",pm)];if(mi&&nt==="room")return[Oe("sit","\u5750\u5728\u5E8A\u8FB9",()=>{Fn=!0,ii="room",Ct("quiet"),Kr("room")}),i("gallery","\u8D70\u5230\u6444\u5F71\u5C55\u5899"),Oe("island","\u6258\u8D77\u732B\u5C9B",pm)];if(nt==="home")return[Oe("new","\u521B\u9020\u4E16\u754C",()=>Ct("draft")),...e?[Oe("continue","\u7EE7\u7EED\u8FD9\u5EA7\u57CE",()=>Ct("city")),...e.scene.buildings[pn[e.lastRoom].track]?[Oe("resume","\u56DE\u4E0A\u6B21\u623F\u95F4",()=>Yh(e.lastRoom))]:[],Oe("worlds","\u6211\u7684\u4E16\u754C",()=>Ct("worlds"))]:[]];if(nt==="worlds")return[...Qh().map((s,r)=>Oe(s.id,s.seed+" \xB7 "+(r+1),()=>{pt=s,ym(),Ct("city")})),i("home")];if(nt==="draft")return[Oe("seed","\u6362\u4E00\u4E2A\u508D\u665A",()=>{bl=(bl+1)%vs.length,er=yl(),rn()}),Oe("place","\u51C6\u5907\u653E\u7F6E",()=>{Ct("place"),bt.reposition?.()}),i("home","\u53D6\u6D88")];if(nt==="place")return[Oe("confirm","\u786E\u8BA4\u843D\u70B9",async()=>{if(bt.mode&&!bt.locked){an("\u8BF7\u6307\u5411\u843D\u70B9\u540E\u786E\u8BA4");return}let s=er??yl();er=null,await wl(s),Ct("city")}),i("draft","\u53D6\u6D88")];if(nt==="city")return[...Object.keys(Ml).map(s=>Oe("house:"+s,(e.scene.buildings[s]?"":"\u5730\u5757 \xB7 ")+Ml[s],()=>gy(s))),...e.past.length?[Oe("undo","\u64A4\u9500",async()=>{await Ss("undo"),rn()})]:[],Oe("port","\u6D77\u6E7E\u7801\u5934",()=>Ct("port")),Oe("worlds","\u6211\u7684\u4E16\u754C",()=>Ct("worlds")),i("home","\u79BB\u5F00\u57CE\u5E02")];if(nt==="port")return[Oe("cat","\u6E38\u73A9\u732B\u5C9B\u57CE\u5E02",()=>jh("cat-city")),Oe("park","\u8FDB\u5165\u5E7B\u60F3\u4E50\u56ED",()=>jh("starlight")),i("city","\u56DE\u5230\u8857\u4E0A")];if(nt==="door"){let s=e.scene.buildings[Ts];return[...s?vm[Ts].map(r=>Oe(r,"\u8FDB\u5165"+pn[r].name,()=>Yh(r))):[],Oe("building",s?"\u7FFB\u65B0\u6574\u680B\u697C":"\u5728\u5730\u5757\u5EFA\u697C",()=>jr("building",s%3+1)),...s?[Oe("demolish","\u62C6\u9664\u5EFA\u7B51",()=>jr("building",0))]:[],...e.past.length?[Oe("undo","\u64A4\u9500",async()=>{await Ss("undo"),rn()})]:[],i("city","\u56DE\u5230\u8857\u4E0A")]}if(nt==="room")return[Oe("object","\u7F16\u8F91"+n.object,()=>Ct("edit")),Oe("sit","\u5750\u4E0B\u51A5\u60F3",()=>{no=!1,ii="shore",Fn=!0,Ct("quiet")}),...["lamp","leaf"].includes(Dt)&&t.style&&!e.scene[Dt==="lamp"?"street":"garden"]?[Oe("grow",Dt==="leaf"?"\u63A8\u6F14\u4E00\u573A\u96E8":"\u63A8\u6F14\u4E00\u4E2A\u508D\u665A",()=>Ct("growth"))]:[],...Dt==="film"?[Oe("cinema","\u6253\u5F00\u9759\u6620\u94F6\u5E55",my)]:[],...t.style?[Oe("themes","\u56FE\u6848\u4E0E\u58F0\u97F3",()=>Ct("themes"))]:[],Oe("sound",Kn?"\u5F00\u542F\u914D\u4E50":"\u9759\u97F3",Xh),...e.past.length?[Oe("undo","\u64A4\u9500",async()=>{await Ss("undo"),rn()})]:[],...bm?[Oe("island","\u56DE\u732B\u5C9B",()=>jh("cat-city",!0))]:[],i("door","\u51FA\u95E8")];if(nt==="edit")return[...t.style?[Oe("renew","\u7FFB\u65B0"+n.object,()=>jr("renew")),Oe("rotate","\u8F6C\u52A8"+n.object,()=>jr("rotate")),Oe("remove","\u6BC1\u706D"+n.object,()=>jr("remove"))]:[Oe("create","\u521B\u9020"+n.object,()=>jr("create"))],...e.past.length?[Oe("undo","\u64A4\u9500",async()=>{await Ss("undo"),rn()})]:[],...e.future.length?[Oe("redo","\u91CD\u505A",async()=>{await Ss("redo"),rn()})]:[],i("room")];if(nt==="preview"){let s=Qs,r=s?.type==="building"?"door":"room";return[Oe("confirm","\u786E\u8BA4\u6539\u53D8",async()=>{await wl(Gr(pt,s)),Qr="",Qs=null,Ct(r)}),Oe("cancel","\u53D6\u6D88",()=>{Qr="",Qs=null,Ct(r)})]}if(nt==="growth"){let s=e.scene[Dt==="lamp"?"street":"garden"];return[...s?[]:[Oe("keep","\u7559\u4E0B\u8FD9\u6B21\u751F\u957F",async()=>{await Ss("grow"),Ct("room")})],...Dt==="leaf"?[Oe("explain","\u95EE\u6267\u4E8B\uFF1A\u4F1A\u53D1\u751F\u4EC0\u4E48",()=>{an(fm("\u4F1A\u53D1\u751F\u4EC0\u4E48",e,"leaf").reply)})]:[],i("room",s?"\u56DE\u623F\u95F4":"\u653E\u5F03\u63A8\u6F14")]}if(nt==="quiet"){let s=bt.environment(),r=Oe("sound",Kn?"\u542C\u5EFA\u7B51\u914D\u4E50":"\u5173\u95ED\u914D\u4E50",Xh),a=[];s.storyReady&&s.journeyAction!=="return"&&s.leafHand?.phase!=="held"&&a.push(Oe("story",Ms[s.theme][s.storyActive?"undo":"action"],()=>bt.toggleStory())),s.journeyAction&&a.push(Oe("leaf-"+s.journeyAction,Ms.spring[s.journeyAction],()=>bt.travelLeaf()));let o=Oe("leave",is?"\u7ED3\u675F\u8BD5\u73A9":"\u4FDD\u5B58\u79BB\u5F00",()=>{Kn=!0,mm("home")});return mi?[...a,r,Oe("gallery",ii==="room"?"\u4ECE\u5E8A\u8FB9\u8D77\u8EAB":"\u56DE\u6444\u5F71\u5C55\u5899",()=>{Fn=!1,Ct(ii==="room"?"room":"gallery")})]:is?[...a,r,o]:[r,...(no?Ka:el).map(c=>Oe(c,An[c],()=>Kr(c))),Oe("scenery-page",no?"\u8FD4\u56DE\u5E38\u7528\u98CE\u666F":"\u66F4\u591A\u98CE\u666F",()=>{no=!no,Tl()}),Oe("room","\u7559\u5728\u623F\u95F4",()=>Kr("room")),Oe("rise","\u8D77\u8EAB",()=>mm("room")),o,...a]}return nt==="themes"?[Oe("image",n.image,()=>gm("image")),Oe("music","\u521B\u4F5C\u5FAA\u73AF\u914D\u4E50",()=>gm("music")),i("room")]:nt==="media"?[Oe("switch","\u6362\u5185\u7F6E\u5019\u9009",()=>{Jr?.abort(),ns="builtin:"+(ns.startsWith("builtin:")?(Number(ns.slice(8))+1)%3:0),rn()}),Oe("apply","\u91C7\u7528\u5019\u9009",async()=>{if(pt.revision!==_l)throw Error("\u623F\u95F4\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u9884\u89C8");await Ss(tr,ns),Ct("room")}),Oe("generate","\u5916\u90E8\u751F\u6210",xy),Oe("settings","\u751F\u6210\u8BBE\u7F6E",()=>{if(bt.mode){an("\u8BF7\u9000\u51FA\u7A7A\u95F4\uFF0C\u5728\u7A97\u53E3\u586B\u5199\u670D\u52A1\u8BBE\u7F6E");return}document.querySelector("dialog").showModal()}),i("room","\u53D6\u6D88")]:[]}function gm(i){tr=i,ns="builtin:0",_l=pt.revision,Ct("media"),i==="music"&&(Kn=!1,rn())}function Xh(){Kn=!Kn,rn()}async function xy(){let i=jn("endpoint").value.trim();if(!i){an("\u8BF7\u5148\u914D\u7F6E\u670D\u52A1\u5730\u5740\uFF0C\u6216\u91C7\u7528\u5F53\u524D\u5185\u7F6E\u5019\u9009");return}Jr?.abort();let e=new AbortController;Jr=e;let t=Dt,n=_l,s=setTimeout(()=>e.abort(),9e4);an("\u6B63\u5728\u751F\u6210\uFF0C\u53EF\u7EE7\u7EED\u8BD5\u542C\u6216\u53D6\u6D88"),dm(i,jn("secret").value,{jobId:crypto.randomUUID(),worldId:pt.id,roomId:Dt,baseRevision:n,kind:tr,prompt:jn("prompt").value||pn[Dt].name,seed:pt.seed,constraints:tr==="music"?{loop:!0,seconds:24}:{tile:!0,maxSize:2048}},e.signal).then(r=>{Jr===e&&nt==="media"&&Dt===t&&_l===n&&(ns=r,rn(),an("\u751F\u6210\u5B8C\u6210\uFF0C\u8BF7\u9884\u89C8\u540E\u91C7\u7528"))}).catch(()=>{Jr===e&&nt==="media"&&an("\u751F\u6210\u672A\u5B8C\u6210\uFF0C\u53EF\u7EE7\u7EED\u91C7\u7528\u5185\u7F6E\u5019\u9009")}).finally(()=>clearTimeout(s))}async function vy(i,e){if(!i)return;let t;if(i.startsWith("asset:")){let n=await qh(i);if(!n)return;let s=URL.createObjectURL(n);try{t=await new Xi().loadAsync(s)}finally{URL.revokeObjectURL(s)}}else{let n=document.createElement("canvas");n.width=n.height=128;let s=n.getContext("2d"),r=Number(i.at(-1));s.fillStyle=["#f8cd89","#97c7b0","#d69886"][r],s.fillRect(0,0,128,128),s.strokeStyle="#586e5c",s.lineWidth=2;for(let a=-5;a<10;a++)s.beginPath(),s.moveTo(a*22,0),s.bezierCurveTo(a*22+35,56,a*22-12,80,a*22+20,128),s.stroke();t=new $t(n)}if(e!==xm){t.dispose();return}Jh=t,t.colorSpace=Rt,bt.texture(t)}async function _y(i,e){let t=nt==="media"&&tr==="music"?ns:i.rooms[e].music,n=Kn||document.hidden||!Zh()?"":pn[e].track+"|"+t;if(n===Yr)return;Yr=n;let s=++gl;if(pi.pause(),io&&(URL.revokeObjectURL(io),io=""),!n)return;let r=pn[e].track+".flac";if(t.startsWith("asset:")){let a=await qh(t);if(s!==gl)return;a&&(io=URL.createObjectURL(a),r=io)}pi.src=r,pi.playbackRate=t.startsWith("builtin:")?[1,.94,1.06][Number(t.at(-1))]:1,pi.volume=Fn?.32:.5,await pi.play().catch(()=>{s===gl&&(Yr="",Dn||an("\u8BF7\u70B9\u51FB\u914D\u4E50\u6309\u94AE\u5F00\u542F\u58F0\u97F3"))})}function jh(i,e=!1){sessionStorage.setItem("creation.voyage",pt.id);let t=()=>location.assign("../"+i+"/index.html?mode="+(bt.mode==="immersive-vr"?"vr":"mr")+"&from=creation"+(e?"&entry=island":""));bt.mode?bt.end().then(t):t()}function rn(){if(!En)return;mi&&(document.body.dataset.yoga=nt),Dn&&(document.body.dataset.tour=bt.mode?"immersive":"preview"),$r=Mm();let i={gallery:"\u6D77\u8FB9\u745C\u4F3D\u51A5\u60F3\u5C4B",home:"\u521B\u4E16\u6D77\u6E7E",worlds:"\u6211\u7684\u4E16\u754C",draft:vs[bl],place:"\u628A\u57CE\u653E\u5728\u8FD9\u91CC",city:pt?.seed,port:"\u6D77\u6E7E\u7801\u5934",door:Ml[Ts],room:pn[Dt].name,edit:pn[Dt].surface,preview:"\u9884\u89C8\u6539\u53D8",growth:Dt==="leaf"?"\u96E8\u540E\u7684\u82B1\u69FD":"\u4EAE\u7A97\u65C1\u7684\u8857\u89D2",quiet:"\u5728\u7A97\u8FB9\u5750\u4E00\u4F1A\u513F",themes:"\u56FE\u6848\u4E0E\u58F0\u97F3",media:tr==="music"?"\u8BD5\u542C\u914D\u4E50":"\u8BD5\u6302\u7EB9\u6837"},e={gallery:"\u6307\u5411\u5899\u4E0A\u7684\u753B\u518D\u634F\u5408\uFF0C\u6216\u76F4\u63A5\u70B9\u51FB\u4E00\u5E45\u753B\u8FDB\u5165\u3002",home:"\u4E3A\u96E8\u91CC\u7684\u57CE\u5E02\u7559\u4E00\u76CF\u706F\u3002",worlds:"\u9009\u4E00\u5EA7\u57CE\uFF0C\u56DE\u5230\u4E0A\u6B21\u7559\u4E0B\u7684\u8857\u533A\u3002",draft:"\u5148\u770B\u8857\u533A\uFF0C\u518D\u51B3\u5B9A\u5728\u54EA\u91CC\u843D\u4E0B\u5B83\u3002",place:"\u7A97\u53E3\u5185\u786E\u8BA4\u5373\u53EF\u5EFA\u57CE\uFF0C\u7A7A\u95F4\u6A21\u5F0F\u4E0B\u671D\u5411\u843D\u70B9\u5E76\u6309\u6273\u673A\u3002",city:"\u70B9\u4E00\u680B\u697C\uFF0C\u6216\u4ECE\u7801\u5934\u51FA\u53D1\u3002\u62D6\u52A8\u53EF\u7ED5\u57CE\u89C2\u5BDF\u3002",door:"\u4ECE\u95E8\u724C\u9009\u623F\u95F4\uFF1B\u5EFA\u7B51\u6539\u52A8\u53EF\u64A4\u9500\u3002",room:"\u62D6\u52A8\u73AF\u987E\u5367\u5BA4\uFF0C\u70B9\u7A97\u69BB\u7F16\u8F91\u7269\u4EF6\uFF0C\u6216\u5728\u5E8A\u8FB9\u5750\u4E0B\u3002",edit:"\u5148\u9884\u89C8\uFF0C\u786E\u8BA4\u540E\u4E16\u754C\u624D\u4F1A\u6539\u53D8\u3002",growth:"\u4ECE\u7A97\u524D\u671B\u8FC7\u53BB\uFF0C\u5C45\u6C11\u505C\u5728\u4EAE\u8D77\u7684\u8857\u89D2\u3002",quiet:ii==="room"?"\u7559\u5728\u623F\u95F4\u91CC\uFF0C\u968F\u65F6\u53EF\u4EE5\u518D\u9009\u4E00\u5904\u98CE\u666F\u3002":"\u76EE\u7684\u5730 \xB7 "+An[ii]+"\u3002\u5750\u7A33\u540E\u73AF\u987E\u56DB\u5468\uFF0C\u6216\u9009\u62E9\u53E6\u4E00\u5904\u98CE\u666F\u3002",preview:Qs?.type==="remove"?"\u79FB\u9664\u7269\u4EF6\u4F1A\u540C\u6B65\u79FB\u9664\u5173\u8054\u7684\u8857\u706F\u6216\u690D\u682A\u3002":"\u786E\u8BA4\u5C06\u4FDD\u5B58\u5F53\u524D\u9884\u89C8\uFF1B\u53D6\u6D88\u53EF\u8FD8\u539F\u3002",media:ns.startsWith("builtin:")?"\u6B63\u5728\u9884\u89C8\u968F\u5305\u5019\u9009\u3002":"\u6B63\u5728\u9884\u89C8\u5916\u90E8\u751F\u6210\u7D20\u6750\u3002",port:"\u539F\u7248\u4E16\u754C\u4FDD\u7559\u6E38\u4E50\u8BBE\u65BD\u3001\u4E8B\u4EF6\u4E0E\u97F3\u6548\uFF1B\u8FD4\u56DE\u53EF\u7EE7\u7EED\u521B\u4E16\u3002"};nt==="growth"&&Dt==="leaf"&&(e.growth="\u7A97\u5916\u7EC6\u96E8\u843D\u4E0B\uFF0C\u82B1\u69FD\u6CDB\u8D77\u6C34\u7EB9\uFF0C\u82B1\u56ED\u5E7C\u82D7\u6B63\u5728\u62BD\u51FA\u65B0\u53F6\u3002\u653E\u5F03\u53EF\u8FD8\u539F\uFF0C\u70B9\u300C\u7559\u4E0B\u8FD9\u6B21\u751F\u957F\u300D\u624D\u4F1A\u5199\u5165\u8FD9\u5EA7\u57CE\u3002"),Zr("path",mi?"\u732B\u5C9B \xB7 \u6D77\u8FB9\u745C\u4F3D\u51A5\u60F3\u5C4B":is?"":pt?pt.seed+" / "+(Zh()?Ml[Ts]:"\u6D77\u6E7E\u8857\u533A"):"\u732B\u5C9B \xB7 \u68A6\u5E7B\u6D77\u6E7E"),mi&&nt==="room"&&(i.room="\u7A97\u8FB9\u5367\u5BA4",e.room="\u5728\u5E8A\u8FB9\u5750\u4E0B\uFF0C\u6216\u4ECE\u5E8A\u5934\u53BB\u6444\u5F71\u5C55\u5899\u548C\u732B\u5C9B\u3002"),Zr("title",is?"\u4E00\u7247\u53F6\u5B50\u7684\u4E0B\u6E38":i[nt]||""),Zr("hint",e[nt]||""),_m();let t=by(),n=Zh()?Dt:null;bt.show(t,n,nt==="growth"?Dt:null,$r,Fn,nt==="gallery"),bt.sound(!Kn),Fn&&Tl();let s=++xm;Jh?.dispose(),Jh=null,n&&vy(nt==="media"&&tr==="image"?ns:t.scene.rooms[Dt].image,s).catch(()=>an("\u7EB9\u7406\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u5DF2\u663E\u793A\u57FA\u7840\u6750\u8D28")),_y(t.scene,Dt).catch(()=>an("\u97F3\u9891\u6682\u65F6\u4E0D\u53EF\u7528"))}async function Sm(i){if(!En||ml)return;if(i==="@placed"){if(nt!=="place")return;i="confirm"}Dn&&nt==="city"&&i==="house:library"&&(i="room"),Dn&&nt==="room"&&(i==="wall-room"&&(i="sit"),(i==="trail"||i==="letter")&&(i="wall-"+(zr.find(n=>!ws.has(n))||"shore")));let e=$r.find(n=>n.key===i);if(!e)return;ml=!0,bt.busy(!0),document.body.setAttribute("aria-busy","true");for(let n of jn("actions").children)n.disabled=!0;let t=mi&&(i.startsWith("wall-")||["back","sit","gallery","island","trail","letter","room","city"].includes(i));try{Dn&&t&&!Kn&&Sl.cue(),t?await bt.cross(e.fn):await e.fn()}catch(n){if(an(n.message),n.message.includes("\u91CD\u65B0\u8F7D\u5165"))try{let s=pt?.id;En=await dl(),pt=En.catalog[s]||Qh().at(-1),nt=pt?"city":"home",Qr="",Qs=null,Fn=!1,rn(),an("\u5B58\u6863\u5DF2\u5237\u65B0\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u64CD\u4F5C")}catch{an("\u5B58\u6863\u5237\u65B0\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}}finally{ml=!1,bt.busy(!1),document.body.removeAttribute("aria-busy");for(let n of jn("actions").children)n.disabled=!1}}for(let[i,e]of[["mr","immersive-ar"],["vr","immersive-vr"]])jn(i).onclick=async()=>{try{await bt.start(e,is?"spring":mi&&Fn?ii:null),rn()}catch(t){an(t.message)}};document.addEventListener("visibilitychange",()=>{document.hidden?(pi.pause(),Yr=""):En&&rn()});window.addEventListener("pageshow",i=>{i.persisted&&location.reload()});(async()=>{try{if(mi){En={catalog:{},legacy:0,version:0},pt=Za(vs[0],0),Dn&&(Kn=!1),Ct(Dn?"city":pl?"room":"gallery"),Dn&&(jn("vr").textContent="\u5207\u6362\u5230 VR");for(let s of ws)bt.stamp(s);document.querySelector("canvas").setAttribute("aria-label",Dn?"\u732B\u5C9B\u57CE\u5E02\u3002\u62AC\u5934\u9009\u62E9\u76EE\u7684\u5730\u3002":pl?"\u7A97\u8FB9\u5367\u5BA4\u3002\u73AF\u987E\u623F\u95F4\uFF0C\u5728\u5E8A\u8FB9\u5750\u4E0B\u3001\u8D70\u5230\u5C55\u5899\u6216\u6258\u8D77\u732B\u5C9B\u3002":"\u6444\u5F71\u5C55\u5899\u3002\u5DE6\u53F3\u62D6\u52A8\u770B\u5C55\uFF0C\u70B9\u51FB\u7167\u7247\u8FDB\u5165\u3002");for(let[s,r]of[["mr","immersive-ar"],["vr","immersive-vr"]])jn(s).hidden=!0,!(Dn&&s==="mr")&&navigator.xr?.isSessionSupported(r).then(a=>{jn(s).hidden=!a}).catch(()=>{});let t=new URLSearchParams(location.search).get("mode")||"vr",n=async()=>{try{await bt.start(t==="vr"||Dn?"immersive-vr":"immersive-ar"),rn()}catch{!Dn&&!jn("vr").hidden&&an(pl?"\u70B9\u300CVR \u6C89\u6D78\u300D\u8FDB\u5165\u5367\u5BA4\u3002":"\u70B9\u300CVR \u6C89\u6D78\u300D\u8D70\u8FDB\u6444\u5F71\u5C55\u3002")}};if(navigator.xr)if(Dn&&document.hidden){let s=()=>{document.hidden||(document.removeEventListener("visibilitychange",s),n())};document.addEventListener("visibilitychange",s)}else await n();return}En=await dl(),pt=En.catalog[localStorage.getItem("creation.last")]||Qh().at(-1);let i=new URLSearchParams(location.search);if(i.get("journey")==="leaf"){is=!0,Kh=pt,pt=Za(vs[0],0),Fn=!0,Ct("quiet"),Kr("spring");return}let e=sessionStorage.getItem("creation.returnRoom")||i.get("room");if(sessionStorage.removeItem("creation.returnRoom"),i.get("door")==="island"&&Object.hasOwn(pn,e)){if(bm=!0,Ts=pn[e].track,Dt=e,!pt?.scene.buildings[Ts]){let t=Za(vs[0],pt?0:En.legacy);t.lastRoom=Dt,await wl(t)}Ct("room");try{await bt.start("immersive-ar"),rn()}catch{let t=document.createElement("button");t.textContent="\u8FDB\u5165\u623F\u95F4 \xB7 MR \u900F\u89C6",t.id="room-spatial-launch",document.body.classList.add("room-launch"),document.body.append(t),t.focus(),t.onclick=async()=>{try{await bt.start("immersive-ar"),t.remove(),document.body.classList.remove("room-launch"),rn()}catch{t.textContent="\u91CD\u65B0\u8FDB\u5165\u623F\u95F4 \xB7 MR \u900F\u89C6"}}}}else pt&&Object.hasOwn(pn,e)&&pt.scene.buildings[pn[e].track]?await Yh(e):(pt&&sessionStorage.getItem("creation.voyage")===pt.id&&(nt="port"),rn());sessionStorage.removeItem("creation.voyage")}catch(i){an(i.message),Zr("title","\u65E0\u6CD5\u6253\u5F00\u4E16\u754C\u5B58\u6863")}})();window.addEventListener("pagehide",()=>{Sl.stop(),pi.pause()});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
