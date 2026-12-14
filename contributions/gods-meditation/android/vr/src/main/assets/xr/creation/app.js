"use strict";(()=>{var Td=0,Jl=1,Ad=2;var Aa=1,Ed=2,Ar=3,Jn=0,qt=1,ot=2,qi=0,ps=1,Us=2,Yl=3,Zl=4,jo=5;var Os=100,Rd=101,Cd=102,Pd=103,Id=104,Ea=200,Ko=201,Ld=202,Dd=203,Ra=204,Er=205,Fd=206,Nd=207,Ud=208,Od=209,Bd=210,kd=211,zd=212,Gd=213,Vd=214,So=0,wo=1,To=2,dr=3,Ao=4,Eo=5,Ro=6,Co=7,$l=0,Hd=1,Wd=2,bi=0,Ql=1,eh=2,th=3,nh=4,ih=5,sh=6,rh=7,Ul="attached",qd="detached",ah=300,Bs=301,Rr=302,Jo=303,Yo=304,Pn=1e3,jn=1001,fr=1002,tn=1003,Zo=1004;var ks=1005;var nn=1006,Cr=1007;var Bn=1008;var kn=1009,oh=1010,ch=1011,Pr=1012,$o=1013,ai=1014,Wn=1015,oi=1016,Qo=1017,ec=1018,zs=1020,lh=35902,hh=35899,uh=1021,dh=1022,Yn=1023,Fi=1026,Xi=1027,tc=1028,nc=1029,ms=1030,ic=1031;var sc=1033,Ca=33776,Pa=33777,Ia=33778,La=33779,rc=35840,ac=35841,oc=35842,cc=35843,lc=36196,hc=37492,uc=37496,dc=37488,fc=37489,Da=37490,pc=37491,mc=37808,gc=37809,bc=37810,xc=37811,vc=37812,_c=37813,yc=37814,Mc=37815,Sc=37816,wc=37817,Tc=37818,Ac=37819,Ec=37820,Rc=37821,Cc=36492,Pc=36494,Ic=36495,Lc=36283,Dc=36284,Fa=36285,Fc=36286;var Rs=2300,Cs=2301,yo=2302,Ol=2303,Bl=2400,kl=2401,zl=2402,Xd=2500;var fh=0,Na=1,Ir=2,jd=3200;var Nc=0,Kd=1,ji="",Dt="srgb",In="srgb-linear",sa="linear",It="srgb";var Mo=7680;var Jd=519,Yd=512,Zd=513,$d=514,ph=515,Qd=516,ef=517,mh=518,gh=519,bh=35044;var xh="300 es",Kn=2e3,pr=2001;function tm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function nm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tf(){let i=mr("canvas");return i.style.display="block",i}var Ou={},gr=null;function ra(...i){let e="THREE."+i.shift();gr?gr("log",e,...i):console.log(e,...i)}function nf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function je(...i){i=nf(i);let e="THREE."+i.shift();if(gr)gr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function it(...i){i=nf(i);let e="THREE."+i.shift();if(gr)gr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Es(...i){let e=i.join(" ");e in Ou||(Ou[e]=!0,je(...i))}function sf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var rf={[So]:So,[To]:Ro,[Ao]:Ao,[dr]:Eo,[wo]:wo,[Ro]:To,[Co]:Co,[Eo]:dr},fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bu=1234567,na=Math.PI/180,Ps=180/Math.PI;function xi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function Mt(i,e,t){return Math.max(e,Math.min(t,i))}function vh(i,e){return(i%e+e)%e}function im(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function sm(i,e,t){return i!==e?(t-i)/(e-i):0}function ia(i,e,t){return(1-t)*i+t*e}function rm(i,e,t,n){return ia(i,e,1-Math.exp(-t*n))}function am(i,e=1){return e-Math.abs(vh(i,e*2)-e)}function om(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function cm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function lm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function hm(i,e){return i+Math.random()*(e-i)}function um(i){return i*(.5-Math.random())}function dm(i){i!==void 0&&(Bu=i);let e=Bu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function fm(i){return i*na}function pm(i){return i*Ps}function mm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function gm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function _h(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bm(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*h,o*l);break;default:je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Uc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yh(i,e){if(e.constructor===Float32Array)return i;let t=Uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Mh(i,e){if(e.constructor===Float32Array)return i;let t=Uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var sn={DEG2RAD:na,RAD2DEG:Ps,generateUUID:xi,clamp:Mt,euclideanModulo:vh,mapLinear:im,inverseLerp:sm,lerp:ia,damp:rm,pingpong:am,smoothstep:om,smootherstep:cm,randInt:lm,randFloat:hm,randFloatSpread:um,seededRandom:dm,degToRad:fm,radToDeg:pm,isPowerOfTwo:mm,ceilPowerOfTwo:gm,floorPowerOfTwo:_h,setQuaternionFromProperEuler:bm,normalize:Mh,denormalize:yh},rt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(u!==_||c!==d||l!==f||h!==g){let m=c*d+l*f+h*g+u*_;m<0&&(d=-d,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let v=Math.acos(m),y=Math.sin(v);p=Math.sin(p*v)/y,o=Math.sin(o*v)/y,c=c*p+d*o,l=l*p+f*o,h=h*p+g*o,u=u*p+_*o}else{c=c*p+d*o,l=l*p+f*o,h=h*p+g*o,u=u*p+_*o;let v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ku.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ku.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dl.copy(this).projectOnVector(e),this.sub(dl)}reflect(e){return this.sub(dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dl=new G,ku=new en,at=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],v=s[1],y=s[4],x=s[7],M=s[2],w=s[5],b=s[8];return r[0]=a*_+o*v+c*M,r[3]=a*m+o*y+c*w,r[6]=a*p+o*x+c*b,r[1]=l*_+h*v+u*M,r[4]=l*m+h*y+u*w,r[7]=l*p+h*x+u*b,r[2]=d*_+f*v+g*M,r[5]=d*m+f*y+g*w,r[8]=d*p+f*x+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fl.makeScale(e,t)),this}rotate(e){return Es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fl.makeRotation(-e)),this}translate(e,t){return Es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fl=new at,zu=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gu=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xm(){let i={enabled:!0,workingColorSpace:In,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===It&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===It&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ji?sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[In]:{primaries:e,whitePoint:n,transfer:sa,toXYZ:zu,fromXYZ:Gu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:n,transfer:It,toXYZ:zu,fromXYZ:Gu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),i}var xt=xm();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zs,Po=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zs===void 0&&(Zs=mr("canvas")),Zs.width=e.width,Zs.height=e.height;let s=Zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=mr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Di(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Di(t[n]/255)*255):t[n]=Di(t[n]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vm=0,br=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=xi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(pl(s[a].image)):r.push(pl(s[a]))}else r=pl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function pl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Po.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var _m=0,ml=new G,ln=class i extends fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=jn,s=jn,r=nn,a=Bn,o=Yn,c=kn,l=i.DEFAULT_ANISOTROPY,h=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=xi(),this.name="",this.source=new br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ml).x}get height(){return this.source.getSize(ml).y}get depth(){return this.source.getSize(ml).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pn:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case fr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pn:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case fr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=ah;ln.DEFAULT_ANISOTROPY=1;var Ft=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(f+1)/2,M=(p+1)/2,w=(h+d)/4,b=(u+_)/4,S=(g+m)/4;return y>x&&y>M?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=b/n):x>M?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=S/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=b/r,s=S/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Io=class extends fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new br(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends Io{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},aa=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lo=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var We=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,u,d,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,f,g,_,m)}set(e,t,n,s,r,a,o,c,l,h,u,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/$s.setFromMatrixColumn(e,0).length(),r=1/$s.setFromMatrixColumn(e,1).length(),a=1/$s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,_=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-_*l,t[9]=-o*c,t[2]=_-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d+_*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=_+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d-_*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,_=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ym,e,Mm)}lookAt(e,t,n){let s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),ts.crossVectors(n,zn),ts.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),ts.crossVectors(n,zn)),ts.normalize(),Ja.crossVectors(zn,ts),s[0]=ts.x,s[4]=Ja.x,s[8]=zn.x,s[1]=ts.y,s[5]=Ja.y,s[9]=zn.y,s[2]=ts.z,s[6]=Ja.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],v=n[3],y=n[7],x=n[11],M=n[15],w=s[0],b=s[4],S=s[8],I=s[12],P=s[1],A=s[5],R=s[9],D=s[13],C=s[2],F=s[6],B=s[10],z=s[14],Q=s[3],X=s[7],O=s[11],N=s[15];return r[0]=a*w+o*P+c*C+l*Q,r[4]=a*b+o*A+c*F+l*X,r[8]=a*S+o*R+c*B+l*O,r[12]=a*I+o*D+c*z+l*N,r[1]=h*w+u*P+d*C+f*Q,r[5]=h*b+u*A+d*F+f*X,r[9]=h*S+u*R+d*B+f*O,r[13]=h*I+u*D+d*z+f*N,r[2]=g*w+_*P+m*C+p*Q,r[6]=g*b+_*A+m*F+p*X,r[10]=g*S+_*R+m*B+p*O,r[14]=g*I+_*D+m*z+p*N,r[3]=v*w+y*P+x*C+M*Q,r[7]=v*b+y*A+x*F+M*X,r[11]=v*S+y*R+x*B+M*O,r[15]=v*I+y*D+x*z+M*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],v=c*f-l*d,y=o*f-l*u,x=o*d-c*u,M=a*f-l*h,w=a*d-c*h,b=a*u-o*h;return t*(_*v-m*y+p*x)-n*(g*v-m*M+p*w)+s*(g*y-_*M+p*b)-r*(g*x-_*w+m*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],v=t*o-n*a,y=t*c-s*a,x=t*l-r*a,M=n*c-s*o,w=n*l-r*o,b=s*l-r*c,S=h*_-u*g,I=h*m-d*g,P=h*p-f*g,A=u*m-d*_,R=u*p-f*_,D=d*p-f*m,C=v*D-y*R+x*A+M*P-w*I+b*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/C;return e[0]=(o*D-c*R+l*A)*F,e[1]=(s*R-n*D-r*A)*F,e[2]=(_*b-m*w+p*M)*F,e[3]=(d*w-u*b-f*M)*F,e[4]=(c*P-a*D-l*I)*F,e[5]=(t*D-s*P+r*I)*F,e[6]=(m*x-g*b-p*y)*F,e[7]=(h*b-d*x+f*y)*F,e[8]=(a*R-o*P+l*S)*F,e[9]=(n*P-t*R-r*S)*F,e[10]=(g*w-_*x+p*v)*F,e[11]=(u*x-h*w-f*v)*F,e[12]=(o*I-a*A-c*S)*F,e[13]=(t*A-n*I+s*S)*F,e[14]=(_*y-g*M-m*v)*F,e[15]=(h*M-u*y+d*v)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,_=a*h,m=a*u,p=o*u,v=c*l,y=c*h,x=c*u,M=n.x,w=n.y,b=n.z;return s[0]=(1-(_+p))*M,s[1]=(f+x)*M,s[2]=(g-y)*M,s[3]=0,s[4]=(f-x)*w,s[5]=(1-(d+p))*w,s[6]=(m+v)*w,s[7]=0,s[8]=(g+y)*b,s[9]=(m-v)*b,s[10]=(1-(d+_))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=$s.set(s[0],s[1],s[2]).length(),o=$s.set(s[4],s[5],s[6]).length(),c=$s.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Qn.copy(this);let l=1/a,h=1/o,u=1/c;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,t.setFromRotationMatrix(Qn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Kn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,_;if(c)g=r/(a-r),_=a*r/(a-r);else if(o===Kn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===pr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Kn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,_;if(c)g=1/(a-r),_=a/(a-r);else if(o===Kn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===pr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$s=new G,Qn=new We,ym=new G(0,0,0),Mm=new G(1,1,1),ts=new G,Ja=new G,zn=new G,Vu=new We,Hu=new en,ii=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hu.setFromEuler(this),this.setFromQuaternion(Hu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sm=0,Wu=new G,Qs=new en,Ei=new We,Ya=new G,jr=new G,wm=new G,Tm=new en,qu=new G(1,0,0),Xu=new G(0,1,0),ju=new G(0,0,1),Ku={type:"added"},Am={type:"removed"},er={type:"childadded",child:null},gl={type:"childremoved",child:null},Ct=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new ii,n=new en,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new at}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(qu,e)}rotateY(e){return this.rotateOnAxis(Xu,e)}rotateZ(e){return this.rotateOnAxis(ju,e)}translateOnAxis(e,t){return Wu.copy(e).applyQuaternion(this.quaternion),this.position.add(Wu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qu,e)}translateY(e){return this.translateOnAxis(Xu,e)}translateZ(e){return this.translateOnAxis(ju,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ya.copy(e):Ya.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(jr,Ya,this.up):Ei.lookAt(Ya,jr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(Ei),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ku),er.child=e,this.dispatchEvent(er),er.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Am),gl.child=e,this.dispatchEvent(gl),gl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ku),er.child=e,this.dispatchEvent(er),er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,e,wm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,Tm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ct.DEFAULT_UP=new G(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tt=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},Em={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Em)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},Za={h:0,s:0,l:0};function bl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ee=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=vh(e,1),t=Mt(t,0,1),n=Mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=bl(a,r,e+1/3),this.g=bl(a,r,e),this.b=bl(a,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=Dt){function n(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let n=af[e.toLowerCase()];return n!==void 0?this.setHex(n,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return xt.workingToColorSpace(Tn.copy(this),e),Math.round(Mt(Tn.r*255,0,255))*65536+Math.round(Mt(Tn.g*255,0,255))*256+Math.round(Mt(Tn.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(Tn.copy(this),t);let n=Tn.r,s=Tn.g,r=Tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Dt){xt.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,n=Tn.g,s=Tn.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ns),this.setHSL(ns.h+e,ns.s+t,ns.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ns),e.getHSL(Za);let n=ia(ns.h,Za.h,t),s=ia(ns.s,Za.s,t),r=ia(ns.l,Za.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Ee;Ee.NAMES=af;var Is=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ei=new G,Ri=new G,xl=new G,Ci=new G,tr=new G,nr=new G,Ju=new G,vl=new G,_l=new G,yl=new G,Ml=new Ft,Sl=new Ft,wl=new Ft,os=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ei.subVectors(e,t),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ei.subVectors(s,t),Ri.subVectors(n,t),xl.subVectors(e,t);let a=ei.dot(ei),o=ei.dot(Ri),c=ei.dot(xl),l=Ri.dot(Ri),h=Ri.dot(xl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ci.x),c.addScaledVector(a,Ci.y),c.addScaledVector(o,Ci.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ml.setScalar(0),Sl.setScalar(0),wl.setScalar(0),Ml.fromBufferAttribute(e,t),Sl.fromBufferAttribute(e,n),wl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ml,r.x),a.addScaledVector(Sl,r.y),a.addScaledVector(wl,r.z),a}static isFrontFacing(e,t,n,s){return ei.subVectors(n,t),Ri.subVectors(e,t),ei.cross(Ri).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),ei.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;tr.subVectors(s,n),nr.subVectors(r,n),vl.subVectors(e,n);let c=tr.dot(vl),l=nr.dot(vl);if(c<=0&&l<=0)return t.copy(n);_l.subVectors(e,s);let h=tr.dot(_l),u=nr.dot(_l);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(tr,a);yl.subVectors(e,r);let f=tr.dot(yl),g=nr.dot(yl);if(g>=0&&f<=g)return t.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(nr,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ju.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Ju,o);let p=1/(m+_+d);return a=_*p,o=d*p,t.copy(n).addScaledVector(tr,a).addScaledVector(nr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_n=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$a.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$a.copy(n.boundingBox)),$a.applyMatrix4(e.matrixWorld),this.union($a)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Kr),Qa.subVectors(this.max,Kr),ir.subVectors(e.a,Kr),sr.subVectors(e.b,Kr),rr.subVectors(e.c,Kr),is.subVectors(sr,ir),ss.subVectors(rr,sr),Ss.subVectors(ir,rr);let t=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Ss.z,Ss.y,is.z,0,-is.x,ss.z,0,-ss.x,Ss.z,0,-Ss.x,-is.y,is.x,0,-ss.y,ss.x,0,-Ss.y,Ss.x,0];return!Tl(t,ir,sr,rr,Qa)||(t=[1,0,0,0,1,0,0,0,1],!Tl(t,ir,sr,rr,Qa))?!1:(eo.crossVectors(is,ss),t=[eo.x,eo.y,eo.z],Tl(t,ir,sr,rr,Qa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pi=[new G,new G,new G,new G,new G,new G,new G,new G],ti=new G,$a=new _n,ir=new G,sr=new G,rr=new G,is=new G,ss=new G,Ss=new G,Kr=new G,Qa=new G,eo=new G,ws=new G;function Tl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ws.fromArray(i,r);let o=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),c=e.dot(ws),l=t.dot(ws),h=n.dot(ws);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var an=new G,to=new rt,Rm=0,on=class extends fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bh,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=e!==void 0?Uc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXY(t,to.x,to.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mh(e,this.array)}};var oa=class extends on{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ca=class extends on{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Se=class extends on{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cm=new _n,Jr=new G,Al=new G,Fn=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jr.subVectors(e,this.center);let t=Jr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Jr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Al.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jr.copy(e.center).add(Al)),this.expandByPoint(Jr.copy(e.center).sub(Al))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pm=0,Xn=new We,El=new Ct,ar=new G,Gn=new _n,Yr=new _n,bn=new G,Ze=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tm(e)?ca:oa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return El.lookAt(e),El.updateMatrix(),this.applyMatrix4(El.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Se(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Yr.setFromBufferAttribute(o),this.morphTargetsRelative?(bn.addVectors(Gn.min,Yr.min),Gn.expandByPoint(bn),bn.addVectors(Gn.max,Yr.max),Gn.expandByPoint(bn)):(Gn.expandByPoint(Yr.min),Gn.expandByPoint(Yr.max))}Gn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)bn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(bn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)bn.fromBufferAttribute(o,l),c&&(ar.fromBufferAttribute(e,l),bn.add(ar)),s=Math.max(s,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new on(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new G,c[I]=new G;let h=new G,u=new G,d=new G,f=new rt,g=new rt,_=new rt,m=new G,p=new G;function v(I,P,A){l[I]=l[P]=l[A]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,A),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,P),_.fromBufferAttribute(r,A),u.sub(h),d.sub(h),g.sub(f),_.sub(f);let R=1/(g.x*_.y-_.x*g.y);isFinite(R)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(R),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(R),o[I].add(m),o[P].add(m),o[A].add(m),c[I].add(p),c[P].add(p),c[A].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,P=y.length;I<P;++I){let A=y[I],R=A.start,D=A.count;for(let C=R,F=R+D;C<F;C+=3)v(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let x=new G,M=new G,w=new G,b=new G;function S(I){w.fromBufferAttribute(s,I),b.copy(w);let P=o[I];x.copy(P),x.sub(w.multiplyScalar(w.dot(P))).normalize(),M.crossVectors(b,P);let R=M.dot(c[I])<0?-1:1;a.setXYZW(I,x.x,x.y,x.z,R)}for(let I=0,P=n.count;I<P;++I)l[I]&&S(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new G,r=new G,a=new G,o=new G,c=new G,l=new G,h=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bn.fromBufferAttribute(e,t),bn.normalize(),e.setXYZ(t,bn.x,bn.y,bn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new on(d,h,u)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_r=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bh,this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Yu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Yu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Yu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=xi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Cn=new G,yr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Uc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new on(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mh(e,this.data.array)}},Rl=new G,Im=new G,Lm=new at,ni=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Rl.subVectors(n,t).cross(Im.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Rl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lm.getNormalMatrix(e),s=this.coplanarPoint(Rl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Dm=0,Nn=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=xi(),this.name="",this.type="Material",this.blending=ps,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ra,this.blendDst=Er,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mo,this.stencilZFail=Mo,this.stencilZPass=Mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ni().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ii=new G,Cl=new G,no=new G,io=new G,cs=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Cl.copy(e).add(t).multiplyScalar(.5),no.copy(t).sub(e).normalize(),io.copy(this.origin).sub(Cl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(no),o=io.dot(this.direction),c=-io.dot(no),l=io.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Cl).addScaledVector(no,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ii.subVectors(e.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,_=t.y-a.y,m=t.z-a.z,p=n.x-a.x,v=n.y-a.y,y=n.z-a.z,x=Math.abs(c),M=Math.abs(l),w=Math.abs(h),b,S,I,P,A,R,D,C,F,B,z,Q;if(x>=M&&x>=w?(I=c,R=u,F=g,Q=p,c>=0?(b=l,S=h,P=d,A=f,D=_,C=m,B=v,z=y):(b=h,S=l,P=f,A=d,D=m,C=_,B=y,z=v)):M>=w?(I=l,R=d,F=_,Q=v,l>=0?(b=h,S=c,P=f,A=u,D=m,C=g,B=y,z=p):(b=c,S=h,P=u,A=f,D=g,C=m,B=p,z=y)):(I=h,R=f,F=m,Q=y,h>=0?(b=c,S=l,P=u,A=d,D=g,C=_,B=p,z=v):(b=l,S=c,P=d,A=u,D=_,C=g,B=v,z=p)),I===0)return null;let X=b/I,O=S/I,N=1/I,q=P-X*R,j=A-O*R,k=D-X*F,W=C-O*F,Y=B-X*Q,oe=z-O*Q,J=Y*W-oe*k,ce=q*oe-j*Y,Ie=k*j-W*q;if(s){if(J<0||ce<0||Ie<0)return null}else if((J<0||ce<0||Ie<0)&&(J>0||ce>0||Ie>0))return null;let ye=J+ce+Ie;if(ye===0)return null;let ve=N*(J*R+ce*F+Ie*Q);return(ye>0?ve<0:ve>0)?null:this.at(ve/ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=$l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zu=new We,Ts=new cs,so=new Fn,$u=new G,ro=new G,ao=new G,oo=new G,Pl=new G,co=new G,Qu=new G,lo=new G,Ue=class extends Ct{constructor(e=new Ze,t=new yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){co.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Pl.fromBufferAttribute(u,e),a?co.addScaledVector(Pl,h):co.addScaledVector(Pl.sub(t),h))}t.add(co)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(r),Ts.copy(e.ray).recast(e.near),!(so.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(so,$u)===null||Ts.origin.distanceToSquared($u)>(e.far-e.near)**2))&&(Zu.copy(r).invert(),Ts.copy(e.ray).applyMatrix4(Zu),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,M=y;x<M;x+=3){let w=o.getX(x),b=o.getX(x+1),S=o.getX(x+2);s=ho(this,p,e,n,l,h,u,w,b,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let v=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);s=ho(this,a,e,n,l,h,u,v,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,M=y;x<M;x+=3){let w=x,b=x+1,S=x+2;s=ho(this,p,e,n,l,h,u,w,b,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let v=m,y=m+1,x=m+2;s=ho(this,a,e,n,l,h,u,v,y,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Fm(i,e,t,n,s,r,a,o){let c;if(e.side===qt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Jn,o),c===null)return null;lo.copy(o),lo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(lo);return l<t.near||l>t.far?null:{distance:l,point:lo.clone(),object:i}}function ho(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,ro),i.getVertexPosition(c,ao),i.getVertexPosition(l,oo);let h=Fm(i,e,t,n,ro,ao,oo,Qu);if(h){let u=new G;os.getBarycoord(Qu,ro,ao,oo,u),s&&(h.uv=os.getInterpolatedAttribute(s,o,c,l,u,new rt)),r&&(h.uv1=os.getInterpolatedAttribute(r,o,c,l,u,new rt)),a&&(h.normal=os.getInterpolatedAttribute(a,o,c,l,u,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new G,materialIndex:0};os.getNormal(ro,ao,oo,d.normal),h.face=d,h.barycoord=u}return h}var Zr=new Ft,ed=new Ft,td=new Ft,Nm=new Ft,nd=new We,uo=new G,Il=new Fn,id=new We,Ll=new cs,la=class extends Ue{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ul,this.bindMatrix=new We,this.bindMatrixInverse=new We,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new _n),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,uo),this.boundingBox.expandByPoint(uo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,uo),this.boundingSphere.expandByPoint(uo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Il.copy(this.boundingSphere),Il.applyMatrix4(s),e.ray.intersectsSphere(Il)!==!1&&(id.copy(s).invert(),Ll.copy(e.ray).applyMatrix4(id),!(this.boundingBox!==null&&Ll.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ll)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ft,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ul?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qd?this.bindMatrixInverse.copy(this.bindMatrix).invert():je("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;ed.fromBufferAttribute(s.attributes.skinIndex,e),td.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Zr.copy(t),t.set(0,0,0,0)):(Zr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Zr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=td.getComponent(r);if(a!==0){let o=ed.getComponent(r);nd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Nm.copy(Zr).applyMatrix4(nd),a)}}return t.isVector4&&(t.w=Zr.w),t.applyMatrix4(this.bindMatrixInverse)}},Mr=class extends Ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},ls=class extends ln{constructor(e=null,t=1,n=1,s,r,a,o,c,l=tn,h=tn,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sd=new We,Um=new We,ha=class i{constructor(e=[],t=[]){this.uuid=xi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){je("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new We)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new We;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Um;sd.multiplyMatrices(o,t[r]),sd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ls(t,e,e,Yn,Wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(je("Skeleton: No bone found with UUID:",r),a=new Mr),this.bones.push(a),this.boneInverses.push(new We().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},si=class extends on{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},or=new We,rd=new We,fo=[],ad=new _n,Om=new We,$r=new Ue,Qr=new Fn,Un=class extends Ue{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Om)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,or),ad.copy(e.boundingBox).applyMatrix4(or),this.boundingBox.union(ad)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,or),Qr.copy(e.boundingSphere).applyMatrix4(or),this.boundingSphere.union(Qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(n),e.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,or),rd.multiplyMatrices(n,or),$r.matrixWorld=rd,$r.raycast(e,fo);for(let a=0,o=fo.length;a<o;a++){let c=fo[a];c.instanceId=r,c.object=this,t.push(c)}fo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ls(new Float32Array(s*this.count),s,this.count,tc,Wn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},As=new Fn,Bm=new rt(.5,.5),po=new G,hs=class{constructor(e=new ni,t=new ni,n=new ni,s=new ni,r=new ni,a=new ni){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],v=r[12],y=r[13],x=r[14],M=r[15];if(s[0].setComponents(l-a,f-h,p-g,M-v).normalize(),s[1].setComponents(l+a,f+h,p+g,M+v).normalize(),s[2].setComponents(l+o,f+u,p+_,M+y).normalize(),s[3].setComponents(l-o,f-u,p-_,M-y).normalize(),n)s[4].setComponents(c,d,m,x).normalize(),s[5].setComponents(l-c,f-d,p-m,M-x).normalize();else if(s[4].setComponents(l-c,f-d,p-m,M-x).normalize(),t===Kn)s[5].setComponents(l+c,f+d,p+m,M+x).normalize();else if(t===pr)s[5].setComponents(c,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(e){As.center.set(0,0,0);let t=Bm.distanceTo(e.center);return As.radius=.7071067811865476+t,As.applyMatrix4(e.matrixWorld),this.intersectsSphere(As)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(po.x=s.normal.x>0?e.max.x:e.min.x,po.y=s.normal.y>0?e.max.y:e.min.y,po.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(po)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},od=new We,Do=class i{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];od.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new hs),n[s].setFromProjectionMatrix(od,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new hs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var us=class extends Nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Fo=new G,No=new G,cd=new We,ea=new cs,mo=new Fn,Dl=new G,ld=new G,Ni=class extends Ct{constructor(e=new Ze,t=new us){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Fo.fromBufferAttribute(t,s-1),No.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Fo.distanceTo(No);e.setAttribute("lineDistance",new Se(n,1))}else je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(s),mo.radius+=r,e.ray.intersectsSphere(mo)===!1)return;cd.copy(s).invert(),ea.copy(e.ray).applyMatrix4(cd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){let p=h.getX(_),v=h.getX(_+1),y=go(this,e,ea,c,p,v,_);y&&t.push(y)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(f),p=go(this,e,ea,c,_,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){let p=go(this,e,ea,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=go(this,e,ea,c,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function go(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Fo.fromBufferAttribute(o,s),No.fromBufferAttribute(o,r),t.distanceSqToSegment(Fo,No,Dl,ld)>n)return;Dl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Dl);if(!(l<e.near||l>e.far))return{distance:l,point:ld.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var hd=new G,ud=new G,ua=class extends Ni{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)hd.fromBufferAttribute(t,s),ud.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hd.distanceTo(ud);e.setAttribute("lineDistance",new Se(n,1))}else je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},da=class extends Ni{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},pi=class extends Nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dd=new We,Gl=new cs,bo=new Fn,xo=new G,Hn=class extends Ct{constructor(e=new Ze,t=new pi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(s),bo.radius+=r,e.ray.intersectsSphere(bo)===!1)return;dd.copy(s).invert(),Gl.copy(e.ray).applyMatrix4(dd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,_=f;g<_;g++){let m=l.getX(g);xo.fromBufferAttribute(u,m),fd(xo,m,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,_=f;g<_;g++)xo.fromBufferAttribute(u,g),fd(xo,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fd(i,e,t,n,s,r,a){let o=Gl.distanceSqToPoint(i);if(o<t){let c=new G;Gl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var fa=class extends ln{constructor(e=[],t=Bs,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hn=class extends ln{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ui=class extends ln{constructor(e,t,n=ai,s,r,a,o=tn,c=tn,l,h=Fi,u=1){if(h!==Fi&&h!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pa=class extends Ui{constructor(e,t=ai,n=Bs,s,r,a=tn,o=tn,c,l=Fi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ma=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yn=class i extends Ze{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(u,2));function g(_,m,p,v,y,x,M,w,b,S,I){let P=x/b,A=M/S,R=x/2,D=M/2,C=w/2,F=b+1,B=S+1,z=0,Q=0,X=new G;for(let O=0;O<B;O++){let N=O*A-D;for(let q=0;q<F;q++){let j=q*P-R;X[_]=j*v,X[m]=N*y,X[p]=C,l.push(X.x,X.y,X.z),X[_]=0,X[m]=0,X[p]=w>0?1:-1,h.push(X.x,X.y,X.z),u.push(q/b),u.push(1-O/S),z+=1}}for(let O=0;O<S;O++)for(let N=0;N<b;N++){let q=d+N+F*O,j=d+N+F*(O+1),k=d+(N+1)+F*(O+1),W=d+(N+1)+F*O;c.push(q,j,W),c.push(j,k,W),Q+=6}o.addGroup(f,Q,I),f+=Q,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ga=class i extends Ze{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new G,h=new rt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(o,3)),this.setAttribute("uv",new Se(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Yt=class i extends Ze{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=n/2,p=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Se(u,3)),this.setAttribute("normal",new Se(d,3)),this.setAttribute("uv",new Se(f,2));function v(){let x=new G,M=new G,w=0,b=(t-e)/n;for(let S=0;S<=r;S++){let I=[],P=S/r,A=P*(t-e)+e;for(let R=0;R<=s;R++){let D=R/s,C=D*c+o,F=Math.sin(C),B=Math.cos(C);M.x=A*F,M.y=-P*n+m,M.z=A*B,u.push(M.x,M.y,M.z),x.set(F,b,B).normalize(),d.push(x.x,x.y,x.z),f.push(D,1-P),I.push(g++)}_.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let P=_[I][S],A=_[I+1][S],R=_[I+1][S+1],D=_[I][S+1];(e>0||I!==0)&&(h.push(P,A,D),w+=3),(t>0||I!==r-1)&&(h.push(A,R,D),w+=3)}l.addGroup(p,w,0),p+=w}function y(x){let M=g,w=new rt,b=new G,S=0,I=x===!0?e:t,P=x===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,m*P,0),d.push(0,P,0),f.push(.5,.5),g++;let A=g;for(let R=0;R<=s;R++){let C=R/s*c+o,F=Math.cos(C),B=Math.sin(C);b.x=I*B,b.y=m*P,b.z=I*F,u.push(b.x,b.y,b.z),d.push(0,P,0),w.x=F*.5+.5,w.y=B*.5*P+.5,f.push(w.x,w.y),g++}for(let R=0;R<s;R++){let D=M+R,C=A+R;x===!0?h.push(C,C+1,D):h.push(C+1,C,D),S+=3}l.addGroup(p,S,x===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ba=class i extends Yt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xa=class i extends Ze{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Se(r,3)),this.setAttribute("normal",new Se(r.slice(),3)),this.setAttribute("uv",new Se(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new G,x=new G,M=new G;for(let w=0;w<t.length;w+=3)f(t[w+0],y),f(t[w+1],x),f(t[w+2],M),c(y,x,M,v)}function c(v,y,x,M){let w=M+1,b=[];for(let S=0;S<=w;S++){b[S]=[];let I=v.clone().lerp(x,S/w),P=y.clone().lerp(x,S/w),A=w-S;for(let R=0;R<=A;R++)R===0&&S===w?b[S][R]=I:b[S][R]=I.clone().lerp(P,R/A)}for(let S=0;S<w;S++)for(let I=0;I<2*(w-S)-1;I++){let P=Math.floor(I/2);I%2===0?(d(b[S][P+1]),d(b[S+1][P]),d(b[S][P])):(d(b[S][P+1]),d(b[S+1][P+1]),d(b[S+1][P]))}}function l(v){let y=new G;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(v),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){let v=new G;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let x=m(v)/2/Math.PI+.5,M=p(v)/Math.PI+.5;a.push(x,1-M)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){let y=a[v+0],x=a[v+2],M=a[v+4],w=Math.max(y,x,M),b=Math.min(y,x,M);w>.9&&b<.1&&(y<.2&&(a[v+0]+=1),x<.2&&(a[v+2]+=1),M<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,y){let x=v*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function g(){let v=new G,y=new G,x=new G,M=new G,w=new rt,b=new rt,S=new rt;for(let I=0,P=0;I<r.length;I+=9,P+=6){v.set(r[I+0],r[I+1],r[I+2]),y.set(r[I+3],r[I+4],r[I+5]),x.set(r[I+6],r[I+7],r[I+8]),w.set(a[P+0],a[P+1]),b.set(a[P+2],a[P+3]),S.set(a[P+4],a[P+5]),M.copy(v).add(y).add(x).divideScalar(3);let A=m(M);_(w,P+0,v,A),_(b,P+2,y,A),_(S,P+4,x,A)}}function _(v,y,x,M){M<0&&v.x===1&&(a[y]=v.x-1),x.x===0&&x.z===0&&(a[y]=M/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ds=class i extends xa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ls=class i extends xa{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Zt=class i extends Ze{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let v=p*d-a;for(let y=0;y<l;y++){let x=y*u-r;g.push(x,-v,0),_.push(0,0,1),m.push(y/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){let y=v+l*p,x=v+l*(p+1),M=v+1+l*(p+1),w=v+1+l*p;f.push(y,x,w),f.push(x,M,w)}this.setIndex(f),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(_,3)),this.setAttribute("uv",new Se(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Oi=class i extends Ze{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new G,g=new rt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let m=_*(n+1);for(let p=0;p<n;p++){let v=p+m,y=v,x=v+n+1,M=v+n+2,w=v+1;o.push(y,x,w),o.push(x,M,w)}}this.setIndex(o),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Wt=class i extends Ze{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new G,d=new G,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let v=[],y=p/n,x=a+y*o,M=e*Math.cos(x),w=Math.sqrt(e*e-M*M),b=0;p===0&&a===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let S=0;S<=t;S++){let I=S/t,P=s+I*r;u.x=-w*Math.cos(P),u.y=M,u.z=w*Math.sin(P),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(I+b,1-y),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let y=h[p][v+1],x=h[p][v],M=h[p+1][v],w=h[p+1][v+1];(p!==0||a>0)&&f.push(y,x,w),(p!==n-1||c<Math.PI)&&f.push(x,M,w)}this.setIndex(f),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(_,3)),this.setAttribute("uv",new Se(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Gs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(pd(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(pd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function An(i){let e={};for(let t=0;t<i.length;t++){let n=Gs(i[t]);for(let s in n)e[s]=n[s]}return e}function pd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function km(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Sh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var of={clone:Gs,merge:An},zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ht=class extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zm,this.fragmentShader=Gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gs(e.uniforms),this.uniformsGroups=km(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new at().fromArray(s.value);break;case"m4":this.uniforms[n].value=new We().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Uo=class extends ht{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Nt=class extends Nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nc,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ln=class extends Nt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Es('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Es('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Oo=class extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bo=class extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function as(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ta(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Vm(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function md(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Hm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var mi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ko=class extends mi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bl,endingEnd:Bl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case kl:r=e,o=2*t-n;break;case zl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case kl:a=e,c=2*n-t;break;case zl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,v=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*_+.5*g,x=f*m-f*_;for(let M=0;M!==o;++M)r[M]=p*a[h+M]+v*a[l+M]+y*a[c+M]+x*a[u+M];return r}},zo=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Go=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vo=class extends mi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),_=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*_+a[c+m]*g;return r}let d=o*2,f=e-1;for(let g=0;g!==o;++g){let _=a[l+g],m=a[c+g],p=f*d+g*2,v=u[p],y=u[p+1],x=e*d+g*2,M=h[x],w=h[x+1],b=qm(n,t,v,M,s);r[g]=cf(b,_,y,w,m)}return r}};function cf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Wm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function qm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=cf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Wm(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var On=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=as(t,this.TimeBufferType),this.values=as(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:as(e.times,Array),values:as(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ta(e.settings)&&(n.settings={inTangents:as(e.settings.inTangents,Array),outTangents:as(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Rs:t=this.InterpolantFactoryMethodDiscrete;break;case Cs:t=this.InterpolantFactoryMethodLinear;break;case yo:t=this.InterpolantFactoryMethodSmooth;break;case Ol:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rs;case this.InterpolantFactoryMethodLinear:return Cs;case this.InterpolantFactoryMethodSmooth:return yo;case this.InterpolantFactoryMethodBezier:return Ol}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ta(this.settings)&&(gd(this.settings.inTangents,e),gd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ta(this.settings)&&(bd(this.settings.inTangents,e),bd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){it("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){it("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&nm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){it("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ta(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function bd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Cs;var Bi=class extends On{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Rs;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};va.prototype.ValueTypeName="color";var ki=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};ki.prototype.ValueTypeName="number";var Ho=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)en.slerpFlat(r,0,a,l-o,a,l,c);return r}},zi=class extends On{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ho(this.times,this.values,this.getValueSize(),e)}};zi.prototype.ValueTypeName="quaternion";zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends On{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Rs;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};fs.prototype.ValueTypeName="vector";var _a=class{constructor(e="",t=-1,n=[],s=Xd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=xi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(jm(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(On.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Vm(c);c=md(c,1,h),l=md(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new ki(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Xm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ki;case"vector":case"vector2":case"vector3":case"vector4":return fs;case"color":return va;case"quaternion":return zi;case"bool":case"boolean":return Bi;case"string":return Gi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function jm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Xm(i.type);if(i.times===void 0){let n=[],s=[];Hm(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ta(i.settings)&&(t.settings={inTangents:as(i.settings.inTangents,Float32Array),outTangents:as(i.settings.outTangents,Float32Array)}),t}var di={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(xd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!xd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function xd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Wo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lf=new Wo,gi=class{constructor(e){this.manager=e!==void 0?e:lf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};gi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Li={},Vl=class extends Error{constructor(e,t){super(e),this.response=t}},Sr=class extends gi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=di.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Li[e]!==void 0){Li[e].push({onLoad:t,onProgress:n,onError:s});return}Li[e]=[],Li[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&je("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Li[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,_=0,m=new ReadableStream({start(p){v();function v(){u.read().then(({done:y,value:x})=>{if(y)p.close();else{_+=x.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let w=0,b=h.length;w<b;w++){let S=h[w];S.onProgress&&S.onProgress(M)}p.enqueue(x),v()}},y=>{p.error(y)})}}});return new Response(m)}else throw new Vl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{di.add(`file:${e}`,l);let h=Li[e];delete Li[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Li[e];if(h===void 0)throw this.manager.itemError(e),l;delete Li[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var cr=new WeakMap,qo=class extends gi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=di.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=cr.get(a);u===void 0&&(u=[],cr.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=mr("img");function c(){h(),t&&t(this);let u=cr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}cr.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),di.remove(`image:${e}`);let d=cr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}cr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),di.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Vi=class extends gi{constructor(e){super(e)}load(e,t,n,s){let r=new ln,a=new qo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ds=class extends Ct{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Hi=class extends Ds{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Fl=new We,vd=new G,_d=new G,wr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hs,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;vd.setFromMatrixPosition(e.matrixWorld),t.position.copy(vd),_d.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_d),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Fl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Fl,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===pr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Fl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vo=new G,_o=new en,ui=new G,ya=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vo,_o,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,_o,ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(vo,_o,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vo,_o,ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},rs=new G,yd=new rt,Md=new rt,cn=class extends ya{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,yd,Md),t.subVectors(Md,yd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(na*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hl=class extends wr{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ps*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ma=class extends Ds{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Hl}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Wl=class extends wr{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}},Fs=class extends Ds{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Wl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ns=class extends ya{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ql=class extends wr{constructor(){super(new Ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ri=class extends Ds{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new ql}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Wi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Sa=class extends Ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Nl=new WeakMap,wa=class extends gi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&je("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&je("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=di.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Nl.has(a)===!0?(s&&s(Nl.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return di.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Nl.set(c,l),di.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});di.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var lr=-90,hr=1,Tr=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(lr,hr,e,t);s.layers=this.layers,this.add(s);let r=new cn(lr,hr,e,t);r.layers=this.layers,this.add(r);let a=new cn(lr,hr,e,t);a.layers=this.layers,this.add(a);let o=new cn(lr,hr,e,t);o.layers=this.layers,this.add(o);let c=new cn(lr,hr,e,t);c.layers=this.layers,this.add(c);let l=new cn(lr,hr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Xo=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var wh="\\[\\]\\.:\\/",Km=new RegExp("["+wh+"]","g"),Th="[^"+wh+"]",Jm="[^"+wh.replace("\\.","")+"]",Ym=/((?:WC+[\/:])*)/.source.replace("WC",Th),Zm=/(WCOD+)?/.source.replace("WCOD",Jm),$m=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Th),Qm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Th),eg=new RegExp("^"+Ym+Zm+$m+Qm+"$"),tg=["material","materials","bones","map"],Xl=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Km,"")}static parseTrackName(e){let t=eg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;it("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Xl;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q_=new Float32Array(1);var Sd=new We,Ta=class{constructor(e,t,n=0,s=1/0){this.ray=new cs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):it("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sd),this}intersectObject(e,t=!0,n=[]){return jl(e,this,n,t),n.sort(wd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)jl(e[s],this,n,t);return n.sort(wd),n}};function wd(i,e){return i.distance-e.distance}function jl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)jl(r[a],e,t,!0)}}var Kl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Ah(i,e,t,n){let s=ng(n);switch(t){case uh:return i*e;case tc:return i*e/s.components*s.byteLength;case nc:return i*e/s.components*s.byteLength;case ms:return i*e*2/s.components*s.byteLength;case ic:return i*e*2/s.components*s.byteLength;case dh:return i*e*3/s.components*s.byteLength;case Yn:return i*e*4/s.components*s.byteLength;case sc:return i*e*4/s.components*s.byteLength;case Ca:case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ia:case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ac:case cc:return Math.max(i,16)*Math.max(e,8)/4;case rc:case oc:return Math.max(i,8)*Math.max(e,8)/2;case lc:case hc:case dc:case fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case uc:case Da:case pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case bc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case _c:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case yc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case wc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Rc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Cc:case Pc:case Ic:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Lc:case Dc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Fa:case Fc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ng(i){switch(i){case kn:case oh:return{byteLength:1,components:1};case Pr:case ch:case oi:return{byteLength:2,components:1};case Qo:case ec:return{byteLength:2,components:4};case ai:case $o:case Wn:return{byteLength:4,components:1};case lh:case hh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function If(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function sg(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var rg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ag=`#ifdef USE_ALPHAHASH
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
#endif`,og=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ug=`#ifdef USE_AOMAP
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
#endif`,dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fg=`#ifdef USE_BATCHING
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
#endif`,pg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xg=`#ifdef USE_IRIDESCENCE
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
#endif`,vg=`#ifdef USE_BUMPMAP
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
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Rg=`#define PI 3.141592653589793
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
} // validated`,Cg=`vec3 transformedNormal = objectNormal;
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
#endif`,Pg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ng=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qg=`#ifdef USE_GRADIENTMAP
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
}`,Xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t0=`PhysicalMaterial material;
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
#endif`,n0=`uniform sampler2D dfgLUT;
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
}`,i0=`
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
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
#endif`,r0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,o0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,u0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p0=`#if defined( USE_POINTS_UV )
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
#endif`,m0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x0=`#if defined( USE_MORPHCOLORS )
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
#endif`,v0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_0=`#ifdef USE_MORPHTARGETS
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
#endif`,y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,w0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,E0=`#ifdef USE_NORMALMAP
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
#endif`,R0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,C0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H0=`float getShadowMask() {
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
}`,W0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q0=`#ifdef USE_SKINNING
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
#endif`,X0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,K0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$0=`#ifdef USE_TRANSMISSION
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
#endif`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,eb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ib=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rb=`uniform sampler2D t2D;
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
}`,ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ob=`uniform float backgroundBlurriness;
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
}`,cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hb=`#include <common>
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
}`,ub=`#if DEPTH_PACKING == 3200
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
}`,db=`#define DISTANCE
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
}`,fb=`#define DISTANCE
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
}`,pb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gb=`uniform float scale;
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
}`,bb=`uniform vec3 diffuse;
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
}`,xb=`#include <common>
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
}`,vb=`uniform vec3 diffuse;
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
}`,_b=`#define LAMBERT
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
}`,yb=`#define LAMBERT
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
}`,Mb=`#define MATCAP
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
}`,Sb=`#define MATCAP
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
}`,wb=`#define NORMAL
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
}`,Tb=`#define NORMAL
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
}`,Ab=`#define PHONG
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
}`,Eb=`#define PHONG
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
}`,Rb=`#define STANDARD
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
}`,Cb=`#define STANDARD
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
}`,Pb=`#define TOON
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
}`,Ib=`#define TOON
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
}`,Lb=`uniform float size;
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
}`,Db=`uniform vec3 diffuse;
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
}`,Fb=`#include <common>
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
}`,Nb=`uniform vec3 color;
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
}`,Ub=`uniform float rotation;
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
}`,Ob=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:rg,alphahash_pars_fragment:ag,alphamap_fragment:og,alphamap_pars_fragment:cg,alphatest_fragment:lg,alphatest_pars_fragment:hg,aomap_fragment:ug,aomap_pars_fragment:dg,batching_pars_vertex:fg,batching_vertex:pg,begin_vertex:mg,beginnormal_vertex:gg,bsdfs:bg,iridescence_fragment:xg,bumpmap_pars_fragment:vg,clipping_planes_fragment:_g,clipping_planes_pars_fragment:yg,clipping_planes_pars_vertex:Mg,clipping_planes_vertex:Sg,color_fragment:wg,color_pars_fragment:Tg,color_pars_vertex:Ag,color_vertex:Eg,common:Rg,defaultnormal_vertex:Cg,displacementmap_pars_vertex:Pg,displacementmap_vertex:Ig,emissivemap_fragment:Lg,emissivemap_pars_fragment:Dg,colorspace_fragment:Fg,colorspace_pars_fragment:Ng,envmap_fragment:Ug,envmap_common_pars_fragment:Og,envmap_pars_fragment:Bg,envmap_pars_vertex:kg,envmap_physical_pars_fragment:Yg,envmap_vertex:zg,fog_vertex:Gg,fog_pars_vertex:Vg,fog_fragment:Hg,fog_pars_fragment:Wg,gradientmap_pars_fragment:qg,lightmap_pars_fragment:Xg,lights_lambert_fragment:jg,lights_lambert_pars_fragment:Kg,lights_pars_begin:Jg,lights_toon_fragment:Zg,lights_toon_pars_fragment:$g,lights_phong_fragment:Qg,lights_phong_pars_fragment:e0,lights_physical_fragment:t0,lights_physical_pars_fragment:n0,lights_fragment_begin:i0,lights_fragment_maps:s0,lights_fragment_end:r0,lightprobes_pars_fragment:a0,logdepthbuf_fragment:o0,logdepthbuf_pars_fragment:c0,logdepthbuf_pars_vertex:l0,logdepthbuf_vertex:h0,map_fragment:u0,map_pars_fragment:d0,map_particle_fragment:f0,map_particle_pars_fragment:p0,metalnessmap_fragment:m0,metalnessmap_pars_fragment:g0,morphinstance_vertex:b0,morphcolor_vertex:x0,morphnormal_vertex:v0,morphtarget_pars_vertex:_0,morphtarget_vertex:y0,normal_fragment_begin:M0,normal_fragment_maps:S0,normal_pars_fragment:w0,normal_pars_vertex:T0,normal_vertex:A0,normalmap_pars_fragment:E0,clearcoat_normal_fragment_begin:R0,clearcoat_normal_fragment_maps:C0,clearcoat_pars_fragment:P0,iridescence_pars_fragment:I0,opaque_fragment:L0,packing:D0,premultiplied_alpha_fragment:F0,project_vertex:N0,dithering_fragment:U0,dithering_pars_fragment:O0,roughnessmap_fragment:B0,roughnessmap_pars_fragment:k0,shadowmap_pars_fragment:z0,shadowmap_pars_vertex:G0,shadowmap_vertex:V0,shadowmask_pars_fragment:H0,skinbase_vertex:W0,skinning_pars_vertex:q0,skinning_vertex:X0,skinnormal_vertex:j0,specularmap_fragment:K0,specularmap_pars_fragment:J0,tonemapping_fragment:Y0,tonemapping_pars_fragment:Z0,transmission_fragment:$0,transmission_pars_fragment:Q0,uv_pars_fragment:eb,uv_pars_vertex:tb,uv_vertex:nb,worldpos_vertex:ib,background_vert:sb,background_frag:rb,backgroundCube_vert:ab,backgroundCube_frag:ob,cube_vert:cb,cube_frag:lb,depth_vert:hb,depth_frag:ub,distance_vert:db,distance_frag:fb,equirect_vert:pb,equirect_frag:mb,linedashed_vert:gb,linedashed_frag:bb,meshbasic_vert:xb,meshbasic_frag:vb,meshlambert_vert:_b,meshlambert_frag:yb,meshmatcap_vert:Mb,meshmatcap_frag:Sb,meshnormal_vert:wb,meshnormal_frag:Tb,meshphong_vert:Ab,meshphong_frag:Eb,meshphysical_vert:Rb,meshphysical_frag:Cb,meshtoon_vert:Pb,meshtoon_frag:Ib,points_vert:Lb,points_frag:Db,shadow_vert:Fb,shadow_frag:Nb,sprite_vert:Ub,sprite_frag:Ob},Re={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},_i={basic:{uniforms:An([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:An([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:An([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:An([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:An([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ee(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:An([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:An([Re.points,Re.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:An([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:An([Re.common,Re.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:An([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:An([Re.sprite,Re.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:An([Re.common,Re.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:An([Re.lights,Re.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};_i.physical={uniforms:An([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var Oc={r:0,b:0,g:0},Bb=new We,Lf=new at;Lf.set(-1,0,0,0,1,0,0,0,1);function kb(i,e,t,n,s,r){let a=new Ee(0),o=s===!0?0:1,c,l,h=null,u=0,d=null;function f(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){let x=v.backgroundBlurriness>0;y=e.get(y,x)}return y}function g(v){let y=!1,x=f(v);x===null?m(a,o):x&&x.isColor&&(m(x,1),y=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,y){let x=f(y);x&&x.isCubeTexture?(l===void 0&&(l=new Ue(new yn(1,1,1),new ht({name:"BackgroundCubeMaterial",uniforms:Gs(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Bb.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Lf),l.material.toneMapped=xt.getTransfer(x.colorSpace)!==It,(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ue(new Zt(2,2),new ht({name:"BackgroundMaterial",uniforms:Gs(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=xt.getTransfer(x.colorSpace)!==It,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,y){v.getRGB(Oc,Sh(i)),t.buffers.color.setClear(Oc.r,Oc.g,Oc.b,y,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:g,addToRenderList:_,dispose:p}}function zb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(A,R,D,C,F){let B=!1,z=u(A,C,D,R);r!==z&&(r=z,l(r.object)),B=f(A,C,D,F),B&&g(A,C,D,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,x(A,R,D,C),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return i.createVertexArray()}function l(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function u(A,R,D,C){let F=C.wireframe===!0,B=n[R.id];B===void 0&&(B={},n[R.id]=B);let z=A.isInstancedMesh===!0?A.id:0,Q=B[z];Q===void 0&&(Q={},B[z]=Q);let X=Q[D.id];X===void 0&&(X={},Q[D.id]=X);let O=X[F];return O===void 0&&(O=d(c()),X[F]=O),O}function d(A){let R=[],D=[],C=[];for(let F=0;F<t;F++)R[F]=0,D[F]=0,C[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:C,object:A,attributes:{},index:null}}function f(A,R,D,C){let F=r.attributes,B=R.attributes,z=0,Q=D.getAttributes();for(let X in Q)if(Q[X].location>=0){let N=F[X],q=B[X];if(q===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(q=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(q=A.instanceColor)),N===void 0||N.attribute!==q||q&&N.data!==q.data)return!0;z++}return r.attributesNum!==z||r.index!==C}function g(A,R,D,C){let F={},B=R.attributes,z=0,Q=D.getAttributes();for(let X in Q)if(Q[X].location>=0){let N=B[X];N===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(N=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(N=A.instanceColor));let q={};q.attribute=N,N&&N.data&&(q.data=N.data),F[X]=q,z++}r.attributes=F,r.attributesNum=z,r.index=C}function _(){let A=r.newAttributes;for(let R=0,D=A.length;R<D;R++)A[R]=0}function m(A){p(A,0)}function p(A,R){let D=r.newAttributes,C=r.enabledAttributes,F=r.attributeDivisors;D[A]=1,C[A]===0&&(i.enableVertexAttribArray(A),C[A]=1),F[A]!==R&&(i.vertexAttribDivisor(A,R),F[A]=R)}function v(){let A=r.newAttributes,R=r.enabledAttributes;for(let D=0,C=R.length;D<C;D++)R[D]!==A[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function y(A,R,D,C,F,B,z){z===!0?i.vertexAttribIPointer(A,R,D,F,B):i.vertexAttribPointer(A,R,D,C,F,B)}function x(A,R,D,C){_();let F=C.attributes,B=D.getAttributes(),z=R.defaultAttributeValues;for(let Q in B){let X=B[Q];if(X.location>=0){let O=F[Q];if(O===void 0&&(Q==="instanceMatrix"&&A.instanceMatrix&&(O=A.instanceMatrix),Q==="instanceColor"&&A.instanceColor&&(O=A.instanceColor)),O!==void 0){let N=O.normalized,q=O.itemSize,j=e.get(O);if(j===void 0)continue;let k=j.buffer,W=j.type,Y=j.bytesPerElement,oe=W===i.INT||W===i.UNSIGNED_INT||O.gpuType===$o;if(O.isInterleavedBufferAttribute){let J=O.data,ce=J.isInterleavedBuffer===!0?J.stride:J.itemSize,Ie=O.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let ye=0;ye<X.locationSize;ye++)p(X.location+ye,J.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ye=0;ye<X.locationSize;ye++)m(X.location+ye);i.bindBuffer(i.ARRAY_BUFFER,k);for(let ye=0;ye<X.locationSize;ye++)y(X.location+ye,q/X.locationSize,W,N,ce*Y,(Ie+q/X.locationSize*ye)*Y,oe)}else{if(O.isInstancedBufferAttribute){for(let J=0;J<X.locationSize;J++)p(X.location+J,O.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let J=0;J<X.locationSize;J++)m(X.location+J);i.bindBuffer(i.ARRAY_BUFFER,k);for(let J=0;J<X.locationSize;J++)y(X.location+J,q/X.locationSize,W,N,q*Y,q/X.locationSize*J*Y,oe)}}else if(z!==void 0){let N=z[Q];if(N!==void 0)switch(N.length){case 2:i.vertexAttrib2fv(X.location,N);break;case 3:i.vertexAttrib3fv(X.location,N);break;case 4:i.vertexAttrib4fv(X.location,N);break;default:i.vertexAttrib1fv(X.location,N)}}}}v()}function M(){I();for(let A in n){let R=n[A];for(let D in R){let C=R[D];for(let F in C){let B=C[F];for(let z in B)h(B[z].object),delete B[z];delete C[F]}}delete n[A]}}function w(A){if(n[A.id]===void 0)return;let R=n[A.id];for(let D in R){let C=R[D];for(let F in C){let B=C[F];for(let z in B)h(B[z].object),delete B[z];delete C[F]}}delete n[A.id]}function b(A){for(let R in n){let D=n[R];for(let C in D){let F=D[C];if(F[A.id]===void 0)continue;let B=F[A.id];for(let z in B)h(B[z].object),delete B[z];delete F[A.id]}}}function S(A){for(let R in n){let D=n[R],C=A.isInstancedMesh===!0?A.id:0,F=D[C];if(F!==void 0){for(let B in F){let z=F[B];for(let Q in z)h(z[Q].object),delete z[Q];delete F[B]}delete D[C],Object.keys(D).length===0&&delete n[R]}}}function I(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:P,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Gb(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Vb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Yn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let S=b===oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==kn&&b!==Wn&&!S&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(je("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,maxSamples:M,samples:w}}function Hb(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ni,o=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,y=v*4,x=p.clippingState||null;c.value=x,x=h(g,d,y,f);for(let M=0;M!==y;++M)x[M]=t[M];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=f;y!==_;++y,x+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Ba=class extends Vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new fa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yn(5,5,5),r=new ht({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qt,blending:qi});r.uniforms.tEquirect.value=t;let a=new Ue(s,r),o=t.minFilter;return t.minFilter===Bn&&(t.minFilter=nn),new Tr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},hf=256,Wb=3,qb=20,Df=256,Ff=16,Xb=3,jb=new G,Kb=new Ee,kc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Tr(1,10,null),this._boxMesh=new Ue(new yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=jb}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(Kb));let m=new Tr(n,s,h);return m.position.copy(o),m.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ff(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hf,_h(e))}_fromTexture(e,t){e.mapping===Bs||e.mapping===Rr?this._setSize(e.image.length===0?hf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=uf(e,!1,!1),n=Math.log2(e)-Wb;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Bs||e.mapping===Rr?(this._cubemapMaterial===null&&(this._cubemapMaterial=ff()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=df()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Jb(),this._integrationMaterial=Yb());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ff);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Xb)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Df*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Zb());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function uf(i,e,t){return new Ba(i,{minFilter:Bn,generateMipmaps:e,type:oi,colorSpace:In,depthBuffer:t})}function ka(i,e,t){return new ht({name:i,uniforms:e,vertexShader:gt.cube_vert,fragmentShader:t,side:qt,blending:qi,depthTest:!1,depthWrite:!1})}function Jb(){return ka("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Df}u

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
	`)}function Yb(){return ka("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ff}},`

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
	`)}function Zb(){return ka("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qb}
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
	`)}function df(){return ka("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ff(){return ka("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function $b(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Jo||f===Yo)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new Ba(g.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",l),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Jo||f===Yo,_=f===Bs||f===Rr;if(g||_){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new kc(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return g&&v&&v.height>0||_&&v&&c(v)?(n===null&&(n=new kc(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Jo?d.mapping=Bs:f===Yo&&(d.mapping=Rr),d}function c(d){let f=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function l(d){let f=d.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Qb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Es("WebGLRenderer: "+n+" extension not supported."),s}}}function ex(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(g){let _=g.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function u(g){let _=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=_!==null?_.array.length:m.array.length/3-1,y=m.count>=65535?ca:oa,x=new y(Math.ceil(v/3)*6,1),M=x.array;if(_!==null){let b=_.array;p=_.version;for(let S=0,I=0;S<v;S+=3){let P=b[S+0],A=b[S+1],R=b[S+2];M[I++]=P,M[I++]=A,M[I++]=A,M[I++]=R,M[I++]=R,M[I++]=P}}else{p=m.version;for(let b=0,S=0;b<v;b+=3){let I=b+0,P=b+1,A=b+2;M[S++]=I,M[S++]=P,M[S++]=P,M[S++]=A,M[S++]=A,M[S++]=I}}x.version=p;let w=r.get(g);w&&e.remove(w),r.set(g,x)}function d(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function tx(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function nx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ix(i,e,t){let n=new WeakMap,s=new Ft;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let I=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let x=o.attributes.position.count*y,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let w=new Float32Array(x*M*4*u),b=new aa(w,x,M,u);b.type=Wn,b.needsUpdate=!0;let S=y*4;for(let P=0;P<u;P++){let A=m[P],R=p[P],D=v[P],C=x*M*4*P;for(let F=0;F<A.count;F++){let B=F*S;f===!0&&(s.fromBufferAttribute(A,F),w[C+B+0]=s.x,w[C+B+1]=s.y,w[C+B+2]=s.z,w[C+B+3]=0),g===!0&&(s.fromBufferAttribute(R,F),w[C+B+4]=s.x,w[C+B+5]=s.y,w[C+B+6]=s.z,w[C+B+7]=0),_===!0&&(s.fromBufferAttribute(D,F),w[C+B+8]=s.x,w[C+B+9]=s.y,w[C+B+10]=s.z,w[C+B+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:b,size:new rt(x,M)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function sx(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var rx={[Ql]:"LINEAR_TONE_MAPPING",[eh]:"REINHARD_TONE_MAPPING",[th]:"CINEON_TONE_MAPPING",[nh]:"ACES_FILMIC_TONE_MAPPING",[sh]:"AGX_TONE_MAPPING",[rh]:"NEUTRAL_TONE_MAPPING",[ih]:"CUSTOM_TONE_MAPPING"};function ax(i,e,t,n,s,r){let a=new Vn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Ze;h.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Se([0,2,0,0,2,0],2));let u=new Uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ue(h,u),f=new Ns(-1,1,1,-1,0,1),g=null,_=null,m=!1,p,v=null,y=[],x=!1;this.setSize=function(M,w){a.setSize(M,w),o!==null&&o.setSize(M,w),c!==null&&c.setSize(M,w);for(let b=0;b<y.length;b++){let S=y[b];S.setSize&&S.setSize(M,w)}},this.setEffects=function(M){y=M,x=y.length>0&&y[0].isRenderPass===!0;let w=a.width,b=a.height;y.length>0&&o===null&&(o=new Vn(w,b,{type:oi,depthBuffer:!1,stencilBuffer:!1}),c=new Vn(w,b,{type:oi,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&y.some(I=>I.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&l===null&&(l=new Ui(w,b),r===!0&&(l.format=Xi,l.type=zs)),a.dispose(),a.depthTexture=S?l:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let I=0;I<y.length;I++){let P=y[I];P.setSize&&P.setSize(w,b),S&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(M,w){if(m||M.toneMapping===bi&&y.length===0)return!1;if(v=w,w!==null){let b=w.width,S=w.height;(a.width!==b||a.height!==S)&&this.setSize(b,S)}return x===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=bi,!0},this.hasRenderPass=function(){return x},this.end=function(M,w){M.toneMapping=p,m=!0;let b=a,S=o;for(let I=0;I<y.length;I++){let P=y[I];P.enabled!==!1&&(P.render(M,S,b,w),P.needsSwap!==!1&&(b=S,S=S===o?c:o))}if(g!==M.outputColorSpace||_!==M.toneMapping){g=M.outputColorSpace,_=M.toneMapping,u.defines={},xt.getTransfer(g)===It&&(u.defines.SRGB_TRANSFER="");let I=rx[_];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(v),M.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Nf=new ln,Uf=new Ui(1,1),Of=new pa(1),Bf=new aa,kf=new Lo,zf=new fa,pf=[],mf=[],gf=new Float32Array(16),bf=new Float32Array(9),xf=new Float32Array(4);function Dr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=pf[s];if(r===void 0&&(r=new Float32Array(s),pf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function un(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function dn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Gc(i,e){let t=mf[e];t===void 0&&(t=new Int32Array(e),mf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ox(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2fv(this.addr,e),dn(t,e)}}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;i.uniform3fv(this.addr,e),dn(t,e)}}function hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4fv(this.addr,e),dn(t,e)}}function ux(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(un(t,n))return;xf.set(n),i.uniformMatrix2fv(this.addr,!1,xf),dn(t,n)}}function dx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(un(t,n))return;bf.set(n),i.uniformMatrix3fv(this.addr,!1,bf),dn(t,n)}}function fx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(un(t,n))return;gf.set(n),i.uniformMatrix4fv(this.addr,!1,gf),dn(t,n)}}function px(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2iv(this.addr,e),dn(t,e)}}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3iv(this.addr,e),dn(t,e)}}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4iv(this.addr,e),dn(t,e)}}function xx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2uiv(this.addr,e),dn(t,e)}}function _x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3uiv(this.addr,e),dn(t,e)}}function yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4uiv(this.addr,e),dn(t,e)}}function Vc(i){return i.version===0&&(i.compareFunction=gh,i.needsUpdate=!0),i}function Mx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Vc(Uf):r=Nf,t.setTexture2D(e||r,s)}function Sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||kf,s)}function wx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Vc(Of):r=zf,t.setTextureCube(e||r,s)}function Tx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Bf,s)}function Ax(i){switch(i){case 5126:return ox;case 35664:return cx;case 35665:return lx;case 35666:return hx;case 35674:return ux;case 35675:return dx;case 35676:return fx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return bx;case 5125:return xx;case 36294:return vx;case 36295:return _x;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return wx;case 36289:case 36303:case 36311:case 36292:return Tx}}function Ex(i,e){i.uniform1fv(this.addr,e)}function Rx(i,e){let t=Dr(e,this.size,2);i.uniform2fv(this.addr,t)}function Cx(i,e){let t=Dr(e,this.size,3);i.uniform3fv(this.addr,t)}function Px(i,e){let t=Dr(e,this.size,4);i.uniform4fv(this.addr,t)}function Ix(i,e){let t=Dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Lx(i,e){let t=Dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Dx(i,e){let t=Dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Fx(i,e){i.uniform1iv(this.addr,e)}function Nx(i,e){i.uniform2iv(this.addr,e)}function Ux(i,e){i.uniform3iv(this.addr,e)}function Ox(i,e){i.uniform4iv(this.addr,e)}function Bx(i,e){i.uniform1uiv(this.addr,e)}function kx(i,e){i.uniform2uiv(this.addr,e)}function zx(i,e){i.uniform3uiv(this.addr,e)}function Gx(i,e){i.uniform4uiv(this.addr,e)}function Vx(i,e,t){let n=this.cache,s=e.length,r=Gc(t,s);un(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Vc(Uf):a=Nf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Hx(i,e,t){let n=this.cache,s=e.length,r=Gc(t,s);un(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||kf,r[a])}function Wx(i,e,t){let n=this.cache,s=e.length,r=Gc(t,s);un(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Vc(Of):a=zf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function qx(i,e,t){let n=this.cache,s=e.length,r=Gc(t,s);un(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Bf,r[a])}function Xx(i){switch(i){case 5126:return Ex;case 35664:return Rx;case 35665:return Cx;case 35666:return Px;case 35674:return Ix;case 35675:return Lx;case 35676:return Dx;case 5124:case 35670:return Fx;case 35667:case 35671:return Nx;case 35668:case 35672:return Ux;case 35669:case 35673:return Ox;case 5125:return Bx;case 36294:return kx;case 36295:return zx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Hx;case 35680:case 36300:case 36308:case 36293:return Wx;case 36289:case 36303:case 36311:case 36292:return qx}}var Ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ax(t.type)}},Ph=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xx(t.type)}},Ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Eh=/(\w+)(\])?(\[|\.)?/g;function vf(i,e){i.seq.push(e),i.map[e.id]=e}function jx(i,e,t){let n=i.name,s=n.length;for(Eh.lastIndex=0;;){let r=Eh.exec(n),a=Eh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){vf(t,l===void 0?new Ch(o,i,e):new Ph(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Ih(o),vf(t,u)),t=u}}}var Lr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);jx(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function _f(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Kx=37297,Jx=0;function Yx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var yf=new at;function Zx(i){xt._getMatrix(yf,xt.workingColorSpace,i);let e=`mat3( ${yf.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case sa:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Mf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Yx(i.getShaderSource(e),o)}else return r}function $x(i,e){let t=Zx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qx={[Ql]:"Linear",[eh]:"Reinhard",[th]:"Cineon",[nh]:"ACESFilmic",[sh]:"AgX",[rh]:"Neutral",[ih]:"Custom"};function ev(i,e){let t=Qx[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bc=new G;function tv(){xt.getLuminanceCoefficients(Bc);let i=Bc.x.toFixed(4),e=Bc.y.toFixed(4),t=Bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function iv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function sv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Oa(i){return i!==""}function Sf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function wf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(i){return i.replace(rv,av)}function av(i,e){let t=gt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Lh(t)}var ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tf(i){return i.replace(ov,cv)}function cv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Af(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var lv={[Aa]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};function hv(i){return lv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uv={[Rr]:"ENVMAP_MODE_REFRACTION"};function dv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":uv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fv={[$l]:"ENVMAP_BLENDING_MULTIPLY",[Hd]:"ENVMAP_BLENDING_MIX",[Wd]:"ENVMAP_BLENDING_ADD"};function pv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":fv[i.combine]||"ENVMAP_BLENDING_NONE"}function mv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=hv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=dv(t),u=pv(t),d=nv(t),f=iv(r),g=s.createProgram(),_,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Oa).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Oa).join(`
`),m.length>0&&(m+=`
`)):(_=[Af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),m=[Af(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?gt.tonemapping_pars_fragment:"",t.toneMapping!==bi?ev("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,$x("linearToOutputTexel",t.outputColorSpace),tv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oa).join(`
`)),a=Lh(a),a=Sf(a,t),a=wf(a,t),o=Lh(o),o=Sf(o,t),o=wf(o,t),a=Tf(a),o=Tf(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+_+a,y=p+m+o,x=_f(s,s.VERTEX_SHADER,v),M=_f(s,s.FRAGMENT_SHADER,y);s.attachShader(g,x),s.attachShader(g,M),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(P){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(g)||"",R=s.getShaderInfoLog(x)||"",D=s.getShaderInfoLog(M)||"",C=A.trim(),F=R.trim(),B=D.trim(),z=!0,Q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,x,M);else{let X=Mf(s,x,"vertex"),O=Mf(s,M,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+C+`
`+X+`
`+O)}else C!==""?je("WebGLProgram: Program Info Log:",C):(F===""||B==="")&&(Q=!1);Q&&(P.diagnostics={runnable:z,programLog:C,vertexShader:{log:F,prefix:_},fragmentShader:{log:B,prefix:m}})}s.deleteShader(x),s.deleteShader(M),b=new Lr(s,g),S=sv(s,g)}let b;this.getUniforms=function(){return b===void 0&&w(this),b};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,Kx)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=M,this}var gv=0,Dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fh(e),t.set(e,n)),n}},Fh=class{constructor(e){this.id=gv++,this.code=e,this.usedTimes=0}};function bv(i){return i===ms||i===Da||i===Fa}function xv(i,e,t,n,s,r){let a=new xr,o=new Dh,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,S,I,P,A,R){let D=P.fog,C=A.geometry,F=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?P.environment:null,B=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,z=e.get(b.envMap||F,B),Q=d[b.type],X=n.precision;b.precision!==null&&(X=n.getMaxPrecision(b.precision),X!==b.precision&&je("WebGLProgram.getParameters:",b.precision,"not supported, using",X,"instead."));let O=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,N=O!==void 0?O.length:0,q=0;C.morphAttributes.position!==void 0&&(q=1),C.morphAttributes.normal!==void 0&&(q=2),C.morphAttributes.color!==void 0&&(q=3);let j,k,W,Y;if(Q){let Ae=_i[Q];j=Ae.vertexShader,k=Ae.fragmentShader}else{j=b.vertexShader,k=b.fragmentShader;let Ae=o.getVertexShaderStage(b),ft=o.getFragmentShaderStage(b);o.update(b,Ae,ft),W=Ae.id,Y=ft.id}let oe=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),ce=A.isInstancedMesh===!0,Ie=A.isBatchedMesh===!0,ye=!!b.map,ve=!!b.matcap,_e=!!z,Je=_e&&z.isPMREMTexture===!0,ct=!!b.aoMap,ze=!!b.lightMap,Pe=!!b.bumpMap&&b.wireframe===!1,_t=!!b.normalMap,Ge=!!b.displacementMap,$e=!!b.emissiveMap,dt=!!b.metalnessMap,lt=!!b.roughnessMap,kt=b.anisotropy>0,H=b.clearcoat>0,Qt=b.diffuseRoughness>0,mt=b.dispersion>0,At=b.retroreflectivity>0,le=b.iridescence>0,Ut=b.sheen>0,qe=b.transmission>0,Xe=kt&&!!b.anisotropyMap,L=H&&!!b.clearcoatMap,T=H&&!!b.clearcoatNormalMap,K=H&&!!b.clearcoatRoughnessMap,ue=Qt&&!!b.diffuseRoughnessMap,ae=le&&!!b.iridescenceMap,ge=le&&!!b.iridescenceThicknessMap,me=Ut&&!!b.sheenColorMap,ie=Ut&&!!b.sheenRoughnessMap,se=!!b.specularMap,fe=!!b.specularColorMap,U=!!b.specularIntensityMap,re=qe&&!!b.transmissionMap,ne=qe&&!!b.thicknessMap,be=!!b.gradientMap,pe=!!b.alphaMap,xe=b.alphaTest>0,De=!!b.alphaHash,et=!!b.extensions,de=bi;b.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(de=i.toneMapping);let Fe=Je?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,st={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:j,fragmentShader:k,defines:b.defines,customVertexShaderID:W,customFragmentShaderID:Y,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:X,batching:Ie,batchingColor:Ie&&A._colorsTexture!==null,instancing:ce,instancingColor:ce&&A.instanceColor!==null,instancingMorph:ce&&A.morphTexture!==null,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:ye,matcap:ve,envMap:_e,envMapMode:_e&&z.mapping,envMapPMREM:Je,envMapMaxLod:Je?Fe.length-1:null,envMapSize:Je?Fe[0].width:null,aoMap:ct,lightMap:ze,bumpMap:Pe,normalMap:_t,displacementMap:Ge,emissiveMap:$e,normalMapObjectSpace:_t&&b.normalMapType===Kd,normalMapTangentSpace:_t&&b.normalMapType===Nc,packedNormalMap:_t&&b.normalMapType===Nc&&bv(b.normalMap.format),metalnessMap:dt,roughnessMap:lt,anisotropy:kt,anisotropyMap:Xe,clearcoat:H,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:K,diffuseRoughness:Qt,diffuseRoughnessMap:ue,dispersion:mt,retroreflection:At,iridescence:le,iridescenceMap:ae,iridescenceThicknessMap:ge,sheen:Ut,sheenColorMap:me,sheenRoughnessMap:ie,specularMap:se,specularColorMap:fe,specularIntensityMap:U,transmission:qe,transmissionMap:re,thicknessMap:ne,gradientMap:be,opaque:b.transparent===!1&&b.blending===ps&&b.alphaToCoverage===!1,alphaMap:pe,alphaTest:xe,alphaHash:De,combine:b.combine,mapUv:ye&&f(b.map.channel),aoMapUv:ct&&f(b.aoMap.channel),lightMapUv:ze&&f(b.lightMap.channel),bumpMapUv:Pe&&f(b.bumpMap.channel),normalMapUv:_t&&f(b.normalMap.channel),displacementMapUv:Ge&&f(b.displacementMap.channel),emissiveMapUv:$e&&f(b.emissiveMap.channel),metalnessMapUv:dt&&f(b.metalnessMap.channel),roughnessMapUv:lt&&f(b.roughnessMap.channel),anisotropyMapUv:Xe&&f(b.anisotropyMap.channel),clearcoatMapUv:L&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:me&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:ie&&f(b.sheenRoughnessMap.channel),specularMapUv:se&&f(b.specularMap.channel),specularColorMapUv:fe&&f(b.specularColorMap.channel),specularIntensityMapUv:U&&f(b.specularIntensityMap.channel),transmissionMapUv:re&&f(b.transmissionMap.channel),thicknessMapUv:ne&&f(b.thicknessMap.channel),alphaMapUv:pe&&f(b.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(_t||kt),vertexNormals:!!C.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!C.attributes.uv&&(ye||pe),fog:!!D,useFog:b.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||C.attributes.normal===void 0&&_t===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:J,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:q,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:R.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:ye&&b.map.isVideoTexture===!0&&xt.getTransfer(b.map.colorSpace)===It,decodeVideoTextureEmissive:$e&&b.emissiveMap.isVideoTexture===!0&&xt.getTransfer(b.emissiveMap.colorSpace)===It,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ot,flipSided:b.side===qt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:et&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&b.extensions.multiDraw===!0||Ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return st.vertexUv1s=c.has(1),st.vertexUv2s=c.has(2),st.vertexUv3s=c.has(3),c.clear(),st}function _(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)S.push(I),S.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(m(S,b),p(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function m(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapPMREM),b.push(S.envMapMaxLod),b.push(S.envMapSize),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.diffuseRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.numSunLights),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numSunLightShadows),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.numLightProbeGrids),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function p(b,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function v(b){let S=d[b.type],I;if(S){let P=_i[S];I=of.clone(P.uniforms)}else I=b.uniforms;return I}function y(b,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new mv(i,S,b,s),l.push(I),h.set(S,I)),I}function x(b){if(--b.usedTimes===0){let S=l.indexOf(b);l[S]=l[l.length-1],l.pop(),h.delete(b.cacheKey),b.destroy()}}function M(b){o.remove(b)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:y,releaseProgram:x,releaseShaderCache:M,programs:l,dispose:w}}function vv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function _v(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ef(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Rf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,_,m,p){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:p},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=m,v.group=p),e++,v}function c(d,f,g,_,m,p,v){v.reversedDepth===!0&&(m=-m);let y=o(d,f,g,_,m,p);g.transmission>0?n.push(y):g.transparent===!0?s.push(y):t.push(y)}function l(d,f,g,_,m,p){let v=o(d,f,g,_,m,p);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||_v),n.length>1&&n.sort(f||Ef),s.length>1&&s.sort(f||Ef)}function u(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function yv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Rf,i.set(n,[a])):s>=r.length?(a=new Rf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Mv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Ee};break;case"SpotLight":t={position:new G,direction:new G,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function Sv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var wv=0;function Tv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Av(i){let e=new Mv,t=Sv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new G);let s=new G,r=new We,a=new We;function o(l){let h=0,u=0,d=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,v=0,y=0,x=0,M=0,w=0,b=0,S=0,I=0,P=0;l.sort(Tv);for(let R=0,D=l.length;R<D;R++){let C=l[R],F=C.color,B=C.intensity,z=C.distance,Q=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ms?Q=C.shadow.map.texture:Q=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=F.r*B,u+=F.g*B,d+=F.b*B;else if(C.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(C.sh.coefficients[X],B);P++}else if(C.isSunLight){let X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let O=C.shadow,N=t.get(C);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[g]=N,n.sunShadowMap[g]=Q;let q=O.getViewportCount();for(let j=0;j<q;j++)n.sunShadowMatrix[_+j]=O.getMatrix(j),n.sunShadowCascade[_+j]=O._cascadeData[j];_+=q,g++}n.sun[f]=X,f++}else if(C.isDirectionalLight){let X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let O=C.shadow,N=t.get(C);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,n.directionalShadow[m]=N,n.directionalShadowMap[m]=Q,n.directionalShadowMatrix[m]=C.shadow.matrix,M++}n.directional[m]=X,m++}else if(C.isSpotLight){let X=e.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(F).multiplyScalar(B),X.distance=z,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[v]=X;let O=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,O.updateMatrices(C),C.castShadow&&I++),n.spotLightMatrix[v]=O.matrix,C.castShadow){let N=t.get(C);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,n.spotShadow[v]=N,n.spotShadowMap[v]=Q,b++}v++}else if(C.isRectAreaLight){let X=e.get(C);X.color.copy(F).multiplyScalar(B),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[y]=X,y++}else if(C.isPointLight){let X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){let O=C.shadow,N=t.get(C);N.shadowIntensity=O.intensity,N.shadowBias=O.bias,N.shadowNormalBias=O.normalBias,N.shadowRadius=O.radius,N.shadowMapSize=O.mapSize,N.shadowCameraNear=O.camera.near,N.shadowCameraFar=O.camera.far,n.pointShadow[p]=N,n.pointShadowMap[p]=Q,n.pointShadowMatrix[p]=C.shadow.matrix,w++}n.point[p]=X,p++}else if(C.isHemisphereLight){let X=e.get(C);X.skyColor.copy(C.color).multiplyScalar(B),X.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[x]=X,x++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==p||A.spotLength!==v||A.rectAreaLength!==y||A.hemiLength!==x||A.numSunShadows!==g||A.numDirectionalShadows!==M||A.numPointShadows!==w||A.numSpotShadows!==b||A.numSpotMaps!==S||A.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=y,n.point.length=p,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=P,A.sunLength=f,A.directionalLength=m,A.pointLength=p,A.spotLength=v,A.rectAreaLength=y,A.hemiLength=x,A.numSunShadows=g,A.numDirectionalShadows=M,A.numPointShadows=w,A.numSpotShadows=b,A.numSpotMaps=S,A.numLightProbes=P,n.version=wv++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0,m=0,p=h.matrixWorldInverse;for(let v=0,y=l.length;v<y;v++){let x=l[v];if(x.isSunLight){let M=n.sun[u];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(p),u++}else if(x.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),d++}else if(x.isSpotLight){let M=n.spot[g];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),g++}else if(x.isRectAreaLight){let M=n.rectArea[_];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),_++}else if(x.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:n}}function Cf(i){let e=new Av(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Ev(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Cf(i),e.set(s,[o])):r>=a.length?(o=new Cf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cv=`uniform sampler2D shadow_pass;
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
}`,Pv=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Iv=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Pf=new We,Ua=new G,Rh=new G;function Lv(i,e,t){let n=new hs,s=new rt,r=new rt,a=new Ft,o=new Oo,c=new Bo,l={},h=t.maxTextureSize,u={[Jn]:qt,[qt]:Jn,[ot]:ot},d=new ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Rv,fragmentShader:Cv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ze;g.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ue(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Aa;let p=this.type;this.render=function(w,b,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Ed&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Aa);let I=i.getRenderTarget(),P=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),R=i.state;R.setBlending(qi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let D=p!==this.type;D&&b.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(F=>F.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,F=w.length;C<F;C++){let B=w[C],z=B.shadow;if(z===void 0){je("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Q=z.getFrameExtents();s.multiply(Q),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ar){if(B.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Vn(s.x,s.y,{format:ms,type:oi,minFilter:nn,magFilter:nn,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new Ui(s.x,s.y,Wn),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=Fi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=tn,z.map.depthTexture.magFilter=tn}else B.isPointLight?(z.map=new Ba(s.x),z.map.depthTexture=new pa(s.x,ai)):(z.map=new Vn(s.x,s.y),z.map.depthTexture=new Ui(s.x,s.y,ai)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=Fi,this.type===Aa?(z.map.depthTexture.compareFunction=X?mh:ph,z.map.depthTexture.minFilter=nn,z.map.depthTexture.magFilter=nn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=tn,z.map.depthTexture.magFilter=tn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let O=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,S);let N=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let q=0;q<O;q++){let j=z.getCamera(q);if(B.isPointLight){let k=z.camera,W=z.matrix,Y=B.distance||k.far;Y!==k.far&&(k.far=Y,k.updateProjectionMatrix()),Ua.setFromMatrixPosition(B.matrixWorld),k.position.copy(Ua),Rh.copy(k.position),Rh.add(Pv[q]),k.up.copy(Iv[q]),k.lookAt(Rh),k.updateMatrixWorld(),W.makeTranslation(-Ua.x,-Ua.y,-Ua.z),Pf.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Pf,k.coordinateSystem,k.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,q),i.clear();else{q===0&&(i.setRenderTarget(z.map),i.clear());let k=z.getViewport(q);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),R.viewport(a)}n=z.getFrustum(q),x(b,S,j,B,N,this.type)}z.isPointLightShadow!==!0&&this.type===Ar&&v(z,S),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(I,P,A)};function v(w,b){let S=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Vn(s.x,s.y,{format:ms,type:oi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(b,null,S,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(b,null,S,f,_,null)}function y(w,b,S,I){let P=null,A=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)P=A;else if(P=S.isPointLight===!0?c:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let R=P.uuid,D=b.uuid,C=l[R];C===void 0&&(C={},l[R]=C);let F=C[D];F===void 0&&(F=P.clone(),C[D]=F,b.addEventListener("dispose",M)),P=F}if(P.visible=b.visible,P.wireframe=b.wireframe,I===Ar?P.side=b.shadowSide!==null?b.shadowSide:b.side:P.side=b.shadowSide!==null?b.shadowSide:u[b.side],P.alphaMap=b.alphaMap,P.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,P.map=b.map,P.clipShadows=b.clipShadows,P.clippingPlanes=b.clippingPlanes,P.clipIntersection=b.clipIntersection,P.displacementMap=b.displacementMap,P.displacementScale=b.displacementScale,P.displacementBias=b.displacementBias,P.wireframeLinewidth=b.wireframeLinewidth,P.linewidth=b.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let R=i.properties.get(P);R.light=S}return P}function x(w,b,S,I,P,A){if(w.visible===!1)return;if(w.layers.test(P)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===Ar)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let C=e.update(w),F=w.material;if(Array.isArray(F)){let B=C.groups;for(let z=0,Q=B.length;z<Q;z++){let X=B[z],O=F[X.materialIndex];if(O&&O.visible){let N=y(w,O,I,A);w.onBeforeShadow(i,w,b,S,C,N,X),i.renderBufferDirect(S,null,C,N,w,X),w.onAfterShadow(i,w,b,S,C,N,X)}}}else if(F.visible){let B=y(w,F,I,A);w.onBeforeShadow(i,w,b,S,C,B,null),i.renderBufferDirect(S,null,C,B,w,null),w.onAfterShadow(i,w,b,S,C,B,null)}}let D=w.children;for(let C=0,F=D.length;C<F;C++)x(D[C],b,S,I,P,A)}function M(w){w.target.removeEventListener("dispose",M);for(let S in l){let I=l[S],P=w.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}}function Dv(i,e){function t(){let U=!1,re=new Ft,ne=null,be=new Ft(0,0,0,0);return{setMask:function(pe){ne!==pe&&!U&&(i.colorMask(pe,pe,pe,pe),ne=pe)},setLocked:function(pe){U=pe},setClear:function(pe,xe,De,et,de){de===!0&&(pe*=et,xe*=et,De*=et),re.set(pe,xe,De,et),be.equals(re)===!1&&(i.clearColor(pe,xe,De,et),be.copy(re))},reset:function(){U=!1,ne=null,be.set(-1,0,0,0)}}}function n(){let U=!1,re=!1,ne=null,be=null,pe=null;return{setReversed:function(xe){if(re!==xe){let De=e.get("EXT_clip_control");xe?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),re=xe;let et=pe;pe=null,this.setClear(et)}},getReversed:function(){return re},setTest:function(xe){xe?J(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(xe){ne!==xe&&!U&&(i.depthMask(xe),ne=xe)},setFunc:function(xe){if(re&&(xe=rf[xe]),be!==xe){switch(xe){case So:i.depthFunc(i.NEVER);break;case wo:i.depthFunc(i.ALWAYS);break;case To:i.depthFunc(i.LESS);break;case dr:i.depthFunc(i.LEQUAL);break;case Ao:i.depthFunc(i.EQUAL);break;case Eo:i.depthFunc(i.GEQUAL);break;case Ro:i.depthFunc(i.GREATER);break;case Co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=xe}},setLocked:function(xe){U=xe},setClear:function(xe){pe!==xe&&(pe=xe,re&&(xe=1-xe),i.clearDepth(xe))},reset:function(){U=!1,ne=null,be=null,pe=null,re=!1}}}function s(){let U=!1,re=null,ne=null,be=null,pe=null,xe=null,De=null,et=null,de=null;return{setTest:function(Fe){U||(Fe?J(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(Fe){re!==Fe&&!U&&(i.stencilMask(Fe),re=Fe)},setFunc:function(Fe,st,Ae){(ne!==Fe||be!==st||pe!==Ae)&&(i.stencilFunc(Fe,st,Ae),ne=Fe,be=st,pe=Ae)},setOp:function(Fe,st,Ae){(xe!==Fe||De!==st||et!==Ae)&&(i.stencilOp(Fe,st,Ae),xe=Fe,De=st,et=Ae)},setLocked:function(Fe){U=Fe},setClear:function(Fe){de!==Fe&&(i.clearStencil(Fe),de=Fe)},reset:function(){U=!1,re=null,ne=null,be=null,pe=null,xe=null,De=null,et=null,de=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],_=null,m=!1,p=null,v=null,y=null,x=null,M=null,w=null,b=null,S=new Ee(0,0,0),I=0,P=!1,A=null,R=null,D=null,C=null,F=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Q=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=Q>=2);let O=null,N={},q=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),k=new Ft().fromArray(q),W=new Ft().fromArray(j);function Y(U,re,ne,be){let pe=new Uint8Array(4),xe=i.createTexture();i.bindTexture(U,xe),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<ne;De++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(re+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return xe}let oe={};oe[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(dr),Pe(!1),_t(Jl),J(i.CULL_FACE),ct(qi);function J(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function ce(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ie(U,re){return d[U]!==re?(i.bindFramebuffer(U,re),d[U]=re,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=re),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=re),!0):!1}function ye(U,re){let ne=g,be=!1;if(U){ne=f.get(re),ne===void 0&&(ne=[],f.set(re,ne));let pe=U.textures;if(ne.length!==pe.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,De=pe.length;xe<De;xe++)ne[xe]=i.COLOR_ATTACHMENT0+xe;ne.length=pe.length,be=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,be=!0);be&&i.drawBuffers(ne)}function ve(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let _e={[Os]:i.FUNC_ADD,[Rd]:i.FUNC_SUBTRACT,[Cd]:i.FUNC_REVERSE_SUBTRACT};_e[Pd]=i.MIN,_e[Id]=i.MAX;let Je={[Ea]:i.ZERO,[Ko]:i.ONE,[Ld]:i.SRC_COLOR,[Ra]:i.SRC_ALPHA,[Bd]:i.SRC_ALPHA_SATURATE,[Ud]:i.DST_COLOR,[Fd]:i.DST_ALPHA,[Dd]:i.ONE_MINUS_SRC_COLOR,[Er]:i.ONE_MINUS_SRC_ALPHA,[Od]:i.ONE_MINUS_DST_COLOR,[Nd]:i.ONE_MINUS_DST_ALPHA,[kd]:i.CONSTANT_COLOR,[zd]:i.ONE_MINUS_CONSTANT_COLOR,[Gd]:i.CONSTANT_ALPHA,[Vd]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(U,re,ne,be,pe,xe,De,et,de,Fe){if(U===qi){m===!0&&(ce(i.BLEND),m=!1);return}if(m===!1&&(J(i.BLEND),m=!0),U!==jo){if(U!==p||Fe!==P){if((v!==Os||M!==Os)&&(i.blendEquation(i.FUNC_ADD),v=Os,M=Os),Fe)switch(U){case ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Us:i.blendFunc(i.ONE,i.ONE);break;case Yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:it("WebGLState: Invalid blending: ",U);break}else switch(U){case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yl:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zl:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",U);break}y=null,x=null,w=null,b=null,S.set(0,0,0),I=0,p=U,P=Fe}return}pe=pe||re,xe=xe||ne,De=De||be,(re!==v||pe!==M)&&(i.blendEquationSeparate(_e[re],_e[pe]),v=re,M=pe),(ne!==y||be!==x||xe!==w||De!==b)&&(i.blendFuncSeparate(Je[ne],Je[be],Je[xe],Je[De]),y=ne,x=be,w=xe,b=De),(et.equals(S)===!1||de!==I)&&(i.blendColor(et.r,et.g,et.b,de),S.copy(et),I=de),p=U,P=!1}function ze(U,re){U.side===ot?ce(i.CULL_FACE):J(i.CULL_FACE);let ne=U.side===qt;re&&(ne=!ne),Pe(ne),U.blending===ps&&U.transparent===!1?ct(qi):ct(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let be=U.stencilWrite;o.setTest(be),be&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),$e(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(U){A!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),A=U)}function _t(U){U!==Td?(J(i.CULL_FACE),U!==R&&(U===Jl?i.cullFace(i.BACK):U===Ad?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),R=U}function Ge(U){U!==D&&(z&&i.lineWidth(U),D=U)}function $e(U,re,ne){U?(J(i.POLYGON_OFFSET_FILL),(C!==re||F!==ne)&&(C=re,F=ne,a.getReversed()&&(re=-re,ne=-ne),i.polygonOffset(re,ne))):ce(i.POLYGON_OFFSET_FILL)}function dt(U){U?J(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function lt(U){U===void 0&&(U=i.TEXTURE0+B-1),O!==U&&(i.activeTexture(U),O=U)}function kt(U,re,ne){ne===void 0&&(O===null?ne=i.TEXTURE0+B-1:ne=O);let be=N[ne];be===void 0&&(be={type:void 0,texture:void 0},N[ne]=be),(be.type!==U||be.texture!==re)&&(O!==ne&&(i.activeTexture(ne),O=ne),i.bindTexture(U,re||oe[U]),be.type=U,be.texture=re)}function H(){let U=N[O];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Qt(){try{i.compressedTexImage2D(...arguments)}catch(U){it("WebGLState:",U)}}function mt(){try{i.compressedTexImage3D(...arguments)}catch(U){it("WebGLState:",U)}}function At(){try{i.texSubImage2D(...arguments)}catch(U){it("WebGLState:",U)}}function le(){try{i.texSubImage3D(...arguments)}catch(U){it("WebGLState:",U)}}function Ut(){try{i.compressedTexSubImage2D(...arguments)}catch(U){it("WebGLState:",U)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(U){it("WebGLState:",U)}}function Xe(){try{i.texStorage2D(...arguments)}catch(U){it("WebGLState:",U)}}function L(){try{i.texStorage3D(...arguments)}catch(U){it("WebGLState:",U)}}function T(){try{i.texImage2D(...arguments)}catch(U){it("WebGLState:",U)}}function K(){try{i.texImage3D(...arguments)}catch(U){it("WebGLState:",U)}}function ue(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function ae(U,re){u[U]!==re&&(i.pixelStorei(U,re),u[U]=re)}function ge(U){k.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),k.copy(U))}function me(U){W.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),W.copy(U))}function ie(U,re){let ne=l.get(re);ne===void 0&&(ne=new WeakMap,l.set(re,ne));let be=ne.get(U);be===void 0&&(be=i.getUniformBlockIndex(re,U.name),i.uniformBlockBinding(re,be,be),ne.set(U,be))}function se(U,re,ne){let pe=l.get(re).get(U);c[pe]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,pe,ne),c[pe]=ne)}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},O=null,N={},d={},c={},f=new WeakMap,g=[],_=null,m=!1,p=null,v=null,y=null,x=null,M=null,w=null,b=null,S=new Ee(0,0,0),I=0,P=!1,A=null,R=null,D=null,C=null,F=null,k.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:ce,bindFramebuffer:Ie,drawBuffers:ye,useProgram:ve,setBlending:ct,setMaterial:ze,setFlipSided:Pe,setCullFace:_t,setLineWidth:Ge,setPolygonOffset:$e,setScissorTest:dt,activeTexture:lt,bindTexture:kt,unbindTexture:H,compressedTexImage2D:Qt,compressedTexImage3D:mt,texImage2D:T,texImage3D:K,pixelStorei:ae,getParameter:ue,updateUBOMapping:ie,uniformBlockBinding:se,texStorage2D:Xe,texStorage3D:L,texSubImage2D:At,texSubImage3D:le,compressedTexSubImage2D:Ut,compressedTexSubImage3D:qe,scissor:ge,viewport:me,reset:fe}}function Fv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new rt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,_=new FinalizationRegistry(L=>g.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,T){return m?new OffscreenCanvas(L,T):mr("canvas")}function v(L,T,K){let ue=1,ae=Xe(L);if((ae.width>K||ae.height>K)&&(ue=K/Math.max(ae.width,ae.height)),ue<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ge=Math.floor(ue*ae.width),me=Math.floor(ue*ae.height);d===void 0&&(d=p(ge,me));let ie=T?p(ge,me):d;return ie.width=ge,ie.height=me,ie.getContext("2d").drawImage(L,0,0,ge,me),je("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ge+"x"+me+")."),ie}else return"data"in L&&je("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),L;return L}function y(L){return L.generateMipmaps}function x(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(L,T,K,ue,ae,ge=!1){if(L!==null){if(i[L]!==void 0)return i[L];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let me;ue&&(me=e.get("EXT_texture_norm16"),me||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=T;if(T===i.RED&&(K===i.FLOAT&&(ie=i.R32F),K===i.HALF_FLOAT&&(ie=i.R16F),K===i.UNSIGNED_BYTE&&(ie=i.R8),K===i.UNSIGNED_SHORT&&me&&(ie=me.R16_EXT),K===i.SHORT&&me&&(ie=me.R16_SNORM_EXT)),T===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.R8UI),K===i.UNSIGNED_SHORT&&(ie=i.R16UI),K===i.UNSIGNED_INT&&(ie=i.R32UI),K===i.BYTE&&(ie=i.R8I),K===i.SHORT&&(ie=i.R16I),K===i.INT&&(ie=i.R32I)),T===i.RG&&(K===i.FLOAT&&(ie=i.RG32F),K===i.HALF_FLOAT&&(ie=i.RG16F),K===i.UNSIGNED_BYTE&&(ie=i.RG8),K===i.UNSIGNED_SHORT&&me&&(ie=me.RG16_EXT),K===i.SHORT&&me&&(ie=me.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.RG8UI),K===i.UNSIGNED_SHORT&&(ie=i.RG16UI),K===i.UNSIGNED_INT&&(ie=i.RG32UI),K===i.BYTE&&(ie=i.RG8I),K===i.SHORT&&(ie=i.RG16I),K===i.INT&&(ie=i.RG32I)),T===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),K===i.UNSIGNED_INT&&(ie=i.RGB32UI),K===i.BYTE&&(ie=i.RGB8I),K===i.SHORT&&(ie=i.RGB16I),K===i.INT&&(ie=i.RGB32I)),T===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),K===i.UNSIGNED_INT&&(ie=i.RGBA32UI),K===i.BYTE&&(ie=i.RGBA8I),K===i.SHORT&&(ie=i.RGBA16I),K===i.INT&&(ie=i.RGBA32I)),T===i.RGB&&(K===i.UNSIGNED_SHORT&&me&&(ie=me.RGB16_EXT),K===i.SHORT&&me&&(ie=me.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),T===i.RGBA){let se=ge?sa:xt.getTransfer(ae);K===i.FLOAT&&(ie=i.RGBA32F),K===i.HALF_FLOAT&&(ie=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ie=se===It?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&me&&(ie=me.RGBA16_EXT),K===i.SHORT&&me&&(ie=me.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function b(L,T){let K;return L?T===null||T===ai||T===zs?K=i.DEPTH24_STENCIL8:T===Wn?K=i.DEPTH32F_STENCIL8:T===Pr&&(K=i.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ai||T===zs?K=i.DEPTH_COMPONENT24:T===Wn?K=i.DEPTH_COMPONENT32F:T===Pr&&(K=i.DEPTH_COMPONENT16),K}function S(L,T){return y(L)===!0||L.isFramebufferTexture&&L.minFilter!==tn&&L.minFilter!==nn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function I(L){let T=new WeakRef(L);n.get(L).__ref=T,g.add(T),_.register(L,T,T)}function P(L){let T=n.get(L).__ref;T!==void 0&&(g.delete(T),_.unregister(T))}function A(L){D(L.target)}function R(L){C(L.target)}function D(L){L.removeEventListener("dispose",A),P(L),B(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function C(L){L.removeEventListener("dispose",R),P(L),Q(L)}function F(){for(let L of g){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?C(T):D(T))}g.clear(),u.clear()}function B(L){let T=n.get(L);if(T.__webglInit===void 0)return;let K=L.source,ue=f.get(K);if(ue){let ae=ue[T.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&z(L),Object.keys(ue).length===0&&f.delete(K)}n.remove(L)}function z(L){let T=n.get(L);i.deleteTexture(T.__webglTexture);let K=L.source,ue=f.get(K);delete ue[T.__cacheKey],a.memory.textures--}function Q(L){let T=n.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let K=L.depthTexture;if(K&&K.renderTarget===L&&D(K),L.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(T.__webglFramebuffer[ae]))for(let ge=0;ge<T.__webglFramebuffer[ae].length;ge++)i.deleteFramebuffer(T.__webglFramebuffer[ae][ge]);else i.deleteFramebuffer(T.__webglFramebuffer[ae]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ae])}else{if(Array.isArray(T.__webglFramebuffer))for(let ae=0;ae<T.__webglFramebuffer.length;ae++)i.deleteFramebuffer(T.__webglFramebuffer[ae]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ae=0;ae<T.__webglColorRenderbuffer.length;ae++)T.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ae]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ue=L.textures;for(let ae=0,ge=ue.length;ae<ge;ae++){let me=n.get(ue[ae]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),a.memory.textures--),n.remove(ue[ae])}n.remove(L)}let X=0;function O(){X=0}function N(){return X}function q(L){X=L}function j(){let L=X;return L>=s.maxTextures&&je("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,L}function k(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function W(L,T){let K=n.get(L);if(L.isVideoTexture&&Ut(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&K.__version!==L.version){let ue=L.image;if(ue===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{ze(K,L,T);return}}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+T)}function Y(L,T){let K=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){ze(K,L,T);return}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+T)}function oe(L,T){let K=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){ze(K,L,T);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+T)}function J(L,T){let K=n.get(L);if(L.version>0&&K.__version!==L.version){Pe(K,L,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+T)}let ce={[Pn]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[fr]:i.MIRRORED_REPEAT},Ie={[tn]:i.NEAREST,[Zo]:i.NEAREST_MIPMAP_NEAREST,[ks]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[Cr]:i.LINEAR_MIPMAP_NEAREST,[Bn]:i.LINEAR_MIPMAP_LINEAR},ye={[Yd]:i.NEVER,[gh]:i.ALWAYS,[Zd]:i.LESS,[ph]:i.LEQUAL,[$d]:i.EQUAL,[mh]:i.GEQUAL,[Qd]:i.GREATER,[ef]:i.NOTEQUAL};function ve(L,T){if(T.type===Wn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===nn||T.magFilter===Cr||T.magFilter===ks||T.magFilter===Bn||T.minFilter===nn||T.minFilter===Cr||T.minFilter===ks||T.minFilter===Bn)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,ce[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ce[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ce[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Ie[T.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Ie[T.minFilter]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ye[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===tn||T.minFilter!==ks&&T.minFilter!==Bn||T.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function _e(L,T){let K=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",A),I(T));let ue=T.source,ae=f.get(ue);ae===void 0&&(ae={},f.set(ue,ae));let ge=k(T);if(ge!==L.__cacheKey){ae[ge]===void 0&&(ae[ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ae[ge].usedTimes++;let me=ae[L.__cacheKey];me!==void 0&&(ae[L.__cacheKey].usedTimes--,me.usedTimes===0&&z(T)),L.__cacheKey=ge,L.__webglTexture=ae[ge].texture}return K}function Je(L,T,K){return Math.floor(Math.floor(L/K)/T)}function ct(L,T,K,ue){let ge=L.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,K,ue,T.data);else{ge.sort((U,re)=>U.start-re.start);let me=0;for(let U=1;U<ge.length;U++){let re=ge[me],ne=ge[U],be=re.start+re.count,pe=Je(ne.start,T.width,4),xe=Je(re.start,T.width,4);ne.start<=be+1&&pe===xe&&Je(ne.start+ne.count-1,T.width,4)===pe?re.count=Math.max(re.count,ne.start+ne.count-re.start):(++me,ge[me]=ne)}ge.length=me+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let U=0,re=ge.length;U<re;U++){let ne=ge[U],be=Math.floor(ne.start/4),pe=Math.ceil(ne.count/4),xe=be%T.width,De=Math.floor(be/T.width),et=pe,de=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,De),t.texSubImage2D(i.TEXTURE_2D,0,xe,De,et,de,K,ue,T.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function ze(L,T,K){let ue=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ue=i.TEXTURE_3D);let ae=_e(L,T),ge=T.source;t.bindTexture(ue,L.__webglTexture,i.TEXTURE0+K);let me=n.get(ge);if(ge.version!==me.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let de=xt.getPrimaries(xt.workingColorSpace),Fe=T.colorSpace===ji?null:xt.getPrimaries(T.colorSpace),st=T.colorSpace===ji||de===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let se=v(T.image,!1,s.maxTextureSize);se=qe(T,se);let fe=r.convert(T.format,T.colorSpace),U=r.convert(T.type),re=w(T.internalFormat,fe,U,T.normalized,T.colorSpace,T.isVideoTexture);ve(ue,T);let ne,be=T.mipmaps,pe=T.isVideoTexture!==!0,xe=me.__version===void 0||ae===!0,De=ge.dataReady,et=S(T,se);if(T.isDepthTexture)re=b(T.format===Xi,T.type),xe&&(pe?t.texStorage2D(i.TEXTURE_2D,1,re,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,re,se.width,se.height,0,fe,U,null));else if(T.isDataTexture)if(be.length>0){pe&&xe&&t.texStorage2D(i.TEXTURE_2D,et,re,be[0].width,be[0].height);for(let de=0,Fe=be.length;de<Fe;de++)ne=be[de],pe?De&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ne.width,ne.height,fe,U,ne.data):t.texImage2D(i.TEXTURE_2D,de,re,ne.width,ne.height,0,fe,U,ne.data);T.generateMipmaps=!1}else pe?(xe&&t.texStorage2D(i.TEXTURE_2D,et,re,se.width,se.height),De&&ct(T,se,fe,U)):t.texImage2D(i.TEXTURE_2D,0,re,se.width,se.height,0,fe,U,se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){pe&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,re,be[0].width,be[0].height,se.depth);for(let de=0,Fe=be.length;de<Fe;de++)if(ne=be[de],T.format!==Yn)if(fe!==null)if(pe){if(De)if(T.layerUpdates.size>0){let st=Ah(ne.width,ne.height,T.format,T.type);for(let Ae of T.layerUpdates){let ft=ne.data.subarray(Ae*st/ne.data.BYTES_PER_ELEMENT,(Ae+1)*st/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Ae,ne.width,ne.height,1,fe,ft)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,ne.width,ne.height,se.depth,fe,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,re,ne.width,ne.height,se.depth,0,ne.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?De&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,ne.width,ne.height,se.depth,fe,U,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,re,ne.width,ne.height,se.depth,0,fe,U,ne.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{pe&&xe&&t.texStorage2D(i.TEXTURE_2D,et,re,be[0].width,be[0].height);for(let de=0,Fe=be.length;de<Fe;de++)ne=be[de],T.format!==Yn?fe!==null?pe?De&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,ne.width,ne.height,fe,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,de,re,ne.width,ne.height,0,ne.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?De&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ne.width,ne.height,fe,U,ne.data):t.texImage2D(i.TEXTURE_2D,de,re,ne.width,ne.height,0,fe,U,ne.data)}else if(T.isDataArrayTexture)if(pe){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,re,se.width,se.height,se.depth),De)if(T.layerUpdates.size>0){let de=Ah(se.width,se.height,T.format,T.type);for(let Fe of T.layerUpdates){let st=se.data.subarray(Fe*de/se.data.BYTES_PER_ELEMENT,(Fe+1)*de/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Fe,se.width,se.height,1,fe,U,st)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,fe,U,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,se.width,se.height,se.depth,0,fe,U,se.data);else if(T.isData3DTexture)pe?(xe&&t.texStorage3D(i.TEXTURE_3D,et,re,se.width,se.height,se.depth),De&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,fe,U,se.data)):t.texImage3D(i.TEXTURE_3D,0,re,se.width,se.height,se.depth,0,fe,U,se.data);else if(T.isFramebufferTexture){if(xe)if(pe)t.texStorage2D(i.TEXTURE_2D,et,re,se.width,se.height);else{let de=se.width,Fe=se.height;for(let st=0;st<et;st++)t.texImage2D(i.TEXTURE_2D,st,re,de,Fe,0,fe,U,null),de>>=1,Fe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let de=i.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),se.parentNode!==de){de.appendChild(se),u.add(T),de.onpaint=Fe=>{let st=Fe.changedElements;for(let Ae of u)st.includes(Ae.image)&&(Ae.needsUpdate=!0)},de.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,se);else{let st=i.RGBA,Ae=i.RGBA,ft=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,st,Ae,ft,se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(be.length>0){if(pe&&xe){let de=Xe(be[0]);t.texStorage2D(i.TEXTURE_2D,et,re,de.width,de.height)}for(let de=0,Fe=be.length;de<Fe;de++)ne=be[de],pe?De&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,fe,U,ne):t.texImage2D(i.TEXTURE_2D,de,re,fe,U,ne);T.generateMipmaps=!1}else if(pe){if(xe){let de=Xe(se);t.texStorage2D(i.TEXTURE_2D,et,re,de.width,de.height)}De&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,U,se)}else t.texImage2D(i.TEXTURE_2D,0,re,fe,U,se);y(T)&&T.mipmapsAutoUpdate===!0&&x(ue),me.__version=ge.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Pe(L,T,K){if(T.image.length!==6)return;let ue=_e(L,T),ae=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+K);let ge=n.get(ae);if(ae.version!==ge.__version||ue===!0){t.activeTexture(i.TEXTURE0+K);let me=xt.getPrimaries(xt.workingColorSpace),ie=T.colorSpace===ji?null:xt.getPrimaries(T.colorSpace),se=T.colorSpace===ji||me===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let fe=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,re=[];for(let Ae=0;Ae<6;Ae++)!fe&&!U?re[Ae]=v(T.image[Ae],!0,s.maxCubemapSize):re[Ae]=U?T.image[Ae].image:T.image[Ae],re[Ae]=qe(T,re[Ae]);let ne=re[0],be=r.convert(T.format,T.colorSpace),pe=r.convert(T.type),xe=w(T.internalFormat,be,pe,T.normalized,T.colorSpace),De=T.isVideoTexture!==!0,et=ge.__version===void 0||ue===!0,de=ae.dataReady,Fe=S(T,ne);ve(i.TEXTURE_CUBE_MAP,T);let st;if(T.isDepthTexture){if(xe=b(T.format===Xi,T.type),et)if(De)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,ne.width,ne.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,xe,ne.width,ne.height,0,be,pe,null)}else if(fe){De&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,xe,ne.width,ne.height);for(let Ae=0;Ae<6;Ae++){st=re[Ae].mipmaps;for(let ft=0;ft<st.length;ft++){let jt=st[ft];T.format!==Yn?be!==null?De?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft,0,0,jt.width,jt.height,be,jt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft,xe,jt.width,jt.height,0,jt.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft,0,0,jt.width,jt.height,be,pe,jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft,xe,jt.width,jt.height,0,be,pe,jt.data)}}}else{if(st=T.mipmaps,De&&et){st.length>0&&Fe++;let Ae=Xe(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,xe,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(U){De?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,re[Ae].width,re[Ae].height,be,pe,re[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,xe,re[Ae].width,re[Ae].height,0,be,pe,re[Ae].data);for(let ft=0;ft<st.length;ft++){let zt=st[ft].image[Ae].image;De?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft+1,0,0,zt.width,zt.height,be,pe,zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft+1,xe,zt.width,zt.height,0,be,pe,zt.data)}}else{De?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,be,pe,re[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,xe,be,pe,re[Ae]);for(let ft=0;ft<st.length;ft++){let jt=st[ft];De?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft+1,0,0,be,pe,jt.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft+1,xe,be,pe,jt.image[Ae])}}}y(T)&&T.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),ge.__version=ae.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function _t(L,T,K,ue,ae,ge){let me=r.convert(K.format,K.colorSpace),ie=r.convert(K.type),se=w(K.internalFormat,me,ie,K.normalized,K.colorSpace),fe=n.get(T),U=n.get(K);if(U.__renderTarget=T,!fe.__hasExternalTextures){let re=Math.max(1,T.width>>ge),ne=Math.max(1,T.height>>ge);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,ge,se,re,ne,T.depth,0,me,ie,null):t.texImage2D(ae,ge,se,re,ne,0,me,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),le(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,ae,U.__webglTexture,0,At(T)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,ae,U.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(L,T,K){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){let ue=T.depthTexture,ae=ue&&ue.isDepthTexture?ue.type:null,ge=b(T.stencilBuffer,ae),me=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;le(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(T),ge,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(T),ge,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ge,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,L)}else{let ue=T.textures;for(let ae=0;ae<ue.length;ae++){let ge=ue[ae],me=r.convert(ge.format,ge.colorSpace),ie=r.convert(ge.type),se=w(ge.internalFormat,me,ie,ge.normalized,ge.colorSpace);le(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(T),se,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(T),se,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,se,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $e(L,T,K){let ue=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=n.get(T.depthTexture);ae.__renderTarget=T;let ge=ue?T.depthTexture.image[0]:T.depthTexture.image;(!ae.__webglTexture||ge.width!==T.width||ge.height!==T.height)&&(ge.width=T.width,ge.height=T.height,T.depthTexture.needsUpdate=!0),ue?J(T.depthTexture,0):W(T.depthTexture,0);let me=ae.__webglTexture,ie=At(T),se=ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,fe=T.depthTexture.format===Xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Fi)le(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,se,me,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,fe,se,me,0);else if(T.depthTexture.format===Xi)le(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,se,me,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,fe,se,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dt(L){let T=n.get(L),K=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let ue=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ue){let ae=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ue.removeEventListener("dispose",ae)};ue.addEventListener("dispose",ae),T.__depthDisposeCallback=ae}T.__boundDepthTexture=ue}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(K)for(let ue=0;ue<6;ue++)$e(T.__webglFramebuffer[ue],L,ue);else L.texture.mipmaps.length>0?$e(T.__webglFramebuffer[0],L,0):$e(T.__webglFramebuffer,L,0);else if(K){T.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ue]),T.__webglDepthbuffer[ue]===void 0)T.__webglDepthbuffer[ue]=i.createRenderbuffer(),Ge(T.__webglDepthbuffer[ue],L,!1);else{let ae=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=T.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ge)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ge(T.__webglDepthbuffer,L,!1);else{let ae=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(L,T,K){let ue=n.get(L);T!==void 0&&_t(ue.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&dt(L)}function kt(L){let T=L.texture,K=n.get(L),ue=n.get(T);L.addEventListener("dispose",R),I(L);let ae=L.textures,ge=L.isWebGLCubeRenderTarget===!0,me=ae.length>1;if(me||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=T.version,a.memory.textures++),ge){K.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0){K.__webglFramebuffer[ie]=[];for(let se=0;se<T.mipmaps.length;se++)K.__webglFramebuffer[ie][se]=i.createFramebuffer()}else K.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(T.mipmaps.length>0){K.__webglFramebuffer=[];for(let ie=0;ie<T.mipmaps.length;ie++)K.__webglFramebuffer[ie]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(me)for(let ie=0,se=ae.length;ie<se;ie++){let fe=n.get(ae[ie]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&le(L)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ie=0;ie<ae.length;ie++){let se=ae[ie];K.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ie]);let fe=r.convert(se.format,se.colorSpace),U=r.convert(se.type),re=w(se.internalFormat,fe,U,se.normalized,se.colorSpace,L.isXRRenderTarget===!0),ne=At(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,re,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,K.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Ge(K.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),ve(i.TEXTURE_CUBE_MAP,T);for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)_t(K.__webglFramebuffer[ie][se],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else _t(K.__webglFramebuffer[ie],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);y(T)?x(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(me){for(let ie=0,se=ae.length;ie<se;ie++){let fe=ae[ie],U=n.get(fe),re=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(re=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,U.__webglTexture),ve(re,fe),_t(K.__webglFramebuffer,L,fe,i.COLOR_ATTACHMENT0+ie,re,0),y(fe)&&x(re)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ie=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,ue.__webglTexture),ve(ie,T),T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)_t(K.__webglFramebuffer[se],L,T,i.COLOR_ATTACHMENT0,ie,se);else _t(K.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,ie,0);y(T)?x(ie):T.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&dt(L)}function H(L){let T=L.textures;for(let K=0,ue=T.length;K<ue;K++){let ae=T[K];if(y(ae)&&ae.mipmapsAutoUpdate===!0){let ge=M(L),me=n.get(ae).__webglTexture;t.bindTexture(ge,me),x(ge),t.unbindTexture()}}}let Qt=[];function mt(L){if(L.samples>0){if(le(L)===!1){let T=L.textures,K=L.width,ue=L.height,ae=i.COLOR_BUFFER_BIT,ge=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(L),ie=T.length>1;if(ie)for(let fe=0;fe<T.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let fe=0;fe<T.length;fe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let U=n.get(T[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,K,ue,0,0,K,ue,ae,i.NEAREST),c===!0&&(Qt.length=0,Qt.push(i.COLOR_ATTACHMENT0+fe),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Qt.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let fe=0;fe<T.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let U=n.get(T[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,U,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function At(L){return Math.min(s.maxSamples,L.samples)}function le(L){let T=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ut(L){let T=a.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function qe(L,T){let K=L.colorSpace,ue=L.format,ae=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||K!==In&&K!==ji&&(xt.getTransfer(K)===It?(ue!==Yn||ae!==kn)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",K)),T}function Xe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=j,this.resetTextureUnits=O,this.getTextureUnits=N,this.setTextureUnits=q,this.setTexture2D=W,this.setTexture2DArray=Y,this.setTexture3D=oe,this.setTextureCube=J,this.rebindTextures=lt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=le,this.dispose=F}function Nv(i,e){function t(n,s=ji){let r,a=xt.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===Qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===oh)return i.BYTE;if(n===ch)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===$o)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===oi)return i.HALF_FLOAT;if(n===uh)return i.ALPHA;if(n===dh)return i.RGB;if(n===Yn)return i.RGBA;if(n===Fi)return i.DEPTH_COMPONENT;if(n===Xi)return i.DEPTH_STENCIL;if(n===tc)return i.RED;if(n===nc)return i.RED_INTEGER;if(n===ms)return i.RG;if(n===ic)return i.RG_INTEGER;if(n===sc)return i.RGBA_INTEGER;if(n===Ca||n===Pa||n===Ia||n===La)if(a===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rc||n===ac||n===oc||n===cc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lc||n===hc||n===uc||n===dc||n===fc||n===Da||n===pc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lc||n===hc)return a===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dc)return r.COMPRESSED_R11_EAC;if(n===fc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Da)return r.COMPRESSED_RG11_EAC;if(n===pc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===mc||n===gc||n===bc||n===xc||n===vc||n===_c||n===yc||n===Mc||n===Sc||n===wc||n===Tc||n===Ac||n===Ec||n===Rc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_c)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ac)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ec)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cc||n===Pc||n===Ic)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Cc)return a===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lc||n===Dc||n===Fa||n===Fc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ov=`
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

}`,Nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ma(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ht({vertexShader:Uv,fragmentShader:Ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ue(new Zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uh=class extends fi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new Nh,p={},v=t.getContextAttributes(),y=null,x=null,M=[],w=[],b=new rt,S=null,I=null,P=new cn;P.viewport=new Ft;let A=new cn;A.viewport=new Ft;let R=[P,A],D=new Xo,C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let W=M[k];return W===void 0&&(W=new vr,M[k]=W),W.getTargetRaySpace()},this.getControllerGrip=function(k){let W=M[k];return W===void 0&&(W=new vr,M[k]=W),W.getGripSpace()},this.getHand=function(k){let W=M[k];return W===void 0&&(W=new vr,M[k]=W),W.getHandSpace()};function B(k){let W=w.indexOf(k.inputSource);if(W===-1)return;let Y=M[W];Y!==void 0&&(Y.update(k.inputSource,k.frame,l||a),Y.dispatchEvent({type:k.type,data:k.inputSource}))}function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Q);for(let k=0;k<M.length;k++){let W=w[k];W!==null&&(w[k]=null,M[k].disconnect(W))}C=null,F=null,m.reset();for(let k in p)delete p[k];if(e.setRenderTarget(y),f=null,d=null,u=null,s=null,x=null,j.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(b.width,b.height,!1),I!==null){let k=I.camera;k.fov=I.fov,k.zoom=I.zoom,k.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(b),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Y=null,oe=null,J=null;v.depth&&(J=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=v.stencil?Xi:Fi,oe=v.stencil?zs:ai);let ce={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ce),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Vn(d.textureWidth,d.textureHeight,{format:Yn,type:kn,depthTexture:new Ui(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Y={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Y),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Vn(f.framebufferWidth,f.framebufferHeight,{format:Yn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(k){for(let W=0;W<k.removed.length;W++){let Y=k.removed[W],oe=w.indexOf(Y);oe>=0&&(w[oe]=null,M[oe].disconnect(Y))}for(let W=0;W<k.added.length;W++){let Y=k.added[W],oe=w.indexOf(Y);if(oe===-1){for(let ce=0;ce<M.length;ce++)if(ce>=w.length){w.push(Y),oe=ce;break}else if(w[ce]===null){w[ce]=Y,oe=ce;break}if(oe===-1)break}let J=M[oe];J&&J.connect(Y)}}function X(k,W){W===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(W.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let W=k.near,Y=k.far;m.texture!==null&&(m.depthNear>0&&(W=m.depthNear),m.depthFar>0&&(Y=m.depthFar)),D.near=A.near=P.near=W,D.far=A.far=P.far=Y,(C!==D.near||F!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),C=D.near,F=D.far),D.layers.mask=k.layers.mask|6,P.layers.mask=D.layers.mask&-5,A.layers.mask=D.layers.mask&-3;let oe=k.parent,J=D.cameras;X(D,oe);for(let ce=0;ce<J.length;ce++)X(J[ce],oe);D.projectionMatrix.copy(P.projectionMatrix),D.projectionMatrixInverse.copy(P.projectionMatrixInverse),I===null&&k.isPerspectiveCamera&&(I={camera:k,fov:k.fov,zoom:k.zoom}),O(k,D,oe)};function O(k,W,Y){Y===null?k.matrix.copy(W.matrixWorld):(k.matrix.copy(Y.matrixWorld),k.matrix.invert(),k.matrix.multiply(W.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(W.projectionMatrix),k.projectionMatrixInverse.copy(W.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Ps*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(k){c=k,d!==null&&(d.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(k){return p[k]};let N=null;function q(k,W){if(h=W.getViewerPose(l||a),g=W,h!==null){let Y=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let oe=!1;Y.length!==D.cameras.length&&(D.cameras.length=0,oe=!0);for(let ye=0;ye<Y.length;ye++){let ve=Y[ye],_e=null;if(f!==null)_e=f.getViewport(ve);else{let ct=u.getViewSubImage(d,ve);_e=ct.viewport,ye===0&&(e.setRenderTargetTextures(x,ct.colorTexture,ct.depthStencilTexture),e.setRenderTarget(x))}let Je=R[ye];Je===void 0&&(Je=new cn,Je.layers.enable(ye),Je.viewport=new Ft,R[ye]=Je),Je.matrix.fromArray(ve.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(ve.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(_e.x,_e.y,_e.width,_e.height),ye===0&&(D.matrix.copy(Je.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),oe===!0&&D.cameras.push(Je)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let ye=u.getDepthInformation(Y[0]);ye&&ye.isValid&&ye.texture&&m.init(ye,s.renderState)}if(J&&J.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let ye=0;ye<Y.length;ye++){let ve=Y[ye].camera;if(ve){let _e=p[ve];_e||(_e=new ma,p[ve]=_e);let Je=u.getCameraImage(ve);_e.sourceTexture=Je}}}}for(let Y=0;Y<M.length;Y++){let oe=w[Y],J=M[Y];oe!==null&&J!==void 0&&J.update(oe,W,l||a)}N&&N(k,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),g=null}let j=new If;j.setAnimationLoop(q),this.setAnimationLoop=function(k){N=k},this.dispose=function(){}}},Bv=new We,Gf=new at;Gf.set(-1,0,0,0,1,0,0,0,1);function kv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Sh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,v,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),y=v.envMap,x=v.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Bv.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Gf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zv(i,e,t,n){let s={},r={};function a(v,y){let x=y.program;n.uniformBlockBinding(v,x,s[v.id])}function o(v,y){let x=s[v.id];x===void 0&&(g(v),x=c(v),s[v.id]=x,v.addEventListener("dispose",m));let M=y.program;n.updateUBOMapping(v,M);let w=e.render.frame;r[v.id]!==w&&(l(v),r[v.id]=w)}function c(v){let y=i.createBuffer(),x=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,x,M),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function l(v){let y=s[v.id],x=v.uniforms,M=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,b=x.length;w<b;w++){let S=x[w];if(Array.isArray(S))for(let I=0,P=S.length;I<P;I++)h(S[I],w,I,M);else h(S,w,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,y,x,M){if(d(v,y,x,M)===!0){let w=v.__offset,b=v.value;if(Array.isArray(b)){let S=0;for(let I=0;I<b.length;I++){let P=b[I],A=_(P,!0);u(P,v.__data,S),S+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function u(v,y,x){typeof v=="number"||typeof v=="boolean"?y[x]=v:v.isMatrix3?(y[x]=v.elements[0],y[x+1]=v.elements[1],y[x+2]=v.elements[2],y[x+3]=0,y[x+4]=v.elements[3],y[x+5]=v.elements[4],y[x+6]=v.elements[5],y[x+7]=0,y[x+8]=v.elements[6],y[x+9]=v.elements[7],y[x+10]=v.elements[8],y[x+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-x),x):v.toArray(y,x)}function d(v,y,x,M){let w=v.value,b=y+"_"+x;if(Array.isArray(w)){M[b]===void 0&&(M[b]=[]);let S=M[b],I=!1;for(let P=0;P<w.length;P++)f(w[P],S,P)===!0&&(I=!0);return I}return f(w,M,b)}function f(v,y,x){if(y[x]===void 0)return typeof v=="number"||typeof v=="boolean"?y[x]=v:ArrayBuffer.isView(v)?y[x]=v.slice():y[x]=v.clone(),!0;{let M=y[x];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return y[x]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function g(v){let y=v.uniforms,x=0,M=16;for(let b=0,S=y.length;b<S;b++){let I=Array.isArray(y[b])?y[b]:[y[b]];for(let P=0,A=I.length;P<A;P++){let R=I[P],D=Array.isArray(R.value)?R.value:[R.value],C=Array.isArray(y[b])||Array.isArray(R.value),F=x;for(let z=0,Q=D.length;z<Q;z++){let X=D[z],O=_(X,C),N=x%M,q=N%O.boundary,j=N+q;x+=q,j!==0&&M-j<O.storage&&(x+=M-j),z===0&&(F=x),x+=O.storage}let B=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new B((x-F)/Float32Array.BYTES_PER_ELEMENT),R.__offset=F}}let w=x%M;return w>0&&(x+=M-w),v.__size=x,v.__cache={},this}function _(v,y){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=16,x.storage=48):v.isMatrix4?(x.boundary=16,x.storage=64):v.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(x.boundary=16,x.storage=v.byteLength):je("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(v){let y=v.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var Gv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function Vv(){return vi===null&&(vi=new ls(Gv,16,16,ms,oi),vi.name="DFG_LUT",vi.minFilter=nn,vi.magFilter=nn,vi.wrapS=jn,vi.wrapT=jn,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var zc=class{constructor(e={}){let{canvas:t=tf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=kn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=f,m=new Set([sc,ic,nc]),p=new Set([kn,ai,Pr,zs,Qo,ec]),v=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},M=null,w=null,b=[],S=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,A=!1,R=null,D=null,C=null,F=null;this._outputColorSpace=Dt;let B=0,z=0,Q=null,X=-1,O=null,N=new Ft,q=new Ft,j=null,k=new Ee(0),W=0,Y=t.width,oe=t.height,J=1,ce=null,Ie=null,ye=new Ft(0,0,Y,oe),ve=new Ft(0,0,Y,oe),_e=!1,Je=new hs,ct=new Do,ze=!1,Pe=!1,_t=new We,Ge=new G,$e=new Ft,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function kt(){return Q===null?J:1}let H=n;function Qt(E,V){return t.getContext(E,V)}let mt,At,le,Ut,qe,Xe,L,T,K,ue,ae,ge,me,ie,se,fe,U,re,ne,be,pe,xe,De;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),H===null){let V="webgl2";if(H=Qt(V,E),H===null)throw Qt(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(E){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),it("WebGLRenderer: "+E.message),E}function et(){mt=new Qb(H),mt.init(),pe=new Nv(H,mt),At=new Vb(H,mt,e,pe),le=new Dv(H,mt),At.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),D=H.createFramebuffer(),C=H.createFramebuffer(),F=H.createFramebuffer(),Ut=new nx(H),qe=new vv,Xe=new Fv(H,mt,le,qe,At,pe,Ut),L=new $b(P),T=new sg(H),xe=new zb(H,T),K=new ex(H,T,Ut,xe),ue=new sx(H,K,T,xe,Ut),re=new ix(H,At,Xe),se=new Hb(qe),ae=new xv(P,L,mt,At,xe,se),ge=new kv(P,qe),me=new yv,ie=new Ev(mt),U=new kb(P,L,le,ue,g,c),fe=new Lv(P,ue,At),De=new zv(H,Ut,At,le),ne=new Gb(H,mt,Ut),be=new tx(H,mt,Ut),Ut.programs=ae.programs,P.capabilities=At,P.extensions=mt,P.properties=qe,P.renderLists=me,P.shadowMap=fe,P.state=le,P.info=Ut}_!==kn&&(I=new ax(_,t.width,t.height,o,s,r));let de=new Uh(P,H);this.xr=de,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let E=mt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=mt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(E){E!==void 0&&(J=E,this.setSize(Y,oe,!1))},this.getSize=function(E){return E.set(Y,oe)},this.setSize=function(E,V,ee=!0){if(de.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}Y=E,oe=V,t.width=Math.floor(E*J),t.height=Math.floor(V*J),ee===!0&&(t.style.width=E+"px",t.style.height=V+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(Y*J,oe*J).floor()},this.setDrawingBufferSize=function(E,V,ee){Y=E,oe=V,J=ee,t.width=Math.floor(E*ee),t.height=Math.floor(V*ee),this.setViewport(0,0,E,V)},this.setEffects=function(E){if(_===kn){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let V=0;V<E.length;V++)if(E[V].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(N)},this.getViewport=function(E){return E.copy(ye)},this.setViewport=function(E,V,ee,Z){E.isVector4?ye.set(E.x,E.y,E.z,E.w):ye.set(E,V,ee,Z),le.viewport(N.copy(ye).multiplyScalar(kt()).round())},this.getScissor=function(E){return E.copy(ve)},this.setScissor=function(E,V,ee,Z){E.isVector4?ve.set(E.x,E.y,E.z,E.w):ve.set(E,V,ee,Z),le.scissor(q.copy(ve).multiplyScalar(kt()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(E){le.setScissorTest(_e=E)},this.setOpaqueSort=function(E){ce=E},this.setTransparentSort=function(E){Ie=E},this.getClearColor=function(E){return E.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(E=!0,V=!0,ee=!0){let Z=0;if(E){let $=!1;if(Q!==null){let Te=Q.texture.format;$=m.has(Te)}if($){let Te=Q.texture.type,Ne=p.has(Te),we=U.getClearColor(),Ce=U.getClearAlpha(),He=we.r,ut=we.g,St=we.b;Ne?(v[0]=He,v[1]=ut,v[2]=St,v[3]=Ce,H.clearBufferuiv(H.COLOR,0,v)):(y[0]=He,y[1]=ut,y[2]=St,y[3]=Ce,H.clearBufferiv(H.COLOR,0,y))}else Z|=H.COLOR_BUFFER_BIT}V&&(Z|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(Z|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&H.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),R=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),U.dispose(),me.dispose(),ie.dispose(),Xe.dispose(),qe.dispose(),L.dispose(),ue.dispose(),K.dispose(),xe.dispose(),De.dispose(),ae.dispose(),de.dispose(),de.removeEventListener("sessionstart",Ye),de.removeEventListener("sessionend",Ht),Oe.stop()};function Fe(E){E.preventDefault(),ra("WebGLRenderer: Context Lost."),A=!0}function st(){ra("WebGLRenderer: Context Restored."),A=!1;let E=Ut.autoReset,V=fe.enabled,ee=fe.autoUpdate,Z=fe.needsUpdate,$=fe.type;et(),Ut.autoReset=E,fe.enabled=V,fe.autoUpdate=ee,fe.needsUpdate=Z,fe.type=$}function Ae(E){it("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ft(E){let V=E.target;V.removeEventListener("dispose",ft),jt(V)}function jt(E){zt(E),qe.remove(E)}function zt(E){let V=qe.get(E).programs;V!==void 0&&(V.forEach(function(ee){ae.releaseProgram(ee)}),E.isShaderMaterial&&ae.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,ee,Z,$,Te){V===null&&(V=dt);let Ne=$.isMesh&&$.matrixWorld.determinantAffine()<0,we=En(E,V,ee,Z,$);le.setMaterial(Z,Ne);let Ce=ee.index,He=1;if(Z.wireframe===!0){if(Ce=K.getWireframeAttribute(ee),Ce===void 0)return;He=2}let ut=ee.drawRange,St=ee.attributes.position,Be=ut.start*He,wt=(ut.start+ut.count)*He;Te!==null&&(Be=Math.max(Be,Te.start*He),wt=Math.min(wt,(Te.start+Te.count)*He)),Ce!==null?(Be=Math.max(Be,0),wt=Math.min(wt,Ce.count)):St!=null&&(Be=Math.max(Be,0),wt=Math.min(wt,St.count));let rn=wt-Be;if(rn<0||rn===1/0)return;xe.setup($,Z,we,ee,Ce);let Vt,Ot=ne;if(Ce!==null&&(Vt=T.get(Ce),Ot=be,Ot.setIndex(Vt)),$.isMesh)Z.wireframe===!0?(le.setLineWidth(Z.wireframeLinewidth*kt()),Ot.setMode(H.LINES)):Ot.setMode(H.TRIANGLES);else if($.isLine){let Mn=Z.linewidth;Mn===void 0&&(Mn=1),le.setLineWidth(Mn*kt()),$.isLineSegments?Ot.setMode(H.LINES):$.isLineLoop?Ot.setMode(H.LINE_LOOP):Ot.setMode(H.LINE_STRIP)}else $.isPoints?Ot.setMode(H.POINTS):$.isSprite&&Ot.setMode(H.TRIANGLES);if($.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))Ot.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Mn=$._multiDrawStarts,ke=$._multiDrawCounts,Rn=$._multiDrawCount,Pt=Ce?T.get(Ce).bytesPerElement:1,ys=qe.get(Z).currentProgram.getUniforms();for(let Sn=0;Sn<Rn;Sn++)ys.setValue(H,"_gl_DrawID",Sn),Ot.render(Mn[Sn]/Pt,ke[Sn])}else if($.isInstancedMesh)Ot.renderInstances(Be,rn,$.count);else if(ee.isInstancedBufferGeometry){let Mn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,ke=Math.min(ee.instanceCount,Mn);Ot.renderInstances(Be,rn,ke)}else Ot.render(Be,rn)};function Me(E,V,ee,Z){R!==null&&E.isNodeMaterial&&R.setObject(Z,E),ze===!0&&se.setState(E,ee,!1),E.transparent===!0&&E.side===ot&&E.forceSinglePass===!1?(E.side=qt,E.needsUpdate=!0,Et(E,V,Z),E.side=Jn,E.needsUpdate=!0,Et(E,V,Z),E.side=ot):Et(E,V,Z)}this.compile=function(E,V,ee=null){ee===null&&(ee=E),R!==null&&R.renderStart(E,V,ee),w=ie.get(ee),w.init(V),S.push(w),ee.traverseVisible(function($){$.isLight&&$.layers.test(V.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),E!==ee&&E.traverseVisible(function($){$.isLight&&$.layers.test(V.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),w.setupLights(),R!==null&&R.updateLights(w.state.lightsArray),Pe=this.localClippingEnabled,ze=se.init(this.clippingPlanes,Pe),ze===!0&&se.setGlobalState(this.clippingPlanes,V),R!==null&&fe.render(w.state.shadowsArray,ee,V);let Z=new Set;return E.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Te=$.material;if(Te)if(Array.isArray(Te))for(let Ne=0;Ne<Te.length;Ne++){let we=Te[Ne];Me(we,ee,V,$),Z.add(we)}else Me(Te,ee,V,$),Z.add(Te)}),w=S.pop(),R!==null&&R.renderEnd(),Z},this.compileAsync=function(E,V,ee=null){let Z=this.compile(E,V,ee);return new Promise($=>{function Te(){if(Z.forEach(function(Ne){let Ce=qe.get(Ne).currentProgram;(Ce===void 0||Ce.isReady())&&Z.delete(Ne)}),Z.size===0){$(E);return}setTimeout(Te,10)}mt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Le=null;function Ke(E){Le&&Le(E)}function Ye(){Oe.stop()}function Ht(){Oe.start()}let Oe=new If;Oe.setAnimationLoop(Ke),typeof self<"u"&&Oe.setContext(self),this.setAnimationLoop=function(E){Le=E,de.setAnimationLoop(E),E===null?Oe.stop():Oe.start()},de.addEventListener("sessionstart",Ye),de.addEventListener("sessionend",Ht),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;R!==null&&R.renderStart(E,V);let ee=de.enabled===!0&&de.isPresenting===!0,Z=I!==null&&(Q===null||ee)&&I.begin(P,Q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(V),V=de.getCamera()),E.isScene===!0&&E.onBeforeRender(P,E,V,Q),w=ie.get(E,S.length),w.init(V),w.state.textureUnits=Xe.getTextureUnits(),S.push(w),_t.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?ct.setFromArrayCamera(V):Je.setFromProjectionMatrix(_t,Kn,V.reversedDepth),Pe=this.localClippingEnabled,ze=se.init(this.clippingPlanes,Pe),M=me.get(E,b.length),M.init(),b.push(M),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Ne=P.xr.getDepthSensingMesh();Ne!==null&&Gt(Ne,V,-1/0,P.sortObjects)}Gt(E,V,0,P.sortObjects),M.finish(),R!==null&&R.updateLights(w.state.lightsArray),P.sortObjects===!0&&M.sort(ce,Ie),lt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,lt&&U.addToRenderList(M,E),this.info.autoReset===!0&&this.info.reset(),ze===!0&&se.beginShadows();let $=w.state.shadowsArray;if(fe.render($,E,V),ze===!0&&se.endShadows(),(Z&&I.hasRenderPass())===!1){let Ne=M.opaque,we=M.transmissive;if(w.setupLights(),V.isArrayCamera){let Ce=V.cameras;if(we.length>0)for(let He=0,ut=Ce.length;He<ut;He++){let St=Ce[He];he(Ne,we,E,St)}lt&&U.render(E);for(let He=0,ut=Ce.length;He<ut;He++){let St=Ce[He];te(M,E,St,St.viewport)}}else we.length>0&&he(Ne,we,E,V),lt&&U.render(E),te(M,E,V)}Q!==null&&z===0&&(Xe.updateMultisampleRenderTarget(Q),Xe.updateRenderTargetMipmap(Q)),Z&&I.end(P),E.isScene===!0&&E.onAfterRender(P,E,V),xe.resetDefaultState(),X=-1,O=null,S.pop(),S.length>0?(w=S[S.length-1],Xe.setTextureUnits(w.state.textureUnits),ze===!0&&se.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,b.pop(),b.length>0?M=b[b.length-1]:M=null,R!==null&&R.renderEnd()};function Gt(E,V,ee,Z){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)ee=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let Ne=V.isArrayCamera?ct:Je;if(!E.frustumCulled||E.intersectsFrustum(Ne)){Z&&$e.setFromMatrixPosition(E.matrixWorld).applyMatrix4(_t);let we=ue.update(E),Ce=E.material;Ce.visible&&M.push(E,we,Ce,ee,$e.z,null,V)}}else if(E.isMesh||E.isLine||E.isPoints){let Ne=V.isArrayCamera?ct:Je;if(!E.frustumCulled||E.intersectsFrustum(Ne)){let we=ue.update(E),Ce=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),$e.copy(E.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),$e.copy(we.boundingSphere.center)),$e.applyMatrix4(E.matrixWorld).applyMatrix4(_t)),Array.isArray(Ce)){let He=we.groups;for(let ut=0,St=He.length;ut<St;ut++){let Be=He[ut],wt=Ce[Be.materialIndex];wt&&wt.visible&&M.push(E,we,wt,ee,$e.z,Be,V)}}else Ce.visible&&M.push(E,we,Ce,ee,$e.z,null,V)}}}let Te=E.children;for(let Ne=0,we=Te.length;Ne<we;Ne++)Gt(Te[Ne],V,ee,Z)}function te(E,V,ee,Z){let{opaque:$,transmissive:Te,transparent:Ne}=E;w.setupLightsView(ee),ze===!0&&se.setGlobalState(P.clippingPlanes,ee),Z&&le.viewport(N.copy(Z)),$.length>0&&Ve($,V,ee),Te.length>0&&Ve(Te,V,ee),Ne.length>0&&Ve(Ne,V,ee),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function he(E,V,ee,Z){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Z.id]===void 0){let Be=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Z.id]=new Vn(1,1,{generateMipmaps:!0,type:Be?oi:kn,minFilter:Bn,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Te=w.state.transmissionRenderTarget[Z.id],Ne=Z.viewport||N;Te.setSize(Ne.z*P.transmissionResolutionScale,Ne.w*P.transmissionResolutionScale);let we=P.getRenderTarget(),Ce=P.getActiveCubeFace(),He=P.getActiveMipmapLevel();P.setRenderTarget(Te),P.getClearColor(k),W=P.getClearAlpha(),W<1&&P.setClearColor(16777215,.5),P.clear(),lt&&U.render(ee);let ut=P.toneMapping;P.toneMapping=bi;let St=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),w.setupLightsView(Z),ze===!0&&se.setGlobalState(P.clippingPlanes,Z),Ve(E,ee,Z),Xe.updateMultisampleRenderTarget(Te),Xe.updateRenderTargetMipmap(Te),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let wt=0,rn=V.length;wt<rn;wt++){let Vt=V[wt],{object:Ot,geometry:Mn,material:ke,group:Rn}=Vt;if(ke.side===ot&&Ot.layers.test(Z.layers)){let Pt=ke.side;ke.side=qt,ke.needsUpdate=!0,nt(Ot,ee,Z,Mn,ke,Rn),ke.side=Pt,ke.needsUpdate=!0,Be=!0}}Be===!0&&(Xe.updateMultisampleRenderTarget(Te),Xe.updateRenderTargetMipmap(Te))}P.setRenderTarget(we,Ce,He),P.setClearColor(k,W),St!==void 0&&(Z.viewport=St),P.toneMapping=ut}function Ve(E,V,ee){let Z=V.isScene===!0?V.overrideMaterial:null;for(let $=0,Te=E.length;$<Te;$++){let Ne=E[$],{object:we,geometry:Ce,group:He}=Ne,ut=Ne.material;ut.allowOverride===!0&&Z!==null&&(ut=Z),we.layers.test(ee.layers)&&nt(we,V,ee,Ce,ut,He)}}function nt(E,V,ee,Z,$,Te){R!==null&&$.isNodeMaterial&&R.setObject(E,$),E.onBeforeRender(P,V,ee,Z,$,Te),E.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),$.onBeforeRender(P,V,ee,Z,E,Te),$.transparent===!0&&$.side===ot&&$.forceSinglePass===!1?($.side=qt,$.needsUpdate=!0,P.renderBufferDirect(ee,V,Z,$,E,Te),$.side=Jn,$.needsUpdate=!0,P.renderBufferDirect(ee,V,Z,$,E,Te),$.side=ot):P.renderBufferDirect(ee,V,Z,$,E,Te),E.onAfterRender(P,V,ee,Z,$,Te)}function pt(E){let V=0;for(let ee of E)ee.texture!==null&&V++;return V}function Et(E,V,ee){V.isScene!==!0&&(V=dt);let Z=qe.get(E),$=w.state.lights,Te=w.state.shadowsArray,Ne=$.state.version,we=ae.getParameters(E,$.state,Te,V,ee,w.state.lightProbeGridArray),Ce=ae.getProgramCacheKey(we),He=Z.programs;Z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?V.environment:null,Z.fog=V.fog;let ut=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Z.envMap=L.get(E.envMap||Z.environment,ut),Z.envMapRotation=Z.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,He===void 0&&(E.addEventListener("dispose",ft),He=new Map,Z.programs=He,Z.programVariants=new Map);let St=He.get(Ce);if(St!==void 0){if(Z.currentProgram===St&&Z.lightsStateVersion===Ne)return Ti(E,we),St}else we.uniforms=ae.getUniforms(E),R!==null&&E.isNodeMaterial&&R.build(E,ee,we),E.onBeforeCompile(we,P),St=ae.acquireProgram(we,Ce),He.set(Ce,St),Z.uniforms=we.uniforms;let Be=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Be.clippingPlanes=se.uniform),Ti(E,we),Z.needsLights=em(E),Z.lightsStateVersion=Ne,Z.needsLights&&(Be.ambientLightColor.value=$.state.ambient,Be.lightProbe.value=$.state.probe,Be.sunLights.value=$.state.sun,Be.sunLightShadows.value=$.state.sunShadow,Be.directionalLights.value=$.state.directional,Be.directionalLightShadows.value=$.state.directionalShadow,Be.spotLights.value=$.state.spot,Be.spotLightShadows.value=$.state.spotShadow,Be.rectAreaLights.value=$.state.rectArea,Be.ltc_1.value=$.state.rectAreaLTC1,Be.ltc_2.value=$.state.rectAreaLTC2,Be.pointLights.value=$.state.point,Be.pointLightShadows.value=$.state.pointShadow,Be.hemisphereLights.value=$.state.hemi,Be.sunShadowMatrix.value=$.state.sunShadowMatrix,Be.sunShadowCascade.value=$.state.sunShadowCascade,Be.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Be.spotLightMatrix.value=$.state.spotLightMatrix,Be.spotLightMap.value=$.state.spotLightMap,Be.pointShadowMatrix.value=$.state.pointShadowMatrix),Z.numLightProbeGrids=pt(w.state.lightProbeGridArray),Z.currentProgram=St,Z.uniformsList=null,St}function qn(E,V,ee,Z,$){let Te=qe.get(E),Ne=Te.currentProgram.id+","+Z+","+$,we=Te.programVariants.get(Ne);return we===void 0?(we=Et(E,V,ee),Te.programVariants.set(Ne,we)):(Te.currentProgram=we,Te.uniformsList=null,Te.outputColorSpace=Z,Te.toneMapping=$),we}function li(E){if(E.uniformsList===null){let V=E.currentProgram.getUniforms();E.uniformsList=Lr.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function Ti(E,V){let ee=qe.get(E);ee.outputColorSpace=V.outputColorSpace,ee.batching=V.batching,ee.batchingColor=V.batchingColor,ee.instancing=V.instancing,ee.instancingColor=V.instancingColor,ee.instancingMorph=V.instancingMorph,ee.skinning=V.skinning,ee.morphTargets=V.morphTargets,ee.morphNormals=V.morphNormals,ee.morphColors=V.morphColors,ee.morphTargetsCount=V.morphTargetsCount,ee.numClippingPlanes=V.numClippingPlanes,ee.numIntersection=V.numClipIntersection,ee.vertexAlphas=V.vertexAlphas,ee.vertexTangents=V.vertexTangents,ee.toneMapping=V.toneMapping}function En(E,V,ee,Z,$){V.isScene!==!0&&(V=dt),Xe.resetTextureUnits();let Te=V.fog,Ne=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?V.environment:null,we=Q===null?P.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:xt.workingColorSpace,Ce=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,He=L.get(Z.envMap||Ne,Ce),ut=Z.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,St=!!ee.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Be=!!ee.morphAttributes.position,wt=!!ee.morphAttributes.normal,rn=!!ee.morphAttributes.color,Vt=bi;Z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Vt=P.toneMapping);let Ot=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Mn=Ot!==void 0?Ot.length:0,ke=qe.get(Z),Rn=w.state.lights;if(ze===!0&&(Pe===!0||E!==O)){let Jt=E===O&&Z.id===X;se.setState(Z,E,Jt)}let Pt=!1,ys=!1;Z.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==Rn.state.version||$.isBatchedMesh&&ke.batching===!1||!$.isBatchedMesh&&ke.batching===!0||$.isBatchedMesh&&ke.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&ke.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&ke.instancing===!1||!$.isInstancedMesh&&ke.instancing===!0||$.isSkinnedMesh&&ke.skinning===!1||!$.isSkinnedMesh&&ke.skinning===!0||$.isInstancedMesh&&ke.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ke.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&ke.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&ke.instancingMorph===!1&&$.morphTexture!==null||ke.envMap!==He||Z.fog===!0&&ke.fog!==Te||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==se.numPlanes||ke.numIntersection!==se.numIntersection)||ke.vertexAlphas!==ut||ke.vertexTangents!==St||ke.morphTargets!==Be||ke.morphNormals!==wt||ke.morphColors!==rn||ke.morphTargetsCount!==Mn||ke.numLightProbeGrids!==pt(w.state.lightProbeGridArray)?Pt=!0:(ke.outputColorSpace!==we||ke.toneMapping!==Vt)&&(ys=!0):(Pt=!0,ke.__version=Z.version);let Sn=ke.currentProgram;(Pt===!0||ys===!0)&&(Sn=ys===!0?qn(Z,V,$,we,Vt):Et(Z,V,$),R&&Z.isNodeMaterial&&R.onUpdateProgram(Z,Sn,ke));let Ka=!1,es=!1,Ms=!1,Rt=Sn.getUniforms(),vn=ke.uniforms;if(le.useProgram(Sn.program)&&(Ka=!0,es=!0,Ms=!0),Z.id!==X&&(X=Z.id,es=!0),Ka||O!==E){le.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Rt.setValue(H,"projectionMatrix",E.projectionMatrix),Rt.setValue(H,"viewMatrix",E.matrixWorldInverse);let gn=Rt.map.cameraPosition;gn!==void 0&&gn.setValue(H,Ge.setFromMatrixPosition(E.matrixWorld)),At.logarithmicDepthBuffer&&Rt.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Rt.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),O!==E&&(O=E,es=!0,Ms=!0)}if(ke.needsLights&&(Rn.state.sunShadowMap.length>0&&Rt.setValue(H,"sunShadowMap",Rn.state.sunShadowMap,Xe),Rn.state.directionalShadowMap.length>0&&Rt.setValue(H,"directionalShadowMap",Rn.state.directionalShadowMap,Xe),Rn.state.spotShadowMap.length>0&&Rt.setValue(H,"spotShadowMap",Rn.state.spotShadowMap,Xe),Rn.state.pointShadowMap.length>0&&Rt.setValue(H,"pointShadowMap",Rn.state.pointShadowMap,Xe)),$.isSkinnedMesh){Rt.setOptional(H,$,"bindMatrix"),Rt.setOptional(H,$,"bindMatrixInverse");let Jt=$.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Rt.setValue(H,"boneTexture",Jt.boneTexture,Xe))}$.isBatchedMesh&&(Rt.setOptional(H,$,"batchingTexture"),Rt.setValue(H,"batchingTexture",$._matricesTexture,Xe),Rt.setOptional(H,$,"batchingIdTexture"),Rt.setValue(H,"batchingIdTexture",$._indirectTexture,Xe),Rt.setOptional(H,$,"batchingColorTexture"),$._colorsTexture!==null&&Rt.setValue(H,"batchingColorTexture",$._colorsTexture,Xe));let $n=ee.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&re.update($,ee,Sn),(es||ke.receiveShadow!==$.receiveShadow)&&(ke.receiveShadow=$.receiveShadow,Rt.setValue(H,"receiveShadow",$.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&V.environment!==null&&(vn.envMapIntensity.value=V.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=Vv()),es){if(Rt.setValue(H,"toneMappingExposure",P.toneMappingExposure),ke.needsLights&&hi(vn,Ms),Te&&Z.fog===!0&&ge.refreshFogUniforms(vn,Te),ge.refreshMaterialUniforms(vn,Z,J,oe,w.state.transmissionRenderTarget[E.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Jt=x,gn=0;for(let Ai of w.state.lightProbeGridArray)Ai.texture!==null&&(Jt.textures[gn]=Ai.texture,Jt.min[gn]=Ai.boundingBox.min,Jt.max[gn]=Ai.boundingBox.max,Jt.resolution[gn]=Ai.resolution,gn++);for(let Ai in Jt)Jt[Ai].length=gn;vn.probesSH.value=Jt.textures,vn.probesMin.value=Jt.min,vn.probesMax.value=Jt.max,vn.probesResolution.value=Jt.resolution}Lr.upload(H,li(ke),vn,Xe)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Lr.upload(H,li(ke),vn,Xe),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Rt.setValue(H,"center",$.center),Rt.setValue(H,"modelViewMatrix",$.modelViewMatrix),Rt.setValue(H,"normalMatrix",$.normalMatrix),Rt.setValue(H,"modelMatrix",$.matrixWorld),Z.uniformsGroups!==void 0){let Jt=Z.uniformsGroups;for(let gn=0,Ai=Jt.length;gn<Ai;gn++){let Uu=Jt[gn];De.update(Uu,Sn),De.bind(Uu,Sn)}}return Sn}function hi(E,V){E.ambientLightColor.needsUpdate=V,E.lightProbe.needsUpdate=V,E.sunLights.needsUpdate=V,E.sunLightShadows.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function em(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(E,V,ee){let Z=qe.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),qe.get(E.texture).__webglTexture=V,qe.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ee,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,V){let ee=qe.get(E);ee.__webglFramebuffer=V,ee.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(E,V=0,ee=0){Q=E,B=V,z=ee;let Z=null,$=!1,Te=!1;if(E){let we=qe.get(E);if(we.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(H.FRAMEBUFFER,we.__webglFramebuffer),N.copy(E.viewport),q.copy(E.scissor),j=E.scissorTest,le.viewport(N),le.scissor(q),le.setScissorTest(j),X=-1;return}else if(we.__webglFramebuffer===void 0)Xe.setupRenderTarget(E);else if(we.__hasExternalTextures)Xe.rebindTextures(E,qe.get(E.texture).__webglTexture,qe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ut=E.depthTexture;if(we.__boundDepthTexture!==ut){if(ut!==null&&qe.has(ut)&&(E.width!==ut.image.width||E.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(E)}}let Ce=E.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Te=!0);let He=qe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(He[V])?Z=He[V][ee]:Z=He[V],$=!0):E.samples>0&&Xe.useMultisampledRTT(E)===!1?Z=qe.get(E).__webglMultisampledFramebuffer:Array.isArray(He)?Z=He[ee]:Z=He,N.copy(E.viewport),q.copy(E.scissor),j=E.scissorTest}else N.copy(ye).multiplyScalar(J).floor(),q.copy(ve).multiplyScalar(J).floor(),j=_e;if(ee!==0&&(Z=D),le.bindFramebuffer(H.FRAMEBUFFER,Z)&&le.drawBuffers(E,Z),le.viewport(N),le.scissor(q),le.setScissorTest(j),$){let we=qe.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,we.__webglTexture,ee)}else if(Te){let we=V;for(let Ce=0;Ce<E.textures.length;Ce++){let He=qe.get(E.textures[Ce]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ce,He.__webglTexture,ee,we)}}else if(E!==null&&ee!==0){let we=qe.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,we.__webglTexture,ee)}X=-1};function Nu(E){let V=qe.get(E);return(V.__readFormat!==E.format||V.__readType!==E.type)&&(V.__readFormat=E.format,V.__readType=E.type,V.__formatReadable=At.textureFormatReadable(E.format),V.__typeReadable=At.textureTypeReadable(E.type)),V}this.readRenderTargetPixels=function(E,V,ee,Z,$,Te,Ne,we=0){if(!(E&&E.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=qe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ce=Ce[Ne],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){le.bindFramebuffer(H.FRAMEBUFFER,Ce);try{let He=E.textures[we],ut=He.format,St=He.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+we);let Be=Nu(He);if(Be.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-Z&&ee>=0&&ee<=E.height-$&&H.readPixels(V,ee,Z,$,pe.convert(ut),pe.convert(St),Te)}finally{let He=Q!==null?qe.get(Q).__webglFramebuffer:null;le.bindFramebuffer(H.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(E,V,ee,Z,$,Te,Ne,we=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=qe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ce=Ce[Ne],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(V>=0&&V<=E.width-Z&&ee>=0&&ee<=E.height-$){le.bindFramebuffer(H.FRAMEBUFFER,Ce);let He=E.textures[we],ut=He.format,St=He.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+we);let Be=Nu(He);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,wt),H.bufferData(H.PIXEL_PACK_BUFFER,Te.byteLength,H.STREAM_READ),H.readPixels(V,ee,Z,$,pe.convert(ut),pe.convert(St),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let rn=Q!==null?qe.get(Q).__webglFramebuffer:null;le.bindFramebuffer(H.FRAMEBUFFER,rn);let Vt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await sf(H,Vt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,wt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Te),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(wt),H.deleteSync(Vt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,V=null,ee=0){let Z=Math.pow(2,-ee),$=Math.floor(E.image.width*Z),Te=Math.floor(E.image.height*Z),Ne=V!==null?V.x:0,we=V!==null?V.y:0;Xe.setTexture2D(E,0),H.copyTexSubImage2D(H.TEXTURE_2D,ee,0,0,Ne,we,$,Te),le.unbindTexture()},this.copyTextureToTexture=function(E,V,ee=null,Z=null,$=0,Te=0){let Ne,we,Ce,He,ut,St,Be,wt,rn,Vt=E.isCompressedTexture?E.mipmaps[Te]:E.image;if(ee!==null)Ne=ee.max.x-ee.min.x,we=ee.max.y-ee.min.y,Ce=ee.isBox3?ee.max.z-ee.min.z:1,He=ee.min.x,ut=ee.min.y,St=ee.isBox3?ee.min.z:0;else{let Rt=Math.pow(2,-$);Ne=Math.floor(Vt.width*Rt),we=Math.floor(Vt.height*Rt),E.isDataArrayTexture?Ce=Vt.depth:E.isData3DTexture?Ce=Math.floor(Vt.depth*Rt):Ce=1,He=0,ut=0,St=0}Z!==null?(Be=Z.x,wt=Z.y,rn=Z.z):(Be=0,wt=0,rn=0);let Ot=pe.convert(V.format),Mn=pe.convert(V.type),ke;V.isData3DTexture?(Xe.setTexture3D(V,0),ke=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Xe.setTexture2DArray(V,0),ke=H.TEXTURE_2D_ARRAY):(Xe.setTexture2D(V,0),ke=H.TEXTURE_2D),le.activeTexture(H.TEXTURE0),le.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),le.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),le.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);let Rn=le.getParameter(H.UNPACK_ROW_LENGTH),Pt=le.getParameter(H.UNPACK_IMAGE_HEIGHT),ys=le.getParameter(H.UNPACK_SKIP_PIXELS),Sn=le.getParameter(H.UNPACK_SKIP_ROWS),Ka=le.getParameter(H.UNPACK_SKIP_IMAGES);le.pixelStorei(H.UNPACK_ROW_LENGTH,Vt.width),le.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Vt.height),le.pixelStorei(H.UNPACK_SKIP_PIXELS,He),le.pixelStorei(H.UNPACK_SKIP_ROWS,ut),le.pixelStorei(H.UNPACK_SKIP_IMAGES,St);let es=E.isDataArrayTexture||E.isData3DTexture,Ms=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){let Rt=qe.get(E),vn=qe.get(V),$n=qe.get(Rt.__renderTarget),Jt=qe.get(vn.__renderTarget);le.bindFramebuffer(H.READ_FRAMEBUFFER,$n.__webglFramebuffer),le.bindFramebuffer(H.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let gn=0;gn<Ce;gn++)es&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qe.get(E).__webglTexture,$,St+gn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qe.get(V).__webglTexture,Te,rn+gn)),H.blitFramebuffer(He,ut,He+Ne,ut+we,Be,wt,Be+Ne,wt+we,H.DEPTH_BUFFER_BIT,H.NEAREST);le.bindFramebuffer(H.READ_FRAMEBUFFER,null),le.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if($!==0||E.isRenderTargetTexture||qe.has(E)){let Rt=qe.get(E),vn=qe.get(V);le.bindFramebuffer(H.READ_FRAMEBUFFER,C),le.bindFramebuffer(H.DRAW_FRAMEBUFFER,F);for(let $n=0;$n<Ce;$n++)es?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Rt.__webglTexture,$,St+$n):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Rt.__webglTexture,$),Ms?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,vn.__webglTexture,Te,rn+$n):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,vn.__webglTexture,Te),$!==0?H.blitFramebuffer(He,ut,He+Ne,ut+we,Be,wt,Be+Ne,wt+we,H.COLOR_BUFFER_BIT,H.NEAREST):Ms?H.copyTexSubImage3D(ke,Te,Be,wt,rn+$n,He,ut,Ne,we):H.copyTexSubImage2D(ke,Te,Be,wt,He,ut,Ne,we);le.bindFramebuffer(H.READ_FRAMEBUFFER,null),le.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ms?E.isDataTexture||E.isData3DTexture?H.texSubImage3D(ke,Te,Be,wt,rn,Ne,we,Ce,Ot,Mn,Vt.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(ke,Te,Be,wt,rn,Ne,we,Ce,Ot,Vt.data):H.texSubImage3D(ke,Te,Be,wt,rn,Ne,we,Ce,Ot,Mn,Vt):E.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Te,Be,wt,Ne,we,Ot,Mn,Vt.data):E.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Te,Be,wt,Vt.width,Vt.height,Ot,Vt.data):H.texSubImage2D(H.TEXTURE_2D,Te,Be,wt,Ne,we,Ot,Mn,Vt);le.pixelStorei(H.UNPACK_ROW_LENGTH,Rn),le.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Pt),le.pixelStorei(H.UNPACK_SKIP_PIXELS,ys),le.pixelStorei(H.UNPACK_SKIP_ROWS,Sn),le.pixelStorei(H.UNPACK_SKIP_IMAGES,Ka),Te===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&H.generateMipmap(ke),le.unbindTexture()},this.initRenderTarget=function(E){qe.get(E).__webglFramebuffer===void 0&&Xe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Xe.setTextureCube(E,0):E.isData3DTexture?Xe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Xe.setTexture2DArray(E,0):Xe.setTexture2D(E,0),le.unbindTexture()},this.resetState=function(){B=0,z=0,Q=null,le.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var fn={lamp:{name:"\u501F\u5149\u5BA4",house:"\u501F\u5149\u9986",track:"library",object:"\u7EB8\u706F",surface:"\u7A97\u8FB9\u684C",image:"\u706F\u7F69\u7EB9\u6837"},film:{name:"\u7A97\u8FB9\u5BA4",house:"\u501F\u5149\u9986",track:"library",object:"\u6302\u753B",surface:"\u753B\u6846",image:"\u9EC4\u660F\u753B\u9762"},bell:{name:"\u94DC\u4F5C\u95F4",house:"\u4FEE\u7406\u94FA",track:"workshop",object:"\u98CE\u94C3",surface:"\u94DC\u67B6",image:"\u94DC\u7247\u7EB9\u7406"},leaf:{name:"\u80B2\u82D7\u95F4",house:"\u6E29\u5BA4",track:"greenhouse",object:"\u5E7C\u82D7",surface:"\u82B1\u69FD",image:"\u53F6\u9762\u7EB9\u7406"}},Vs=["\u96E8\u591C\u6696\u7A97","\u6D77\u6E7E\u6668\u5149","\u79CB\u65E5\u94DC\u58F0"];function Hc(i,e=0){if(!Vs.includes(i))throw Error("\u672A\u77E5\u7684\u57CE\u5E02\u79CD\u5B50");let t=Object.fromEntries(Object.keys(fn).map(n=>[n,{style:0,image:"",music:"",turn:0}]));return t.lamp.style=[1,2].includes(e)?e:0,{id:crypto.randomUUID(),seed:i,revision:0,lastRoom:"lamp",past:[],future:[],receipts:[],retired:[],scene:{rooms:t,street:!1,garden:!1,buildings:{library:1,workshop:1,greenhouse:1}}}}function Fr(i,e){if(e.worldId!==i.id||typeof e.id!="string"||!/^[a-f0-9-]{36}$/i.test(e.id))throw Error("\u547D\u4EE4\u8EAB\u4EFD\u4E0D\u5339\u914D");if(!Number.isSafeInteger(i.revision)||i.revision<0||i.revision>=Number.MAX_SAFE_INTEGER)throw Error("\u4E16\u754C\u7248\u672C\u5F02\u5E38");if(!Object.hasOwn(fn,e.room))throw Error("\u623F\u95F4\u4E0D\u5B58\u5728");let t=JSON.stringify([e.type,e.room,e.value??null]),n=i.receipts.find(l=>l.id===e.id);if(n){if(n.signature!==t)throw Error("\u547D\u4EE4\u5185\u5BB9\u4E0D\u4E00\u81F4");return i}if(i.retired.includes(e.id))throw Error("\u8BE5\u64CD\u4F5C\u5DF2\u7ECF\u6267\u884C");if(e.revision!==i.revision)throw Error("\u4E16\u754C\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u9884\u89C8");let s=structuredClone(i),r=s.scene,a=r.rooms[e.room],{type:o,value:c}=e;if(o==="undo"||o==="redo"){let[l,h]=o==="undo"?[s.past,s.future]:[s.future,s.past];if(!l.length)throw Error("\u6CA1\u6709\u66F4\u591A\u8BB0\u5F55");h.push(s.scene),s.scene=l.pop()}else if(o==="visit"){if(!a||!r.buildings[fn[e.room].track])throw Error("\u623F\u95F4\u4E0D\u5B58\u5728");s.lastRoom=e.room}else{if(!a)throw Error("\u623F\u95F4\u4E0D\u5B58\u5728");let l=fn[e.room].track;if(o!=="building"&&!r.buildings[l])throw Error("\u5EFA\u7B51\u5C1A\u672A\u5EFA\u6210");if(o==="create"||o==="renew"||o==="remove"){if(o==="create"==!!a.style)throw Error("\u7269\u4EF6\u72B6\u6001\u5DF2\u7ECF\u6539\u53D8");a.style=o==="remove"?0:o==="create"?1:a.style%3+1,a.style||(Object.assign(a,{image:"",music:"",turn:0}),e.room==="lamp"&&(r.street=!1),e.room==="leaf"&&(r.garden=!1))}else if(o==="rotate"&&a.style)a.turn=(a.turn+1)%8;else if(o==="grow"&&a.style&&["lamp","leaf"].includes(e.room)){let h=e.room==="lamp"?"street":"garden";if(r[h])throw Error("\u8FD9\u91CC\u5DF2\u7ECF\u751F\u957F\u8FC7\u4E86");r[h]=!0}else if(["image","music"].includes(o)&&a.style&&typeof c=="string"&&/^(builtin:[0-2]|asset:[a-f0-9]{64})$/.test(c))a[o]=c;else if(o==="building"&&Number.isInteger(c)&&c>=0&&c<=3){if(r.buildings[l]=c,c===0){for(let[h,u]of Object.entries(fn))u.track===l&&Object.assign(r.rooms[h],{style:0,image:"",music:"",turn:0});l==="library"&&(r.street=!1),l==="greenhouse"&&(r.garden=!1)}}else throw Error("\u64CD\u4F5C\u4E0E\u5F53\u524D\u7269\u4EF6\u4E0D\u5339\u914D");s.past.push(structuredClone(i.scene)),s.past=s.past.slice(-24),s.future=[]}return s.revision++,s.receipts.length===48&&(s.retired.push(s.receipts.shift().id),s.retired.length>256&&(s.retired=s.retired.slice(-256))),s.receipts.push({id:e.id,signature:t}),s}var Hv=new Set(["shore","deep","stars","forest","spring","camp","waves","aurora","fireworks","citynight"]);function Vf(){let i=null,e=null,t=0,n="",s=0,r=new Map;function a(h){clearTimeout(h.retire),h.retire=null;try{h.source?.stop()}catch{}h.source?.disconnect(),h.gain?.disconnect(),h.source&&(h.source.buffer=null),h.source=null,h.gain=null}function o(h,u){if(!h.gain||!i)return;let d=h.gain.gain,f=i.currentTime;d.cancelScheduledValues(f),d.setTargetAtTime(u,f,.65)}function c(){++t,e?.abort(),e=null;for(let u of r.values())a(u);r.clear();let h=i;i=null,n="",s=0,h&&h.state!=="closed"&&h.close().catch(()=>{})}function l(h,u,d){if(!d||!Hv.has(h)){i&&c();return}let f=Math.max(0,Math.min(1,Number.isFinite(u)?u:0));if(!i&&f===0)return;if(!i){let v=globalThis.AudioContext||globalThis.webkitAudioContext;if(!v)return;try{i=new v,e=new AbortController}catch{return}}i.state==="suspended"&&i.resume().catch(()=>{});let g=n!==h||s!==f;if(n=h,s=f,g)for(let[v,y]of r)o(y,v===n?s*.55:0),v===n?(clearTimeout(y.retire),y.retire=null):y.retire||(y.retire=setTimeout(()=>{n===v||r.get(v)!==y||(a(y),r.delete(v))},3250));if(r.has(h))return;let _={},m=i,p=t;r.set(h,_),fetch(new URL(`sound/${h}.ogg`,document.baseURI),{signal:e.signal}).then(v=>{if(!v.ok)throw Error(`Ambience ${v.status}`);return v.arrayBuffer()}).then(v=>m.decodeAudioData(v)).then(v=>{if(p!==t||i!==m||m.state==="closed"||r.get(h)!==_)return;let y=m.createBufferSource(),x=m.createGain();y.buffer=v,y.loop=!0,x.gain.value=0,y.connect(x),x.connect(m.destination),_.source=y,_.gain=x,y.start(),o(_,n===h?s*.55:0)}).catch(v=>{p===t&&v.name!=="AbortError"&&console.warn("Meditation ambience unavailable:",h,v.message)})}return{update:l,stop:c}}function Hs(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Ze;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(u.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,h),l+=g}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Hf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);let g=Hf(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}}return c}function Hf(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new on(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let _=h.getComponent(d,g);o.setComponent(d+u,g,_)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function Oh(i,e){if(e===fh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ir||e===Na){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ir)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Wf(i){let e=new Map,t=new Map,n=i.clone();return qf(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function qf(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)qf(i.children[n],e.children[n],t)}var Ki=class extends gi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Wh(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new Kh(t)}),this.register(function(t){return new Jh(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Wc(t,vt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Wc(t,vt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new su(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Wi.extractUrlBase(e);a=Wi.resolveURL(l,this.path)}else a=Wi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Sr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Yf){try{a[vt.KHR_BINARY_GLTF]=new ru(e)}catch(u){s&&s(u);return}r=JSON.parse(a[vt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new du(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case vt.KHR_MATERIALS_UNLIT:a[u]=new Vh;break;case vt.KHR_DRACO_MESH_COMPRESSION:a[u]=new au(r,this.dracoLoader);break;case vt.KHR_TEXTURE_TRANSFORM:a[u]=new ou;break;case vt.KHR_MESH_QUANTIZATION:a[u]=new cu;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Wv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function $t(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var vt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Gh=class{constructor(e){this.parser=e,this.name=vt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ee(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],In);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ri(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Fs(h),l.distance=u;break;case"spot":l=new Ma(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),yi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Vh=class{constructor(){this.name=vt.KHR_MATERIALS_UNLIT}getMaterialType(){return yt}extendParams(e,t,n){let s=[];e.color=new Ee(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],In),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Dt))}return Promise.all(s)}},Hh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Wh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new rt(r,r)}return Promise.all(s)}},qh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Xh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},jh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Kh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_SHEEN}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ee(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],In)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Dt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Jh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Yh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_VOLUME}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ee().setRGB(r[0],r[1],r[2],In),Promise.all(s)}},Zh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_IOR}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},$h=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ee().setRGB(r[0],r[1],r[2],In),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Dt)),Promise.all(s)}},Qh=class{constructor(e){this.parser=e,this.name=vt.EXT_MATERIALS_BUMP}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},eu=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Ln:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},tu=class{constructor(e){this.parser=e,this.name=vt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},nu=class{constructor(e){this.parser=e,this.name=vt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},iu=class{constructor(e){this.parser=e,this.name=vt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Wc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},su=class{constructor(e){this.name=vt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Zn.TRIANGLES&&l.mode!==Zn.TRIANGLE_STRIP&&l.mode!==Zn.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let g of u){let _=new We,m=new G,p=new en,v=new G(1,1,1),y=new Un(g.geometry,g.material,d);for(let M=0;M<d;M++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,M),c.SCALE&&v.fromBufferAttribute(c.SCALE,M),y.setMatrixAt(M,_.compose(m,p,v));let x=null;for(let M in c)if(M==="_COLOR_0"){let w=c[M];y.instanceColor=new si(w.array,w.itemSize,w.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(x===null){let b=y.geometry;x=new Ze,x.name=b.name;for(let S in b.attributes)x.setAttribute(S,b.attributes[S]);for(let S in b.morphAttributes)x.morphAttributes[S]=b.morphAttributes[S];b.index!==null&&x.setIndex(b.index),x.morphTargetsRelative=b.morphTargetsRelative;for(let S of b.groups)x.addGroup(S.start,S.count,S.materialIndex);b.boundingBox!==null&&(x.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(x.boundingSphere=b.boundingSphere.clone()),x.drawRange.start=b.drawRange.start,x.drawRange.count=b.drawRange.count,x.userData=Object.assign({},b.userData),y.geometry=x}let w=c[M];x.setAttribute(M,new si(w.array,w.itemSize,w.normalized))}Ct.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Yf="glTF",za=12,Xf={JSON:1313821514,BIN:5130562},ru=class{constructor(e){this.name=vt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,za),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Yf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-za,r=new DataView(e,za),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Xf.JSON){let l=new Uint8Array(e,za+a,o);this.content=n.decode(l)}else if(c===Xf.BIN){let l=za+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},au=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=vt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=hu[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=hu[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Nr[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let _=f.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}u(f)},o,l,In,d)})})}},ou=class{constructor(){this.name=vt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},cu=class{constructor(){this.name=vt.KHR_MESH_QUANTIZATION}},qc=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,g=e*l,_=g-l,m=-2*f+3*d,p=f-d,v=1-m,y=p-d+u;for(let x=0;x!==o;x++){let M=a[_+x+o],w=a[_+x+c]*h,b=a[g+x+o],S=a[g+x]*h;r[x]=v*M+y*w+m*b+p*S}return r}},qv=new en,lu=class extends qc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return qv.fromArray(r).normalize().toArray(r),r}},Zn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Nr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},jf={9728:tn,9729:nn,9984:Zo,9985:Cr,9986:ks,9987:Bn},Kf={33071:jn,33648:fr,10497:Pn},Bh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},hu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},gs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Xv={CUBICSPLINE:void 0,LINEAR:Cs,STEP:Rs},kh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function jv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Nt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Jn})),i.DefaultMaterial}function Ws(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function yi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Kv(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Jv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Yv(i){let e,t=i.extensions&&i.extensions[vt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+zh(t.attributes):e=i.indices+":"+zh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+zh(i.targets[n]);return e}function zh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function uu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Zv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var $v=new We,du=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Wv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Vi(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new wa(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Sr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ws(r,o,s),yi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[vt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Wi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Bh[s.type],o=Nr[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new on(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Bh[s.type],l=Nr[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,m;if(f&&f!==u){let p=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,y=t.cache.get(v);y||(_=new l(o,p*f,s.count*f/h),y=new _r(_,f/h),t.cache.add(v,y)),m=new yr(y,c,d%f/h,g)}else o===null?_=new l(s.count*c):_=new l(o,d,s.count*c),m=new on(_,c,g);if(s.sparse!==void 0){let p=Bh.SCALAR,v=Nr[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,M=new v(a[1],y,s.sparse.count*p),w=new l(a[2],x,s.sparse.count*c);o!==null&&(m=new on(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,S=M.length;b<S;b++){let I=M[b];if(m.setX(I,w[b*c]),c>=2&&m.setY(I,w[b*c+1]),c>=3&&m.setZ(I,w[b*c+2]),c>=4&&m.setW(I,w[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=jf[d.magFilter]||nn,h.minFilter=jf[d.minFilter]||Bn,h.wrapS=Kf[d.wrapS]||Pn,h.wrapT=Kf[d.wrapT]||Pn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==tn&&h.minFilter!==nn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,g){t.parse(d,f,g)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(d){return new Promise(function(f,g){let _=f;t.isImageBitmapLoader===!0&&(_=function(m){let p=new ln(m);p.needsUpdate=!0,f(p)}),t.load(Wi.resolveURL(d,r.path),_,void 0,g)})})}let u=h.then(function(d){return l===!0&&o.revokeObjectURL(c),yi(d,a),d.userData.mimeType=a.mimeType||Zv(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[vt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[vt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[vt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new pi,Nn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new us,Nn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Nt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[vt.KHR_MATERIALS_UNLIT]){let u=s[vt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ee(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],In),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Dt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=ot);let h=r.alphaMode||kh.OPAQUE;if(h===kh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===kh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==yt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new rt(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==yt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==yt){let u=r.emissiveFactor;o.emissive=new Ee().setRGB(u[0],u[1],u[2],In)}return r.emissiveTexture!==void 0&&a!==yt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Dt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),yi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ws(s,u,r),u})}createUniqueName(e){let t=Bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[vt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Jf(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=Yv(l),u=s[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[vt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Jf(new Ze,l,t),l.mode===Zn.TRIANGLE_STRIP?d=d.then(f=>Oh(f,Na)):l.mode===Zn.TRIANGLE_FAN&&(d=d.then(f=>Oh(f,Ir))),s[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?jv(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let _=h[f],m=a[f],p,v=l[f];if(m.mode===Zn.TRIANGLES||m.mode===Zn.TRIANGLE_STRIP||m.mode===Zn.TRIANGLE_FAN||m.mode===void 0){let y=r.isSkinnedMesh===!0,x=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");y&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=y&&x?new la(_,v):new Ue(_,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===Zn.LINES)p=new ua(_,v);else if(m.mode===Zn.LINE_STRIP)p=new Ni(_,v);else if(m.mode===Zn.LINE_LOOP)p=new da(_,v);else if(m.mode===Zn.POINTS)p=new Hn(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Jv(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),yi(p,r),m.extensions&&Ws(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ws(s,u[0],r),u[0];let d=new tt;r.extensions&&Ws(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new cn(sn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ns(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),yi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new We;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ha(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],_=f.target,m=_.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(g),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let y=0,x=d.length;y<x;y++){let M=d[y],w=f[y],b=g[y],S=_[y],I=m[y];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let P=n._createAnimationTracks(M,w,b,S,I);if(P)for(let A=0;A<P.length;A++)p.push(P[A])}let v=new _a(r,void 0,p);return yi(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,$v)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,g=u[0];h.pivot=new G().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Mr:l.length>1?h=new tt:l.length===1?h=l[0]:h=new Ct,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),yi(h,r),r.extensions&&Ws(n,h,r),r.matrix!==void 0){let u=new We;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new tt;n.name&&(r.name=s.createUniqueName(n.name)),yi(r,n),n.extensions&&Ws(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let d=c[h];d.parent!==null?r.add(Wf(d)):r.add(d)}let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof Nn||d instanceof ln)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}gs[r.path]===gs.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(gs[r.path]){case gs.weights:h=ki;break;case gs.rotation:h=zi;break;case gs.translation:case gs.scale:h=fs;break;default:n.itemSize===1?h=ki:h=fs;break}let u=s.interpolation!==void 0?Xv[s.interpolation]:Cs,d=this._getArrayFromAccessor(n);for(let f=0,g=c.length;f<g;f++){let _=new h(c[f]+"."+gs[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=uu(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof zi?lu:qc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Qv(i,e,t){let n=e.attributes,s=new _n;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new G(c[0],c[1],c[2]),new G(l[0],l[1],l[2])),o.normalized){let h=uu(Nr[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new G,c=new G;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=uu(Nr[d.componentType]);c.multiplyScalar(_)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Fn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Jf(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=hu[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return xt.workingColorSpace!==In&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${xt.workingColorSpace}" not supported.`),yi(i,e),Qv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Kv(i,e.targets,t):i})}var Ur=[15904596,8640455,15503746],Zf=[13609080,12150601,7386271],$f={library:[-.64,-.02],workshop:[.05,-.35],greenhouse:[.62,.07]};function Qf(i){let e=new tt,t=[],n=new Map,s=new Map,r,a,o,c=!1,l,h="lamp",u=null,d=null,f=[],g=[],_=[],m=0,p=!1;function v(O){return n.has(O)||n.set(O,new Nt({color:O,roughness:.78})),n.get(O)}function y(O,N){return s.has(O)||s.set(O,N()),s.get(O)}function x(O,N,q,j,k,W,Y,oe,J){let ce=new Ue(N,v(q));return ce.position.set(j,k,W),ce.scale.set(Y,oe,J),O.add(ce),ce}let M=(O,N,q,j,k,W,Y,oe)=>x(O,y("box",()=>new yn),N,q,j,k,W,Y,oe),w=(O,N,q,j,k,W,Y,oe)=>x(O,y("cyl",()=>new Yt(.5,.5,1,20)),N,q,j,k,W,Y,oe),b=(O,N,q,j,k,W,Y,oe)=>x(O,y("sphere",()=>new Wt(.5,16,12)),N,q,j,k,W,Y,oe),S=(O,N,q,j,k,W,Y,oe)=>x(O,y("cone",()=>new ba(.5,1,7)),N,q,j,k,W,Y,oe);function I(O,N){O.traverse(q=>{q.isMesh&&(q.userData.pick=N,t.push(q))})}function P(O,N,q){w(e,8872270,O,.13*q,N,.035*q,.26*q,.035*q),b(e,6327670,O,.32*q,N,.19*q,.32*q,.19*q),b(e,8758406,O+.045*q,.37*q,N,.13*q,.2*q,.13*q)}function A(O,N,q){let[j,k]=$f[O],W=new tt;e.add(W),W.position.set(j,0,k);let Y=q.buildings[O];if(!Y){I(M(W,11441789,0,.016,0,.43,.032,.34),"house:"+O);return}let oe=.32+Y*.065;if(M(W,Zf[N],0,oe/2,0,.45,oe,.34),M(W,5786955,0,oe+.012,0,.5,.035,.39),N===1&&w(W,9787977,.14,oe+.095,-.055,.072,.19,.072),N===2){let J=S(W,11721165,0,oe+.085,0,.53,.18,.43);J.rotation.y=.4}for(let J=0;J<2;J++)for(let ce=0;ce<4;ce++){let Ie=N===0?ce===3?"film":"lamp":N===1?"bell":"leaf",ye=q.rooms[Ie],ve=M(W,ye.style?Ur[ye.style-1]:5466984,-.158+ce*.105,.105+J*.15,.175,.068,.092,.013);M(W,14076327,ve.position.x,ve.position.y-.05,.187,.081,.012,.027)}M(W,7888972,0,.095,.182,.078,.19,.018),I(W,"house:"+O)}function R(O,N,q,j=e){w(j,6186589,O,.15,N,.014,.3,.014),b(j,q,O,.31,N,.067,.075,.067)}function D(O,N,q){let j=q==="\u79CB\u65E5\u94DC\u58F0";w(e,q==="\u6D77\u6E7E\u6668\u5149"?7907757:5406339,0,-.126,0,2.74,.1,1.9),w(e,j?12294514:9742986,-.05,-.055,0,2.44,.115,1.56),M(e,12892321,-.03,.009,.29,1.98,.024,.12);for(let W=0;W<11;W++)M(e,15326402,-.91+W*.17,.024,.29,.075,.003,.011);Object.keys($f).forEach((W,Y)=>A(W,Y,O));for(let[W,Y,oe]of[[-.98,.06,.85],[-.91,-.29,.94],[-.35,-.48,1],[.37,-.5,.86],[.97,-.12,.86],[.93,.32,.7]])P(W,Y,oe);for(let W=0;W<8;W++)M(e,9926486,.8+W*.047,.018,.53,.04,.042,.13);if(r?(r.position.set(-.57,.008,.55),e.add(r)):a||(a=new Ki().loadAsync("park-island.glb").then(({scene:W})=>{let Y=new _n().setFromObject(W),oe=Y.getSize(new G),J=Y.getCenter(new G);r=new tt;let ce=.49/Math.max(oe.x,oe.z);W.scale.setScalar(ce),W.position.set(-J.x*ce,-Y.min.y*ce,-J.z*ce),r.add(W),l||(r.position.set(-.57,.008,.55),e.add(r),i())}).catch(()=>{})),(O.street||N==="lamp")&&R(-.36,.24,Ur[(O.rooms.lamp.style||1)-1]),O.garden||N==="leaf"){let W=Ur[(O.rooms.leaf.style||1)-1],Y=new tt;Y.name="city-rain-garden",e.add(Y),M(Y,5602910,.56,.014,.33,.54,.028,.22);for(let oe=0;oe<4;oe++){let J=.38+oe*.11,ce=.33+(oe%2?.045:-.035);P(J,ce,.48+oe%2*.08),b(Y,W,J,.22,ce+.02,.085,.075,.085),b(Y,16643032,J+.03,.25,ce-.01,.045,.045,.045)}}o=new tt,e.add(o),w(o,11893855,0,.04,0,.032,.08,.032),b(o,15847339,0,.098,0,.04,.04,.04),h=N==="leaf"||O.garden&&!O.street&&N!=="lamp"?"leaf":"lamp",o.position.set(h==="leaf"?.2:-.81,0,.27),c=!!N||O.street||O.garden}let C,F,B;function z(O){if(F){u==="leaf"&&(O=!1),O?F.removeFromParent():e.add(F),B&&(B.position.set(...O?[-2.5/3.5,.51/3.5,-2.96/3.5]:[-.12,.35,-.18]),B.scale.setScalar(O?.48:1));for(let N of t)N.userData.bedroomHit?N.layers.set(O?0:1):N.userData.artHit||N.layers.set(O?1:0)}}function Q(O,N,q,j){F=new tt,e.add(F);let k=O==="leaf"?2:O==="bell"?1:0,W=Zf[k];M(F,7956055,0,-.025,0,1.72,.08,1.16);for(let ve=0;ve<15;ve++)M(F,ve%2?13479303:12952190,-.8+ve*.114,.023,0,.11,.023,1.14);M(F,W,-.82,.38,0,.06,.72,1.16);for(let[ve,_e]of[[-.63,.33],[.63,.33]])M(F,W,ve,.38,-.53,_e,.72,.06);M(F,W,0,.14,-.53,.99,.24,.06),M(F,W,0,.68,-.53,1,.13,.06);for(let ve=0;ve<5;ve++)M(F,7362888,-.46+ve*.23,.45,-.53,.016,.38,.065);if(M(F,7362888,0,.42,-.53,.99,.018,.065),M(F,14666664,0,.265,-.5,1.04,.031,.16),O==="leaf"){let ve=new Nt({color:j==="leaf"?7972013:10996675,transparent:!0,opacity:.22,roughness:.25,depthWrite:!1});l=new Ue(y("box",()=>new yn),ve),l.position.set(0,.45,-.56),l.scale.set(.98,.34,.012),F.add(l),g.push({material:ve,isGlass:!0});let _e=new tt;_e.name="nursery-window-garden",F.add(_e),M(_e,j==="leaf"?3889250:5600634,0,.46,-1.12,1.35,.66,.02),M(_e,4996916,0,.29,-.84,1.16,.06,.48);let Je=Ur[(N.style||1)-1],ct=q.garden||j==="leaf";for(let ze=0;ze<5;ze++){let Pe=new tt;Pe.position.set(-.34+ze*.17,.31,-.78-ze%2*.07),w(Pe,4422745,0,.07,0,.022,.14,.022),b(Pe,6532472,0,.15,0,.115,.13,.115),ct&&(b(Pe,9359767,-.042,.2,.02,.082,.09,.082),b(Pe,Je,.036,.225,.02,.076,.076,.076),b(Pe,16774100,-.015,.245,.03,.042,.042,.042)),Pe.scale.setScalar(j==="leaf"?.25:ct?1:.38),_e.add(Pe),_.push(Pe)}if(j==="leaf"){p=!0,m=0,d=new tt,d.name="nursery-rain-preview",F.add(d);for(let ze=0;ze<18;ze++){let Pe=M(d,14480636,-.44+ze%9*.11,.58-Math.floor(ze/9)*.14,-.64-ze%3*.05,.009,.095,.009);Pe.rotation.z=-.14,Pe.userData.phase=ze*.17,f.push(Pe)}for(let ze=0;ze<2;ze++){let Pe=new Ue(y("ripple",()=>new Oi(.055,.072,24).rotateX(-Math.PI/2)),new yt({color:14874364,transparent:!0,opacity:.75,side:ot,depthWrite:!1}));Pe.position.set(-.12,.355,-.18),Pe.userData.phase=ze*.5,F.add(Pe),g.push(Pe)}}}else l=M(F,9745065,0,.45,-.59,.98,.34,.012);O==="lamp"&&q.street&&R(.28,-.565,Ur[(q.rooms.lamp.style||1)-1],F);let Y=new tt;F.add(Y),M(Y,11634530,-.12,.32,-.18,.74,.046,.38);for(let ve of[-.42,.17])for(let _e of[-.32,-.035])M(Y,8807756,ve,.17,_e,.032,.32,.032);I(Y,"object");let oe=new tt;F.add(oe),w(oe,10318673,.36,.16,.22,.25,.11,.25),w(oe,6837315,.36,.075,.22,.12,.15,.12),I(oe,"sit");for(let[ve,_e,Je,ct,ze,Pe,_t]of[["object",-2.65,.46,-3.03,1.78,.28,.92],["sit",.12,.38,-2.04,1.94,.52,2.26]]){let Ge=M(e,0,_e/3.5,Je/3.5,ct/3.5,ze/3.5,Pe/3.5,_t/3.5);Ge.visible=!1,Ge.userData.bedroomHit=!0,Ge.layers.set(1),I(Ge,ve)}if(!N.style)return;let J=new tt;B=J,e.add(J),J.position.set(-.12,.35,-.18),J.rotation.y=N.turn*Math.PI/4;let ce=N.image.startsWith("builtin:")?Number(N.image.at(-1)):N.style-1,Ie=Ur[ce],ye=[];if(O==="lamp"){w(J,7955278,0,.018,0,.2,.036,.2),ye.push(w(J,Ie,0,.142,0,.23,.22,.23));for(let ve=0;ve<8;ve++){let _e=ve*Math.PI/4;M(J,12753513,Math.sin(_e)*.113,.14,Math.cos(_e)*.113,.008,.215,.008)}w(J,9927510,0,.257,0,.22,.018,.22)}else if(O==="leaf"){w(J,11564114,0,.06,0,.22,.12,.22);for(let ve=0;ve<5;ve++){let _e=ve*1.26,Je=b(J,ve%2?8566665:5738099,Math.sin(_e)*.064,.18+ve*.02,Math.cos(_e)*.064,.1,.22,.08);Je.rotation.z=Math.cos(_e)*.55,ye.push(Je)}}else if(O==="bell"){M(J,6967619,0,.2,0,.025,.4,.025),M(J,11373409,0,.4,0,.4,.023,.024);for(let ve=0;ve<3;ve++){let _e=-.15+ve*.15;M(J,10849649,_e,.36,0,.006,.08,.006),ye.push(w(J,Ie,_e,.24,0,.041,.16+ve*.036,.041))}}else M(J,7954507,0,.18,0,.42,.35,.034),ye.push(M(J,Ie,0,.18,.022,.37,.3,.012));C=v(Ie).clone();for(let ve of ye)ve.material=C;I(J,"object"),J.traverse(ve=>ve.userData.artHit=!0)}function X(){for(let O of g)O.material.dispose();g.length=0,f.length=0,_.length=0,d=null,p=!1}return{group:e,targets:t,bedroom:z,animated:()=>!!o&&c||p,show(O,N,q,j){X(),e.clear(),t.length=0,o=null,l=null,F=null,B=null,u=N??null,C?.dispose(),C=null,N?Q(N,O.rooms[N],O,q):D(O,q,j)},texture(O){C&&(C.map=O,C.color.set(16777215),C.needsUpdate=!0)},tick(O){if(o&&c){let N=Math.min(1,O%10/5);o.position.x=h==="leaf"?.2+N*.36:-.81+N*.45}if(p){m||(m=O);let N=Math.max(0,O-m),q=Math.min(1,N/1.8),j=q*q*(3-2*q);for(let k=0;k<_.length;k++){let W=.25+.75*Math.min(1,j*(1+k*.08));_[k].scale.setScalar(W)}for(let k of f){let W=(N*1.9+k.userData.phase)%1;k.position.y=.62-W*.36}for(let k of g){if(k.isGlass)continue;let W=(N*.85+k.userData.phase)%1;k.scale.setScalar(.8+W*2.4),k.material.opacity=(1-W)*.75}}},dispose(){X(),C?.dispose(),C=null;for(let O of n.values())O.dispose();n.clear();for(let O of s.values())O.dispose();s.clear(),e.clear(),t.length=0}}}var Ga=null;function ep(){if(Ga&&Ga.state!=="closed")return Ga;let i=globalThis.AudioContext||globalThis.webkitAudioContext;if(!i)return null;try{return Ga=new i,Ga}catch{return null}}var fu=1800;function e_(){let i=[],e=[],t=[];for(let a=0;a<=12;a++){let o=(a/12-.5)*Math.PI,c=Math.sin(o),l=Math.cos(o);for(let h=0;h<=44;h++){let u=75+210*h/44,d=u*Math.PI/180;i.push(18*l*Math.sin(d),18*c,-18*l*Math.cos(d));let f=Math.min(1,Math.max(0,(Math.min(u,360-u)-75)/15));e.push(f*f*(3-2*f));let g=a*45+h;h&&a&&t.push(g-44-2,g-44-1,g,g-44-2,g,g-1)}}let r=new Ze;return r.setAttribute("position",new Se(i,3)),r.setAttribute("coverage",new Se(e,1)),r.setIndex(t),r}function t_(){let i=null,e=null,t=null,n=0;function s(){if(clearTimeout(n),e)try{e.stop(),e.disconnect()}catch{}if(t)try{t.disconnect()}catch{}e=t=null,i=null}function r(a,o){if(document.hidden)return;let c=ep();if(c)try{(!e||i!==c)&&(s(),i=c,e=i.createOscillator(),t=i.createGain(),e.type="sine",t.gain.value=0,e.frequency.value=a?196:247,e.connect(t),t.connect(i.destination),e.start()),i.resume().catch(()=>{});let l=i.currentTime,h=Math.max(.22,o),u=t.gain;if(u.cancelAndHoldAtTime)u.cancelAndHoldAtTime(l);else{let d=u.value;u.cancelScheduledValues(l),u.setValueAtTime(d,l)}e.frequency.setTargetAtTime(a?247:196,l,.24),u.linearRampToValueAtTime(.035,l+Math.min(.22,h*.4)),u.linearRampToValueAtTime(0,l+h),clearTimeout(n),n=setTimeout(s,1e3*h+200)}catch{s()}}return{play:r,close:s}}function tp(i=!0){let e=document.createElement("canvas");e.width=768,e.height=144;let t=e.getContext("2d"),n=new hn(e),s=new Ue(new Zt(.94,.176),new yt({map:n,transparent:!0,depthTest:!1,depthWrite:!1,side:ot}));s.userData.pick="@surround",s.renderOrder=10001;function r(a){t.clearRect(0,0,768,144),t.fillStyle="#183839",t.beginPath(),t.roundRect(1,1,766,142,70),t.fill(),t.fillStyle="#ffeac0",t.font="500 48px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(a?i?"\u6253\u5F00\u623F\u95F4 \xB7 180\xB0":"\u8FD4\u56DE 180\xB0 \u666F\u89C2":i?"\u5173\u95ED\u623F\u95F4 \xB7 360\xB0":"\u5C55\u5F00 360\xB0 \u5168\u666F",384,74,685),n.needsUpdate=!0}return r(!1),{mesh:s,rename:r,dispose(){s.removeFromParent(),s.geometry.dispose(),s.material.dispose(),n.dispose()}}}function np(i,e){let t=e_(),n={value:1},s=new ht({side:ot,forceSinglePass:!0,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,blending:jo,blendSrc:e?Ea:Ra,blendDst:Er,blendSrcAlpha:e?Ea:Ko,blendDstAlpha:Er,uniforms:{fade:n},vertexShader:"attribute float coverage;varying float rim;void main(){rim=coverage;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float fade;varying float rim;void main(){gl_FragColor=vec4(.058,.103,.115,rim*fade);}"}),r=new Ue(t,s);r.renderOrder=850,r.frustumCulled=!1,i.add(r);let a=new Ze;a.setAttribute("position",new Se([-1,-1,0,3,-1,0,-1,3,0],3));let o={value:0},c=new ht({blending:qi,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{fill:o},vertexShader:"void main(){gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:"uniform float fill;void main(){vec3 dusk=mix(vec3(.052,.091,.105),vec3(.095,.145,.153),.5);gl_FragColor=vec4(dusk*fill,fill);}"}),l=new Ue(a,c);l.frustumCulled=!1,l.renderOrder=-1e4,l.visible=!1,i.add(l);let h=t_(),u=!1,d=0,f=0,g=null;function _(v=!0){return u=!u,v?h.play(u,fu*Math.abs(Number(u)-d)/1e3):h.close(),u}function m(v,y,x,M=!0){let w=g===null?0:Math.max(0,Math.min(90,v-g));g=v,d=u?Math.min(1,d+w/fu):Math.max(0,d-w/fu),f=d*d*(3-2*d),n.value=1-f,o.value=f,l.visible=M&&e&&f>0,r.visible=M&&(!e||f>0)&&f<1,r.visible&&(y.updateWorldMatrix(!0,!1),r.position.copy(x).applyMatrix4(y.matrixWorld),y.getWorldQuaternion(r.quaternion)),M||(g=null)}function p(){h.close(),r.removeFromParent(),l.removeFromParent(),t.dispose(),s.dispose(),a.dispose(),c.dispose()}return{tick:m,toggle:_,dispose:p,silence:h.close,get degrees(){return u?360:180},get mix(){return f}}}var Ji=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var v=new Uint8Array(p.length),y=0;y<p.length;++y){var x=p.charCodeAt(y);v[y]=x>96?x-97:x>64?x-39:x+4}for(var M=0,y=0;y<p.length;++y)v[M++]=v[y]<60?n[v[y]]:(v[y]-60)*64+v[++y];return v.buffer.slice(0,M)}function c(p,v,y,x,M,w,b){var S=p.exports.sbrk,I=x+3&-4,P=S(I*M),A=S(w.length),R=new Uint8Array(p.exports.memory.buffer);R.set(w,A);var D=v(P,x,M,A,w.length);if(D==0&&b&&b(P,I,M),y.set(R.subarray(P,P+x*M)),S(P-S(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var v={object:new Worker(p),pending:0,requests:{}};return v.object.onmessage=function(y){var x=y.data;v.pending-=x.count,v.requests[x.id][x.action](x.value),delete v.requests[x.id]},v}function g(p){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),y=new Blob([v],{type:"text/javascript"}),x=URL.createObjectURL(y),M=u.length;M<p;++M)u[M]=f(x);for(var M=p;M<u.length;++M)u[M].object.postMessage({});u.length=p,URL.revokeObjectURL(x)}function _(p,v,y,x,M){for(var w=u[0],b=1;b<u.length;++b)u[b].pending<w.pending&&(w=u[b]);return new Promise(function(S,I){var P=new Uint8Array(y),A=++d;w.pending+=p,w.requests[A]={resolve:S,reject:I},w.object.postMessage({id:A,count:p,size:v,source:P,mode:x,filter:M},[P.buffer])})}function m(p){var v=p.data;self.ready.then(function(y){if(!v.id)return self.close();try{var x=new Uint8Array(v.count*v.size);c(y,y.exports[v.mode],x,v.count,v.size,v.source,y.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:x},[x.buffer])}catch(M){self.postMessage({id:v.id,count:v.count,action:"reject",value:M})}})}return{ready:a,supported:!0,useWorkers:function(p){g(p)},decodeVertexBuffer:function(p,v,y,x,M){c(r,r.exports.meshopt_decodeVertexBuffer,p,v,y,x,r.exports[l[M]])},decodeIndexBuffer:function(p,v,y,x){c(r,r.exports.meshopt_decodeIndexBuffer,p,v,y,x)},decodeIndexSequence:function(p,v,y,x){c(r,r.exports.meshopt_decodeIndexSequence,p,v,y,x)},decodeGltfBuffer:function(p,v,y,x,M,w){c(r,r.exports[h[M]],p,v,y,x,r.exports[l[w]])},decodeGltfBufferAsync:function(p,v,y,x,M){return u.length>0?_(p,v,y,h[x],l[M]):a.then(function(){var w=new Uint8Array(p*v);return c(r,r.exports[h[x]],w,p,v,y,r.exports[l[M]]),w})}}})();function ip(i,e){let t={value:new We},n={value:0},s=new Set;i.traverse(d=>{d.material&&s.add(d.material)});for(let d of s){let f=d.name.replace(/^Glade_/,"");(f==="Canopy"||f==="Fronds")&&(d.transparent=!1,d.alphaTest=.32,d.depthWrite=!0),d.onBeforeCompile=g=>{Object.assign(g.uniforms,{forestLocal:t,forestTime:n});let _=`uniform mat4 forestLocal; varying vec3 forestPoint;
`;g.vertexShader=_+g.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
        forestPoint=(forestLocal*modelMatrix*vec4(transformed,1.)).xyz;`),g.fragmentShader=_+`uniform float forestTime;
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
       #include <opaque_fragment>`)},d.customProgramCacheKey=()=>"rain-hollow-"+f}for(let d of e.children)d.visible=!1;let r=new Ue(new Wt(45,32,16),new ht({side:qt,depthWrite:!1,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;void main(){vec3 d=normalize(v);
     float opening=pow(max(dot(d,normalize(vec3(.42,.25,-1.))),0.),9.);
     vec3 c=mix(vec3(.040,.073,.105),vec3(.10,.17,.26),smoothstep(-.03,.48,d.y));
     c+=vec3(.073,.11,.15)*opening;gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
   }`}));r.renderOrder=-100,i.add(r);let a=211,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,c=[],l=[];for(let[d,f,g,_]of[[-.15,-4.55,1.12,23],[.6,-6.8,1.15,7],[4.2,-15,2,4],[-5,4,1.6,6]])for(let m=0;m<_;m++)c.push(d+(o()-.5)*2*g,.25+o()**1.6*1.25,f+(o()-.5)*2*g),l.push(o()*6.28);let h=new Ze;h.setAttribute("position",new Se(c,3)),h.setAttribute("phase",new Se(l,1));let u=new Hn(h,new ht({transparent:!0,depthWrite:!1,uniforms:{time:n},vertexShader:"attribute float phase;uniform float time;varying float a;void main(){vec3 p=position;p.x+=.11*sin(time*.29+phase);p.y+=.085*cos(time*.37+phase);vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;a=.22+.76*pow(.5+.5*sin(phase+time*.79),2.);gl_PointSize=clamp(42./max(1.,-mv.z),2.,7.);}",fragmentShader:"varying float a;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>=1.)discard;gl_FragColor=vec4(mix(vec3(.47,.72,.21),vec3(.91,.97,.53),1.-smoothstep(0.,.44,r)),a*(1.-smoothstep(.12,1.,r)));}"}));return i.add(u),d=>{e.updateWorldMatrix(!0,!1),t.value.copy(e.matrixWorld).invert(),n.value=d}}function sp(i){let e;try{e=new Worker("room-decoder.js")}catch{return{decoder:Ji,close(){}}}let t=new Map,n=0;function s(){e?.terminate(),e=null,i.removeEventListener("abort",s);for(let o of t.values())o.reject(new DOMException("Room closed","AbortError"));t.clear()}function r(){e?.terminate(),e=null;for(let o of t.values())o.retry();t.clear()}return e.onerror=o=>{o.preventDefault(),r()},e.onmessageerror=r,e.onmessage=({data:o})=>{let c=t.get(o.id);c&&(t.delete(o.id),o.error?c.retry():c.resolve(o.result))},i.addEventListener("abort",s,{once:!0}),{decoder:{supported:Ji.supported,ready:Ji.ready,decodeGltfBufferAsync(o,c,l,h,u){i.throwIfAborted();let d=()=>Ji.decodeGltfBufferAsync(o,c,l,h,u);return e?new Promise((f,g)=>{let _=++n,m=l.slice();t.set(_,{resolve:f,reject:g,retry:()=>d().then(f,g)});try{e.postMessage({id:_,count:o,stride:c,bytes:m,mode:h,filter:u},[m.buffer])}catch{r()}}):d()}},close:s}}var n_=new Ki().setMeshoptDecoder(Ji);async function rp(i){let{decoder:e,close:t}=sp(i),n;try{let s=await fetch("nature/seated-room.glb",{signal:i});if(!s.ok)throw Error("Room bundle "+s.status);let r=await s.arrayBuffer();i.throwIfAborted(),{scene:n}=await new Ki().setMeshoptDecoder(e).parseAsync(r,new URL(".",s.url).href)}finally{t()}return i.aborted&&(bs(n),i.throwIfAborted()),n.traverse(s=>{for(let r of[].concat(s.material??[]))r.userData.drawState&&Object.assign(r,r.userData.drawState),r.transparent||(r.forceSinglePass=!0)}),n}var i_={forest:.34,camp:.43,aurora:.42,stars:.4,fireworks:.42,citynight:.48};function s_(i,e){if(!e)return;let t=new Set;i.traverse(n=>{let s=n.material;if(!n.geometry?.hasAttribute("branchUV")||t.has(s))return;t.add(s);let r=s.onBeforeCompile,a=s.customProgramCacheKey();s.onBeforeCompile=function(o,c){r.call(this,o,c),o.uniforms.boughMap={value:e},o.vertexShader=`attribute vec2 branchUV;varying vec2 boughUV;
`+o.vertexShader.replace(/void main\s*\(\s*\)\s*\{/,h=>h+"boughUV=branchUV;");let l=`if(boughUV.x>=0.){vec4 leaf=texture2D(boughMap,boughUV);if(leaf.a<.115)discard;
       gl_FragColor.rgb*=.73+.48*clamp(leaf.g*2.5,0.,1.);}
     `;o.fragmentShader=`uniform sampler2D boughMap;varying vec2 boughUV;
`+o.fragmentShader.replace("#include <tonemapping_fragment>",l+"#include <tonemapping_fragment>")},s.customProgramCacheKey=()=>a+"|bough-cutout",s.needsUpdate=!0})}function bs(i){let e=new Set,t=new Set,n=[];i.removeFromParent(),i.traverse(r=>{r.isInstancedMesh&&n.push(r),r.geometry&&e.add(r.geometry);for(let a of[].concat(r.material||[]))t.add(a)}),n.forEach(r=>r.dispose()),e.forEach(r=>r.dispose());let s=new Set;t.forEach(r=>{for(let a of Object.values(r))a?.isTexture&&s.add(a);if(r.uniforms)for(let a of Object.values(r.uniforms))a?.value?.isTexture&&s.add(a.value);r.dispose()}),s.forEach(r=>{r.dispose(),r.source?.data?.close?.()})}function pu(i,e,t){let n=new AbortController,s=null,r=null,a=!1,o="loading",c=setTimeout(()=>{o==="loading"&&(o="fallback",n.abort(),t())},5e3);async function l(){try{let h=await fetch("nature/"+e+"-atelier.glb",{signal:n.signal});if(!h.ok)throw Error("HTTP "+h.status);let u=await h.arrayBuffer();if(a||o!=="loading")return;let d=await n_.parseAsync(u,new URL(".",h.url).href);if(a||o!=="loading"){bs(d.scene);return}r=d.scene;let f=new Set;r.traverse(m=>{for(let p of[].concat(m.material||[]))f.add(p)});let g=[...f].find(m=>m.name==="Glade_PropSurface"),_=[...f].filter(m=>m.name.startsWith("Boughs ")||m.name.startsWith("Grove bark ")||m.name==="Glade_Canopy"||m.name==="Glade_Bark");if(!g?.map||!g.normalMap||!g.roughnessMap||_.some(m=>!m.map))throw bs(r),r=null,Error("Incomplete landscape surface atlas");e==="forest"?s=ip(r,i.root):(f.forEach(m=>{m.color.multiplyScalar(i_[e]??1),e==="deep"&&m.color.multiply({r:.73,g:.93,b:1.05})}),s_(i.root,[...f].find(m=>m.name.startsWith("Boughs "))?.map)),i.root.traverse(m=>{m.userData.coarseBank&&(m.visible=!1)}),r.visible=!1,i.root.add(r),o="ready",t()}catch(h){!a&&o==="loading"&&(o="fallback",console.warn("Blender landscape unavailable",e,h.message),t())}finally{clearTimeout(c)}}return l(),{root:i.root,get ready(){return i.ready&&o!=="loading"},get error(){return i.error},get detail(){return o},update(h,u,d){i.update(h,u,d),r&&(r.visible=d),d&&s&&s(h)},dispose(){a=!0,clearTimeout(c),n.abort(),r&&bs(r),i.dispose()}}}function ap(i=0){let e=(Math.imul(i+1,2654435761)^2654435769)>>>0;function t(){return e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296}function n(F,B){return F+(B-F)*t()}let s=new tt,r=new G(0,1,0),a=n(3.9,5.3),o=n(.5,1.2),c=t()*Math.PI*2,l=Math.cos(c),h=Math.sin(c),u=6+Math.floor(t()*4),d=n(.16,.2),f=d*.55;function g(F){let B=Math.pow(F,1.7);return new G(l*o*B,F*a,h*o*B)}function _(F){return d+(f-d)*F}let m=new Nt({color:9071178,roughness:.95}),p=new Nt({color:7690558,roughness:.95});for(let F=0;F<u;F++){let B=F/u,z=(F+1)/u,Q=g(B),X=g(z),O=new G().subVectors(X,Q),N=O.length();O.normalize();let q=new Yt(_(z),_(B),N*1.08,7,1,!0),j=new Ue(q,F%2===0?m:p);j.quaternion.setFromUnitVectors(r,O),j.position.copy(Q).add(X).multiplyScalar(.5),s.add(j)}let v=new tt,y=g(1),x=g(1-1/u),M=new G().subVectors(y,x).normalize();v.position.copy(y),v.quaternion.setFromUnitVectors(r,M),s.add(v);let w=new Ee(2972714).lerp(new Ee(3832373),t()),b=w.clone().offsetHSL(.01,.05,.035),S=new Nt({color:w,roughness:.9,side:ot}),I=new Nt({color:b,roughness:.9,side:ot});function P(F,B){let z=[],Q=[],X=[],O=2.4/F;function N(j,k,W,Y){let oe=z.length/3;return z.push(j,k,W),Q.push(Y,Y*.97,Y*.79),oe}for(let j=0;j<=20;j++){let k=j/20,W=k*F,Y=O*Math.sin(W),oe=O*(1-Math.cos(W)),J=.026*(1-.82*k),ce=N(-J,Y,oe,1.2);N(J,Y,oe,.98),j&&X.push(ce-2,ce-1,ce,ce-1,ce+1,ce)}for(let j=0;j<19;j++)for(let k of[-1,1]){let W=.06+(j+n(0,.4))*.047,Y=W*F,oe=O*Math.sin(Y),J=O*(1-Math.cos(Y)),ce=(.12+.42*Math.sin(Math.PI*W)**.65)*n(.79,1.1),Ie=.16+.19*W,ye=.038+.019*(1-W),ve=n(.7,1.14),_e=k*ce,Je=Ie*Math.cos(Y),ct=Ie*Math.sin(Y)+ce*B,ze=N(0,oe,J,ve*.63);N(_e*.48,oe+.5*Je-ye,J+.5*ct,ve*.75),N(_e*.46,oe+.54*Je,J+.55*ct+ye*.36,ve),N(_e*.43,oe+.55*Je+ye,J+.51*ct,ve*.93),N(_e,oe+Je-ce*.22,J+ct+ce*.26,ve*.94),X.push(ze,ze+1,ze+2,ze,ze+2,ze+3,ze+1,ze+4,ze+2,ze+2,ze+4,ze+3)}let q=new Ze;return q.setAttribute("position",new Se(z,3)),q.setAttribute("color",new Se(Q,3)),q.setIndex(X),q.computeVertexNormals(),q}let A=11+Math.floor(t()*3);for(let F=0;F<A;F++){let B=F/A*Math.PI*2+n(-.25,.25),z=t(),Q=.4+z*.95,X=.85+z*.8+n(-.1,.1),O=new Ue(P(X,n(.15,.3)),F%2===0?S:I);O.scale.setScalar(n(.85,1.1)),O.rotation.order="YXZ",O.rotation.y=B,O.rotation.x=Q,O.rotation.z=n(-.15,.15),O.position.y=.05,v.add(O)}let R=new Nt({color:6047017,roughness:.85}),D=new Wt(.11,7,5),C=2+Math.floor(t()*3);for(let F=0;F<C;F++){let B=new Ue(D,R),z=t()*Math.PI*2,Q=n(.12,.22);B.position.set(Math.cos(z)*Q,n(-.14,-.04),Math.sin(z)*Q),B.scale.setScalar(n(.8,1.1)),v.add(B)}return s.traverse(function(F){F.isMesh&&(F.castShadow=!0)}),s}function Xc(i){let e=[],t=[],n=[],s=i==="stars",r=i==="deep",a=(s?[1976374,3753044,5595248]:r?[2713203,3306882,4358283]:[7761241,7636087,10726320]).map(c=>new Ee(c));for(let c=0;c<3;c++){let l=e.length/3,h=192;for(let u=0;u<=h;u++){let d=u/h*Math.PI*2,f=Math.max(0,Math.cos(d*3+c*1.7)*.38+Math.sin(d*5+.65)*.27+.42),g=Math.sin(d*13+.9*c)*.23+Math.sin(d*29+c)*.1+Math.cos(d*47)*.06,_=19+c*5+1.9*Math.sin(d*5+c),m=r?1.4+1.2*f+g:Math.max(-.15,(c===0?2.3:3.8)*f+g-.57),p=Math.max(0,m)*.042*(Math.sin(d*73+c)+.7*Math.sin(d*86-c)),v=Math.sin(d),y=-Math.cos(d);for(let x=0;x<3;x++){let M=x*.5,w=_+M*(c===0?3.2:2.3);e.push(v*w,x===0?-.25:(m+p)*(x===1?.53:1),y*w);let b=a[c].clone().multiplyScalar(.65+.35*M+.12*Math.sin(d*12+.8*M)+.085*Math.sin(d*38+1.7*M));t.push(b.r,b.g,b.b)}if(u)for(let x=0;x<2;x++){let M=l+u*3+x;n.push(M-3,M,M-2,M,M+1,M-2)}}}let o=new Ze;return o.setAttribute("position",new Se(e,3)),o.setAttribute("color",new Se(t,3)),o.setIndex(n),new Ue(o,new yt({vertexColors:!0,side:ot}))}function op(i){let e=[],t=[],n=[],s=[],r=[3965540,4621939,6851940,5472105].map(c=>new Ee(c));for(let c=0;c<60;c++){let l=i()*Math.PI*2,h=3+i()*11,u=Math.cos(l)*h,d=Math.sin(l)*h;for(let f=0;f<4;f++){let g=.38+i()*1.55,_=(i()-.5)*.85,m=.035+i()*.08,p=i()*6.28,v=Math.cos(p),y=Math.sin(p),x=r[(c+f)%r.length],M=e.length/3;for(let w=0;w<7;w++){let b=w/6,S=Math.sin(b*6+p)*.13*b+b*b*_,I=m*(.15+.85*Math.sin(Math.PI*b)**.68)*(1-.6*b);for(let P of[-1,1]){e.push(u+v*(I*P+S)-y*b*.16,-.8+g*b,d+y*(I*P+S)+v*b*.16),s.push(b*b);let A=x.clone().multiplyScalar(.46+.52*b+.08*P);t.push(A.r,A.g,A.b)}if(w){let P=M+w*2;n.push(P-2,P,P-1,P,P+1,P-1)}}}}let a=new Ze;a.setAttribute("position",new Se(e,3)),a.setAttribute("color",new Se(t,3)),a.setAttribute("bend",new Se(s,1)),a.setIndex(n);let o=new ht({vertexColors:!0,side:ot,uniforms:{time:{value:0}},vertexShader:`attribute float bend;uniform float time;varying vec3 tint;
 void main(){vec3 p=position;p.x+=bend*.16*sin(p.z*.8+time*.47);p.z+=bend*.08*cos(p.x+time*.38);tint=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 tint;void main(){gl_FragColor=vec4(tint,1.);
 #include <colorspace_fragment>
 }`});return new Ue(a,o)}var mu=`
vec2 skyUV(vec3 n){
 return vec2(fract(.5+(atan(n.x,-n.z)+.382)/6.2831853),clamp(asin(clamp(n.y,0.,1.))*.63662,.002,.998));
}`,gu=`
varying vec3 p,eye;
void main(){
 p=position;
 vec4 view=modelViewMatrix*vec4(position,1.);
 eye=vec3(dot(-view.xyz,modelViewMatrix[0].xyz),dot(-view.xyz,modelViewMatrix[1].xyz),dot(-view.xyz,modelViewMatrix[2].xyz));
 gl_Position=projectionMatrix*view;
}`,cp=`
varying vec3 p,eye;
uniform float t,detailMix,skyMix;
uniform sampler2D detailMap,skyMap;
uniform int kind;
`+mu+`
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
}`,lp=`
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
}`;var r_=new Ki().setMeshoptDecoder(Ji),a_=new G(-.37,.28,-.92).normalize(),o_=i=>new Ee(i),c_={shore:[4288154,16499601,5667714],deep:[3575449,1335924,1191746],stars:[725035,5595268,1647160]};function l_(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function h_(i,e){let[t,n,s]=c_[i].map(o_),r=new ht({side:qt,depthWrite:!1,transparent:!0,uniforms:{...e,top:{value:t},horizon:{value:n},bottom:{value:s},sunDir:{value:a_},alpha:{value:0},kind:{value:["shore","deep","stars"].indexOf(i)}},vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:mu+`uniform sampler2D skyMap,detailMap;uniform float skyMix,detailMix,t; varying vec3 dir; uniform vec3 top,horizon,bottom,sunDir; uniform float alpha; uniform int kind;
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
 }`}),a=new Ue(new Wt(46,34,16),r);return a.renderOrder=-100,a}function u_(i,e){let t=[],n=[],s=new G;for(let o=0;o<2e3;o++){s.set(e()-.5,e(),e()-.5).normalize().multiplyScalar(39),t.push(s.x,s.y,s.z);let c=.17+.82*e()**2;n.push(c,c*(.84+.15*e()),c*(.77+.24*e()))}let r=new Ze;r.setAttribute("position",new Se(t,3)),r.setAttribute("color",new Se(n,3));let a=new Hn(r,new pi({size:.13,vertexColors:!0,sizeAttenuation:!0,transparent:!0,depthWrite:!1}));a.renderOrder=-90,i.add(a)}function hp(i,e){let t=new Zt(75,75);t.rotateX(-Math.PI/2);let n=new ht({uniforms:{...e,kind:{value:i==="stars"?1:0}},vertexShader:gu,fragmentShader:cp}),s=new Ue(t,n);return s.position.y=-.08,s}function d_(i,e,t,n){let s=new Un(e,new Nt({color:t,flatShading:!0,roughness:.88}),n.length),r=new Ct;return n.forEach(([a,o,c,l,h,u,d=0],f)=>{r.position.set(a,o,c),r.scale.set(l,h,u),r.rotation.z=d,r.updateMatrix(),s.setMatrixAt(f,r.matrix)}),i.add(s),s}function f_(i){let e=ap(4);e.scale.setScalar(.75),e.position.set(-3.6,-.12,-3.5),e.rotation.y=-.65,e.updateMatrixWorld(!0);let t=new Map;e.traverse(n=>{if(!n.isMesh)return;let s=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();s.applyMatrix4(n.matrixWorld),s.deleteAttribute("uv");let r=n.material.color.getHex();t.has(r)||t.set(r,[]),t.get(r).push(s)});for(let[n,s]of t){let r=Hs(s);if(r){let a=new Ue(r,new Nt({color:n,side:ot,vertexColors:r.hasAttribute("color")}));i.add(a)}for(let a of s)a.dispose()}bu(e)}function bu(i){let e=new Set,t=new Set,n=new Set;i.traverse(s=>{s.isInstancedMesh&&s.dispose(),s.geometry&&e.add(s.geometry);for(let r of[].concat(s.material||[])){t.add(r);for(let a of Object.values(r))a?.isTexture&&n.add(a)}}),n.forEach(s=>{s.dispose(),s.source?.data?.close?.()}),t.forEach(s=>s.dispose()),e.forEach(s=>s.dispose())}function up(i,e){let t={t:{value:0},skyMap:{value:null},detailMap:{value:null},skyMix:{value:0},detailMix:{value:0}},n=new tt,s=new tt,r=h_(i,t);n.add(r,s);let a=[],o={},c=new AbortController;async function l(v){let y=await fetch("nature/"+v,{signal:c.signal});if(!y.ok)throw Error(v+" HTTP "+y.status);return y}async function h(v,y,x){let M;try{let w=await(await l(v)).blob();if(!d)return;M=URL.createObjectURL(w);let b=await new Vi().loadAsync(M);if(!d){b.dispose();return}b.wrapS=Pn,y==="detailMap"?b.wrapT=Pn:b.colorSpace=Dt,a.push(b),t[y].value=b,o[x]=null,e()}catch(w){d&&console.warn("Optional environment texture unavailable:",v,w.message)}finally{M&&URL.revokeObjectURL(M)}}let u=l_(18341),d=!0,f,g,_,m=!1,p="";if(h("water-detail.png","detailMap","detailMix"),i==="shore"&&h("evening-sky.jpg","skyMap","skyMix"),s.add(Xc(i)),i==="stars"&&(u_(s,u),f=hp(i,t),s.add(f),m=!0),i==="shore"&&(f=hp(i,t),s.add(f),f_(s)),i==="deep"){let v=new Zt(75,75,36,36);v.rotateX(-Math.PI/2);let y=v.getAttribute("position");for(let S=0;S<y.count;S++){let I=y.getX(S),P=y.getZ(S);y.setY(S,-.75+.12*Math.sin(I*1.2+P*.9)+.18*Math.sin(P*.45+I*.3))}s.add(new Ue(v,new ht({uniforms:t,vertexShader:gu,fragmentShader:lp}))),_=op(u),s.add(_);let x=[];for(let S=0;S<45;S++){let I=u()*6.283,P=3+u()*14;x.push([Math.cos(I)*P,-.68,Math.sin(I)*P,.45+u()*.8,.25+u()*.35,.68])}d_(s,new ds(1,1),10062709,x).userData.coarseBank=!0;let M=new Ze,w=[],b=[];for(let S=0;S<11;S++){let I=u()*19-9,P=-3-u()*10,A=.35+u()*.65;w.push(I-A,7,P,I-2*A-2,-.55,P+.5,I+A,7,P,I+A,7,P,I-2*A-2,-.55,P+.5,I+2*A-2,-.55,P+.5),b.push(0,1,0,0,1,1,1,1,0,0,1,0)}M.setAttribute("position",new Se(w,3)),M.setAttribute("uv",new Se(b,2)),s.add(new Ue(M,new ht({uniforms:t,transparent:!0,depthWrite:!1,side:ot,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform float t;void main(){float a=sin(v.x*3.14159);gl_FragColor=vec4(.48,.88,.78,.105*a*a*smoothstep(0.,.73,v.y)*(.84+.16*sin(v.y*4.+t*.32)));}"})))}if(i!=="stars"){let v=i==="deep";l((v?"emperor_angelfish":"coast_land_rocks_03_lod2")+".glb").then(x=>x.arrayBuffer()).then(x=>r_.parseAsync(x,new URL("nature/",document.baseURI).href)).then(({scene:x})=>{if(!d){bu(x);return}let M=new _n().setFromObject(x),w=M.getSize(new G),b=M.getCenter(new G),S=(v?.82:3.4)/Math.max(w.x,w.y,w.z);x.scale.setScalar(S),x.position.copy(b).multiplyScalar(-S);let I=new tt;if(I.add(x),v){g=new tt,I.updateMatrixWorld(!0);let P=new Ct,A=new We;I.traverse(R=>{if(!R.isMesh)return;let D=new Un(R.geometry,R.material,7);for(let C=0;C<7;C++)P.position.set(C%4*.81,C%3*.21,-Math.floor(C/3)*.77),P.rotation.y=.18*Math.sin(C*3),P.scale.setScalar(.74+.26*Math.cos(C*2)),P.updateMatrix(),D.setMatrixAt(C,A.multiplyMatrices(P.matrix,R.matrixWorld));g.add(D)}),s.add(g)}else{x.traverse(P=>{P.isMesh&&P.material.color.multiplyScalar(.48)});for(let[P,A,R,D]of[[-4,.15,-3.4,1],[7,.1,-8,.62],[-6,.1,2,.67]]){let C=I.clone(!0);C.position.set(P,A,R),C.scale.setScalar(D),s.add(C)}}m=!0,e()}).catch(x=>{d&&(p=String(x?.message||"\u6A21\u578B\u8BFB\u53D6\u5931\u8D25"),e())})}return{root:n,update(v,y,x){r.material.uniforms.alpha.value=y,r.visible=y>.001,s.visible=x,t.t.value=v;for(let M in o)o[M]===null&&(o[M]=v),t[M].value=Math.min(1,Math.max(0,(v-o[M])/.7));_&&(_.material.uniforms.time.value=v),g&&(g.position.set(-2.6+Math.sin(v*.095)*1.65,1.15+.16*Math.sin(v*.35),-3.9),g.rotation.y=.5+.12*Math.sin(v*.14))},get ready(){return m},get error(){return p},dispose(){d=!1,c.abort(),n.removeFromParent(),bu(n),a.forEach(v=>v.dispose())}}}function*dp(){let i=new tt,e=new Map,t=new We,n=new en,s=407,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;function*a(A){let R=document.createElement("canvas");R.width=R.height=128;let D=R.getContext("2d");D.fillStyle="#e7e1d5",D.fillRect(0,0,128,128);for(let F=0;F<750;F++){D.globalAlpha=.025+r()*.075,D.strokeStyle=F%2?"#534b42":"#ffffff",D.lineWidth=.4+r()*.6;let B=r()*128,z=r()*128;D.beginPath(),D.moveTo(B,z),A==="wood"?D.bezierCurveTo(B+20,z+r()*3,B+54,z-2,B+90,z):A==="cloth"?(D.moveTo(F%128,0),D.lineTo(F%128,128),F%2&&(D.moveTo(0,F%128),D.lineTo(128,F%128))):D.lineTo(B+r()*3,z+r()*2),D.stroke(),F%24===23&&(yield)}D.globalAlpha=1;let C=new hn(R);return C.colorSpace=Dt,C.wrapS=C.wrapT=Pn,yield C,C}let o={wood:new Nt({map:yield*a("wood"),vertexColors:!0,roughness:.86}),plaster:new Nt({map:yield*a("plaster"),vertexColors:!0,roughness:1}),cloth:new Nt({map:yield*a("cloth"),vertexColors:!0,roughness:1}),solid:new Nt({vertexColors:!0,roughness:.76}),linen:new Nt({map:yield*a("cloth"),vertexColors:!0,roughness:1,transparent:!0,opacity:.82,side:ot})},c=new yn,l=new Yt(.5,.5,1,12),h=new Wt(.5,10,7);function u(A,R,D,C,F,B,z,Q,X,O=0,N=0){let q=A.clone().toNonIndexed();n.setFromEuler(new ii(0,N,O)),t.compose(new G(C,F,B),n,new G(z,Q,X)),q.applyMatrix4(t);let j=q.attributes.position.count,k=new Ee(D),W=new Float32Array(j*3);for(let Y=0;Y<j;Y++)W.set([k.r,k.g,k.b],Y*3);q.setAttribute("color",new on(W,3)),e.has(R)||e.set(R,[]),e.get(R).push(q)}let d=(A,R,D,C,F,B,z,Q,X=0,O=0)=>u(c,A,R,D,C,F,B,z,Q,X,O),f=(A,R,D,C,F,B)=>u(l,"solid",A,R,D,C,F,B,F);d("plaster",14075303,.84,.385,0,.055,.77,1.18),d("plaster",13351324,0,.385,.57,1.72,.77,.055),d("plaster",15128767,0,.754,0,1.74,.045,1.18);for(let A of[-.44,-.2,.04,.28,.52])d("wood",7890002,0,.722,A,1.7,.032,.024);for(let A of[-.795,.808]){d("wood",8218966,A,.067,0,.018,.068,1.13),d("wood",11902588,A,.244,0,.018,.014,1.13);for(let R of[-.43,.02,.47])d("wood",12823687,A,.15,R,.018,.14,.015)}d("wood",9007964,0,.068,.535,1.65,.07,.018),yield,d("cloth",9349792,.09,.038,.25,.91,.005,.44);for(let A of[.052,.075,.425,.447])d("cloth",14207653,.09,.041,A,.88,.0015,.008);for(let A of[-.365,.545])for(let R=0;R<21;R++)d("cloth",12039584,A,.039,.06+R*.019,.026,.002,.003);yield,d("wood",7692620,0,.672,-.468,1.32,.014,.018);for(let A of[-1,1])for(let R=0;R<7;R++){let D=A*(.51+R*.019);u(l,"linen",R%2?14800830:15261125,D,.452,-.462+R%2*.004,.028,.405,.021)}let g=document.createElement("canvas");g.width=256,g.height=128;let _=g.getContext("2d"),m=_.createLinearGradient(0,0,0,128);m.addColorStop(0,"#8aafb8"),m.addColorStop(.64,"#d6d8ba"),m.addColorStop(1,"#e9c49b"),_.fillStyle=m,_.fillRect(0,0,256,128),_.fillStyle="rgba(255,242,213,.46)";for(let[A,R,D,C]of[[37,22,45,7],[125,31,64,9],[214,17,29,5]])_.beginPath(),_.ellipse(A,R,D,C,0,0,Math.PI*2),_.fill();let p=new hn(g);p.colorSpace=Dt;let v=new Ue(new Zt(.98,.34),new yt({map:p}));v.position.set(0,.45,-.579),i.add(v);for(let A=0;A<7;A++){let R=-.422+A*.135,D=[.095,.147,.115,.172,.128,.1,.148][A],C=.282+D/2;d("solid",[10988192,12037528,11646627,10660251,12692628,11122345,11971992][A],R,C,-.573,.118,D,.007),d("solid",8359303,R,.282+D+.004,-.571,.126,.012,.008);for(let F=0;F<2;F++)for(let B=0;B<3;B++)d("solid",(F+B+A)%4?7572615:14008207,R-.035+B*.035,.306+F*.038,-.567,.018,.025,.004)}for(let[A,R,D]of[[-.44,.398,.13],[-.3,.366,.15],[-.18,.354,.1],[.43,.396,.12]]){d("solid",8227186,A,R-.043,-.562,.008,.09,.005);for(let C=0;C<3;C++)u(h,"solid",C%2?9609604:7638908,A+(C-1)*D*.24,R+C%2*.02,-.558,D*.62,.08,.009)}yield;for(let A of[.31,.54]){d("wood",10058585,-.714,A,-.06,.17,.018,.56);for(let R of[-.25,.12])d("wood",7100999,-.762,A-.035,R,.054,.065,.017)}for(let A=0;A<5;A++)d("cloth",[6913654,12692869,9335910,11973786,4811628][A],-.71,.371,-.22+A*.029,.085,.105-A*.006,.024,0,0);f(11770492,-.71,.588,.08,.075,.078),f(7242099,-.705,.576,-.17,.06,.053),yield,d("wood",7166279,.803,.472,-.1,.017,.265,.34),d("cloth",14734780,.792,.472,-.1,.006,.239,.313);for(let A=0;A<13;A++){let R=-.238+A*.022,D=.03+.025*Math.sin(A*.8)+r()*.018;d("solid",8230280,.787,.435+D/2,R,.003,D,.024)}d("solid",13018232,.784,.537,-.02,.003,.035,.035),d("wood",9598548,.675,.146,.27,.23,.22,.43),d("wood",11373926,.675,.266,.27,.25,.022,.45);for(let A of[.17,.37])d("wood",8217932,.554,.148,A,.008,.177,.18),f(5525313,.545,.151,A,.016,.016);yield,d("wood",6968642,.12,.348,-.16,.19,.014,.13,0,.1);for(let A of[-.195,-.12])f(14012344,.13,.365,A,.039,.026),f(7103314,.13,.379,A,.027,.002);d("cloth",12891029,-.32,.351,-.15,.11,.009,.14,0,-.14),yield,f(10978917,.58,.097,-.33,.13,.125),f(5328444,.58,.164,-.33,.115,.01);for(let A=0;A<11;A++){yield;let R=A*2.4,D=.13+r()*.11,C=.58+Math.sin(R)*.065,F=-.33+Math.cos(R)*.055;d("solid",6518106,(C+.58)/2,.16+D*.36,(F-.33)/2,.005,D*.8,.005,-Math.sin(R)*.22),u(h,"solid",A%2?8165495:5141341,C,.16+D*.72,F,.055,D,.025,Math.sin(R)*.45,R)}yield,d("wood",9139030,-.34,.11,.444,.47,.15,.17),d("cloth",11971723,-.34,.197,.444,.46,.035,.175),u(h,"cloth",7638401,-.4,.239,.438,.18,.068,.14,.08);for(let A=0;A<4;A++)d("cloth",A%2?13156259:11050368,-.15+A*.017,.212,.45,.022,.034,.17);yield;for(let[A,R]of e){yield;let D=Hs(R);R.forEach(C=>C.dispose()),i.add(new Ue(D,o[A]))}c.dispose(),l.dispose(),h.dispose(),yield;let y=document.createElement("canvas");y.width=512,y.height=256;let x=y.getContext("2d"),M=x.createRadialGradient(126,100,15,126,100,145);M.addColorStop(0,"rgba(255,222,154,.32)"),M.addColorStop(1,"rgba(255,222,154,0)"),x.fillStyle=M,x.fillRect(0,0,256,256),x.fillStyle="rgba(255,230,176,.28)";for(let A=0;A<2;A++)for(let R=0;R<4;R++){let D=39+R*43,C=32+A*77;x.beginPath(),x.moveTo(D,C),x.lineTo(D+36,C),x.lineTo(D+64,C+64),x.lineTo(D+23,C+64),x.closePath(),x.fill()}let w=x.createRadialGradient(384,128,5,384,128,116);w.addColorStop(0,"rgba(44,36,27,.34)"),w.addColorStop(.45,"rgba(44,36,27,.18)"),w.addColorStop(1,"rgba(44,36,27,0)"),x.fillStyle=w,x.fillRect(256,0,256,256);let b=new hn(y);b.colorSpace=Dt,yield b;let S=[];function I(A,R,D,C,F,B=!0,z=!1){let Q=new Zt(C,F),X=Q.attributes.uv;for(let O=0;O<X.count;O++)X.setX(O,X.getX(O)*.496+.002+(B?.5:0));Q.rotateX(z?Math.PI/2:-Math.PI/2),Q.translate(A,R,D),S.push(Q)}I(-.18,.043,.04,.95,.82,!1),I(-.12,.344,-.18,.33,.22),I(.12,.344,-.16,.25,.17),I(-.32,.344,-.15,.16,.19),I(.58,.0357,-.33,.22,.19),I(.36,.044,.22,.37,.3);for(let A of[-.44,-.2,.04,.28,.52])I(0,.7311,A,1.68,.095,!0,!0);for(let A of[.3005,.5305])I(-.714,A,-.06,.17,.55,!0,!0);let P=Hs(S);return S.forEach(A=>A.dispose()),i.add(new Ue(P,new yt({map:b,transparent:!0,opacity:.68,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}))),i.name="seated-room-detail",i.userData={materialBatches:e.size,generatedTextures:6,drawCalls:7},i}function fp(i,e){let t={value:new We},n={value:1},s=new WeakMap,r=/void\s+main\s*\(\s*(?:void)?\s*\)\s*\{/;function a(h,u){if(s.has(h)){s.get(h).value=u;return}let d={value:u},f=h.onBeforeCompile,g=h.customProgramCacheKey();h.onBeforeCompile=function(_,m){f.call(this,_,m),Object.assign(_.uniforms,{gateMatrix:t,gateEye:{value:e},gateEdge:n,gateSide:d});let p=_.vertexShader.lastIndexOf("}"),v=`
       vec3 gateView=vec3((gl_Position.x+projectionMatrix[2][0]*gl_Position.w)/projectionMatrix[0][0],
         (gl_Position.y+projectionMatrix[2][1]*gl_Position.w)/projectionMatrix[1][1],-gl_Position.w);
       gateRay=mat3(gateMatrix)*(gateView*mat3(viewMatrix));
       gateOrigin=(gateMatrix*vec4(cameraPosition,1.)).xyz-gateEye;
     `;_.vertexShader=`uniform mat4 gateMatrix; uniform vec3 gateEye; varying vec3 gateRay,gateOrigin;
`+_.vertexShader.slice(0,p)+v+_.vertexShader.slice(p),_.fragmentShader=`uniform float gateEdge,gateSide; varying vec3 gateRay,gateOrigin;
`+_.fragmentShader.replace(r,y=>y+`
       if(gateSide!=0.){
         vec3 ray=normalize(gateRay);float b=dot(ray,gateOrigin);
         float distanceToRim=-b+sqrt(max(0.,b*b-dot(gateOrigin,gateOrigin)+16.));
         vec3 point=gateOrigin+ray*max(.001,distanceToRim);
         if(gateSide*(-normalize(point).z-gateEdge)<0.)discard;
       }
     `)},h.customProgramCacheKey=()=>g+"|seat-aperture",h.needsUpdate=!0,s.set(h,d)}function o(h,u){h?.traverse(d=>{for(let f of[].concat(d.material||[]))a(f,u)})}let c=new Ue(new Wt(4,48,32),new ht({side:qt,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{angle:{value:0},clock:{value:0},strength:{value:0}},vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;uniform float angle,clock,strength;void main(){
    vec3 d=normalize(dir);float a=acos(clamp(-d.z,-1.,1.)),b=atan(d.y,d.x);
    float delta=a-angle; if(abs(delta)>.083)discard;
    float curl=.006*sin(11.*b+clock*.75)+.003*sin(23.*b-clock);
    float silk=exp(-abs(delta-curl)*230.);
    float filament=exp(-abs(delta+.014+.004*sin(17.*b+clock))*390.);
    float dust=pow(max(0.,sin(61.*b-clock*1.7)*cos(9.*b+clock)),6.)*exp(-abs(delta-.028)*95.);
    float glow=.18*exp(-abs(delta)*45.);
    vec3 color=mix(vec3(.38,.83,.8),vec3(1.,.72,.35),.5+.5*sin(3.*b+clock*.15));
    gl_FragColor=vec4(color,min(.9,silk*.83+filament*.38+dust+glow)*strength);
  }`}));c.position.copy(e),c.visible=!1,c.renderOrder=3,i.add(c);function l(h,u){i.updateWorldMatrix(!0,!1),t.value.copy(i.matrixWorld).invert();let d=Math.PI*h;n.value=Math.cos(d),c.visible=h>.001&&h<.999,c.material.uniforms.angle.value=d,c.material.uniforms.clock.value=u,c.material.uniforms.strength.value=Math.min(1,h*20,(1-h)*20)}return{assign:o,prepare:a,rim:c,update:l,disable(h){s.has(h)&&(s.get(h).value=0)}}}function pp(){let i=[],e=[],t=[],n=[[-.17,.01,.33,.11,.4],[.12,-.08,.46,.13,1.8],[-.07,-.1,.59,.11,2.6],[.04,.12,.37,.1,3.2],[.21,.06,.29,.085,4.1],[-.21,-.11,.22,.085,5.2],[.02,-.01,.72,.1,6.4]];for(let[a,o,c,l,h]of n){let u=i.length/3;for(let d=0;d<=9;d++){let f=d/9,g=l*(.51+.68*Math.sin(Math.PI*f**.7))*(1-f*.98);for(let _=0;_<7;_++){let m=_*Math.PI*2/7+h+.76*f;if(i.push(a+g*Math.cos(m)+.1*f*f*Math.sin(h+3*f),c*f,o+g*Math.sin(m)+.055*f*Math.cos(h+f)),e.push(f,h,m),d){let p=u+d*7+_,v=u+d*7+(_+1)%7;t.push(p-7,p,v-7,v-7,p,v)}}}}let s=new Ze;s.setAttribute("position",new Se(i,3)),s.setAttribute("profile",new Se(e,3)),s.setIndex(t);let r=new ht({transparent:!0,depthWrite:!1,blending:Us,side:ot,uniforms:{t:{value:0}},vertexShader:`attribute vec3 profile;varying vec3 shape;uniform float t;
   void main(){shape=profile;vec3 v=position;float h=shape.x,phase=shape.y;
     v.x+=h*h*(.07*sin(t*1.8+phase+h*4.)+.044*sin(t*2.95-phase));
     v.z+=h*h*.038*cos(t*1.45+phase);v.y*=.95+.11*h*sin(t*2.2+phase);
     gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}`,fragmentShader:`varying vec3 shape;uniform float t;void main(){
     float h=shape.x,vein=.5+.5*sin(shape.z*2.+3.8*h+shape.y+t*1.4);
     float flame=(.42+.58*vein)*(1.-smoothstep(.48,.997,h));
     vec3 c=mix(vec3(1.,.65,.19),vec3(.98,.12,.018),clamp(h*1.4+.12*vein,0.,1.));
     gl_FragColor=vec4(c,flame*(.44+.25*vein));
     #include <colorspace_fragment>
   }`});return new Ue(s,r)}function mp(){let i=new Yt(.229,.276,1.8,16,6),e=i.attributes.position,t=[];for(let n=0;n<e.count;n++){let s=e.getX(n),r=e.getY(n),a=e.getZ(n),o=Math.atan2(a,s),c=Math.abs(i.attributes.normal.getY(n))>.9,l=.024*(r*r-.5),h=.055*Math.sin(9*o+.91*r)+.044*Math.sin(5*o-1.4*r);e.setXYZ(n,s*(1+h)+l,r,a*(1+h)-.03*r*r);let u=c?new Ee(11174229):new Ee(7758156);u.multiplyScalar(c?.88:.66+.26*Math.cos(o*7+.72*r)+.16*Math.sin(o*5-r)),t.push(u.r,u.g,u.b)}return i.setAttribute("color",new Se(t,3)),i.computeVertexNormals(),i}function p_(){let e=[],t=[],n=[],s=(a,o,c)=>{for(let l=0;l<c;l++)n.push(a+(o-a)*l/c)};s(-42.5,-9,10),s(-9,2.3,54),s(2.3,42.5,5),n.push(42.5);for(let a=0;a<n.length;a++)for(let o=0;o<=64;o++){let c=2*o/64-1;if(e.push(42.5*(.12*c+.88*c*c*c),0,n[a]),a&&o){let l=a*65+o;t.push(l-64-2,l-1,l-64-1,l-64-1,l-1,l)}}let r=new Ze;return r.setAttribute("position",new Se(e,3)),r.setIndex(t),r.computeBoundingSphere(),r}var gp=`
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
 }`;function bp(i){let e=p_(),t=new ht({uniforms:{time:{value:0},grain:{value:i}},vertexShader:gp+`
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
  }`,fragmentShader:gp+`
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
  }`});return{geometry:e,material:t}}function jc(i,e,t){let n=[],s=[],r=[],a=[],o=Math.PI*2,c=new G(0,1,0),l=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,h=new Ee(t[0]),u=new Ee(t[1]),d=new Ee(t[2]);function f(M,w,b=-1,S=-1){let I=n.length/3;return n.push(M.x,M.y,M.z),s.push(w.r,w.g,w.b),r.push(b,S),I}function g(M,w,b){let S=w.clone().sub(M).normalize(),I=Math.abs(S.y)>.92?new G(1,0,0):c,P=S.clone().cross(I).normalize(),A=S.clone().cross(P),R=n.length/3;for(let[D,C]of[[M,b],[w,b*.35]])for(let F=0;F<4;F++){let B=D.clone().addScaledVector(P,C*Math.cos(o*F/4)).addScaledVector(A,C*Math.sin(o*F/4));f(B,h.clone().multiplyScalar(.75+.25*(F%3)/2))}for(let D=0;D<4;D++){let C=R+D,F=R+(D+1)%4;a.push(C,F,F+4,C,F+4,C+4)}}function _(M,w,b,S,I){let P=w.clone().sub(M),A=P.clone().cross(c).normalize();A.applyAxisAngle(P.clone().normalize(),S);let R=n.length/3;for(let D=0;D<6;D++){let C=D/5,F=M.clone().addScaledVector(P,C);F.y+=Math.sin(Math.PI*C)*P.length()*(i?-.2:.09);let B=b*(.02+Math.sin(Math.PI*C)**.57)*(D%2?.7:1.15),z=u.clone().lerp(d,Math.min(.95,I*.52+C*.36));if(f(F.clone().addScaledVector(A,-B),z.clone().multiplyScalar(.81),.08,1-C),F.y+=B*.25,f(F,z,.5,1-C),F.y-=B*.25,f(F.addScaledVector(A,B*(.8+.33*l())),z.clone().multiplyScalar(.94),.92,1-C),D)for(let Q=0;Q<2;Q++){let X=R+(D-1)*3+Q;a.push(X,X+1,X+3,X+1,X+4,X+3)}}}let m=(l()-.5)*.12,p=M=>new G(m*M*M,M,m*.43*M*M);g(p(-.02),p(.85),.025),g(p(.7),p(1),.009);let v=o*l(),y=i?18:10;for(let M=0;M<y;M++){let w=.22+.71*(M+l()*.6)/y,b=v+M*2.4+(l()-.5)*.5,S=new G(Math.cos(b),0,Math.sin(b)),I=S.clone().cross(c),P=(i?.31*(1.09-w):.18+.12*Math.sin(Math.PI*w))*(.77+.4*l()),A=p(w),R=A.clone().addScaledVector(S,P*.55);R.y+=i?-.014:.09,g(A,R,i?.008:.014);for(let D of[-1,1]){let C=R.clone().addScaledVector(S,P*.7).addScaledVector(I,D*P*.3);C.y+=i?(l()-.55)*.12:.11+.13*l(),_(R,C,P*(i?.43:.5),(l()-.5)*1.8,l())}}let x=new Ze;return x.setAttribute("position",new Se(n,3)),x.setAttribute("color",new Se(s,3)),x.setAttribute("branchUV",new Se(r,2)),x.setIndex(a),x.computeVertexNormals(),x}function xp(){let i=[],e=[];for(let n=0;n<9;n++){let s=2.399*n,r=.47+.43*(.5+.5*Math.sin(n*23)),a=Math.cos(s),o=Math.sin(s),c=a*.13,l=o*.13,h=.045+.013*(n%3),u=i.length/3;i.push(c-o*h,0,l+a*h,c+o*h,0,l-a*h,c+a*.18-o*h*.76,r*.64,l+o*.18+a*h*.76,c+a*.18+o*h*.76,r*.64,l+o*.18-a*h*.76,c+a*.39,r,l+o*.39),e.push(u,u+1,u+2,u+1,u+3,u+2,u+2,u+3,u+4)}let t=new Ze;return t.setAttribute("position",new Se(i,3)),t.setIndex(e),t.computeVertexNormals(),t}function Kc(){let i=xu(),e;do e=i.next();while(!e.done);return e.value}function*xu(){let e=new Uint8Array(65536),t=50739,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=c=>{let l=Float32Array.from({length:c*c},n);return(h,u)=>{let d=h*c/128,f=u*c/128,g=Math.floor(d),_=Math.floor(f),m=d-g,p=f-_,v=m*m*(3-2*m),y=p*p*(3-2*p),x=_*c,M=(_+1)%c*c,w=(g+1)%c;return(1-y)*((1-v)*l[x+g]+v*l[x+w])+y*((1-v)*l[M+g]+v*l[M+w])}},r=s(8),a=s(32);for(let c=0;c<128;c++){c%8===0&&(yield);for(let l=0;l<128;l++){let h=(c*128+l)*4;e[h]=255*r(l,c),e[h+1]=255*a(l,c),e[h+2]=255*n(),e[h+3]=255}}let o=new ls(e,128,128);return o.wrapS=o.wrapT=Pn,o.minFilter=Bn,o.magFilter=nn,o.generateMipmaps=!0,o.needsUpdate=!0,o}function Jc(){let i=new ds(1,1),e=i.attributes.position,t=[];for(let n=0;n<e.count;n++){let s=e.getX(n),r=e.getY(n),a=e.getZ(n),o=Math.sin(3*s+4*a)*.1+.07*Math.cos(5*r-3*a);e.setXYZ(n,s*(1+o)+.18*r,Math.max(-.76,Math.min(.74,r*(1+o)))+.09*s,a*(.92-o));let c=.71+.19*r+.1*Math.sin(9*s+6*a+2*r);t.push(c*.96,c,c*.95)}return i.setAttribute("color",new Se(t,3)),i.computeVertexNormals(),i}function Va(i,e){let t=i.onBeforeCompile,n=i.customProgramCacheKey();return i.onBeforeCompile=function(s,r){t.call(this,s,r),s.uniforms.groundGrain={value:e},s.vertexShader=`varying vec3 terrainPoint;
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
#include <tonemapping_fragment>`)},i.customProgramCacheKey=()=>n+"|terrain-grain-v1",i}function vu(i){return 3.75+.43*Math.sin(3*i+.8)+.35*Math.cos(5*i-.6)+.13*Math.sin(11*i)}function vp(){let i=[],e=[],t=[],s=[[.01,.055],[.58,.052],[.85,.024],[1,-.035],[1.11,-.32]];for(let[o,c]of s)for(let l=0;l<80;l++){let h=l*2*Math.PI/80,u=o*vu(h),d=Math.sin(h)*u,f=Math.cos(h)*u;i.push(d,c+.06*o*Math.sin(7*h+.6)+.021*Math.cos(2*d-f),f);let g=.68+.21*Math.cos(2*d+1.4*f)+.09*Math.sin(3*d-f)-.16*o;e.push(g*.96,g,g*1.05)}for(let o=1;o<s.length;o++)for(let c=0;c<80;c++){let l=(o-1)*80+c,h=(o-1)*80+(c+1)%80,u=l+80,d=h+80;t.push(l,u,h,h,u,d)}i.push(0,.055,0),e.push(.71,.73,.75);let r=i.length/3-1;for(let o=0;o<80;o++)t.push(r,o,(o+1)%80);let a=new Ze;return a.setAttribute("position",new Se(i,3)),a.setAttribute("color",new Se(e,3)),a.setIndex(t),a.computeVertexNormals(),a}var _p={forest:[399907,1848887,1057563],spring:[8236727,14868413,6654823],camp:[527645,2630957,1382678],waves:[6589861,15778710,5073784]},m_=()=>{let i=6137;return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296},_u=i=>new Ee(i);function yp(i,e){if(!Object.hasOwn(_p,i))throw new Error("Unknown wild scene: "+i);let t=new tt;t.name="wild-"+i;let n=m_(),s=[],r=new Set,a=new Set,o=!1,c=N=>(r.add(N),N),l=N=>(a.add(N),N);function h(N,q={}){return l(i!=="forest"&&i!=="camp"?new Nt({color:N,roughness:.94,...q}):new ht({vertexColors:!!q.vertexColors,side:q.side??Jn,uniforms:{tint:{value:_u(N)},camp:{value:i==="camp"?1:0}},vertexShader:`varying vec3 n,p,vc;void main(){vec4 v=vec4(position,1.);n=normal;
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
     }`}))}function u(N,q,j=0,k=0,W=0){let Y=new Ue(N,q);return Y.position.set(j,k,W),t.add(Y),Y}function d(N,q,j){let k=new Un(N,q,j.length),W=new Ct;return j.forEach((Y,oe)=>{W.position.set(Y[0],Y[1],Y[2]),W.scale.set(Y[3],Y[4],Y[5]),W.rotation.set(Y[6]||0,Y[7]||0,Y[8]||0),W.updateMatrix(),k.setMatrixAt(oe,W.matrix)}),k.instanceMatrix.needsUpdate=!0,k.computeBoundingSphere(),t.add(k),k}let f=i==="forest"||i==="camp",g=i==="forest"?null:e??Kc();t.add(new Hi(f?10863045:16774101,f?2436649:6911576,f?.9:.95));let _=new ri(i==="camp"?11845337:16768942,f?.55:1.1);_.position.set(-8,12,-9),t.add(_);let[m,p,v]=_p[i].map(_u),y=l(new ht({side:qt,depthWrite:!1,uniforms:{top:{value:m},horizon:{value:p},bottom:{value:v},night:{value:f?1:0},cloudMap:{value:g},cloudWeight:{value:i==="forest"?0:f?.13:.46}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform vec3 top,horizon,bottom;uniform float night,cloudWeight;uniform sampler2D cloudMap;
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
   }`})),x=u(c(new Wt(47,32,16)),y);x.renderOrder=-100;let M=c(new Zt(88,88,36,36));M.rotateX(-Math.PI/2);let w=M.attributes.position,b=[],S=_u(i==="waves"?12690557:i==="spring"?7106900:i==="camp"?6182212:4545858);for(let N=0;N<w.count;N++){let q=w.getX(N),j=w.getZ(N);i==="spring"&&(q=Math.sign(q)*44*(Math.abs(q)/44)**1.7,j=Math.sign(j)*44*(Math.abs(j)/44)**1.7-3,w.setX(N,q),w.setZ(N,j));let k=Math.hypot(q,j),W=k<4?-.1:-.1+Math.sin(q*.43)*Math.cos(j*.37)*Math.min(.5,(k-4)*.07);if(i==="waves"&&(W=-.12),i==="spring"){let oe=Math.atan2(j+3,q),J=Math.hypot(q,j+3),ce=3.8+.42*Math.sin(oe*3+.4)+.27*Math.cos(oe*5-.3),Ie=sn.smoothstep(J,ce-.96,ce+.5);W+=-.48+.79*Ie-.21*sn.smoothstep(J,ce+.7,ce+3.2)}w.setY(N,W);let Y=S.clone().multiplyScalar(.89+n()*.2);if(i==="spring"){let oe=1-sn.smoothstep(W,-.17,.12),J=.82+.18*Math.sin(.71*q+.39*j)*Math.cos(.82*j);Y.multiplyScalar(J*(1-.33*oe)),Y.r*=1+.12*oe,Y.g*=1-.13*oe}b.push(Y.r,Y.g,Y.b)}M.setAttribute("color",new Se(b,3)),M.computeVertexNormals();let I=N=>g?Va(N,g):N;u(M,I(h(16777215,{vertexColors:!0})));let P=c(Jc()),A=I(h(i==="waves"?8358790:7635316,{vertexColors:!0})),R=[[],[]],D=[],C=[],F=i==="waves"?17:i==="spring"?36:44;for(let N=0;N<F;N++){let q=N/F*Math.PI*2+n()*.22,j=12+n()*19,k=Math.sin(q)*j,W=Math.cos(q)*j,Y=3.5+n()*5;if(i==="waves"&&W<2)continue;let oe=i==="waves"?-.12:-.1+Math.sin(k*.43)*Math.cos(W*.37)*Math.min(.5,(j-4)*.07);R[N%2].push([k,oe,W,Y*(.83+.26*n()),Y,Y,0,n()*6.28])}let B=f?[5919301,2574389,6649945]:[7431509,4020290,8555872],z=h(16777215,{vertexColors:!0,side:ot});R.forEach((N,q)=>d(c(jc(i==="camp",340+q*41,B)),z,N));for(let N=0;N<100;N++){let q=n()*Math.PI*2,j=3.6+n()*22,k=Math.cos(q)*j,W=Math.sin(q)*j;if(i==="waves"&&W<-1.5||i==="spring"&&Math.hypot(k,W+3)<4.4)continue;N%3===0&&D.push([k,.05,W,.23+n()*.55,.15+n()*.32,.25+n()*.65,0,n()*4]);let Y=i==="waves"?-.12:-.1+Math.sin(k*.43)*Math.cos(W*.37)*Math.min(.5,Math.max(0,(j-4)*.07));C.push([k,Y-.015,W,.47,.35+n()*.45,.47,0,n()*6,(n()-.5)*.12])}d(P,A,D),d(c(xp()),h(i==="waves"?9607532:7112277,{side:ot}),C);let Q=[];for(let N=0;N<32;N++){let q=N*Math.PI/16,j=Math.sin(q)*36,k=Math.cos(q)*36;i==="waves"&&k<-9||Q.push([j,0,k,5+n()*4,2+n()*4,4+n()*4])}d(P,h(f?3361605:8230281),Q);function X(){let N=c(new ga(4.8,64));N.rotateX(-Math.PI/2);let q=l(new ht({transparent:!0,uniforms:{t:{value:0},grain:{value:g}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform float t;uniform sampler2D grain;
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
     }`}));u(N,q,0,-.035,-3),s.push(j=>q.uniforms.t.value=j)}if(i==="waves"){let N=bp(g);u(c(N.geometry),l(N.material),0,-.06,0),s.push(j=>N.material.uniforms.time.value=j);let q=[];for(let j=0;j<11;j++)q.push([-5.8+j*.34,.05,-1.7+Math.sin(j)*.35,.35+n()*.25,.2+n()*.3,.4]);d(P,A,q).userData.coarseBank=!0}if(i==="spring"){X();let N=[],q=[];for(let J=0;J<34;J++){let ce=J/34*Math.PI*2+.09*Math.sin(J*7),Ie=3.83+.35*Math.sin(3*ce)+.12*Math.cos(7*ce),ye=.47+.53*(.5+.5*Math.sin(5*ce+.3));N.push([Math.sin(ce)*Ie,-.045,-3+Math.cos(ce)*Ie,(.38+n()*.25)*ye,(.2+n()*.3)*ye,.42*ye,0,ce])}for(let J=0;J<40;J++){let ce=n()*6.28,Ie=n()*3.4;q.push([Math.sin(ce)*Ie,-.2,-3+Math.cos(ce)*Ie,.12+n()*.13,.08,.15])}d(P,A,N).userData.coarseBank=!0,d(P,h(10660234),q);let j=l(new yt({color:10471868,transparent:!0,opacity:.48})),k=u(c(new Yt(.035,.065,.52,8)),j,-1,.22,-3.9);k.rotation.z=-.18,d(P,A,[[-1.12,.22,-4.05,.43,.4,.4],[-.72,.12,-4.07,.3,.22,.34]]);let W=[],Y=[],oe=[];for(let J=0;J<16;J++){let ce=1.3+J*.17,Ie=2.8+n()*.55;W.push([Math.sin(ce)*Ie,-.022,-3+Math.cos(ce)*Ie,.2+n()*.14,.012,.18+n()*.1,0,ce])}d(c(new Yt(.5,.5,1,12)),h(4949608),W);for(let[J,ce]of[[-3.5,-3.7],[3.6,-4.2],[-2.6,-5.7]])for(let Ie=0;Ie<12;Ie++)Y.push([J+(n()-.5)*.7,.35,ce+(n()-.5)*.6,.018,.5+n()*.45,.018,0,0,(n()-.5)*.24]);d(c(new Yt(.45,.8,1,5)),h(6914897),Y);for(let J=0;J<12;J++){let ce=J/12*6.28;oe.push([Math.sin(ce)*4.05,.17,-3+Math.cos(ce)*4.05,.34,.08,.33,0,ce])}d(P,h(6520923),oe),s.push(J=>{j.opacity=.47+.035*Math.sin(J*.65)})}function O(N){let q=[],j=[],k=N?180:380;for(let oe=0;oe<k;oe++){let J=n()*6.28,ce=N?3+n()*17:38;q.push(Math.sin(J)*ce,N?.5+n()*3.4:5+n()*26,Math.cos(J)*ce),j.push(n()*6.28)}let W=c(new Ze);W.setAttribute("position",new Se(q,3)),W.setAttribute("phase",new Se(j,1));let Y=l(new ht({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},flies:{value:N?1:0}},vertexShader:"attribute float phase;uniform float t,flies;varying float alpha;void main(){vec3 p=position;p.y+=flies*.08*sin(t*.24+phase);p.x+=flies*.09*sin(t*.16+phase);vec4 mv=modelViewMatrix*vec4(p,1.);alpha=.65+.12*sin(t*.29+phase);gl_Position=projectionMatrix*mv;gl_PointSize=clamp((flies>.5?58.:16.)/max(1.,-mv.z),flies>.5?2.:1.,8.);}",fragmentShader:"varying float alpha;uniform float flies;void main(){float d=length(gl_PointCoord-.5);float glow=1.-smoothstep(.05,.5,d);vec3 c=mix(vec3(.72,.79,.91),vec3(.86,.98,.29),flies);c=mix(c,vec3(1.,1.,.78),flies*(1.-smoothstep(.02,.16,d)));gl_FragColor=vec4(c,glow*alpha);}"}));t.add(new Hn(W,Y)),s.push(oe=>Y.uniforms.t.value=oe)}if(i==="forest"){O(!0);let N=[];for(let[j,k]of[[-2.6,-1.7],[2.7,-2.9],[-3,2.7],[3.2,2.5]])for(let W=0;W<9;W++){let Y=W*.7;N.push([j+Math.sin(Y)*.25,.28,k+Math.cos(Y)*.25,.1,.75,.13,Math.sin(Y)*.55,Y,Math.cos(Y)*.55])}d(c(new Wt(1,6,7)),h(6195291),N);let q=u(c(new Yt(.23,.29,2.3,10)),h(6707528),-2.9,.2,-4);q.rotation.z=Math.PI/2,q.rotation.y=.4}if(i==="camp"){O(!1);let N=[];for(let J=0;J<15;J++){let ce=J/15*Math.PI*2;N.push([Math.sin(ce)*.67,.08,-2.4+Math.cos(ce)*.67,.16,.12,.21,0,ce])}d(P,h(8420978),N);let q=[];for(let J=0;J<4;J++){let ce=J*Math.PI/4;q.push([0,.12,-2.4,.1,.94,.1,Math.PI/2,ce])}d(c(new Yt(1,1,1,9)),h(5718064),q);let j=pp();c(j.geometry),l(j.material),j.position.set(0,.11,-2.4),t.add(j);let k=[];for(let J=0;J<24;J++){let ce=n()*6.28,Ie=n()*.42;k.push([Math.sin(ce)*Ie,.08,-2.4+Math.cos(ce)*Ie,.045+n()*.055,.025,.06,0,ce])}d(P,l(new yt({color:12012057})),k),s.push(J=>j.material.uniforms.t.value=J);let W=new Fs(16757852,2.1,7,2);W.position.set(0,.65,-2.4),t.add(W);let Y=c(mp()),oe=I(h(16777215,{vertexColors:!0}));for(let[J,ce,Ie]of[[-2,-1.8,.35],[1.9,-2.2,-.45],[.3,-4.4,1.5]]){let ye=u(Y,oe,J,.19,ce);ye.rotation.z=Math.PI/2,ye.rotation.y=Ie}}return t.userData={theme:i,offline:!0,originalProceduralMaterials:!0},{root:t,update(N){if(o)return;let q=Number.isFinite(N)?N:0;for(let j of s)j(q)},dispose(){o||(o=!0,t.removeFromParent(),t.traverse(N=>{N.isInstancedMesh&&N.dispose()}),r.forEach(N=>N.dispose()),a.forEach(N=>N.dispose()),e||g?.dispose(),t.clear(),s.length=0)}}}var Mp=[[-4,9,-18],[7,12,-23],[-13,11,-21],[12,11,15]],g_=[16760159,7136472,15310814,10932875].map(i=>new Ee(i)),b_=[0,1.48,0,0],Yc=Object.freeze({period:19,phaseStep:4.3,secondWave:.24,hold:.78}),x_=`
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
`,v_=`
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
`;function Sp(i,e,t,n,s){let r=n(new Sa);r.setAttribute("position",new Se([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);for(let[c,l]of[["origin",3],["direction",3],["tint",3],["motion",4],["shape",3]])r.setAttribute(c,new si(new Float32Array(i.flatMap(h=>h[c])),l));r.instanceCount=i.length;let a=s(new ht({transparent:!0,depthWrite:!1,premultipliedAlpha:!e,blending:e?Us:ps,defines:e?{FIREWORK_ACCENT:1}:{},uniforms:{t,period:{value:Yc.period},hold:{value:Yc.hold}},vertexShader:x_,fragmentShader:v_})),o=new Ue(r,a);return o.name=e?"firework-accents":"firework-colour-and-trails",o.renderOrder=e?7:6,o.frustumCulled=!1,o}function wp(i,e){let t=[],n=[],s={value:0},r=7007,a=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let c=0;c<Mp.length;c++){let l=Mp[c],h=g_[c].toArray(),u=c*Yc.phaseStep;n.push({origin:l,tint:h,direction:[0,0,0],motion:[u,0,0,.13],shape:[4,.2,0]});for(let d=0;d<112;d++){let f=d*2.399963+a()*.54,g=1-2*(d+.5)/112,_=Math.sqrt(1-g*g),m=[Math.cos(f)*_,g,Math.sin(f)*_],p=d%3===0?Yc.secondWave:0,v=(p?2.4:3.1)+a()*2.1,y=d%7===0,x=4+a()*1.08+(y?.96:0)+b_[c],M=d%5===0,w=(M?.145:.101)+a()*.05;if(y)for(let b=2;b>=0;b--)t.push({origin:l,tint:h,direction:m,motion:[u,p,v,x],shape:[2,.109,b]});if(t.push({origin:l,tint:h,direction:m,motion:[u,p,v,x],shape:[M?1:0,w,0]}),d%5===0){let b=p+.38+d%9*.06,S=4.65+d%11*.104;n.push({origin:l,tint:h,direction:m,motion:[u,b,v*.81,S],shape:[3,.085,0]})}}}return{layers:[Sp(t,!1,s,i,e),Sp(n,!0,s,i,e)],update(c){s.value=c}}}function __(i){let n=document.createElement("canvas");n.width=n.height=512;let s=n.getContext("2d",{alpha:!1}),r=[],a=["#beb392","#b7bdb2","#d1b18a","#91a7a9","#cfbd98","#879ba5"];function o(l,h,u,d,f){s.fillStyle=f,s.fillRect(l,h,u,d)}for(let l=0;l<16;l++){s.save(),s.translate(l%4*128,Math.floor(l/4)*128);let h=Math.floor(l/4),u=l%4,d=[["#4c4548","#4a4442","#50474a","#434347"],["#43505a","#555553","#4b5054","#51545c"],["#294251","#293f52","#344954","#314855"],["#42505c","#444b55","#46535c","#3b4854"]][h][u];o(0,0,128,128,d);let f=0,g=[[4,5,3,6],[3,6,4,5],[8,9,7,10],[5,4,6,5]][h][u],_=[[2,3,2,3],[4,6,3,7],[15,16,14,18],[11,10,12,14]][h][u],m=h===0?19:8,p=120/g,v=(119-m)/_;if(h===0){for(let y=0;y<270;y++)o(i()*128,i()*128,2+i()*4,1,i()<.5?"#534b48":"#474141");o(0,5,128,3,"#646266"),o(0,9,128,3,"#333b40")}for(let y=0;y<_;y++){let x=7+y*v;(h===1||h===2)&&o(1,x+v-1,126,h===1?2:1,"#28363e");let M=i();for(let w=0;w<g;w++){let b=4+w*p,S=p*(h===0?.56:h===1?.71:h===2?.83:.54),I=v*(h===0?.58:h===2?.75:.65),P=b+(p-S)*.5,A=x+v*.1,R=i()<(h===0?.31:h===1?.36:h===2?.19:.27)+(M>.72?.2:0);o(P-1,A-1,S+2,I+2,h===0?"#70615b":"#23303a");let D=R?a[Math.floor(i()*a.length)]:h===2?["#405969","#3e5363","#344a59"][Math.floor(i()*3)]:"#28353f";o(P,A,S,I,D),R&&(f++,i()<.46&&o(P,A,S,I*(.16+i()*.33),"#837b70")),h!==2&&(o(P+S*.51,A,1,I,"#454847"),o(P-1,A+I,S+2,1,"#64676a")),h===1&&(w+u)%3!==0&&(u!==2||y%2===0)&&(o(P-2,A+I-2,S+4,2,"#606669"),o(P-2,A+I+1,S+4,2,"#29363b"))}}if(h===2)for(let y=1;y<g;y++)o(4+y*p,4,1.4,118,"#72828b");else if(h===3){for(let y of[6,9,116,119])o(y,2,1.5,121,"#70787d");o(0,7,128,2,"#798183")}o(0,121-m*.68,128,m*.7,"#313b41");for(let y=0;y<(h===0?4:6);y++){let x=6+y*(h===0?29:20);o(x,123-m*.65,h===0?20:12,m*.56,y%3===u%3?"#9e8e71":"#46515a"),o(x+6,123-m*.65,1,m*.56,"#39454b")}r[l]=f,s.restore()}let c=new hn(n);return c.colorSpace=Dt,c.anisotropy=2,{texture:c,occupied:r}}function Tp(i){let{texture:e,occupied:t}=__(i),n=[],s=[],r=[],a=[],o=0;function c(m,p,v,y,x){let M=n.length/3,w=v%4/4,b=(3-Math.floor(v/4))/4;for(let S=0;S<m.length;S++)n.push(...m[S]),s.push(w+(.012+.976*p[S][0])*.25,b+(.012+.976*p[S][1])*.25),r.push(y,x??0);for(let S=2;S<m.length;S++)a.push(M,M+S-1,M+S)}let l=[[0,0],[1,0],[1,1],[0,1]];function h(m,p){let v=Math.sin(m),y=Math.cos(m),x=v*p,M=-y*p,w=(A,R,D)=>[x+y*A-v*D,R,M+v*A+y*D],b=(A,R)=>[[-A/2,-R/2],[-A/2,R/2],[A/2,R/2],[A/2,-R/2]];function S(A,R,D,C,{taper:F=1,x:B=0,z=0,solid:Q=0,crop:X=1,cropV:O=1}={}){let N=A.map(([j,k])=>w(B+j,R,z+k)),q=A.map(([j,k])=>w(B+j*F,D,z+k*F));for(let j=0;j<N.length;j++){let k=(j+1)%N.length,W=A[k][0]-A[j][0],Y=A[k][1]-A[j][1],oe=.72+.27*Math.max(0,(W*.76+Y*.64)/Math.hypot(W,Y)),J=(C%4+j%3+4)%4+4*Math.floor(C/4);c([N[j],N[k],q[k],q[j]],[[0,0],[X,0],[X,O],[0,O]],J,oe,Q),Q||(o+=Math.round(t[J]*X*O))}c(q,q.map(()=>[.5,.5]),C,.84,1)}function I(A,R,D,C,F,B){S(b(A,R),D,D+C,F,B)}function P(A,R,D,C,F){I(A,R,-.12,D+.12,F);let B=(z,Q,X=0)=>w(z,D+X,Q);for(let z of[-1,1])c([B(-A/2,z*R/2),B(A/2,z*R/2),B(0,z*R/2,C)],[[0,.72],[1,.72],[.5,1]],F,.83);for(let z of[-1,1])c([B(z*A*.53,-R*.54),B(z*A*.53,R*.54),B(0,R*.54,C+.04),B(0,-R*.54,C+.04)],l,F,z<0?.7:.9,1)}return{box:I,gable:P,shell:S,rectangle:b}}for(let m=0;m<38;m++){let p=(m+.19*Math.sin(m*2.77))*Math.PI*2/38,v=19.2+.94*Math.sin(3*p+.3)+i()*.85,y=h(p,v),x=[0,3,1,5,2,6,4,1,3,0,6][m%11],M=1.81+i()*1.7,w=1.48+i()*.7;if(x<3){let b=1.21+i()*.75;y.gable(M,w,b,.37+i()*.45,m%4),x===1&&y.box(M*.7,.42,b*.48,.077,0,{x:M*.08,z:w*.51,solid:1})}else{let b=2.02+i()*2.24,S=x===5?b*.61:b;y.box(M,w,-.12,S,4+m%4),y.box(M*1.035,w*1.035,S-.12,.085,4,{solid:1}),x===5?y.box(M*.67,w*.75,S-.035,b-S,4+(m+1)%4,{x:-M*.13,z:-w*.08,cropV:.5}):x===6&&(y.shell(y.rectangle(M*1.02,w),b-.035,b+.43,0,{taper:.73,solid:1}),y.box(M*.35,w*.44,b+.39,.19,4,{x:M*.08,solid:1}))}}for(let m=0;m<35;m++){let p=(m+.19*Math.sin(m*1.83))*Math.PI*2/35,v=(1+Math.cos(p*4+2.32))*.5,y=24.3+i()*2.9,x=h(p,y),M=1.55+i()*1.1,w=1.45+i()*.9,b=3.82+v*(3.45+i()*2.3)+i()*1.94,S=(m*13+4)%7,I=(S%2?12:8)+m%4;if(S===0||S===3){let P=Array.from({length:8},(A,R)=>{let D=-R*Math.PI/4;return[Math.cos(D)*M*.57,Math.sin(D)*w*.57]});x.shell(P,-.1,b,I,{crop:.47}),x.shell(P.map(([A,R])=>[A*.89,R*.89]),b,b+.5,I,{taper:.66,solid:1})}else S===1||S===4?(x.box(M*1.25,w,-.1,b*.57,I),x.box(M*.93,w*.9,b*.57-.1,b*.31,I,{x:-M*.12}),x.box(M*.63,w*.7,b*.88-.1,b*.15,I,{x:-M*.23}),x.box(M*.46,w*.55,b*1.03-.1,.18,I,{x:-M*.23,solid:1})):(x.box(M,w,-.1,b,I),x.box(M*.6,w*.7,b-.1,.3+i()*.42,I,{x:M*.12,solid:1}),S===2&&x.box(.046,.046,b+.2,.82,I,{x:M*.12,solid:1}))}for(let m=0;m<48;m++){let p=m*Math.PI/24;h(p,18.1+.5*Math.sin(3*p+.3)).box(2.47,.32,-.24,.42,0,{solid:1})}let u=new Ze;u.setAttribute("position",new Se(n,3)),u.setAttribute("uv",new Se(s,2)),u.setAttribute("faceData",new Se(r,2)),u.setIndex(a),u.computeBoundingSphere();let d=`
 attribute vec2 faceData;varying vec2 panel,data;varying vec3 worldPoint;
 void main(){panel=uv;data=faceData;worldPoint=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,f=`
 uniform sampler2D elevation;varying vec2 panel,data;varying vec3 worldPoint;
 vec3 facade(vec2 uv){vec3 albedo=texture2D(elevation,uv).rgb;
 return mix(albedo*data.x,vec3(.047,.063,.069)*data.x,data.y);}`,g=new ht({side:ot,uniforms:{elevation:{value:e}},vertexShader:d,fragmentShader:f+`void main(){
   vec3 c=facade(panel);float mist=smoothstep(18.,29.,length(worldPoint.xz));
   gl_FragColor=vec4(mix(c,vec3(.062,.086,.111),mist*.13),1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}),_=new ht({side:ot,transparent:!0,depthWrite:!1,uniforms:{elevation:{value:e},time:{value:0}},vertexShader:d,fragmentShader:f+`uniform float time;void main(){
   float h=max(worldPoint.y,0.);float a=atan(worldPoint.x,worldPoint.z);
   float wave=sin(h*15.+a*45.+time*.90+sin(a*39.-time*.45));
   vec2 uv=panel+vec2(.0019*wave,.0012*sin(h*13.+time*.72));
   vec3 c=facade(uv);float brightness=dot(c,vec3(.21,.70,.09));
   float glint=smoothstep(.018,.30,brightness)*(.44+.56*smoothstep(-.68,.65,wave));
   gl_FragColor=vec4(c*vec3(.83,.95,1.)+.012,glint*.79*exp(-h*.06));
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`});return{geometry:u,land:g,reflection:_,texture:e,litWindows:o}}function Ap(i,e){if(!["aurora","fireworks","citynight"].includes(i))throw Error("Unknown night scene: "+i);let t=new tt;t.name="night-"+i;let n=new Set,s=new Set,r=[],a=!1,o=923,c=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,l=R=>(n.add(R),R),h=R=>(s.add(R),R),u=(R,D={})=>h(new yt({color:R,...D}));function d(R,D,C=0,F=0,B=0){let z=new Ue(R,D);return z.position.set(C,F,B),t.add(z),z}function f(R,D,C){let F=new Un(R,D,C.length),B=new Ct;return C.forEach((z,Q)=>{B.position.set(z[0],z[1],z[2]),B.scale.set(z[3],z[4],z[5]),B.rotation.set(0,z[6]||0,0),B.updateMatrix(),F.setMatrixAt(Q,B.matrix),z[7]!==void 0&&F.setColorAt(Q,new Ee(z[7]))}),F.instanceMatrix.needsUpdate=!0,F.computeBoundingSphere(),t.add(F),F}let g=h(new ht({side:qt,depthWrite:!1,uniforms:{city:{value:i==="citynight"?1:0}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform float city;void main(){vec3 n=normalize(p);float h=max(0.,n.y);vec3 c=mix(vec3(.048,.085,.125),vec3(.009,.018,.045),pow(h,.48));
   c+=city*vec3(.05,.035,.022)*exp(-h*8.);float moon=dot(n,normalize(vec3(-.42,.36,-1.)));c+=vec3(.34,.39,.42)*smoothstep(.9993,.99975,moon);c+=vec3(.016,.022,.031)*pow(max(0.,moon),70.);
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   }`})),_=d(l(new Wt(48,32,18)),g);_.renderOrder=-100,t.add(new Hi(9217730,2303789,.72));let m=new ri(11192282,.6);m.position.set(-6,12,-8),t.add(m);let p=[],v=[];for(let R=0;R<650;R++){let D=c()*Math.PI*2,C=.12+c()*.88,F=Math.sqrt(1-C*C)*43;p.push(Math.cos(D)*F,C*43,Math.sin(D)*F);let B=.22+c()*.34;v.push(B*.82,B*.9,B)}let y=l(new Ze);y.setAttribute("position",new Se(p,3)),y.setAttribute("color",new Se(v,3)),t.add(new Hn(y,h(new pi({vertexColors:!0,size:.065,transparent:!0,opacity:i==="citynight"?.45:.75,depthWrite:!1}))));let x=e??Kc();d(l(vp()),Va(u(i==="aurora"?5004128:4344396,{vertexColors:!0}),x),0,-.06,1.3);let M=[];for(let R=0;R<34;R++){let D=R*2.4+.26*c(),C=vu(D)*(.81+.24*c()),F=.1+.26*c()**2;M.push([Math.sin(D)*C,-.055,1.3+Math.cos(D)*C,F*1.5,F*.67,F,c()*6])}let w=l(Jc());f(w,Va(u(5726570,{vertexColors:!0}),x),M);let b=Xc("stars");b.scale.set(1.4,.81,1.4),b.material.color.setRGB(.29,.33,.38),l(b.geometry),h(b.material),t.add(b);let S=h(new ht({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},grain:{value:x},kind:{value:i==="citynight"?1:0}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform float t,kind;uniform sampler2D grain;void main(){
   vec2 slope=texture2D(grain,p.xz*vec2(.11,.27)+vec2(.007,-.012)*t).rg;
   float w=.54*sin(p.z*4.6+t*.31+4.*slope.r)+.46*sin(p.x*.7-p.z*7.2-t*.22+3.*slope.g);
   vec3 c=vec3(.014,.034,.047)+vec3(.004,.009,.012)*w;
   float stripe=exp(-abs(p.x+.42*abs(p.z))*.45)*smoothstep(.44,.91,w);c+=vec3(.023,.030,.038)*stripe;
   gl_FragColor=vec4(c,kind>.5?.57+.20*w:.89);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
   }`})),I=l(new Zt(90,90));I.rotateX(-Math.PI/2);let P=d(I,S,0,-.12,0);P.renderOrder=5,r.push(R=>S.uniforms.t.value=R);let A=null;if(i==="citynight"){let R=l(new Oi(17.2,31,72));R.rotateX(-Math.PI/2),d(R,u(2241082),0,-.095,0);let D=Tp(c);A=D.texture;let C=l(D.geometry);d(C,h(D.land));let F=d(C,h(D.reflection),0,-.24,0);F.scale.y=-1,r.push(B=>D.reflection.uniforms.time.value=B),t.userData.litWindows=D.litWindows,t.userData.correspondingReflections=D.litWindows}if(i==="aurora"){for(let C=0;C<3;C++){let F=l(new Zt(1,1,80,10)),B=F.attributes.position;for(let Q=0;Q<B.count;Q++){let X=B.getX(Q)+.5,O=B.getY(Q)+.5,N=(X-.5)*Math.PI*1.55+C*.37,q=18+C*5;B.setXYZ(Q,Math.sin(N)*q,6+O*(7+C)+Math.sin(X*9+C)*1.8,-Math.cos(N)*q)}F.computeVertexNormals();let z=h(new ht({transparent:!0,depthWrite:!1,side:ot,uniforms:{t:{value:0},layer:{value:C}},vertexShader:"varying vec2 v;uniform float t,layer;void main(){v=uv;vec3 p=position;p.x+=.4*sin(t*.06+v.x*8.+layer);p.y+=.25*sin(t*.09+v.x*12.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`varying vec2 v;uniform float t,layer;void main(){float edge=smoothstep(0.,.12,v.x)*(1.-smoothstep(.85,1.,v.x));float vertical=pow(sin(v.y*3.14159),1.35);float folds=.62+.22*sin(v.x*72.+sin(v.x*19.+t*.10)*1.6)+.10*sin(v.x*151.-t*.07);
       vec3 c=mix(vec3(.18,.66,.48),vec3(.40,.31,.65),smoothstep(.35,1.,v.y)+layer*.1);gl_FragColor=vec4(c,edge*vertical*folds*.30);
       #include <tonemapping_fragment>
       #include <colorspace_fragment>
       }`}));d(F,z),r.push(Q=>z.uniforms.t.value=Q)}let R=[],D=[];for(let C=0;C<33;C++){let F=c()*6.28,B=14+c()*16,z=2+c()*4,Q=Math.sin(F)*B,X=Math.cos(F)*B;R.push([Q,.17,X,z,z,z,c()*6.28]),D.push([Q,-.03,X,1.8+c(),.3,1.8+c(),0])}f(w,u(2505536),D),f(l(jc(!0,735,[4277825,1979960,3493194])),u(16777215,{vertexColors:!0,side:ot}),R)}if(i==="fireworks"){let R=wp(l,h);t.add(...R.layers),r.push(R.update),o=455706921;let D=[];for(let C of[-.95,.24,1.6,3.3,4.6])for(let F=0;F<6;F++){let B=C+c()*.15,z=21+c()*1.4;D.push([Math.sin(B)*z,.08+c()*.18,-Math.cos(B)*z,.055,.04,.055,0,c()>.4?10847574:6915210])}f(l(new yn),u(16777215),D)}return Object.assign(t.userData,{theme:i,offline:!0,originalProceduralMaterials:!0}),{root:t,update(R){if(!a)for(let D of r)D(Number.isFinite(R)?R:0)},dispose(){a||(a=!0,t.removeFromParent(),t.traverse(R=>{R.isInstancedMesh&&R.dispose()}),n.forEach(R=>R.dispose()),s.forEach(R=>R.dispose()),e||x.dispose(),A?.dispose(),t.clear(),r.length=0)}}}var Mi={shore:"\u6D77\u8FB9",deep:"\u6C34\u4E0B",stars:"\u661F\u7A7A",forest:"\u68EE\u6797\u8424\u706B\u866B",aurora:"\u6781\u5149",fireworks:"\u793C\u82B1",citynight:"\u6D77\u4E0A\u770B\u591C\u57CE",waves:"\u6D77\u6D6A",spring:"\u6CC9\u6C34",camp:"\u7BDD\u706B\u65C1"},Zc=["shore","deep","stars"],Ha=["forest","aurora","fireworks","citynight","waves","spring","camp"];var y_=2*Math.PI,M_=()=>new yt({vertexColors:!0,side:ot}),Yi=(i,e,t)=>new G(i,e,t);function qs(i){let e=i.map(([n,s])=>{let r=n.index?n.toNonIndexed():n;r!==n&&n.dispose();let a=r.getAttribute("position"),o=r.getAttribute("normal"),c=[],l=new Ee(s);for(let h=0;h<a.count;h++){let u=o?.78+.2*o.getY(h)+.1*o.getZ(h):1;c.push(l.r*u,l.g*u,l.b*u)}for(let h of Object.keys(r.attributes))h!=="position"&&r.deleteAttribute(h);return r.setAttribute("color",new Se(c,3)),r}),t=Hs(e);return e.forEach(n=>n.dispose()),new Ue(t,M_())}function Or(i,e){let t=new Ze;return t.setAttribute("position",new Se(i.flat(),3)),t.setIndex(e),t.computeVertexNormals(),t}function Si(i,e,t,n=7){let s=Yi(...i),r=Yi(...e).sub(s),a=new Yt(t*.83,t,r.length(),n);return a.applyQuaternion(new en().setFromUnitVectors(Yi(0,1,0),r.clone().normalize())),a.translate(...s.addScaledVector(r,.5).toArray())}function Xs(i,e,t,n,s){return i.position.set(t,n,s),i.add(e),e}function S_(i){let e=[-.64,.28,0],t=[.64,.28,0],n=[0,0,0],s=[];for(let a of[-1,1]){let o=[-.26,.1,a*.22],c=[.26,.1,a*.22];s.push([Or([e,o,n,c,t],[0,1,2,1,3,2,2,3,4]),a>0?13937783:11771011],[Or([e,o,[0,.48,0],c,t],[0,1,2,2,3,4]),a>0?16771259:14404782],[Or([o,c,[0,.48,0]],[0,1,2]),a>0?13146469:16445655])}let r=Xs(i,qs(s),1.58,.02,-4.55);return(a,o)=>{r.position.set(.28*Math.sin(a*.2),.48*(1-o)+.025*Math.sin(a*.9),.9*(1-o)),r.rotation.set(.045*Math.sin(a),.28+.14*Math.sin(a*.3),.045*Math.cos(a*.78))}}function Ep(i,e){let t=e?26:13,n=new Ct,s=e?new Ls(1):new Wt(1,12,8),r=e?new yt({color:16768886}):new ht({transparent:!0,depthWrite:!1,vertexShader:`
    varying vec3 n,v; void main(){vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);
    n=normalize(normalMatrix*mat3(instanceMatrix)*normal);v=-p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec3 n,v;void main(){float edge=pow(1.-abs(dot(normalize(n),normalize(v))),1.5);
    float glint=pow(max(0.,dot(normalize(n),normalize(vec3(-.45,.58,.67)))),32.);
    gl_FragColor=vec4(mix(vec3(.48,.83,.89),vec3(1.),glint),.08+.64*edge+.62*glint);}`}),a=new Un(s,r,t);return a.frustumCulled=!1,i.add(a),i.position.set(e?-.58:.21,e?1.36:.27,e?-2.8:-3.5),(o,c)=>{for(let l=0;l<t;l++){let h=l*2.39996,u=(o*.17+l/t)%1;if(e){let d=1+1.4*(1-c);n.position.set(Math.sin(h+o*.36)*(.24+l/t*.68)*d,.32*Math.cos(h*2+o*.56),Math.cos(h+o*.31)*.42),n.scale.setScalar(.012+.013*(.5+.5*Math.sin(h+o*1.1)))}else n.position.set(.22*Math.sin(h+u*6)+.22*u,2.2*u,.18*Math.cos(h)),n.scale.setScalar((.055+.063*(l%4)/3)*Math.min(1,u*14,(1-u)*14));n.updateMatrix(),a.setMatrixAt(l,n.matrix)}a.instanceMatrix.needsUpdate=!0}}function w_(i){let e=[[-1.8,.13,-.1],[-.45,.92,.1],[1.6,-.15,-.4]],t=[];e.forEach(([s,r,a])=>t.push([new Ls(.095).translate(s,r,a),16769184]));for(let s=1;s<e.length;s++)t.push([Si(e[s-1],e[s],.019),15911314]);let n=Xs(i,qs(t),-.42,3,-8.5);return(s,r)=>{n.scale.x=.02+.98*r}}function T_(i){let e=[],t=[],n=[];for(let o=0;o<=54;o++){let c=o/54,l=(c-.5)*8,h=.5*Math.sin(c*6)+.22*Math.sin(c*13),u=.64*Math.cos(c*8),d=1.4+.6*Math.sin(c*9),f=.66+.34*Math.sin(c*68+.8*Math.sin(c*14));for(let[g,_]of[[0,0],[.12,.96],[.42,.63],[1,0]])e.push(l,h+d*g,u-.53*g),n.push(.22+.12*g,.91-.36*g,.56+.34*g,_*f*Math.min(1,c*10,(1-c)*10));if(o)for(let g=0;g<3;g++){let _=4*o+g;t.push(_-4,_-3,_,_,_-3,_+1)}}let s=Or(e,t);s.setAttribute("color",new Se(n,4));let r=new yt({vertexColors:!0,transparent:!0,opacity:.8,side:ot,depthWrite:!1}),a=Xs(i,new Ue(s,r),-.4,2.9,-10);return(o,c)=>{a.scale.set(.04+.96*c,.9+.1*Math.sin(o*.43),1),a.rotation.y=.06*Math.sin(o*.27),r.opacity=.8+.05*Math.sin(o*.52)}}function A_(i){let e=[];for(let n=0;n<2;n++){let s=n?13:22;for(let r=0;r<s;r++){let a=r*y_/s+n*.2,o=(n?.82:1.38)*(.89+.11*Math.sin(r*2.4)),c=.86+Math.cos(a)*.64+n*.26,l=Math.sin(a)*o*.7,h=[],u=[],d;for(let f=0;f<=6;f++){let g=f/6,_=.006+.014*(1-g),m=Math.cos(a)*o*g,p=c*(1-Math.pow(1-g,2))-(n?.88:1.62)*g*g;if(d=[m,p,l*g],h.push([m-_,p,l*g],[m+_,p,l*g]),f){let v=2*f;u.push(v-2,v-1,v,v,v-1,v+1)}}e.push([Or(h,u),n?16770460:16758342],[new Ls(.035).translate(...d),16768903])}}let t=Xs(i,qs(e),2,3.87,-6.6);return(n,s)=>{t.scale.setScalar((.18+.82*s)*(1+.025*Math.sin(n*1.16))),t.position.y=-1.15*(1-s),t.rotation.y=.045*Math.sin(n*.38)}}function E_(i){let e=(s,r,a,o,c,l)=>new yn(s,r,a).translate(o,c,l),t=[[e(2.2,2.7,1.3,0,1.36,-.66),3163475],[e(2.38,.15,1.58,0,2.76,-.65),5596017]];for(let s=0;s<3;s++)for(let r=0;r<4;r++){let a=(r-1.5)*.45,o=.57+s*.75;t.push([e(.31,.42,.03,a,o,.013),(s+r)%3===0?16764547:16768924],[e(.025,.42,.035,a,o,.031),5261116])}for(let s=0;s<3;s++)for(let r=0;r<4;r++){let a=(r-1.5)*.45,o=-.69-s*.75;t.push([e(.26,.33,.02,a,o,.02),12029524])}let n=Xs(i,qs(t),1.75,-.03,-12.3);return(s,r)=>{n.scale.y=.95+.05*r}}function R_(i){let e=[[new Yt(.16,.23,.28,14).translate(0,.11,0),12603448],[new Yt(.15,.16,.16,14).translate(0,.33,0),16770491],[new Yt(.025,.035,.58,8).translate(0,.66,0),7755586],[new Wt(.07,8,6).translate(0,.97,0),16433782]],t=Xs(i,qs(e),1.45,-.04,-4.45);return(n,s)=>{t.position.y=(1-s)*.42+.041*Math.sin(n*1.23),t.rotation.z=.12*Math.sin(n*.81)}}var Wa=.65,$c=4.2,yu=Yi(-.38,-.027,-2.18),C_=Yi(.23,.055,-3.38);function Cp(){let i=[0,.055,.015],e=[0,0,-.37],t=[0,0,.3],n=[e,[-.14,.006,-.2],[-.2,.013,.02],[-.13,.006,.18],t],s=[e,[.15,.006,-.19],[.216,.008,-.08],[.074,.031,-.027],[.215,.008,.076],[.13,.006,.18],t],r=a=>Or([i,...a],a.slice(1).flatMap((o,c)=>[0,c+1,c+2]));return qs([[r(n),12743977],[r(s),15378755],[Si([0,.01,-.3],i,.009),16766075],[Si(i,[0,.015,.29],.011),16766075],[Si(i,[-.16,.027,-.095],.006),16369493],[Si(i,[.15,.028,.119],.006),16766075],[Si([0,.015,.29],[.04,.021,.42],.011),10642740]])}function P_(i){let e=Cp(),t=[];i.add(e);let n=Yi(.04,.021,.42).applyAxisAngle(Yi(0,1,0),.12).add(yu);n.y=-.028;let s=new Oi(.93,1,48);s.rotateX(-Math.PI/2);for(let l=0;l<2;l++){let h=new yt({color:12117201,transparent:!0,depthWrite:!1,side:ot}),u=new Ue(l?s.clone():s,h);u.position.copy(n),i.add(u),t.push(u)}let r=(l,h)=>{let u=Math.max(0,l-Wa),d=sn.smoothstep(l,Wa,$c),f=Math.max(0,l-$c),g=1-sn.smoothstep(l,0,Wa),_=1-h;e.position.copy(yu).lerp(C_,d),e.position.x+=.16*Math.sin(Math.PI*d)+.07*Math.sin(f*.9),e.position.y+=(g+_)*.48+.008*Math.sin(u*2.1),e.rotation.set((g+_)*.28+.32*d,.12+.56*d+.17*Math.sin(f*.64),.4*(g+_));for(let m=0;m<t.length;m++){let p=t[m],v=l-Wa-m*.23;p.visible=v>=0&&v<1.25&&h===1,p.visible&&(p.scale.setScalar(.035+.64*v),p.material.opacity=.62*(1-v/1.25))}},a=Yi(.12,1.25,.82),o=Yi(0,0,0),c=!1;return r.grip=l=>{c=!1,e.position.copy(l??a),e.rotation.set(.52,.12,0),e.scale.setScalar(.28);for(let h of t)h.visible=!1},r.release=()=>{o.copy(e.position),c=!0},r.position=e.position,Object.assign((l,h)=>{r(l,h);let u=c?sn.smoothstep(l,0,Wa):1;u<1&&(e.position.copy(o).lerp(yu,u),e.rotation.set(.52*(1-u),.12,0)),e.scale.setScalar(.28+.72*u)},{grip:r.grip,release:r.release,position:e.position})}function I_(i){let e=Cp();return i.add(e),t=>{let n=sn.smoothstep(t,0,1.6);e.position.set(.7+.25*(1-n),.054+.015*Math.sin(t*1.6),-4.73+.42*(1-n)),e.rotation.set(.32+.04*Math.sin(t),.68,.055*Math.sin(t*1.6))}}function L_(i){let e=[[Si([-.47,0,.28],[.47,.16,-.25],.13,10),10380624],[Si([-.475,0,.285],[-.448,.005,.264],.121,10),14722924],[Si([.1,.1,-.04],[.22,.29,.035],.052),11107157]];for(let n=0;n<4;n++)e.push([Si([-.37+n*.1,.089,.22-n*.045],[.15+n*.06,.19,-.08-n*.09],.015),n%2?16755791:14048555]);let t=Xs(i,qs(e),.25,.17,-2.02);return(n,s)=>{t.position.set(.63*(1-s),.6*(1-s),.38*(1-s)),t.rotation.z=.48*(1-s)}}var Rp={shore:S_,deep:i=>Ep(i,!1),stars:w_,forest:i=>Ep(i,!0),aurora:T_,fireworks:A_,citynight:E_,waves:R_,spring:P_,camp:L_,downstream:I_};function Mu(i){if(!Object.hasOwn(Rp,i))throw new RangeError("Unknown story theme: "+i);let e=new tt;e.name="story-"+i,e.visible=!1;let t=Rp[i](e),n=!1;return{group:e,position:t.position,grip(s){n||!t.grip||(e.visible=!0,t.grip(s))},release:t.release,update(s,r){if(n)return;let a=Number.isFinite(r)?sn.clamp(r,0,1):0;e.visible=a>0,e.visible&&(i!=="spring"&&e.scale.setScalar(Math.min(1,a*4)),t(Number.isFinite(s)?Math.max(0,s):0,a))},dispose(){n||(n=!0,e.visible=!1,e.removeFromParent(),e.traverse(s=>{s.isInstancedMesh&&s.dispose(),s.geometry?.dispose(),s.material?.dispose()}),e.clear())}}}function*Br(i,e,t,n,s,r,a,o=!1,c=null){let l=new Is,h=i.getContext(),u=new Set,d=new Set;l.matrixWorldAutoUpdate=!1;let f=[];function g(x,M){x.material&&!x.userData.bedroomHit&&!d.has(x)&&(d.add(x),f.push([x,M]))}n?.traverse(x=>g(x,"destination")),s?.traverse(x=>g(x,"room")),o||(g(r.rim,"rim"),t.traverseVisible(x=>g(x,"visible")));let _=new Set;t.traverseVisible(x=>{x.isLight&&_.add(x)}),n?.traverse(x=>{x.isLight&&_.add(x)}),l.children.push(..._);function m(x){let M=i.xr.enabled,w=i.autoClear,b=x.visible,S=x.frustumCulled,I=h.isEnabled(h.RASTERIZER_DISCARD),{start:P,count:A}=x.geometry.drawRange;try{c&&x.geometry.setDrawRange(P,Math.min(A,3)),i.xr.enabled=!1,i.autoClear=!1,x.visible=!0,x.frustumCulled=!1,l.children.push(x),h.enable(h.RASTERIZER_DISCARD),i.render(l,e)}finally{c&&x.geometry.setDrawRange(P,A),I||h.disable(h.RASTERIZER_DISCARD),l.children.pop(),x.visible=b,x.frustumCulled=S,i.autoClear=w,i.xr.enabled=M}}let p=new Set;function v(x){return JSON.stringify([x.type,!!x.isInstancedMesh,!!x.instanceColor,x.geometry.attributes.color?.itemSize,...[].concat(x.material).map(M=>[M.type,M.customProgramCacheKey(),M.vertexShader,M.fragmentShader,M.side,M.transparent,!!M.vertexColors,M.alphaTest,!!M.map,!!M.normalMap,!!M.roughnessMap,!!M.metalnessMap,!!M.emissiveMap,!!M.alphaMap,M.flatShading])])}function*y(x){let M=v(x),w=!p.has(M);if(p.add(M),!(!w&&!c)){if(w&&i.extensions.has("KHR_parallel_shader_compile")){let b=!1,S;for(i.compileAsync(x,e,l).then(()=>{b=!0},I=>{S=I,b=!0});!b;)yield;if(S)throw S}m(x),yield}}for(let[x,M]of f){let w=[].concat(x.material);for(let b of w){for(let S of[...Object.values(b),...Object.values(b.uniforms??{}).map(I=>I.value)])!S?.isTexture||u.has(S)||(u.add(S),i.initTexture(S),yield);(M==="destination"||M==="room")&&r.prepare(b,M==="destination"?1:0)}if(c){let b=x.material,S=b.transparent,I=b.depthWrite;try{c.blended()&&!S&&(b.transparent=!0,b.depthWrite=!1,b.needsUpdate=!0),yield*y(x)}finally{b.transparent!==S&&(b.transparent=S,b.depthWrite=I,b.needsUpdate=!0)}continue}if(yield*y(x),M==="room"){let b=x.material;if(Array.isArray(b)||a.get(b)?.transparent||!o&&!b.transparent)continue;let S=b.transparent;try{if(b.transparent=!S,b.needsUpdate=!0,o)yield*y(x);else{let I=v(x);p.has(I)||(p.add(I),m(x))}}finally{b.transparent=S,b.needsUpdate=!0}yield}}if(c&&c.blended()){let x=new Set;for(let[M]of f){let w=M.material,b=c.depthMaterials.get(w.side);if(!(w.transparent||!b||x.has(b))){x.add(b),M.material=b;try{yield*y(M)}finally{M.material=w}}}}if(c){let x=h.fenceSync(h.SYNC_GPU_COMMANDS_COMPLETE,0);if(x)try{for(h.flush();h.clientWaitSync(x,0,0)===h.TIMEOUT_EXPIRED;)yield}finally{h.deleteSync(x)}}}function Pp(i,e,t){if(Zc.includes(i))return pu(up(i,e),i,e);let n=["aurora","citynight","fireworks"].includes(i)?Ap(i,t):yp(i,t);return pu({root:n.root,ready:!0,error:"",update(s,r,a){n.root.visible=a,a&&n.update(s)},dispose:n.dispose},i,e)}function Su(i){let e=[];return i.traverse(t=>{t.isLight&&e.push([t,t.intensity])}),t=>{for(let[n,s]of e)n.intensity=s*t}}var Qc=new G(.12,1.48,1.23),D_=new G(0,1,0),js=(i,e,t)=>sn.smoothstep(t,i,e);function Ip(i,e,t,n,s,r,a,o){let c=new tt,l=new tt,h=new tt;i.add(c),c.add(l),l.add(h),c.visible=!1,l.scale.setScalar(3.5);let u=fp(c,Qc);function d(Me,Le){if(Me!=="camp"&&Me!=="fireworks"){let he=Pp(Me,t);if(!Le||!qe)return he;let Ve=null,nt=!1;he.prepare=()=>{if(!(nt||!he.ready||!j)){if(lt>0||dt>=12.8){Ve?.return(),nt=!0;return}Ve??=Br(a,o,i,he.root,l,u,T),nt=Ve.next().done}};let pt=he.dispose;return he.dispose=()=>{Ve?.return(),pt()},he}let Ke=new tt,Ye=null,Ht=null,Oe=!1;function*Gt(){for(Ht=yield*xu(),s(Ht),yield,Ye=Pp(Me,t,Ht),Ke.add(Ye.root);!Ye.ready&&!Ye.error;)yield;if(Ye.root.visible=!0,Le)for(;!j;)yield;yield*Br(a,o,i,Ke,Le?l:null,u,T),Oe=!0}let te=Gt();return{root:Ke,get ready(){return Oe&&Ye.ready},get error(){return Ye?.error},get detail(){return Ye?.detail??"loading"},prepare(){Oe||te.next()},update(he,Ve,nt){Ke.visible=nt,Oe&&Ye.update(he,Ve,nt)},dispose(){te.return(),Ye?.dispose(),Ye=null,Ht?.dispose(),Ht=null,Ke.removeFromParent()}}}let f=null,g=!1,_=null,m=null,p=null,v=!1,y=0,x=0,M="",w=!1,b=!1,S=null,I=null;function P(){return Pe&&ue&&!L&&!mt&&!f&&!$e&&!At&&lt>=.999&&le?.ready}function A(){return P()?w?"return":Ge==="spring"&&v&&x>=$c?"follow":null:null}function R(){let Me=P()?JSON.stringify([Ge,v,A(),b,S]):"";M!==Me&&(M=Me,queueMicrotask(r))}function D(){p&&(c.remove(p.group),p.dispose(),p=null),v=!1,y=0,x=0,w=!1,b=!1,S=null,I=null}function C(Me){p=Mu(Me),c.add(p.group)}function F(){return!P()||Ge!=="spring"||v||y>0?null:(p||(C("spring"),S="offered",p.grip(),R()),S==="offered"?p.position:null)}function B(Me,Le){return S!=="offered"&&S!=="held"||!P()||Ge!=="spring"?!1:(S="held",I=Me,p.grip(Le),R(),!0)}function z(){return S!=="held"||!P()?!1:(p.release(),v=!0,S="released",I=null,R(),!0)}function Q(){(S==="offered"||S==="held")&&(D(),R())}function X(){!P()||w||S==="held"||((!p||!v&&Ge==="spring")&&(D(),C(Ge),p.update(0,0)),b=!1,v=!v,v||(S=null),R(),t())}function O(){f?.warmup?.return(),f?.arrival?.dispose(),f?.scene.dispose(),f=null}function N(){let Me=A();Me&&ft(Me==="follow"?"shore":"spring",Me)}function q(){g=!1,_=null,u.update(0,0)}let j=null,k=null,W=null,Y=!1,oe=new yn,J=new Nt({color:14075303,roughness:1}),ce=new tt;h.add(ce);for(let[Me,Le,Ke,Ye,Ht,Oe]of[[.84,.385,0,.055,.77,1.18],[0,.385,.57,1.72,.77,.055],[0,.754,0,1.74,.045,1.18]]){let Gt=new Ue(oe,J);Gt.position.set(Me,Le,Ke),Gt.scale.set(Ye,Ht,Oe),ce.add(Gt)}let Ie=null,ye=null,ve=!1,_e=new Set;function Je(){ye?.abort(),ye=null}function ct(){if(j||!Pe||document.hidden)return;if(Ie){let{detail:Le,work:Ke,depthMaterials:Ye}=Ie;if(!Ke.next().done)return;Ie=null,ze(Le,Ye);return}if(!ve){if(!ye){let Le=new AbortController;ye=Le;let Ke=setTimeout(()=>{ye===Le&&(ve=!0,Le.abort(),t())},12e3);rp(Le.signal).then(Ye=>{if(Le.signal.aborted||ye!==Le){bs(Ye);return}Ye.userData.roomSource="baked",W?.return(),W=null;for(let Gt of _e)Gt.dispose();_e.clear();let Ht=new Map;Ye.traverse(({material:Gt})=>{Gt&&!Gt.transparent&&!Ht.has(Gt.side)&&Ht.set(Gt.side,new yt({side:Gt.side,colorWrite:!1,depthWrite:!0}))}),Ie={detail:Ye,depthMaterials:Ht,work:Br(a,o,i,null,Ye,u,T,!0,{depthMaterials:Ht,blended:()=>kt<.999})},t()}).catch(()=>{ye===Le&&(ve=!0)}).finally(()=>{clearTimeout(Ke),ye===Le&&(ye=null,t())})}return}Je(),W??=dp();let Me=performance.now()+2;do{let Le=W.next();if(Le.done){let Ke=Le.value;W=null,Pe&&(Ge==="camp"||Ge==="fireworks")?Ie={detail:Ke,work:Br(a,o,i,null,Ke,u,T,!0)}:ze(Ke);return}if(Le.value?.isTexture){_e.add(Le.value),s(Le.value);break}}while(performance.now()<Me)}function ze(Me,Le){if(_e.clear(),j=Me,h.remove(ce),h.add(j),Me.userData.roomSource==="baked"){k=Me.clone(!0);let Ke=[];k.traverse(Ye=>{if(Ye.isMesh){if(Ye.material.transparent){Ke.push(Ye);return}Ye.material=Le.get(Ye.material.side),Ye.userData.roomDepth=!0,Ye.renderOrder=-100}});for(let Ye of Ke)Ye.removeFromParent();k.visible=!1,h.add(k)}Pe&&(de(),t())}let Pe=!1,_t=!1,Ge="shore",$e=null,dt=0,lt=0,kt=.4,H=0,Qt="outside",mt=!1,At=!1,le=null,Ut=null,qe=null,Xe=!1,L=!1,T=new Map,K=null,ue=!0,ae=new G,ge=new en,me=new We,ie=new We,se=new We,fe=new G(1,1,1),U=!1,re=null;function ne(){re=null;for(let[Me,Le]of T)u.disable(Me),Object.assign(Me,Le),Me.needsUpdate=!0;T.clear()}function be(){re=null;for(let Me of[h,e.group])Me.traverse(Le=>{if(!(Le.userData.roomDepth||Le.userData.bedroomHit))for(let Ke of[].concat(Le.material||[]))T.has(Ke)||T.set(Ke,{opacity:Ke.opacity,transparent:Ke.transparent,depthWrite:Ke.depthWrite})});g&&u.assign(l,-1)}function pe(Me){if(re!==Me){re=Me,l.visible=Me>.001,k&&(k.visible=l.visible&&Me<.999);for(let[Le,Ke]of T){Le.opacity=Ke.opacity*Me;let Ye=Me<.999||Ke.transparent;Ye!==Le.transparent&&(Le.transparent=Ye,Le.depthWrite=Ye?!1:Ke.depthWrite,Le.needsUpdate=!0)}}}function xe(Me,Le){ae.set(0,0,-1).applyQuaternion(Le);let Ke=Math.atan2(-ae.x,-ae.z);c.quaternion.setFromAxisAngle(D_,Ke),c.position.copy(Me).sub(ae.copy(Qc).applyQuaternion(c.quaternion)),c.updateMatrixWorld(!0),_t=!0,K=c.position.toArray()}function De(Me){return ie.compose(Me.position,Me.quaternion,fe)}function et(Me,Le,Ke){(!_t||!Ke&&U)&&xe(Me.transform.position,Me.transform.orientation),Ke?(U||(c.updateMatrix(),me.copy(De(Le)).invert().multiply(c.matrix),U=!0),se.multiplyMatrices(De(Le),me).decompose(c.position,c.quaternion,ae)):U=!1}function de(){Pe&&(e.bedroom(j?.userData.roomSource==="baked"),l.add(e.group),be(),pe(kt))}function Fe(){Ut=null}function st(Me,Le=!1){Y=Le,m=null,Pe=!0,_t=!1,U=!1,c.visible=!0,qe=Me,dt=0,lt=0,H=0,kt=.4,Qt="room",Ut=null,mt=!1,At=!1,$e=null,Y&&(mt=!0,kt=Me==="immersive-ar"?.4:1,Qt="preview"),!j&&!Ie&&!ye&&!ve&&ct(),Me||xe(Qc,new en),de(),n(Ge,0,!1),t()}function Ae(Me,Le=!1){if(Le){Je(),Ie&&(Ie.work.return(),Ie.depthMaterials?.forEach(Ke=>Ke.dispose()),bs(Ie.detail),Ie=null),W?.return(),W=null;for(let Ke of _e)Ke.dispose();_e.clear(),ve=!1}if(D(),O(),q(),Pe=!1,c.visible=!1,Me.add(e.group),ne(),le?.dispose(),le=null,Le&&j){if(k){let Ke=new Set;k.traverse(Ye=>{Ye.material&&Ke.add(Ye.material)}),k.removeFromParent(),Ke.forEach(Ye=>Ye.dispose()),k=null}bs(j),j=null,h.add(ce)}Ge="shore",$e=null,Qt="outside",lt=0,H=0,mt=!1,_t=!1,U=!1,Ut=null,n(Ge,0,!1),R()}function ft(Me,Le=null){if(Pe&&!(Me!=="room"&&!Object.hasOwn(Mi,Me))){if(!Le&&(Me!==Ge||Ge==="spring"||w||f?.journey)&&D(),f)f.request=Me,f.journey&&(f.cancelled=!0,f.warmup?.return(),f.warmup=null);else if(Me==="room")mt=!0,At=!0,$e=null;else if(le?.ready&&lt>=.999&&Me!==Ge){let Ke=d(Me,!1);c.add(Ke.root),Ke.root.visible=!1;let Ye=Le==="follow"?Mu("downstream"):null;Ye&&(Ke.root.add(Ye.group),Ye.update(0,1)),f={scene:Ke,to:Me,request:Me,time:0,progress:0,masked:!1,journey:Le,arrival:Ye,warmed:!Le,fromLight:Su(le.root),toLight:Su(Ke.root)},f.toLight(0),b=!1,mt=!1,At=!1,$e=null}else m&&Me===Ge&&(dt=13+12*(.5-Math.sin(Math.asin(1-2*lt)/3)),m=null),mt=!1,At=!1,$e=Me!==Ge?Me:null,dt>=13&&lt===0&&(dt=13);R(),t()}}function jt(Me){!p||S==="offered"||S==="held"||(v&&(x+=Me),y=Ge==="spring"&&v?1:sn.clamp(y+(v?1:-1)*Me/1.25,0,1),p.update(Ge==="spring"||w?x:dt,js(0,1,y)),!v&&y===0&&D())}function zt(Me,Le=!0){if(!Pe)return;if(ue=Le,c.visible=Le,!Le||L){Fe(),n(Ge,0,!1),R();return}let Ke=Ut===null?0:Math.max(0,Math.min(1,(Me-Ut)/1e3));if(Ut=Me,ct(),Y)return;if(dt+=Ke,le&&!le.ready&&dt>13&&(dt=13),f){let Oe=f,Gt=Oe.cancelled||Oe.request!==Oe.to;if(Gt||Oe.scene.prepare?.(),!Gt&&Oe.scene.ready&&!Oe.warmed)try{Oe.warmup??=Br(a,o,i,Oe.scene.root,null,u,T),Oe.warmed=Oe.warmup.next().done}catch(he){Oe.warmupError=he}let te=Oe.scene.ready&&Oe.warmed;if(te&&!Oe.masked&&(Oe.toLight=Su(Oe.scene.root),u.assign(le.root,-1),u.assign(Oe.scene.root,1),Oe.masked=!0,p&&u.assign(p.group,-1)),(te||Gt)&&(Oe.time=sn.clamp(Oe.time+(Gt?-Ke:Ke)/5,0,1)),Oe.progress=js(0,1,Oe.time),Oe.fromLight(1-Oe.progress),Oe.toLight(Oe.progress),u.update(Oe.progress,dt),le.update(dt,1,!0),jt(Ke),te&&(Oe.scene.root.visible=!0,Oe.scene.update(dt,1,!0)),n(Oe.progress>=.5?Oe.to:Ge,1,Xe),Oe.time>=1)D(),le.dispose(),le=Oe.scene,Ge=Oe.to,f=null,lt=1,Oe.arrival&&(p=Oe.arrival,v=!0,y=1,w=!0),u.assign(le.root,0),q();else if(Gt&&Oe.time<=0||Oe.scene.error||Oe.warmupError){let he=Oe.request,Ve=!!(Oe.scene.error||Oe.warmupError);O(),u.assign(le.root,0),p&&u.assign(p.group,0),q(),Ve&&Oe.journey&&!Oe.cancelled?b=!0:(!Ve||he!==Oe.to)&&ft(he)}R();return}($e||At)&&lt>0?(m??={start:lt,time:0},m.time+=Ke,lt=m.start*(1-js(0,3.2,m.time))):$e?(m=null,le?.dispose(),le=null,Ge=$e,$e=null,dt>13&&(dt=13)):mt?(lt=0,m=null):lt=le?.ready?js(13,25,dt):0;let Ye=js(2,10,dt);H=js(2,10,dt),kt=(.4+.6*Ye)*(1-js(.82,1,lt)),!le&&!mt&&(dt>=6||Ge==="camp"||Ge==="fireworks")&&(le=d(Ge,!0),c.add(le.root)),le?.prepare?.(),le?.update(dt,H,lt>1e-5);let Ht=lt>1e-5&&lt<.99999;Ht!==g&&(g=Ht,u.assign(l,Ht?-1:0)),le?.ready&&_!==(Ht?le:null)&&(u.assign(le.root,Ht?1:0),_=Ht?le:null),u.update(lt,dt),pe(kt),Qt=lt>=.999?"nature":lt>.001?"dissolving":dt<2?"room":dt<10?"enclosing":"enclosed",n(Ge,lt,Xe),jt(Ke),R()}return{root:c,eye:Qc,start:st,stop:Ae,beforeArt:ne,choose:ft,advance:zt,updatePlace:et,refreshArt:de,resetClock:Fe,toggleStory:X,travelLeaf:N,offerLeaf:F,holdLeaf:B,releaseLeaf:z,cancelLeaf:Q,get leafPhase(){return S},get springReady(){return Ge==="spring"&&P()},readLeaf(){return S?{phase:S,owner:I,position:c.localToWorld(p.position.clone()).toArray()}:null},get loadingHint(){return!Pe||!ue||L||mt?"":f&&(!f.scene.ready||!f.warmed)?"\u4E0B\u4E00\u5904\u98CE\u666F\u6B63\u5728\u51C6\u5907 \xB7 \u53EF\u7EE7\u7EED\u73AF\u987E\u773C\u524D\u7684\u98CE\u666F":le?.error?"\u98CE\u666F\u6682\u672A\u5C31\u7EEA \xB7 \u53EF\u4ECE\u83DC\u5355\u53E6\u9009\u4E00\u5904":lt===0&&!le?.ready?"\u5750\u7A33\u540E\u73AF\u987E\u623F\u95F4 \xB7 \u53EF\u4ECE\u83DC\u5355\u9009\u62E9\u98CE\u666F":""},get bedroomLight(){return Pe&&j?.userData.roomSource==="baked"?1-lt:0},get active(){return Pe},get animated(){return Y?Pe&&!j&&!ye:Pe&&(!!$e||!mt&&!le?.error||dt<12||lt>0)},audio(Me){Xe=Me,Pe&&n(Ge,lt,Me&&!L)},pause(Me){L=Me,Fe(),Me?n(Ge,0,!1):t()},read(){return{theme:Ge,roomSource:j?.userData.roomSource??(j?"procedural":"loading"),storyReady:!!P(),storyActive:v,storyAmount:y,journeyAction:A(),journeyDestination:f?.journey?f.to:null,journeyError:b,blenderDetail:le?.detail??null,destination:f?.to||$e||null,portalProgress:f?.progress??lt,phase:Qt,elapsed:dt,roomOpacity:kt,backgroundOpacity:H,nature:lt,paused:mt,inside:Pe&&!Y,roomPreview:Pe&&Y,origin:K,mode:qe,tracking:ue,modelReady:le?.ready||!1,assetError:le?.error||""}}}}function Lp(i){let e=document.createElement("canvas");e.width=1024,e.height=112;let t=e.getContext("2d"),n=new hn(e),s=new Zt(.64,.07),r=new yt({map:n,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1}),a=new Ue(s,r);a.position.set(0,.73,.18),a.renderOrder=10001,i.add(a);let o="";return a.visible=!1,{mesh:a,show(c){a.visible=!!c,!(!c||c===o)&&(o=c,t.clearRect(0,0,e.width,e.height),t.font="600 43px sans-serif",t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.lineWidth=7,t.strokeStyle="#153235",t.fillStyle="#fff1d5",t.strokeText(c,512,56,980),t.fillText(c,512,56,980),n.needsUpdate=!0)},dispose(){a.removeFromParent(),n.dispose(),r.dispose(),s.dispose()}}}var F_=.023,wu=.036,el=.075,N_=140;function Dp(i){let e=new G,t=new G,n=new WeakMap,s=null,r=0,a=!1,o=new WeakMap;function c(d,f,g){let _=v=>{let y=g.hand?.get(v);return y&&d.getJointPose?.(y,f)?.transform.position},m=_("thumb-tip"),p=_("index-finger-tip");return!m||!p?null:{thumb:m,index:p,gap:Math.hypot(m.x-p.x,m.y-p.y,m.z-p.z)}}function l(){s&&o.set(s,performance.now()+250),s=null,r=0,a&&(n=new WeakMap,a=!1),i.cancelLeaf()}function h(d,f,g,_=()=>{},m=performance.now()){s&&i.leafPhase!=="held"&&l();let p=!1,v=!1,y=!1;for(let x of g){if(!x.hand)continue;s===x&&(y=!0);let M=c(d,f,x);if(!M){s!==x&&n.delete(x);continue}p=!0,a=!0;let{thumb:w,index:b,gap:S}=M;i.root.worldToLocal(t.copy(e.copy(w).lerp(b,.5)));let I=i.offerLeaf(),P=!!I&&I.distanceToSquared(t)<=el*el;if(_(M,x.handedness,P||s===x),s===x){v=!0,r=m,S>=wu?(i.releaseLeaf(),s=null,r=0,o.set(x,m+250),n.set(x,!0)):i.holdLeaf(x.handedness,t);continue}if(S>=wu){n.set(x,!0);continue}S>F_||!n.get(x)||(n.set(x,!1),!s&&P&&i.holdLeaf(x.handedness,t)&&(s=x,v=!0,r=m))}if(s&&!v){if(!y||m-r>N_){l();return}return}p||l()}function u(d,f,g){if(s===g||performance.now()<(o.get(g)??0))return!0;if(!g.hand||!n.get(g))return!1;let _=i.offerLeaf(),m=_&&c(d,f,g);return!m||m.gap>wu?!1:(i.root.worldToLocal(t.copy(e.copy(m.thumb).lerp(m.index,.5))),_.distanceToSquared(t)<=el*el)}return{step:h,cancel:l,claimsSelect:u}}function Fp(i,e,t,n,s){let r=new zc({canvas:i,alpha:!0,antialias:!0});r.debug.checkShaderErrors=new URLSearchParams(location.search).has("debugShaders"),r.setPixelRatio(Math.min(devicePixelRatio,1.6)),r.xr.enabled=!0,r.xr.setReferenceSpaceType("local-floor");let a=new Is,o=new Ee(2242873),c=new cn(40,1,.02,60);a.background=o;let l=new Hi(16773333,9679788,2.15);a.add(l);let h=new ri(16771259,2.4);h.position.set(-3,6,3),a.add(h);let u=[l.color.clone(),l.groundColor.clone(),h.color.clone()],d=[16053752,16773599,16774632].map(te=>new Ee(te)),f=0;function g(te){te!==f&&(f=te,l.color.lerpColors(u[0],d[0],te),l.groundColor.lerpColors(u[1],d[1],te),h.color.lerpColors(u[2],d[2],te),h.intensity=2.4-1.15*te)}let _=new tt;a.add(_);let m=0;function p(){!_e&&!document.hidden&&!m&&(m=requestAnimationFrame(te=>{m=0,Gt(te),(v.animated()||y.animated)&&p()}))}let v=Qf(p);_.add(v.group);let y=Ip(a,v,p,n,te=>r.initTexture(te),s,r,c),x=Dp(y),M=new Wt(.009,10,6),w=new yt({color:15915708,depthTest:!1,depthWrite:!1}),b=new yt({color:10803642,depthTest:!1,depthWrite:!1}),S={};for(let te of["left","right"])S[te]=["thumb","index"].map(()=>{let he=new Ue(M,w);return he.visible=!1,he.renderOrder=4,a.add(he),he});function I(te,he,Ve){_t!=="immersive-vr"||!["offered","held"].includes(y.leafPhase)||!S[he]||S[he].forEach((nt,pt)=>{nt.position.copy(pt?te.index:te.thumb),nt.material=Ve?b:w,nt.visible=!0})}function P(){for(let te of Object.values(S))for(let he of te)he.visible=!1}let A=new tt;_.add(A);let R=null,D=null,C=!1,F=!1,B=null;function z(){B?.dispose(),B=null,R?.dispose(),D?.dispose(),R=D=null}function Q(){if(!_e||!$e){z();return}if(!R){let te=_t==="immersive-ar";R=np(a,te),D=tp(te);let he=D.mesh;y.root.add(he),he.scale.setScalar(.68),he.position.copy(y.eye),he.position.y+=-.26+.34*.68,he.position.z+=-1.75+.78*.68,B=Lp(y.root),B.mesh.position.copy(y.eye),B.mesh.position.y+=.18,B.mesh.position.z-=1.45}D.mesh.visible=Pe&&!C}function X(){let te=y.leafPhase==="held";if(te!==C){C=te,A.visible=!te,D&&(D.mesh.visible=Pe&&!te);for(let he of q)he.visible=!te;ft()}}let O=new Ta,N=new rt,q=[],j=[],k=[],W=new We,Y=new We,oe=new We,J=new G(1,1,1),ce=new G,Ie=!1,ye=!1,ve=null,_e=null,Je=!1,ct,ze,Pe=!1,_t=null,Ge=!1,$e=!1,dt=0,lt=0,kt=.52,H=2.9,Qt=[],mt=!0,At=0,le=new Set,Ut=new Map,qe=new G,Xe=new G,L=new en;function T(){if(Ge&&!_e){c.position.copy(y.eye),c.rotation.order="YXZ",c.rotation.set(lt,dt,0,"YXZ"),p();return}c.position.set(Math.sin(kt)*H,Ge?.93:1.67,Math.cos(kt)*H),c.lookAt(0,Ge?.29:.03,0),p()}let K=()=>{if(_e)return;let te=i.getBoundingClientRect();if(!te.width||!te.height)return;let he=te.width/te.height;c.aspect=he,c.fov=Math.max(Ge?72:37,2*sn.radToDeg(Math.atan((Ge?.7:.416)/he))),c.updateProjectionMatrix(),r.setSize(te.width,te.height,!1),T()},ue=new ResizeObserver(K);ue.observe(i),K();let ae="",ge=0,me=!1,ie=null,se=new Map,fe=null;function U(te,he){te.fillStyle="#163c3a",te.fillRect(0,0,512,112),te.fillStyle="#ffebc6",te.font="44px sans-serif",te.textAlign="center",te.fillText(he,256,73,480)}function re(){if(fe)return fe;let te=document.createElement("canvas");te.width=1024,te.height=448;let he=te.getContext("2d");return he.fillStyle="#163c3a",he.fillRect(0,0,te.width,te.height),Ha.forEach((Ve,nt)=>{he.save(),he.translate(nt%2*512,Math.floor(nt/2)*112),U(he,Mi[Ve]),he.restore()}),fe=new hn(te),fe}function ne(te){te.material.map!==fe&&te.material.map.dispose(),te.material.dispose(),te.geometry.dispose()}function be(){if(ie&&ne(ie),k.length=0,ie=null,A.clear(),!_e){for(let te of se.values())ne(te);se.clear(),fe?.dispose(),fe=null}}function pe(){ae="",ie&&(A.remove(ie),ne(ie),ie=null,p())}function xe(){let te=ae.match(/.{1,20}/gu);if(!te)return;let he=document.createElement("canvas");he.width=1024,he.height=te.length*58+16;let Ve=he.getContext("2d");Ve.fillStyle="#163c3a",Ve.fillRect(0,0,he.width,he.height),Ve.fillStyle="#ffebc6",Ve.font="46px sans-serif",Ve.textAlign="center",te.forEach((qn,li)=>Ve.fillText(qn,512,53+li*58));let nt=1.42,pt=nt*he.height/he.width,Et=new Ue(new Zt(nt,pt),new yt({map:new hn(he),side:ot,depthTest:!1,depthWrite:!1}));Et.position.set(0,.04+pt/2,.78),Et.renderOrder=1e3,A.add(Et),ie=Et}function De(te,he,Ve,nt){let pt=JSON.stringify([he,te]),Et=se.get(pt);if(!Et){let qn=Ha.indexOf(he),li=new Zt(.46,.103),Ti;if(qn>=0&&Mi[he]===te){Ti=re();let En=li.attributes.uv;for(let hi=0;hi<En.count;hi++)En.setXY(hi,(qn%2+En.getX(hi))/2,(3-Math.floor(qn/2)+En.getY(hi))/4)}else{let En=document.createElement("canvas");En.width=512,En.height=112,U(En.getContext("2d"),te),Ti=new hn(En)}if(Et=new Ue(li,new yt({map:Ti,side:ot,transparent:!0,depthTest:!1,depthWrite:!1})),se.size>=48){for(let[En,hi]of se)if(!hi.parent){ne(hi),se.delete(En);break}}se.set(pt,Et)}Et.position.set(Ve,nt,.78),Et.renderOrder=1e3,Et.userData.pick=he,A.add(Et),k.push(Et)}function et(){if(be(),ft(),!_e)return;if($e?(y.root.add(A),A.scale.setScalar(.68),A.position.copy(y.eye),A.position.y-=.26,A.position.z-=1.75):(_.add(A),A.scale.setScalar(1),A.position.set(0,0,0)),!Pe){De("\u786E\u8BA4\u653E\u7F6E","@lock",0,.12),ft();return}if($e&&me){De("\u5C55\u5F00\u83DC\u5355","@unfold",-.48,-.371),ft();return}$e&&ae&&xe(),[...Qt,...$e?[]:[{key:"@move",title:"\u91CD\u65B0\u653E\u7F6E"}],{key:"@exit",title:"\u9000\u51FA\u7A7A\u95F4"},...$e?[{key:"@fold",title:"\u6536\u8D77\u83DC\u5355"}]:[]].forEach(({title:he,key:Ve},nt)=>De(he,Ve,(nt%3-1)*.48,-.035-Math.floor(nt/3)*.112)),ft()}function de(te){if(mt){if(te==="@surround"&&R){D.rename(R.toggle(F)),p();return}if(te==="@fold"||te==="@unfold"){me=te==="@fold",et(),p();return}if(te==="@exit"){_e?.end();return}if(te==="@move"){Me();return}te&&te!=="@lock"&&e(te)}}let Fe=[],st=[];function Ae(){return st.length=0,O.intersectObjects(Fe,!1,st),st[0]?.object}function ft(){Fe.length=0,!C&&(Fe.push(...k),$e||Fe.push(...v.targets),D?.mesh.visible&&Pe&&_e&&Fe.push(D.mesh))}function jt(te){let he=i.getBoundingClientRect();return N.set(2*(te.clientX-he.left)/he.width-1,1-2*(te.clientY-he.top)/he.height),O.setFromCamera(N,c),Ae()}let zt;i.addEventListener("pointerdown",te=>{zt={x:te.clientX,y:te.clientY,start:kt,yaw:dt,pitch:lt,moved:!1},i.setPointerCapture(te.pointerId)}),i.addEventListener("pointermove",te=>{zt&&Math.hypot(te.clientX-zt.x,te.clientY-zt.y)>6?(zt.moved=!0,Ge?(dt=zt.yaw-(te.clientX-zt.x)*.006,lt=sn.clamp(zt.pitch-(te.clientY-zt.y)*.006,-1.3,1.3)):kt=zt.start-(te.clientX-zt.x)*.008,T()):i.style.cursor=jt(te)?"pointer":"grab"}),i.addEventListener("pointerup",te=>{zt&&!zt.moved&&de(jt(te)?.userData.pick),zt=null}),i.addEventListener("pointercancel",()=>zt=null);function Me(){x.cancel(),P(),ze?.delete(),ze=null,ve=null,Ie=!1,ye=!1,Pe=!1,At++,X(),et()}function Le(te){let he=te.transform;Xe.set(0,0,-1).applyQuaternion(L.copy(he.orientation)),Xe.y=0,Xe.normalize(),Xe.lengthSq()||Xe.set(0,0,-1),qe.copy(he.position).addScaledVector(Xe,1.22),qe.y-=.3,_.position.copy(qe),_.rotation.set(0,Math.atan2(-Xe.x,-Xe.z),0)}async function Ke(te,he){Le(he),Pe=!0,et(),e("@placed");let Ve=++At;try{let nt=_.position,pt=_.quaternion,Et=await te.createAnchor(new XRRigidTransform({x:nt.x,y:nt.y,z:nt.z},{x:pt.x,y:pt.y,z:pt.z,w:pt.w}),ct);Ve===At&&Pe?ze=Et:Et.delete()}catch{}}for(let te=0;te<2;te++){let he=r.xr.getController(te);a.add(he),j.push(he);let Ve=new Ni(new Ze().setFromPoints([new G,new G(0,0,-1.15)]),new us({color:15128743,transparent:!0,opacity:.5}));he.add(Ve),q.push(Ve)}function Ye(te,he){let Ve=te.getPose(he.targetRaySpace,ct);if(Ve)return O.ray.origin.copy(Ve.transform.position),O.ray.direction.set(0,0,-1).applyQuaternion(L.copy(Ve.transform.orientation)),Ae()}function Ht(){ze||Me()}async function Oe(te,he=null){if(_e||Je)return;Je=!0;let Ve;try{if(!navigator.xr||!await navigator.xr.isSessionSupported(te))throw Error("\u5F53\u524D\u6D4F\u89C8\u5668\u672A\u63D0\u4F9B\u8BE5\u7A7A\u95F4\u6A21\u5F0F");Ve=await navigator.xr.requestSession(te,{requiredFeatures:["local-floor"],optionalFeatures:["anchors","hand-tracking"]}),_e=Ve}finally{Je=!1}Ve.addEventListener("visibilitychange",()=>{let nt=document.hidden||Ve.visibilityState!=="visible";nt&&(x.cancel(),P()),y.pause(nt)}),Ve.addEventListener("end",()=>{z(),y.pause(document.hidden),r.setAnimationLoop(null),ct?.removeEventListener("reset",Ht),Me(),_e=null,ct=null,_t=null,_.add(A),Ge&&(y.stop(_),y.start(null,!$e),$e&&y.choose(he??"room")),be(),ft(),le.clear(),Ut.clear(),a.background=o,r.setClearColor(o,1),_.visible=!0,_.position.set(0,0,0),_.rotation.set(0,0,0),_.scale.setScalar(1),T(),t(),requestAnimationFrame(K)},{once:!0});try{if(te==="immersive-ar"&&Ve.environmentBlendMode==="opaque")throw Error("\u5F53\u524D\u8BBE\u5907\u672A\u63D0\u4F9B\u900F\u89C6\u5408\u6210");_t=te,cancelAnimationFrame(m),m=0,r.setAnimationLoop(Gt),await r.xr.setSession(Ve),ct=r.xr.getReferenceSpace(),ct.addEventListener("reset",Ht),_.scale.setScalar(.65),Ge&&(y.stop(_),y.start(te,!$e),$e&&he&&y.choose(he)),a.background=te==="immersive-ar"?null:o,r.setClearColor(o,te==="immersive-ar"?0:1),et();let nt=await Ve.requestReferenceSpace("viewer");Ve.addEventListener("select",pt=>{if(Ve!==_e||Ve.visibilityState!=="visible")return;let Et=pt.frame.getPose(nt,ct);if(!(!Et||ze&&(!ye||!pt.frame.getPose(ze.anchorSpace,ct)))){if(!Pe){Ke(pt.frame,Et);return}$e&&x.claimsSelect(pt.frame,ct,pt.inputSource)||de(Ye(pt.frame,pt.inputSource)?.userData.pick)}})}catch(nt){throw await Ve.end(),nt}}document.addEventListener("visibilitychange",()=>{y.pause(document.hidden||!!_e&&_e.visibilityState!=="visible"),document.hidden?(x.cancel(),P(),cancelAnimationFrame(m),m=0):p()});function Gt(te,he){if(_e&&$e&&_t){let nt=D?.mesh.visible;Q(),nt!==D.mesh.visible&&ft()}else R&&(z(),ft());let Ve=!0;if(he&&ct){let nt=he.getViewerPose(ct);if(_.visible=!!nt,nt&&!Pe&&Le(nt),nt&&ze){let pt=he.getPose(ze.anchorSpace,ct);ye=!!pt,pt?(ve=null,W.fromArray(pt.transform.matrix),Ie||(oe.compose(_.position,_.quaternion,J),Y.copy(W).invert().multiply(oe),Ie=!0),oe.multiplyMatrices(W,Y).decompose(_.position,_.quaternion,ce)):(ve??=te,_.visible=!1,te-ve>=1200&&(Me(),Le(nt),_.visible=!0))}if(Ve=!!nt&&_.visible,Ve&&Ge&&y.updatePlace(nt,_,Pe),_.updateMatrixWorld(!0),le.clear(),nt&&Pe)for(let pt of _e.inputSources){let Et=Ye(he,pt);Et&&le.add(Et.userData.pick)}for(let pt of k)pt.material.color.setHex(le.has(pt.userData.pick)?8716208:16777215)}Ge&&y.advance(te,Ve),he&&ct&&(P(),Ve&&Pe&&$e&&y.springReady&&!document.hidden&&_e.visibilityState==="visible"?x.step(he,ct,_e.inputSources,I):x.cancel(),X()),B?.show(Ve&&Pe&&!me?y.loadingHint:""),R&&(R.tick(te,y.root,y.eye,Ve&&y.root.visible),D.mesh.material.color.setHex(le.has("@surround")?8716208:16777215),(document.hidden||_e.visibilityState==="hidden")&&R.silence()),g(y.bedroomLight),v.tick(te/1e3),r.render(a,c)}return{start:Oe,environment:()=>({...y.read(),leafHand:y.readLeaf(),landscapeDegrees:R?.degrees??180,surroundMix:R?.mix??0,menuFolded:!!_e&&$e&&me}),chooseTheme:te=>y.choose(te),toggleStory:y.toggleStory,travelLeaf:y.travelLeaf,storyMenu(te,he){Qt=te,clearTimeout(ge),ae=he,et(),p(),_e&&he&&(ge=setTimeout(pe,12e3))},sound:te=>{F=te,te||R?.silence(),y.audio(te)},reposition:()=>{_e&&Me()},end:()=>_e?.end(),get mode(){return _t},get locked(){return Pe},show(te,he,Ve,nt,pt){let Et=!$e&&pt,qn=$e&&!pt;(Et||qn||!_e)&&(me=!1);let li=Ge!==!!he,Ti=li&&!!he;qn||Ge&&!he?(_.add(A),y.stop(_,!he),q.forEach(En=>En.visible=!0)):Ge&&y.beforeArt(),(Et||Ti)&&(dt=0,lt=0),(Ge!==!!he||$e!==pt)&&(kt=he?.23:.52,H=pt?1.65:he?2.25:2.9,Ge=!!he,$e=pt,T()),v.show(te.scene,he,Ve,te.seed),he&&(Et||qn||Ti?y.start(_t,!pt):y.refreshArt()),(li||Et||qn)&&K(),Qt=nt,et(),p()},texture:te=>{v.texture(te),p()},busy:te=>mt=!te,dispose(){cancelAnimationFrame(m),m=0,clearTimeout(ge),ue.disconnect(),z(),be(),v.dispose?.(),M.dispose(),w.dispose(),b.dispose();for(let te of q)te.geometry.dispose(),te.material.dispose();r.dispose()}}}var Op=location.hash.slice(1),Bp=location.port==="18743"||/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(Op),kp={"X-World-Session":Op},Tu="meditation.creation.v1",Np=Promise.resolve();function U_(i){if(typeof navigator<"u"&&navigator.locks?.request)return navigator.locks.request(Tu,i);let e=Np.then(i,i);return Np=e.catch(()=>{}),e}function Up(i){if(!Number.isSafeInteger(i?.version)||i.version<0||i.version>=Number.MAX_SAFE_INTEGER||!i.catalog||Array.isArray(i.catalog)||typeof i.catalog!="object")throw Error("\u5B58\u6863\u683C\u5F0F\u5F02\u5E38\uFF0C\u5DF2\u4FDD\u7559\u539F\u6587\u4EF6");return i}async function tl(){if(!Bp)return Up(JSON.parse(localStorage.getItem(Tu)||'{"version":0,"legacy":0,"catalog":{}}'));let i=await fetch("state",{headers:kp,cache:"no-store"});if(!i.ok)throw Error("\u8BF7\u4ECE\u5E94\u7528\u7684\u521B\u4E16\u51A5\u60F3\u5165\u53E3\u91CD\u65B0\u8FDB\u5165");return Up(await i.json())}async function zp(i,e){if(!Bp)return U_(async()=>{if((await tl()).version!==i.version)throw Error("\u53E6\u4E00\u7A97\u53E3\u5DF2\u4FEE\u6539\u4E16\u754C\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165");let a={...i,version:i.version+1,catalog:e};return localStorage.setItem(Tu,JSON.stringify(a)),a});let t=JSON.stringify({version:i.version,catalog:e}).replace(/[^\x00-\x7F]/g,r=>"\\u"+r.charCodeAt(0).toString(16).padStart(4,"0")),n=await fetch("state",{method:"POST",headers:{...kp,"Content-Type":"application/json"},body:t});if(!n.ok)throw Error(n.status===409?"\u53E6\u4E00\u7A97\u53E3\u5DF2\u4FEE\u6539\u4E16\u754C\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165":"\u4FDD\u5B58\u5931\u8D25\uFF0C\u539F\u5B58\u6863\u4ECD\u7136\u53EF\u7528");let s=await n.json();if(s.version!==i.version+1)throw Error("\u4FDD\u5B58\u56DE\u6267\u5F02\u5E38\uFF0C\u8BF7\u91CD\u65B0\u8F7D\u5165");return{...i,version:s.version,catalog:e}}var kr=null;function Gp(){return kr||(kr=new Promise((i,e)=>{let t=indexedDB.open("creation-media",1);t.onupgradeneeded=()=>t.result.createObjectStore("assets"),t.onsuccess=()=>i(t.result),t.onerror=()=>{kr=null,e(t.error)},t.onblocked=()=>{kr=null,e(Error("\u5A92\u4F53\u5B58\u50A8\u88AB\u5360\u7528\uFF0C\u8BF7\u91CD\u8BD5"))}}),kr)}async function O_(i){let e=await i.arrayBuffer(),t=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",e)),s=>s.toString(16).padStart(2,"0")).join(""),n=await Gp();return await new Promise((s,r)=>{let a=n.transaction("assets","readwrite");a.objectStore("assets").put(i,t),a.oncomplete=s,a.onerror=()=>r(a.error),a.onabort=()=>r(a.error)}),"asset:"+t}async function Au(i){let e=await Gp();return new Promise((t,n)=>{let s=e.transaction("assets").objectStore("assets").get(i.slice(6));s.onsuccess=()=>t(s.result),s.onerror=()=>n(s.error)})}async function Vp(i,e,t,n){let s=new URL(i);if(s.protocol!=="https:"&&!["localhost","127.0.0.1"].includes(s.hostname))throw Error("\u751F\u6210\u670D\u52A1\u9700\u8981 HTTPS \u5730\u5740");let r={"Content-Type":"application/json"};e&&(r.Authorization="Bearer "+e);let a=await fetch(s,{method:"POST",headers:r,body:JSON.stringify(t),signal:n,redirect:"error",credentials:"omit",referrerPolicy:"no-referrer"});if(!a.ok)throw Error("\u751F\u6210\u670D\u52A1\u8FD4\u56DE "+a.status);let o=16*1024*1024,c=a.body.getReader(),l=[],h=0;try{for(;;){let{value:d,done:f}=await c.read();if(f)break;if(h+=d.length,h>o)throw await c.cancel(),Error("\u7D20\u6750\u8D85\u8FC7 16 MB");l.push(d)}}finally{c.releaseLock()}let u=new Blob(l,{type:a.headers.get("Content-Type")?.split(";")[0]||""});if(u.size===0||u.size>16*1024*1024)throw Error("\u7D20\u6750\u5927\u5C0F\u4E0D\u9002\u5408\u5934\u663E");if(t.kind==="image"){if(!["image/png","image/jpeg","image/webp"].includes(u.type))throw Error("\u8BF7\u8FD4\u56DE PNG\u3001JPEG \u6216 WebP");let d=await createImageBitmap(u),f=d.width<=4096&&d.height<=4096;if(d.close(),!f)throw Error("\u7EB9\u7406\u8D85\u8FC7 4096 \u50CF\u7D20")}else{if(!u.type.startsWith("audio/"))throw Error("\u8BF7\u8FD4\u56DE\u97F3\u9891\u6587\u4EF6");let d=new AudioContext;try{if((await d.decodeAudioData(await u.arrayBuffer())).duration>120)throw Error("\u5FAA\u73AF\u97F3\u8F68\u6700\u957F\u4E24\u5206\u949F")}finally{await d.close()}}return O_(u)}var zr={shore:{opening:"\u5C0F\u65F6\u5019\u6298\u7684\u8239\uFF0C\u603B\u820D\u4E0D\u5F97\u4E0B\u6C34\u3002\u8FD9\u4E00\u53EA\u6298\u597D\u4E86\uFF0C\u6D77\u5C31\u5728\u811A\u8FB9\u3002",action:"\u653E\u4E0B\u7EB8\u8239",changed:"\u8239\u5E95\u78B0\u5230\u4E86\u6D77\u3002\u90A3\u9053\u6298\u75D5\uFF0C\u539F\u6765\u771F\u80FD\u6258\u4F4F\u4E00\u6761\u8239\u3002",undo:"\u6536\u56DE\u7EB8\u8239"},deep:{opening:"\u5C0F\u65F6\u5019\u8DB4\u5728\u9C7C\u7F38\u524D\uFF0C\u4F60\u6700\u7231\u770B\u90A3\u4E32\u4ECE\u77F3\u7F1D\u91CC\u5192\u51FA\u7684\u6CE1\u6CE1\u3002\u5982\u4ECA\u4F60\u5750\u5728\u6C34\u91CC\u3002",action:"\u653E\u51FA\u6C14\u6CE1",changed:"\u6C14\u6CE1\u4ECE\u773C\u524D\u5347\u8D77\u3002\u8FD9\u56DE\uFF0C\u4F60\u770B\u89C1\u4E86\u5B83\u4EEC\u7684\u5E95\u9762\u3002",undo:"\u6536\u8D77\u6C14\u6CE1"},stars:{opening:"\u4ED6\u6559\u4F60\u8BA4\u661F\u7684\u90A3\u4E2A\u665A\u4E0A\uFF0C\u53EA\u6559\u4E86\u4E09\u9897\u3002\u4F60\u8FD8\u8BB0\u5F97\u624B\u6307\u5212\u8FC7\u7684\u987A\u5E8F\u3002",action:"\u8FDE\u8D77\u4E09\u661F",changed:"\u4E09\u9897\u661F\u4E4B\u95F4\u6709\u4E86\u7EC6\u7EBF\u3002\u9694\u4E86\u8FD9\u4E48\u591A\u5E74\uFF0C\u4F60\u7684\u624B\u8FD8\u8BB0\u5F97\u3002",undo:"\u89E3\u5F00\u661F\u7EBF"},forest:{opening:"\u7B2C\u4E00\u6B21\u8FDB\u6797\u5B50\uFF0C\u4F60\u5E26\u4E86\u4E2A\u6349\u8424\u706B\u866B\u7684\u74F6\u5B50\u3002\u8FD9\u6B21\u4F60\u7A7A\u7740\u624B\u6765\u3002",action:"\u5524\u6765\u6D41\u8424",changed:"\u51E0\u70B9\u8424\u706B\u805A\u5230\u8FD1\u5904\u3002\u624B\u8FD8\u7A7A\u7740\uFF0C\u5DF2\u7ECF\u770B\u5F97\u5F88\u6E05\u695A\u3002",undo:"\u653E\u5F52\u6D41\u8424"},aurora:{opening:"\u5BC4\u6765\u7684\u660E\u4FE1\u7247\u4E0A\uFF0C\u6781\u5149\u88AB\u7EB8\u8FB9\u622A\u53BB\u4E86\u4E00\u534A\u3002\u4ECA\u591C\u7EC8\u4E8E\u770B\u5230\u4E86\u8FD9\u7247\u5929\u3002",action:"\u5C55\u5F00\u5149\u5E26",changed:"\u5149\u5E26\u5728\u591C\u7A7A\u8212\u5C55\u5F00\u6765\u3002\u76EE\u5149\u8D8A\u8FC7\u4E86\u8BB0\u5FC6\u91CC\u90A3\u9053\u7EB8\u8FB9\u3002",undo:"\u6536\u62E2\u5149\u5E26"},fireworks:{opening:"\u4ECE\u524D\u5B88\u5C81\uFF0C\u4F60\u603B\u5728\u6700\u540E\u4E00\u6735\u793C\u82B1\u524D\u7761\u7740\u3002\u4ECA\u591C\u7ED9\u81EA\u5DF1\u7559\u4E86\u4E00\u6735\u3002",action:"\u70B9\u4EAE\u793C\u82B1",changed:"\u90A3\u6735\u793C\u82B1\u5F00\u4E86\u3002\u8FD9\u4E00\u56DE\uFF0C\u4F60\u770B\u5230\u4E86\u3002",undo:"\u6536\u8D77\u793C\u82B1"},citynight:{opening:"\u591C\u8239\u9760\u5CB8\u524D\uFF0C\u4F60\u4E60\u60EF\u4ECE\u4E00\u57CE\u706F\u706B\u91CC\uFF0C\u627E\u90A3\u6247\u66FF\u665A\u5F52\u7684\u4EBA\u7559\u7740\u7684\u7A97\u3002",action:"\u70B9\u4EAE\u7A97\u706F",changed:"\u5CB8\u4E0A\u591A\u4E86\u4E00\u5904\u4EAE\u7A97\u3002\u4ECA\u665A\uFF0C\u6362\u4F60\u6765\u7559\u706F\u3002",undo:"\u7184\u706D\u7A97\u706F"},waves:{opening:"\u8DDF\u5916\u516C\u770B\u6D77\u65F6\uFF0C\u4ED6\u95EE\uFF0C\u4E24\u9053\u6D6A\u4E4B\u95F4\u7684\u6D77\u9762\u6709\u591A\u9AD8\uFF1F\u4F60\u4E00\u76F4\u6CA1\u627E\u7740\u53C2\u7167\u3002",action:"\u653E\u4E0B\u6D6E\u6807",changed:"\u6D6E\u6807\u968F\u6D6A\u8D77\u4F0F\u3002\u6D6A\u5934\u8FC7\u53BB\uFF0C\u4F60\u8FD8\u770B\u5F97\u89C1\u6C34\u5F80\u4E0B\u843D\u4E86\u591A\u5C11\u3002",undo:"\u6536\u56DE\u6D6E\u6807"},spring:{opening:"\u4F60\u4EEC\u5C0F\u65F6\u5019\u770B\u6CC9\u6C34\u6BD4\u8D5B\uFF0C\u8C01\u5148\u731C\u4E2D\u4E00\u7247\u843D\u53F6\u4F1A\u5F80\u54EA\u513F\u53BB\uFF0C\u8C01\u5C31\u8D62\u3002",action:"\u653E\u4E0B\u843D\u53F6",changed:"\u53F6\u5B50\u843D\u5728\u6C34\u9762\u4E0A\u3002\u4F60\u76EF\u7740\u5B83\uFF0C\u5DEE\u70B9\u628A\u731C\u597D\u7684\u7B54\u6848\u8BF4\u51FA\u58F0\u6765\u3002",undo:"\u62FE\u56DE\u843D\u53F6",atOutlet:"\u7F3A\u4E86\u4E00\u89D2\u7684\u53F6\u5B50\u5728\u6CC9\u53E3\u6253\u8F6C\u3002",follow:"\u53BB\u4E0B\u6E38\u770B\u770B",atSea:"\u6728\u821F\u65C1\u6F02\u6765\u4E00\u7247\u53F6\u5B50\u3002\u53F3\u8FB9\u4E5F\u7F3A\u4E86\u4E00\u89D2\u3002",return:"\u56DE\u5230\u6CC9\u8FB9"},camp:{opening:"\u5B88\u591C\u7684\u4EBA\u4EA4\u73ED\u65F6\uFF0C\u7279\u610F\u7559\u4E86\u4E00\u6839\u597D\u67F4\u3002\u8F6E\u5230\u4F60\u5750\u5728\u706B\u8FB9\u4E86\u3002",action:"\u6DFB\u6839\u67F4",changed:"\u90A3\u6839\u67F4\u8FDB\u4E86\u706B\u5806\u3002\u7B49\u4E0B\u4E00\u4F4D\u6765\uFF0C\u706B\u8FD8\u4F1A\u4EAE\u7740\u3002",undo:"\u62BD\u56DE\u6728\u67F4"}};function Hp(i,e,t="leaf"){let n=String(i??"").trim(),s=!!e?.scene?.rooms?.[t]?.style,r=!!e?.scene?.garden;return!n||/发生什么|会怎样|怎么变|看看|解释|说明|预览/.test(n)?s?r?{action:"explain",commits:!1,reply:"\u7A97\u5916\u7684\u96E8\u540E\u82B1\u56ED\u5DF2\u7ECF\u7559\u5728\u4E86\u8FD9\u5EA7\u57CE\u91CC\uFF1B\u51FA\u95E8\u56DE\u5230\u8857\u533A\u6E29\u5BA4\u65C1\u5C31\u80FD\u770B\u89C1\u6210\u7247\u82B1\u4E1B\uFF0C\u4E5F\u53EF\u4EE5\u968F\u65F6\u64A4\u9500\u3002"}:{action:"explain",commits:!1,reply:"\u8FD9\u573A\u7EC6\u96E8\u4F1A\u6CBF\u82B1\u69FD\u6E17\u5165\u6E29\u5BA4\u5916\u7684\u6CE5\u571F\uFF0C\u7A97\u5916\u5E7C\u82D7\u4F1A\u62BD\u51FA\u65B0\u53F6\u5E76\u7EFD\u51FA\u4E0E\u5E7C\u82D7\u540C\u8272\u7684\u82B1\u4E1B\u3002\u5F53\u524D\u4EC5\u4F5C\u9884\u6F14\uFF0C\u4E0D\u4F1A\u6539\u5199\u4E16\u754C\uFF1B\u8BF4\u300C\u7559\u4E0B\u8FD9\u6B21\u751F\u957F\u300D\u6216\u70B9\u51FB\u786E\u8BA4\u624D\u4F1A\u4FDD\u5B58\u3002"}:{action:"explain",commits:!1,reply:"\u82B1\u69FD\u91CC\u8FD8\u6CA1\u6709\u5E7C\u82D7\u3002\u5148\u521B\u9020\u4E00\u682A\u5E7C\u82D7\uFF0C\u518D\u63A8\u6F14\u4E00\u573A\u96E8\u3002"}:/撤销|恢复|还原|收回/.test(n)?e?.past?.length?{action:"undo",commits:!0,commandType:"undo",reply:"\u5DF2\u64A4\u9500\u4E0A\u4E00\u6B65\u6539\u52A8\uFF0C\u80B2\u82D7\u95F4\u4E0E\u8857\u533A\u82B1\u56ED\u72B6\u6001\u5DF2\u540C\u6B65\u8FD8\u539F\u3002"}:{action:"noop",commits:!1,reply:"\u5F53\u524D\u6CA1\u6709\u53EF\u64A4\u9500\u7684\u4E16\u754C\u53D8\u66F4\u3002"}:/留下|确认|保存|种下|让它长/.test(n)?s?r?{action:"noop",commits:!1,reply:"\u8FD9\u6B21\u96E8\u540E\u751F\u957F\u5DF2\u7ECF\u7559\u5728\u4E16\u754C\u91CC\u4E86\uFF0C\u65E0\u9700\u91CD\u590D\u63D0\u4EA4\u3002"}:{action:"commit",commits:!0,commandType:"grow",reply:"\u5DF2\u5C06\u8FD9\u573A\u96E8\u540E\u7684\u751F\u957F\u5199\u5165\u8FD9\u5EA7\u57CE\u3002\u51FA\u95E8\u56DE\u5230\u6E29\u5BA4\u8857\u533A\uFF0C\u5C31\u80FD\u8BA4\u51FA\u4F60\u7684\u82B1\u56ED\u3002"}:{action:"noop",commits:!1,reply:"\u8BF7\u5148\u5728\u80B2\u82D7\u95F4\u79CD\u4E0B\u5E7C\u82D7\uFF0C\u518D\u786E\u8BA4\u96E8\u540E\u751F\u957F\u3002"}:{action:"explain",commits:!1,reply:"\u6211\u53EA\u8D1F\u8D23\u8BB2\u89E3\u82B1\u69FD\u4E0E\u96E8\u540E\u82B1\u56ED\u7684\u53D8\u5316\uFF0C\u6216\u5728\u60A8\u660E\u786E\u8BF4\u300C\u7559\u4E0B\u8FD9\u6B21\u751F\u957F\u300D\u65F6\u63D0\u4EA4\u4FDD\u5B58\u3002"}}var qa=!1,ja="shore",Qi=!1,jp=!1,Ru;function Cu(i){ja=i,Xt.chooseTheme(i),ul()}var $i=i=>document.getElementById(i),Dn,bt,Tt="home",Lt="lamp",vs="library",sl=0,rl,Ks=null,al=null,Js=null,Ys="image",Zi="builtin:0",ol=0,nl=!1,_s=!1,wi=!0,qr=[],Pu,Kp=0,Vr,Xa="",Hr="",Xr="",il=0,ci=new Audio;ci.loop=!0;var cl=()=>Hc(Vs[sl],Object.keys(Dn?.catalog||{}).length?0:Dn?.legacy),Jp={library:["lamp","film"],workshop:["bell"],greenhouse:["leaf"]},ll={library:"\u501F\u5149\u9986",workshop:"\u4FEE\u7406\u94FA",greenhouse:"\u6E29\u5BA4"},Iu=Vf(),Xt=Fp(document.querySelector("canvas"),Qp,()=>{wi=!0,++il,ci.pause(),Iu.stop(),Hr="",mn(""),pn()},(i,e,t)=>{ci.volume=_s?.32*(1-e):.5,Iu.update(i,e,t&&!document.hidden)},ul);window.meditationEnvironment=()=>Xt.environment();var Wr=(i,e)=>$i(i).textContent=e;function mn(i){Wr("status",i)}function Qe(i,e,t){return{key:i,title:e,fn:t}}function B_(i){if(i.leafHand?.phase==="offered")return"\u7528\u62C7\u6307\u548C\u98DF\u6307\u634F\u4F4F\u773C\u524D\u7684\u53F6\u5B50\u3002";if(i.leafHand?.phase==="held")return"\u677E\u5F00\u624B\uFF0C\u8BA9\u53F6\u5B50\u843D\u8FDB\u6CC9\u6C34\u3002";if(i.journeyError)return"\u98CE\u666F\u6682\u672A\u5C31\u7EEA\uFF0C\u53EF\u4EE5\u518D\u8BD5\u4E00\u6B21\u3002";if(i.journeyAction==="return")return zr.spring.atSea;if(i.journeyAction==="follow")return zr.spring.atOutlet;let e=zr[i.theme];return i.storyActive?e.changed:e.opening}function Yp(){let i=$i("actions").contains(document.activeElement)?document.activeElement.dataset.key:null,e=$i("actions");e.replaceChildren(...qr.map(t=>{let n=document.createElement("button");return n.textContent=t.title,n.dataset.key=t.key,n.disabled=nl,n.onclick=()=>Qp(t.key),t.key==="story"&&(n.dataset.storyAction="",n.setAttribute("aria-pressed",String(Xt.environment().storyActive))),n})),i&&queueMicrotask(()=>{document.activeElement===document.body&&e.querySelector('[data-key="'+CSS.escape(i)+'"]')?.focus({preventScroll:!0})})}function ul(){if(!Dn||Tt!=="quiet")return;let i=Xt.environment(),e=i.storyReady?B_(i):"",t=i.journeyDestination||ja,n=Qi?"\u5750\u7A33\u540E\u73AF\u987E\u56DB\u5468\uFF0C"+Mi[t]+"\u6B63\u5728\u5C55\u5F00\u3002":t==="room"?"\u7559\u5728\u623F\u95F4\u91CC\uFF0C\u968F\u65F6\u53EF\u4EE5\u518D\u9009\u4E00\u5904\u98CE\u666F\u3002":"\u76EE\u7684\u5730 \xB7 "+Mi[t]+"\u3002\u5750\u7A33\u540E\u73AF\u987E\u56DB\u5468\u3002";Wr("hint",e||n),qr=$p(),Yp(),Xt.storyMenu(qr,e)}function Kt(i){i!=="preview"&&(Xr="",Ks=null),i!=="media"&&Vr?.abort(),Tt=i,rl=null,al=null,i==="draft"||i==="place"?Js??=cl():Js=null,i==="growth"&&bt&&!bt.scene[Lt==="lamp"?"street":"garden"]&&bt.scene.rooms[Lt].style&&(al=Fr(bt,{type:"grow",id:crypto.randomUUID(),worldId:bt.id,revision:bt.revision,room:Lt})),mn(""),pn()}function Wp(i){if(_s=!1,Qi){bt=Ru,Ru=null,Qi=!1,wi=!0;let e=new URL(location.href);e.searchParams.delete("journey"),history.replaceState(null,"",e),Kt("home");return}Kt(i)}function Fu(){return Object.values(Dn.catalog)}function Zp(){try{localStorage.setItem("creation.last",bt.id)}catch{}}async function hl(i){Dn=await zp(Dn,{...Dn.catalog,[i.id]:i}),bt=i,Zp()}async function xs(i,e){await hl(Fr(bt,{id:crypto.randomUUID(),worldId:bt.id,revision:bt.revision,type:i,room:Lt,value:e}))}async function Lu(i){Lt=i,vs=fn[i].track,await xs("visit"),Kt("room")}async function k_(){if(Xt.mode&&await Xt.end(),!location.hash){mn("\u8BF7\u4ECE PICO \u5E94\u7528\u6253\u5F00\u9759\u6620\u94F6\u5E55");return}if(ci.pause(),Hr="",!(await fetch("cinema",{method:"POST",headers:{"X-World-Session":location.hash.slice(1)}})).ok)throw Error("\u9759\u6620\u94F6\u5E55\u6682\u65F6\u65E0\u6CD5\u6253\u5F00")}function z_(i){vs=i,Lt=Jp[i][0],Kt("door")}function G_(){return Tt==="draft"||Tt==="place"||!bt?Js??(Js=cl()):Tt==="preview"&&rl?rl:Tt==="growth"&&al?al:bt}var Du=()=>["room","edit","preview","media","quiet","themes"].includes(Tt)&&Xr!=="building"||Tt==="growth"&&Lt==="leaf"||Tt==="room"||Tt==="quiet";function Gr(i,e){Xr=i;let t={id:crypto.randomUUID(),worldId:bt.id,revision:bt.revision,room:Lt,type:i,value:e};rl=Fr(bt,t),Ks=t,Tt="preview",mn(""),pn()}function $p(){let i=(s,r="\u8FD4\u56DE")=>Qe("back",r,()=>Kt(s)),e=bt,t=e?.scene.rooms[Lt],n=fn[Lt];if(Tt==="home")return[Qe("new","\u521B\u9020\u4E16\u754C",()=>Kt("draft")),...e?[Qe("continue","\u7EE7\u7EED\u8FD9\u5EA7\u57CE",()=>Kt("city")),...e.scene.buildings[fn[e.lastRoom].track]?[Qe("resume","\u56DE\u4E0A\u6B21\u623F\u95F4",()=>Lu(e.lastRoom))]:[],Qe("worlds","\u6211\u7684\u4E16\u754C",()=>Kt("worlds"))]:[]];if(Tt==="worlds")return[...Fu().map((s,r)=>Qe(s.id,s.seed+" \xB7 "+(r+1),()=>{bt=s,Zp(),Kt("city")})),i("home")];if(Tt==="draft")return[Qe("seed","\u6362\u4E00\u4E2A\u508D\u665A",()=>{sl=(sl+1)%Vs.length,Js=cl(),pn()}),Qe("place","\u51C6\u5907\u653E\u7F6E",()=>{Kt("place"),Xt.reposition?.()}),i("home","\u53D6\u6D88")];if(Tt==="place")return[Qe("confirm","\u786E\u8BA4\u843D\u70B9",async()=>{if(Xt.mode&&!Xt.locked){mn("\u8BF7\u6307\u5411\u843D\u70B9\u540E\u786E\u8BA4");return}let s=Js??cl();Js=null,await hl(s),Kt("city")}),i("draft","\u53D6\u6D88")];if(Tt==="city")return[...Object.keys(ll).map(s=>Qe("house:"+s,(e.scene.buildings[s]?"":"\u5730\u5757 \xB7 ")+ll[s],()=>z_(s))),...e.past.length?[Qe("undo","\u64A4\u9500",async()=>{await xs("undo"),pn()})]:[],Qe("port","\u6D77\u6E7E\u7801\u5934",()=>Kt("port")),Qe("worlds","\u6211\u7684\u4E16\u754C",()=>Kt("worlds")),i("home","\u79BB\u5F00\u57CE\u5E02")];if(Tt==="port")return[Qe("cat","\u6E38\u73A9\u732B\u5C9B\u57CE\u5E02",()=>Eu("cat-city")),Qe("park","\u8FDB\u5165\u5E7B\u60F3\u4E50\u56ED",()=>Eu("starlight")),i("city","\u56DE\u5230\u8857\u4E0A")];if(Tt==="door"){let s=e.scene.buildings[vs];return[...s?Jp[vs].map(r=>Qe(r,"\u8FDB\u5165"+fn[r].name,()=>Lu(r))):[],Qe("building",s?"\u7FFB\u65B0\u6574\u680B\u697C":"\u5728\u5730\u5757\u5EFA\u697C",()=>Gr("building",s%3+1)),...s?[Qe("demolish","\u62C6\u9664\u5EFA\u7B51",()=>Gr("building",0))]:[],...e.past.length?[Qe("undo","\u64A4\u9500",async()=>{await xs("undo"),pn()})]:[],i("city","\u56DE\u5230\u8857\u4E0A")]}if(Tt==="room")return[Qe("object","\u7F16\u8F91"+n.object,()=>Kt("edit")),Qe("sit","\u5750\u4E0B\u51A5\u60F3",()=>{qa=!1,ja="shore",_s=!0,Kt("quiet")}),...["lamp","leaf"].includes(Lt)&&t.style&&!e.scene[Lt==="lamp"?"street":"garden"]?[Qe("grow",Lt==="leaf"?"\u63A8\u6F14\u4E00\u573A\u96E8":"\u63A8\u6F14\u4E00\u4E2A\u508D\u665A",()=>Kt("growth"))]:[],...Lt==="film"?[Qe("cinema","\u6253\u5F00\u9759\u6620\u94F6\u5E55",k_)]:[],...t.style?[Qe("themes","\u56FE\u6848\u4E0E\u58F0\u97F3",()=>Kt("themes"))]:[],Qe("sound",wi?"\u5F00\u542F\u914D\u4E50":"\u9759\u97F3",Xp),...e.past.length?[Qe("undo","\u64A4\u9500",async()=>{await xs("undo"),pn()})]:[],...jp?[Qe("island","\u56DE\u732B\u5C9B",()=>Eu("cat-city",!0))]:[],i("door","\u51FA\u95E8")];if(Tt==="edit")return[...t.style?[Qe("renew","\u7FFB\u65B0"+n.object,()=>Gr("renew")),Qe("rotate","\u8F6C\u52A8"+n.object,()=>Gr("rotate")),Qe("remove","\u6BC1\u706D"+n.object,()=>Gr("remove"))]:[Qe("create","\u521B\u9020"+n.object,()=>Gr("create"))],...e.past.length?[Qe("undo","\u64A4\u9500",async()=>{await xs("undo"),pn()})]:[],...e.future.length?[Qe("redo","\u91CD\u505A",async()=>{await xs("redo"),pn()})]:[],i("room")];if(Tt==="preview"){let s=Ks,r=s?.type==="building"?"door":"room";return[Qe("confirm","\u786E\u8BA4\u6539\u53D8",async()=>{await hl(Fr(bt,s)),Xr="",Ks=null,Kt(r)}),Qe("cancel","\u53D6\u6D88",()=>{Xr="",Ks=null,Kt(r)})]}if(Tt==="growth"){let s=e.scene[Lt==="lamp"?"street":"garden"];return[...s?[]:[Qe("keep","\u7559\u4E0B\u8FD9\u6B21\u751F\u957F",async()=>{await xs("grow"),Kt("room")})],...Lt==="leaf"?[Qe("explain","\u95EE\u6267\u4E8B\uFF1A\u4F1A\u53D1\u751F\u4EC0\u4E48",()=>{mn(Hp("\u4F1A\u53D1\u751F\u4EC0\u4E48",e,"leaf").reply)})]:[],i("room",s?"\u56DE\u623F\u95F4":"\u653E\u5F03\u63A8\u6F14")]}if(Tt==="quiet"){let s=Xt.environment(),r=Qe("sound",wi?"\u542C\u5EFA\u7B51\u914D\u4E50":"\u5173\u95ED\u914D\u4E50",Xp),a=[];s.storyReady&&s.journeyAction!=="return"&&s.leafHand?.phase!=="held"&&a.push(Qe("story",zr[s.theme][s.storyActive?"undo":"action"],()=>Xt.toggleStory())),s.journeyAction&&a.push(Qe("leaf-"+s.journeyAction,zr.spring[s.journeyAction],()=>Xt.travelLeaf()));let o=Qe("leave",Qi?"\u7ED3\u675F\u8BD5\u73A9":"\u4FDD\u5B58\u79BB\u5F00",()=>{wi=!0,Wp("home")});return Qi?[...a,r,o]:[r,...(qa?Ha:Zc).map(c=>Qe(c,Mi[c],()=>Cu(c))),Qe("scenery-page",qa?"\u8FD4\u56DE\u5E38\u7528\u98CE\u666F":"\u66F4\u591A\u98CE\u666F",()=>{qa=!qa,ul()}),Qe("room","\u7559\u5728\u623F\u95F4",()=>Cu("room")),Qe("rise","\u8D77\u8EAB",()=>Wp("room")),o,...a]}return Tt==="themes"?[Qe("image",n.image,()=>qp("image")),Qe("music","\u521B\u4F5C\u5FAA\u73AF\u914D\u4E50",()=>qp("music")),i("room")]:Tt==="media"?[Qe("switch","\u6362\u5185\u7F6E\u5019\u9009",()=>{Vr?.abort(),Zi="builtin:"+(Zi.startsWith("builtin:")?(Number(Zi.slice(8))+1)%3:0),pn()}),Qe("apply","\u91C7\u7528\u5019\u9009",async()=>{if(bt.revision!==ol)throw Error("\u623F\u95F4\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u9884\u89C8");await xs(Ys,Zi),Kt("room")}),Qe("generate","\u5916\u90E8\u751F\u6210",V_),Qe("settings","\u751F\u6210\u8BBE\u7F6E",()=>{if(Xt.mode){mn("\u8BF7\u9000\u51FA\u7A7A\u95F4\uFF0C\u5728\u7A97\u53E3\u586B\u5199\u670D\u52A1\u8BBE\u7F6E");return}document.querySelector("dialog").showModal()}),i("room","\u53D6\u6D88")]:[]}function qp(i){Ys=i,Zi="builtin:0",ol=bt.revision,Kt("media"),i==="music"&&(wi=!1,pn())}function Xp(){wi=!wi,pn()}async function V_(){let i=$i("endpoint").value.trim();if(!i){mn("\u8BF7\u5148\u914D\u7F6E\u670D\u52A1\u5730\u5740\uFF0C\u6216\u91C7\u7528\u5F53\u524D\u5185\u7F6E\u5019\u9009");return}Vr?.abort();let e=new AbortController;Vr=e;let t=Lt,n=ol,s=setTimeout(()=>e.abort(),9e4);mn("\u6B63\u5728\u751F\u6210\uFF0C\u53EF\u7EE7\u7EED\u8BD5\u542C\u6216\u53D6\u6D88"),Vp(i,$i("secret").value,{jobId:crypto.randomUUID(),worldId:bt.id,roomId:Lt,baseRevision:n,kind:Ys,prompt:$i("prompt").value||fn[Lt].name,seed:bt.seed,constraints:Ys==="music"?{loop:!0,seconds:24}:{tile:!0,maxSize:2048}},e.signal).then(r=>{Vr===e&&Tt==="media"&&Lt===t&&ol===n&&(Zi=r,pn(),mn("\u751F\u6210\u5B8C\u6210\uFF0C\u8BF7\u9884\u89C8\u540E\u91C7\u7528"))}).catch(()=>{Vr===e&&Tt==="media"&&mn("\u751F\u6210\u672A\u5B8C\u6210\uFF0C\u53EF\u7EE7\u7EED\u91C7\u7528\u5185\u7F6E\u5019\u9009")}).finally(()=>clearTimeout(s))}async function H_(i,e){if(!i)return;let t;if(i.startsWith("asset:")){let n=await Au(i);if(!n)return;let s=URL.createObjectURL(n);try{t=await new Vi().loadAsync(s)}finally{URL.revokeObjectURL(s)}}else{let n=document.createElement("canvas");n.width=n.height=128;let s=n.getContext("2d"),r=Number(i.at(-1));s.fillStyle=["#f8cd89","#97c7b0","#d69886"][r],s.fillRect(0,0,128,128),s.strokeStyle="#586e5c",s.lineWidth=2;for(let a=-5;a<10;a++)s.beginPath(),s.moveTo(a*22,0),s.bezierCurveTo(a*22+35,56,a*22-12,80,a*22+20,128),s.stroke();t=new hn(n)}if(e!==Kp){t.dispose();return}Pu=t,t.colorSpace=Dt,Xt.texture(t)}async function W_(i,e){let t=Tt==="media"&&Ys==="music"?Zi:i.rooms[e].music,n=wi||document.hidden||!Du()?"":fn[e].track+"|"+t;if(n===Hr)return;Hr=n;let s=++il;if(ci.pause(),Xa&&(URL.revokeObjectURL(Xa),Xa=""),!n)return;let r=fn[e].track+".flac";if(t.startsWith("asset:")){let a=await Au(t);if(s!==il)return;a&&(Xa=URL.createObjectURL(a),r=Xa)}ci.src=r,ci.playbackRate=t.startsWith("builtin:")?[1,.94,1.06][Number(t.at(-1))]:1,ci.volume=_s?.32:.5,await ci.play().catch(()=>{s===il&&(Hr="",mn("\u8BF7\u70B9\u51FB\u914D\u4E50\u6309\u94AE\u5F00\u542F\u58F0\u97F3"))})}function Eu(i,e=!1){sessionStorage.setItem("creation.voyage",bt.id);let t=()=>location.assign("../"+i+"/index.html?mode="+(Xt.mode==="immersive-vr"?"vr":"mr")+"&from=creation"+(e?"&entry=island":""));Xt.mode?Xt.end().then(t):t()}function pn(){if(!Dn)return;qr=$p();let i={home:"\u521B\u4E16\u6D77\u6E7E",worlds:"\u6211\u7684\u4E16\u754C",draft:Vs[sl],place:"\u628A\u57CE\u653E\u5728\u8FD9\u91CC",city:bt?.seed,port:"\u6D77\u6E7E\u7801\u5934",door:ll[vs],room:fn[Lt].name,edit:fn[Lt].surface,preview:"\u9884\u89C8\u6539\u53D8",growth:Lt==="leaf"?"\u96E8\u540E\u7684\u82B1\u69FD":"\u4EAE\u7A97\u65C1\u7684\u8857\u89D2",quiet:"\u5728\u7A97\u8FB9\u5750\u4E00\u4F1A\u513F",themes:"\u56FE\u6848\u4E0E\u58F0\u97F3",media:Ys==="music"?"\u8BD5\u542C\u914D\u4E50":"\u8BD5\u6302\u7EB9\u6837"},e={home:"\u4E3A\u96E8\u91CC\u7684\u57CE\u5E02\u7559\u4E00\u76CF\u706F\u3002",worlds:"\u9009\u4E00\u5EA7\u57CE\uFF0C\u56DE\u5230\u4E0A\u6B21\u7559\u4E0B\u7684\u8857\u533A\u3002",draft:"\u5148\u770B\u8857\u533A\uFF0C\u518D\u51B3\u5B9A\u5728\u54EA\u91CC\u843D\u4E0B\u5B83\u3002",place:"\u7A97\u53E3\u5185\u786E\u8BA4\u5373\u53EF\u5EFA\u57CE\uFF0C\u7A7A\u95F4\u6A21\u5F0F\u4E0B\u671D\u5411\u843D\u70B9\u5E76\u6309\u6273\u673A\u3002",city:"\u70B9\u4E00\u680B\u697C\uFF0C\u6216\u4ECE\u7801\u5934\u51FA\u53D1\u3002\u62D6\u52A8\u53EF\u7ED5\u57CE\u89C2\u5BDF\u3002",door:"\u4ECE\u95E8\u724C\u9009\u623F\u95F4\uFF1B\u5EFA\u7B51\u6539\u52A8\u53EF\u64A4\u9500\u3002",room:"\u62D6\u52A8\u73AF\u987E\u5367\u5BA4\uFF0C\u70B9\u7A97\u69BB\u7F16\u8F91\u7269\u4EF6\uFF0C\u6216\u5728\u5E8A\u8FB9\u5750\u4E0B\u3002",edit:"\u5148\u9884\u89C8\uFF0C\u786E\u8BA4\u540E\u4E16\u754C\u624D\u4F1A\u6539\u53D8\u3002",growth:"\u4ECE\u7A97\u524D\u671B\u8FC7\u53BB\uFF0C\u5C45\u6C11\u505C\u5728\u4EAE\u8D77\u7684\u8857\u89D2\u3002",quiet:ja==="room"?"\u7559\u5728\u623F\u95F4\u91CC\uFF0C\u968F\u65F6\u53EF\u4EE5\u518D\u9009\u4E00\u5904\u98CE\u666F\u3002":"\u76EE\u7684\u5730 \xB7 "+Mi[ja]+"\u3002\u5750\u7A33\u540E\u73AF\u987E\u56DB\u5468\uFF0C\u6216\u9009\u62E9\u53E6\u4E00\u5904\u98CE\u666F\u3002",preview:Ks?.type==="remove"?"\u79FB\u9664\u7269\u4EF6\u4F1A\u540C\u6B65\u79FB\u9664\u5173\u8054\u7684\u8857\u706F\u6216\u690D\u682A\u3002":"\u786E\u8BA4\u5C06\u4FDD\u5B58\u5F53\u524D\u9884\u89C8\uFF1B\u53D6\u6D88\u53EF\u8FD8\u539F\u3002",media:Zi.startsWith("builtin:")?"\u6B63\u5728\u9884\u89C8\u968F\u5305\u5019\u9009\u3002":"\u6B63\u5728\u9884\u89C8\u5916\u90E8\u751F\u6210\u7D20\u6750\u3002",port:"\u539F\u7248\u4E16\u754C\u4FDD\u7559\u6E38\u4E50\u8BBE\u65BD\u3001\u4E8B\u4EF6\u4E0E\u97F3\u6548\uFF1B\u8FD4\u56DE\u53EF\u7EE7\u7EED\u521B\u4E16\u3002"};Tt==="growth"&&Lt==="leaf"&&(e.growth="\u7A97\u5916\u7EC6\u96E8\u843D\u4E0B\uFF0C\u82B1\u69FD\u6CDB\u8D77\u6C34\u7EB9\uFF0C\u82B1\u56ED\u5E7C\u82D7\u6B63\u5728\u62BD\u51FA\u65B0\u53F6\u3002\u653E\u5F03\u53EF\u8FD8\u539F\uFF0C\u70B9\u300C\u7559\u4E0B\u8FD9\u6B21\u751F\u957F\u300D\u624D\u4F1A\u5199\u5165\u8FD9\u5EA7\u57CE\u3002"),Wr("path",Qi?"":bt?bt.seed+" / "+(Du()?ll[vs]:"\u6D77\u6E7E\u8857\u533A"):"\u732B\u5C9B \xB7 \u68A6\u5E7B\u6D77\u6E7E"),Wr("title",Qi?"\u4E00\u7247\u53F6\u5B50\u7684\u4E0B\u6E38":i[Tt]||""),Wr("hint",e[Tt]||""),Yp();let t=G_(),n=Du()?Lt:null;Xt.show(t,n,Tt==="growth"?Lt:null,qr,_s),Xt.sound(!wi),_s&&ul();let s=++Kp;Pu?.dispose(),Pu=null,n&&H_(Tt==="media"&&Ys==="image"?Zi:t.scene.rooms[Lt].image,s).catch(()=>mn("\u7EB9\u7406\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u5DF2\u663E\u793A\u57FA\u7840\u6750\u8D28")),W_(t.scene,Lt).catch(()=>mn("\u97F3\u9891\u6682\u65F6\u4E0D\u53EF\u7528"))}async function Qp(i){if(!Dn||nl)return;if(i==="@placed"){if(Tt!=="place")return;i="confirm"}let e=qr.find(t=>t.key===i);if(e){nl=!0,Xt.busy(!0),document.body.setAttribute("aria-busy","true");for(let t of $i("actions").children)t.disabled=!0;try{await e.fn()}catch(t){if(mn(t.message),t.message.includes("\u91CD\u65B0\u8F7D\u5165"))try{let n=bt?.id;Dn=await tl(),bt=Dn.catalog[n]||Fu().at(-1),Tt=bt?"city":"home",Xr="",Ks=null,_s=!1,pn(),mn("\u5B58\u6863\u5DF2\u5237\u65B0\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u64CD\u4F5C")}catch{mn("\u5B58\u6863\u5237\u65B0\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}}finally{nl=!1,Xt.busy(!1),document.body.removeAttribute("aria-busy");for(let t of $i("actions").children)t.disabled=!1}}}for(let[i,e]of[["mr","immersive-ar"],["vr","immersive-vr"]])$i(i).onclick=async()=>{try{await Xt.start(e,Qi?"spring":null),pn()}catch(t){mn(t.message)}};document.addEventListener("visibilitychange",()=>{document.hidden?(ci.pause(),Hr=""):Dn&&pn()});window.addEventListener("pageshow",i=>{i.persisted&&location.reload()});(async()=>{try{Dn=await tl(),bt=Dn.catalog[localStorage.getItem("creation.last")]||Fu().at(-1);let i=new URLSearchParams(location.search);if(i.get("journey")==="leaf"){Qi=!0,Ru=bt,bt=Hc(Vs[0],0),_s=!0,Kt("quiet"),Cu("spring");return}let e=sessionStorage.getItem("creation.returnRoom")||i.get("room");if(sessionStorage.removeItem("creation.returnRoom"),i.get("door")==="island"&&Object.hasOwn(fn,e)){if(jp=!0,vs=fn[e].track,Lt=e,!bt?.scene.buildings[vs]){let t=Hc(Vs[0],bt?0:Dn.legacy);t.lastRoom=Lt,await hl(t)}Kt("room");try{await Xt.start("immersive-ar"),pn()}catch{let t=document.createElement("button");t.textContent="\u8FDB\u5165\u623F\u95F4 \xB7 MR \u900F\u89C6",t.id="room-spatial-launch",document.body.classList.add("room-launch"),document.body.append(t),t.focus(),t.onclick=async()=>{try{await Xt.start("immersive-ar"),t.remove(),document.body.classList.remove("room-launch"),pn()}catch{t.textContent="\u91CD\u65B0\u8FDB\u5165\u623F\u95F4 \xB7 MR \u900F\u89C6"}}}}else bt&&Object.hasOwn(fn,e)&&bt.scene.buildings[fn[e].track]?await Lu(e):(bt&&sessionStorage.getItem("creation.voyage")===bt.id&&(Tt="port"),pn());sessionStorage.removeItem("creation.voyage")}catch(i){mn(i.message),Wr("title","\u65E0\u6CD5\u6253\u5F00\u4E16\u754C\u5B58\u6863")}})();window.addEventListener("pagehide",()=>{Iu.stop(),ci.pause()});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
