var Cu=0,Nc=1,Ru=2;var ms=1,Pu=2,or=3,qn=0,vn=1,ke=2,gs=0,ar=1,ji=2,Uc=3,Fc=4,Iu=5;var xs=100,Lu=101,Du=102,Nu=103,Uu=104,Fu=200,Ou=201,Bu=202,zu=203,Oc=204,Bc=205,ku=206,Gu=207,Vu=208,Hu=209,Wu=210,Xu=211,qu=212,Yu=213,Zu=214,ha=0,ua=1,fa=2,Hs=3,da=4,pa=5,ma=6,ga=7,zc=0,Ju=1,Ku=2,mi=0,kc=1,Gc=2,Vc=3,lo=4,Hc=5,Wc=6,Xc=7;var qc=300,_s=301,lr=302,Ya=303,Za=304,hi=1e3,Wn=1001,Xi=1002,mn=1003,$u=1004;var co=1005;var _n=1006,Ja=1007;var Ii=1008,Yc=1008,An=1009,Zc=1010,Jc=1011,cr=1012,Ka=1013,zn=1014,oi=1015,kn=1016,$a=1017,ja=1018,vs=1020,Kc=35902,$c=35899,jc=1021,Qc=1022,ai=1023,Ai=1026,Li=1027,th=1028,Qa=1029,Qi=1030,tl=1031;var el=1033,ho=33776,uo=33777,fo=33778,po=33779,nl=35840,il=35841,sl=35842,rl=35843,ol=36196,al=37492,ll=37496,cl=37488,hl=37489,mo=37490,ul=37491,fl=37808,dl=37809,pl=37810,ml=37811,gl=37812,xl=37813,_l=37814,vl=37815,yl=37816,Ml=37817,Sl=37818,bl=37819,Tl=37820,wl=37821,Al=36492,El=36494,Cl=36495,Rl=36283,Pl=36284,go=36285,Il=36286;var Ir=2300,xa=2301,aa=2302,Mc=2303,Sc=2400,bc=2401,Tc=2402;var ju=3200;var Ll=0,Qu=1,En="",Ke="srgb",Lr="srgb-linear",Dr="linear",Xe="srgb";var la=7680;var tf=519,ef=512,nf=513,sf=514,eh=515,rf=516,of=517,nh=518,ih=519,sh=35044,rh=35048;var oh="300 es",Xn=2e3,Ws=2001;function Nd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ud(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function af(){let i=Xs("canvas");return i.style.display="block",i}var kh={},qs=null;function Nr(...i){let t="THREE."+i.shift();qs?qs("log",t,...i):console.log(t,...i)}function lf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Me(...i){i=lf(i);let t="THREE."+i.shift();if(qs)qs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Te(...i){i=lf(i);let t="THREE."+i.shift();if(qs)qs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ar(...i){let t=i.join(" ");t in kh||(kh[t]=!0,Me(...i))}function cf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var hf={[ha]:ha,[fa]:ma,[da]:da,[Hs]:pa,[ua]:ua,[ma]:fa,[ga]:ga,[pa]:Hs},ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gh=1234567,Er=Math.PI/180,us=180/Math.PI;function Di(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function Ne(i,t,e){return Math.max(t,Math.min(e,i))}function ah(i,t){return(i%t+t)%t}function Fd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Od(i,t,e){return i!==t?(e-i)/(t-i):0}function Cr(i,t,e){return(1-e)*i+e*t}function Bd(i,t,e,n){return Cr(i,t,1-Math.exp(-e*n))}function zd(i,t=1){return t-Math.abs(ah(i,t*2)-t)}function kd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Gd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Vd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Hd(i,t){return i+Math.random()*(t-i)}function Wd(i){return i*(.5-Math.random())}function Xd(i){i!==void 0&&(Gh=i);let t=Gh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function qd(i){return i*Er}function Yd(i){return i*us}function Zd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Jd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function lh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Kd(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*h,a*c);break;default:Me("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Dl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ch(i,t){if(t.constructor===Float32Array)return i;let e=Dl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function hh(i,t){if(t.constructor===Float32Array)return i;let e=Dl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var gi={DEG2RAD:Er,RAD2DEG:us,generateUUID:Di,clamp:Ne,euclideanModulo:ah,mapLinear:Fd,inverseLerp:Od,lerp:Cr,damp:Bd,pingpong:zd,smoothstep:kd,smootherstep:Gd,randInt:Vd,randFloat:Hd,randFloatSpread:Wd,seededRandom:Xd,degToRad:qd,radToDeg:Yd,isPowerOfTwo:Zd,ceilPowerOfTwo:Jd,floorPowerOfTwo:lh,setQuaternionFromProperEuler:Kd,normalize:hh,denormalize:ch},Ft=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(d!==_||l!==u||c!==f||h!==m){let g=l*u+c*f+h*m+d*_;g<0&&(u=-u,f=-f,m=-m,_=-_,g=-g);let p=1-a;if(g<.9995){let v=Math.acos(g),T=Math.sin(v);p=Math.sin(p*v)/T,a=Math.sin(a*v)/T,l=l*p+u*a,c=c*p+f*a,h=h*p+m*a,d=d*p+_*a}else{l=l*p+u*a,c=c*p+f*a,h=h*p+m*a,d=d*p+_*a;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-a*f,t[e+2]=c*m+h*f+a*u-l*d,t[e+3]=h*m-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:Me("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Kl.copy(this).projectOnVector(t),this.sub(Kl)}reflect(t){return this.sub(Kl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kl=new J,Vh=new fi,Pe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],_=s[0],g=s[3],p=s[6],v=s[1],T=s[4],M=s[7],R=s[2],D=s[5],x=s[8];return r[0]=o*_+a*v+l*R,r[3]=o*g+a*T+l*D,r[6]=o*p+a*M+l*x,r[1]=c*_+h*v+d*R,r[4]=c*g+h*T+d*D,r[7]=c*p+h*M+d*x,r[2]=u*_+f*v+m*R,r[5]=u*g+f*T+m*D,r[8]=u*p+f*M+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ar("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($l.makeScale(t,e)),this}rotate(t){return Ar("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($l.makeRotation(-t)),this}translate(t,e){return Ar("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$l=new Pe,Hh=new Pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wh=new Pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $d(){let i={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Xe&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Xe&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===En?Dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Lr]:{primaries:t,whitePoint:n,transfer:Dr,toXYZ:Hh,fromXYZ:Wh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:n,transfer:Xe,toXYZ:Hh,fromXYZ:Wh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),i}var Oe=$d();function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ts,_a=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ts===void 0&&(Ts=Xs("canvas")),Ts.width=t.width,Ts.height=t.height;let s=Ts.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wi(e[n]/255)*255):e[n]=wi(e[n]);return{data:e,width:t.width,height:t.height}}else return Me("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jd=0,Ys=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Di(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jl(s[o].image)):r.push(jl(s[o]))}else r=jl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Me("Texture: Unable to serialize Texture."),{})}var Qd=0,Ql=new J,Sn=class i extends ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=_n,o=Ii,a=ai,l=An,c=i.DEFAULT_ANISOTROPY,h=En){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Di(),this.name="",this.source=new Ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ql).x}get height(){return this.source.getSize(Ql).y}get depth(){return this.source.getSize(Ql).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Me(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Me(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hi:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case Xi:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hi:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case Xi:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=qc;Sn.DEFAULT_ANISOTROPY=1;var nn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,M=(f+1)/2,R=(p+1)/2,D=(h+u)/4,x=(d+_)/4,y=(m+g)/4;return T>M&&T>R?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=D/n,r=x/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=D/s,r=y/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=x/r,s=y/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this.w=Ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this.w=Ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},va=class extends ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new nn(0,0,t,e),this.scissorTest=!1,this.viewport=new nn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ys(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends va{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ur=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ya=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ue=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,d,u,f,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,u,f,m,_,g)}set(t,e,n,s,r,o,a,l,c,h,d,u,f,m,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ws.setFromMatrixColumn(t,0).length(),r=1/ws.setFromMatrixColumn(t,1).length(),o=1/ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,m=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,_=c*d;e[0]=u+_*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,_=c*d;e[0]=u-_*a,e[4]=-o*d,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,m=a*h,_=a*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-u*d,e[8]=m*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-_*d}else if(t.order==="XZY"){let u=o*l,f=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=o*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tp,t,ep)}lookAt(t,e,n){let s=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),ki.crossVectors(n,Nn),ki.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),ki.crossVectors(n,Nn)),ki.normalize(),Lo.crossVectors(Nn,ki),s[0]=ki.x,s[4]=Lo.x,s[8]=Nn.x,s[1]=ki.y,s[5]=Lo.y,s[9]=Nn.y,s[2]=ki.z,s[6]=Lo.z,s[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],v=n[3],T=n[7],M=n[11],R=n[15],D=s[0],x=s[4],y=s[8],z=s[12],L=s[1],B=s[5],N=s[9],W=s[13],U=s[2],G=s[6],K=s[10],$=s[14],pt=s[3],ht=s[7],ct=s[11],Tt=s[15];return r[0]=o*D+a*L+l*U+c*pt,r[4]=o*x+a*B+l*G+c*ht,r[8]=o*y+a*N+l*K+c*ct,r[12]=o*z+a*W+l*$+c*Tt,r[1]=h*D+d*L+u*U+f*pt,r[5]=h*x+d*B+u*G+f*ht,r[9]=h*y+d*N+u*K+f*ct,r[13]=h*z+d*W+u*$+f*Tt,r[2]=m*D+_*L+g*U+p*pt,r[6]=m*x+_*B+g*G+p*ht,r[10]=m*y+_*N+g*K+p*ct,r[14]=m*z+_*W+g*$+p*Tt,r[3]=v*D+T*L+M*U+R*pt,r[7]=v*x+T*B+M*G+R*ht,r[11]=v*y+T*N+M*K+R*ct,r[15]=v*z+T*W+M*$+R*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15],v=l*f-c*u,T=a*f-c*d,M=a*u-l*d,R=o*f-c*h,D=o*u-l*h,x=o*d-a*h;return e*(_*v-g*T+p*M)-n*(m*v-g*R+p*D)+s*(m*T-_*R+p*x)-r*(m*M-_*D+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],v=e*a-n*o,T=e*l-s*o,M=e*c-r*o,R=n*l-s*a,D=n*c-r*a,x=s*c-r*l,y=h*_-d*m,z=h*g-u*m,L=h*p-f*m,B=d*g-u*_,N=d*p-f*_,W=u*p-f*g,U=v*W-T*N+M*B+R*L-D*z+x*y;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/U;return t[0]=(a*W-l*N+c*B)*G,t[1]=(s*N-n*W-r*B)*G,t[2]=(_*x-g*D+p*R)*G,t[3]=(u*D-d*x-f*R)*G,t[4]=(l*L-o*W-c*z)*G,t[5]=(e*W-s*L+r*z)*G,t[6]=(g*M-m*x-p*T)*G,t[7]=(h*x-u*M+f*T)*G,t[8]=(o*N-a*L+c*y)*G,t[9]=(n*L-e*N-r*y)*G,t[10]=(m*D-_*M+p*v)*G,t[11]=(d*M-h*D-f*v)*G,t[12]=(a*z-o*B-l*y)*G,t[13]=(e*B-n*z+s*y)*G,t[14]=(_*T-m*R-g*v)*G,t[15]=(h*R-d*T+u*v)*G,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,m=r*d,_=o*h,g=o*d,p=a*d,v=l*c,T=l*h,M=l*d,R=n.x,D=n.y,x=n.z;return s[0]=(1-(_+p))*R,s[1]=(f+M)*R,s[2]=(m-T)*R,s[3]=0,s[4]=(f-M)*D,s[5]=(1-(u+p))*D,s[6]=(g+v)*D,s[7]=0,s[8]=(m+T)*x,s[9]=(g-v)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ws.set(s[0],s[1],s[2]).length(),a=ws.set(s[4],s[5],s[6]).length(),l=ws.set(s[8],s[9],s[10]).length();r<0&&(o=-o),jn.copy(this);let c=1/o,h=1/a,d=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=d,jn.elements[9]*=d,jn.elements[10]*=d,e.setFromRotationMatrix(jn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Xn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===Xn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ws)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Xn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===Xn)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ws)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ws=new J,jn=new Ue,tp=new J(0,0,0),ep=new J(1,1,1),ki=new J,Lo=new J,Nn=new J,Xh=new Ue,qh=new fi,ni=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Me("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qh.setFromEuler(this),this.setFromQuaternion(qh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var Zs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},np=0,Yh=new J,As=new fi,vi=new Ue,Do=new J,xr=new J,ip=new J,sp=new fi,Zh=new J(1,0,0),Jh=new J(0,1,0),Kh=new J(0,0,1),$h={type:"added"},rp={type:"removed"},Es={type:"childadded",child:null},tc={type:"childremoved",child:null},on=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new J,e=new ni,n=new fi,s=new J(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Pe}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(Zh,t)}rotateY(t){return this.rotateOnAxis(Jh,t)}rotateZ(t){return this.rotateOnAxis(Kh,t)}translateOnAxis(t,e){return Yh.copy(t).applyQuaternion(this.quaternion),this.position.add(Yh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zh,t)}translateY(t){return this.translateOnAxis(Jh,t)}translateZ(t){return this.translateOnAxis(Kh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Do.copy(t):Do.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(xr,Do,this.up):vi.lookAt(Do,xr,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),As.setFromRotationMatrix(vi),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),Es.child=t,this.dispatchEvent(Es),Es.child=null):Te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rp),tc.child=t,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),Es.child=t,this.dispatchEvent(Es),Es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};on.DEFAULT_UP=new J(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var He=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},op={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(op)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new He;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},No={h:0,s:0,l:0};function ec(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Oe.workingColorSpace){if(t=ah(t,1),e=Ne(e,0,1),n=Ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ec(o,r,t+1/3),this.g=ec(o,r,t),this.b=ec(o,r,t-1/3)}return Oe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ke){function n(r){r!==void 0&&parseFloat(r)<1&&Me("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Me("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Me("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let n=uf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Me("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}copyLinearToSRGB(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return Oe.workingToColorSpace(Mn.copy(this),t),Math.round(Ne(Mn.r*255,0,255))*65536+Math.round(Ne(Mn.g*255,0,255))*256+Math.round(Ne(Mn.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.workingToColorSpace(Mn.copy(this),e);let n=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Oe.workingColorSpace){return Oe.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=Ke){Oe.workingToColorSpace(Mn.copy(this),t);let e=Mn.r,n=Mn.g,s=Mn.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(No);let n=Cr(Gi.h,No.h,e),s=Cr(Gi.s,No.s,e),r=Cr(Gi.l,No.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Ee;Ee.NAMES=uf;var fs=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qn=new J,yi=new J,nc=new J,Mi=new J,Cs=new J,Rs=new J,jh=new J,ic=new J,sc=new J,rc=new J,oc=new nn,ac=new nn,lc=new nn,Ti=class i{constructor(t=new J,e=new J,n=new J){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Qn.subVectors(s,e),yi.subVectors(n,e),nc.subVectors(t,e);let o=Qn.dot(Qn),a=Qn.dot(yi),l=Qn.dot(nc),c=yi.dot(yi),h=yi.dot(nc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(o,Mi.y),l.addScaledVector(a,Mi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return oc.setScalar(0),ac.setScalar(0),lc.setScalar(0),oc.fromBufferAttribute(t,e),ac.fromBufferAttribute(t,n),lc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(oc,r.x),o.addScaledVector(ac,r.y),o.addScaledVector(lc,r.z),o}static isFrontFacing(t,e,n,s){return Qn.subVectors(n,e),yi.subVectors(t,e),Qn.cross(yi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Qn.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Cs.subVectors(s,n),Rs.subVectors(r,n),ic.subVectors(t,n);let l=Cs.dot(ic),c=Rs.dot(ic);if(l<=0&&c<=0)return e.copy(n);sc.subVectors(t,s);let h=Cs.dot(sc),d=Rs.dot(sc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Cs,o);rc.subVectors(t,r);let f=Cs.dot(rc),m=Rs.dot(rc);if(m>=0&&f<=m)return e.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Rs,a);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return jh.subVectors(r,s),a=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(jh,a);let p=1/(g+_+u);return o=_*p,a=u*p,e.copy(n).addScaledVector(Cs,o).addScaledVector(Rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qi=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Uo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Uo.copy(n.boundingBox)),Uo.applyMatrix4(t.matrixWorld),this.union(Uo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),Fo.subVectors(this.max,_r),Ps.subVectors(t.a,_r),Is.subVectors(t.b,_r),Ls.subVectors(t.c,_r),Vi.subVectors(Is,Ps),Hi.subVectors(Ls,Is),os.subVectors(Ps,Ls);let e=[0,-Vi.z,Vi.y,0,-Hi.z,Hi.y,0,-os.z,os.y,Vi.z,0,-Vi.x,Hi.z,0,-Hi.x,os.z,0,-os.x,-Vi.y,Vi.x,0,-Hi.y,Hi.x,0,-os.y,os.x,0];return!cc(e,Ps,Is,Ls,Fo)||(e=[1,0,0,0,1,0,0,0,1],!cc(e,Ps,Is,Ls,Fo))?!1:(Oo.crossVectors(Vi,Hi),e=[Oo.x,Oo.y,Oo.z],cc(e,Ps,Is,Ls,Fo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Si=[new J,new J,new J,new J,new J,new J,new J,new J],ti=new J,Uo=new qi,Ps=new J,Is=new J,Ls=new J,Vi=new J,Hi=new J,os=new J,_r=new J,Fo=new J,Oo=new J,as=new J;function cc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){as.fromArray(i,r);let a=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),l=t.dot(as),c=e.dot(as),h=n.dot(as);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var hn=new J,Bo=new Ft,ap=0,un=class extends ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ap++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sh,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=t!==void 0?Dl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bo.fromBufferAttribute(this,e),Bo.applyMatrix3(t),this.setXY(e,Bo.x,Bo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ch(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hh(t,this.array)}};var Fr=class extends un{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Or=class extends un{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends un{constructor(t,e,n){super(new Float32Array(t),e,n)}},lp=new qi,vr=new J,hc=new J,ii=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):lp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vr.subVectors(t,this.center);let e=vr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vr.copy(t.center).add(hc)),this.expandByPoint(vr.copy(t.center).sub(hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},cp=0,Hn=new Ue,uc=new on,Ds=new J,Un=new qi,yr=new qi,pn=new J,Be=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nd(t)?Or:Fr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Pe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return uc.lookAt(t),uc.updateMatrix(),this.applyMatrix4(uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new de(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Me("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];yr.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(Un.min,yr.min),Un.expandByPoint(pn),pn.addVectors(Un.max,yr.max),Un.expandByPoint(pn)):(Un.expandByPoint(yr.min),Un.expandByPoint(yr.max))}Un.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)pn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)pn.fromBufferAttribute(a,c),l&&(Ds.fromBufferAttribute(t,c),pn.add(Ds)),s=Math.max(s,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new un(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let z=0;z<n.count;z++)a[z]=new J,l[z]=new J;let h=new J,d=new J,u=new J,f=new Ft,m=new Ft,_=new Ft,g=new J,p=new J;function v(z,L,B){c[z]=c[L]=c[B]=1,h.fromBufferAttribute(n,z),d.fromBufferAttribute(n,L),u.fromBufferAttribute(n,B),f.fromBufferAttribute(r,z),m.fromBufferAttribute(r,L),_.fromBufferAttribute(r,B),d.sub(h),u.sub(h),m.sub(f),_.sub(f);let N=1/(m.x*_.y-_.x*m.y);isFinite(N)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(N),p.copy(u).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(N),a[z].add(g),a[L].add(g),a[B].add(g),l[z].add(p),l[L].add(p),l[B].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let z=0,L=T.length;z<L;++z){let B=T[z],N=B.start,W=B.count;for(let U=N,G=N+W;U<G;U+=3)v(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new J,R=new J,D=new J,x=new J;function y(z){D.fromBufferAttribute(s,z),x.copy(D);let L=a[z];M.copy(L),M.sub(D.multiplyScalar(D.dot(L))).normalize(),R.crossVectors(x,L);let N=R.dot(l[z])<0?-1:1;o.setXYZW(z,M.x,M.y,M.z,N)}for(let z=0,L=n.count;z<L;++z)c[z]&&y(z);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new J,r=new J,o=new J,a=new J,l=new J,c=new J,h=new J,d=new J;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new un(u,h,d)}if(this.index===null)return Me("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ma=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sh,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Qh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Qh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Qh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Di()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Rn=new J,Br=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Dl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Nr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Nr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ch(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hh(t,this.data.array)}},fc=new J,hp=new J,up=new Pe,ei=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=fc.subVectors(n,e).cross(hp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(fc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||up.getNormalMatrix(t),s=this.coplanarPoint(fc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},fp=0,si=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=ar,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=Bc,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=la,this.stencilZFail=la,this.stencilZPass=la,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Me(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Me(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ks=class extends si{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ns,Mr=new J,Us=new J,Fs=new J,Os=new Ft,Sr=new Ft,ff=new Ue,zo=new J,br=new J,ko=new J,tu=new Ft,dc=new Ft,eu=new Ft,zr=class extends on{constructor(t=new Ks){if(super(),this.isSprite=!0,this.type="Sprite",Ns===void 0){Ns=new Be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ma(e,5);Ns.setIndex([0,1,2,0,2,3]),Ns.setAttribute("position",new Br(n,3,0,!1)),Ns.setAttribute("uv",new Br(n,2,3,!1))}this.geometry=Ns,this.material=t,this.center=new Ft(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Te('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Us.setFromMatrixScale(this.matrixWorld),ff.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Us.multiplyScalar(-Fs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Go(zo.set(-.5,-.5,0),Fs,o,Us,s,r),Go(br.set(.5,-.5,0),Fs,o,Us,s,r),Go(ko.set(.5,.5,0),Fs,o,Us,s,r),tu.set(0,0),dc.set(1,0),eu.set(1,1);let a=t.ray.intersectTriangle(zo,br,ko,!1,Mr);if(a===null&&(Go(br.set(-.5,.5,0),Fs,o,Us,s,r),dc.set(0,1),a=t.ray.intersectTriangle(zo,ko,br,!1,Mr),a===null))return;let l=t.ray.origin.distanceTo(Mr);l<t.near||l>t.far||e.push({distance:l,point:Mr.clone(),uv:Ti.getInterpolation(Mr,zo,br,ko,tu,dc,eu,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Go(i,t,e,n,s,r){Os.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Sr.x=r*Os.x-s*Os.y,Sr.y=s*Os.x+r*Os.y):Sr.copy(Os),i.copy(t),i.x+=Sr.x,i.y+=Sr.y,i.applyMatrix4(ff)}var bi=new J,pc=new J,Vo=new J,Ho=new J,ds=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){pc.copy(t).add(e).multiplyScalar(.5),Vo.copy(e).sub(t).normalize(),Ho.copy(this.origin).sub(pc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Vo),a=Ho.dot(this.direction),l=-Ho.dot(Vo),c=Ho.lengthSq(),h=Math.abs(1-o*o),d,u,f,m;if(h>0)if(d=o*l-a,u=o*a-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(pc).addScaledVector(Vo,u),f}intersectSphere(t,e){if(t.radius<0)return null;bi.subVectors(t.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,m=e.x-o.x,_=e.y-o.y,g=e.z-o.z,p=n.x-o.x,v=n.y-o.y,T=n.z-o.z,M=Math.abs(l),R=Math.abs(c),D=Math.abs(h),x,y,z,L,B,N,W,U,G,K,$,pt;if(M>=R&&M>=D?(z=l,N=d,G=m,pt=p,l>=0?(x=c,y=h,L=u,B=f,W=_,U=g,K=v,$=T):(x=h,y=c,L=f,B=u,W=g,U=_,K=T,$=v)):R>=D?(z=c,N=u,G=_,pt=v,c>=0?(x=h,y=l,L=f,B=d,W=g,U=m,K=T,$=p):(x=l,y=h,L=d,B=f,W=m,U=g,K=p,$=T)):(z=h,N=f,G=g,pt=T,h>=0?(x=l,y=c,L=d,B=u,W=m,U=_,K=p,$=v):(x=c,y=l,L=u,B=d,W=_,U=m,K=v,$=p)),z===0)return null;let ht=x/z,ct=y/z,Tt=1/z,Ot=L-ht*N,qt=B-ct*N,vt=W-ht*G,Lt=U-ct*G,Gt=K-ht*pt,jt=$-ct*pt,It=Gt*Lt-jt*vt,Ct=Ot*jt-qt*Gt,pe=vt*qt-Lt*Ot;if(s){if(It<0||Ct<0||pe<0)return null}else if((It<0||Ct<0||pe<0)&&(It>0||Ct>0||pe>0))return null;let Vt=It+Ct+pe;if(Vt===0)return null;let oe=Tt*(It*N+Ct*G+pe*pt);return(Vt>0?oe<0:oe>0)?null:this.at(oe/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tn=class extends si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nu=new Ue,ls=new ds,Wo=new ii,iu=new J,Xo=new J,qo=new J,Yo=new J,mc=new J,Zo=new J,su=new J,Jo=new J,Ye=class extends on{constructor(t=new Be,e=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Zo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(mc.fromBufferAttribute(d,t),o?Zo.addScaledVector(mc,h):Zo.addScaledVector(mc.sub(e),h))}e.add(Zo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(r),ls.copy(t.ray).recast(t.near),!(Wo.containsPoint(ls.origin)===!1&&(ls.intersectSphere(Wo,iu)===null||ls.origin.distanceToSquared(iu)>(t.far-t.near)**2))&&(nu.copy(r).invert(),ls.copy(t.ray).applyMatrix4(nu),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=o[g.materialIndex],v=Math.max(g.start,f.start),T=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let M=v,R=T;M<R;M+=3){let D=a.getX(M),x=a.getX(M+1),y=a.getX(M+2);s=Ko(this,p,t,n,c,h,d,D,x,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let v=a.getX(g),T=a.getX(g+1),M=a.getX(g+2);s=Ko(this,o,t,n,c,h,d,v,T,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=o[g.materialIndex],v=Math.max(g.start,f.start),T=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=v,R=T;M<R;M+=3){let D=M,x=M+1,y=M+2;s=Ko(this,p,t,n,c,h,d,D,x,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let v=g,T=g+1,M=g+2;s=Ko(this,o,t,n,c,h,d,v,T,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function dp(i,t,e,n,s,r,o,a){let l;if(t.side===vn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===qn,a),l===null)return null;Jo.copy(a),Jo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Jo);return c<e.near||c>e.far?null:{distance:c,point:Jo.clone(),object:i}}function Ko(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Xo),i.getVertexPosition(l,qo),i.getVertexPosition(c,Yo);let h=dp(i,t,e,n,Xo,qo,Yo,su);if(h){let d=new J;Ti.getBarycoord(su,Xo,qo,Yo,d),s&&(h.uv=Ti.getInterpolatedAttribute(s,a,l,c,d,new Ft)),r&&(h.uv1=Ti.getInterpolatedAttribute(r,a,l,c,d,new Ft)),o&&(h.normal=Ti.getInterpolatedAttribute(o,a,l,c,d,new J),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new J,materialIndex:0};Ti.getNormal(Xo,qo,Yo,u.normal),h.face=u,h.barycoord=d}return h}var $s=class extends Sn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=mn,h=mn,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cs=new ii,pp=new Ft(.5,.5),$o=new J,Yi=class{constructor(t=new ei,e=new ei,n=new ei,s=new ei,r=new ei,o=new ei){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],v=r[12],T=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-o,f-h,p-m,R-v).normalize(),s[1].setComponents(c+o,f+h,p+m,R+v).normalize(),s[2].setComponents(c+a,f+d,p+_,R+T).normalize(),s[3].setComponents(c-a,f-d,p-_,R-T).normalize(),n)s[4].setComponents(l,u,g,M).normalize(),s[5].setComponents(c-l,f-u,p-g,R-M).normalize();else if(s[4].setComponents(c-l,f-u,p-g,R-M).normalize(),e===Xn)s[5].setComponents(c+l,f+u,p+g,R+M).normalize();else if(e===Ws)s[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){cs.center.set(0,0,0);let e=pp.distanceTo(t.center);return cs.radius=.7071067811865476+e,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if($o.x=s.normal.x>0?t.max.x:t.min.x,$o.y=s.normal.y>0?t.max.y:t.min.y,$o.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($o)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ru=new Ue,Sa=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ru.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Yi),n[s].setFromProjectionMatrix(ru,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Yi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var js=class extends si{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ba=new J,Ta=new J,ou=new Ue,Tr=new ds,jo=new ii,gc=new J,au=new J,wa=class extends on{constructor(t=new Be,e=new js){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ba.fromBufferAttribute(e,s-1),Ta.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ba.distanceTo(Ta);t.setAttribute("lineDistance",new de(n,1))}else Me("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(s),jo.radius+=r,t.ray.intersectsSphere(jo)===!1)return;ou.copy(s).invert(),Tr.copy(t.ray).applyMatrix4(ou);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=c){let p=h.getX(_),v=h.getX(_+1),T=Qo(this,t,Tr,l,p,v,_);T&&e.push(T)}if(this.isLineLoop){let _=h.getX(m-1),g=h.getX(f),p=Qo(this,t,Tr,l,_,g,m-1);p&&e.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=c){let p=Qo(this,t,Tr,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){let _=Qo(this,t,Tr,l,m-1,f,m-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qo(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(ba.fromBufferAttribute(a,s),Ta.fromBufferAttribute(a,r),e.distanceSqToSegment(ba,Ta,gc,au)>n)return;gc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(gc);if(!(c<t.near||c>t.far))return{distance:c,point:au.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var lu=new J,cu=new J,kr=class extends wa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)lu.fromBufferAttribute(e,s),cu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+lu.distanceTo(cu);t.setAttribute("lineDistance",new de(n,1))}else Me("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Aa=class extends si{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hu=new Ue,wc=new ds,ta=new ii,ea=new J,Gr=class extends on{constructor(t=new Be,e=new Aa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,t.ray.intersectsSphere(ta)===!1)return;hu.copy(s).invert(),wc.copy(t.ray).applyMatrix4(hu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=u,_=f;m<_;m++){let g=c.getX(m);ea.fromBufferAttribute(d,g),uu(ea,g,l,s,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,_=f;m<_;m++)ea.fromBufferAttribute(d,m),uu(ea,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function uu(i,t,e,n,s,r,o){let a=wc.distanceSqToPoint(i);if(a<e){let l=new J;wc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Vr=class extends Sn{constructor(t=[],e=_s,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pn=class extends Sn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ri=class extends Sn{constructor(t,e,n=zn,s,r,o,a=mn,l=mn,c,h=Ai,d=1){if(h!==Ai&&h!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Hr=class extends ri{constructor(t,e=zn,n=_s,s,r,o=mn,a=mn,l,c=Ai){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wr=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},wn=class i extends Be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(d,2));function m(_,g,p,v,T,M,R,D,x,y,z){let L=M/x,B=R/y,N=M/2,W=R/2,U=D/2,G=x+1,K=y+1,$=0,pt=0,ht=new J;for(let ct=0;ct<K;ct++){let Tt=ct*B-W;for(let Ot=0;Ot<G;Ot++){let qt=Ot*L-N;ht[_]=qt*v,ht[g]=Tt*T,ht[p]=U,c.push(ht.x,ht.y,ht.z),ht[_]=0,ht[g]=0,ht[p]=D>0?1:-1,h.push(ht.x,ht.y,ht.z),d.push(Ot/x),d.push(1-ct/y),$+=1}}for(let ct=0;ct<y;ct++)for(let Tt=0;Tt<x;Tt++){let Ot=u+Tt+G*ct,qt=u+Tt+G*(ct+1),vt=u+(Tt+1)+G*(ct+1),Lt=u+(Tt+1)+G*ct;l.push(Ot,qt,Lt),l.push(qt,vt,Lt),pt+=6}a.addGroup(f,pt,z),f+=pt,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ei=class i extends Be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new J,h=new Ft;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Zi=class i extends Be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,_=[],g=n/2,p=0;v(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new de(d,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(f,2));function v(){let M=new J,R=new J,D=0,x=(e-t)/n;for(let y=0;y<=r;y++){let z=[],L=y/r,B=L*(e-t)+t;for(let N=0;N<=s;N++){let W=N/s,U=W*l+a,G=Math.sin(U),K=Math.cos(U);R.x=B*G,R.y=-L*n+g,R.z=B*K,d.push(R.x,R.y,R.z),M.set(G,x,K).normalize(),u.push(M.x,M.y,M.z),f.push(W,1-L),z.push(m++)}_.push(z)}for(let y=0;y<s;y++)for(let z=0;z<r;z++){let L=_[z][y],B=_[z+1][y],N=_[z+1][y+1],W=_[z][y+1];(t>0||z!==0)&&(h.push(L,B,W),D+=3),(e>0||z!==r-1)&&(h.push(B,N,W),D+=3)}c.addGroup(p,D,0),p+=D}function T(M){let R=m,D=new Ft,x=new J,y=0,z=M===!0?t:e,L=M===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,g*L,0),u.push(0,L,0),f.push(.5,.5),m++;let B=m;for(let N=0;N<=s;N++){let U=N/s*l+a,G=Math.cos(U),K=Math.sin(U);x.x=z*K,x.y=g*L,x.z=z*G,d.push(x.x,x.y,x.z),u.push(0,L,0),D.x=G*.5+.5,D.y=K*.5*L+.5,f.push(D.x,D.y),m++}for(let N=0;N<s;N++){let W=R+N,U=B+N;M===!0?h.push(U,U+1,W):h.push(U+1,U,W),y+=3}c.addGroup(p,y,M===!0?1:2),p+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ea=class i extends Be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let T=new J,M=new J,R=new J;for(let D=0;D<e.length;D+=3)f(e[D+0],T),f(e[D+1],M),f(e[D+2],R),l(T,M,R,v)}function l(v,T,M,R){let D=R+1,x=[];for(let y=0;y<=D;y++){x[y]=[];let z=v.clone().lerp(M,y/D),L=T.clone().lerp(M,y/D),B=D-y;for(let N=0;N<=B;N++)N===0&&y===D?x[y][N]=z:x[y][N]=z.clone().lerp(L,N/B)}for(let y=0;y<D;y++)for(let z=0;z<2*(D-y)-1;z++){let L=Math.floor(z/2);z%2===0?(u(x[y][L+1]),u(x[y+1][L]),u(x[y][L])):(u(x[y][L+1]),u(x[y+1][L+1]),u(x[y+1][L]))}}function c(v){let T=new J;for(let M=0;M<r.length;M+=3)T.x=r[M+0],T.y=r[M+1],T.z=r[M+2],T.normalize().multiplyScalar(v),r[M+0]=T.x,r[M+1]=T.y,r[M+2]=T.z}function h(){let v=new J;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];let M=g(v)/2/Math.PI+.5,R=p(v)/Math.PI+.5;o.push(M,1-R)}m(),d()}function d(){for(let v=0;v<o.length;v+=6){let T=o[v+0],M=o[v+2],R=o[v+4],D=Math.max(T,M,R),x=Math.min(T,M,R);D>.9&&x<.1&&(T<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),R<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,T){let M=v*3;T.x=t[M+0],T.y=t[M+1],T.z=t[M+2]}function m(){let v=new J,T=new J,M=new J,R=new J,D=new Ft,x=new Ft,y=new Ft;for(let z=0,L=0;z<r.length;z+=9,L+=6){v.set(r[z+0],r[z+1],r[z+2]),T.set(r[z+3],r[z+4],r[z+5]),M.set(r[z+6],r[z+7],r[z+8]),D.set(o[L+0],o[L+1]),x.set(o[L+2],o[L+3]),y.set(o[L+4],o[L+5]),R.copy(v).add(T).add(M).divideScalar(3);let B=g(R);_(D,L+0,v,B),_(x,L+2,T,B),_(y,L+4,M,B)}}function _(v,T,M,R){R<0&&v.x===1&&(o[T]=v.x-1),M.x===0&&M.z===0&&(o[T]=R/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Me("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ft:new J);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new J,s=[],r=[],o=[],a=new J,l=new Ue;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new J)}r[0]=new J,o[0]=new J;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Ne(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ne(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Qs=class extends Fn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ca=class extends Qs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function uh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var fu=new J,du=new J,xc=new uh,_c=new uh,vc=new uh,In=class extends Fn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new J){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(du.subVectors(s[0],s[1]).add(s[0]),c=du);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(fu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),xc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,_,g),_c.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,_,g),vc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(xc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),_c.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),vc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(xc.calc(l),_c.calc(l),vc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new J().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function pu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function mp(i,t){let e=1-i;return e*e*t}function gp(i,t){return 2*(1-i)*i*t}function xp(i,t){return i*i*t}function Rr(i,t,e,n){return mp(i,t)+gp(i,e)+xp(i,n)}function _p(i,t){let e=1-i;return e*e*e*t}function vp(i,t){let e=1-i;return 3*e*e*i*t}function yp(i,t){return 3*(1-i)*i*i*t}function Mp(i,t){return i*i*i*t}function Pr(i,t,e,n,s){return _p(i,t)+vp(i,e)+yp(i,n)+Mp(i,s)}var Xr=class extends Fn{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(t,s.x,r.x,o.x,a.x),Pr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ra=class extends Fn{constructor(t=new J,e=new J,n=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new J){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(t,s.x,r.x,o.x,a.x),Pr(t,s.y,r.y,o.y,a.y),Pr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qr=class extends Fn{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pa=class extends Fn{constructor(t=new J,e=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new J){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new J){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends Fn{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Rr(t,s.x,r.x,o.x),Rr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zr=class extends Fn{constructor(t=new J,e=new J,n=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new J){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Rr(t,s.x,r.x,o.x),Rr(t,s.y,r.y,o.y),Rr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jr=class extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(pu(a,l.x,c.x,h.x,d.x),pu(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}},Ia=Object.freeze({__proto__:null,ArcCurve:Ca,CatmullRomCurve3:In,CubicBezierCurve:Xr,CubicBezierCurve3:Ra,EllipseCurve:Qs,LineCurve:qr,LineCurve3:Pa,QuadraticBezierCurve:Yr,QuadraticBezierCurve3:Zr,SplineCurve:Jr}),La=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ia[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ia[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Kr=class extends La{constructor(t){super(),this.type="Path",this.currentPoint=new Ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new qr(this.currentPoint.clone(),new Ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Yr(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Xr(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s),new Ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Jr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Qs(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},tr=class extends Kr{constructor(t){super(t),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Kr().fromJSON(s))}return this}};function Sp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=df(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Ep(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let u=e;u<s;u+=e){let f=i[u],m=i[u+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return $r(r,o,e,a,l,c,0),o}function df(i,t,e,n,s){let r;if(s===Bp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=mu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=mu(o/n|0,i[o],i[o+1],r);return r&&er(r,r.next)&&(Qr(r),r=r.next),r}function ps(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(er(e,e.next)||sn(e.prev,e,e.next)===0)){if(Qr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function $r(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Lp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Tp(i,n,s,r):bp(i)){t.push(l.i,i.i,c.i),Qr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=wp(ps(i),t),$r(i,t,e,n,s,r,2)):o===2&&Ap(i,t,e,n,s,r):$r(ps(i),t,e,n,s,r,1);break}}}function bp(i){let t=i.prev,e=i,n=i.next;if(sn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&wr(s,a,r,l,o,c,m.x,m.y)&&sn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Tp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(sn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),m=Math.min(h,d,u),_=Math.max(a,l,c),g=Math.max(h,d,u),p=Ac(f,m,t,e,n),v=Ac(_,g,t,e,n),T=i.prevZ,M=i.nextZ;for(;T&&T.z>=p&&M&&M.z<=v;){if(T.x>=f&&T.x<=_&&T.y>=m&&T.y<=g&&T!==s&&T!==o&&wr(a,h,l,d,c,u,T.x,T.y)&&sn(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=f&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&wr(a,h,l,d,c,u,M.x,M.y)&&sn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=p;){if(T.x>=f&&T.x<=_&&T.y>=m&&T.y<=g&&T!==s&&T!==o&&wr(a,h,l,d,c,u,T.x,T.y)&&sn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&wr(a,h,l,d,c,u,M.x,M.y)&&sn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function wp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!er(n,s)&&mf(n,e,e.next,s)&&jr(n,s)&&jr(s,n)&&(t.push(n.i,e.i,s.i),Qr(e),Qr(e.next),e=i=s),e=e.next}while(e!==i);return ps(e)}function Ap(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Up(o,a)){let l=gf(o,a);o=ps(o,o.next),l=ps(l,l.next),$r(o,t,e,n,s,r,0),$r(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ep(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=df(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Np(c))}s.sort(Cp);for(let r=0;r<s.length;r++)e=Rp(s[r],e);return e}function Cp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Rp(i,t){let e=Pp(i,t);if(!e)return t;let n=gf(e,i);return ps(n,n.next),ps(e,e.next)}function Pp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(er(i,e))return e;do{if(er(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&pf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);jr(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&Ip(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function Ip(i,t){return sn(i.prev,i,t.prev)<0&&sn(t.next,i,i.next)<0}function Lp(i,t,e,n){let s=i;do s.z===0&&(s.z=Ac(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Dp(s)}function Dp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Ac(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Np(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function pf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function wr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&pf(i,t,e,n,s,r,o,a)}function Up(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Fp(i,t)&&(jr(i,t)&&jr(t,i)&&Op(i,t)&&(sn(i.prev,i,t.prev)||sn(i,t.prev,t))||er(i,t)&&sn(i.prev,i,i.next)>0&&sn(t.prev,t,t.next)>0)}function sn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function er(i,t){return i.x===t.x&&i.y===t.y}function mf(i,t,e,n){let s=ia(sn(i,t,e)),r=ia(sn(i,t,n)),o=ia(sn(e,n,i)),a=ia(sn(e,n,t));return!!(s!==r&&o!==a||s===0&&na(i,e,t)||r===0&&na(i,n,t)||o===0&&na(e,i,n)||a===0&&na(e,t,n))}function na(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ia(i){return i>0?1:i<0?-1:0}function Fp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&mf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function jr(i,t){return sn(i.prev,i,i.next)<0?sn(i,t,i.next)>=0&&sn(i,i.prev,t)>=0:sn(i,t,i.prev)<0||sn(i,i.next,t)<0}function Op(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function gf(i,t){let e=Ec(i.i,i.x,i.y),n=Ec(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function mu(i,t,e,n){let s=Ec(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ec(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Cc=class{static triangulate(t,e,n=2){return Sp(t,e,n)}},hs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];gu(t),xu(n,t);let o=t.length;e.forEach(gu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,xu(n,e[l]);let a=Cc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function gu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function xu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var to=class i extends Be{constructor(t=new tr([new Ft(.5,.5),new Ft(-.5,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new de(s,3)),this.setAttribute("uv",new de(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:zp,T,M=!1,R,D,x,y;if(p){T=p.getSpacedPoints(h),M=!0,u=!1;let Rt=p.isCatmullRomCurve3?p.closed:!1;R=p.computeFrenetFrames(h,Rt),D=new J,x=new J,y=new J}u||(g=0,f=0,m=0,_=0);let z=a.extractPoints(c),L=z.shape,B=z.holes;if(!hs.isClockWise(L)){L=L.reverse();for(let Rt=0,Nt=B.length;Rt<Nt;Rt++){let A=B[Rt];hs.isClockWise(A)&&(B[Rt]=A.reverse())}}function W(Rt){let A=10000000000000001e-36,st=Rt[0];for(let rt=1;rt<=Rt.length;rt++){let lt=rt%Rt.length,Mt=Rt[lt],Dt=Mt.x-st.x,kt=Mt.y-st.y,ne=Dt*Dt+kt*kt,Y=Math.max(Math.abs(Mt.x),Math.abs(Mt.y),Math.abs(st.x),Math.abs(st.y)),ae=A*Y*Y;if(ne<=ae){Rt.splice(lt,1),rt--;continue}st=Mt}}W(L),B.forEach(W);let U=B.length,G=L;for(let Rt=0;Rt<U;Rt++){let Nt=B[Rt];L=L.concat(Nt)}function K(Rt,Nt,A){return Nt||Te("ExtrudeGeometry: vec does not exist"),Rt.clone().addScaledVector(Nt,A)}let $=L.length;function pt(Rt,Nt,A){let st,rt,lt,Mt=Rt.x-Nt.x,Dt=Rt.y-Nt.y,kt=A.x-Rt.x,ne=A.y-Rt.y,Y=Mt*Mt+Dt*Dt,ae=Mt*ne-Dt*kt;if(Math.abs(ae)>Number.EPSILON){let Wt=Math.sqrt(Y),le=Math.sqrt(kt*kt+ne*ne),Pt=Nt.x-Dt/Wt,ce=Nt.y+Mt/Wt,Jt=A.x-ne/le,he=A.y+kt/le,F=((Jt-Pt)*ne-(he-ce)*kt)/(Mt*ne-Dt*kt);st=Pt+Mt*F-Rt.x,rt=ce+Dt*F-Rt.y;let b=st*st+rt*rt;if(b<=2)return new Ft(st,rt);lt=Math.sqrt(b/2)}else{let Wt=!1;Mt>Number.EPSILON?kt>Number.EPSILON&&(Wt=!0):Mt<-Number.EPSILON?kt<-Number.EPSILON&&(Wt=!0):Math.sign(Dt)===Math.sign(ne)&&(Wt=!0),Wt?(st=-Dt,rt=Mt,lt=Math.sqrt(Y)):(st=Mt,rt=Dt,lt=Math.sqrt(Y/2))}return new Ft(st/lt,rt/lt)}let ht=[];for(let Rt=0,Nt=G.length,A=Nt-1,st=Rt+1;Rt<Nt;Rt++,A++,st++)A===Nt&&(A=0),st===Nt&&(st=0),ht[Rt]=pt(G[Rt],G[A],G[st]);let ct=[],Tt,Ot=ht.concat();for(let Rt=0,Nt=U;Rt<Nt;Rt++){let A=B[Rt];Tt=[];for(let st=0,rt=A.length,lt=rt-1,Mt=st+1;st<rt;st++,lt++,Mt++)lt===rt&&(lt=0),Mt===rt&&(Mt=0),Tt[st]=pt(A[st],A[lt],A[Mt]);ct.push(Tt),Ot=Ot.concat(Tt)}let qt;if(g===0)qt=hs.triangulateShape(G,B);else{let Rt=[],Nt=[];for(let A=0;A<g;A++){let st=A/g,rt=f*Math.cos(st*Math.PI/2),lt=m*Math.sin(st*Math.PI/2)+_;for(let Mt=0,Dt=G.length;Mt<Dt;Mt++){let kt=K(G[Mt],ht[Mt],lt);Ct(kt.x,kt.y,-rt),st===0&&Rt.push(kt)}for(let Mt=0,Dt=U;Mt<Dt;Mt++){let kt=B[Mt];Tt=ct[Mt];let ne=[];for(let Y=0,ae=kt.length;Y<ae;Y++){let Wt=K(kt[Y],Tt[Y],lt);Ct(Wt.x,Wt.y,-rt),st===0&&ne.push(Wt)}st===0&&Nt.push(ne)}}qt=hs.triangulateShape(Rt,Nt)}let vt=qt.length,Lt=m+_;for(let Rt=0;Rt<$;Rt++){let Nt=u?K(L[Rt],Ot[Rt],Lt):L[Rt];M?(x.copy(R.normals[0]).multiplyScalar(Nt.x),D.copy(R.binormals[0]).multiplyScalar(Nt.y),y.copy(T[0]).add(x).add(D),Ct(y.x,y.y,y.z)):Ct(Nt.x,Nt.y,0)}for(let Rt=1;Rt<=h;Rt++)for(let Nt=0;Nt<$;Nt++){let A=u?K(L[Nt],Ot[Nt],Lt):L[Nt];M?(x.copy(R.normals[Rt]).multiplyScalar(A.x),D.copy(R.binormals[Rt]).multiplyScalar(A.y),y.copy(T[Rt]).add(x).add(D),Ct(y.x,y.y,y.z)):Ct(A.x,A.y,d/h*Rt)}for(let Rt=g-1;Rt>=0;Rt--){let Nt=Rt/g,A=f*Math.cos(Nt*Math.PI/2),st=m*Math.sin(Nt*Math.PI/2)+_;for(let rt=0,lt=G.length;rt<lt;rt++){let Mt=K(G[rt],ht[rt],st);Ct(Mt.x,Mt.y,d+A)}for(let rt=0,lt=B.length;rt<lt;rt++){let Mt=B[rt];Tt=ct[rt];for(let Dt=0,kt=Mt.length;Dt<kt;Dt++){let ne=K(Mt[Dt],Tt[Dt],st);M?Ct(ne.x,ne.y+T[h-1].y,T[h-1].x+A):Ct(ne.x,ne.y,d+A)}}}Gt(),jt();function Gt(){let Rt=s.length/3;if(u){let Nt=0,A=$*Nt;for(let st=0;st<vt;st++){let rt=qt[st];pe(rt[2]+A,rt[1]+A,rt[0]+A)}Nt=h+g*2,A=$*Nt;for(let st=0;st<vt;st++){let rt=qt[st];pe(rt[0]+A,rt[1]+A,rt[2]+A)}}else{for(let Nt=0;Nt<vt;Nt++){let A=qt[Nt];pe(A[2],A[1],A[0])}for(let Nt=0;Nt<vt;Nt++){let A=qt[Nt];pe(A[0]+$*h,A[1]+$*h,A[2]+$*h)}}n.addGroup(Rt,s.length/3-Rt,0)}function jt(){let Rt=s.length/3,Nt=0;It(G,Nt),Nt+=G.length;for(let A=0,st=B.length;A<st;A++){let rt=B[A];It(rt,Nt),Nt+=rt.length}n.addGroup(Rt,s.length/3-Rt,1)}function It(Rt,Nt){let A=Rt.length;for(;--A>=0;){let st=A,rt=A-1;rt<0&&(rt=Rt.length-1);for(let lt=0,Mt=h+g*2;lt<Mt;lt++){let Dt=$*lt,kt=$*(lt+1),ne=Nt+st+Dt,Y=Nt+rt+Dt,ae=Nt+rt+kt,Wt=Nt+st+kt;Vt(ne,Y,ae,Wt)}}}function Ct(Rt,Nt,A){l.push(Rt),l.push(Nt),l.push(A)}function pe(Rt,Nt,A){oe(Rt),oe(Nt),oe(A);let st=s.length/3,rt=v.generateTopUV(n,s,st-3,st-2,st-1);_e(rt[0]),_e(rt[1]),_e(rt[2])}function Vt(Rt,Nt,A,st){oe(Rt),oe(Nt),oe(st),oe(Nt),oe(A),oe(st);let rt=s.length/3,lt=v.generateSideWallUV(n,s,rt-6,rt-3,rt-2,rt-1);_e(lt[0]),_e(lt[1]),_e(lt[3]),_e(lt[1]),_e(lt[2]),_e(lt[3])}function oe(Rt){s.push(l[Rt*3+0]),s.push(l[Rt*3+1]),s.push(l[Rt*3+2])}function _e(Rt){r.push(Rt.x),r.push(Rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return kp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ia[s.type]().fromJSON(s)),new i(n,t.options)}},zp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Ft(r,o),new Ft(a,l),new Ft(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ft(o,1-l),new Ft(c,1-d),new Ft(u,1-m),new Ft(_,1-p)]:[new Ft(a,1-l),new Ft(h,1-d),new Ft(f,1-m),new Ft(g,1-p)]}};function kp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ci=class i extends Be{constructor(t=[new Ft(0,-.5),new Ft(.5,0),new Ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ne(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new J,u=new Ft,f=new J,m=new J,_=new J,g=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(m)}for(let v=0;v<=e;v++){let T=n+v*h*s,M=Math.sin(T),R=Math.cos(T);for(let D=0;D<=t.length-1;D++){d.x=t[D].x*M,d.y=t[D].y,d.z=t[D].x*R,o.push(d.x,d.y,d.z),u.x=v/e,u.y=D/(t.length-1),a.push(u.x,u.y);let x=l[3*D+0]*M,y=l[3*D+1],z=l[3*D+0]*R;c.push(x,y,z)}}for(let v=0;v<e;v++)for(let T=0;T<t.length-1;T++){let M=T+v*t.length,R=M,D=M+t.length,x=M+t.length+1,y=M+1;r.push(R,D,y),r.push(x,y,D)}this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("uv",new de(a,2)),this.setAttribute("normal",new de(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},eo=class i extends Ea{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ze=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let v=p*u-o;for(let T=0;T<c;T++){let M=T*d-r;m.push(M,-v,0),_.push(0,0,1),g.push(T/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let T=v+c*p,M=v+c*(p+1),R=v+1+c*(p+1),D=v+1+c*p;f.push(T,M,D),f.push(M,R,D)}this.setIndex(f),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var On=class i extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new J,u=new J,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){let v=[],T=p/n,M=o+T*a,R=t*Math.cos(M),D=Math.sqrt(t*t-R*R),x=0;p===0&&o===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){let z=y/e,L=s+z*r;d.x=-D*Math.cos(L),d.y=R,d.z=D*Math.sin(L),m.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),g.push(z+x,1-T),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let T=h[p][v+1],M=h[p][v],R=h[p+1][v],D=h[p+1][v+1];(p!==0||o>0)&&f.push(T,M,D),(p!==n-1||l<Math.PI)&&f.push(M,R,D)}this.setIndex(f),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ri=class i extends Be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new J,f=new J,m=new J;for(let _=0;_<=n;_++){let g=o+_/n*a;for(let p=0;p<=s;p++){let v=p/s*r;f.x=(t+e*Math.cos(g))*Math.cos(v),f.y=(t+e*Math.cos(g))*Math.sin(v),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(p/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let p=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,T=(s+1)*(_-1)+g,M=(s+1)*_+g;l.push(p,v,M),l.push(v,T,M)}this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var di=class i extends Be{constructor(t=new Zr(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new J,l=new J,c=new Ft,h=new J,d=[],u=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new de(d,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(f,2));function _(){for(let T=0;T<e;T++)g(T);g(r===!1?e:0),v(),p()}function g(T){h=t.getPointAt(T/e,h);let M=o.normals[T],R=o.binormals[T];for(let D=0;D<=s;D++){let x=D/s*Math.PI*2,y=Math.sin(x),z=-Math.cos(x);l.x=z*M.x+y*R.x,l.y=z*M.y+y*R.y,l.z=z*M.z+y*R.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let T=1;T<=e;T++)for(let M=1;M<=s;M++){let R=(s+1)*(T-1)+(M-1),D=(s+1)*T+(M-1),x=(s+1)*T+M,y=(s+1)*(T-1)+M;m.push(R,D,y),m.push(D,x,y)}}function v(){for(let T=0;T<=e;T++)for(let M=0;M<=s;M++)c.x=T/e,c.y=M/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ia[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ys(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(_u(s))s.isRenderTargetTexture?(Me("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(_u(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Cn(i){let t={};for(let e=0;e<i.length;e++){let n=ys(i[e]);for(let s in n)t[s]=n[s]}return t}function _u(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Gp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}var xf={clone:ys,merge:Cn},Vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vp,this.fragmentShader=Hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=Gp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new J().fromArray(s.value);break;case"v4":this.uniforms[n].value=new nn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Da=class extends an{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ln=class extends si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ll,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Na=class extends si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ua=class extends si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Bs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function sa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fa=class extends Ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sc,endingEnd:Sc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bc:r=t,a=2*e-n;break;case Tc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case bc:o=t,l=2*n-e;break;case Tc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),_=m*m,g=_*m,p=-u*g+2*u*_-u*m,v=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*m+1,T=(-1-f)*g+(1.5+f)*_+.5*m,M=f*g-f*_;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+v*o[c+R]+T*o[l+R]+M*o[d+R];return r}},Oa=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Ba=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},za=class extends Ji{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(s-e),_=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*_+o[l+g]*m;return r}let u=a*2,f=t-1;for(let m=0;m!==a;++m){let _=o[c+m],g=o[l+m],p=f*u+m*2,v=d[p],T=d[p+1],M=t*u+m*2,R=h[M],D=h[M+1],x=Xp(n,e,v,R,s);r[m]=_f(x,_,T,D,g)}return r}};function _f(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Wp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Xp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=_f(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Wp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Bs(e,this.TimeBufferType),this.values=Bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Bs(t.times,Array),values:Bs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),sa(t.settings)&&(n.settings={inTangents:Bs(t.settings.inTangents,Array),outTangents:Bs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new za(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ir:e=this.InterpolantFactoryMethodDiscrete;break;case xa:e=this.InterpolantFactoryMethodLinear;break;case aa:e=this.InterpolantFactoryMethodSmooth;break;case Mc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Me("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return xa;case this.InterpolantFactoryMethodSmooth:return aa;case this.InterpolantFactoryMethodBezier:return Mc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;sa(this.settings)&&(vu(this.settings.inTangents,t),vu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;sa(this.settings)&&(yu(this.settings.inTangents,t),yu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Te("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Te("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Te("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ud(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Te("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===aa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let _=e[d+m];if(_!==e[u+m]||_!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,sa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function yu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=xa;var Ki=class extends Bn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Ir;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};ka.prototype.ValueTypeName="color";var Ga=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};Ga.prototype.ValueTypeName="number";var Va=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)fi.slerpFlat(r,0,o,c-a,o,c,l);return r}},no=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Va(this.times,this.values,this.getValueSize(),t)}};no.prototype.ValueTypeName="quaternion";no.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Bn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Ir;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};Ha.prototype.ValueTypeName="vector";var ca={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Mu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Mu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Mu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Wa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vf=new Wa,nr=class{constructor(t){this.manager=t!==void 0?t:vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};nr.DEFAULT_MATERIAL_NAME="__DEFAULT";var zs=new WeakMap,Xa=class extends nr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ca.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let d=zs.get(o);d===void 0&&(d=[],zs.set(o,d)),d.push({onLoad:e,onError:s})}return o}let a=Xs("img");function l(){h(),e&&e(this);let d=zs.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}zs.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),ca.remove(`image:${t}`);let u=zs.get(this)||[];for(let f=0;f<u.length;f++){let m=u[f];m.onError&&m.onError(d)}zs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ca.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var io=class extends nr{constructor(t){super(t)}load(t,e,n,s){let r=new Sn,o=new Xa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ir=class extends on{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},so=class extends ir{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},yc=new Ue,Su=new J,bu=new J,ro=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Su.setFromMatrixPosition(t.matrixWorld),e.position.copy(Su),bu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){yc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(yc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ws||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(yc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ra=new J,oa=new fi,ci=new J,oo=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ra,oa,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,oa,ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ra,oa,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,oa,ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Wi=new J,Tu=new Ft,wu=new Ft,xn=class extends oo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=us*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return us*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,Tu,wu),e.subVectors(wu,Tu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Er*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Rc=class extends ro{constructor(){super(new xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=us*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Pi=class extends ir{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Rc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Pc=class extends ro{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}},pi=class extends ir{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Pc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},sr=class extends oo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ks=-90,Gs=1,rr=class extends on{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(ks,Gs,t,e);s.layers=this.layers,this.add(s);let r=new xn(ks,Gs,t,e);r.layers=this.layers,this.add(r);let o=new xn(ks,Gs,t,e);o.layers=this.layers,this.add(o);let a=new xn(ks,Gs,t,e);a.layers=this.layers,this.add(a);let l=new xn(ks,Gs,t,e);l.layers=this.layers,this.add(l);let c=new xn(ks,Gs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},qa=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var dh="\\[\\]\\.:\\/",qp=new RegExp("["+dh+"]","g"),ph="[^"+dh+"]",Yp="[^"+dh.replace("\\.","")+"]",Zp=/((?:WC+[\/:])*)/.source.replace("WC",ph),Jp=/(WCOD+)?/.source.replace("WCOD",Yp),Kp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),$p=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),jp=new RegExp("^"+Zp+Jp+Kp+$p+"$"),Qp=["material","materials","bones","map"],Ic=class{constructor(t,e,n){let s=n||tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},tn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qp,"")}static parseTrackName(t){let e=jp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Me("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Te("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=Ic;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qx=new Float32Array(1);var Au=new Ue,ao=class{constructor(t,e,n=0,s=1/0){this.ray=new ds(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Zs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Te("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Au.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Au),this}intersectObject(t,e=!0,n=[]){return Lc(t,this,n,e),n.sort(Eu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Lc(t[s],this,n,e);return n.sort(Eu),n}};function Eu(i,t){return i.distance-t.distance}function Lc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Lc(r[o],t,e,!0)}}var Dc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function mh(i,t,e,n){let s=t0(n);switch(e){case jc:return i*t;case th:return i*t/s.components*s.byteLength;case Qa:return i*t/s.components*s.byteLength;case Qi:return i*t*2/s.components*s.byteLength;case tl:return i*t*2/s.components*s.byteLength;case Qc:return i*t*3/s.components*s.byteLength;case ai:return i*t*4/s.components*s.byteLength;case el:return i*t*4/s.components*s.byteLength;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:case rl:return Math.max(i,16)*Math.max(t,8)/4;case nl:case sl:return Math.max(i,8)*Math.max(t,8)/2;case ol:case al:case cl:case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ll:case mo:case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Al:case El:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Rl:case Pl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case go:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function t0(i){switch(i){case An:case Zc:return{byteLength:1,components:1};case cr:case Jc:case kn:return{byteLength:2,components:1};case $a:case ja:return{byteLength:2,components:4};case zn:case Ka:case oi:return{byteLength:4,components:1};case Kc:case $c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Me("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Gf(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function n0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],_=d[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let _=d[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var i0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s0=`#ifdef USE_ALPHAHASH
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
#endif`,r0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c0=`#ifdef USE_AOMAP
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
#endif`,h0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u0=`#ifdef USE_BATCHING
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
#endif`,f0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g0=`#ifdef USE_IRIDESCENCE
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
#endif`,x0=`#ifdef USE_BUMPMAP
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
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,A0=`#define PI 3.141592653589793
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
} // validated`,E0=`vec3 transformedNormal = objectNormal;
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
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L0="gl_FragColor = linearToOutputTexel( gl_FragColor );",D0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H0=`#ifdef USE_GRADIENTMAP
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
}`,W0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q0=`PhysicalMaterial material;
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
#endif`,tm=`uniform sampler2D dfgLUT;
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
}`,em=`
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
#endif`,nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,im=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fm=`#if defined( USE_POINTS_UV )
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
#endif`,dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gm=`#if defined( USE_MORPHCOLORS )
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
#endif`,xm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_m=`#ifdef USE_MORPHTARGETS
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
#endif`,vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wm=`#ifdef USE_NORMALMAP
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
#endif`,Am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Im=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Om=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gm=`float getShadowMask() {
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
}`,Vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hm=`#ifdef USE_SKINNING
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
#endif`,Wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Km=`#ifdef USE_TRANSMISSION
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
#endif`,$m=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ig=`uniform sampler2D t2D;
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`uniform float backgroundBlurriness;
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`#include <common>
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
}`,cg=`#if DEPTH_PACKING == 3200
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
}`,hg=`#define DISTANCE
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
}`,ug=`#define DISTANCE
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`uniform float scale;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,xg=`uniform vec3 diffuse;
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
}`,_g=`#define LAMBERT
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
}`,vg=`#define LAMBERT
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
}`,yg=`#define MATCAP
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
}`,Mg=`#define MATCAP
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
}`,Sg=`#define NORMAL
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
}`,bg=`#define NORMAL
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
}`,Tg=`#define PHONG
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
}`,wg=`#define PHONG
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
}`,Ag=`#define STANDARD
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
}`,Eg=`#define STANDARD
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
}`,Cg=`#define TOON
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
}`,Rg=`#define TOON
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
}`,Pg=`uniform float size;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Lg=`#include <common>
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
}`,Dg=`uniform vec3 color;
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
}`,Ng=`uniform float rotation;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,De={alphahash_fragment:i0,alphahash_pars_fragment:s0,alphamap_fragment:r0,alphamap_pars_fragment:o0,alphatest_fragment:a0,alphatest_pars_fragment:l0,aomap_fragment:c0,aomap_pars_fragment:h0,batching_pars_vertex:u0,batching_vertex:f0,begin_vertex:d0,beginnormal_vertex:p0,bsdfs:m0,iridescence_fragment:g0,bumpmap_pars_fragment:x0,clipping_planes_fragment:_0,clipping_planes_pars_fragment:v0,clipping_planes_pars_vertex:y0,clipping_planes_vertex:M0,color_fragment:S0,color_pars_fragment:b0,color_pars_vertex:T0,color_vertex:w0,common:A0,defaultnormal_vertex:E0,displacementmap_pars_vertex:C0,displacementmap_vertex:R0,emissivemap_fragment:P0,emissivemap_pars_fragment:I0,colorspace_fragment:L0,colorspace_pars_fragment:D0,envmap_fragment:N0,envmap_common_pars_fragment:U0,envmap_pars_fragment:F0,envmap_pars_vertex:O0,envmap_physical_pars_fragment:Z0,envmap_vertex:B0,fog_vertex:z0,fog_pars_vertex:k0,fog_fragment:G0,fog_pars_fragment:V0,gradientmap_pars_fragment:H0,lightmap_pars_fragment:W0,lights_lambert_fragment:X0,lights_lambert_pars_fragment:q0,lights_pars_begin:Y0,lights_toon_fragment:J0,lights_toon_pars_fragment:K0,lights_phong_fragment:$0,lights_phong_pars_fragment:j0,lights_physical_fragment:Q0,lights_physical_pars_fragment:tm,lights_fragment_begin:em,lights_fragment_maps:nm,lights_fragment_end:im,lightprobes_pars_fragment:sm,logdepthbuf_fragment:rm,logdepthbuf_pars_fragment:om,logdepthbuf_pars_vertex:am,logdepthbuf_vertex:lm,map_fragment:cm,map_pars_fragment:hm,map_particle_fragment:um,map_particle_pars_fragment:fm,metalnessmap_fragment:dm,metalnessmap_pars_fragment:pm,morphinstance_vertex:mm,morphcolor_vertex:gm,morphnormal_vertex:xm,morphtarget_pars_vertex:_m,morphtarget_vertex:vm,normal_fragment_begin:ym,normal_fragment_maps:Mm,normal_pars_fragment:Sm,normal_pars_vertex:bm,normal_vertex:Tm,normalmap_pars_fragment:wm,clearcoat_normal_fragment_begin:Am,clearcoat_normal_fragment_maps:Em,clearcoat_pars_fragment:Cm,iridescence_pars_fragment:Rm,opaque_fragment:Pm,packing:Im,premultiplied_alpha_fragment:Lm,project_vertex:Dm,dithering_fragment:Nm,dithering_pars_fragment:Um,roughnessmap_fragment:Fm,roughnessmap_pars_fragment:Om,shadowmap_pars_fragment:Bm,shadowmap_pars_vertex:zm,shadowmap_vertex:km,shadowmask_pars_fragment:Gm,skinbase_vertex:Vm,skinning_pars_vertex:Hm,skinning_vertex:Wm,skinnormal_vertex:Xm,specularmap_fragment:qm,specularmap_pars_fragment:Ym,tonemapping_fragment:Zm,tonemapping_pars_fragment:Jm,transmission_fragment:Km,transmission_pars_fragment:$m,uv_pars_fragment:jm,uv_pars_vertex:Qm,uv_vertex:tg,worldpos_vertex:eg,background_vert:ng,background_frag:ig,backgroundCube_vert:sg,backgroundCube_frag:rg,cube_vert:og,cube_frag:ag,depth_vert:lg,depth_frag:cg,distance_vert:hg,distance_frag:ug,equirect_vert:fg,equirect_frag:dg,linedashed_vert:pg,linedashed_frag:mg,meshbasic_vert:gg,meshbasic_frag:xg,meshlambert_vert:_g,meshlambert_frag:vg,meshmatcap_vert:yg,meshmatcap_frag:Mg,meshnormal_vert:Sg,meshnormal_frag:bg,meshphong_vert:Tg,meshphong_frag:wg,meshphysical_vert:Ag,meshphysical_frag:Eg,meshtoon_vert:Cg,meshtoon_frag:Rg,points_vert:Pg,points_frag:Ig,shadow_vert:Lg,shadow_frag:Dg,sprite_vert:Ng,sprite_frag:Ug},te={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pe}},envmap:{envMap:{value:null},envMapRotation:{value:new Pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pe},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0},uvTransform:{value:new Pe}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}}},_i={basic:{uniforms:Cn([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:Cn([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:Cn([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:Cn([te.common,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.roughnessmap,te.metalnessmap,te.fog,te.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:Cn([te.common,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.gradientmap,te.fog,te.lights,{emissive:{value:new Ee(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:Cn([te.common,te.bumpmap,te.normalmap,te.displacementmap,te.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:Cn([te.points,te.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:Cn([te.common,te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:Cn([te.common,te.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:Cn([te.common,te.bumpmap,te.normalmap,te.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:Cn([te.sprite,te.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pe}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distance:{uniforms:Cn([te.common,te.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distance_vert,fragmentShader:De.distance_frag},shadow:{uniforms:Cn([te.lights,te.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};_i.physical={uniforms:Cn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pe},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pe},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pe},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pe},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pe},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pe}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};var Nl={r:0,b:0,g:0},Fg=new Ue,Vf=new Pe;Vf.set(-1,0,0,0,1,0,0,0,1);function Og(i,t,e,n,s,r){let o=new Ee(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function f(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){let M=v.backgroundBlurriness>0;T=t.get(T,M)}return T}function m(v){let T=!1,M=f(v);M===null?g(o,a):M&&M.isColor&&(g(M,1),T=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,T){let M=f(T);M&&M.isCubeTexture?(c===void 0&&(c=new Ye(new wn(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:ys(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,D,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fg.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vf),c.material.toneMapped=Oe.getTransfer(M.colorSpace)!==Xe,(h!==M||d!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ye(new ze(2,2),new an({name:"BackgroundMaterial",uniforms:ys(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Oe.getTransfer(M.colorSpace)!==Xe,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,T){v.getRGB(Nl,fh(i)),e.buffers.color.setClear(Nl.r,Nl.g,Nl.b,T,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,T=1){o.set(v),a=T,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:m,addToRenderList:_,dispose:p}}function Bg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(B,N,W,U,G){let K=!1,$=d(B,U,W,N);r!==$&&(r=$,c(r.object)),K=f(B,U,W,G),K&&m(B,U,W,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,M(B,N,W,U),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function h(B){return i.deleteVertexArray(B)}function d(B,N,W,U){let G=U.wireframe===!0,K=n[N.id];K===void 0&&(K={},n[N.id]=K);let $=B.isInstancedMesh===!0?B.id:0,pt=K[$];pt===void 0&&(pt={},K[$]=pt);let ht=pt[W.id];ht===void 0&&(ht={},pt[W.id]=ht);let ct=ht[G];return ct===void 0&&(ct=u(l()),ht[G]=ct),ct}function u(B){let N=[],W=[],U=[];for(let G=0;G<e;G++)N[G]=0,W[G]=0,U[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:W,attributeDivisors:U,object:B,attributes:{},index:null}}function f(B,N,W,U){let G=r.attributes,K=N.attributes,$=0,pt=W.getAttributes();for(let ht in pt)if(pt[ht].location>=0){let Tt=G[ht],Ot=K[ht];if(Ot===void 0&&(ht==="instanceMatrix"&&B.instanceMatrix&&(Ot=B.instanceMatrix),ht==="instanceColor"&&B.instanceColor&&(Ot=B.instanceColor)),Tt===void 0||Tt.attribute!==Ot||Ot&&Tt.data!==Ot.data)return!0;$++}return r.attributesNum!==$||r.index!==U}function m(B,N,W,U){let G={},K=N.attributes,$=0,pt=W.getAttributes();for(let ht in pt)if(pt[ht].location>=0){let Tt=K[ht];Tt===void 0&&(ht==="instanceMatrix"&&B.instanceMatrix&&(Tt=B.instanceMatrix),ht==="instanceColor"&&B.instanceColor&&(Tt=B.instanceColor));let Ot={};Ot.attribute=Tt,Tt&&Tt.data&&(Ot.data=Tt.data),G[ht]=Ot,$++}r.attributes=G,r.attributesNum=$,r.index=U}function _(){let B=r.newAttributes;for(let N=0,W=B.length;N<W;N++)B[N]=0}function g(B){p(B,0)}function p(B,N){let W=r.newAttributes,U=r.enabledAttributes,G=r.attributeDivisors;W[B]=1,U[B]===0&&(i.enableVertexAttribArray(B),U[B]=1),G[B]!==N&&(i.vertexAttribDivisor(B,N),G[B]=N)}function v(){let B=r.newAttributes,N=r.enabledAttributes;for(let W=0,U=N.length;W<U;W++)N[W]!==B[W]&&(i.disableVertexAttribArray(W),N[W]=0)}function T(B,N,W,U,G,K,$){$===!0?i.vertexAttribIPointer(B,N,W,G,K):i.vertexAttribPointer(B,N,W,U,G,K)}function M(B,N,W,U){_();let G=U.attributes,K=W.getAttributes(),$=N.defaultAttributeValues;for(let pt in K){let ht=K[pt];if(ht.location>=0){let ct=G[pt];if(ct===void 0&&(pt==="instanceMatrix"&&B.instanceMatrix&&(ct=B.instanceMatrix),pt==="instanceColor"&&B.instanceColor&&(ct=B.instanceColor)),ct!==void 0){let Tt=ct.normalized,Ot=ct.itemSize,qt=t.get(ct);if(qt===void 0)continue;let vt=qt.buffer,Lt=qt.type,Gt=qt.bytesPerElement,jt=Lt===i.INT||Lt===i.UNSIGNED_INT||ct.gpuType===Ka;if(ct.isInterleavedBufferAttribute){let It=ct.data,Ct=It.isInterleavedBuffer===!0?It.stride:It.itemSize,pe=ct.offset;if(It.isInstancedInterleavedBuffer||It.isInstancedBufferAttribute){for(let Vt=0;Vt<ht.locationSize;Vt++)p(ht.location+Vt,It.meshPerAttribute);B.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let Vt=0;Vt<ht.locationSize;Vt++)g(ht.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,vt);for(let Vt=0;Vt<ht.locationSize;Vt++)T(ht.location+Vt,Ot/ht.locationSize,Lt,Tt,Ct*Gt,(pe+Ot/ht.locationSize*Vt)*Gt,jt)}else{if(ct.isInstancedBufferAttribute){for(let It=0;It<ht.locationSize;It++)p(ht.location+It,ct.meshPerAttribute);B.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let It=0;It<ht.locationSize;It++)g(ht.location+It);i.bindBuffer(i.ARRAY_BUFFER,vt);for(let It=0;It<ht.locationSize;It++)T(ht.location+It,Ot/ht.locationSize,Lt,Tt,Ot*Gt,Ot/ht.locationSize*It*Gt,jt)}}else if($!==void 0){let Tt=$[pt];if(Tt!==void 0)switch(Tt.length){case 2:i.vertexAttrib2fv(ht.location,Tt);break;case 3:i.vertexAttrib3fv(ht.location,Tt);break;case 4:i.vertexAttrib4fv(ht.location,Tt);break;default:i.vertexAttrib1fv(ht.location,Tt)}}}}v()}function R(){z();for(let B in n){let N=n[B];for(let W in N){let U=N[W];for(let G in U){let K=U[G];for(let $ in K)h(K[$].object),delete K[$];delete U[G]}}delete n[B]}}function D(B){if(n[B.id]===void 0)return;let N=n[B.id];for(let W in N){let U=N[W];for(let G in U){let K=U[G];for(let $ in K)h(K[$].object),delete K[$];delete U[G]}}delete n[B.id]}function x(B){for(let N in n){let W=n[N];for(let U in W){let G=W[U];if(G[B.id]===void 0)continue;let K=G[B.id];for(let $ in K)h(K[$].object),delete K[$];delete G[B.id]}}}function y(B){for(let N in n){let W=n[N],U=B.isInstancedMesh===!0?B.id:0,G=W[U];if(G!==void 0){for(let K in G){let $=G[K];for(let pt in $)h($[pt].object),delete $[pt];delete G[K]}delete W[U],Object.keys(W).length===0&&delete n[N]}}}function z(){L(),o=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:L,dispose:R,releaseStatesOfGeometry:D,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function zg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function kg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==ai&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let y=x===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==An&&x!==oi&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Me("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Me("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Me("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),D=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:M,maxSamples:R,samples:D}}function Gg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ei,a=new Pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,T=v*4,M=p.clippingState||null;l.value=M,M=h(m,u,T,f);for(let R=0;R!==T;++R)M[R]=e[R];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=f+_*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let T=0,M=f;T!==_;++T,M+=4)o.copy(d[T]).applyMatrix4(v,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var vo=class extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wn(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:gs});r.uniforms.tEquirect.value=e;let o=new Ye(s,r),a=e.minFilter;return e.minFilter===Ii&&(e.minFilter=_n),new rr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},yf=256,Vg=3,Hg=20,Hf=256,Wf=16,Wg=3,Xg=new J,qg=new Ee,Fl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new rr(1,10,null),this._boxMesh=new Ye(new wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Xg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(qg));let g=new rr(n,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yf,lh(t))}_fromTexture(t,e){t.mapping===_s||t.mapping===lr?this._setSize(t.image.length===0?yf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Mf(t,!1,!1),n=Math.log2(t)-Vg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===_s||t.mapping===lr?(this._cubemapMaterial===null&&(this._cubemapMaterial=bf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Yg(),this._integrationMaterial=Zg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Wg)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Hf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Jg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Mf(i,t,e){return new vo(i,{minFilter:Ii,generateMipmaps:t,type:kn,colorSpace:Lr,depthBuffer:e})}function yo(i,t,e){return new an({name:i,uniforms:t,vertexShader:De.cube_vert,fragmentShader:e,side:vn,blending:gs,depthTest:!1,depthWrite:!1})}function Yg(){return yo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hf}u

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
	`)}function Zg(){return yo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wf}},`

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
	`)}function Jg(){return yo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hg}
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
	`)}function Sf(){return yo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bf(){return yo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Kg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ya||f===Za)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let _=new vo(m.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),a(_.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===Ya||f===Za,_=f===_s||f===lr;if(m||_){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Fl(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return m&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Fl(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,f){return f===Ya?u.mapping=_s:f===Za&&(u.mapping=lr),u}function l(u){let f=0,m=6;for(let _=0;_<m;_++)u[_]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function $g(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ar("WebGLRenderer: "+n+" extension not supported."),s}}}function jg(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function d(m){let _=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let v=_!==null?_.array.length:g.array.length/3-1,T=g.count>=65535?Or:Fr,M=new T(Math.ceil(v/3)*6,1),R=M.array;if(_!==null){let x=_.array;p=_.version;for(let y=0,z=0;y<v;y+=3){let L=x[y+0],B=x[y+1],N=x[y+2];R[z++]=L,R[z++]=B,R[z++]=B,R[z++]=N,R[z++]=N,R[z++]=L}}else{p=g.version;for(let x=0,y=0;x<v;x+=3){let z=x+0,L=x+1,B=x+2;R[y++]=z,R[y++]=L,R[y++]=L,R[y++]=B,R[y++]=B,R[y++]=z}}M.version=p;let D=r.get(m);D&&t.remove(D),r.set(m,M)}function u(m){let _=r.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Qg(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let g=0;g<f;g++)_+=u[g];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function t1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Te("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function e1(i,t,e){let n=new WeakMap,s=new nn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let z=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",z)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],T=0;f===!0&&(T=1),m===!0&&(T=2),_===!0&&(T=3);let M=a.attributes.position.count*T,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let D=new Float32Array(M*R*4*d),x=new Ur(D,M,R,d);x.type=oi,x.needsUpdate=!0;let y=T*4;for(let L=0;L<d;L++){let B=g[L],N=p[L],W=v[L],U=M*R*4*L;for(let G=0;G<B.count;G++){let K=G*y;f===!0&&(s.fromBufferAttribute(B,G),D[U+K+0]=s.x,D[U+K+1]=s.y,D[U+K+2]=s.z,D[U+K+3]=0),m===!0&&(s.fromBufferAttribute(N,G),D[U+K+4]=s.x,D[U+K+5]=s.y,D[U+K+6]=s.z,D[U+K+7]=0),_===!0&&(s.fromBufferAttribute(W,G),D[U+K+8]=s.x,D[U+K+9]=s.y,D[U+K+10]=s.z,D[U+K+11]=W.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new Ft(M,R)},n.set(a,u),a.addEventListener("dispose",z)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function n1(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var i1={[kc]:"LINEAR_TONE_MAPPING",[Gc]:"REINHARD_TONE_MAPPING",[Vc]:"CINEON_TONE_MAPPING",[lo]:"ACES_FILMIC_TONE_MAPPING",[Wc]:"AGX_TONE_MAPPING",[Xc]:"NEUTRAL_TONE_MAPPING",[Hc]:"CUSTOM_TONE_MAPPING"};function s1(i,t,e,n,s,r){let o=new bn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Be;h.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new de([0,2,0,0,2,0],2));let d=new Da({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ye(h,d),f=new sr(-1,1,1,-1,0,1),m=null,_=null,g=!1,p,v=null,T=[],M=!1;this.setSize=function(R,D){o.setSize(R,D),a!==null&&a.setSize(R,D),l!==null&&l.setSize(R,D);for(let x=0;x<T.length;x++){let y=T[x];y.setSize&&y.setSize(R,D)}},this.setEffects=function(R){T=R,M=T.length>0&&T[0].isRenderPass===!0;let D=o.width,x=o.height;T.length>0&&a===null&&(a=new bn(D,x,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new bn(D,x,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&T.some(z=>z.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&c===null&&(c=new ri(D,x),r===!0&&(c.format=Li,c.type=vs)),o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let z=0;z<T.length;z++){let L=T[z];L.setSize&&L.setSize(D,x),y&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(R,D){if(g||R.toneMapping===mi&&T.length===0)return!1;if(v=D,D!==null){let x=D.width,y=D.height;(o.width!==x||o.height!==y)&&this.setSize(x,y)}return M===!1&&R.setRenderTarget(o),p=R.toneMapping,R.toneMapping=mi,!0},this.hasRenderPass=function(){return M},this.end=function(R,D){R.toneMapping=p,g=!0;let x=o,y=a;for(let z=0;z<T.length;z++){let L=T[z];L.enabled!==!1&&(L.render(R,y,x,D),L.needsSwap!==!1&&(x=y,y=y===a?l:a))}if(m!==R.outputColorSpace||_!==R.toneMapping){m=R.outputColorSpace,_=R.toneMapping,d.defines={},Oe.getTransfer(m)===Xe&&(d.defines.SRGB_TRANSFER="");let z=i1[_];z&&(d.defines[z]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(v),R.render(u,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Xf=new Sn,qf=new ri(1,1),Yf=new Hr(1),Zf=new Ur,Jf=new ya,Kf=new Vr,Tf=[],wf=[],Af=new Float32Array(16),Ef=new Float32Array(9),Cf=new Float32Array(4);function ur(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Tf[s];if(r===void 0&&(r=new Float32Array(s),Tf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function fn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function dn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Bl(i,t){let e=wf[t];e===void 0&&(e=new Int32Array(t),wf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function r1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function o1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2fv(this.addr,t),dn(e,t)}}function a1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;i.uniform3fv(this.addr,t),dn(e,t)}}function l1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4fv(this.addr,t),dn(e,t)}}function c1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;Cf.set(n),i.uniformMatrix2fv(this.addr,!1,Cf),dn(e,n)}}function h1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;Ef.set(n),i.uniformMatrix3fv(this.addr,!1,Ef),dn(e,n)}}function u1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;Af.set(n),i.uniformMatrix4fv(this.addr,!1,Af),dn(e,n)}}function f1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function d1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2iv(this.addr,t),dn(e,t)}}function p1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3iv(this.addr,t),dn(e,t)}}function m1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4iv(this.addr,t),dn(e,t)}}function g1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function x1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2uiv(this.addr,t),dn(e,t)}}function _1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3uiv(this.addr,t),dn(e,t)}}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4uiv(this.addr,t),dn(e,t)}}function zl(i){return i.version===0&&(i.compareFunction=ih,i.needsUpdate=!0),i}function y1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=zl(qf):r=Xf,e.setTexture2D(t||r,s)}function M1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Jf,s)}function S1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=zl(Yf):r=Kf,e.setTextureCube(t||r,s)}function b1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zf,s)}function T1(i){switch(i){case 5126:return r1;case 35664:return o1;case 35665:return a1;case 35666:return l1;case 35674:return c1;case 35675:return h1;case 35676:return u1;case 5124:case 35670:return f1;case 35667:case 35671:return d1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return g1;case 36294:return x1;case 36295:return _1;case 36296:return v1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return M1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return b1}}function w1(i,t){i.uniform1fv(this.addr,t)}function A1(i,t){let e=ur(t,this.size,2);i.uniform2fv(this.addr,e)}function E1(i,t){let e=ur(t,this.size,3);i.uniform3fv(this.addr,e)}function C1(i,t){let e=ur(t,this.size,4);i.uniform4fv(this.addr,e)}function R1(i,t){let e=ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function P1(i,t){let e=ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function I1(i,t){let e=ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function L1(i,t){i.uniform1iv(this.addr,t)}function D1(i,t){i.uniform2iv(this.addr,t)}function N1(i,t){i.uniform3iv(this.addr,t)}function U1(i,t){i.uniform4iv(this.addr,t)}function F1(i,t){i.uniform1uiv(this.addr,t)}function O1(i,t){i.uniform2uiv(this.addr,t)}function B1(i,t){i.uniform3uiv(this.addr,t)}function z1(i,t){i.uniform4uiv(this.addr,t)}function k1(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=zl(qf):o=Xf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function G1(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Jf,r[o])}function V1(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=zl(Yf):o=Kf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function H1(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Zf,r[o])}function W1(i){switch(i){case 5126:return w1;case 35664:return A1;case 35665:return E1;case 35666:return C1;case 35674:return R1;case 35675:return P1;case 35676:return I1;case 5124:case 35670:return L1;case 35667:case 35671:return D1;case 35668:case 35672:return N1;case 35669:case 35673:return U1;case 5125:return F1;case 36294:return O1;case 36295:return B1;case 36296:return z1;case 35678:case 36198:case 36298:case 36306:case 35682:return k1;case 35679:case 36299:case 36307:return G1;case 35680:case 36300:case 36308:case 36293:return V1;case 36289:case 36303:case 36311:case 36292:return H1}}var _h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=T1(e.type)}},vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W1(e.type)}},yh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},gh=/(\w+)(\])?(\[|\.)?/g;function Rf(i,t){i.seq.push(t),i.map[t.id]=t}function X1(i,t,e){let n=i.name,s=n.length;for(gh.lastIndex=0;;){let r=gh.exec(n),o=gh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Rf(e,c===void 0?new _h(a,i,t):new vh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new yh(a),Rf(e,d)),e=d}}}var hr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);X1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Pf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var q1=37297,Y1=0;function Z1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var If=new Pe;function J1(i){Oe._getMatrix(If,Oe.workingColorSpace,i);let t=`mat3( ${If.elements.map(e=>e.toFixed(4))} )`;switch(Oe.getTransfer(i)){case Dr:return[t,"LinearTransferOETF"];case Xe:return[t,"sRGBTransferOETF"];default:return Me("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Z1(i.getShaderSource(t),a)}else return r}function K1(i,t){let e=J1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $1={[kc]:"Linear",[Gc]:"Reinhard",[Vc]:"Cineon",[lo]:"ACESFilmic",[Wc]:"AgX",[Xc]:"Neutral",[Hc]:"Custom"};function j1(i,t){let e=$1[t];return e===void 0?(Me("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ul=new J;function Q1(){Oe.getLuminanceCoefficients(Ul);let i=Ul.x.toFixed(4),t=Ul.y.toFixed(4),e=Ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function ex(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function nx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function _o(i){return i!==""}function Df(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mh(i){return i.replace(ix,sx)}function sx(i,t){let e=De[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Mh(e)}var rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uf(i){return i.replace(rx,ox)}function ox(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ff(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var ax={[ms]:"SHADOWMAP_TYPE_PCF",[or]:"SHADOWMAP_TYPE_VSM"};function lx(i){return ax[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cx={[lr]:"ENVMAP_MODE_REFRACTION"};function hx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":cx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ux={[zc]:"ENVMAP_BLENDING_MULTIPLY",[Ju]:"ENVMAP_BLENDING_MIX",[Ku]:"ENVMAP_BLENDING_ADD"};function fx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ux[i.combine]||"ENVMAP_BLENDING_NONE"}function dx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=lx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=hx(e),d=fx(e),u=tx(e),f=ex(r),m=s.createProgram(),_,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(_o).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(_o).join(`
`),g.length>0&&(g+=`
`)):(_=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),g=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?De.tonemapping_pars_fragment:"",e.toneMapping!==mi?j1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,K1("linearToOutputTexel",e.outputColorSpace),Q1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_o).join(`
`)),o=Mh(o),o=Df(o,e),o=Nf(o,e),a=Mh(a),a=Df(a,e),a=Nf(a,e),o=Uf(o),a=Uf(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=p+_+o,T=p+g+a,M=Pf(s,s.VERTEX_SHADER,v),R=Pf(s,s.FRAGMENT_SHADER,T);s.attachShader(m,M),s.attachShader(m,R),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function D(L){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(m)||"",N=s.getShaderInfoLog(M)||"",W=s.getShaderInfoLog(R)||"",U=B.trim(),G=N.trim(),K=W.trim(),$=!0,pt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,R);else{let ht=Lf(s,M,"vertex"),ct=Lf(s,R,"fragment");Te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+U+`
`+ht+`
`+ct)}else U!==""?Me("WebGLProgram: Program Info Log:",U):(G===""||K==="")&&(pt=!1);pt&&(L.diagnostics={runnable:$,programLog:U,vertexShader:{log:G,prefix:_},fragmentShader:{log:K,prefix:g}})}s.deleteShader(M),s.deleteShader(R),x=new hr(s,m),y=nx(s,m)}let x;this.getUniforms=function(){return x===void 0&&D(this),x};let y;this.getAttributes=function(){return y===void 0&&D(this),y};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(m,q1)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Y1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=R,this}var px=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bh(t),e.set(t,n)),n}},bh=class{constructor(t){this.id=px++,this.code=t,this.usedTimes=0}};function mx(i){return i===Qi||i===mo||i===go}function gx(i,t,e,n,s,r){let o=new Zs,a=new Sh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,y,z,L,B,N){let W=L.fog,U=B.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,$=t.get(x.envMap||G,K),pt=u[x.type],ht=n.precision;x.precision!==null&&(ht=n.getMaxPrecision(x.precision),ht!==x.precision&&Me("WebGLProgram.getParameters:",x.precision,"not supported, using",ht,"instead."));let ct=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Tt=ct!==void 0?ct.length:0,Ot=0;U.morphAttributes.position!==void 0&&(Ot=1),U.morphAttributes.normal!==void 0&&(Ot=2),U.morphAttributes.color!==void 0&&(Ot=3);let qt,vt,Lt,Gt;if(pt){let wt=_i[pt];qt=wt.vertexShader,vt=wt.fragmentShader}else{qt=x.vertexShader,vt=x.fragmentShader;let wt=a.getVertexShaderStage(x),Kt=a.getFragmentShaderStage(x);a.update(x,wt,Kt),Lt=wt.id,Gt=Kt.id}let jt=i.getRenderTarget(),It=i.state.buffers.depth.getReversed(),Ct=B.isInstancedMesh===!0,pe=B.isBatchedMesh===!0,Vt=!!x.map,oe=!!x.matcap,_e=!!$,Rt=_e&&$.isPMREMTexture===!0,Nt=!!x.aoMap,A=!!x.lightMap,st=!!x.bumpMap&&x.wireframe===!1,rt=!!x.normalMap,lt=!!x.displacementMap,Mt=!!x.emissiveMap,Dt=!!x.metalnessMap,kt=!!x.roughnessMap,ne=x.anisotropy>0,Y=x.clearcoat>0,ae=x.diffuseRoughness>0,Wt=x.dispersion>0,le=x.retroreflectivity>0,Pt=x.iridescence>0,ce=x.sheen>0,Jt=x.transmission>0,he=ne&&!!x.anisotropyMap,F=Y&&!!x.clearcoatMap,b=Y&&!!x.clearcoatNormalMap,ut=Y&&!!x.clearcoatRoughnessMap,Ut=ae&&!!x.diffuseRoughnessMap,O=Pt&&!!x.iridescenceMap,X=Pt&&!!x.iridescenceThicknessMap,P=ce&&!!x.sheenColorMap,C=ce&&!!x.sheenRoughnessMap,k=!!x.specularMap,V=!!x.specularColorMap,S=!!x.specularIntensityMap,H=Jt&&!!x.transmissionMap,q=Jt&&!!x.thicknessMap,Q=!!x.gradientMap,j=!!x.alphaMap,it=x.alphaTest>0,et=!!x.alphaHash,ft=!!x.extensions,Z=mi;x.toneMapped&&(jt===null||jt.isXRRenderTarget===!0)&&(Z=i.toneMapping);let at=Rt?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,dt={shaderID:pt,shaderType:x.type,shaderName:x.name,vertexShader:qt,fragmentShader:vt,defines:x.defines,customVertexShaderID:Lt,customFragmentShaderID:Gt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:ht,batching:pe,batchingColor:pe&&B._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&B.instanceColor!==null,instancingMorph:Ct&&B.morphTexture!==null,outputColorSpace:jt===null?i.outputColorSpace:jt.isXRRenderTarget===!0?jt.texture.colorSpace:Oe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Vt,matcap:oe,envMap:_e,envMapMode:_e&&$.mapping,envMapPMREM:Rt,envMapMaxLod:Rt?at.length-1:null,envMapSize:Rt?at[0].width:null,aoMap:Nt,lightMap:A,bumpMap:st,normalMap:rt,displacementMap:lt,emissiveMap:Mt,normalMapObjectSpace:rt&&x.normalMapType===Qu,normalMapTangentSpace:rt&&x.normalMapType===Ll,packedNormalMap:rt&&x.normalMapType===Ll&&mx(x.normalMap.format),metalnessMap:Dt,roughnessMap:kt,anisotropy:ne,anisotropyMap:he,clearcoat:Y,clearcoatMap:F,clearcoatNormalMap:b,clearcoatRoughnessMap:ut,diffuseRoughness:ae,diffuseRoughnessMap:Ut,dispersion:Wt,retroreflection:le,iridescence:Pt,iridescenceMap:O,iridescenceThicknessMap:X,sheen:ce,sheenColorMap:P,sheenRoughnessMap:C,specularMap:k,specularColorMap:V,specularIntensityMap:S,transmission:Jt,transmissionMap:H,thicknessMap:q,gradientMap:Q,opaque:x.transparent===!1&&x.blending===ar&&x.alphaToCoverage===!1,alphaMap:j,alphaTest:it,alphaHash:et,combine:x.combine,mapUv:Vt&&f(x.map.channel),aoMapUv:Nt&&f(x.aoMap.channel),lightMapUv:A&&f(x.lightMap.channel),bumpMapUv:st&&f(x.bumpMap.channel),normalMapUv:rt&&f(x.normalMap.channel),displacementMapUv:lt&&f(x.displacementMap.channel),emissiveMapUv:Mt&&f(x.emissiveMap.channel),metalnessMapUv:Dt&&f(x.metalnessMap.channel),roughnessMapUv:kt&&f(x.roughnessMap.channel),anisotropyMapUv:he&&f(x.anisotropyMap.channel),clearcoatMapUv:F&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ut&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:O&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:X&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:P&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:C&&f(x.sheenRoughnessMap.channel),specularMapUv:k&&f(x.specularMap.channel),specularColorMapUv:V&&f(x.specularColorMap.channel),specularIntensityMapUv:S&&f(x.specularIntensityMap.channel),transmissionMapUv:H&&f(x.transmissionMap.channel),thicknessMapUv:q&&f(x.thicknessMap.channel),alphaMapUv:j&&f(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(rt||ne),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!U.attributes.uv&&(Vt||j),fog:!!W,useFog:x.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&rt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:It,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Ot,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:N.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:Z,decodeVideoTexture:Vt&&x.map.isVideoTexture===!0&&Oe.getTransfer(x.map.colorSpace)===Xe,decodeVideoTextureEmissive:Mt&&x.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(x.emissiveMap.colorSpace)===Xe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ke,flipSided:x.side===vn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ft&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&x.extensions.multiDraw===!0||pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return dt.vertexUv1s=l.has(1),dt.vertexUv2s=l.has(2),dt.vertexUv3s=l.has(3),l.clear(),dt}function _(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let z in x.defines)y.push(z),y.push(x.defines[z]);return x.isRawShaderMaterial===!1&&(g(y,x),p(y,x),y.push(i.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function g(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function p(x,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let y=u[x.type],z;if(y){let L=_i[y];z=xf.clone(L.uniforms)}else z=x.uniforms;return z}function T(x,y){let z=h.get(y);return z!==void 0?++z.usedTimes:(z=new dx(i,y,x,s),c.push(z),h.set(y,z)),z}function M(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){a.remove(x)}function D(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:T,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:D}}function xx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function _x(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Of(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,m,_,g,p){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:m,materialVariant:o(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:p},i[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=m,v.materialVariant=o(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=g,v.group=p),t++,v}function l(u,f,m,_,g,p,v){v.reversedDepth===!0&&(g=-g);let T=a(u,f,m,_,g,p);m.transmission>0?n.push(T):m.transparent===!0?s.push(T):e.push(T)}function c(u,f,m,_,g,p){let v=a(u,f,m,_,g,p);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||_x),n.length>1&&n.sort(f||Of),s.length>1&&s.sort(f||Of)}function d(){for(let u=t,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function vx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Bf,i.set(n,[o])):s>=r.length?(o=new Bf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function yx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new J,color:new Ee};break;case"SpotLight":e={position:new J,direction:new J,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":e={color:new Ee,position:new J,halfWidth:new J,halfHeight:new J};break}return i[t.id]=e,e}}}function Mx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Sx=0;function bx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Tx(i){let t=new yx,e=Mx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new J);let s=new J,r=new Ue,o=new Ue;function a(c){let h=0,d=0,u=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,v=0,T=0,M=0,R=0,D=0,x=0,y=0,z=0,L=0;c.sort(bx);for(let N=0,W=c.length;N<W;N++){let U=c[N],G=U.color,K=U.intensity,$=U.distance,pt=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Qi?pt=U.shadow.map.texture:pt=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=G.r*K,d+=G.g*K,u+=G.b*K;else if(U.isLightProbe){for(let ht=0;ht<9;ht++)n.probe[ht].addScaledVector(U.sh.coefficients[ht],K);L++}else if(U.isSunLight){let ht=t.get(U);if(ht.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let ct=U.shadow,Tt=e.get(U);Tt.shadowIntensity=ct.intensity,Tt.shadowBias=ct.bias,Tt.shadowNormalBias=ct.normalBias,Tt.shadowRadius=ct.radius,Tt.shadowMapSize.copy(ct.mapSize).multiply(ct.getFrameExtents()),n.sunShadow[m]=Tt,n.sunShadowMap[m]=pt;let Ot=ct.getViewportCount();for(let qt=0;qt<Ot;qt++)n.sunShadowMatrix[_+qt]=ct.getMatrix(qt),n.sunShadowCascade[_+qt]=ct._cascadeData[qt];_+=Ot,m++}n.sun[f]=ht,f++}else if(U.isDirectionalLight){let ht=t.get(U);if(ht.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let ct=U.shadow,Tt=e.get(U);Tt.shadowIntensity=ct.intensity,Tt.shadowBias=ct.bias,Tt.shadowNormalBias=ct.normalBias,Tt.shadowRadius=ct.radius,Tt.shadowMapSize=ct.mapSize,n.directionalShadow[g]=Tt,n.directionalShadowMap[g]=pt,n.directionalShadowMatrix[g]=U.shadow.matrix,R++}n.directional[g]=ht,g++}else if(U.isSpotLight){let ht=t.get(U);ht.position.setFromMatrixPosition(U.matrixWorld),ht.color.copy(G).multiplyScalar(K),ht.distance=$,ht.coneCos=Math.cos(U.angle),ht.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ht.decay=U.decay,n.spot[v]=ht;let ct=U.shadow;if(U.map&&(n.spotLightMap[y]=U.map,y++,ct.updateMatrices(U),U.castShadow&&z++),n.spotLightMatrix[v]=ct.matrix,U.castShadow){let Tt=e.get(U);Tt.shadowIntensity=ct.intensity,Tt.shadowBias=ct.bias,Tt.shadowNormalBias=ct.normalBias,Tt.shadowRadius=ct.radius,Tt.shadowMapSize=ct.mapSize,n.spotShadow[v]=Tt,n.spotShadowMap[v]=pt,x++}v++}else if(U.isRectAreaLight){let ht=t.get(U);ht.color.copy(G).multiplyScalar(K),ht.halfWidth.set(U.width*.5,0,0),ht.halfHeight.set(0,U.height*.5,0),n.rectArea[T]=ht,T++}else if(U.isPointLight){let ht=t.get(U);if(ht.color.copy(U.color).multiplyScalar(U.intensity),ht.distance=U.distance,ht.decay=U.decay,U.castShadow){let ct=U.shadow,Tt=e.get(U);Tt.shadowIntensity=ct.intensity,Tt.shadowBias=ct.bias,Tt.shadowNormalBias=ct.normalBias,Tt.shadowRadius=ct.radius,Tt.shadowMapSize=ct.mapSize,Tt.shadowCameraNear=ct.camera.near,Tt.shadowCameraFar=ct.camera.far,n.pointShadow[p]=Tt,n.pointShadowMap[p]=pt,n.pointShadowMatrix[p]=U.shadow.matrix,D++}n.point[p]=ht,p++}else if(U.isHemisphereLight){let ht=t.get(U);ht.skyColor.copy(U.color).multiplyScalar(K),ht.groundColor.copy(U.groundColor).multiplyScalar(K),n.hemi[M]=ht,M++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=te.LTC_FLOAT_1,n.rectAreaLTC2=te.LTC_FLOAT_2):(n.rectAreaLTC1=te.LTC_HALF_1,n.rectAreaLTC2=te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let B=n.hash;(B.sunLength!==f||B.directionalLength!==g||B.pointLength!==p||B.spotLength!==v||B.rectAreaLength!==T||B.hemiLength!==M||B.numSunShadows!==m||B.numDirectionalShadows!==R||B.numPointShadows!==D||B.numSpotShadows!==x||B.numSpotMaps!==y||B.numLightProbes!==L)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=T,n.point.length=p,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=D,n.pointShadowMap.length=D,n.pointShadowMatrix.length=D,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-z,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=z,n.numLightProbes=L,B.sunLength=f,B.directionalLength=g,B.pointLength=p,B.spotLength=v,B.rectAreaLength=T,B.hemiLength=M,B.numSunShadows=m,B.numDirectionalShadows=R,B.numPointShadows=D,B.numSpotShadows=x,B.numSpotMaps=y,B.numLightProbes=L,n.version=Sx++)}function l(c,h){let d=0,u=0,f=0,m=0,_=0,g=0,p=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let M=c[v];if(M.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),d++}else if(M.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),u++}else if(M.isSpotLight){let R=n.spot[m];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),m++}else if(M.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:n}}function zf(i){let t=new Tx(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function wx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new zf(i),t.set(s,[a])):r>=o.length?(a=new zf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ax=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ex=`uniform sampler2D shadow_pass;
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
}`,Cx=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],Rx=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],kf=new Ue,xo=new J,xh=new J;function Px(i,t,e){let n=new Yi,s=new Ft,r=new Ft,o=new nn,a=new Na,l=new Ua,c={},h=e.maxTextureSize,d={[qn]:vn,[vn]:qn,[ke]:ke},u=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Ax,fragmentShader:Ex}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Be;m.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ye(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ms;let p=this.type;this.render=function(D,x,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||D.length===0)return;this.type===Pu&&(Me("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ms);let z=i.getRenderTarget(),L=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),N=i.state;N.setBlending(gs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let W=p!==this.type;W&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(G=>G.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,G=D.length;U<G;U++){let K=D[U],$=K.shadow;if($===void 0){Me("WebGLShadowMap:",K,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let pt=$.getFrameExtents();s.multiply(pt),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pt.x),s.x=r.x*pt.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pt.y),s.y=r.y*pt.y,$.mapSize.y=r.y));let ht=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=ht,$.map===null||W===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===or){if(K.isPointLight){Me("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new bn(s.x,s.y,{format:Qi,type:kn,minFilter:_n,magFilter:_n,generateMipmaps:!1}),$.map.texture.name=K.name+".shadowMap",$.map.depthTexture=new ri(s.x,s.y,oi),$.map.depthTexture.name=K.name+".shadowMapDepth",$.map.depthTexture.format=Ai,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=mn,$.map.depthTexture.magFilter=mn}else K.isPointLight?($.map=new vo(s.x),$.map.depthTexture=new Hr(s.x,zn)):($.map=new bn(s.x,s.y),$.map.depthTexture=new ri(s.x,s.y,zn)),$.map.depthTexture.name=K.name+".shadowMap",$.map.depthTexture.format=Ai,this.type===ms?($.map.depthTexture.compareFunction=ht?nh:eh,$.map.depthTexture.minFilter=_n,$.map.depthTexture.magFilter=_n):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=mn,$.map.depthTexture.magFilter=mn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let ct=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();K.isPointLight!==!0&&$.updateMatrices(K,y);let Tt=($.camera.layers.mask&4294967294)!==0?$.camera.layers:y.layers;for(let Ot=0;Ot<ct;Ot++){let qt=$.getCamera(Ot);if(K.isPointLight){let vt=$.camera,Lt=$.matrix,Gt=K.distance||vt.far;Gt!==vt.far&&(vt.far=Gt,vt.updateProjectionMatrix()),xo.setFromMatrixPosition(K.matrixWorld),vt.position.copy(xo),xh.copy(vt.position),xh.add(Cx[Ot]),vt.up.copy(Rx[Ot]),vt.lookAt(xh),vt.updateMatrixWorld(),Lt.makeTranslation(-xo.x,-xo.y,-xo.z),kf.multiplyMatrices(vt.projectionMatrix,vt.matrixWorldInverse),$._frustum.setFromProjectionMatrix(kf,vt.coordinateSystem,vt.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,Ot),i.clear();else{Ot===0&&(i.setRenderTarget($.map),i.clear());let vt=$.getViewport(Ot);o.set(r.x*vt.x,r.y*vt.y,r.x*vt.z,r.y*vt.w),N.viewport(o)}n=$.getFrustum(Ot),M(x,y,qt,K,Tt,this.type)}$.isPointLightShadow!==!0&&this.type===or&&v($,y),$.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(z,L,B)};function v(D,x){let y=t.update(_);u.defines.VSM_SAMPLES!==D.blurSamples&&(u.defines.VSM_SAMPLES=D.blurSamples,f.defines.VSM_SAMPLES=D.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),D.mapPass===null?D.mapPass=new bn(s.x,s.y,{format:Qi,type:kn}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),u.uniforms.shadow_pass.value=D.map.depthTexture,u.uniforms.resolution.value.set(D.map.width,D.map.height),u.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(x,null,y,u,_,null),f.uniforms.shadow_pass.value=D.mapPass.texture,f.uniforms.resolution.value.set(D.map.width,D.map.height),f.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(x,null,y,f,_,null)}function T(D,x,y,z){let L=null,B=y.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(B!==void 0)L=B;else if(L=y.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=L.uuid,W=x.uuid,U=c[N];U===void 0&&(U={},c[N]=U);let G=U[W];G===void 0&&(G=L.clone(),U[W]=G,x.addEventListener("dispose",R)),L=G}if(L.visible=x.visible,L.wireframe=x.wireframe,z===or?L.side=x.shadowSide!==null?x.shadowSide:x.side:L.side=x.shadowSide!==null?x.shadowSide:d[x.side],L.alphaMap=x.alphaMap,L.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,L.map=x.map,L.clipShadows=x.clipShadows,L.clippingPlanes=x.clippingPlanes,L.clipIntersection=x.clipIntersection,L.displacementMap=x.displacementMap,L.displacementScale=x.displacementScale,L.displacementBias=x.displacementBias,L.wireframeLinewidth=x.wireframeLinewidth,L.linewidth=x.linewidth,y.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let N=i.properties.get(L);N.light=y}return L}function M(D,x,y,z,L,B){if(D.visible===!1)return;if(D.layers.test(L)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&B===or)&&(!D.frustumCulled||D.intersectsFrustum(n))){D.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,D.matrixWorld);let U=t.update(D),G=D.material;if(Array.isArray(G)){let K=U.groups;for(let $=0,pt=K.length;$<pt;$++){let ht=K[$],ct=G[ht.materialIndex];if(ct&&ct.visible){let Tt=T(D,ct,z,B);D.onBeforeShadow(i,D,x,y,U,Tt,ht),i.renderBufferDirect(y,null,U,Tt,D,ht),D.onAfterShadow(i,D,x,y,U,Tt,ht)}}}else if(G.visible){let K=T(D,G,z,B);D.onBeforeShadow(i,D,x,y,U,K,null),i.renderBufferDirect(y,null,U,K,D,null),D.onAfterShadow(i,D,x,y,U,K,null)}}let W=D.children;for(let U=0,G=W.length;U<G;U++)M(W[U],x,y,z,L,B)}function R(D){D.target.removeEventListener("dispose",R);for(let y in c){let z=c[y],L=D.target.uuid;L in z&&(z[L].dispose(),delete z[L])}}}function Ix(i,t){function e(){let S=!1,H=new nn,q=null,Q=new nn(0,0,0,0);return{setMask:function(j){q!==j&&!S&&(i.colorMask(j,j,j,j),q=j)},setLocked:function(j){S=j},setClear:function(j,it,et,ft,Z){Z===!0&&(j*=ft,it*=ft,et*=ft),H.set(j,it,et,ft),Q.equals(H)===!1&&(i.clearColor(j,it,et,ft),Q.copy(H))},reset:function(){S=!1,q=null,Q.set(-1,0,0,0)}}}function n(){let S=!1,H=!1,q=null,Q=null,j=null;return{setReversed:function(it){if(H!==it){let et=t.get("EXT_clip_control");it?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),H=it;let ft=j;j=null,this.setClear(ft)}},getReversed:function(){return H},setTest:function(it){it?It(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(it){q!==it&&!S&&(i.depthMask(it),q=it)},setFunc:function(it){if(H&&(it=hf[it]),Q!==it){switch(it){case ha:i.depthFunc(i.NEVER);break;case ua:i.depthFunc(i.ALWAYS);break;case fa:i.depthFunc(i.LESS);break;case Hs:i.depthFunc(i.LEQUAL);break;case da:i.depthFunc(i.EQUAL);break;case pa:i.depthFunc(i.GEQUAL);break;case ma:i.depthFunc(i.GREATER);break;case ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=it}},setLocked:function(it){S=it},setClear:function(it){j!==it&&(j=it,H&&(it=1-it),i.clearDepth(it))},reset:function(){S=!1,q=null,Q=null,j=null,H=!1}}}function s(){let S=!1,H=null,q=null,Q=null,j=null,it=null,et=null,ft=null,Z=null;return{setTest:function(at){S||(at?It(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(at){H!==at&&!S&&(i.stencilMask(at),H=at)},setFunc:function(at,dt,wt){(q!==at||Q!==dt||j!==wt)&&(i.stencilFunc(at,dt,wt),q=at,Q=dt,j=wt)},setOp:function(at,dt,wt){(it!==at||et!==dt||ft!==wt)&&(i.stencilOp(at,dt,wt),it=at,et=dt,ft=wt)},setLocked:function(at){S=at},setClear:function(at){Z!==at&&(i.clearStencil(at),Z=at)},reset:function(){S=!1,H=null,q=null,Q=null,j=null,it=null,et=null,ft=null,Z=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],_=null,g=!1,p=null,v=null,T=null,M=null,R=null,D=null,x=null,y=new Ee(0,0,0),z=0,L=!1,B=null,N=null,W=null,U=null,G=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,pt=0,ht=i.getParameter(i.VERSION);ht.indexOf("WebGL")!==-1?(pt=parseFloat(/^WebGL (\d)/.exec(ht)[1]),$=pt>=1):ht.indexOf("OpenGL ES")!==-1&&(pt=parseFloat(/^OpenGL ES (\d)/.exec(ht)[1]),$=pt>=2);let ct=null,Tt={},Ot=i.getParameter(i.SCISSOR_BOX),qt=i.getParameter(i.VIEWPORT),vt=new nn().fromArray(Ot),Lt=new nn().fromArray(qt);function Gt(S,H,q,Q){let j=new Uint8Array(4),it=i.createTexture();i.bindTexture(S,it),i.texParameteri(S,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(S,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<q;et++)S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY?i.texImage3D(H,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,j):i.texImage2D(H+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,j);return it}let jt={};jt[i.TEXTURE_2D]=Gt(i.TEXTURE_2D,i.TEXTURE_2D,1),jt[i.TEXTURE_CUBE_MAP]=Gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),jt[i.TEXTURE_2D_ARRAY]=Gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),jt[i.TEXTURE_3D]=Gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),It(i.DEPTH_TEST),o.setFunc(Hs),st(!1),rt(Nc),It(i.CULL_FACE),Nt(gs);function It(S){h[S]!==!0&&(i.enable(S),h[S]=!0)}function Ct(S){h[S]!==!1&&(i.disable(S),h[S]=!1)}function pe(S,H){return u[S]!==H?(i.bindFramebuffer(S,H),u[S]=H,S===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=H),S===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=H),!0):!1}function Vt(S,H){let q=m,Q=!1;if(S){q=f.get(H),q===void 0&&(q=[],f.set(H,q));let j=S.textures;if(q.length!==j.length||q[0]!==i.COLOR_ATTACHMENT0){for(let it=0,et=j.length;it<et;it++)q[it]=i.COLOR_ATTACHMENT0+it;q.length=j.length,Q=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,Q=!0);Q&&i.drawBuffers(q)}function oe(S){return _!==S?(i.useProgram(S),_=S,!0):!1}let _e={[xs]:i.FUNC_ADD,[Lu]:i.FUNC_SUBTRACT,[Du]:i.FUNC_REVERSE_SUBTRACT};_e[Nu]=i.MIN,_e[Uu]=i.MAX;let Rt={[Fu]:i.ZERO,[Ou]:i.ONE,[Bu]:i.SRC_COLOR,[Oc]:i.SRC_ALPHA,[Wu]:i.SRC_ALPHA_SATURATE,[Vu]:i.DST_COLOR,[ku]:i.DST_ALPHA,[zu]:i.ONE_MINUS_SRC_COLOR,[Bc]:i.ONE_MINUS_SRC_ALPHA,[Hu]:i.ONE_MINUS_DST_COLOR,[Gu]:i.ONE_MINUS_DST_ALPHA,[Xu]:i.CONSTANT_COLOR,[qu]:i.ONE_MINUS_CONSTANT_COLOR,[Yu]:i.CONSTANT_ALPHA,[Zu]:i.ONE_MINUS_CONSTANT_ALPHA};function Nt(S,H,q,Q,j,it,et,ft,Z,at){if(S===gs){g===!0&&(Ct(i.BLEND),g=!1);return}if(g===!1&&(It(i.BLEND),g=!0),S!==Iu){if(S!==p||at!==L){if((v!==xs||R!==xs)&&(i.blendEquation(i.FUNC_ADD),v=xs,R=xs),at)switch(S){case ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ji:i.blendFunc(i.ONE,i.ONE);break;case Uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Te("WebGLState: Invalid blending: ",S);break}else switch(S){case ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uc:Te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fc:Te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Te("WebGLState: Invalid blending: ",S);break}T=null,M=null,D=null,x=null,y.set(0,0,0),z=0,p=S,L=at}return}j=j||H,it=it||q,et=et||Q,(H!==v||j!==R)&&(i.blendEquationSeparate(_e[H],_e[j]),v=H,R=j),(q!==T||Q!==M||it!==D||et!==x)&&(i.blendFuncSeparate(Rt[q],Rt[Q],Rt[it],Rt[et]),T=q,M=Q,D=it,x=et),(ft.equals(y)===!1||Z!==z)&&(i.blendColor(ft.r,ft.g,ft.b,Z),y.copy(ft),z=Z),p=S,L=!1}function A(S,H){S.side===ke?Ct(i.CULL_FACE):It(i.CULL_FACE);let q=S.side===vn;H&&(q=!q),st(q),S.blending===ar&&S.transparent===!1?Nt(gs):Nt(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),o.setFunc(S.depthFunc),o.setTest(S.depthTest),o.setMask(S.depthWrite),r.setMask(S.colorWrite);let Q=S.stencilWrite;a.setTest(Q),Q&&(a.setMask(S.stencilWriteMask),a.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),a.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),Mt(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?It(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(S){B!==S&&(S?i.frontFace(i.CW):i.frontFace(i.CCW),B=S)}function rt(S){S!==Cu?(It(i.CULL_FACE),S!==N&&(S===Nc?i.cullFace(i.BACK):S===Ru?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),N=S}function lt(S){S!==W&&($&&i.lineWidth(S),W=S)}function Mt(S,H,q){S?(It(i.POLYGON_OFFSET_FILL),(U!==H||G!==q)&&(U=H,G=q,o.getReversed()&&(H=-H,q=-q),i.polygonOffset(H,q))):Ct(i.POLYGON_OFFSET_FILL)}function Dt(S){S?It(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function kt(S){S===void 0&&(S=i.TEXTURE0+K-1),ct!==S&&(i.activeTexture(S),ct=S)}function ne(S,H,q){q===void 0&&(ct===null?q=i.TEXTURE0+K-1:q=ct);let Q=Tt[q];Q===void 0&&(Q={type:void 0,texture:void 0},Tt[q]=Q),(Q.type!==S||Q.texture!==H)&&(ct!==q&&(i.activeTexture(q),ct=q),i.bindTexture(S,H||jt[S]),Q.type=S,Q.texture=H)}function Y(){let S=Tt[ct];S!==void 0&&S.type!==void 0&&(i.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)}function ae(){try{i.compressedTexImage2D(...arguments)}catch(S){Te("WebGLState:",S)}}function Wt(){try{i.compressedTexImage3D(...arguments)}catch(S){Te("WebGLState:",S)}}function le(){try{i.texSubImage2D(...arguments)}catch(S){Te("WebGLState:",S)}}function Pt(){try{i.texSubImage3D(...arguments)}catch(S){Te("WebGLState:",S)}}function ce(){try{i.compressedTexSubImage2D(...arguments)}catch(S){Te("WebGLState:",S)}}function Jt(){try{i.compressedTexSubImage3D(...arguments)}catch(S){Te("WebGLState:",S)}}function he(){try{i.texStorage2D(...arguments)}catch(S){Te("WebGLState:",S)}}function F(){try{i.texStorage3D(...arguments)}catch(S){Te("WebGLState:",S)}}function b(){try{i.texImage2D(...arguments)}catch(S){Te("WebGLState:",S)}}function ut(){try{i.texImage3D(...arguments)}catch(S){Te("WebGLState:",S)}}function Ut(S){return d[S]!==void 0?d[S]:i.getParameter(S)}function O(S,H){d[S]!==H&&(i.pixelStorei(S,H),d[S]=H)}function X(S){vt.equals(S)===!1&&(i.scissor(S.x,S.y,S.z,S.w),vt.copy(S))}function P(S){Lt.equals(S)===!1&&(i.viewport(S.x,S.y,S.z,S.w),Lt.copy(S))}function C(S,H){let q=c.get(H);q===void 0&&(q=new WeakMap,c.set(H,q));let Q=q.get(S);Q===void 0&&(Q=i.getUniformBlockIndex(H,S.name),i.uniformBlockBinding(H,Q,Q),q.set(S,Q))}function k(S,H,q){let j=c.get(H).get(S);l[j]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,j,q),l[j]=q)}function V(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},ct=null,Tt={},u={},l={},f=new WeakMap,m=[],_=null,g=!1,p=null,v=null,T=null,M=null,R=null,D=null,x=null,y=new Ee(0,0,0),z=0,L=!1,B=null,N=null,W=null,U=null,G=null,vt.set(0,0,i.canvas.width,i.canvas.height),Lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:It,disable:Ct,bindFramebuffer:pe,drawBuffers:Vt,useProgram:oe,setBlending:Nt,setMaterial:A,setFlipSided:st,setCullFace:rt,setLineWidth:lt,setPolygonOffset:Mt,setScissorTest:Dt,activeTexture:kt,bindTexture:ne,unbindTexture:Y,compressedTexImage2D:ae,compressedTexImage3D:Wt,texImage2D:b,texImage3D:ut,pixelStorei:O,getParameter:Ut,updateUBOMapping:C,uniformBlockBinding:k,texStorage2D:he,texStorage3D:F,texSubImage2D:le,texSubImage3D:Pt,compressedTexSubImage2D:ce,compressedTexSubImage3D:Jt,scissor:X,viewport:P,reset:V}}function Lx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,_=new FinalizationRegistry(F=>m.delete(F)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(F,b){return g?new OffscreenCanvas(F,b):Xs("canvas")}function v(F,b,ut){let Ut=1,O=he(F);if((O.width>ut||O.height>ut)&&(Ut=ut/Math.max(O.width,O.height)),Ut<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let X=Math.floor(Ut*O.width),P=Math.floor(Ut*O.height);u===void 0&&(u=p(X,P));let C=b?p(X,P):u;return C.width=X,C.height=P,C.getContext("2d").drawImage(F,0,0,X,P),Me("WebGLRenderer: Texture has been resized from ("+O.width+"x"+O.height+") to ("+X+"x"+P+")."),C}else return"data"in F&&Me("WebGLRenderer: Image in DataTexture is too big ("+O.width+"x"+O.height+")."),F;return F}function T(F){return F.generateMipmaps}function M(F){i.generateMipmap(F)}function R(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function D(F,b,ut,Ut,O,X=!1){if(F!==null){if(i[F]!==void 0)return i[F];Me("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let P;Ut&&(P=t.get("EXT_texture_norm16"),P||Me("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let C=b;if(b===i.RED&&(ut===i.FLOAT&&(C=i.R32F),ut===i.HALF_FLOAT&&(C=i.R16F),ut===i.UNSIGNED_BYTE&&(C=i.R8),ut===i.UNSIGNED_SHORT&&P&&(C=P.R16_EXT),ut===i.SHORT&&P&&(C=P.R16_SNORM_EXT)),b===i.RED_INTEGER&&(ut===i.UNSIGNED_BYTE&&(C=i.R8UI),ut===i.UNSIGNED_SHORT&&(C=i.R16UI),ut===i.UNSIGNED_INT&&(C=i.R32UI),ut===i.BYTE&&(C=i.R8I),ut===i.SHORT&&(C=i.R16I),ut===i.INT&&(C=i.R32I)),b===i.RG&&(ut===i.FLOAT&&(C=i.RG32F),ut===i.HALF_FLOAT&&(C=i.RG16F),ut===i.UNSIGNED_BYTE&&(C=i.RG8),ut===i.UNSIGNED_SHORT&&P&&(C=P.RG16_EXT),ut===i.SHORT&&P&&(C=P.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(ut===i.UNSIGNED_BYTE&&(C=i.RG8UI),ut===i.UNSIGNED_SHORT&&(C=i.RG16UI),ut===i.UNSIGNED_INT&&(C=i.RG32UI),ut===i.BYTE&&(C=i.RG8I),ut===i.SHORT&&(C=i.RG16I),ut===i.INT&&(C=i.RG32I)),b===i.RGB_INTEGER&&(ut===i.UNSIGNED_BYTE&&(C=i.RGB8UI),ut===i.UNSIGNED_SHORT&&(C=i.RGB16UI),ut===i.UNSIGNED_INT&&(C=i.RGB32UI),ut===i.BYTE&&(C=i.RGB8I),ut===i.SHORT&&(C=i.RGB16I),ut===i.INT&&(C=i.RGB32I)),b===i.RGBA_INTEGER&&(ut===i.UNSIGNED_BYTE&&(C=i.RGBA8UI),ut===i.UNSIGNED_SHORT&&(C=i.RGBA16UI),ut===i.UNSIGNED_INT&&(C=i.RGBA32UI),ut===i.BYTE&&(C=i.RGBA8I),ut===i.SHORT&&(C=i.RGBA16I),ut===i.INT&&(C=i.RGBA32I)),b===i.RGB&&(ut===i.UNSIGNED_SHORT&&P&&(C=P.RGB16_EXT),ut===i.SHORT&&P&&(C=P.RGB16_SNORM_EXT),ut===i.UNSIGNED_INT_5_9_9_9_REV&&(C=i.RGB9_E5),ut===i.UNSIGNED_INT_10F_11F_11F_REV&&(C=i.R11F_G11F_B10F)),b===i.RGBA){let k=X?Dr:Oe.getTransfer(O);ut===i.FLOAT&&(C=i.RGBA32F),ut===i.HALF_FLOAT&&(C=i.RGBA16F),ut===i.UNSIGNED_BYTE&&(C=k===Xe?i.SRGB8_ALPHA8:i.RGBA8),ut===i.UNSIGNED_SHORT&&P&&(C=P.RGBA16_EXT),ut===i.SHORT&&P&&(C=P.RGBA16_SNORM_EXT),ut===i.UNSIGNED_SHORT_4_4_4_4&&(C=i.RGBA4),ut===i.UNSIGNED_SHORT_5_5_5_1&&(C=i.RGB5_A1)}return(C===i.R16F||C===i.R32F||C===i.RG16F||C===i.RG32F||C===i.RGBA16F||C===i.RGBA32F)&&t.get("EXT_color_buffer_float"),C}function x(F,b){let ut;return F?b===null||b===zn||b===vs?ut=i.DEPTH24_STENCIL8:b===oi?ut=i.DEPTH32F_STENCIL8:b===cr&&(ut=i.DEPTH24_STENCIL8,Me("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===zn||b===vs?ut=i.DEPTH_COMPONENT24:b===oi?ut=i.DEPTH_COMPONENT32F:b===cr&&(ut=i.DEPTH_COMPONENT16),ut}function y(F,b){return T(F)===!0||F.isFramebufferTexture&&F.minFilter!==mn&&F.minFilter!==_n?Math.log2(Math.max(b.width,b.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?b.mipmaps.length:1}function z(F){let b=new WeakRef(F);n.get(F).__ref=b,m.add(b),_.register(F,b,b)}function L(F){let b=n.get(F).__ref;b!==void 0&&(m.delete(b),_.unregister(b))}function B(F){W(F.target)}function N(F){U(F.target)}function W(F){F.removeEventListener("dispose",B),L(F),K(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&d.delete(F)}function U(F){F.removeEventListener("dispose",N),L(F),pt(F)}function G(){for(let F of m){let b=F.deref();b!==void 0&&(b.isRenderTarget===!0?U(b):W(b))}m.clear(),d.clear()}function K(F){let b=n.get(F);if(b.__webglInit===void 0)return;let ut=F.source,Ut=f.get(ut);if(Ut){let O=Ut[b.__cacheKey];O.usedTimes--,O.usedTimes===0&&$(F),Object.keys(Ut).length===0&&f.delete(ut)}n.remove(F)}function $(F){let b=n.get(F);i.deleteTexture(b.__webglTexture);let ut=F.source,Ut=f.get(ut);delete Ut[b.__cacheKey],o.memory.textures--}function pt(F){let b=n.get(F);b.__depthDisposeCallback&&b.__depthDisposeCallback();let ut=F.depthTexture;if(ut&&ut.renderTarget===F&&W(ut),F.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(b.__webglFramebuffer[O]))for(let X=0;X<b.__webglFramebuffer[O].length;X++)i.deleteFramebuffer(b.__webglFramebuffer[O][X]);else i.deleteFramebuffer(b.__webglFramebuffer[O]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[O])}else{if(Array.isArray(b.__webglFramebuffer))for(let O=0;O<b.__webglFramebuffer.length;O++)i.deleteFramebuffer(b.__webglFramebuffer[O]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let O=0;O<b.__webglColorRenderbuffer.length;O++)b.__webglColorRenderbuffer[O]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[O]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Ut=F.textures;for(let O=0,X=Ut.length;O<X;O++){let P=n.get(Ut[O]);P.__webglTexture&&(i.deleteTexture(P.__webglTexture),o.memory.textures--),n.remove(Ut[O])}n.remove(F)}let ht=0;function ct(){ht=0}function Tt(){return ht}function Ot(F){ht=F}function qt(){let F=ht;return F>=s.maxTextures&&Me("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),ht+=1,F}function vt(F){let b=[];return b.push(F.wrapS),b.push(F.wrapT),b.push(F.wrapR||0),b.push(F.magFilter),b.push(F.minFilter),b.push(F.anisotropy),b.push(F.internalFormat),b.push(F.format),b.push(F.type),b.push(F.generateMipmaps),b.push(F.mipmapsAutoUpdate),b.push(F.premultiplyAlpha),b.push(F.flipY),b.push(F.unpackAlignment),b.push(F.colorSpace),b.join()}function Lt(F,b){let ut=n.get(F);if(F.isVideoTexture&&ce(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&ut.__version!==F.version){let Ut=F.image;if(Ut===null)Me("WebGLRenderer: Texture marked for update but no image data found.");else if(Ut.complete===!1)Me("WebGLRenderer: Texture marked for update but image is incomplete");else{A(ut,F,b);return}}else F.isExternalTexture&&(ut.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ut.__webglTexture,i.TEXTURE0+b)}function Gt(F,b){let ut=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ut.__version!==F.version){A(ut,F,b);return}else F.isExternalTexture&&(ut.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ut.__webglTexture,i.TEXTURE0+b)}function jt(F,b){let ut=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ut.__version!==F.version){A(ut,F,b);return}e.bindTexture(i.TEXTURE_3D,ut.__webglTexture,i.TEXTURE0+b)}function It(F,b){let ut=n.get(F);if(F.version>0&&ut.__version!==F.version){st(ut,F,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture,i.TEXTURE0+b)}let Ct={[hi]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[Xi]:i.MIRRORED_REPEAT},pe={[mn]:i.NEAREST,[$u]:i.NEAREST_MIPMAP_NEAREST,[co]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Ja]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},Vt={[ef]:i.NEVER,[ih]:i.ALWAYS,[nf]:i.LESS,[eh]:i.LEQUAL,[sf]:i.EQUAL,[nh]:i.GEQUAL,[rf]:i.GREATER,[of]:i.NOTEQUAL};function oe(F,b){if(b.type===oi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===_n||b.magFilter===Ja||b.magFilter===co||b.magFilter===Ii||b.minFilter===_n||b.minFilter===Ja||b.minFilter===co||b.minFilter===Ii)&&Me("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,Ct[b.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Ct[b.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Ct[b.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,pe[b.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,pe[b.minFilter]),b.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,Vt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===mn||b.minFilter!==co&&b.minFilter!==Ii||b.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function _e(F,b){let ut=!1;F.__webglInit===void 0&&(F.__webglInit=!0,b.addEventListener("dispose",B),z(b));let Ut=b.source,O=f.get(Ut);O===void 0&&(O={},f.set(Ut,O));let X=vt(b);if(X!==F.__cacheKey){O[X]===void 0&&(O[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ut=!0),O[X].usedTimes++;let P=O[F.__cacheKey];P!==void 0&&(O[F.__cacheKey].usedTimes--,P.usedTimes===0&&$(b)),F.__cacheKey=X,F.__webglTexture=O[X].texture}return ut}function Rt(F,b,ut){return Math.floor(Math.floor(F/ut)/b)}function Nt(F,b,ut,Ut){let X=F.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,ut,Ut,b.data);else{X.sort((S,H)=>S.start-H.start);let P=0;for(let S=1;S<X.length;S++){let H=X[P],q=X[S],Q=H.start+H.count,j=Rt(q.start,b.width,4),it=Rt(H.start,b.width,4);q.start<=Q+1&&j===it&&Rt(q.start+q.count-1,b.width,4)===j?H.count=Math.max(H.count,q.start+q.count-H.start):(++P,X[P]=q)}X.length=P+1;let C=e.getParameter(i.UNPACK_ROW_LENGTH),k=e.getParameter(i.UNPACK_SKIP_PIXELS),V=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let S=0,H=X.length;S<H;S++){let q=X[S],Q=Math.floor(q.start/4),j=Math.ceil(q.count/4),it=Q%b.width,et=Math.floor(Q/b.width),ft=j,Z=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,et),e.texSubImage2D(i.TEXTURE_2D,0,it,et,ft,Z,ut,Ut,b.data)}F.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,C),e.pixelStorei(i.UNPACK_SKIP_PIXELS,k),e.pixelStorei(i.UNPACK_SKIP_ROWS,V)}}function A(F,b,ut){let Ut=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Ut=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Ut=i.TEXTURE_3D);let O=_e(F,b),X=b.source;e.bindTexture(Ut,F.__webglTexture,i.TEXTURE0+ut);let P=n.get(X);if(X.version!==P.__version||O===!0){if(e.activeTexture(i.TEXTURE0+ut),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Z=Oe.getPrimaries(Oe.workingColorSpace),at=b.colorSpace===En?null:Oe.getPrimaries(b.colorSpace),dt=b.colorSpace===En||Z===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let k=v(b.image,!1,s.maxTextureSize);k=Jt(b,k);let V=r.convert(b.format,b.colorSpace),S=r.convert(b.type),H=D(b.internalFormat,V,S,b.normalized,b.colorSpace,b.isVideoTexture);oe(Ut,b);let q,Q=b.mipmaps,j=b.isVideoTexture!==!0,it=P.__version===void 0||O===!0,et=X.dataReady,ft=y(b,k);if(b.isDepthTexture)H=x(b.format===Li,b.type),it&&(j?e.texStorage2D(i.TEXTURE_2D,1,H,k.width,k.height):e.texImage2D(i.TEXTURE_2D,0,H,k.width,k.height,0,V,S,null));else if(b.isDataTexture)if(Q.length>0){j&&it&&e.texStorage2D(i.TEXTURE_2D,ft,H,Q[0].width,Q[0].height);for(let Z=0,at=Q.length;Z<at;Z++)q=Q[Z],j?et&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,q.width,q.height,V,S,q.data):e.texImage2D(i.TEXTURE_2D,Z,H,q.width,q.height,0,V,S,q.data);b.generateMipmaps=!1}else j?(it&&e.texStorage2D(i.TEXTURE_2D,ft,H,k.width,k.height),et&&Nt(b,k,V,S)):e.texImage2D(i.TEXTURE_2D,0,H,k.width,k.height,0,V,S,k.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){j&&it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,H,Q[0].width,Q[0].height,k.depth);for(let Z=0,at=Q.length;Z<at;Z++)if(q=Q[Z],b.format!==ai)if(V!==null)if(j){if(et)if(b.layerUpdates.size>0){let dt=mh(q.width,q.height,b.format,b.type);for(let wt of b.layerUpdates){let Kt=q.data.subarray(wt*dt/q.data.BYTES_PER_ELEMENT,(wt+1)*dt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,wt,q.width,q.height,1,V,Kt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,q.width,q.height,k.depth,V,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,H,q.width,q.height,k.depth,0,q.data,0,0);else Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,q.width,q.height,k.depth,V,S,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,H,q.width,q.height,k.depth,0,V,S,q.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{j&&it&&e.texStorage2D(i.TEXTURE_2D,ft,H,Q[0].width,Q[0].height);for(let Z=0,at=Q.length;Z<at;Z++)q=Q[Z],b.format!==ai?V!==null?j?et&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,q.width,q.height,V,q.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,H,q.width,q.height,0,q.data):Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?et&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,q.width,q.height,V,S,q.data):e.texImage2D(i.TEXTURE_2D,Z,H,q.width,q.height,0,V,S,q.data)}else if(b.isDataArrayTexture)if(j){if(it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,H,k.width,k.height,k.depth),et)if(b.layerUpdates.size>0){let Z=mh(k.width,k.height,b.format,b.type);for(let at of b.layerUpdates){let dt=k.data.subarray(at*Z/k.data.BYTES_PER_ELEMENT,(at+1)*Z/k.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,k.width,k.height,1,V,S,dt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,V,S,k.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,H,k.width,k.height,k.depth,0,V,S,k.data);else if(b.isData3DTexture)j?(it&&e.texStorage3D(i.TEXTURE_3D,ft,H,k.width,k.height,k.depth),et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,V,S,k.data)):e.texImage3D(i.TEXTURE_3D,0,H,k.width,k.height,k.depth,0,V,S,k.data);else if(b.isFramebufferTexture){if(it)if(j)e.texStorage2D(i.TEXTURE_2D,ft,H,k.width,k.height);else{let Z=k.width,at=k.height;for(let dt=0;dt<ft;dt++)e.texImage2D(i.TEXTURE_2D,dt,H,Z,at,0,V,S,null),Z>>=1,at>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let Z=i.canvas;if(Z.hasAttribute("layoutsubtree")||Z.setAttribute("layoutsubtree","true"),k.parentNode!==Z){Z.appendChild(k),d.add(b),Z.onpaint=at=>{let dt=at.changedElements;for(let wt of d)dt.includes(wt.image)&&(wt.needsUpdate=!0)},Z.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,k);else{let dt=i.RGBA,wt=i.RGBA,Kt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,dt,wt,Kt,k)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Q.length>0){if(j&&it){let Z=he(Q[0]);e.texStorage2D(i.TEXTURE_2D,ft,H,Z.width,Z.height)}for(let Z=0,at=Q.length;Z<at;Z++)q=Q[Z],j?et&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,V,S,q):e.texImage2D(i.TEXTURE_2D,Z,H,V,S,q);b.generateMipmaps=!1}else if(j){if(it){let Z=he(k);e.texStorage2D(i.TEXTURE_2D,ft,H,Z.width,Z.height)}et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,V,S,k)}else e.texImage2D(i.TEXTURE_2D,0,H,V,S,k);T(b)&&b.mipmapsAutoUpdate===!0&&M(Ut),P.__version=X.version,b.onUpdate&&b.onUpdate(b)}F.__version=b.version}function st(F,b,ut){if(b.image.length!==6)return;let Ut=_e(F,b),O=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+ut);let X=n.get(O);if(O.version!==X.__version||Ut===!0){e.activeTexture(i.TEXTURE0+ut);let P=Oe.getPrimaries(Oe.workingColorSpace),C=b.colorSpace===En?null:Oe.getPrimaries(b.colorSpace),k=b.colorSpace===En||P===C?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);let V=b.isCompressedTexture||b.image[0].isCompressedTexture,S=b.image[0]&&b.image[0].isDataTexture,H=[];for(let wt=0;wt<6;wt++)!V&&!S?H[wt]=v(b.image[wt],!0,s.maxCubemapSize):H[wt]=S?b.image[wt].image:b.image[wt],H[wt]=Jt(b,H[wt]);let q=H[0],Q=r.convert(b.format,b.colorSpace),j=r.convert(b.type),it=D(b.internalFormat,Q,j,b.normalized,b.colorSpace),et=b.isVideoTexture!==!0,ft=X.__version===void 0||Ut===!0,Z=O.dataReady,at=y(b,q);oe(i.TEXTURE_CUBE_MAP,b);let dt;if(b.isDepthTexture){if(it=x(b.format===Li,b.type),ft)if(et)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,it,q.width,q.height);else for(let wt=0;wt<6;wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,it,q.width,q.height,0,Q,j,null)}else if(V){et&&ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,at,it,q.width,q.height);for(let wt=0;wt<6;wt++){dt=H[wt].mipmaps;for(let Kt=0;Kt<dt.length;Kt++){let ue=dt[Kt];b.format!==ai?Q!==null?et?Z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Kt,0,0,ue.width,ue.height,Q,ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Kt,it,ue.width,ue.height,0,ue.data):Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Kt,0,0,ue.width,ue.height,Q,j,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Kt,it,ue.width,ue.height,0,Q,j,ue.data)}}}else{if(dt=b.mipmaps,et&&ft){dt.length>0&&at++;let wt=he(H[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,at,it,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(S){et?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,H[wt].width,H[wt].height,Q,j,H[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,it,H[wt].width,H[wt].height,0,Q,j,H[wt].data);for(let Kt=0;Kt<dt.length;Kt++){let me=dt[Kt].image[wt].image;et?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Kt+1,0,0,me.width,me.height,Q,j,me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Kt+1,it,me.width,me.height,0,Q,j,me.data)}}else{et?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Q,j,H[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,it,Q,j,H[wt]);for(let Kt=0;Kt<dt.length;Kt++){let ue=dt[Kt];et?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Kt+1,0,0,Q,j,ue.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Kt+1,it,Q,j,ue.image[wt])}}}T(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),X.__version=O.version,b.onUpdate&&b.onUpdate(b)}F.__version=b.version}function rt(F,b,ut,Ut,O,X){let P=r.convert(ut.format,ut.colorSpace),C=r.convert(ut.type),k=D(ut.internalFormat,P,C,ut.normalized,ut.colorSpace),V=n.get(b),S=n.get(ut);if(S.__renderTarget=b,!V.__hasExternalTextures){let H=Math.max(1,b.width>>X),q=Math.max(1,b.height>>X);O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?e.texImage3D(O,X,k,H,q,b.depth,0,P,C,null):e.texImage2D(O,X,k,H,q,0,P,C,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),Pt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ut,O,S.__webglTexture,0,le(b)):(O===i.TEXTURE_2D||O>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ut,O,S.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(F,b,ut){if(i.bindRenderbuffer(i.RENDERBUFFER,F),b.depthBuffer){let Ut=b.depthTexture,O=Ut&&Ut.isDepthTexture?Ut.type:null,X=x(b.stencilBuffer,O),P=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Pt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(b),X,b.width,b.height):ut?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(b),X,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,X,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,P,i.RENDERBUFFER,F)}else{let Ut=b.textures;for(let O=0;O<Ut.length;O++){let X=Ut[O],P=r.convert(X.format,X.colorSpace),C=r.convert(X.type),k=D(X.internalFormat,P,C,X.normalized,X.colorSpace);Pt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(b),k,b.width,b.height):ut?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(b),k,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,k,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(F,b,ut){let Ut=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let O=n.get(b.depthTexture);O.__renderTarget=b;let X=Ut?b.depthTexture.image[0]:b.depthTexture.image;(!O.__webglTexture||X.width!==b.width||X.height!==b.height)&&(X.width=b.width,X.height=b.height,b.depthTexture.needsUpdate=!0),Ut?It(b.depthTexture,0):Lt(b.depthTexture,0);let P=O.__webglTexture,C=le(b),k=Ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+ut:i.TEXTURE_2D,V=b.depthTexture.format===Li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ai)Pt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,k,P,0,C):i.framebufferTexture2D(i.FRAMEBUFFER,V,k,P,0);else if(b.depthTexture.format===Li)Pt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,k,P,0,C):i.framebufferTexture2D(i.FRAMEBUFFER,V,k,P,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Dt(F){let b=n.get(F),ut=F.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==F.depthTexture){let Ut=F.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Ut){let O=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Ut.removeEventListener("dispose",O)};Ut.addEventListener("dispose",O),b.__depthDisposeCallback=O}b.__boundDepthTexture=Ut}if(F.depthTexture&&!b.__autoAllocateDepthBuffer)if(ut)for(let Ut=0;Ut<6;Ut++)Mt(b.__webglFramebuffer[Ut],F,Ut);else F.texture.mipmaps.length>0?Mt(b.__webglFramebuffer[0],F,0):Mt(b.__webglFramebuffer,F,0);else if(ut){b.__webglDepthbuffer=[];for(let Ut=0;Ut<6;Ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Ut]),b.__webglDepthbuffer[Ut]===void 0)b.__webglDepthbuffer[Ut]=i.createRenderbuffer(),lt(b.__webglDepthbuffer[Ut],F,!1);else{let O=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer[Ut];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,X)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),lt(b.__webglDepthbuffer,F,!1);else{let O=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,X)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(F,b,ut){let Ut=n.get(F);b!==void 0&&rt(Ut.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ut!==void 0&&Dt(F)}function ne(F){let b=F.texture,ut=n.get(F),Ut=n.get(b);F.addEventListener("dispose",N),z(F);let O=F.textures,X=F.isWebGLCubeRenderTarget===!0,P=O.length>1;if(P||(Ut.__webglTexture===void 0&&(Ut.__webglTexture=i.createTexture()),Ut.__version=b.version,o.memory.textures++),X){ut.__webglFramebuffer=[];for(let C=0;C<6;C++)if(b.mipmaps.length>0){ut.__webglFramebuffer[C]=[];for(let k=0;k<b.mipmaps.length;k++)ut.__webglFramebuffer[C][k]=i.createFramebuffer()}else ut.__webglFramebuffer[C]=i.createFramebuffer()}else{if(b.mipmaps.length>0){ut.__webglFramebuffer=[];for(let C=0;C<b.mipmaps.length;C++)ut.__webglFramebuffer[C]=i.createFramebuffer()}else ut.__webglFramebuffer=i.createFramebuffer();if(P)for(let C=0,k=O.length;C<k;C++){let V=n.get(O[C]);V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&Pt(F)===!1){ut.__webglMultisampledFramebuffer=i.createFramebuffer(),ut.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer);for(let C=0;C<O.length;C++){let k=O[C];ut.__webglColorRenderbuffer[C]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ut.__webglColorRenderbuffer[C]);let V=r.convert(k.format,k.colorSpace),S=r.convert(k.type),H=D(k.internalFormat,V,S,k.normalized,k.colorSpace,F.isXRRenderTarget===!0),q=le(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,H,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+C,i.RENDERBUFFER,ut.__webglColorRenderbuffer[C])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(ut.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(ut.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,Ut.__webglTexture),oe(i.TEXTURE_CUBE_MAP,b);for(let C=0;C<6;C++)if(b.mipmaps.length>0)for(let k=0;k<b.mipmaps.length;k++)rt(ut.__webglFramebuffer[C][k],F,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+C,k);else rt(ut.__webglFramebuffer[C],F,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+C,0);T(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(P){for(let C=0,k=O.length;C<k;C++){let V=O[C],S=n.get(V),H=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(H=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(H,S.__webglTexture),oe(H,V),rt(ut.__webglFramebuffer,F,V,i.COLOR_ATTACHMENT0+C,H,0),T(V)&&M(H)}e.unbindTexture()}else{let C=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(C=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,Ut.__webglTexture),oe(C,b),b.mipmaps.length>0)for(let k=0;k<b.mipmaps.length;k++)rt(ut.__webglFramebuffer[k],F,b,i.COLOR_ATTACHMENT0,C,k);else rt(ut.__webglFramebuffer,F,b,i.COLOR_ATTACHMENT0,C,0);T(b)?M(C):b.mipmaps.length>0&&i.texParameteri(C,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&Dt(F)}function Y(F){let b=F.textures;for(let ut=0,Ut=b.length;ut<Ut;ut++){let O=b[ut];if(T(O)&&O.mipmapsAutoUpdate===!0){let X=R(F),P=n.get(O).__webglTexture;e.bindTexture(X,P),M(X),e.unbindTexture()}}}let ae=[];function Wt(F){if(F.samples>0){if(Pt(F)===!1){let b=F.textures,ut=F.width,Ut=F.height,O=i.COLOR_BUFFER_BIT,X=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,P=n.get(F),C=b.length>1;if(C)for(let V=0;V<b.length;V++)e.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,P.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,P.__webglFramebuffer);for(let V=0;V<b.length;V++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(O|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(O|=i.STENCIL_BUFFER_BIT)),C){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,P.__webglColorRenderbuffer[V]);let S=n.get(b[V]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,S,0)}i.blitFramebuffer(0,0,ut,Ut,0,0,ut,Ut,O,i.NEAREST),l===!0&&(ae.length=0,ae.push(i.COLOR_ATTACHMENT0+V),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&ae.push(X),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),C)for(let V=0;V<b.length;V++){e.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,P.__webglColorRenderbuffer[V]);let S=n.get(b[V]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.TEXTURE_2D,S,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,P.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let b=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function le(F){return Math.min(s.maxSamples,F.samples)}function Pt(F){let b=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ce(F){let b=o.render.frame;h.get(F)!==b&&(h.set(F,b),F.update())}function Jt(F,b){let ut=F.colorSpace,Ut=F.format,O=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ut!==Lr&&ut!==En&&(Oe.getTransfer(ut)===Xe?(Ut!==ai||O!==An)&&Me("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Te("WebGLTextures: Unsupported texture color space:",ut)),b}function he(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=qt,this.resetTextureUnits=ct,this.getTextureUnits=Tt,this.setTextureUnits=Ot,this.setTexture2D=Lt,this.setTexture2DArray=Gt,this.setTexture3D=jt,this.setTextureCube=It,this.rebindTextures=kt,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=Pt,this.dispose=G}function Dx(i,t){function e(n,s=En){let r,o=Oe.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===$a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$c)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zc)return i.BYTE;if(n===Jc)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===Ka)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===jc)return i.ALPHA;if(n===Qc)return i.RGB;if(n===ai)return i.RGBA;if(n===Ai)return i.DEPTH_COMPONENT;if(n===Li)return i.DEPTH_STENCIL;if(n===th)return i.RED;if(n===Qa)return i.RED_INTEGER;if(n===Qi)return i.RG;if(n===tl)return i.RG_INTEGER;if(n===el)return i.RGBA_INTEGER;if(n===ho||n===uo||n===fo||n===po)if(o===Xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nl||n===il||n===sl||n===rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ol||n===al||n===ll||n===cl||n===hl||n===mo||n===ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ol||n===al)return o===Xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ll)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===cl)return r.COMPRESSED_R11_EAC;if(n===hl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===mo)return r.COMPRESSED_RG11_EAC;if(n===ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===_l||n===vl||n===yl||n===Ml||n===Sl||n===bl||n===Tl||n===wl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fl)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dl)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pl)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ml)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gl)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xl)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_l)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vl)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ml)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sl)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bl)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tl)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wl)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Al||n===El||n===Cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Al)return o===Xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===El)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rl||n===Pl||n===go||n===Il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Nx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ux=`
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

}`,Th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Wr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new an({vertexShader:Nx,fragmentShader:Ux,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ye(new ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wh=class extends ui{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,_=typeof XRWebGLBinding<"u",g=new Th,p={},v=e.getContextAttributes(),T=null,M=null,R=[],D=[],x=new Ft,y=null,z=null,L=new xn;L.viewport=new nn;let B=new xn;B.viewport=new nn;let N=[L,B],W=new qa,U=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(vt){let Lt=R[vt];return Lt===void 0&&(Lt=new Js,R[vt]=Lt),Lt.getTargetRaySpace()},this.getControllerGrip=function(vt){let Lt=R[vt];return Lt===void 0&&(Lt=new Js,R[vt]=Lt),Lt.getGripSpace()},this.getHand=function(vt){let Lt=R[vt];return Lt===void 0&&(Lt=new Js,R[vt]=Lt),Lt.getHandSpace()};function K(vt){let Lt=D.indexOf(vt.inputSource);if(Lt===-1)return;let Gt=R[Lt];Gt!==void 0&&(Gt.update(vt.inputSource,vt.frame,c||o),Gt.dispatchEvent({type:vt.type,data:vt.inputSource}))}function $(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",pt);for(let vt=0;vt<R.length;vt++){let Lt=D[vt];Lt!==null&&(D[vt]=null,R[vt].disconnect(Lt))}U=null,G=null,g.reset();for(let vt in p)delete p[vt];if(t.setRenderTarget(T),f=null,u=null,d=null,s=null,M=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),z!==null){let vt=z.camera;vt.fov=z.fov,vt.zoom=z.zoom,vt.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(vt){r=vt,n.isPresenting===!0&&Me("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(vt){a=vt,n.isPresenting===!0&&Me("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(vt){c=vt},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(vt){if(s=vt,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",$),s.addEventListener("inputsourceschange",pt),v.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Gt=null,jt=null,It=null;v.depth&&(It=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Gt=v.stencil?Li:Ai,jt=v.stencil?vs:zn);let Ct={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ct),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new bn(u.textureWidth,u.textureHeight,{format:ai,type:An,depthTexture:new ri(u.textureWidth,u.textureHeight,jt,void 0,void 0,void 0,void 0,void 0,void 0,Gt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Gt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Gt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new bn(f.framebufferWidth,f.framebufferHeight,{format:ai,type:An,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function pt(vt){for(let Lt=0;Lt<vt.removed.length;Lt++){let Gt=vt.removed[Lt],jt=D.indexOf(Gt);jt>=0&&(D[jt]=null,R[jt].disconnect(Gt))}for(let Lt=0;Lt<vt.added.length;Lt++){let Gt=vt.added[Lt],jt=D.indexOf(Gt);if(jt===-1){for(let Ct=0;Ct<R.length;Ct++)if(Ct>=D.length){D.push(Gt),jt=Ct;break}else if(D[Ct]===null){D[Ct]=Gt,jt=Ct;break}if(jt===-1)break}let It=R[jt];It&&It.connect(Gt)}}function ht(vt,Lt){Lt===null?vt.matrixWorld.copy(vt.matrix):vt.matrixWorld.multiplyMatrices(Lt.matrixWorld,vt.matrix),vt.matrixWorldInverse.copy(vt.matrixWorld).invert()}this.updateCamera=function(vt){if(s===null)return;let Lt=vt.near,Gt=vt.far;g.texture!==null&&(g.depthNear>0&&(Lt=g.depthNear),g.depthFar>0&&(Gt=g.depthFar)),W.near=B.near=L.near=Lt,W.far=B.far=L.far=Gt,(U!==W.near||G!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),U=W.near,G=W.far),W.layers.mask=vt.layers.mask|6,L.layers.mask=W.layers.mask&-5,B.layers.mask=W.layers.mask&-3;let jt=vt.parent,It=W.cameras;ht(W,jt);for(let Ct=0;Ct<It.length;Ct++)ht(It[Ct],jt);W.projectionMatrix.copy(L.projectionMatrix),W.projectionMatrixInverse.copy(L.projectionMatrixInverse),z===null&&vt.isPerspectiveCamera&&(z={camera:vt,fov:vt.fov,zoom:vt.zoom}),ct(vt,W,jt)};function ct(vt,Lt,Gt){Gt===null?vt.matrix.copy(Lt.matrixWorld):(vt.matrix.copy(Gt.matrixWorld),vt.matrix.invert(),vt.matrix.multiply(Lt.matrixWorld)),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.updateMatrixWorld(!0),vt.projectionMatrix.copy(Lt.projectionMatrix),vt.projectionMatrixInverse.copy(Lt.projectionMatrixInverse),vt.isPerspectiveCamera&&(vt.fov=us*2*Math.atan(1/vt.projectionMatrix.elements[5]),vt.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(vt){l=vt,u!==null&&(u.fixedFoveation=vt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=vt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(W)},this.getCameraTexture=function(vt){return p[vt]};let Tt=null;function Ot(vt,Lt){if(h=Lt.getViewerPose(c||o),m=Lt,h!==null){let Gt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let jt=!1;Gt.length!==W.cameras.length&&(W.cameras.length=0,jt=!0);for(let Vt=0;Vt<Gt.length;Vt++){let oe=Gt[Vt],_e=null;if(f!==null)_e=f.getViewport(oe);else{let Nt=d.getViewSubImage(u,oe);_e=Nt.viewport,Vt===0&&(t.setRenderTargetTextures(M,Nt.colorTexture,Nt.depthStencilTexture),t.setRenderTarget(M))}let Rt=N[Vt];Rt===void 0&&(Rt=new xn,Rt.layers.enable(Vt),Rt.viewport=new nn,N[Vt]=Rt),Rt.matrix.fromArray(oe.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(oe.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(_e.x,_e.y,_e.width,_e.height),Vt===0&&(W.matrix.copy(Rt.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),jt===!0&&W.cameras.push(Rt)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Vt=d.getDepthInformation(Gt[0]);Vt&&Vt.isValid&&Vt.texture&&g.init(Vt,s.renderState)}if(It&&It.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let Vt=0;Vt<Gt.length;Vt++){let oe=Gt[Vt].camera;if(oe){let _e=p[oe];_e||(_e=new Wr,p[oe]=_e);let Rt=d.getCameraImage(oe);_e.sourceTexture=Rt}}}}for(let Gt=0;Gt<R.length;Gt++){let jt=D[Gt],It=R[Gt];jt!==null&&It!==void 0&&It.update(jt,Lt,c||o)}Tt&&Tt(vt,Lt),Lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Lt}),m=null}let qt=new Gf;qt.setAnimationLoop(Ot),this.setAnimationLoop=function(vt){Tt=vt},this.dispose=function(){}}},Fx=new Ue,$f=new Pe;$f.set(-1,0,0,0,1,0,0,0,1);function Ox(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,fh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,T,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,v,T):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===vn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===vn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=t.get(p),T=v.envMap,M=v.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply($f),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,T){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=T*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===vn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Bx(i,t,e,n){let s={},r={};function o(v,T){let M=T.program;n.uniformBlockBinding(v,M,s[v.id])}function a(v,T){let M=s[v.id];M===void 0&&(m(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",g));let R=T.program;n.updateUBOMapping(v,R);let D=t.render.frame;r[v.id]!==D&&(c(v),r[v.id]=D)}function l(v){let T=i.createBuffer(),M=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,M,R),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],M=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let D=0,x=M.length;D<x;D++){let y=M[D];if(Array.isArray(y))for(let z=0,L=y.length;z<L;z++)h(y[z],D,z,R);else h(y,D,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,T,M,R){if(u(v,T,M,R)===!0){let D=v.__offset,x=v.value;if(Array.isArray(x)){let y=0;for(let z=0;z<x.length;z++){let L=x[z],B=_(L,!0);d(L,v.__data,y),y+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,D,v.__data)}}function d(v,T,M){typeof v=="number"||typeof v=="boolean"?T[M]=v:v.isMatrix3?(T[M]=v.elements[0],T[M+1]=v.elements[1],T[M+2]=v.elements[2],T[M+3]=0,T[M+4]=v.elements[3],T[M+5]=v.elements[4],T[M+6]=v.elements[5],T[M+7]=0,T[M+8]=v.elements[6],T[M+9]=v.elements[7],T[M+10]=v.elements[8],T[M+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-M),M):v.toArray(T,M)}function u(v,T,M,R){let D=v.value,x=T+"_"+M;if(Array.isArray(D)){R[x]===void 0&&(R[x]=[]);let y=R[x],z=!1;for(let L=0;L<D.length;L++)f(D[L],y,L)===!0&&(z=!0);return z}return f(D,R,x)}function f(v,T,M){if(T[M]===void 0)return typeof v=="number"||typeof v=="boolean"?T[M]=v:ArrayBuffer.isView(v)?T[M]=v.slice():T[M]=v.clone(),!0;{let R=T[M];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return T[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function m(v){let T=v.uniforms,M=0,R=16;for(let x=0,y=T.length;x<y;x++){let z=Array.isArray(T[x])?T[x]:[T[x]];for(let L=0,B=z.length;L<B;L++){let N=z[L],W=Array.isArray(N.value)?N.value:[N.value],U=Array.isArray(T[x])||Array.isArray(N.value),G=M;for(let $=0,pt=W.length;$<pt;$++){let ht=W[$],ct=_(ht,U),Tt=M%R,Ot=Tt%ct.boundary,qt=Tt+Ot;M+=Ot,qt!==0&&R-qt<ct.storage&&(M+=R-qt),$===0&&(G=M),M+=ct.storage}let K=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new K((M-G)/Float32Array.BYTES_PER_ELEMENT),N.__offset=G}}let D=M%R;return D>0&&(M+=R-D),v.__size=M,v.__cache={},this}function _(v,T){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Me("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Me("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){let T=v.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:p}}var zx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function kx(){return xi===null&&(xi=new $s(zx,16,16,Qi,kn),xi.name="DFG_LUT",xi.minFilter=_n,xi.magFilter=_n,xi.wrapS=Wn,xi.wrapT=Wn,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var Ol=class{constructor(t={}){let{canvas:e=af(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=An}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=f,g=new Set([el,tl,Qa]),p=new Set([An,zn,cr,vs,$a,ja]),v=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},R=null,D=null,x=[],y=[],z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,B=!1,N=null,W=null,U=null,G=null;this._outputColorSpace=Ke;let K=0,$=0,pt=null,ht=-1,ct=null,Tt=new nn,Ot=new nn,qt=null,vt=new Ee(0),Lt=0,Gt=e.width,jt=e.height,It=1,Ct=null,pe=null,Vt=new nn(0,0,Gt,jt),oe=new nn(0,0,Gt,jt),_e=!1,Rt=new Yi,Nt=new Sa,A=!1,st=!1,rt=new Ue,lt=new J,Mt=new nn,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function ne(){return pt===null?It:1}let Y=n;function ae(E,nt){return e.getContext(E,nt)}let Wt,le,Pt,ce,Jt,he,F,b,ut,Ut,O,X,P,C,k,V,S,H,q,Q,j,it,et;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),Y===null){let nt="webgl2";if(Y=ae(nt,E),Y===null)throw ae(nt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ft()}catch(E){throw e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Te("WebGLRenderer: "+E.message),E}function ft(){Wt=new $g(Y),Wt.init(),j=new Dx(Y,Wt),le=new kg(Y,Wt,t,j),Pt=new Ix(Y,Wt),le.reversedDepthBuffer&&u&&Pt.buffers.depth.setReversed(!0),W=Y.createFramebuffer(),U=Y.createFramebuffer(),G=Y.createFramebuffer(),ce=new t1(Y),Jt=new xx,he=new Lx(Y,Wt,Pt,Jt,le,j,ce),F=new Kg(L),b=new n0(Y),it=new Bg(Y,b),ut=new jg(Y,b,ce,it),Ut=new n1(Y,ut,b,it,ce),H=new e1(Y,le,he),k=new Gg(Jt),O=new gx(L,F,Wt,le,it,k),X=new Ox(L,Jt),P=new vx,C=new wx(Wt),S=new Og(L,F,Pt,Ut,m,l),V=new Px(L,Ut,le),et=new Bx(Y,ce,le,Pt),q=new zg(Y,Wt,ce),Q=new Qg(Y,Wt,ce),ce.programs=O.programs,L.capabilities=le,L.extensions=Wt,L.properties=Jt,L.renderLists=P,L.shadowMap=V,L.state=Pt,L.info=ce}_!==An&&(z=new s1(_,e.width,e.height,a,s,r));let Z=new wh(L,Y);this.xr=Z,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let E=Wt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Wt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return It},this.setPixelRatio=function(E){E!==void 0&&(It=E,this.setSize(Gt,jt,!1))},this.getSize=function(E){return E.set(Gt,jt)},this.setSize=function(E,nt,_t=!0){if(Z.isPresenting){Me("WebGLRenderer: Can't change size while VR device is presenting.");return}Gt=E,jt=nt,e.width=Math.floor(E*It),e.height=Math.floor(nt*It),_t===!0&&(e.style.width=E+"px",e.style.height=nt+"px"),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,E,nt)},this.getDrawingBufferSize=function(E){return E.set(Gt*It,jt*It).floor()},this.setDrawingBufferSize=function(E,nt,_t){Gt=E,jt=nt,It=_t,e.width=Math.floor(E*_t),e.height=Math.floor(nt*_t),this.setViewport(0,0,E,nt)},this.setEffects=function(E){if(_===An){Te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let nt=0;nt<E.length;nt++)if(E[nt].isOutputPass===!0){Me("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Tt)},this.getViewport=function(E){return E.copy(Vt)},this.setViewport=function(E,nt,_t,mt){E.isVector4?Vt.set(E.x,E.y,E.z,E.w):Vt.set(E,nt,_t,mt),Pt.viewport(Tt.copy(Vt).multiplyScalar(ne()).round())},this.getScissor=function(E){return E.copy(oe)},this.setScissor=function(E,nt,_t,mt){E.isVector4?oe.set(E.x,E.y,E.z,E.w):oe.set(E,nt,_t,mt),Pt.scissor(Ot.copy(oe).multiplyScalar(ne()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(E){Pt.setScissorTest(_e=E)},this.setOpaqueSort=function(E){Ct=E},this.setTransparentSort=function(E){pe=E},this.getClearColor=function(E){return E.copy(S.getClearColor())},this.setClearColor=function(){S.setClearColor(...arguments)},this.getClearAlpha=function(){return S.getClearAlpha()},this.setClearAlpha=function(){S.setClearAlpha(...arguments)},this.clear=function(E=!0,nt=!0,_t=!0){let mt=0;if(E){let gt=!1;if(pt!==null){let Xt=pt.texture.format;gt=g.has(Xt)}if(gt){let Xt=pt.texture.type,re=p.has(Xt),Zt=S.getClearColor(),Qt=S.getClearAlpha(),fe=Zt.r,Re=Zt.g,Le=Zt.b;re?(v[0]=fe,v[1]=Re,v[2]=Le,v[3]=Qt,Y.clearBufferuiv(Y.COLOR,0,v)):(T[0]=fe,T[1]=Re,T[2]=Le,T[3]=Qt,Y.clearBufferiv(Y.COLOR,0,T))}else mt|=Y.COLOR_BUFFER_BIT}nt&&(mt|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),_t&&(mt|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),mt!==0&&Y.clear(mt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),S.dispose(),P.dispose(),C.dispose(),he.dispose(),Jt.dispose(),F.dispose(),Ut.dispose(),ut.dispose(),it.dispose(),et.dispose(),O.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Ge),Z.removeEventListener("sessionend",je),Ve.stop()};function at(E){E.preventDefault(),Nr("WebGLRenderer: Context Lost."),B=!0}function dt(){Nr("WebGLRenderer: Context Restored."),B=!1;let E=ce.autoReset,nt=V.enabled,_t=V.autoUpdate,mt=V.needsUpdate,gt=V.type;ft(),ce.autoReset=E,V.enabled=nt,V.autoUpdate=_t,V.needsUpdate=mt,V.type=gt}function wt(E){Te("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Kt(E){let nt=E.target;nt.removeEventListener("dispose",Kt),ue(nt)}function ue(E){me(E),Jt.remove(E)}function me(E){let nt=Jt.get(E).programs;nt!==void 0&&(nt.forEach(function(_t){O.releaseProgram(_t)}),E.isShaderMaterial&&O.releaseShaderCache(E))}this.renderBufferDirect=function(E,nt,_t,mt,gt,Xt){nt===null&&(nt=Dt);let re=gt.isMesh&&gt.matrixWorld.determinantAffine()<0,Zt=be(E,nt,_t,mt,gt);Pt.setMaterial(mt,re);let Qt=_t.index,fe=1;if(mt.wireframe===!0){if(Qt=ut.getWireframeAttribute(_t),Qt===void 0)return;fe=2}let Re=_t.drawRange,Le=_t.attributes.position,$t=Re.start*fe,we=(Re.start+Re.count)*fe;Xt!==null&&($t=Math.max($t,Xt.start*fe),we=Math.min(we,(Xt.start+Xt.count)*fe)),Qt!==null?($t=Math.max($t,0),we=Math.min(we,Qt.count)):Le!=null&&($t=Math.max($t,0),we=Math.min(we,Le.count));let Qe=we-$t;if(Qe<0||Qe===1/0)return;it.setup(gt,mt,Zt,_t,Qt);let We,w=q;if(Qt!==null&&(We=b.get(Qt),w=Q,w.setIndex(We)),gt.isMesh)mt.wireframe===!0?(Pt.setLineWidth(mt.wireframeLinewidth*ne()),w.setMode(Y.LINES)):w.setMode(Y.TRIANGLES);else if(gt.isLine){let tt=mt.linewidth;tt===void 0&&(tt=1),Pt.setLineWidth(tt*ne()),gt.isLineSegments?w.setMode(Y.LINES):gt.isLineLoop?w.setMode(Y.LINE_LOOP):w.setMode(Y.LINE_STRIP)}else gt.isPoints?w.setMode(Y.POINTS):gt.isSprite&&w.setMode(Y.TRIANGLES);if(gt.isBatchedMesh)if(Wt.get("WEBGL_multi_draw"))w.renderMultiDraw(gt._multiDrawStarts,gt._multiDrawCounts,gt._multiDrawCount);else{let tt=gt._multiDrawStarts,ot=gt._multiDrawCounts,Et=gt._multiDrawCount,yt=Qt?b.get(Qt).bytesPerElement:1,Ht=Jt.get(mt).currentProgram.getUniforms();for(let zt=0;zt<Et;zt++)Ht.setValue(Y,"_gl_DrawID",zt),w.render(tt[zt]/yt,ot[zt])}else if(gt.isInstancedMesh)w.renderInstances($t,Qe,gt.count);else if(_t.isInstancedBufferGeometry){let tt=_t._maxInstanceCount!==void 0?_t._maxInstanceCount:1/0,ot=Math.min(_t.instanceCount,tt);w.renderInstances($t,Qe,ot)}else w.render($t,Qe)};function Ce(E,nt,_t,mt){N!==null&&E.isNodeMaterial&&N.setObject(mt,E),A===!0&&k.setState(E,_t,!1),E.transparent===!0&&E.side===ke&&E.forceSinglePass===!1?(E.side=vn,E.needsUpdate=!0,Bt(E,nt,mt),E.side=qn,E.needsUpdate=!0,Bt(E,nt,mt),E.side=ke):Bt(E,nt,mt)}this.compile=function(E,nt,_t=null){_t===null&&(_t=E),N!==null&&N.renderStart(E,nt,_t),D=C.get(_t),D.init(nt),y.push(D),_t.traverseVisible(function(gt){gt.isLight&&gt.layers.test(nt.layers)&&(D.pushLight(gt),gt.castShadow&&D.pushShadow(gt))}),E!==_t&&E.traverseVisible(function(gt){gt.isLight&&gt.layers.test(nt.layers)&&(D.pushLight(gt),gt.castShadow&&D.pushShadow(gt))}),D.setupLights(),N!==null&&N.updateLights(D.state.lightsArray),st=this.localClippingEnabled,A=k.init(this.clippingPlanes,st),A===!0&&k.setGlobalState(this.clippingPlanes,nt),N!==null&&V.render(D.state.shadowsArray,_t,nt);let mt=new Set;return E.traverse(function(gt){if(!(gt.isMesh||gt.isPoints||gt.isLine||gt.isSprite))return;let Xt=gt.material;if(Xt)if(Array.isArray(Xt))for(let re=0;re<Xt.length;re++){let Zt=Xt[re];Ce(Zt,_t,nt,gt),mt.add(Zt)}else Ce(Xt,_t,nt,gt),mt.add(Xt)}),D=y.pop(),N!==null&&N.renderEnd(),mt},this.compileAsync=function(E,nt,_t=null){let mt=this.compile(E,nt,_t);return new Promise(gt=>{function Xt(){if(mt.forEach(function(re){let Qt=Jt.get(re).currentProgram;(Qt===void 0||Qt.isReady())&&mt.delete(re)}),mt.size===0){gt(E);return}setTimeout(Xt,10)}Wt.get("KHR_parallel_shader_compile")!==null?Xt():setTimeout(Xt,10)})};let Se=null;function Ie(E){Se&&Se(E)}function Ge(){Ve.stop()}function je(){Ve.start()}let Ve=new Gf;Ve.setAnimationLoop(Ie),typeof self<"u"&&Ve.setContext(self),this.setAnimationLoop=function(E){Se=E,Z.setAnimationLoop(E),E===null?Ve.stop():Ve.start()},Z.addEventListener("sessionstart",Ge),Z.addEventListener("sessionend",je),this.render=function(E,nt){if(nt!==void 0&&nt.isCamera!==!0){Te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;N!==null&&N.renderStart(E,nt);let _t=Z.enabled===!0&&Z.isPresenting===!0,mt=z!==null&&(pt===null||_t)&&z.begin(L,pt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),nt.parent===null&&nt.matrixWorldAutoUpdate===!0&&nt.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(nt),nt=Z.getCamera()),E.isScene===!0&&E.onBeforeRender(L,E,nt,pt),D=C.get(E,y.length),D.init(nt),D.state.textureUnits=he.getTextureUnits(),y.push(D),rt.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),nt.isArrayCamera?Nt.setFromArrayCamera(nt):Rt.setFromProjectionMatrix(rt,Xn,nt.reversedDepth),st=this.localClippingEnabled,A=k.init(this.clippingPlanes,st),R=P.get(E,x.length),R.init(),x.push(R),this.info.render.frame++,Z.enabled===!0&&Z.isPresenting===!0){let re=L.xr.getDepthSensingMesh();re!==null&&$e(re,nt,-1/0,L.sortObjects)}$e(E,nt,0,L.sortObjects),R.finish(),N!==null&&N.updateLights(D.state.lightsArray),L.sortObjects===!0&&R.sort(Ct,pe),kt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,kt&&S.addToRenderList(R,E),this.info.autoReset===!0&&this.info.reset(),A===!0&&k.beginShadows();let gt=D.state.shadowsArray;if(V.render(gt,E,nt),A===!0&&k.endShadows(),(mt&&z.hasRenderPass())===!1){let re=R.opaque,Zt=R.transmissive;if(D.setupLights(),nt.isArrayCamera){let Qt=nt.cameras;if(Zt.length>0)for(let fe=0,Re=Qt.length;fe<Re;fe++){let Le=Qt[fe];xt(re,Zt,E,Le)}kt&&S.render(E);for(let fe=0,Re=Qt.length;fe<Re;fe++){let Le=Qt[fe];I(R,E,Le,Le.viewport)}}else Zt.length>0&&xt(re,Zt,E,nt),kt&&S.render(E),I(R,E,nt)}pt!==null&&$===0&&(he.updateMultisampleRenderTarget(pt),he.updateRenderTargetMipmap(pt)),mt&&z.end(L),E.isScene===!0&&E.onAfterRender(L,E,nt),it.resetDefaultState(),ht=-1,ct=null,y.pop(),y.length>0?(D=y[y.length-1],he.setTextureUnits(D.state.textureUnits),A===!0&&k.setGlobalState(L.clippingPlanes,D.state.camera)):D=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,N!==null&&N.renderEnd()};function $e(E,nt,_t,mt){if(E.visible===!1)return;if(E.layers.test(nt.layers)){if(E.isGroup)_t=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(nt);else if(E.isLight)D.pushLight(E),E.castShadow&&D.pushShadow(E);else if(E.isSprite){let re=nt.isArrayCamera?Nt:Rt;if(!E.frustumCulled||E.intersectsFrustum(re)){mt&&Mt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(rt);let Zt=Ut.update(E),Qt=E.material;Qt.visible&&R.push(E,Zt,Qt,_t,Mt.z,null,nt)}}else if(E.isMesh||E.isLine||E.isPoints){let re=nt.isArrayCamera?Nt:Rt;if(!E.frustumCulled||E.intersectsFrustum(re)){let Zt=Ut.update(E),Qt=E.material;if(mt&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Mt.copy(E.boundingSphere.center)):(Zt.boundingSphere===null&&Zt.computeBoundingSphere(),Mt.copy(Zt.boundingSphere.center)),Mt.applyMatrix4(E.matrixWorld).applyMatrix4(rt)),Array.isArray(Qt)){let fe=Zt.groups;for(let Re=0,Le=fe.length;Re<Le;Re++){let $t=fe[Re],we=Qt[$t.materialIndex];we&&we.visible&&R.push(E,Zt,we,_t,Mt.z,$t,nt)}}else Qt.visible&&R.push(E,Zt,Qt,_t,Mt.z,null,nt)}}}let Xt=E.children;for(let re=0,Zt=Xt.length;re<Zt;re++)$e(Xt[re],nt,_t,mt)}function I(E,nt,_t,mt){let{opaque:gt,transmissive:Xt,transparent:re}=E;D.setupLightsView(_t),A===!0&&k.setGlobalState(L.clippingPlanes,_t),mt&&Pt.viewport(Tt.copy(mt)),gt.length>0&&At(gt,nt,_t),Xt.length>0&&At(Xt,nt,_t),re.length>0&&At(re,nt,_t),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function xt(E,nt,_t,mt){if((_t.isScene===!0?_t.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[mt.id]===void 0){let $t=Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[mt.id]=new bn(1,1,{generateMipmaps:!0,type:$t?kn:An,minFilter:Ii,samples:Math.max(4,le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Oe.workingColorSpace})}let Xt=D.state.transmissionRenderTarget[mt.id],re=mt.viewport||Tt;Xt.setSize(re.z*L.transmissionResolutionScale,re.w*L.transmissionResolutionScale);let Zt=L.getRenderTarget(),Qt=L.getActiveCubeFace(),fe=L.getActiveMipmapLevel();L.setRenderTarget(Xt),L.getClearColor(vt),Lt=L.getClearAlpha(),Lt<1&&L.setClearColor(16777215,.5),L.clear(),kt&&S.render(_t);let Re=L.toneMapping;L.toneMapping=mi;let Le=mt.viewport;if(mt.viewport!==void 0&&(mt.viewport=void 0),D.setupLightsView(mt),A===!0&&k.setGlobalState(L.clippingPlanes,mt),At(E,_t,mt),he.updateMultisampleRenderTarget(Xt),he.updateRenderTargetMipmap(Xt),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let we=0,Qe=nt.length;we<Qe;we++){let We=nt[we],{object:w,geometry:tt,material:ot,group:Et}=We;if(ot.side===ke&&w.layers.test(mt.layers)){let yt=ot.side;ot.side=vn,ot.needsUpdate=!0,St(w,_t,mt,tt,ot,Et),ot.side=yt,ot.needsUpdate=!0,$t=!0}}$t===!0&&(he.updateMultisampleRenderTarget(Xt),he.updateRenderTargetMipmap(Xt))}L.setRenderTarget(Zt,Qt,fe),L.setClearColor(vt,Lt),Le!==void 0&&(mt.viewport=Le),L.toneMapping=Re}function At(E,nt,_t){let mt=nt.isScene===!0?nt.overrideMaterial:null;for(let gt=0,Xt=E.length;gt<Xt;gt++){let re=E[gt],{object:Zt,geometry:Qt,group:fe}=re,Re=re.material;Re.allowOverride===!0&&mt!==null&&(Re=mt),Zt.layers.test(_t.layers)&&St(Zt,nt,_t,Qt,Re,fe)}}function St(E,nt,_t,mt,gt,Xt){N!==null&&gt.isNodeMaterial&&N.setObject(E,gt),E.onBeforeRender(L,nt,_t,mt,gt,Xt),E.modelViewMatrix.multiplyMatrices(_t.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),gt.onBeforeRender(L,nt,_t,mt,E,Xt),gt.transparent===!0&&gt.side===ke&&gt.forceSinglePass===!1?(gt.side=vn,gt.needsUpdate=!0,L.renderBufferDirect(_t,nt,mt,gt,E,Xt),gt.side=qn,gt.needsUpdate=!0,L.renderBufferDirect(_t,nt,mt,gt,E,Xt),gt.side=ke):L.renderBufferDirect(_t,nt,mt,gt,E,Xt),E.onAfterRender(L,nt,_t,mt,gt,Xt)}function bt(E){let nt=0;for(let _t of E)_t.texture!==null&&nt++;return nt}function Bt(E,nt,_t){nt.isScene!==!0&&(nt=Dt);let mt=Jt.get(E),gt=D.state.lights,Xt=D.state.shadowsArray,re=gt.state.version,Zt=O.getParameters(E,gt.state,Xt,nt,_t,D.state.lightProbeGridArray),Qt=O.getProgramCacheKey(Zt),fe=mt.programs;mt.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?nt.environment:null,mt.fog=nt.fog;let Re=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;mt.envMap=F.get(E.envMap||mt.environment,Re),mt.envMapRotation=mt.environment!==null&&E.envMap===null?nt.environmentRotation:E.envMapRotation,fe===void 0&&(E.addEventListener("dispose",Kt),fe=new Map,mt.programs=fe,mt.programVariants=new Map);let Le=fe.get(Qt);if(Le!==void 0){if(mt.currentProgram===Le&&mt.lightsStateVersion===re)return xe(E,Zt),Le}else Zt.uniforms=O.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,_t,Zt),E.onBeforeCompile(Zt,L),Le=O.acquireProgram(Zt,Qt),fe.set(Qt,Le),mt.uniforms=Zt.uniforms;let $t=mt.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&($t.clippingPlanes=k.uniform),xe(E,Zt),mt.needsLights=qe(E),mt.lightsStateVersion=re,mt.needsLights&&($t.ambientLightColor.value=gt.state.ambient,$t.lightProbe.value=gt.state.probe,$t.sunLights.value=gt.state.sun,$t.sunLightShadows.value=gt.state.sunShadow,$t.directionalLights.value=gt.state.directional,$t.directionalLightShadows.value=gt.state.directionalShadow,$t.spotLights.value=gt.state.spot,$t.spotLightShadows.value=gt.state.spotShadow,$t.rectAreaLights.value=gt.state.rectArea,$t.ltc_1.value=gt.state.rectAreaLTC1,$t.ltc_2.value=gt.state.rectAreaLTC2,$t.pointLights.value=gt.state.point,$t.pointLightShadows.value=gt.state.pointShadow,$t.hemisphereLights.value=gt.state.hemi,$t.sunShadowMatrix.value=gt.state.sunShadowMatrix,$t.sunShadowCascade.value=gt.state.sunShadowCascade,$t.directionalShadowMatrix.value=gt.state.directionalShadowMatrix,$t.spotLightMatrix.value=gt.state.spotLightMatrix,$t.spotLightMap.value=gt.state.spotLightMap,$t.pointShadowMatrix.value=gt.state.pointShadowMatrix),mt.numLightProbeGrids=bt(D.state.lightProbeGridArray),mt.currentProgram=Le,mt.uniformsList=null,Le}function Yt(E,nt,_t,mt,gt){let Xt=Jt.get(E),re=Xt.currentProgram.id+","+mt+","+gt,Zt=Xt.programVariants.get(re);return Zt===void 0?(Zt=Bt(E,nt,_t),Xt.programVariants.set(re,Zt)):(Xt.currentProgram=Zt,Xt.uniformsList=null,Xt.outputColorSpace=mt,Xt.toneMapping=gt),Zt}function ge(E){if(E.uniformsList===null){let nt=E.currentProgram.getUniforms();E.uniformsList=hr.seqWithValue(nt.seq,E.uniforms)}return E.uniformsList}function xe(E,nt){let _t=Jt.get(E);_t.outputColorSpace=nt.outputColorSpace,_t.batching=nt.batching,_t.batchingColor=nt.batchingColor,_t.instancing=nt.instancing,_t.instancingColor=nt.instancingColor,_t.instancingMorph=nt.instancingMorph,_t.skinning=nt.skinning,_t.morphTargets=nt.morphTargets,_t.morphNormals=nt.morphNormals,_t.morphColors=nt.morphColors,_t.morphTargetsCount=nt.morphTargetsCount,_t.numClippingPlanes=nt.numClippingPlanes,_t.numIntersection=nt.numClipIntersection,_t.vertexAlphas=nt.vertexAlphas,_t.vertexTangents=nt.vertexTangents,_t.toneMapping=nt.toneMapping}function be(E,nt,_t,mt,gt){nt.isScene!==!0&&(nt=Dt),he.resetTextureUnits();let Xt=nt.fog,re=mt.isMeshStandardMaterial||mt.isMeshLambertMaterial||mt.isMeshPhongMaterial?nt.environment:null,Zt=pt===null?L.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Oe.workingColorSpace,Qt=mt.isMeshStandardMaterial||mt.isMeshLambertMaterial&&!mt.envMap||mt.isMeshPhongMaterial&&!mt.envMap,fe=F.get(mt.envMap||re,Qt),Re=mt.vertexColors===!0&&!!_t.attributes.color&&_t.attributes.color.itemSize===4,Le=!!_t.attributes.tangent&&(!!mt.normalMap||mt.anisotropy>0),$t=!!_t.morphAttributes.position,we=!!_t.morphAttributes.normal,Qe=!!_t.morphAttributes.color,We=mi;mt.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(We=L.toneMapping);let w=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,tt=w!==void 0?w.length:0,ot=Jt.get(mt),Et=D.state.lights;if(A===!0&&(st===!0||E!==ct)){let Fe=E===ct&&mt.id===ht;k.setState(mt,E,Fe)}let yt=!1,Ht=!1;mt.version===ot.__version?ot.needsLights&&ot.lightsStateVersion!==Et.state.version||gt.isBatchedMesh&&ot.batching===!1||!gt.isBatchedMesh&&ot.batching===!0||gt.isBatchedMesh&&ot.batchingColor===!0&&gt._colorsTexture===null||gt.isBatchedMesh&&ot.batchingColor===!1&&gt._colorsTexture!==null||gt.isInstancedMesh&&ot.instancing===!1||!gt.isInstancedMesh&&ot.instancing===!0||gt.isSkinnedMesh&&ot.skinning===!1||!gt.isSkinnedMesh&&ot.skinning===!0||gt.isInstancedMesh&&ot.instancingColor===!0&&gt.instanceColor===null||gt.isInstancedMesh&&ot.instancingColor===!1&&gt.instanceColor!==null||gt.isInstancedMesh&&ot.instancingMorph===!0&&gt.morphTexture===null||gt.isInstancedMesh&&ot.instancingMorph===!1&&gt.morphTexture!==null||ot.envMap!==fe||mt.fog===!0&&ot.fog!==Xt||ot.numClippingPlanes!==void 0&&(ot.numClippingPlanes!==k.numPlanes||ot.numIntersection!==k.numIntersection)||ot.vertexAlphas!==Re||ot.vertexTangents!==Le||ot.morphTargets!==$t||ot.morphNormals!==we||ot.morphColors!==Qe||ot.morphTargetsCount!==tt||ot.numLightProbeGrids!==bt(D.state.lightProbeGridArray)?yt=!0:(ot.outputColorSpace!==Zt||ot.toneMapping!==We)&&(Ht=!0):(yt=!0,ot.__version=mt.version);let zt=ot.currentProgram;(yt===!0||Ht===!0)&&(zt=Ht===!0?Yt(mt,nt,gt,Zt,We):Bt(mt,nt,gt),N&&mt.isNodeMaterial&&N.onUpdateProgram(mt,zt,ot));let ie=!1,ye=!1,Ae=!1,se=zt.getUniforms(),Ze=ot.uniforms;if(Pt.useProgram(zt.program)&&(ie=!0,ye=!0,Ae=!0),mt.id!==ht&&(ht=mt.id,ye=!0),ie||ct!==E){Pt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),se.setValue(Y,"projectionMatrix",E.projectionMatrix),se.setValue(Y,"viewMatrix",E.matrixWorldInverse);let en=se.map.cameraPosition;en!==void 0&&en.setValue(Y,lt.setFromMatrixPosition(E.matrixWorld)),le.logarithmicDepthBuffer&&se.setValue(Y,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(mt.isMeshPhongMaterial||mt.isMeshToonMaterial||mt.isMeshLambertMaterial||mt.isMeshBasicMaterial||mt.isMeshStandardMaterial||mt.isShaderMaterial)&&se.setValue(Y,"isOrthographic",E.isOrthographicCamera===!0),ct!==E&&(ct=E,ye=!0,Ae=!0)}if(ot.needsLights&&(Et.state.sunShadowMap.length>0&&se.setValue(Y,"sunShadowMap",Et.state.sunShadowMap,he),Et.state.directionalShadowMap.length>0&&se.setValue(Y,"directionalShadowMap",Et.state.directionalShadowMap,he),Et.state.spotShadowMap.length>0&&se.setValue(Y,"spotShadowMap",Et.state.spotShadowMap,he),Et.state.pointShadowMap.length>0&&se.setValue(Y,"pointShadowMap",Et.state.pointShadowMap,he)),gt.isSkinnedMesh){se.setOptional(Y,gt,"bindMatrix"),se.setOptional(Y,gt,"bindMatrixInverse");let Fe=gt.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),se.setValue(Y,"boneTexture",Fe.boneTexture,he))}gt.isBatchedMesh&&(se.setOptional(Y,gt,"batchingTexture"),se.setValue(Y,"batchingTexture",gt._matricesTexture,he),se.setOptional(Y,gt,"batchingIdTexture"),se.setValue(Y,"batchingIdTexture",gt._indirectTexture,he),se.setOptional(Y,gt,"batchingColorTexture"),gt._colorsTexture!==null&&se.setValue(Y,"batchingColorTexture",gt._colorsTexture,he));let cn=_t.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&H.update(gt,_t,zt),(ye||ot.receiveShadow!==gt.receiveShadow)&&(ot.receiveShadow=gt.receiveShadow,se.setValue(Y,"receiveShadow",gt.receiveShadow)),(mt.isMeshStandardMaterial||mt.isMeshLambertMaterial||mt.isMeshPhongMaterial)&&mt.envMap===null&&nt.environment!==null&&(Ze.envMapIntensity.value=nt.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=kx()),ye){if(se.setValue(Y,"toneMappingExposure",L.toneMappingExposure),ot.needsLights&&Je(Ze,Ae),Xt&&mt.fog===!0&&X.refreshFogUniforms(Ze,Xt),X.refreshMaterialUniforms(Ze,mt,It,jt,D.state.transmissionRenderTarget[E.id]),ot.needsLights&&ot.numLightProbeGrids>0){let Fe=M,en=0;for(let gn of D.state.lightProbeGridArray)gn.texture!==null&&(Fe.textures[en]=gn.texture,Fe.min[en]=gn.boundingBox.min,Fe.max[en]=gn.boundingBox.max,Fe.resolution[en]=gn.resolution,en++);for(let gn in Fe)Fe[gn].length=en;Ze.probesSH.value=Fe.textures,Ze.probesMin.value=Fe.min,Ze.probesMax.value=Fe.max,Ze.probesResolution.value=Fe.resolution}hr.upload(Y,ge(ot),Ze,he)}if(mt.isShaderMaterial&&mt.uniformsNeedUpdate===!0&&(hr.upload(Y,ge(ot),Ze,he),mt.uniformsNeedUpdate=!1),mt.isSpriteMaterial&&se.setValue(Y,"center",gt.center),se.setValue(Y,"modelViewMatrix",gt.modelViewMatrix),se.setValue(Y,"normalMatrix",gt.normalMatrix),se.setValue(Y,"modelMatrix",gt.matrixWorld),mt.uniformsGroups!==void 0){let Fe=mt.uniformsGroups;for(let en=0,gn=Fe.length;en<gn;en++){let zh=Fe[en];et.update(zh,zt),et.bind(zh,zt)}}return zt}function Je(E,nt){E.ambientLightColor.needsUpdate=nt,E.lightProbe.needsUpdate=nt,E.sunLights.needsUpdate=nt,E.sunLightShadows.needsUpdate=nt,E.directionalLights.needsUpdate=nt,E.directionalLightShadows.needsUpdate=nt,E.pointLights.needsUpdate=nt,E.pointLightShadows.needsUpdate=nt,E.spotLights.needsUpdate=nt,E.spotLightShadows.needsUpdate=nt,E.rectAreaLights.needsUpdate=nt,E.hemisphereLights.needsUpdate=nt}function qe(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return pt},this.setRenderTargetTextures=function(E,nt,_t){let mt=Jt.get(E);mt.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,mt.__autoAllocateDepthBuffer===!1&&(mt.__useRenderToTexture=!1),Jt.get(E.texture).__webglTexture=nt,Jt.get(E.depthTexture).__webglTexture=mt.__autoAllocateDepthBuffer?void 0:_t,mt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,nt){let _t=Jt.get(E);_t.__webglFramebuffer=nt,_t.__useDefaultFramebuffer=nt===void 0},this.setRenderTarget=function(E,nt=0,_t=0){pt=E,K=nt,$=_t;let mt=null,gt=!1,Xt=!1;if(E){let Zt=Jt.get(E);if(Zt.__useDefaultFramebuffer!==void 0){Pt.bindFramebuffer(Y.FRAMEBUFFER,Zt.__webglFramebuffer),Tt.copy(E.viewport),Ot.copy(E.scissor),qt=E.scissorTest,Pt.viewport(Tt),Pt.scissor(Ot),Pt.setScissorTest(qt),ht=-1;return}else if(Zt.__webglFramebuffer===void 0)he.setupRenderTarget(E);else if(Zt.__hasExternalTextures)he.rebindTextures(E,Jt.get(E.texture).__webglTexture,Jt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Re=E.depthTexture;if(Zt.__boundDepthTexture!==Re){if(Re!==null&&Jt.has(Re)&&(E.width!==Re.image.width||E.height!==Re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(E)}}let Qt=E.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Xt=!0);let fe=Jt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(fe[nt])?mt=fe[nt][_t]:mt=fe[nt],gt=!0):E.samples>0&&he.useMultisampledRTT(E)===!1?mt=Jt.get(E).__webglMultisampledFramebuffer:Array.isArray(fe)?mt=fe[_t]:mt=fe,Tt.copy(E.viewport),Ot.copy(E.scissor),qt=E.scissorTest}else Tt.copy(Vt).multiplyScalar(It).floor(),Ot.copy(oe).multiplyScalar(It).floor(),qt=_e;if(_t!==0&&(mt=W),Pt.bindFramebuffer(Y.FRAMEBUFFER,mt)&&Pt.drawBuffers(E,mt),Pt.viewport(Tt),Pt.scissor(Ot),Pt.setScissorTest(qt),gt){let Zt=Jt.get(E.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Zt.__webglTexture,_t)}else if(Xt){let Zt=nt;for(let Qt=0;Qt<E.textures.length;Qt++){let fe=Jt.get(E.textures[Qt]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Qt,fe.__webglTexture,_t,Zt)}}else if(E!==null&&_t!==0){let Zt=Jt.get(E.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Zt.__webglTexture,_t)}ht=-1};function rn(E){let nt=Jt.get(E);return(nt.__readFormat!==E.format||nt.__readType!==E.type)&&(nt.__readFormat=E.format,nt.__readType=E.type,nt.__formatReadable=le.textureFormatReadable(E.format),nt.__typeReadable=le.textureTypeReadable(E.type)),nt}this.readRenderTargetPixels=function(E,nt,_t,mt,gt,Xt,re,Zt=0){if(!(E&&E.isWebGLRenderTarget)){Te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qt=Jt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&re!==void 0&&(Qt=Qt[re],Array.isArray(Qt)&&(Qt=Qt[0])),Qt){Pt.bindFramebuffer(Y.FRAMEBUFFER,Qt);try{let fe=E.textures[Zt],Re=fe.format,Le=fe.type;E.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Zt);let $t=rn(fe);if($t.__formatReadable===!1){Te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){Te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}nt>=0&&nt<=E.width-mt&&_t>=0&&_t<=E.height-gt&&Y.readPixels(nt,_t,mt,gt,j.convert(Re),j.convert(Le),Xt)}finally{let fe=pt!==null?Jt.get(pt).__webglFramebuffer:null;Pt.bindFramebuffer(Y.FRAMEBUFFER,fe)}}},this.readRenderTargetPixelsAsync=async function(E,nt,_t,mt,gt,Xt,re,Zt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qt=Jt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&re!==void 0&&(Qt=Qt[re],Array.isArray(Qt)&&(Qt=Qt[0])),Qt)if(nt>=0&&nt<=E.width-mt&&_t>=0&&_t<=E.height-gt){Pt.bindFramebuffer(Y.FRAMEBUFFER,Qt);let fe=E.textures[Zt],Re=fe.format,Le=fe.type;E.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Zt);let $t=rn(fe);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let we=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,we),Y.bufferData(Y.PIXEL_PACK_BUFFER,Xt.byteLength,Y.STREAM_READ),Y.readPixels(nt,_t,mt,gt,j.convert(Re),j.convert(Le),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);let Qe=pt!==null?Jt.get(pt).__webglFramebuffer:null;Pt.bindFramebuffer(Y.FRAMEBUFFER,Qe);let We=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await cf(Y,We,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,we),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Xt),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(we),Y.deleteSync(We),Xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,nt=null,_t=0){let mt=Math.pow(2,-_t),gt=Math.floor(E.image.width*mt),Xt=Math.floor(E.image.height*mt),re=nt!==null?nt.x:0,Zt=nt!==null?nt.y:0;he.setTexture2D(E,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,_t,0,0,re,Zt,gt,Xt),Pt.unbindTexture()},this.copyTextureToTexture=function(E,nt,_t=null,mt=null,gt=0,Xt=0){let re,Zt,Qt,fe,Re,Le,$t,we,Qe,We=E.isCompressedTexture?E.mipmaps[Xt]:E.image;if(_t!==null)re=_t.max.x-_t.min.x,Zt=_t.max.y-_t.min.y,Qt=_t.isBox3?_t.max.z-_t.min.z:1,fe=_t.min.x,Re=_t.min.y,Le=_t.isBox3?_t.min.z:0;else{let se=Math.pow(2,-gt);re=Math.floor(We.width*se),Zt=Math.floor(We.height*se),E.isDataArrayTexture?Qt=We.depth:E.isData3DTexture?Qt=Math.floor(We.depth*se):Qt=1,fe=0,Re=0,Le=0}mt!==null?($t=mt.x,we=mt.y,Qe=mt.z):($t=0,we=0,Qe=0);let w=j.convert(nt.format),tt=j.convert(nt.type),ot;nt.isData3DTexture?(he.setTexture3D(nt,0),ot=Y.TEXTURE_3D):nt.isDataArrayTexture||nt.isCompressedArrayTexture?(he.setTexture2DArray(nt,0),ot=Y.TEXTURE_2D_ARRAY):(he.setTexture2D(nt,0),ot=Y.TEXTURE_2D),Pt.activeTexture(Y.TEXTURE0),Pt.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,nt.flipY),Pt.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),Pt.pixelStorei(Y.UNPACK_ALIGNMENT,nt.unpackAlignment);let Et=Pt.getParameter(Y.UNPACK_ROW_LENGTH),yt=Pt.getParameter(Y.UNPACK_IMAGE_HEIGHT),Ht=Pt.getParameter(Y.UNPACK_SKIP_PIXELS),zt=Pt.getParameter(Y.UNPACK_SKIP_ROWS),ie=Pt.getParameter(Y.UNPACK_SKIP_IMAGES);Pt.pixelStorei(Y.UNPACK_ROW_LENGTH,We.width),Pt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,We.height),Pt.pixelStorei(Y.UNPACK_SKIP_PIXELS,fe),Pt.pixelStorei(Y.UNPACK_SKIP_ROWS,Re),Pt.pixelStorei(Y.UNPACK_SKIP_IMAGES,Le);let ye=E.isDataArrayTexture||E.isData3DTexture,Ae=nt.isDataArrayTexture||nt.isData3DTexture;if(E.isDepthTexture){let se=Jt.get(E),Ze=Jt.get(nt),cn=Jt.get(se.__renderTarget),Fe=Jt.get(Ze.__renderTarget);Pt.bindFramebuffer(Y.READ_FRAMEBUFFER,cn.__webglFramebuffer),Pt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let en=0;en<Qt;en++)ye&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Jt.get(E).__webglTexture,gt,Le+en),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Jt.get(nt).__webglTexture,Xt,Qe+en)),Y.blitFramebuffer(fe,Re,fe+re,Re+Zt,$t,we,$t+re,we+Zt,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Pt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(gt!==0||E.isRenderTargetTexture||Jt.has(E)){let se=Jt.get(E),Ze=Jt.get(nt);Pt.bindFramebuffer(Y.READ_FRAMEBUFFER,U),Pt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,G);for(let cn=0;cn<Qt;cn++)ye?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,se.__webglTexture,gt,Le+cn):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,se.__webglTexture,gt),Ae?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ze.__webglTexture,Xt,Qe+cn):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Ze.__webglTexture,Xt),gt!==0?Y.blitFramebuffer(fe,Re,fe+re,Re+Zt,$t,we,$t+re,we+Zt,Y.COLOR_BUFFER_BIT,Y.NEAREST):Ae?Y.copyTexSubImage3D(ot,Xt,$t,we,Qe+cn,fe,Re,re,Zt):Y.copyTexSubImage2D(ot,Xt,$t,we,fe,Re,re,Zt);Pt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Ae?E.isDataTexture||E.isData3DTexture?Y.texSubImage3D(ot,Xt,$t,we,Qe,re,Zt,Qt,w,tt,We.data):nt.isCompressedArrayTexture?Y.compressedTexSubImage3D(ot,Xt,$t,we,Qe,re,Zt,Qt,w,We.data):Y.texSubImage3D(ot,Xt,$t,we,Qe,re,Zt,Qt,w,tt,We):E.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Xt,$t,we,re,Zt,w,tt,We.data):E.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Xt,$t,we,We.width,We.height,w,We.data):Y.texSubImage2D(Y.TEXTURE_2D,Xt,$t,we,re,Zt,w,tt,We);Pt.pixelStorei(Y.UNPACK_ROW_LENGTH,Et),Pt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,yt),Pt.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ht),Pt.pixelStorei(Y.UNPACK_SKIP_ROWS,zt),Pt.pixelStorei(Y.UNPACK_SKIP_IMAGES,ie),Xt===0&&nt.generateMipmaps===!0&&nt.mipmapsAutoUpdate===!0&&Y.generateMipmap(ot),Pt.unbindTexture()},this.initRenderTarget=function(E){Jt.get(E).__webglFramebuffer===void 0&&he.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?he.setTextureCube(E,0):E.isData3DTexture?he.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?he.setTexture2DArray(E,0):he.setTexture2D(E,0),Pt.unbindTexture()},this.resetState=function(){K=0,$=0,pt=null,Pt.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Oe._getUnpackColorSpace()}};var Ah=[["\u0423 \u043E\u043A\u043D\u0430",.019,1.37,5.51,.017,-.047,46.6],["\u041D\u0430 \u043F\u043E\u0434\u043E\u043A\u043E\u043D\u043D\u0438\u043A\u0435",-.38,1.33,1.68,-.28,-.04,47],["\u041B\u0443\u043D\u043D\u044B\u0439 \u0434\u0432\u043E\u0440",-1.25,1.48,.35,-.037,.003,49],["\u0421\u0435\u0440\u0432\u0430\u043D\u0442",-.472,1.515,2.91,1.57,-.058,48],["\u0412\u0435\u0447\u0435\u0440\u043D\u0438\u0439 \u0447\u0430\u0439",.23,1.12,3.54,-.74,-.49,47],["\u0422\u0435\u043B\u0435\u0432\u0438\u0437\u043E\u0440",1.14,1.146,2.115,-.456,-.109,54],["\u041D\u0430 \u0434\u0438\u0432\u0430\u043D\u0435",1.74,1.18,3.37,.92,-.012,54],["\u0423 \u0442\u043E\u0440\u0448\u0435\u0440\u0430",-1.45,1.36,2.85,-.087,.076,48],["\u0423 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430",-2.441,1.284,1.445,.121,-.209,54],["\u0423 \u043C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u044B",1.331,1.36,4.16,Math.PI-.168,-.116,48],["\u041A\u0438\u043D\u043E\u0430\u0444\u0438\u0448\u0438",-1.355,1.52,3.719,Math.PI,.007,46],["\u041A\u0430\u0440\u0442\u0438\u043D\u044B",1.177,1.675,4.133,Math.PI,.061,45.8],["\u0423 \u0440\u0430\u043C\u044B",1.31,1.19,2.52,.645,.29,49],["\u041A\u043B\u0435\u0442\u0447\u0430\u0442\u044B\u0439 \u043F\u043B\u0435\u0434",.589,1.356,3.54,-1.19,-.275,46],["\u041A\u043E\u0442 \u0443 \u043E\u043A\u043D\u0430",-.106,1.28,1.292,-.35,-.169,48.5],["\u0423 \u0434\u0432\u0435\u0440\u0438",-.17,1.36,3.12,2.72,-.072,52]];function jf(i){let t=3151,e=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=512,s=i(n,n,a=>{a.fillStyle="#00bf80",a.fillRect(0,0,n,n);for(let l=0;l<925;l++){let c=e()*n,h=e()*n,d=4+e()**3*108,u=a.createRadialGradient(c,h,0,c,h,d);u.addColorStop(0,"rgba(0,"+(e()>.5?255:74)+","+Math.floor(e()*255)+",.44)"),u.addColorStop(1,"transparent"),a.fillStyle=u,a.fillRect(c-d,h-d,d*2,d*2)}for(let l=0;l<1240;l++){let c=e()*n,h=e()*n,d=1+e()**6*58,u=e()**4*3-.09;a.strokeStyle=l%6?"rgba(75,248,184,.28)":"rgba(250,255,140,.67)",a.lineWidth=.25+e()*.85,a.beginPath(),a.moveTo(c,h),a.lineTo(c+d*Math.cos(u),h+d*Math.sin(u)),a.stroke()}});s.colorSpace=En;let r=new Map;function o(a,l){if(!a||a.userData.worn)return;if(a.userData.worn=!0,!a.roughnessMap){let d=a.map||l;if(!r.has(d)){let u=i(n,n,f=>{f.drawImage(s.image,0,0),a.map?.image&&(f.globalAlpha=.23,f.drawImage(a.map.image,0,0,n,n));let m=f.getImageData(0,0,n,n),_=m.data;for(let g=0;g<_.length;g+=4)_[g]=_[g+1]=_[g+2]=Math.min(255,22+1.02*_[g+1]+(e()-.5)*(l==="cloth"?34:12));f.putImageData(m,0,0)});u.colorSpace=En,a.map&&(u.repeat.copy(a.map.repeat),u.wrapS=a.map.wrapS,u.wrapT=a.map.wrapT),r.set(d,u)}a.roughnessMap=r.get(d),a.roughness=Math.min(1,a.roughness*1.27)}let c=a.onBeforeCompile,h=a.customProgramCacheKey()+"-age-"+l;a.customProgramCacheKey=()=>h,a.onBeforeCompile=function(d,u){c.call(this,d,u),d.uniforms.patinaField={value:s};let f=l==="tea"||l==="novel",m=l==="cloth",_=l==="metal",g=l==="floor",v=f?`
 vec2 q=`+(l==="tea"?"p.xz-vec2(.587,1.58)":"mat2(.9928,-.11971,.11971,.9928)*(p.xz-vec2(.99,2.79))")+`;
 float d=length(q-`+(l==="tea"?"vec2(-.156,.231)":"vec2(-.261,.119)")+`);
 float ringAA=max(.001,fwidth(d));
 float track=(1.-smoothstep(.0008,.0027+ringAA,abs(d-`+(l==="tea"?".041":".052")+`+.0019*(f.b-.5))))*smoothstep(.27,.64,f.b)*ay;
 diffuseColor.rgb*=1.-track*vec3(.17,.24,.31);
 wearLevel+=track*.86;
 `:"";d.fragmentShader=`uniform sampler2D patinaField;
`+d.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 {
 vec3 p=cameraPosition-vec3(vec4(vViewPosition,0.)*viewMatrix);
 vec3 a=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));
 float ay=smoothstep(.83,.99,a.y);
 vec3 f=texture2D(patinaField,vec2(p.x+p.y*.63,p.z+p.y*.87+p.x*.18)*`+(_?"7.3":m?"1.35":"1.91")+`).rgb;
 float bevel=smoothstep(.012,.19,1.-max(max(a.x,a.y),a.z));
 float wearLevel=`+(g?"ay*(.24+.56*smoothstep(.35,.68,f.b))":m?"(.25+.55*ay)*smoothstep(.21,.76,f.b)":"bevel*smoothstep(.29,.69,f.b)+f.r*.62")+`;
 `+v+`
 diffuseColor.rgb*=1.+(f.b-.5)*.24;
 diffuseColor.rgb=mix(diffuseColor.rgb,`+(m?"vec3(.47,.35,.27)":_?"vec3(.55,.38,.18)":l==="lacquer"?"vec3(.34,.048,.023)":"vec3(.54,.277,.118)")+",clamp(wearLevel*"+(m?".092":g?".048":_?".19":".32")+`,0.,.48));
 roughnessFactor=clamp(roughnessFactor+(f.g-.72)*.32+f.r*.096+wearLevel*`+(g||_||m?"-.133":".159")+","+(m?".79":".105")+`,.99);
 }
 `)}}return o}function Qf({desk:i,stand:t,paint:e,mesh:n,mat:s,add:r,box:o,ball:a,cyl:l,ring:c,rod:h,smudge:d,wear:u,combine:f}){let m=s(14730653),_=s(13684417,{metalness:.59,roughness:.25}),g=s(13998407,{metalness:.47,roughness:.32}),p=s(1337182,{roughness:.31});u(g,"metal"),u(_,"metal"),u(p,"lacquer");function v(x,y,z,L,B,N,W){let U=n(new ze(B,N),s(16777215,{map:W,roughness:.79}),y,z,L,x);U.rotation.x=-Math.PI/2,U.castShadow=!1}let T=r(new He,.251,.7376,-.011,t);T.name="\u041A\u043B\u044E\u0447\u0438 \u043E\u0442 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B",d(t,.252,.7373,.03,.139,.24,.84),c(0,.007,0,.02,.0017,_,T);for(let[x,y,z]of[[-2.67,_,.003],[2.65,g,.002],[-1.88,_,.004]]){let L=r(new He,0,z,0,T);L.rotation.y=x,c(0,0,.028,.011,.0022,y,L),o(0,0,.059,.009,.003,.045,y,8e-4,L),o(.003,.0016,.061,.002,.001,.04,y,0,L);for(let B=0;B<4;B++)o(-.005,0,.06+.005*B,.003+B%2*.004,.0028,.003,y,0,L);f(L)}let M=r(new He,0,.005,.015,T);M.rotation.y=.21,o(0,0,.048,.045,.008,.088,p,.004,M),c(0,.004,.013,.0035,.001,g,M),v(M,0,.0042,.054,.035,.051,e(192,280,x=>{x.fillStyle="#efe2be",x.fillRect(0,0,192,280),x.strokeStyle="#8c7655",x.lineWidth=5,x.strokeRect(7,7,178,266),x.fillStyle="#263a56",x.font="italic bold 128px Georgia",x.fillText("42",24,182)}));let R=r(new He,-.254,.5545,.309,i);R.rotation.y=.15,R.name="\u041E\u0442\u043A\u0440\u044B\u0442\u043A\u0430 \u0438\u0437 \u0421\u043E\u0447\u0438",d(i,-.254,.554,.309,.235,.31,.76),o(0,0,0,.161,.0013,.215,m,4e-4,R),v(R,0,8e-4,0,.161,.215,e(600,800,x=>{x.fillStyle="#ffedcd",x.fillRect(0,0,600,800),x.beginPath(),x.rect(23,23,554,754),x.clip();let y=(z,L,B,N,W)=>{x.fillStyle=z,x.fillRect(L,B,N,W)};y("#6fc2be",0,0,600,800),x.fillStyle="#f9d888",x.beginPath(),x.arc(227,276,136,0,7),x.fill();for(let z=0;z<3;z++){x.beginPath(),x.moveTo(0,500);for(let L=0;L<=610;L+=23)x.lineTo(L,383+41*z-91*Math.sin(L*.006+z*.83)-L*.11+12*Math.sin(L*.042));x.lineTo(600,520),x.fillStyle=["#7b9ba0","#427589","#1b4754"][z],x.fill()}y("#178194",0,482,600,330);for(let z=0;z<35;z++)y("#e3d69b",160+Math.sin(z*53)*72,485+z*5,13+z%5*21,3);x.fillStyle="#fff0ce",x.beginPath(),x.moveTo(296,569),x.lineTo(369,569),x.lineTo(367,435),x.fill(),x.strokeStyle="#193e41",x.lineWidth=19,x.beginPath(),x.moveTo(31,810),x.quadraticCurveTo(58,554,111,362),x.stroke();for(let z=0;z<14;z++){let L=111+194*Math.sin(z*2),B=362+180*Math.cos(z*2);x.beginPath(),x.moveTo(111,362),x.quadraticCurveTo(L,B-95,L,B),x.quadraticCurveTo(L-25,B-48,111,362),x.fillStyle="#183f3b",x.fill()}x.fillStyle="#fff4d9",x.font="italic bold 116px Georgia",x.fillText("\u0421\u043E\u0447\u0438",67,153);for(let z=0;z<9800;z++)y("rgba(255,244,198,.19)",z*319.31%600,z*z*17.123%800,2,2)}));let D=r(new He,-.309,.556,.388,i);D.rotation.y=-.29,v(D,0,0,0,.084,.041,e(480,240,x=>{x.fillStyle="#f7c698",x.fillRect(0,0,480,240),x.fillStyle=x.strokeStyle="#a53a24",x.lineWidth=5,x.strokeRect(13,14,454,212),x.font="bold 43px Arial",x.fillText("\u0422\u0420\u0410\u041C\u0412\u0410\u0419",29,68),x.fillText("3 \u043A\u043E\u043F.",326,68),x.font="bold 88px monospace",x.fillText("384 762",51,173)}))}async function td(i,t){let e={};return await Promise.all(["pine","fir","reveal","muzzle","tabby","flank","plafond","pearl","elm","madder","lime","enamel","linen","bakelite","brass","weft","sofa"].map(async n=>{let s=await i.loadAsync(t("room/"+n+".webp"));s.name=n,s.anisotropy=6,s.wrapS=s.wrapT=n==="weft"?hi:Xi,s.colorSpace=n==="weft"?En:Ke,n==="weft"&&s.repeat.set(.5,.5),e[n]=s})),e}function Ms(i,t,e,n,s,r,o=!1,a=0,l=0){let c=i.geometry.attributes.uv;for(let h=0;h<c.count;h++){let d=Math.floor(3*h/c.count),u=c.getX(h)*(d===0?n:t),f=c.getY(h)*(d===1?n:e),m=o&&d!==1;c.setXY(h,a+(m?f:u)/s,l+(m?u:f)/r)}return i}function ed({box:i,mat:t,maps:e,brass:n,rod:s,cyl:r,ball:o}){let a=t(16775406,{map:e.fir,bumpMap:e.fir,bumpScale:.00125,roughness:.53}),l=t(11175273,{map:e.fir,roughness:.41}),c=t(16774628,{map:e.fir,bumpMap:e.fir,bumpScale:85e-5,roughness:.44}),h=0;function d(u,f,m,_,g,p,v=a,T=.006,M=g>_){h++;let R=i(u,f,m,_,g,p,v,T);return Ms(R,_,g,p,2.62,.5,M,.111+h*.3083%1,.064+h*.1734%.68)}for(let u of[-1.66,-.87,-.21,.43,1.08])d(u,u<-.85?1.31:1.75,.026,.072,u<-.85?2.62:1.7,.14,a,.008);for(let u of[.95,2.58])d(-.29,u,.03,2.8,.084,.14,a,.008);d(.75,2.04,.04,.62,.045,.095),d(-1.26,.47,.02,.78,.94,.096,l,.01),d(-1.26,.48,.074,.63,.74,.03,a,.014,!0);for(let u of[-1.597,-.923])d(u,.47,.087,.038,.835,.03,c,.008);for(let u of[.074,.87])d(-1.26,u,.087,.643,.038,.03,c,.008);d(.13,.928,.18,2.04,.075,.52,c,.012),d(.13,.887,.414,2.018,.026,.032,l,.006);for(let[u,f]of[[-1.624,-.906],[-.834,-.246],[-.174,.394],[.466,1.044]]){let m=u<.4?[[.992,2.538]]:[[.992,2.018],[2.062,2.538]];for(let[_,g]of m){for(let p of[u+.008,f-.008])d(p,(_+g)/2,.086,.016,g-_,.029,c,.004);for(let p of[_+.008,g-.008])d((u+f)/2,p,.086,f-u-.032,.016,.029,c,.004);for(let p of[u-.008,f+.008])d(p,(_+g)/2,.096,.008,g-_,.009,l,.003)}}for(let u of[-.9,.407]){i(u,1.33,.115,.045,.18,.018,n,.009),s([u,1.39,.116],[u,1.39,.185],.011,n),r(u,1.33,.185,.013,.012,.123,l),o(u,1.267,.185,.014,.013,.015,n);for(let f of[1.26,1.405])o(u,f,.124,.0045,.0045,.0029,l)}for(let u of[.29,1.49,2.4]){r(-1.651,u,.117,.017,.017,.127,n);for(let f of[-.051,0,.051])r(-1.651,u+f,.117,.018,.018,.005,l)}}function nd(i,t){return i(1536,384,(e,n,s)=>{for(let a=0;a<4;a++)e.drawImage(t.image,a*s,0,s,s);let r=e.getImageData(0,0,n,s),o=r.data;for(let a=0;a<n;a++){let l=.58+.42*Math.abs(Math.sin(a*Math.PI*64/n));for(let c=0;c<s;c++){let h=4*(n*c+a);o[h]*=l,o[h+1]*=l,o[h+2]*=l}}e.putImageData(r,0,0)})}function id({maps:i,mat:t,box:e,ball:n,brass:s,cyl:r,ring:o,rod:a}){let l=t(16772324,{map:i.elm,bumpMap:i.elm,bumpScale:.00125,roughness:.43}),c=t(16773363,{map:i.elm,roughness:.49}),h=t(16765072,{map:i.pine,bumpMap:i.pine,bumpScale:5e-4,roughness:.45}),d=t(11698554,{map:i.madder,roughness:.464}),u=t(16772834,{map:i.madder,roughness:.5}),f=t(16774127,{map:i.pearl,bumpMap:i.pearl,bumpScale:.0011,roughness:.57}),m=t(12224108,{map:i.pearl,roughness:.55}),_=t(2693395,{roughness:.68}),g=t(10782320,{map:i.brass,roughness:.36,metalness:.45}),p=t(16775666,{map:i.reveal,roughness:.62}),v=t(13350297,{map:i.reveal,roughness:.57}),T=t(15454892,{map:i.fir,roughness:.5}),M=1;function R(L,B,N,W,U,G,K,$=.006,pt=U>W){let ht=e(L,B,N,W,U,G,K,Math.min(W*.38,U*.38,$));return Ms(ht,W,U,G,...K===f||K===m||K===p||K===v?[1.09,.348]:K===c?[.831,.623]:K===u||K===d?[.391,.182]:[.928,.349],pt,M*.337%1,M++*.151%1)}let D=-1.32;R(D,1.094,5.75,1.155,2.184,.079,d);for(let L of[-1,1])R(D+.497*L,1.094,5.692,.156,2.172,.043,l),R(D+.426*L,1.095,5.664,.012,2.172,.014,d,.002);for(let[L,B]of[[.084,.157],[1.08,.174],[2.089,.172]])R(D,L,5.691,.844,B,.044,L>1.3?l:u);for(let L of[.577,1.585]){R(D,L,5.686,.824,.824,.034,d,.007),R(D,L,5.669,.739,.739,.035,c,.01,!0);for(let[B,N,W,U]of[[.408,.02,5.658,d],[.389,.023,5.649,u],[.376,.009,5.643,h],[.366,.011,5.649,d]])for(let G of[-1,1])R(D+G*B,L,W,N,2*B+N,.026,U,.004),R(D,L+G*B,W,2*B-N,N,.026,U,.004)}for(let L of[-1,1])R(D+.629*L,1.137,5.683,.103,2.274,.135,f,.008),R(D+.592*L,1.123,5.612,.017,2.246,.019,m,.004),R(D+.658*L,1.127,5.609,.019,2.254,.022,f,.007);R(D,2.244,5.678,1.362,.115,.145,f,.009),R(D,2.274,5.605,1.372,.02,.026,f,.006),R(D,2.208,5.603,1.207,.018,.022,m,.005),R(D,.017,5.641,1.207,.034,.195,l,.009);let x=D+.487,y=1.088;function z(L,B,N,W,U,G){let K=r(L,B,N,W,W,U,G);return K.rotation.x=Math.PI/2,K}e(x,y-.044,5.654,.072,.225,.02,g,.009);for(let L of[y-.152,y+.065])z(x,L,5.656,.036,.017,g),n(x,L,5.644,.006,.006,.004,s),e(x,L,5.64,.008,.0016,.001,_).rotation.z=.76;z(x,y,5.641,.048,.013,s),z(x,y,5.63,.036,.011,g),z(x,y,5.604,.017,.05,s),o(x,y,5.623,.027,.005,s).rotation.x=0,n(x,y,5.565,.046,.046,.043,s),z(x,y-.096,5.642,.011,.006,_),e(x,y-.11,5.639,.011,.023,.005,_,.002);for(let L of[.303,1.879]){r(D-.573,L,5.644,.015,.015,.133,g);for(let B of[-.067,0,.067])r(D-.573,L+B,5.644,.017,.017,.009,s)}for(let L of[-1.714,1.132]){let B=L<0?2.654:1.689;R(L,2.615-B*.5,.04,.055,B,.091,p,.006),R(L+(L<0?-.029:.029),2.615-B*.5,.076,.012,B,.021,v,.004)}R(-.29,2.645,.041,2.912,.054,.1,p,.007),R(-.29,2.673,.082,2.928,.014,.025,v,.004),R(.13,.905,.439,2.053,.012,.014,T,.004)}function Gx(i,t){if(!t)return i;let e=document.createElement("canvas"),n=e.width=i.naturalWidth,s=e.height=i.naturalHeight,r=e.getContext("2d");r.drawImage(i,0,0);function o(c,h,d,u,f,m,_,g=0,p=0){r.save(),r.font=m+' 120px "Arial Black",Arial,sans-serif',r.textAlign="center",r.textBaseline="alphabetic";let v=r.measureText(c);r.translate(h*n,d*s),r.transform(1,0,g,1,0,0),r.scale(u*n/v.width,f*s/Math.max(v.actualBoundingBoxAscent,1)),r.fillStyle=_,p&&(r.lineWidth=p,r.strokeStyle="#120e15",r.strokeText(c,0,0)),r.fillText(c,0,0),r.restore()}function a(c,h){let d=r.createLinearGradient(0,0,0,s);d.addColorStop(0,"#000915ef"),d.addColorStop(c,"#00061000"),d.addColorStop(h,"#00031100"),d.addColorStop(1,"#000414f9"),r.fillStyle=d,r.fillRect(0,0,n,s)}function l(c,h,d){let u=r.createLinearGradient(0,c*s,0,h*s);return d.forEach(([f,m])=>u.addColorStop(f,m)),u}if(t==="kino"&&(o("\u041A\u0418\u041D\u041E",.5,.183,.838,.138,"1000","#16171a"),o("\u0417 \u0412 \u0415 \u0417 \u0414 \u0410    \u041F \u041E    \u0418 \u041C \u0415 \u041D \u0418    \u0421 \u041E \u041B \u041D \u0426 \u0415",.5,.927,.829,.024,"900","#f0dfc0"),o("\u041B \u0415 \u041D \u0418 \u041D \u0413 \u0420 \u0410 \u0414   \u2022   \u0420 \u041E \u041A - \u041A \u041B \u0423 \u0411",.5,.966,.496,.012,"bold","#e24932")),t==="car"&&(o("DIABLO",.255,.165,.435,.107,"1000","#1b1732",-.24),o("S U P E R    C A R S",.161,.217,.234,.024,"900","#2e2342"),o("V 1 2    /    5 . 7     \u2022     I T A L I A",.754,.949,.392,.021,"900","#f5e1c4")),t==="arena"||t==="orbit"){let c=t==="arena";a(.21,.661),o(c?"J A C K   L E O N":"A N N A   R I V E R S",.5,.086,.854,.055,"900",c?"#f25931":"#ffb989",-.05,2);let h=c?"RED TIGER":"LAST ORBIT",d=c?[[0,"#fff5b4"],[.46,"#ffc450"],[.52,"#ee7118"],[.76,"#e53211"],[1,"#932008"]]:[[0,"#b1daff"],[.35,"#f9fcff"],[.51,"#afc1ef"],[.52,"#202043"],[.75,"#617dbc"],[1,"#fffaff"]];o(h,.503,.893,.9,.09,"1000",c?"#400907":"#36559e",c?-.22:-.13,7),o(h,.5,.884,.9,.09,"1000",l(.792,.884,d),c?-.22:-.13,2),o(c?"D R A G O N    C I T Y    P I C T U R E S":"C O S M O S    P I C T U R E S",.5,.923,.476,.011,"800","#ecded1"),o(c?"JACK LEON   \u2022   RED TIGER   \u2022   WITH MARK LEE AND RAY SATO   \u2022   MUSIC BY A. ROSS":"ANNA RIVERS   \u2022   LAST ORBIT   \u2022   WITH JON CROSS AND M. LANE   \u2022   MUSIC BY C. ELLIS",.5,.943,.775,.0115,"bold","#c5c6cf"),o(c?"A DRAGON CITY PRODUCTION   \u2022   DIRECTED BY T. RAY":"AN AURORA PRODUCTION   \u2022   DIRECTED BY S. DALTON",.5,.96,.503,.01,"bold","#c5c6cf"),o("S T E R E O",.099,.97,.103,.008,"900","#edf0eb"),o("V H S",.907,.97,.082,.011,"900","#edf0eb")}return t==="sea"&&o("\u041D\u0410 \u042E\u0413!",.554,.174,.652,.095,"900","#083951",-.086),e}async function sd({scene:i,asset:t,wood:e,walnut:n,brass:s,box:r,mesh:o,ball:a,combine:l,paint:c}){let h=Math.PI,d=[["\u0422\u0435\u0440\u043C\u0438\u043D\u0430\u0442\u043E\u0440","terminator.png",null],["\u041A\u0440\u0430\u0441\u043D\u044B\u0439 \u0442\u0438\u0433\u0440","print-arena.jpg","arena"],["\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u043E\u0440\u0431\u0438\u0442\u0430","print-orbit.jpg","orbit"],["\u041A\u0438\u043D\u043E","print-band.jpg","kino"],["Diablo","print-car.jpg","car"],["\u0423\u0442\u0440\u043E \u0432 \u0441\u043E\u0441\u043D\u043E\u0432\u043E\u043C \u043B\u0435\u0441\u0443","forest.jpg",null],["\u0414\u0435\u0432\u044F\u0442\u044B\u0439 \u0432\u0430\u043B","wave.jpg",null],["\u041D\u0430 \u044E\u0433!","print-sea.jpg","sea"]],u=await Promise.all(d.map(async([N,W,U])=>{let G=new Image;G.src=t("room/"+W),await G.decode();let K=Gx(G,U),$=new Pn(K);return $.colorSpace=Ke,$.anisotropy=8,{name:N,surface:K,texture:$,ratio:K.width/K.height}})),f=new ln({color:12296308,metalness:.48,roughness:.36}),m=new ln({color:15323810,roughness:.86}),_=new ln({color:3152656,roughness:.6}),g=new ln({color:14792556,roughness:.33,metalness:.29}),p=[],v=c(192,192,(N,W,U)=>{for(let G=0;G<24;G++)N.fillStyle="rgba(0,0,0,.052)",N.fillRect(G,G,W-2*G,U-2*G)}),T=new Tn({map:v,transparent:!0,opacity:.66,depthWrite:!1});function M(N,W,U,G,K,$){let pt=new He;return pt.name=u[N].name,pt.position.set(W,U,G),pt.rotation.set(0,K,$,"YXZ"),i.add(pt),p.push([pt,"print"+N]),pt}function R(N,W,U,G=0){let K=o(new ze(W*1.14,U*1.14),T,G,-G,8e-4,N);K.castShadow=K.receiveShadow=!1}function D(N,W,U,G,K=1){let{texture:$}=u[N],pt=new ln({map:$,emissiveMap:$,emissive:16777215,emissiveIntensity:.065*K,roughness:.64});u[N].material=pt,u[N].tint=K;let ht=o(W,pt,0,0,G,U);return ht.castShadow=!1,ht}function x(N,W,U,G){let K=5473+N*817,$=()=>(K=Math.imul(K,1664525)+1013904223>>>0)/4294967296,pt=c(384,Math.round(384*G/U),(ct,Tt,Ot)=>{ct.drawImage(u[N].surface,0,0,Tt,Ot);let qt=ct.getImageData(0,0,Tt,Ot),vt=qt.data;for(let Lt=0;Lt<Ot;Lt++)for(let Gt=0;Gt<Tt;Gt++){let jt=Gt/Tt,It=Lt/Ot,Ct=(Lt*Tt+Gt)*4,pe=(vt[Ct]*.23+vt[Ct+1]*.68+vt[Ct+2]*.09)/255,Vt=Math.exp(-100*Math.min(Math.abs(jt-.5),Math.abs(It-.5))),oe=Math.exp(-42*Math.min(jt,1-jt,It,1-It)),_e=7*Math.sin(20*jt+3*Math.sin(It*8+N))+5*Math.sin(37*It-7*jt+N),Rt=120+pe*25+_e+Vt*31+oe*32+12*($()-.5);vt[Ct]=vt[Ct+1]=vt[Ct+2]=Rt}ct.putImageData(qt,0,0)});pt.wrapS=pt.wrapT=Wn,pt.colorSpace=En,W.roughnessMap=pt,W.roughness=.91;let ht=W.onBeforeCompile;W.onBeforeCompile=function(ct,Tt){ht.call(this,ct,Tt),ct.fragmentShader=ct.fragmentShader.replace("#include <opaque_fragment>",`
   // Reflected window, broadened by the paper finish. Occlusion from the sill.
   vec3 sheetP=cameraPosition-vec3(vec4(vViewPosition,0.)*viewMatrix);
   vec3 sheetR=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
   vec2 glass=sheetP.xy+sheetR.xy*sheetP.z/max(.08,-sheetR.z);
   float spread=.14+roughnessFactor*roughnessFactor*2.7;
   vec2 rim=smoothstep(vec2(-spread),vec2(spread),vec2(1.34,.76)-abs(glass-vec2(-.29,1.76)));
   float glint=rim.x*rim.y*smoothstep(.15,.55,-sheetR.z)*pow(1.-roughnessFactor,2.);
   outgoingLight+=vec3(.022,.048,.083)*glint;
   #include <opaque_fragment>
   `)}}function y(N,W,U,G,K,$,pt){let ht=M(N,W,U,G,K,pt),ct=$/u[N].ratio;R(ht,$,ct,.003);let Tt=new ze($,ct,54,60),Ot=Tt.attributes.position;for(let qt=0;qt<Ot.count;qt++){let vt=Ot.getX(qt)/$,Lt=Ot.getY(qt)/ct,Gt=.002*Math.exp(-Math.abs(Lt)*124)+.0018*Math.exp(-Math.abs(vt)*125),jt=Math.pow(Math.max(0,Math.abs(vt)*2-.68)/.32,2)*.0046*(.45+.55*Math.sin(16*Lt+N))+.0012*Math.sin(vt*19-Lt*6),It=.012*Math.pow(Math.max(0,(vt-Lt-.8)*5),2);Ot.setZ(qt,.003+jt+Gt+It)}Tt.computeVertexNormals(),x(N,D(N,Tt,ht,.002,1.52).material,$,ct);for(let qt of[-1,1])for(let vt of[-1,1]){let Lt=a(qt*($*.5-.017),vt*(ct*.5-.017),qt===1&&vt===-1?.013:.006,.0058,.0058,.003,f,ht);Lt.castShadow=!1}l(ht)}function z(N,W,U,G,K){let $=M(N,W,U,G,h,0),pt=K/u[N].ratio;R($,K+.15,pt+.15,.012);let ht=r(0,0,.022,K+.123,pt+.123,.042,n,.006,$);function ct(Tt,Ot,qt,vt,Lt){let Gt=K*.5+Tt,jt=pt*.5+Tt;for(let It of[-1,1])r(0,jt*It,Ot,2*Gt+qt,qt,vt,Lt,.001,$),r(Gt*It,0,Ot,qt,2*jt-qt,vt,Lt,.001,$)}ct(.06,.046,.008,.015,_),ct(.053,.047,.005,.017,s),ct(.039,.052,.022,.021,e),ct(.026,.05,.005,.013,g),ct(.018,.048,.009,.012,_),ct(.009,.049,.008,.008,s),ct(.0025,.046,.006,.007,m),D(N,new ze(K,pt),$,.044,1.12),l($)}y(0,-1.32,1.587,5.627,h,.527,-.009),y(1,-2.445,1.54,5.785,h,.483,.023),y(2,-.311,1.617,5.785,h,.505,-.016),y(3,-2.993,1.804,.734,h/2,.521,-.009),y(4,2.994,1.457,.735,-h/2,.68,.01),y(7,-2.993,1.507,4.995,h/2,.498,.014),z(5,.623,1.828,5.783,.85),z(6,1.732,1.888,5.783,.912);let L=new Pi(16762514,1.04,5,.88,.86,1.75);L.position.set(-1.92,2.26,3.98),L.target.position.set(-1.29,1.17,5.74);let B=new Pi(10209275,2.24,5,1.04,.84,1.9);return B.position.set(-.379,2.05,3.999),B.target.position.set(-1.274,1.581,5.7),i.add(L,B,L.target,B.target),{pictures:u,patches:p,update(N){L.intensity=3.16*N;for(let W of u)W.material.emissiveIntensity=W.tint*(.039+.039*N)}}}var Mo=new J;function Zn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Mo.copy(t),Mo[n]=0,Mo.normalize();let c=.5*o/(o+a),h=1-Mo.angleTo(i)/l;return Math.sign(Mo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var ts=class i extends wn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new J,c=new J,h=new J(t,e,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,m=d.length/6,_=new J,g=.5/o;for(let p=0,v=0;p<d.length;p+=3,v+=2)switch(l.fromArray(d,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[p+0]=h.x*Math.sign(l.x)+c.x*r,d[p+1]=h.y*Math.sign(l.y)+c.y*r,d[p+2]=h.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/m)){case 0:_.set(1,0,0),f[v+0]=Zn(_,c,"z","y",r,n),f[v+1]=1-Zn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),f[v+0]=1-Zn(_,c,"z","y",r,n),f[v+1]=1-Zn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),f[v+0]=1-Zn(_,c,"x","z",r,t),f[v+1]=Zn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[v+0]=1-Zn(_,c,"x","z",r,t),f[v+1]=1-Zn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[v+0]=1-Zn(_,c,"x","y",r,t),f[v+1]=1-Zn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),f[v+0]=Zn(_,c,"x","y",r,t),f[v+1]=1-Zn(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function rd({scene:i,desk:t,tv:e,novel:n,wood:s,walnut:r,brass:o,ivory:a,black:l,paint:c,smudge:h,maps:d}){let u=Math.PI,f=2*u,m=Math.sin,_=Math.cos,g=381,p=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296,v=new Map;function T(I,xt=.54,At=0){if(typeof I!="number")return I;let St=I+"-"+xt+"-"+At;return v.has(St)||v.set(St,new ln({color:I,roughness:xt,metalness:At})),v.get(St)}let M=T(16772545,.42),R=T(1513504,.44),D=T(14196044,.26,.4),x=T(10926271,.29,.45),y=T(9447457,.27),z=T(12598054,.25),L=T(3618871,.4),B=T(14993566,.82);function N(I,xt,At,St,bt){return I.add(xt),xt.position.set(At,St,bt),xt}function W(I,xt,At=0,St=0,bt=0,Bt=0){let Yt=N(I,new He,At,St,bt);return Yt.name=xt,Yt.rotation.y=Bt,Yt}function U(I,xt,At,St,bt,Bt){let Yt=N(I,new Ye(xt,T(At)),St,bt,Bt);return Yt.receiveShadow=!0,Yt}function G(I,xt,At,St,bt,Bt,Yt,ge,xe=0){return U(I,xe?new ts(bt,Bt,Yt,1,xe):new wn(bt,Bt,Yt),ge,xt,At,St)}function K(I,xt,At,St,bt,Bt,Yt,ge,xe=14){let be=U(I,new On(1,xe,9),ge,xt,At,St);return be.scale.set(bt,Bt,Yt),be}function $(I,xt,At,St,bt,Bt,Yt,ge=bt,xe=24){return U(I,new Zi(bt,ge,Bt,xe),Yt,xt,At,St)}function pt(I,xt,At,St,bt,Bt,Yt,ge=32){let xe=$(I,xt,At,St,bt,Bt,Yt,bt,ge);return xe.rotation.x=u/2,xe}function ht(I,xt,At,St,bt,Bt,Yt,ge=!1,xe=36){let be=U(I,new Ri(bt,Bt,6,xe),Yt,xt,At,St);return ge&&(be.rotation.x=u/2),be}function ct(I,xt,At,St,bt=16){let Bt=new In(xt.map(Yt=>new J(...Yt)));return U(I,new di(Bt,bt,At,5,!1),St,0,0,0)}let Tt=document.createElement("canvas");Tt.width=Tt.height=2048;let Ot=Tt.getContext("2d"),qt=new Pn(Tt);qt.colorSpace=Ke,qt.anisotropy=8;let vt=new ln({map:qt,alphaTest:.32,side:ke,roughness:.72}),Lt=0,Gt=0,jt=0;function It(I,xt,At){if(Lt+I+8>2048&&(Lt=0,Gt+=jt,jt=0),Gt+xt+8>2048)throw Error("Not enough space in the texture atlas");let St=Lt+4,bt=Gt+4;return Lt+=I+8,jt=Math.max(jt,xt+8),Ot.save(),Ot.translate(St,bt),Ot.beginPath(),Ot.rect(0,0,I,xt),Ot.clip(),At(Ot,I,xt),Ot.restore(),(Bt,Yt,ge,xe,be,Je,qe=!1)=>{let rn=new ze(be,Je),E=rn.attributes.uv;for(let _t=0;_t<E.count;_t++)E.setXY(_t,(St+1+E.getX(_t)*(I-2))/2048,1-(bt+xt-1-E.getY(_t)*(xt-2))/2048);let nt=U(Bt,rn,vt,Yt,ge,xe);return qe&&(nt.rotation.x=-u/2),nt}}let Ct=(I,xt,At,St,bt,Bt)=>{I.fillStyle=xt,I.fillRect(At,St,bt,Bt)},pe=(I,xt,At,St,bt)=>{I.fillStyle=xt,I.beginPath(),I.arc(At,St,bt,0,f),I.fill()},Vt=(I,xt,At,St,bt,Bt)=>{I.fillStyle=xt,I.font=Bt,I.textAlign="center",I.textBaseline="middle",I.fillText(At,St,bt)};function oe(I,xt,At,St,bt,Bt){I.beginPath(),I.arc(xt,At,St,0,f),I.strokeStyle=Bt,I.lineWidth=bt,I.stroke()}let _e=It(512,512,I=>{I.translate(256,256);let xt="#f9ebce";for(let At=0;At<80;At+=2)oe(I,0,0,At,1.5,xt);for(let[At,St,bt]of[[77,125,24],[129,189,32],[194,245,40]]){for(let Bt of[At-2,At+1,At+4,St-6,St-2])oe(I,0,0,Bt,2.4,xt);for(let Bt=0;Bt<bt;Bt++){I.rotate(f/bt);for(let Yt of[-.11,.11]){I.save(),I.translate((At+St)*.5,0),I.rotate(Yt);for(let ge of[1,.75])I.beginPath(),I.ellipse(0,0,(St-At)*.49*ge,At*u/bt*ge,0,0,f),I.lineWidth=2.2,I.strokeStyle=xt,I.stroke();I.restore()}pe(I,xt,At,0,4),bt===40&&(oe(I,244,0,8,2.4,xt),pe(I,xt,252,0,3))}}}),Rt=(I,xt,At,St,bt,Bt,Yt=.9)=>h(I,xt,At+7e-4,St,bt,Bt,Yt),Nt=[];function A(I,xt,At,St,bt,Bt=0){let Yt=W(I,xt,At,St,bt,Bt);return Nt.push(Yt),Yt}let st=A(i,"\u041F\u0440\u0435\u0434\u043C\u0435\u0442\u044B \u043D\u0430 \u0441\u0442\u0435\u043D\u0430\u0445",0,0,0),rt=A(i,"\u0422\u0435\u043B\u0435\u0444\u043E\u043D\u043D\u044B\u0439 \u0441\u0442\u043E\u043B\u0438\u043A",-2.565,0,.435,.145);for(let I of[-.253,.253])for(let xt of[-.164,.164])$(rt,I,.113,xt,.03,.19,r,.019,12),$(rt,I,.032,xt,.021,.027,o,.019,12);G(rt,0,.44,0,.605,.535,.41,s,.013).castShadow=!0,G(rt,0,.715,0,.651,.044,.458,r,.012),G(rt,0,.349,.203,.56,.298,.03,r,.011),G(rt,0,.349,.222,.523,.26,.017,s,.007),G(rt,0,.593,.206,.553,.156,.034,r,.009);for(let I of[.35,.59]){for(let xt of[-.061,.061])pt(rt,xt,I,.236,.012,.028,D);G(rt,0,I,.251,.149,.013,.012,D,.004)}Rt(rt,0,.006,0,1.03,.82),_e(rt,.008,.738,0,.452,.423,!0);let lt=W(rt,"\u0414\u0438\u0441\u043A\u043E\u0432\u044B\u0439 \u0442\u0435\u043B\u0435\u0444\u043E\u043D",-.026,.741,-.004,.095);Rt(lt,0,1e-4,0,.369,.275),G(lt,0,.02,0,.23,.04,.22,y,.018);let Mt=G(lt,0,.055,-.008,.226,.069,.203,z,.028);Mt.rotation.x=.225,G(lt,0,.1,-.063,.21,.069,.092,z,.023);let Dt=W(lt,"\u0414\u0438\u0441\u043A",0,.088,.032);Dt.rotation.x=-1.24,pt(Dt,0,0,0,.075,.009,R,48),ht(Dt,0,0,.004,.073,.0023,x),pt(Dt,0,0,.005,.05,.005,M),pt(Dt,0,0,.008,.033,.004,z),It(320,320,(I,xt,At)=>{pe(I,"#e7d8b8",160,160,151),oe(I,160,160,145,3,"#846341"),pe(I,"#8f2f25",160,160,93),pe(I,"#f1e2bb",160,160,57),oe(I,160,160,50,2,"#674f3e"),Vt(I,"#4e281c","\u0422\u0415\u041B.",160,141,"bold 17px serif"),Vt(I,"#282425","\u2022  \u2022  \u2022",160,173,"20px serif");for(let St=0;St<10;St++){let bt=.31+St*.524;pe(I,"#342c26",160+118*_(bt),160-118*m(bt),23),Vt(I,"#fff6d8",(St+1)%10,160+118*_(bt),160-118*m(bt),"bold 30px serif")}})(Dt,0,0,.011,.147,.147),G(Dt,.054,-.02,.015,.04,.008,.006,x,.002).rotation.z=-.49;for(let I of[-.096,.096])G(lt,I,.133,-.067,.038,.059,.089,z,.016),K(lt,I*1.32,.152,-.065,.047,.048,.045,y),$(lt,I*1.32,.124,-.065,.043,.019,z,.047),$(lt,I*1.32,.115,-.065,.046,.006,R);G(lt,0,.18,-.067,.26,.043,.049,z,.019);let ne=[[.154,.154,-.064],[.195,.132,-.04],[.216,.054,.03]];for(let I=0;I<178;I++){let xt=I/177,At=xt*f*22;ne.push([.211+.011*_(At)-.02*xt,.017+.011*m(At)+Math.sin(xt*5)*.005,.046+xt*.156])}ne.push([.187,.018,.263],[.176,-.04,.295],[.12,-.134,.292],[.073,-.089,.289],[.066,-.03,.282],[.074,.015,.284],[.081,.018,.193],[.09,.024,.094]),ct(lt,ne,.00285,y,265),ct(rt,[[-.03,.747,-.106],[-.117,.743,-.231],[-.147,.62,-.25],[-.223,.028,-.215],[-.408,.024,-.193]],.004,R,22);let Y=W(rt,"\u0417\u0430\u043F\u0438\u0441\u043D\u0430\u044F \u043A\u043D\u0438\u0436\u043A\u0430",-.215,.741,.043,-.19);G(Y,0,.012,0,.122,.021,.193,3491909,.004),G(Y,0,.014,.006,.12,.012,.19,B),G(Y,0,.023,0,.123,.004,.194,3560781,.001),It(150,90,I=>{Ct(I,"#36534d",0,0,150,90),Vt(I,"#ffc980","\u0410\u0414\u0420\u0415\u0421\u0410",75,41,"bold 24px serif"),Ct(I,"#cea663",22,62,107,2)})(Y,0,.0255,-.029,.11,.064,!0),ct(Y,[[.068,.011,-.078],[.09,.011,.085]],.004,16165685,2);let Wt=W(rt,"\u041E\u0442\u0440\u044B\u0432\u043D\u043E\u0439 \u043A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u044C",-.085,1.347,-.432,-.145);Wt.position.x=-.124,Wt.position.z=-.42;let le=It(312,426,(I,xt,At)=>{Ct(I,"#f9eacc",0,0,xt,At),Ct(I,"#b14533",0,0,xt,64),Vt(I,"#fff2c6","\u0418 \u042E \u041D \u042C",156,36,"bold 38px serif"),Vt(I,"#b73c27","21",156,196,"bold 211px serif"),Vt(I,"#84271a","\u0412\u041E\u0421\u041A\u0420\u0415\u0421\u0415\u041D\u042C\u0415",156,306,"bold 29px serif"),Ct(I,"#bd7940",21,334,xt-42,2),Vt(I,"#5e3d2c","\u0412\u043E\u0441\u0445\u043E\u0434   4.44",156,361,"22px serif"),Vt(I,"#5e3d2c","\u0417\u0430\u0445\u043E\u0434   21.18",156,391,"22px serif")});G(Wt,0,0,0,.25,.396,.023,s,.01),G(Wt,0,-.039,.026,.172,.236,.034,B,.004),le(Wt,0,-.039,.0435,.172,.236),G(Wt,0,.084,.033,.183,.017,.024,D,.002);for(let I of[-.055,.055])pt(Wt,I,.084,.047,.005,.006,x,10);It(360,142,(I,xt,At)=>{let St=I.createLinearGradient(0,0,0,At);St.addColorStop(0,"#6e9aa1"),St.addColorStop(.68,"#edc683"),St.addColorStop(1,"#66878b"),Ct(I,St,0,0,xt,At),pe(I,"#ffecbe",236,57,27);for(let bt=0;bt<xt;bt++)Ct(I,"#435e60",bt,82+8*m(bt*.03)-p()*8,1,39);Ct(I,"#709595",0,92,xt,49);for(let bt=0;bt<32;bt++)Ct(I,"#f3d9aa",205+p()*44,96+p()*44,6+p()*18,1.6);for(let bt of[18,43,91,328,352]){let Bt=32+p()*59;I.fillStyle="#283f39",I.fillRect(bt-2,105-Bt,4,Bt+5);for(let Yt=0;Yt<90;Yt++){let ge=p();Ct(I,"#27443e",bt-ge*19,104-Bt+Bt*ge,38*ge+p()*3,2)}}})(Wt,0,.143,.012,.218,.088),ct(Wt,[[-.075,.184,0],[0,.246,0],[.075,.184,0]],.0018,D,10),pt(Wt,0,.246,0,.008,.015,o);let ce=W(st,"\u041F\u043E\u043B\u043A\u0430",2.092,2.218,.169);for(let I of[-.188,.188])G(ce,0,I,0,1.393,.029,.306,s,.005).castShadow=!0;for(let I of[-.682,.682])G(ce,I,0,0,.028,.37,.292,r,.005);G(ce,0,0,-.137,1.35,.358,.023,r);for(let I of[.141,.154])G(ce,0,-.163,I,1.369,.014,.005,D);let he=["\u041F\u0423\u0428\u041A\u0418\u041D","\u0427\u0415\u0425\u041E\u0412","\u0411\u0423\u041D\u0418\u041D","\u0421. \u041B\u0415\u041C","\u041A\u041E\u0420\u041D\u0415\u0419","\u0412\u0415\u0420\u041D","\u0411\u041B\u041E\u041A","\u0411\u0410\u0419\u0420\u041E\u041D"].map((I,xt)=>It(63,277,(At,St,bt)=>{let Bt=["#7b3731","#38706a","#405174","#a98754","#3d3633","#ae5036","#657a65","#614033"][xt];Ct(At,Bt,0,0,St,bt);for(let Yt=0;Yt<St;Yt++)Ct(At,"rgba(24,16,14,"+.34*Math.pow(Math.abs(Yt-St*.5)/(St*.5),3)+")",Yt,0,1,bt);for(let Yt of[16,20,45,210,217,248,255])Ct(At,"#e1ba76",2,Yt,59,2);At.save(),At.translate(35,127),At.rotate(-u/2),Vt(At,"#eddaae",I,0,0,"bold 23px serif"),At.restore(),Vt(At,"#ecc587",xt+1,32,232,"17px serif")}));function F(I,xt,At,St,bt,Bt,Yt,ge,xe=0){let be=W(I,"\u0422\u043E\u043C",xt,At,St);be.rotation.z=xe,G(be,0,Bt/2,0,bt-.006,Bt-.009,Yt-.014,B);for(let Je of[-1,1])G(be,Je*(bt/2-.002),Bt/2,0,.004,Bt,Yt,r);G(be,0,Bt/2,Yt/2,bt,Bt,.014,r,.005),he[ge%8](be,0,Bt/2,Yt/2+.0074,bt-.002,Bt-.002)}for(let I=0;I<12;I++){let xt=I<4?.301:.218+.072*p();F(ce,-.625+I*.054,-.171,-.02,.051,xt,.188,I<4?0:I%8)}F(ce,.068,-.164,-.006,.042,.25,.182,2,.25);for(let I=0;I<3;I++)F(ce,.149,-.139+.059*I,0,.055,.236,.18,I+4,-u/2);let b=T(8822443,.2);b.transparent=!0,b.opacity=.099,b.depthWrite=!1;for(let I of[-.34,.34]){let xt=I<0?.139:.148;G(ce,I,0,xt,.68,.333,.003,b),G(ce,I+(I<0?.29:-.29),-.013,xt+.007,.012,.066,.015,D,.004)}let ut=It(256,308,(I,xt,At)=>{Ct(I,"#f1dfbf",0,0,xt,At),I.save(),I.beginPath(),I.rect(11,10,234,266),I.clip();let St=I.createLinearGradient(0,0,0,At);St.addColorStop(0,"#805e47"),St.addColorStop(.54,"#fde0af"),St.addColorStop(.87,"#a27953"),Ct(I,St,0,0,xt,At),pe(I,"#fff5dc",184,109,32);for(let bt=0;bt<256;bt++)Ct(I,"#7c6347",bt,137+6*Math.sin(bt/44)-p()*2,1,16);Ct(I,"#a28967",0,151,xt,132);for(let bt=0;bt<280;bt++)Ct(I,"#ffe9b970",p()*xt,p()*124+152,2+p()*27,1.3);for(let bt=0;bt<90;bt++)Ct(I,"#ffecb6b0",172+p()*24,p()*116+153,p()*18,1.5);for(let[bt,Bt,Yt]of[[88,123,1.06],[126,143,.91],[153,194,.57]])I.save(),I.translate(bt,Bt),I.scale(Yt,Yt),I.fillStyle="#372822",I.beginPath(),I.ellipse(0,0,12,16,0,0,f),I.fill(),I.beginPath(),I.moveTo(-6,11),I.lineTo(-7,17),I.lineTo(-22,24),I.lineTo(-24,74),I.lineTo(-18,77),I.lineTo(-13,40),I.lineTo(-14,88),I.lineTo(-11,148),I.lineTo(-4,148),I.lineTo(0,90),I.lineTo(4,148),I.lineTo(11,148),I.lineTo(15,76),I.lineTo(13,40),I.lineTo(21,70),I.lineTo(26,68),I.lineTo(21,24),I.lineTo(6,16),I.lineTo(6,10),I.fill(),bt===126&&(pe(I,"#372822",-8,-10,8),I.fillRect(-13,0,25,26),I.beginPath(),I.moveTo(-11,43),I.lineTo(-24,99),I.lineTo(25,99),I.lineTo(11,43),I.fill()),I.restore();for(let bt=0;bt<256;bt++)Ct(I,"#3f2a1e",bt,254+7*Math.sin(bt*.027)-p()*6,1,42);for(let bt=0;bt<4600;bt++)Ct(I,"#261e1520",p()*xt,p()*At,2,2);I.restore(),Vt(I,"#724d33","\u041D\u0430 \u043F\u0430\u043C\u044F\u0442\u044C",128,291,"italic 18px serif")});function Ut(I,xt,At,St,bt,Bt=0){let Yt=W(I,"\u0421\u0435\u043C\u0435\u0439\u043D\u043E\u0435 \u0444\u043E\u0442\u043E",xt,At,St,Bt);Yt.scale.setScalar(bt),Yt.rotation.x=-.129,G(Yt,0,.12,0,.2,.24,.013,s,.006),G(Yt,0,.12,.008,.178,.211,.005,D,.001),ut(Yt,0,.12,.011,.167,.2),ct(Yt,[[0,.127,-.005],[0,.013,-.092]],.009,r,2)}Ut(ce,.528,-.172,.076,1.08,-.064);let O=W(ce,"\u0422\u0440\u0430\u0434\u0435\u0441\u043A\u0430\u043D\u0446\u0438\u044F",.485,.202,.003);$(O,0,.022,0,.128,.037,9983289,.091),$(O,0,.117,0,.121,.19,10773824,.081);for(let I of[.177,.191,.207])ht(O,0,I,0,.119,.005,M,!0);$(O,0,.212,0,.113,.005,3418138);let X=[6652994,3761220,3559993,9019479].map(I=>T(I,.49));for(let I=0;I<8;I++){let Bt=function(ge){return[(I===0?-.32:At*.218)*Math.sin(ge*2.12)+.034*m(ge*9+I),.207+.156*m(ge*4.77)-ge*ge*bt*.68,.03+Math.max(-.063,.21*St*Math.sin(ge*2.15))+.211*ge*ge]},xt=I*2.39,At=_(xt),St=m(xt),bt=.32+p()*.42,Yt=Array.from({length:13},(ge,xe)=>Bt(xe/12));St<.1&&Yt.splice(6),ct(O,Yt,.0035,X[1],20);for(let ge=1;ge<Yt.length;ge++){let[xe,be,Je]=Yt[ge],qe=ge%2?1:-1,rn=.042+p()*.027;K(O,xe+.032*qe,be-.012,Je,.036,.009,rn,X[(ge+I)%4],9).rotation.set(.34+.36*p(),qe*.84,.51*qe)}}let P=A(i,"\u0412\u0438\u0434\u0435\u043E\u0442\u0435\u043A\u0430",1.984,0,.409);G(P,0,.555,.305,1.076,.267,.038,R);for(let I of[.418,.686])G(P,0,I,.327,1.095,.032,.072,s,.008);for(let I of[-1,1])G(P,I*.536,.553,.32,.034,.258,.074,r,.006);let C=It(520,115,(I,xt,At)=>{Ct(I,"#222630",0,0,xt,At),Ct(I,"#161820",83,18,235,48),Ct(I,"#969494",89,60,220,2),Vt(I,"#f3efe3","\u0412\u041C\u201318",45,42,"bold italic 18px serif"),Vt(I,"#b4b1a3","VHS",470,39,"bold italic 28px serif"),Ct(I,"#11191c",330,21,92,42),Vt(I,"#7db8a6","0 : 0 0",377,43,"22px monospace");for(let St=0;St<8;St++)Ct(I,"#717579",343+St*19,87,14,9);Ct(I,"#bf4931",493,87,11,9)});G(P,-.155,.504,.349,.629,.131,.079,L,.012),C(P,-.155,.504,.3891,.615,.12);for(let I of[-.421,-.297,-.21,-.125,-.04,.045,.112])G(P,I,.469,.394,.043,.012,.014,I<-.4?z:x,.003);pt(P,-.407,.533,.392,.018,.018,L);let k=["\u041A\u0418\u041D\u041E","\u041A\u0430\u043D\u0438\u043A\u0443\u043B\u044B","\u041C\u0443\u043B\u044C\u0442\u0438\u043A\u0438","\u041C\u043E\u0440\u0435","\u041B\u0435\u0442\u043E","\u0421\u0435\u043C\u044C\u044F"].map((I,xt)=>It(312,69,(At,St,bt)=>{Ct(At,["#804431","#1b3c58","#50343c","#c29556","#1d3244","#5b3c58"][xt],0,0,St,bt);for(let Bt=0;Bt<4;Bt++)Ct(At,["#df5337","#f2a64e","#ffda7c","#6eb39e"][Bt],12+7*Bt,5,5,59);Ct(At,"#f6e3c2",51,9,190,51),Vt(At,"#2d3747",I,146,34,"italic 32px serif"),Vt(At,"#faf4e1","E\u2013180",275,35,"bold 17px sans-serif")}));for(let I=0;I<4;I++){let xt=.462+.055*I;G(P,.337,xt,.354,.291,.051,.07,l,.003),k[I](P,.337,xt,.39,.286,.047)}for(let I=0;I<2;I++){let xt=W(P,"\u0424\u0443\u0442\u043B\u044F\u0440",-.196+.02*I,.596+.048*I,.342,-I*.056);G(xt,0,0,0,.268,.044,.084,l,.003),k[I+4](xt,0,0,.043,.255,.043)}let V=A(e,"\u0424\u0430\u0440\u0444\u043E\u0440\u043E\u0432\u044B\u0439 \u0441\u043B\u043E\u043D\u0438\u043A",-.286,.31,.05,-.13);_e(V,0,.001,0,.232,.21,!0),Rt(V,0,.0014,0,.186,.126);for(let I of[-.043,.034])for(let xt of[-.023,.024])$(V,I,.025,xt,.015,.045,M,.014,9);K(V,0,.065,0,.068,.046,.039,M),K(V,-.062,.081,0,.035,.038,.033,M);for(let I of[-1,1])K(V,-.051,.085,.029*I,.026,.03,.008,a),K(V,-.084,.089,.024*I,.003,.003,.003,R,8);ct(V,[[-.081,.073,0],[-.108,.06,0],[-.122,.079,0],[-.123,.125,0],[-.115,.141,0]],.009,M,20),ct(V,[[.048,.08,0],[.072,.053,0],[.073,.022,.009]],.003,M,8);let S=A(t,"\u041A \u0447\u0430\u044E",0,.5539,0),H=W(S,"\u041A\u043E\u043D\u0444\u0435\u0442\u043D\u0438\u0446\u0430",-.085,.003,-.327);_e(H,0,-.002,0,.364,.364,!0),Rt(H,0,-.001,0,.277,.244);let q=new ln({color:12773627,roughness:.18,metalness:.1,transparent:!0,opacity:.31,side:ke,depthWrite:!1,flatShading:!0}),Q=new ln({color:16185064,roughness:.21,metalness:.13,transparent:!0,opacity:.55,depthWrite:!1,emissive:726816});$(H,0,.006,0,.044,.012,q,.066,14),$(H,0,.024,0,.022,.032,Q,.028,12);let j=U(H,new Ci([[0,.031],[.057,.042],[.101,.062],[.121,.101],[.124,.113],[.12,.115],[.115,.101],[.095,.066],[.055,.046],[0,.036]].map(I=>new Ft(...I)),24),q,0,0,0);ht(H,0,.113,0,.122,.003,Q,!0,48);for(let I=0;I<24;I++){let xt=I/24*f;ct(H,[[.056*m(xt),.04,.056*_(xt)],[.101*m(xt),.063,.101*_(xt)],[.121*m(xt),.111,.121*_(xt)]],.0017,Q,4)}let it=[12074290,13146418,3241835,5982602,14712898,5340587].map(I=>T(I,.27,.25));for(let I=0;I<13;I++){let xt=2.4*I,At=I<8?.071:I===12?0:.042,St=W(H,"\u041A\u043E\u043D\u0444\u0435\u0442\u0430",At*_(xt),I<8?.081:I===12?.145:.114,At*m(xt),-xt+1.3);St.rotation.z=.38*m(7*I),St.rotation.x=.1+I;let bt=it[I%6];G(St,0,0,0,.045,.028,.03,bt,.008);for(let Bt of[-1,1]){let Yt=$(St,.032*Bt,0,0,.018,.022,bt,.005,7);Yt.rotation.z=-Bt*u/2,Yt.scale.x=.3,G(St,.017*Bt,0,0,.002,.029,.031,M,.001)}K(St,0,.014,0,.009,.001,.006,o,8)}let et=A(S,"\u041F\u0443\u043B\u044C\u0442",.236,.014,-.232,-.24);G(et,0,0,0,.075,.025,.225,R,.008),It(138,384,(I,xt,At)=>{Ct(I,"#181a1e",0,0,xt,At),pe(I,"#a13e37",26,28,12),pe(I,"#5d8869",110,28,12);for(let St=0;St<12;St++){let bt=29+St%3*40,Bt=91+Math.floor(St/3)*36;pe(I,"#545863",bt,Bt,13),Vt(I,"#eee8db",St<9?St+1:St===10?0:"\xB7",bt,Bt,"bold 16px sans-serif")}for(let St of[33,104])Ct(I,"#83827f",St-11,257,22,70),Vt(I,"#151921","+",St,272,"19px sans-serif"),Vt(I,"#151921","\u2013",St,309,"18px sans-serif");Vt(I,"#e2dbcf","\u0412\u0415\u0427\u0415\u0420",69,355,"bold 15px serif")})(et,0,.0127,0,.069,.214,!0),Rt(et,0,-.013,0,.142,.32);let Z=A(n,"\u041E\u0447\u043A\u0438 \u0434\u043B\u044F \u0447\u0442\u0435\u043D\u0438\u044F",.092,.056,.008,-.25),at=new Tn({color:11393015,transparent:!0,opacity:.135,side:ke,depthWrite:!1});for(let I of[-1,1]){let xt=ht(Z,I*.037,0,0,.031,.002,D,!0);xt.scale.y=.81;let At=U(Z,new Ei(.03,30),at,I*.037,0,0);At.rotation.x=-u/2,At.scale.y=.82,ct(Z,[[.068*I,0,0],[.072*I,.007,-.009],[.042*I,.008,-.014],[-.048*I,.008,-.008],[-.061*I,.009,.005]],.0015,D,14),ct(Z,[[-.035*I,.009,-.012],[-.054*I,.008,-.008],[-.061*I,.009,.005]],.0022,y,8)}ct(Z,[[-.007,0,0],[0,.004,-.003],[.007,0,0]],.0019,D,6);let dt=A(i,"\u041C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0430",1.112,.843,5.495,u),wt=A(i,"\u0421\u0435\u043C\u0435\u0439\u043D\u044B\u0435 \u0432\u0435\u0449\u0438",1.112,.843,5.495,u);Rt(wt,0,0,0,.982,.436);for(let I of[-.237,.237])G(dt,I,.011,0,.07,.017,.108,R,.004);G(dt,0,.15,0,.643,.27,.159,L,.016).castShadow=!0,G(dt,0,.159,.079,.623,.23,.012,R,.006),G(dt,0,.274,.051,.618,.013,.047,R,.003),G(dt,0,.279,.08,.597,.003,.004,z);let Kt=It(350,350,(I,xt,At)=>{let St=I.createRadialGradient(174,158,5,175,175,175);for(let[bt,Bt]of[[0,"#1c1c25"],[.28,"#262632"],[.32,"#57565c"],[.62,"#30353a"],[.72,"#151921"],[.82,"#56575c"],[1,"#22252e"]])St.addColorStop(bt,Bt);pe(I,St,175,175,174);for(let bt=0;bt<350;bt+=7)for(let Bt=0;Bt<350;Bt+=7)Math.hypot(Bt-175,bt-175)<170&&pe(I,"#050811b3",Bt+bt%2*2,bt,2.1);oe(I,175,175,165,3,"#b3a68e")});It(595,115,(I,xt,At)=>{Ct(I,"#171c1e",0,0,xt,At),Vt(I,"#dbd0aa","\u0421\u0422\u0415\u0420\u0415\u041E",83,25,"bold italic 26px sans-serif");for(let St of[59,76,93])Ct(I,"#bda474",19,St,xt-40,1.3);for(let St=0;St<101;St++)Ct(I,"#f3d9a1",17+5.52*St,61,1.5,St%5?7:13);for(let St=0;St<11;St++)Vt(I,"#f3d8a2",88+St*2,22+55*St,50,"14px sans-serif");Ct(I,"#d94c27",309,36,5,64),Vt(I,"#e1d5bc","FM    \u0423\u041A\u0412    \u0421\u0412",474,20,"20px sans-serif")})(dt,0,.224,.088,.269,.051);for(let I of[-1,1]){let xt=.227*I;ht(dt,xt,.126,.094,.084,.005,x,!1,52),Kt(dt,xt,.126,.097,.164,.164),pt(dt,xt,.126,.101,.022,.011,R);for(let St=0;St<3;St++){let bt=xt+(St-1)*.046;pt(dt,bt,.236,.093,.017,.013,x,22),pt(dt,bt,.236,.102,.014,.009,L,18),G(dt,bt,.241,.108,.002,.013,.002,M).rotation.z=.34}let At=.065*I;G(dt,At,.126,.091,.121,.113,.016,L,.004),G(dt,At,.135,.101,.108,.068,.011,R,.002),G(dt,At,.137,.107,.081,.026,.003,5460566);for(let St of[-1,1])pt(dt,At+.026*St,.137,.11,.011,.003,M,12),pt(dt,At+.026*St,.137,.113,.006,.003,R,6);G(dt,At,.089,.104,.099,.009,.005,I<0?y:x);for(let St=0;St<6;St++)G(dt,At-.047+St*.019,.054,.096,.016,.02,.018,St===0&&I===1?z:x,.001);G(dt,.237*I,.338,-.014,.021,.129,.026,R,.004)}G(dt,0,.397,-.014,.491,.024,.028,R,.008),G(dt,0,.396,.001,.388,.006,.003,x),$(dt,-.262,.291,-.059,.014,.018,x),ct(dt,[[-.262,.303,-.059],[.211,.604,-.108]],.0033,x,2),K(dt,.212,.605,-.108,.005,.006,.006,x,8);let me=new Tn({color:4203552});pt(dt,-.111,.245,.093,.0038,.003,me,14),Ut(wt,.571,.221,.044,1.02,-.21),_e(wt,.021,.001,.02,.438,.375,!0);let Ce=It(346,126,(I,xt,At)=>{Ct(I,"#eee8cd",0,0,xt,At),Ct(I,"#842427",0,0,xt,17),Ct(I,"#293043",0,111,xt,15),Vt(I,"#34334b","\u0421\u0422\u041E\u0420\u041E\u041D\u0410  \u0410",164,48,"bold 24px sans-serif"),Vt(I,"#533d34","\u043B\u0435\u0442\u043E",175,83,"italic 33px serif")});for(let I=0;I<2;I++){let xt=W(wt,"\u0410\u0443\u0434\u0438\u043E\u043A\u0430\u0441\u0441\u0435\u0442\u0430",.403,.013+I*.023,.145,.3*I-.08);G(xt,0,0,0,.123,.022,.081,R,.003),Ce(xt,0,.0115,0,.118,.064,!0),G(xt,0,.001,.041,.108,.014,.002,I?z:M)}let Se=W(wt,"\u0421\u0443\u0445\u043E\u0446\u0432\u0435\u0442\u044B",-.568,.371,-.04);for(let I=0;I<13;I++){let xt=I*2.39,At=.162*m(xt),St=.114*_(xt),bt=.248+.197*p(),Bt=T(I%2?12687960:11696190);ct(Se,[[0,0,0],[.22*At,.152,.2*St],[At,bt,St]],.0018,Bt,10),K(Se,At,bt,St,.009,.064,.009,I%3?Bt:8801068,8).rotation.set(St*2,0,-At*2.76)}let Ie=A(i,"\u0414\u043E\u043C\u0430\u0448\u043D\u0438\u0435 \u0442\u0430\u043F\u043E\u0447\u043A\u0438",1.646,.027,3.668,-1.34);for(let I of[-1,1]){let ge=function(xe,be){let Je=u*xe,qe=Math.sqrt(1-be*be);return[.064*.96*_(Je)*qe,.018+m(Je)*(.065-.019*be)*qe,-.006+be*.144]},xt=W(Ie,"\u0422\u0430\u043F\u043E\u0447\u0435\u043A",I*.086,0,I*.039,I*.146);Rt(xt,0,0,0,.25,.415);let At=T(8868411,.96),St=T(4074791,.87),bt=new tr;bt.moveTo(0,-.139),bt.bezierCurveTo(.074,-.143,.054,-.057,.058,-.026),bt.bezierCurveTo(.068,.102,.069,.126,.009,.139),bt.bezierCurveTo(-.068,.143,-.07,.089,-.052,-.015),bt.bezierCurveTo(-.05,-.08,-.071,-.143,0,-.139);for(let[xe,be]of[[.013,St],[.02,At]]){let Je=new to(bt,{depth:.006,bevelSegments:1,bevelSize:.003,bevelThickness:.002,curveSegments:9}),qe=U(xt,Je,be,0,xe,0);qe.rotation.x=u/2}let Bt=new ze(1,1,16,12),Yt=Bt.attributes.position;for(let xe=0;xe<Yt.count;xe++)Yt.setXYZ(xe,...ge(.5+Yt.getX(xe),.5+Yt.getY(xe)));Bt.computeVertexNormals(),U(xt,Bt,T(8797233,.94),0,0,0);for(let xe of[.014,.118])ct(xt,Array.from({length:17},(be,Je)=>ge(Je/16,xe)),xe<.1?.005:.002,M,16)}function Ge(I){I.updateWorldMatrix(!0,!0);let xt=new Ue().copy(I.matrixWorld).invert(),At=new Map;I.traverse(St=>{if(!St.isMesh||St.material===me||I===S&&St.parent===et)return;let bt=St.material,Bt=!bt.map&&!bt.transparent&&bt.isMeshStandardMaterial,Yt=Bt?bt.metalness>.15?"metal":bt.roughness<.4?"enamel":"solid":bt.uuid;At.has(Yt)||At.set(Yt,{tint:Bt,items:[],material:Bt?new ln({vertexColors:!0,map:Yt==="enamel"?d.enamel:Yt==="solid"?d.lime:null,metalness:Yt==="metal"?.44:0,roughness:Yt==="metal"?.3:Yt==="enamel"?.31:.58}):bt}),At.get(Yt).items.push(St)});for(let{items:St,tint:bt,material:Bt}of At.values()){let Yt=St.reduce((qe,rn)=>qe+rn.geometry.attributes.position.count,0),ge=new Be,xe=[],be=0;for(let[qe,rn]of[["position",3],["normal",3],["uv",2]])ge.setAttribute(qe,new un(new Float32Array(Yt*rn),rn));bt&&ge.setAttribute("color",new un(new Float32Array(Yt*3),3));for(let qe of St){let rn=qe.geometry;rn.applyMatrix4(new Ue().multiplyMatrices(xt,qe.matrixWorld));let E=rn.attributes.position.count,nt=rn.index?.array;for(let _t of["position","normal","uv"])ge.attributes[_t].array.set(rn.attributes[_t].array,be*ge.attributes[_t].itemSize);if(bt){let _t=qe.material.color;for(let mt=be;mt<be+E;mt++)ge.attributes.color.setXYZ(mt,_t.r,_t.g,_t.b)}for(let _t=0;_t<(nt?.length||E);_t++)xe.push(be+(nt?nt[_t]:_t));be+=E,qe.removeFromParent(),rn.dispose()}ge.setIndex(xe);let Je=U(I,ge,Bt,0,0,0);Je.name=I.name,Je.castShadow=St.some(qe=>qe.castShadow),Je.receiveShadow=St[0].receiveShadow,Je.renderOrder=St[0].renderOrder}}Nt.forEach(Ge);let je=G(et,0,0,0,.112,.033,.257,R);je.visible=!1;let Ve=[];for(let I of[-1,1]){let xt=W(dt,"\u041A\u0430\u0442\u0443\u0448\u043A\u0430",-.065+.026*I,.137,.116);Ve.push(xt);for(let At=0;At<3;At++){let St=At*f/3;G(xt,.007*_(St),.007*m(St),0,.005,.002,.001,R).rotation.z=St}}let $e=0;return{stand:rt,radio:dt,movies:P,remote:et,update(I,xt,At,St){me.color.setHex(xt?16744246:3806480),xt&&!St&&($e+=At);for(let bt of Ve)bt.rotation.z=-$e*2.35}}}function od(i){let t=document.createElement("canvas");t.width=512,t.height=384;let e=t.getContext("2d"),n=new Pn(t);n.colorSpace=Ke,n.anisotropy=4;let s="";function r(){let f=new Date,m=[f.getHours(),f.getMinutes()].map(g=>String(g).padStart(2,"0")).join(":");if(m===s)return;s=m;function _(g,p,v){g.forEach((T,M)=>{e.fillStyle="#"+T,e.fillRect(M*512/g.length,p,512/g.length+1,v)})}_(["c0c0c0","c0c000","00c0c0","00c000","c000c0","c00000","0000c0"],0,258),_(["0000c0","101010","c000c0","101010","00c0c0","101010","c0c0c0"],257,32),_(["0b3d8c","e8e8e8","5a14a8","303030","181818","484848"],288,96),e.fillStyle="#0c1019",e.fillRect(136,78,240,97),e.fillStyle="#f9fbff",e.font="bold 62px monospace",e.textAlign="center",e.textBaseline="middle",e.fillText(m,256,130),n.needsUpdate=!0}r();let o=new ze(.652,.465,42,30),a=o.attributes.position;for(let f=0;f<a.count;f++)a.setZ(f,.021*(1-(a.getX(f)/.326)**2)*(1-(a.getY(f)/.2325)**2));o.computeVertexNormals();let l={signal:{value:n},warm:{value:1},power:{value:0},tick:{value:0}},c=new an({uniforms:l,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
 uniform float power,tick,warm;uniform sampler2D signal;varying vec2 v;
 void main(){
 vec2 q=v*2.-1.;vec2 edge=abs(q)-vec2(.81,.75);
 if(length(max(edge,0.)*vec2(1.32,1.))>.245)discard;
 vec2 st=q*.894*(1.+dot(q,q)*.145)*.5+.5;
 float n=fract(sin(dot(floor(st*vec2(512.,384.)),vec2(19.172,73.317))+floor(tick*19.))*15271.5);
 float roll=1.-.21*(1.-smoothstep(.006,.026,abs(st.y-fract(1.-tick*.074))));
 float scan=.92+.08*cos(st.y*610.)*(1.-smoothstep(.002,.006,fwidth(st.y)));
 vec3 pic=texture2D(signal,st).rgb*1.57*roll*scan*(1.-.49*smoothstep(.35,1.22,length(q)));
 pic+=vec3(.035,.044,.061)*n;
 vec3 c=pic*power+vec3(.009,.021,.036)*(.6+.65*max(0.,q.y-q.x));
 vec2 glass=q*(.84+.16*dot(q,q));
float glint=exp(-length((glass-vec2(-.61,.39))*vec2(.81,1.35))*8.);
float sky=(1.-smoothstep(.24,.69,abs(glass.y-.19)))*(1.-smoothstep(.27,.53,abs(glass.x-.26)));
float bar=smoothstep(.011,.09,abs(mod(glass.x+.58,.32)-.16));
c*=.46;
c+=vec3(.039,.071,.104)*sky*(.17+.28*bar)+vec3(.32,.107,.029)*glint*warm;
c+=vec3(.068,.081,.11)*smoothstep(.940,.993,max(abs(q.x),abs(q.y)))*max(0.,q.y*.63-q.x*.26);
gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),h=new Ye(o,c);h.position.set(-.061,0,.286),i.add(h);let d=new pi(7839743,0,2.95,1.7);d.position.set(0,.01,.59),i.add(d);let u=new Ye(new On(.009,12,8),new Tn({color:16612407}));return u.position.set(.366,.044,.263),i.add(u),(f,m,_,g,p)=>{l.warm.value=p,l.power.value+=(+_-l.power.value)*(1-Math.exp(-m*8)),l.tick.value=g?0:f,_&&r(),d.intensity=l.power.value*(g?1.38:1.38+.044*Math.sin(f*8.15)),u.material.color.set(_?10350247:10172192)}}var ad=`
float band(float x,float a,float b,float w){
 return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));
}
float beam(vec3 p){
 vec2 q=p.xy+vec2(-.43,.57)*p.z;
 float w=.023+.031*p.z;
 float openings=band(q.x,-1.62,-.91,w)+band(q.x,-.83,-.25,w)+band(q.x,-.17,.39,w)+band(q.x,.47,1.04,w);
 float v=band(q.y,1.,2.52,w)*openings;
 return v*exp(-.39*p.z)*(.25+.75*exp(-1.7*pow(abs(q.y-2.08),2.)))*smoothstep(-.02,.08,p.z);
}`;function ld(i,t,e,n){let r=!!i.extensions.has("EXT_color_buffer_float")?kn:An,o=new bn(1,1,{type:r,depthTexture:new ri(1,1,zn)}),a=()=>new bn(1,1,{type:r,depthBuffer:!1}),l=Array.from({length:5},()=>[a(),a()]),c=new fs,h=new sr(-1,1,1,-1,0,1),d=new Ye(new ze(2,2),new Tn);d.frustumCulled=!1,c.add(d);let u=z=>({value:z}),f={base:u(o.texture),depthMap:u(o.depthTexture),source:u(null),delta:u(new Ft),stepMode:u(0),time:u(0),lamp:u(1),rain:u(0),strength:u(1),resolution:u(new Ft),inverseP:u(e.projectionMatrixInverse),world:u(e.matrixWorld),pet:u(0)};l.forEach(([z],L)=>f["b"+L]=u(z.texture));let m=z=>new an({depthTest:!1,depthWrite:!1,uniforms:f,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;
`+z}),_=m(`
 uniform sampler2D source;uniform vec2 delta;uniform int stepMode;
 void main(){
 vec3 c=texture2D(source,v).rgb*.227027;
 c+=(texture2D(source,v+1.384615*delta).rgb+texture2D(source,v-1.384615*delta).rgb)*.316216;
 c+=(texture2D(source,v+3.230769*delta).rgb+texture2D(source,v-3.230769*delta).rgb)*.07027;
 if(stepMode==1){float b=max(max(c.r,c.g),c.b);c*=smoothstep(.112,.91,b)*.92+.08;c=min(c,vec3(4.));}
 gl_FragColor=vec4(c,1.);
 }`),g=m(`
 uniform sampler2D base,depthMap,b0,b1,b2,b3,b4;
 uniform mat4 inverseP,world;
 uniform float lamp,strength,time,rain;
 uniform vec2 resolution;
 ${ad}
 vec3 drops(vec2 pos,float factor,float speed){
 vec2 p=pos*factor;
 float column=floor(p.x);
 float seed=fract(sin(column*83.57)*3745.52);
 p.y+=seed*24.+time*speed*(.25+.75*seed)+.16*sin(time*speed*2.+column);
 vec2 id=floor(p),pt=fract(p)-.5;
 float m=fract(sin(dot(id,vec2(12.96,9.82)))*1734.54);
 pt.x+=.26*sin(m*73.+.72*pt.y);
 if(speed>0.)pt.y*=.67;
 float r=.074+.113*m;
 vec2 v=pt/r;float k=1.-smoothstep(.66,1.,length(v));
 float bead=k*smoothstep(.43,.64,m);
 return vec3(v*bead,bead*(.08+.72*exp(-dot(v-vec2(-.26,.39),v-vec2(-.26,.39))*14.)));
 }
 float noise(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
 void main(){
 float d=texture2D(depthMap,v).x;
 vec4 endP=inverseP*vec4(v*2.-1.,d*2.-1.,1.);
 vec3 ray=mat3(world)*(endP.xyz/endP.w);float len=min(length(ray),8.);
 vec3 dir=normalize(ray);vec3 start=world[3].xyz;
 vec2 glass=start.xy+dir.xy*start.z/max(-dir.z,.0001);
float outside=step(.0,-start.z-ray.z)*band(glass.x,-1.62,1.04,.02)*band(glass.y,1.,2.55,.02);
vec3 bead=vec3(0.);
if(outside>.01&&rain>.001)bead=drops(glass,15.,.41)+drops(glass,37.,0.)*.63+drops(glass,27.,.68)*.66;
vec2 uv=v+bead.xy*.024*rain/max(1.,start.z*.52);
vec3 c=texture2D(base,uv).rgb;
 vec2 px=.67/resolution;
 vec3 a=texture2D(base,uv+vec2(px.x,0.)).rgb,b=texture2D(base,uv-vec2(px.x,0.)).rgb;
 vec3 e=texture2D(base,uv+vec2(0.,px.y)).rgb,f=texture2D(base,uv-vec2(0.,px.y)).rgb;
 vec3 avg=(a+b+e+f)*.25;
 c=mix(c,avg,.54*smoothstep(.023,.16,length(avg-c)));
 float n=noise(gl_FragCoord.xy);
 if(strength>.001){
 vec3 bloom=.23*texture2D(b0,v).rgb+.22*texture2D(b1,v).rgb+.24*texture2D(b2,v).rgb+.29*texture2D(b3,v).rgb+.37*texture2D(b4,v).rgb;
 // Integrate only to the surface or the glazing, whichever is nearer.
 float interior=min(len,start.z/max(-dir.z,.0001));
 float moon=0.,hot=0.,silver=0.,amber=0.;
 const int STEPS=24;
 float stride=interior/float(STEPS);
 for(int i=0;i<STEPS;i++){
  vec3 p=start+dir*((float(i)+.33+n*.34)*stride);
  moon+=beam(p);
  vec3 a=p-vec3(-2.1,1.67,.88);
  hot+=exp(-dot(a,a)*2.73);
  vec3 s=(p-vec3(.16,1.43,.44))*vec3(1.,.88,.78);
  silver+=exp(-dot(s,s)*.97);
  vec3 k=(p-vec3(-1.41,1.29,.40))*vec3(1.,.73,.8);
  amber+=exp(-dot(k,k)*1.25);
 }
 vec3 mist=vec3(.015,.072,.155)*moon*stride*(.97+.03*sin(time*.45))*(1.-.33*rain);
 mist+=vec3(.232,.111,.022)*hot*stride*lamp;
 mist+=vec3(.007,.032,.066)*silver*stride*(1.-.23*rain);
 mist+=vec3(.069,.024,.016)*amber*stride*lamp;
 // Suspended haze picks up the colour of the nearest source. Crossfade at the balcony door.
 vec3 hit=start+dir*interior;
 float gold=exp(-length((hit-vec3(-1.77,1.58,.65))*vec3(.8,.5,.75))*.74)*lamp;
 float frost=exp(-length((hit-vec3(.16,1.36,.74))*vec3(.64,.6,.66))*.69);
 float mixzone=sqrt(max(0.,gold*frost));
 float extinction=1.-exp(-.037*max(interior-.86,0.));
 vec3 air=vec3(.017,.027,.063)+gold*vec3(.162,.069,.023)+frost*vec3(.012,.07,.159)+mixzone*vec3(.153,.047,.096);
 c=mix(c,air,strength*extinction*(1.-outside*.65));
 // The dense column of light belongs behind nearby subjects. Soft falloff in front.
 float localAir=mix(.26+.74*smoothstep(1.30,3.8,interior),1.,outside);
 
// Separate the core and outer halo in scene-linear light. Rose in the
// bounce, a trace of aqua on blue speculars. Both follow the actual source.
vec3 wide=texture2D(b4,v).rgb;
float fire=max(0.,wide.r-wide.b*.74);
float ice=max(0.,wide.b-wide.r);
vec3 halation=vec3(.245,.061,.029)*fire+vec3(.018,.075,.105)*ice;
vec3 surface=start+ray;
float pathLight=beam(surface)*smoothstep(0.,.15,surface.z)*(1.-rain*.61);
c*=1.+strength*pathLight*vec3(.22,.62,.86);
c+=strength*(bloom*vec3(.54,.51,.525)+mist*localAir+halation);

 // Blurred reflection of the shade in the outer pane.
 vec3 mirrorLamp=vec3(-2.10,1.69,-.88);
 float reflection=length((start+dir*length(start-mirrorLamp)-mirrorLamp)*vec3(.76,1.,1.));
 c+=strength*outside*lamp*vec3(.058,.021,.005)*exp(-2.42*reflection*reflection);
 }
 c+=bead.z*rain*vec3(.35,.66,.92);
 float l=dot(c,vec3(.22,.70,.08));
 
float cool=smoothstep(.002,.08,c.b-c.r);
float warm=smoothstep(.003,.15,c.r-c.b);
c*=mix(vec3(1.),vec3(.89,1.09,1.15),cool);
c+=warm*vec3(.012,.003,.006)*exp(-l*2.);
c=mix(vec3(l),c,1.125);

 c+=vec3(.0017,.002,.006)*strength*exp(-l*5.);
 vec2 r=(v-.5)*vec2(1.13,.91);
 c*=1.-strength*.60*smoothstep(.031,.536,dot(r,r));
 c*=mix(1.01,.966,lamp);
 c=max(c,vec3(0.));
 c*=mix(vec3(1.),vec3(.939,.94,1.026),strength*exp(-l*3.));

 vec3 film=ACESFilmicToneMapping(c);
 film+=vec3(.0028,.0022,.0061)*strength;
film+=vec3(.018,.005,.012)*strength*smoothstep(.03,.24,l)*(1.-smoothstep(.26,1.,l));
 gl_FragColor=vec4(film,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=((n-.5)*.009)*strength;
 }`.replace("varying_unused","")),p=new Be,v=[],T=[];for(let z=0;z<1180;z++){let L=z<205,B=z>1110;v.push(L?-2.08+(n()-.5)*1.58:n()*5.6-2.8,n()*2.9,B?-n()*2.3-.24:L?.16+n()*1.64:n()*4.86+.04),T.push(n()*6.28,n(),B?1:0)}p.setAttribute("position",new de(v,3)),p.setAttribute("seed",new de(T,3));let M=new Gr(p,new an({uniforms:f,depthWrite:!1,transparent:!0,blending:ji,vertexShader:`
 uniform float time,lamp,pet;uniform vec2 resolution;
 attribute vec3 seed;varying vec3 tint;
 ${ad}
 void main(){
 float t=time*(.17+.125*seed.y)+seed.x;
 vec3 p=position+vec3(.112*sin(t)+.031*sin(2.37*t),.091*cos(1.14*t+seed.x),.067*cos(.73*t));
 float moon=p.z>0.?beam(p):0.;
 vec3 dl=p-vec3(-2.1,1.7,.88);
 float gold=exp(-dot(dl,dl)*1.76)*lamp;
 float cat=exp(-length(p-vec3(.334,1.44,.43))*3.)*pet;
 vec4 mv=modelViewMatrix*vec4(p,1.);
 float z=-mv.z;
 float phase=.5+.5*sin(t*2.7+seed.x);
 float k=pow(seed.y,3.);
 float blink=seed.z*pow(phase,4.);
 tint=(vec3(.71,.89,1.)*moon*1.75+vec3(1.,.58,.15)*gold*2.45+vec3(.89,1.,.21)*(blink*3.+cat)+vec3(.037,.045,.045))*(.25+.75*phase)*(.29+4.56*k)*smoothstep(.24,1.1,z);
 gl_Position=projectionMatrix*mv;
 gl_PointSize=clamp((2.4+k*8.9+blink*6.)*resolution.y/810.*3.55/max(.7,z),1.5,26.);
 }`,fragmentShader:`varying vec3 tint;
 void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);float a=exp(-d*19.)+.122*exp(-d*4.);gl_FragColor=vec4(tint,a);}`}));M.frustumCulled=!1,M.renderOrder=5,t.add(M);function R(z,L){d.material=z,i.setRenderTarget(L),i.render(c,h)}function D(z,L,B,N=!1){f.source.value=z.texture,f.delta.value.set(B?1.12/L.width:0,B?0:1.12/L.height),f.stepMode.value=+N,R(_,L)}let x=0,y=0;return function(L,B,N,W,U,G){let K=i.domElement.width,$=i.domElement.height;if((K!==x||$!==y)&&(x=K,y=$,o.setSize(K,$),f.resolution.value.set(K,$),l.forEach((ht,ct)=>ht.forEach(Tt=>Tt.setSize(Math.max(1,K>>ct+1),Math.max(1,$>>ct+1))))),f.lamp.value=B,f.time.value=L,f.rain.value=N,f.pet.value=W,f.strength.value=U,M.visible=!G&&U>0,G||U===0){i.setRenderTarget(null),i.render(t,e);return}i.setRenderTarget(o),i.render(t,e);let pt=o;for(let[ht,ct]of l)D(pt,ct,!0,pt===o),D(ct,ht,!1),pt=ht;R(g,null)}}function cd(i={}){let t=new He;t.name="\u041A\u043E\u0442 \u0443 \u043E\u043A\u043D\u0430";let e=new He;e.scale.setScalar(.001),t.add(e);let n=J,s=Math.PI,r=2*s,o=!!globalThis.matchMedia?.("(max-width: 700px), (pointer: coarse)").matches,a=12783,l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,c=O=>Math.min(1,Math.max(0,O)),h=O=>c(O)**2*(3-2*c(O)),d=(O,X,P)=>O+(X-O)*P,u=O=>O*O,f=(O,X,P,C=P)=>Math.exp(-u(O/P)-u(X/C)),m=O=>new Ee(O),_=m(16380907),g=m(14671851),p=m(15907501),v=m(13006448),T=(O=1,X=.58)=>g.clone().lerp(_,X).multiplyScalar(O),M=m(16773596),R=m(15002362),D=m(16250093);function x(O,X,P){let C=.52+.17*Math.sin(.036*O+.017*X)+.12*Math.cos(.07*P+.04*X);return R.clone().lerp(M,C).lerp(D,.33)}function y(O,X,P,C){let k=f(O+58,X-155,22,82)*h((P-35)/38),V=h((-O-46)/55)*h((125-X)/45)*h((55-P)/24),S=f(O+118,X-270,72,48)*h((P-10)/51);return x(O,X,P).multiplyScalar(C*(1-.26*k-.24*V-.23*S))}function z(O,X,P,C,k){let V=Math.abs(O),S=h((C-.04)/.52),H=x(O,X,P),q=f(V-36,X-4,17,9),Q=f(V-22,X-1,4,5),j=f(V-16,X+47,27,19),it=f(O,X+47,6,12),et=f(V-10,X+60+V*.21,24,3.8);return H.lerp(p,.37*S*f(O,X+33,17,14)),H.lerp(m(10383717),S*(.56*Q+.31*it+.55*et)),H.multiplyScalar(.94+S*(.084*j-.22*q-.2*it-.18*et-.057*f(V-50,X+30,9,10)))}function L(O,X="body",P=0){let C=X==="face",k=X==="ear",S=C||k?i.muzzle:X==="body"?i.flank:i.tabby;if(!S)return;let H=O.material,q=H.clone(),Q=O.geometry,j=Q.attributes.position,it=new un(new Float32Array(j.count*3),3);for(let et=0;et<j.count;et++){let ft=j.getX(et),Z=j.getY(et),at=j.getZ(et),dt=Math.abs(ft);if(C){let wt=h((at-10)/40)*h((79-Z)/12)*h((98-dt)/12)*h((Z+88)/20);it.setXYZ(et,.5+ft/256,.46875+Z/256,wt)}else if(k){let wt=P*60+ft*.895,Kt=45+Z;it.setXYZ(et,.5+wt/256,.46875+Kt/256,h((at+1)/6)*h((Z+7)/20)*h((80-Z)/14)*h((98-Math.abs(wt))/10))}else if(X==="tail")it.setXYZ(et,(ft+.37*at)/158,(Z-at)/194,.74);else{let wt=787-1.54*Z,Kt=Math.abs(at-8),ue=h((159-Z)/97)*h((-ft-20)/32),me=440+1.42*ft+.29*(Kt-51)+12*h((196-Z)/91),Ce=d(me,350+(ft+86)*1.23+.36*(Kt-38),ue),Se=211+81*h((wt-413)/175),Ie=473+201*h((wt-282)/217),Ge=h((wt-316)/53)*h((779-wt)/83)*h((Ce-Se)/34)*h((Ie-Ce)/57),je=h((Kt-13)/47);it.setXYZ(et,(Ce-192)/512,(784-wt)/480,Ge*(.51+.43*je))}}Q.setAttribute("coatUV",it),q.onBeforeCompile=et=>{H.onBeforeCompile(et),et.uniforms.pigment={value:S},et.vertexShader=`attribute vec3 coatUV;varying vec3 vCoat;
`+et.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCoat=coatUV;`),et.fragmentShader=`uniform sampler2D pigment;varying vec3 vCoat;
`+et.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec3 furTone=texture2D(pigment,vCoat.xy).rgb;
diffuseColor.rgb*=mix(vec3(1.),clamp(furTone*1.988,vec3(.48),vec3(1.45)),vCoat.z);`),C&&(et.fragmentShader=et.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight+=vec3(.088,.063,.046)*diffuseColor.rgb*(1.-smoothstep(.15,.239,vCoat.y));
 #include <opaque_fragment>`))},q.customProgramCacheKey=()=>X+(O.name.includes("\u043F\u0443\u0445")?"-strand":"-base"),O.material=q}function B(O,X,P=0,C=0,k=0){let V=new He;return V.name=X,V.position.set(P,C,k),O.add(V),V}let N=new ln({vertexColors:!0,roughness:.92,side:ke});N.shadowSide=qn,N.onBeforeCompile=O=>{O.fragmentShader=O.fragmentShader.replace("#include <opaque_fragment>",`
      // Soft backlight on pale guard hairs, warm undercoat and cool skylight.
      vec3 n=normal;
      float rim=pow(clamp(1.-abs(dot(n,normalize(vViewPosition))),0.,1.),2.3);
      float top=.4+.6*smoothstep(-.4,.75,n.y);
      outgoingLight=(outgoingLight*.51+diffuseColor.rgb*vec3(.084,.072,.062))+
        rim*sqrt(diffuseColor.rgb)*top*.66*mix(vec3(.57,.33,.15),vec3(.15,.43,.70),smoothstep(-.86,-.16,n.x));
      #include <opaque_fragment>
    `)};let W=N.clone();W.transparent=!0,W.depthWrite=!1,W.forceSinglePass=!0,W.onBeforeCompile=O=>{N.onBeforeCompile(O),O.fragmentShader=O.fragmentShader.replace("#include <normal_fragment_begin>",De.normal_fragment_begin.replace("normal *= faceDirection;",""))};function U(){let O=[],X=[],P=[],C=[];function k(q,Q,j,it=.52){let et=O.length/3;return O.push(q.x,q.y,q.z),X.push(Q.r,Q.g,Q.b),j&&(P.push(j.x,j.y,j.z),X.push(it)),et}function V(q,Q,j,it=!1,et=!0){let ft=O.length/3,Z=et?q:q+1;for(let at=0;at<=Q;at++)for(let dt=0;dt<Z;dt++){let[wt,Kt]=j(dt/q,at/Q);k(wt,Kt)}for(let at=0;at<Q;at++)for(let dt=0;dt<q;dt++){let wt=ft+dt+at*Z,Kt=ft+(dt+1)%Z+at*Z;it?C.push(wt,wt+Z,Kt,Kt,wt+Z,Kt+Z):C.push(wt,Kt,wt+Z,Kt,Kt+Z,wt+Z)}}function S(q,Q,j=10,it=16,et=()=>T(),ft=1){let Z=new In(q.map(me=>new n(...me))),at=Z.getSpacedPoints(it),dt=at.map((me,Ce)=>at[Math.min(it,Ce+1)].clone().sub(at[Math.max(0,Ce-1)]).normalize()),wt=Math.abs(dt[0].z)<.86?new n(0,0,1):new n(1,0,0),Kt=[],ue=[];dt.forEach((me,Ce)=>{let Se=Ce?Kt[Ce-1].clone():wt.clone();Kt.push(Se.addScaledVector(me,-Se.dot(me)).normalize()),ue.push(new n().crossVectors(me,Kt[Ce]))}),V(j,it,(me,Ce)=>{let Se=Math.round(Ce*it),Ie=Ce*(Q.length-1),Ge=Math.min(Q.length-2,Math.floor(Ie)),je=d(Q[Ge],Q[Ge+1],Ie-Ge);return[at[Se].clone().addScaledVector(Kt[Se],je*Math.cos(r*me)).addScaledVector(ue[Se],ft*je*Math.sin(r*me)),et(Ce,me)]})}function H(q,Q,j=N){let it=new Be;it.setAttribute("position",new de(O,3)),it.setAttribute("color",new de(X,P.length?4:3)),it.setIndex(C),P.length?it.setAttribute("normal",new de(P,3)):it.computeVertexNormals();let et=new Ye(it,j);return j===W&&(et.raycast=()=>{}),et.name=Q,et.castShadow=j===N,et.receiveShadow=!1,q.add(et),et}return{point:k,surface:V,sweep:S,mesh:H,I:C}}function G(O,X,P){o&&(X=Math.round(X*.46));let C=U(),k=O.geometry,V=k.index.array,{position:S,normal:H,color:q}=k.attributes,Q=new n,j=new n,it=new n,et=[],ft=0;for(let Se=0;Se<V.length;Se+=3)Q.fromBufferAttribute(S,V[Se]),j.fromBufferAttribute(S,V[Se+1]).sub(Q),it.fromBufferAttribute(S,V[Se+2]).sub(Q),ft+=j.cross(it).length(),et.push(ft);let Z=new n,at=new n,dt=new n,wt=new n,Kt=new n,ue=new Ee,me=new n,Ce=0;for(let Se=0;Se<X;Se++){let xt=function(Je,qe){Je.fromBufferAttribute(qe,Ge).multiplyScalar(1-$e),Je.addScaledVector(Q.fromBufferAttribute(qe,je),$e-I).addScaledVector(Q.fromBufferAttribute(qe,Ve),I)},Ie=ft*(Se+l())/X;for(;Ce<et.length-1&&et[Ce]<Ie;)Ce++;let Ge=V[Ce*3],je=V[Ce*3+1],Ve=V[Ce*3+2],$e=Math.sqrt(l()),I=$e*l();xt(Z,S),xt(at,H),xt(me,q),at.normalize();let At=P(Z,at,dt)*(.52+.56*l()+.42*Math.pow(l(),5));if(At<.6||at.lengthSq()<.5)continue;dt.normalize().addScaledVector(at,-dt.dot(at)),dt.x+=.12*Math.sin(Z.y*.35+Z.x*.15)+l()*.19-.095,dt.y+=l()*.21-.1,dt.z+=.14*Math.sin(Z.x*.2+Z.z*.23)+l()*.16-.08,dt.normalize();let St=Math.sin(Z.x*.095+Z.y*.067+Math.sin(Z.z*.077)),bt=.5+.5*Math.sin(.102*Z.y+.078*Z.z+1.6*St),Bt=At>17&&!o&&l()<.47,Yt=(.5+l()*.71)*Math.min(1.99,.61+At*.043);wt.crossVectors(at,dt).normalize().multiplyScalar(Yt),Kt.copy(Z).addScaledVector(at,-.57).addScaledVector(dt,-At*.1);let ge=.17+.15*l()+.2*bt;ue.setRGB(me.x,me.y,me.z).multiplyScalar(.82+l()*.21+.08*bt);let xe=C.point(j.copy(Kt).sub(wt),ue,at,.89);C.point(j.copy(Kt).add(wt),ue,at,.89);let be=At*At*.002;Bt&&(Kt.copy(Z).addScaledVector(dt,.49*At).addScaledVector(at,At*ge*.85),Kt.y-=be*.17,wt.multiplyScalar(.63),C.point(j.copy(Kt).sub(wt),ue.multiplyScalar(1.06),at),C.point(j.copy(Kt).add(wt),ue,at)),j.copy(Z).addScaledVector(dt,At).addScaledVector(at,At*ge),j.y-=be,j.x+=St*At*.067,O===Ot&&j.y<1&&(j.y=1),C.point(j,ue.multiplyScalar(1.08),at,.043),Bt?C.I.push(xe,xe+1,xe+2,xe+1,xe+3,xe+2,xe+2,xe+3,xe+4):C.I.push(xe,xe+1,xe+2)}return C.mesh(O.parent,O.name+" \xB7 \u043F\u0443\u0445",W)}function K(O,X,P,C,k,V,S,H,q=0){O.surface(k<2?6:14,k<2?4:9,(Q,j)=>{let it=s*(j-.5),et=Math.cos(it),ft=k*Math.sin(r*Q)*et,Z=S*Math.cos(r*Q)*et,at=new n(X+ft*Math.cos(q)+Z*Math.sin(q),P+V*Math.sin(it),C+Z*Math.cos(q)-ft*Math.sin(q));return[at,H.clone().multiplyScalar(.68+.32*h(at.y/15))]})}let $=[],pt=(O,X)=>$.push({rows:O,blend:X});pt([[-6,54,-8,2,2,2,2],[13,62,-8,93,113,72,79],[63,53,-7,128,134,105,117],[120,37,-12,132,147,118,126],[169,8,-12,139,167,119,124],[206,-15,-6,154,168,122,126],[243,-31,5,157,142,118,114],[278,-56,12,135,125,98,106],[303,-92,21,93,107,84,86],[330,-117,28,69,69,74,63],[357,-127,37,48,42,38,36],[377,-133,41,1,1,1,1]],0);for(let O of[-1,1]){let X=-10+O*68;pt([[-12,82,X,1,1,1,1],[5,68,X,84,93,49,43],[30,66,X,99,114,61,51],[82,54,X,99,116,69,55],[121,48,X,81,104,64,54],[157,62,X,68,82,57,51],[188,74,X,41,50,41,33],[213,70,X,1,1,1,1]],27);let P=45+O*33,C=-103+O*11;pt([[2,C-3,P,1,1,1,1],[17,C,P,25,28,27,24],[43,C+8,P-4,26,29,27,26],[86,C+16,P-9,30,30,32,28],[132,C+17,P-13,42,39,39,36],[164,C+7,P-14,51,55,47,44],[213,C-4,P-15,58,66,54,49],[258,C+2,P-15,39,46,36,37],[292,C+8,P-21,1,1,1,1]],20),pt([[-3,C-10,P+6,3,3,3,3],[6,C-11,P+6,33,34,27,25],[17,C-12,P+5,35,34,27,26],[27,C-9,P+3,31,29,26,24],[41,C-4,P,6,6,6,6]],12),pt([[-3,10,X,1,1,1,1],[7,10,X,57,51,29,25],[18,10,X,55,61,29,27],[29,16,X,43,47,24,22],[38,26,X,1,1,1,1]],12)}function ht(O,X){if(X<O[0][0]||X>O[O.length-1][0])return null;let P=0;for(;O[P+1][0]<X;)P++;let C=(X-O[P][0])/(O[P+1][0]-O[P][0]),k=[];for(let V=1;V<=6;V++){let S=O[Math.max(0,P-1)][V],H=O[P][V],q=O[P+1][V],Q=O[Math.min(O.length-1,P+2)][V];k.push(H+.5*C*(q-S+C*(2*S-5*H+4*q-Q+C*(3*(H-q)+Q-S))))}return k}function ct(){let O=o?8:5.7,X=o?57:77,P=o?60:82,C=o?45:61,k=X*P*C,V=new Float32Array(k),S=new Int32Array(k).fill(-1),H=[1,X,X*P],q=(o?[-27,-2,-22]:[-37,-2,-30]).map(et=>et*O);for(let et=0;et<P;et++){let ft=q[1]+O*et,Z=$.map(at=>ht(at.rows,ft));for(let at=0;at<C;at++)for(let dt=0;dt<X;dt++){let wt=q[0]+O*dt,Kt=q[2]+O*at,ue=200;for(let me=0;me<Z.length;me++){let Ce=Z[me];if(!Ce)continue;let Se=wt-Ce[0],Ie=Kt-Ce[1],Ge=Math.max(1,Ce[Se<0?2:3]),je=Math.max(1,Ce[Ie>0?4:5]),Ve=$[me].blend,$e=(Math.sqrt(u(Se/Ge)+u(Ie/je))-1)*Math.min(Ge,je);ue=Ve?Math.min(ue,$e)-Math.max(0,Ve-Math.abs(ue-$e))**2/(4*Ve):$e}V[dt+X*(et+P*at)]=Math.max(ue,-ft)}}let Q=U(),j=[0,1,X,X+1,X*P,X*P+1,X*P+X,X*P+X+1],it=new n;for(let et=0;et<C-1;et++)for(let ft=0;ft<P-1;ft++)for(let Z=0;Z<X-1;Z++){let at=Z+X*(ft+P*et),dt=0;for(let Ie=0;Ie<8;Ie++)V[at+j[Ie]]<0&&(dt|=1<<Ie);if(dt===0||dt===255)continue;let wt=0;it.set(0,0,0);for(let Ie=0;Ie<8;Ie++)for(let Ge=0;Ge<3;Ge++){let je=1<<Ge;if(Ie&je||!((dt>>Ie^dt>>Ie+je)&1))continue;let Ve=V[at+j[Ie]],$e=V[at+j[Ie+je]];it.x+=Ie&1,it.y+=Ie>>1&1,it.z+=Ie>>2&1,it.setComponent(Ge,it.getComponent(Ge)+Ve/(Ve-$e)),wt++}it.multiplyScalar(O/wt),it.x+=q[0]+Z*O,it.y+=q[1]+ft*O,it.z+=q[2]+et*O;let{x:Kt,y:ue,z:me}=it,Ce=.38*f(Kt+116,ue-273,81,39)+.17*f(Kt+43,ue-92,31,96)+.08*f(Kt-14,ue-186,64,33)+.29*f(Kt+38,ue-36,41,31),Se=y(Kt,ue,me,(.97-Ce)*(.36+.64*h((ue+1)/26)));S[at]=Q.point(it,Se);for(let Ie=0;Ie<3;Ie++){if(((dt^dt>>(1<<Ie))&1)===0)continue;let Ge=H[(Ie+1)%3],je=H[(Ie+2)%3],Ve=S[at],$e=S[at-Ge],I=S[at-je-Ge],xt=S[at-je];Math.min(Ve,$e,I,xt)<0||(dt&1?Q.I.push(Ve,$e,I,Ve,I,xt):Q.I.push(Ve,I,$e,Ve,xt,I))}}for(let et of[-1,1]){let ft=45+et*33,Z=-103+et*11;for(let at=-1;at<=1;at++){let dt=m(16447471).multiplyScalar(at===-1?.81:.95);K(Q,Z-36+at*5+Math.abs(at)*3,10.7,ft+10+at*12,16,10.8,8.4,dt,-.29),K(Q,-35+3*at+Math.abs(at)*4,10.1,-8+et*72+at*12,16,10.4,8.9,dt,-.24)}}return Q}let Tt=B(e,"\u0413\u0440\u0443\u0434\u044C \u0438 \u0445\u043E\u043B\u043A\u0430"),Ot=ct().mesh(Tt,"\u041B\u0430\u043F\u043A\u0438 \u0438 \u0442\u0443\u043B\u043E\u0432\u0438\u0449\u0435"),qt=G(Ot,42700,(O,X,P)=>{let C=f(O.x+146,O.y-251,96,79),k=f(O.x-70,O.y-85,111,91),V=h((O.y-195)/107);return P.set(.52+.22*X.x-.55*C+.79*V,-1,.31*X.z-.17),O.y<115&&O.x<-59&&P.set(-.31,-1,.24*X.z),(9+16*h((O.y-42)/92)+21*C+16*k)*h(O.y/26)}),vt={value:0};for(let O of[Ot,qt]){let X=O.material,P=X.clone();P.onBeforeCompile=C=>{X.onBeforeCompile(C),C.uniforms.breathAmount=vt,C.vertexShader=`uniform float breathAmount;
`+C.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float chest=smoothstep(64.,174.,position.y)*(1.-smoothstep(270.,360.,position.y));
        transformed+=breathAmount*chest*vec3(normal.x*2.4,2.4,normal.z*3.1);
      `)},P.customProgramCacheKey=()=>X===N?"cat-skin-breath":"cat-fuzz-breath",O.material=P}L(Ot),L(qt);let Lt=U();Lt.sweep([[98,63,-33],[151,49,12],[176,42,66],[190,38,124],[199,37,160],[204,31,191],[205,11,220],[202,-24,243],[181,-67,253],[166,-118,257],[164,-163,260],[166,-197,259],[171,-221,256],[175,-233,253]],[22,27,29,32,32,32,32,33,33,34,35,36,38,40,43,45,47,47,48,46,45,39,30,1],o?22:30,o?72:112,(O,X)=>D.clone().lerp(R,.35+.23*Math.cos(X*r)).multiplyScalar(.58+.16*h((O-.35)/.31)));let Gt=Lt.mesh(e,"\u0425\u0432\u043E\u0441\u0442"),jt=G(Gt,15400,(O,X,P)=>{let C=h((49-O.y)/55);return P.set(.22-.62*C+.56*h((-O.y-104)/101),-C,1-C),(24+10*C)*(.8+.2*h((O.y+235)/48))});for(let O of[Gt,jt])L(O,"tail");let It=[Gt,jt].map(O=>{let X=O.geometry.attributes.position,P=X.array.slice(),C=new Float32Array(X.count);for(let S=0;S<X.count;S++)C[S]=h((-X.getY(S)+1)/276);O.geometry.computeBoundingSphere(),O.geometry.boundingSphere.radius+=46,X.setUsage(rh);let k=NaN,V=NaN;return(S,H)=>{if(!(Math.abs(S-k)+Math.abs(H-V)<.18)){k=S,V=H;for(let q=0;q<C.length;q++){let Q=C[q],j=q*3;X.array[j]=P[j]+Q*(S+Q*H),X.array[j+1]=P[j+1]+Q*(.14*H+.035*S)}X.needsUpdate=!0}}}),Ct=B(e,"\u0413\u043E\u043B\u043E\u0432\u0430",-128,323,62);Ct.scale.set(.837,.787,.798);let pe=U();function Vt(O){let X=O>0?O/81:O/84,P=Math.sqrt(Math.max(0,1-X*X));return[95*P*(1+.072*f(O+27,0,26)-.017*f(O-28,0,23)+.081*f(O+62,0,19)),P]}function oe(O,X){let[P,C]=Vt(X),k=Math.sqrt(Math.max(0,1-u(O/(P+.002)))),V=Math.abs(O),S=8*f(O,X-38,56,35)+3.1*f(V-35,X-24,31,13)-4.4*f(V-35,X-5,20,14)+6.2*f(V-57,X+15,28,21)+17*f(O,X+25,18,34)+4*f(O,X+33,14,9)+23*f(V-17,X+44,27,20)+14*f(O,X+66,36,13)-4*f(O,X+56,3,14);return 84*k*C+42*h((-X-46)/38)+S*h(k/.34)*h((X+84)/16)*h((81-X)/17)}pe.surface(o?116:168,o?72:102,(O,X)=>{let P=s*(X-.5),C=Math.sin(P)*(X<.5?84:81),[k,V]=Vt(C),S=k*Math.sin(O*r),H=Math.cos(O*r),q=H<0?H*V*96+42*h((-C-46)/38):oe(S,C),Q=Math.abs(S),j=.96-.195*f(Q-38,C-4,24,16)-.15*f(S,C+55,25,5);return[new n(S,C,q),z(S,C,q,H,j)]});let _e=pe.mesh(Ct,"\u041C\u043E\u0440\u0434\u043E\u0447\u043A\u0430"),Rt=G(_e,32900,(O,X,P)=>{let C=h((O.z-21)/47)*h((74-Math.abs(O.x))/29),k=h(2*f(Math.abs(O.x)-38,O.y-6,28,21))*h((O.z-32)/25),V=h((O.z-86)/19)*h((26-Math.abs(O.x))/12);return P.set(O.x/87,O.y/44-.72,-.83+.98*h((-O.y-48)/23)),(1-k)*(1-V)*d(12+14*f(O.y+19,0,34),4.3,C)+4*h((-O.y-56)/21)});for(let O of[_e,Rt])L(O,"face");let Nt=[];for(let O of[-1,1]){let X=B(Ct,"\u0423\u0445\u043E",O*54,42,6);Nt.push(X),X.rotation.y=O*.33;let P=U();P.surface(o?26:44,o?15:23,(S,H)=>{let q=r*S,Q=Math.cos(q),j=Math.sin(q),it=Math.pow(1-Math.pow(H,1.19),.57),et=j*((35+4*h(H/.3))*it+.55),ft=82*H-15+4*Q-13*j*(1-H)*O,Z=h(Q)*h(H/.22)*h((1-H)/.18),at=31*Q*it+5+H*H*3-25*Z*it-11*(1-H)*Math.max(-Q,0),dt=h((Q-.27)/.43)*h((H-.15)/.25)*h((1-H)/.16),wt=D.clone().lerp(p,dt*.47).lerp(v,dt*(.12+.37*h(1-H)));return wt.multiplyScalar(.82+.18*H-.26*dt*(1-H)),[new n(et+(26+4*Math.sin(H*s))*O*H,ft,at),wt]});let C=P.mesh(X,"\u0423\u0448\u043D\u0430\u044F \u0440\u0430\u043A\u043E\u0432\u0438\u043D\u0430"),k=G(C,2010,(S,H,q)=>{let Q=Math.abs(S.x-O*.3*S.y);return q.set(O*.23-.08*S.x,.94,.13),S.z>2&&Q<14?4:9});for(let S of[C,k])L(S,"ear",O);let V=U();for(let S=0;S<216;S++){let H=.12+.55*l(),q=-O*(24*(1-H)-23*H),Q=65*H,j=10+8*(1-H)+l()*4,it=l(),et=D.clone().multiplyScalar(.77),ft=new n(.15*O,.5,.84),Z=V.point(new n(q,Q,j),et,ft);V.point(new n(q+.62,Q+.54,j+.2),et,ft),V.point(new n(q+O*it*21,Q+l()*15,j+l()*1.7),et,ft),V.I.push(Z,Z+1,Z+2)}V.mesh(X,"\u0421\u0432\u0435\u0442\u043B\u044B\u0435 \u043A\u0438\u0441\u0442\u043E\u0447\u043A\u0438",W)}let A=U();function st(O,X,P,C=12){A.sweep(O.map(([k,V,S])=>[k,V,oe(k,V)+(S||0)]),X,6,C,k=>P)}let rt=m(14064027);A.surface(30,12,(O,X)=>{let P=(O-.5)*2,C=P*(2.7+9.91*h(X*1.6)),k=-44.8+14.4*X+4.2*u(P)-7.2*u(P)*X;return[new n(C,k,oe(C,k)-.43+2.99*Math.sqrt(1-P*P)*Math.sin(s*X)),rt.clone().lerp(p,h(X)*.46).multiplyScalar(.64+.36*X)]},!1,!1),st([[0,-42,2],[0,-49,1.15],[0,-58,1.2]],[.23,.37,.31],m(10976119));for(let O of[-1,1]){st([[0,-58,.78],[6*O,-61,.98],[14*O,-63.9,.97],[21*O,-65.1,.6]],[.56,.6,.43,.09],m(10848641)),st([[3.7*O,-39.8,2.13],[6.8*O,-37.4,1.91],[9.41*O,-37.49,.94]],[.24,1.04,.34],m(9196626));for(let X=0;X<3;X++)for(let P=0;P<4;P++){let C=O*(16+5.25*P+X*1.6),k=-43-X*4.4+P*.65;K(A,C,k,oe(C,k)+.32,.41,.42,.53,m(12432558))}}let lt=A.mesh(Ct,"\u041D\u043E\u0441 \u0438 \u0440\u043E\u0442");lt.castShadow=!1;let Mt=new Be,Dt=[],kt=[],ne=[];function Y(O,X){let P=new In(O.map(S=>new n(...S))),C=10,k=P.getPoints(C),V=Dt.length/3;k.forEach((S,H)=>{let q=H/C,Q=k[Math.max(0,H-1)],j=k[Math.min(C,H+1)],it=2.35*X/Math.hypot(j.x-Q.x,j.y-Q.y);for(let ft of[-1,1])Dt.push(S.x-(j.y-Q.y)*it*ft,S.y+(j.x-Q.x)*it*ft,S.z),kt.push(ft,q);let et=V+2*H;H<C&&ne.push(et,et+1,et+2,et+1,et+2,et+3)})}for(let O of[-1,1]){for(let X=0;X<12;X++){let P=O*(21+l()*10),C=-41-12*l(),k=oe(P,C),V=33-X*5.98-5*l(),S=139+l()*47-X;Y([[P,C,k],[O*51,C+V*.32+2,k+9],[O*90,C+V*.62+1,k+9],[O*S,C+V-14,k+l()*18-21]],X%4===0?.85:.56)}for(let X=0;X<4;X++){let P=O*(31+l()*14),C=21+4*l(),k=oe(P,C);Y([[P,C,k],[P+O*14,C+13,k+6],[P+O*(24+19*l()),C+21+26*l(),k+3]],.28)}}Mt.setAttribute("position",new de(Dt,3)),Mt.setAttribute("uv",new de(kt,2)),Mt.setIndex(ne);let ae=new Ye(Mt,new an({transparent:!0,depthWrite:!1,side:ke,forceSinglePass:!0,vertexShader:`
      varying vec2 vUV;
      varying vec3 tint;
      void main(){
        vUV=uv;
        tint=mix(vec3(.79,.62,.48),vec3(.67,.79,.93),smoothstep(-50.,50.,position.x));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      varying vec2 vUV;
      varying vec3 tint;
      void main(){
        float pixel=max(.01,fwidth(vUV.x));
        float w=clamp(pixel*.58,.16,.99);
        float coverage=.18*exp(-2.2*(vUV.x*vUV.x)/(w*w))/max(w,pixel*.55);
        gl_FragColor=vec4(tint,coverage*.42*(1.-smoothstep(.26,1.,vUV.y)));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}));ae.name="\u0423\u0441\u044B",Ct.add(ae);let Wt=[];for(let O of[-1,1]){let it=function(et){C.visible=et>.034;for(let ft=0;ft<=24;ft++){let Z=ft/12-1,at=1-Z*Z,dt=O*(35.5+14.25*Z),wt=Math.pow(at,.68),Kt=3.7+1.13*Z-(1-et)*4.54*at,ue=Kt+et*(13.9-Z*1.35)*wt,me=Kt-et*(11.17+Z*1.7)*wt;for(let Se=0;Se<=10;Se++){let Ie=d(ue,me,Se/10),Ge=Se*25+ft;q.setXYZ(Ge,dt,Ie,oe(dt,Ie)+1.2+3.1*at*Math.sin(Se*s/10)*et),Q.setXY(Ge,(Z+.032)*O,(Ie-2.67)/15.4)}let Ce=.27+.73*wt;for(let Se=0;Se<10;Se++){let Ie=[6.4,3.8,2.1,1.26,-.39,.49,-.65,-1.34,-2.61,-4.73][Se]*Ce,Ge=(Se<5?ue:me)+Ie,Ve=[-.37,1.13,1.71,1.77,.67,.67,1.43,1.33,.75,-.38][Se]*(.45+.55*wt),$e=Se*25+ft,I=j[Se];H.setXYZ($e,dt,Ge,oe(dt,Ge)+Ve),S.setXYZ($e,I.r,I.g,I.b)}}q.needsUpdate=Q.needsUpdate=H.needsUpdate=!0,V.geometry.computeVertexNormals()},X=new ze(1,1,24,10),P=new an({side:ke,vertexShader:`
      varying vec2 uvEye;
      void main(){
        uvEye=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      varying vec2 uvEye;
      float sqr(vec2 p){return dot(p,p);}
      void main(){
        vec2 p=uvEye;
        float r=length(p);
        float ang=atan(p.y,p.x);
        float fibre=sin(ang*53.+r*7.)*.09+sin(ang*97.+r*19.)*.046+sin(ang*163.+sin(r*9.))*.045;
        vec3 iris=mix(vec3(.024,.043,.045),vec3(.123,.194,.165),smoothstep(.19,.89,r));
        iris*=.38+fibre*.43-.19*p.y;
        iris=mix(iris,vec3(.015,.009,.006),smoothstep(.80,.98,r));
        float pupil=1.-smoothstep(.53,.61,length(p*vec2(1.+.20*abs(p.y),.68)));
        vec3 c=mix(iris,vec3(.002,.003,.005),pupil);
        c+=vec3(.03,.055,.105)*smoothstep(.0,.63,p.y);
        vec2 glint=(p-vec2(-.24,.19))*vec2(7.7,6.1);
        c+=vec3(.205,.31,.40)*(1.-smoothstep(.43,1.16,max(abs(glint.x),abs(glint.y))));
        c+=vec3(.145,.065,.037)*exp(-sqr((p-vec2(.34,.11))*vec2(19.,12.)));
        c*=1.-.77*smoothstep(.05,.69,p.y);

        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),C=new Ye(X,P);C.frustumCulled=!1,C.name="\u0420\u0430\u0434\u0443\u0436\u043A\u0430",Ct.add(C);let k=new ze(1,1,24,9),V=new Ye(k,N),S=new un(new Float32Array(750),3);k.setAttribute("color",S),V.frustumCulled=!1,V.name="\u0412\u0435\u043A\u0438",Ct.add(V);let H=V.geometry.attributes.position,q=X.attributes.position,Q=X.attributes.uv,j=[15327701,12692644,7823710,3483939,2235165,2760738,4667701,11835024,14930887,16183783].map(m);for(let et of[C,V])et.geometry.boundingSphere=new ii(new n(37*O,6,74),39);Wt.push(it)}let le=0,Pt=0,ce=-1,Jt=0;function he(O,X,P=0,C=0,k=!1){Number.isFinite(O)||(O=0),X=Math.max(0,Math.min(.25,Number.isFinite(X)?X:0));let V=k?0:O;le=d(le,c(P),1-Math.exp(-X*5.65)),Pt=d(Pt,c(C),1-Math.exp(-X*.86)),Jt=k?0:Jt+X*(1.47+le*.31-Pt*.31);let S=Math.sin(Jt),H=le,q=Pt;vt.value=S;let Q=k?0:h((Math.sin(V*.27-.23)-.06)/.69),j=(1-q)*(1-Q);Ct.position.y=319+1.6*S+9*H+4*j-4*q,Ct.position.x=-128+1.1*S-2.9*H,Ct.rotation.order="YXZ",Ct.rotation.y=-.454-.118*Math.sin(V*.29)-.032*Math.sin(V*.19)+H*.091,Ct.rotation.x=.316-.042*j+.019*Math.sin(V*.36)-.225*H+.084*q,Ct.rotation.z=-.014+.037*Math.sin(V*.34)+.129*H-.051*q;let it=Math.pow(Math.max(0,Math.cos(V*.81+.95)),56),et=h((it-.02)*1.17),ft=(.164+.046*Math.cos(V*.74)+.175*Math.pow(Math.max(0,Math.sin(.28*V-1.6)),4))*j*(1-et)*(1-h((H-.064)/.46));Math.abs(ft-ce)>.004&&(Wt.forEach(Z=>Z(c(ft))),ce=ft);for(let Z=0;Z<2;Z++){let at=k?0:Math.pow(Math.max(0,Math.cos(V*.93+1.24+Z*2.35)),41);Nt[Z].rotation.z=(Z?1:-1)*(-.082+.015*Math.sin(.53*V)-.146*at-.086*H),Nt[Z].rotation.x=-.14+.11*at+.074*H}for(let Z of It)Z(Math.sin(V*.69)*(14+21*H)*(1-.75*q),6*Math.sin(V*1.16+.23)+H*21)}he(0,0);let F=[[Ct,0,-6,9,.093],[e,-83,222,10,.136],[e,55,132,0,.143]],b=new ii,ut=new n;function Ut(O,X,P){for(let[C,k,V,S,H]of F){b.center.set(k,V,S).applyMatrix4(C.matrixWorld);let q=O.origin.distanceTo(b.center);if(b.radius=H+Math.min(.056,11*X*q),O.intersectSphere(b,ut)&&O.origin.distanceTo(ut)<P)return ut.clone()}}return{group:t,update:he,touch:Ut}}function hd(){let i=new He;i.name="\u0421\u0442\u0430\u0440\u044B\u0439 \u0434\u0432\u043E\u0440";let t=J,e=(...P)=>new t(...P),n=Math.PI,s=19770624,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=(P,C)=>P+(C-P)*r(),a=P=>P[Math.floor(r()*P.length)],l=matchMedia("(pointer:coarse)").matches,c=[],h=[],d=[];function u(P,C,k,V=!1){let S=document.createElement("canvas");S.width=P,S.height=C,k(S.getContext("2d"),P,C);let H=new Pn(S);return V&&(H.wrapS=H.wrapT=hi),c.push(H),H}let f=u(256,256,(P,C,k)=>{let V=P.createImageData(C,k);for(let S=0;S<V.data.length;S+=4)V.data[S]=r()*256,V.data[S+1]=r()*256,V.data[S+2]=r()*256,V.data[S+3]=255;P.putImageData(V,0,0)},!0),m={value:0},_={value:0},g={value:0},p={t:m,rain:_,noiseTex:{value:f}},v=`
    uniform float t,rain;
    uniform sampler2D noiseTex;
    float noiseAt(vec2 uv){return texture2D(noiseTex,uv/256.).r;}
    float gauss(vec2 x){return exp(-dot(x,x));}
    const vec2 moonRay=vec2(.017,.143);
    const vec3 lamp=vec3(-5.03,2.52,-16.3);
    // Air scatters the cold skylight most strongly just above the ground.
    // Warm windows keep their contrast while unlit walls recede.
    vec3 aerial(vec3 c,vec3 p){
      vec3 v=p-cameraPosition;
      float farAir=smoothstep(7.,45.,length(v));
      float layer=exp(-max(.0,p.y-.2)*.57);
      float halo=exp(-abs(v.x+v.z*moonRay.x)*.12);
      float fog=farAir*(.42+.267*layer+.081*rain);
      vec3 tint=mix(vec3(.021,.071,.156),vec3(.034,.105,.214),halo);
      float emit=smoothstep(.094,.76,max(c.r,c.g));
      return mix(c,tint,fog*(1.-.76*emit));
    }
 `,T=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
 `;function M(P,C,k={}){let V=new an({...k,uniforms:{...p,...k.uniforms},vertexShader:P,fragmentShader:v+C});return d.push(V),V}function R(P,C,k,V=0){let S=new Ye(C,k);return S.name=P,S.renderOrder=V,S.receiveShadow=S.castShadow=!1,i.add(S),h.push(C),S}let D=`
   varying vec3 wp;varying vec2 st;
   void main(){
     st=uv;wp=(modelMatrix*vec4(position,1.)).xyz;
     gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
   }`,x=M(`
   varying vec3 dir;
   void main(){
     dir=position;
     vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*dir,1.);
     gl_Position=p.xyww;
   }`,`
   varying vec3 dir;
   float fb(vec2 p){
     return .49*noiseAt(p)+.29*noiseAt(2.07*p)+.14*noiseAt(4.21*p)+.08*noiseAt(8.43*p);
   }
   void main(){
     vec3 rd=normalize(dir);
     vec2 q=vec2(atan(rd.x,-rd.z),asin(rd.y));
     vec2 offset=q-moonRay;
     float a=length(offset);
     vec3 sky=mix(vec3(.016,.099,.321),vec3(.002,.012,.082),smoothstep(.0,.295,q.y));
     sky=mix(vec3(.024,.068,.122),sky,smoothstep(-.06,.044,q.y));
     sky+=vec3(.017,.079,.186)*exp(-a*9.);
     vec2 c=q*vec2(11.,32.)+vec2(.031*t,0.);
     float v=fb(c*1.3+1.23*fb(c*2.7));
     float cloud=smoothstep(.43,.75,v+rain*.082);
     vec2 sp=q*269.;
     vec3 h=texture2D(noiseTex,(floor(sp)+.5)/256.).rgb;
     sky+=vec3(.52,.77,.94)*smoothstep(.966,1.,h.r)*gauss((fract(sp)-h.gb)*5.5)*(.61+.23*sin(t*.71+h.y*41.));
     vec2 disc=offset/.0203;
     vec3 rock=normalize(vec3(disc,sqrt(max(.0,1.-dot(disc,disc)))));
     float maria=fb(rock.xy*3.+vec2(2.4,.1)+rock.z);
     maria=mix(maria,smoothstep(.32,.68,maria),.58);
     float face=1.-smoothstep(.0194,.0209,a);
     vec3 lunar=vec3(.49,1.29,1.78)*(.31+maria*1.17)*(.72+.24*rock.z);
     sky=mix(sky,lunar,face);
     sky+=vec3(.067,.277,.488)*exp(-a*40.);
     sky=mix(sky,vec3(.081,.158,.296)*(.46+v*.74)+vec3(.23,.41,.53)*exp(-a*18.),
          cloud*(.53+.27*rain));
     float dusk=exp(-abs(q.y-.061)*13.)*(.44+.56*v);
     float lining=smoothstep(.33,.56,v)*(1.-smoothstep(.565,.74,v));
     float drift=exp(-length(offset*vec2(4.6,22.)));
     sky+=(1.-face)*(1.-.84*rain)*(vec3(.105,.022,.059)*dusk
       +vec3(.13,.25,.32)*lining*exp(-a*9.)+vec3(.09,.127,.165)*drift);
     sky*=1.-rain*.41;
     gl_FragColor=vec4(sky,1.);
     ${T}
   }`,{side:vn,depthWrite:!1,depthTest:!0}),y=R("\u041B\u0443\u043D\u0430 \u0438 \u043E\u0431\u043B\u0430\u043A\u0430",new wn(2,2,2),x,98);y.position.y=-250,y.frustumCulled=!1,y.raycast=()=>{};let z=`
   attribute vec3 tint; varying vec3 vTint; varying vec3 wp;
   uniform float t;
   void main(){
     wp=position;
     vTint=tint;
     gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
   }`,L=M(z,`
   varying vec3 vTint; varying vec3 wp;
   void main(){
     vec3 c=vTint;
     c=aerial(c,wp);
     c*=1.-rain*.19;
     gl_FragColor=vec4(c,1.);
     ${T}
   }`,{side:ke});function B(){let P=[],C=[],k=[],V=[];function S(j,it=[1,1,1],et=0,ft=0){return P.push(j.x,j.y,j.z),C.push(...it),k.push(et,ft),P.length/3-1}function H(j,it,et){V.push(j,it,et)}function q(j,it,et,ft,Z,at=Z){let dt=S(j,Z);S(it,Z,1),S(et,at,1,1),S(ft,at,0,1),H(dt,dt+1,dt+2),H(dt,dt+2,dt+3)}function Q(j,it,et=1){let ft=new Be;return ft.setAttribute("position",new de(P,3)),ft.setAttribute("tint",new de(C,3)),it!==L&&ft.setAttribute("uv",new de(k,2)),ft.setIndex(V),R(j,ft,it,et)}return{tri:H,quad:q,v:S,put:Q}}let N=(P,C)=>P.map(k=>k*C),W=B(),U=B(),G=B(),K=B();function $(P,C,k,V,S,H,q){let Q=P-V*.5,j=P+V*.5,it=k+H*.5,et=k-H*.5,ft=C-S*.5,Z=C+S*.5;W.quad(e(Q,ft,it),e(j,ft,it),e(j,Z,it),e(Q,Z,it),q),W.quad(e(j,ft,it),e(j,ft,et),e(j,Z,et),e(j,Z,it),N(q,.72)),W.quad(e(Q,ft,et),e(Q,ft,it),e(Q,Z,it),e(Q,Z,et),N(q,1.35)),W.quad(e(Q,Z,it),e(j,Z,it),e(j,Z,et),e(Q,Z,et),N(q,1.61)),W.quad(e(Q,ft,it),e(j,ft,it),e(j,ft,et),e(Q,ft,et),N(q,.49))}function pt(P,C,k,V,S,H=6){let q=new t().subVectors(C,P).normalize(),Q=new t().crossVectors(q,Math.abs(q.z)>.94?e(1,0,0):e(0,0,1)).normalize(),j=new t().crossVectors(q,Q),it;for(let et=0;et<H;et++){let ft=Q.clone().multiplyScalar(Math.cos(2*n*et/H)).addScaledVector(j,Math.sin(2*n*et/H)),Z=N(S,.67+Math.abs(ft.y)*.13+Math.max(0,-ft.z)*1.5+r()*.16),at=Lt.clone().sub(P),dt=Math.max(0,ft.dot(at.normalize()))*Math.exp(-.053*Lt.distanceToSquared(P));Z[0]+=dt*.39,Z[1]+=dt*.142,Z[2]+=dt*.046;let wt=U.v(P.clone().addScaledVector(ft,k),Z);U.v(C.clone().addScaledVector(ft,V),Z),et||(it=wt);let Kt=et===H-1?it:wt+2;U.tri(wt,Kt,wt+1),U.tri(wt+1,Kt,Kt+1)}}let ht=u(2048,512,(P,C,k)=>{let V=P.createLinearGradient(0,0,0,k);V.addColorStop(0,"#315382"),V.addColorStop(.8,"#213457"),V.addColorStop(1,"#213453"),P.fillStyle=V,P.fillRect(0,0,C,k);for(let S=0;S<32;S++)for(let H=0;H<5;H++){let q=S*64,Q=H*98;P.fillStyle="rgba(12,21,41,"+r()*.19+")",P.fillRect(q,Q,64,98),P.fillStyle="#192e4a77",P.fillRect(q,Q,64,1),P.fillRect(q,Q,1,98);let j=S%8===0,it=r()<(H===0?.14:.24),et=a(["#fdd498","#fbb67c","#ffe5c4","#d4e4ff","#fcebd3","#f6b681"]),ft=q+(j?24:11),Z=Q+22,at=j?15:32,dt=47;P.fillStyle="#16253c",P.fillRect(ft-2,Z-2,at+5,dt+6),P.fillStyle=it?et:a(["#233452","#17283f","#16263e","#223355"]),P.fillRect(ft,Z,at,dt),it&&(P.fillStyle="rgba(64,29,25,"+o(.1,.42)+")",P.fillRect(ft,Z,at*r()*.52,dt),P.fillRect(ft+at*.76,Z,at*.24,dt),r()<.43&&P.fillRect(ft+3,Z+dt*.53,at*.62,dt*.47)),P.fillStyle=it?"#4b4143bb":"#142743",P.fillRect(ft,Z+10,at,2),j||(P.fillRect(ft+at*.55,Z,3,dt),P.fillRect(ft+at*.21,Z,2,dt)),P.fillStyle="#506e91",P.fillRect(ft-3,Z+dt+3,at+8,2)}for(let S=0;S<9e3;S++)P.fillStyle="rgba(12,16,30,.1)",P.fillRect(r()*C,r()*k,1,o(1,9))});ht.colorSpace=Ke,ht.anisotropy=4;let ct=M(D,`
   varying vec2 st;varying vec3 wp;
   uniform sampler2D facade;
   void main(){
     vec3 c=texture2D(facade,st).rgb;
     c*=.81+smoothstep(.10,.52,c.r)*.15;
     c*=1.+1.02*smoothstep(.24,.83,max(c.r,c.g));
     c=aerial(c+vec3(.001,.002,.011),wp);
     c*=1.-rain*.24;
     gl_FragColor=vec4(c,1.);
     ${T}
   }`,{uniforms:{facade:{value:ht}}}),Tt=[-1.6,2.585,-35,31.04,5.04],Ot=.148,qt=new Ue().makeTranslation(Tt[0],0,Tt[2]).multiply(new Ue().makeRotationY(Ot)).multiply(new Ue().makeTranslation(-Tt[0],0,-Tt[2]));function vt(P,C,k,V,S,H=0){let q=R("\u0416\u0438\u043B\u043E\u0439 \u0434\u043E\u043C",new ze(V,S),ct,1);if(q.position.set(P,C,k),q.rotation.y=H,H)return;q.rotation.y=Ot;let Q=C+S/2,j=[.008,.022,.061];$(P,C,k-1.7,V,S,3.35,j),$(P,Q,k-1.48,V+.28,.14,3.2,j);for(let it=0;it<9;it++){let et=P-V*.44+it*V*.109;$(et,Q+.125,k-.8,.36,.25,.42,N(j,.72)),$(et,Q+.24,k-.8,.41,.035,.47,j),it%3===0&&($(et-.3,Q+.51,k-1,.026,1.02,.024,j),$(et-.3,Q+.93,k-1,.52,.023,.025,j))}for(let it=2;it<32;it+=8){let et=P-V/2+(it+.95)*V/32;for(let ft=1;ft<=4;ft++){let Z=C-S/2+S*(ft+.16)/5;$(et,Z,k+.2,1.61,.062,.5,j),$(et,Z+.168,k+.42,1.61,.3,.04,[.034,.067,.117]),$(et,Z+.329,k+.42,1.63,.023,.048,j);for(let at=0;at<5;at++)$(et-.8+at*.4,Z+.16,k+.45,.021,.3,.021,j)}}}vt(...Tt),W.put("\u0421\u0442\u0435\u043D\u044B, \u0431\u0430\u043B\u043A\u043E\u043D\u044B \u0438 \u0430\u043D\u0442\u0435\u043D\u043D\u044B",L).geometry.applyMatrix4(qt),W=B(),vt(-25,2.32,-26,24,4.6,.89),vt(23,2.24,-29,26,4.44,-.89),vt(-24,2.17,-40,24,4.26,.24),vt(22,2.38,-41,24,4.72,-.18);for(let P=0;P<28;P++){let C=(P-14)*3.2;Math.abs(C)>14&&$(C,1.71,-45-r()*3,3.62,o(3.9,7),3,[.01,.028,.061])}let Lt=e(-5.03,2.52,-16.3);pt(e(-5.03,.15,-16.3),e(-5.03,2.42,-16.3),.043,.025,[.009,.014,.025]),pt(e(-5.03,2.39,-16.3),Lt,.063,.12,[.08,.054,.03]),pt(e(-5.03,2.59,-16.3),e(-5.03,2.71,-16.3),.155,.023,[.025,.018,.019],12),pt(e(-5.03,2.69,-16.3),e(-5.03,2.77,-16.3),.021,.009,[.044,.037,.03]),pt(e(-5.03,.12,-16.3),e(-5.03,.58,-16.3),.084,.055,[.018,.032,.04]),R("\u0424\u043E\u043D\u0430\u0440\u044C",new On(.123,16,12),M(D,`
 void main(){gl_FragColor=vec4(3.7,1.94,.76,1.);
 ${T}
 }`)).position.copy(Lt);let jt=R("\u0422\u0451\u043F\u043B\u044B\u0439 \u0432\u043E\u0437\u0434\u0443\u0445",new ze(4.3,4.3),M(D,`
   varying vec2 st;
   void main(){
     float d=length(st-.5);
     float glow=exp(-d*13.)*.61+exp(-d*d*295.)*.84;
     gl_FragColor=vec4(1.,.48,.13,glow*(1.-smoothstep(.41,.5,d)));
     ${T}
   }`,{transparent:!0,blending:ji,depthWrite:!1}),2);jt.position.copy(Lt),jt.position.z+=.14;let It=.076,Ct=P=>{let C=(S,H)=>Math.exp((Math.cos(P-S)-1)/(H*H)),k=1+.101*Math.sin(P*5-.94)+.057*Math.cos(P*7)+.031*Math.sin(P*19)-.637*C(3.022,.239)-.18*C(.59,.208)-.052*C(2.01,.22),V=C(1.37,.289);return e(-1.32+Math.cos(P)*7.19*k*(1+V*.24),It,-16.71+6.84*Math.sin(P)*k*(1+V*.85))},pe=B(),Vt=B(),oe=Array.from({length:6},()=>new J(-150,-150,-10)),_e=0,Rt=M(D,`
   varying vec3 wp;varying vec2 st;
   uniform sampler2D facade;uniform vec3 rings[6];uniform float age;
   float noise(vec2 p){return texture2D(noiseTex,p/256.,-1.38).b-.5;}
   void main(){
     float fringe=smoothstep(.83,1.,st.x);
     vec2 q=wp.xz;
     vec3 toCam=normalize(cameraPosition-wp);
     float n=noise(q*vec2(1.63,8.)+vec2(.31*t,t*.85));
     float k=noise(q*vec2(4.41,17.)+vec2(-.37*t,-t*1.14)+n*.73);
     float m=noise(q*vec2(.69,2.1)+vec2(.093*t,.24*t));
     float rip=0.;vec2 push=vec2(0.);
     for(int i=0;i<6;i++){
       vec3 ring=rings[i];float dt=age-ring.z;
       if(dt<0.||dt>3.)continue;
       vec2 dis=(q-ring.xy)*vec2(1.,.61);
       float r=length(dis);
       float f=r-dt*1.4;
       float wave=sin(f*9.41)*exp(-4.81*f*f)*smoothstep(.0,.13,dt)*(1.-smoothstep(.22,2.77,dt));
       rip+=wave;push+=wave*dis/(.001+r);
     }
     float wind=1.+rain*.72;
     vec3 normal=normalize(vec3(((n+k*.5)*.021+m*.032)*wind+push.x*.065,1.,((k*.69+n)*.062+m*.091)*wind+push.y*.049));
     vec3 rr=reflect(-toCam,normal);
     vec3 toPlane=wp-vec3(-1.6,2.585,-35.);
     const vec3 N=vec3(.14746,0.,.989068);
     vec3 hit=toPlane+rr*(dot(toPlane,N)/max(.10,-dot(rr,N)));
     vec2 fac=vec2(dot(hit,N.zyx*vec3(1.,1.,-1.)),hit.y)/vec2(31.04,5.04)+.5;
     vec3 facadeColor=texture2D(facade,clamp(fac,.002,.998),-1.35).rgb;
     float visibility=smoothstep(.15,.55,fac.y)*(1.-smoothstep(.96,1.06,fac.y))*(1.-smoothstep(.455,.5,abs(fac.x-.5)));
     vec3 col=vec3(.002,.011,.036)+vec3(.007,.026,.067)*smoothstep(-.4,.4,n+m);
     col+=facadeColor*.47*visibility;
     col+=vec3(.016,.087,.19)*smoothstep(.88,1.45,fac.y);
     float beam=(rr.x-moonRay.x);
     float streak=gauss(vec2(beam*21.,(rr.y-.138)*10.));
     col+=vec3(.057,.29,.53)*streak;
     col+=vec3(.67,1.38,1.86)*gauss(vec2(beam*41.,(rr.y-.099)*57.));
     vec2 lampRay=normalize((lamp-cameraPosition).xz);
     float across=rr.x-lampRay.x;
     float ld=length(wp.xz-lamp.xz);
     float streakL=gauss(vec2(across*83.,(rr.y-.084)*36.));
     col+=vec3(1.36,.74,.246)*streakL*smoothstep(.04,1.39,wp.z-lamp.z);
     col+=vec3(.134,.069,.021)*gauss(vec2(across*34.,ld*.14));
     // Soft silhouettes of the two trees ripple with the water normals.
     vec2 skyRay=rr.xy/max(-rr.z,.16);
     vec2 left=wp.xy+skyRay*(10.11+wp.z)-vec2(-4.52,0.);
     vec2 right=wp.xy+skyRay*(13.18+wp.z)-vec2(4.157,0.);
     float shadowL=gauss((left-vec2(.31,4.2))*vec2(.63,.62))+gauss((left-vec2(.12,1.3))*vec2(4.6,.47));
     float shadowR=gauss((right-vec2(-.34,4.9))*vec2(.45,.5))+gauss((right-vec2(-.12,1.5))*vec2(4.8,.47));
     float shade=shadowL*smoothstep(-10.11,-9.6,wp.z)+shadowR*smoothstep(-13.18,-12.1,wp.z);
     col*=1.-.81*min(1.,shade);
     col*=1.-.18*smoothstep(-9.,-3.,wp.z)*(.53+.33*noise(q*vec2(2.,11.)));
     col+=vec3(.048,.107,.116)*smoothstep(-9.,-3.,wp.z)*max(0.,2.*k+n)*exp(-abs(beam)*15.);
     col=mix(col,vec3(.012,.065,.069),fringe*(.29+.17*m));
     col*=1.-fringe*.49;
     col=aerial(col,wp);
     col+=vec3(.25,.55,.73)*max(0.,rip);
     col*=1.-rain*.29;
     gl_FragColor=vec4(col,1.);
     ${T}
   }`,{side:ke,uniforms:{facade:{value:ht},rings:{value:oe},age:g}}),Nt=pe.v(e(-1.32,It,-16.71)),A=192,st=M(z,`
   varying vec3 vTint; varying vec3 wp;
   void main(){
     vec2 q=wp.xz;
     float lush=.46*noiseAt(q*1.6)+.28*noiseAt(q*5.4)+.17*noiseAt(q*21.)+.09*noiseAt(q*69.);
     float grain=noiseAt(q*vec2(54.,27.));
     vec3 grass=mix(vec3(.003,.012,.029),vec3(.029,.086,.073),smoothstep(.19,.85,lush));
     vec3 dx=dFdx(wp),dy=dFdy(wp);
     float n=abs(dot(normalize(cross(dx,dy)),normalize(vec3(.18,.44,-.34))));
     vec3 c=mix(vTint,grass,.68)*(.31+n*.47+grain*.38);
     c+=vec3(.082,.045,.009)*exp(-.19*dot(wp.xz-lamp.xz,wp.xz-lamp.xz));
     c=aerial(c,wp);
     c*=1.-rain*.29;
     gl_FragColor=vec4(c,1.);
     ${T}
   }`,{side:ke});function rt(P,C){let k=(P.x+1.32)*C-1.32,V=Math.min(-.46,(P.z+16.71)*C-16.71),S=Math.min(1,Math.max(0,(C-1.13)*2)),H=.11*Math.sin(k*1.21+V*.74)+.058*Math.cos(V*1.53-k*.32)+.03*Math.sin(k*3.1+V*.97);return e(k,It+Math.min(.147,Math.max(0,C-1)*1.41)+H*S,V)}for(let P=0;P<A;P++){let C=Ct(2*n*P/A),k=Ct(2*n*(P+1)/A);pe.tri(Nt,pe.v(k,void 0,1),pe.v(C,void 0,1));let V=C,S=k;for(let H of[1.035,1.109,1.23,1.41,1.67,1.92,2.25,2.61,3.4,5]){let q=rt(k,H),Q=rt(C,H);if(V.z>-.47&&S.z>-.47)break;Vt.quad(V,S,q,Q,[.006,.018,.024],[.012,.03,.042]),V=Q,S=q}}let lt=pe.put("\u041F\u0440\u0443\u0434",Rt);Vt.put("\u0422\u0440\u0430\u0432\u044F\u043D\u0438\u0441\u0442\u044B\u0439 \u0431\u0435\u0440\u0435\u0433",st);function Mt(P){!P||!Number.isFinite(P.x+P.z)||oe[_e++%oe.length].set(P.x,P.z,g.value)}s=53281;let Dt=l?1960:3540;for(let P=0;P<Dt;P++){let C=o(0,2*n),k=Ct(C),V=.982+r()*.16,S=(k.x+1.32)*V-1.32,H=(k.z+16.71)*V-16.71,q=It+Math.max(0,V-1)*.92,Q=(.21+.13*Math.cos(C*8.2)+.18*Math.sin(C*5.2))*o(.55,1.33);if(Q<.056||H>-10&&Math.abs(S)<3.7)continue;let j=[.007,.03,.044],it=o(.77,1.62),et=e(S+o(-.14,.14),q+Q,H+o(-.06,.06)),ft=G.v(e(S-.013,q,H),j),Z=G.v(e(S+.013,q,H),j);G.tri(ft,Z,G.v(et,N([.027,.149,.129],it))),r()<.035&&$(et.x,et.y,et.z,.022,.035,.02,[.33,.33,.15])}for(let P=0;P<110;P++){let C=Ct(a([-.08,-2.16,-2.79,1.82,2.95,2.53,2.77,.91,1.68])+.34*(r()-.5)),k=o(.47,.96),V=(C.x+1.32)*k-1.32,S=(C.z+16.71)*k-16.71,H=It+.009+r()*.014,q=o(.081,.234),Q=N([.079,.315,.175],o(.42,1.06)),j=W.v(e(V,H,S),N(Q,.63)),it=null;for(let et=0;et<=9;et++){let ft=et*.634,Z=W.v(e(V+Math.sin(ft)*q,H+r()*.007,S+Math.cos(ft)*q),Q);it!==null&&W.tri(j,Z,it),it=Z}}function kt(P,C,k,V){let S=V*o(.24,.74),H=W.v(e(P,C+S,k),[.071,.13,.166]),q=[];for(let Q=0;Q<3;Q++){let j=[];for(let it=0;it<8;it++){let et=.785398*it,ft=[.46,.86,1][Q]*V*o(.86,1.14),Z=e(P+Math.cos(et)*ft,C+S*[.88,.5,-.4][Q],k+.71*Math.sin(et)*ft),at=[.093,.037,.014][Q]*o(.71,1.26),dt=[at*.67,at,at*1.52];j.push(W.v(Z,dt))}for(let it=0;it<8;it++){let et=(it+1)%8;Q?(W.tri(q[it],j[it],j[et]),W.tri(q[it],j[et],q[et])):W.tri(H,j[it],j[et])}q=j}}for(let P of[-1.12,-.213,-2.35,.067,.41,2.84,3.291,3.44,4.708,1.51,1.86,.884,.61])for(let C=0;C<4;C++){let k=Ct(P+r()*.14);kt(k.x,It+.007,k.z,o(.097,.284))}s=31019;let ne=l?201:358;for(let P=0;P<ne;P++){let C=o(.36,2.51),k=Ct(C),V=o(.982,1.59),S=rt(k,V);if(S.z>-.47||S.z<-12.9)continue;let H=.5+.5*Math.sin(2.61*S.x+2.17*S.z),q=o(.068,.27)*(.72+H)*(Math.abs(S.x)<1.9?.68:1),Q=l?7:11;for(let j=0;j<Q;j++){let it=S.x+o(-.06,.06),et=S.z+o(-.08,.08),ft=S.y-.043,Z=q*o(.51,1.45),at=o(.005,.014),dt=o(-.57,.57)*Z,wt=e(it+dt,ft+Z,et+o(-.63,.63)*Z),Kt=[.003,.019,.018],ue=N([.021,.151,.117],o(.37,1.21)),me=G.v(e(it-at,ft,et),Kt),Ce=G.v(e(it+at,ft,et),Kt);if(G.tri(me,Ce,G.v(wt,ue)),r()<.017){let Se=W.v(e(wt.x-.008,wt.y,wt.z),ue);W.tri(Se,W.v(e(wt.x+.011,wt.y,wt.z),[.16,.22,.21]),W.v(e(wt.x,wt.y+.022,wt.z),[.64,.74,.57]))}}V<1.089&&r()<.13&&kt(S.x,S.y,S.z,o(.064,.228))}let Y=M(z.replace("wp=position;","wp=position; wp.x+=vWind(position);").replace("void main()",`
 float vWind(vec3 pos){return .042*sin(pos.x*.91+t*1.08+pos.z*.43)*clamp((pos.y-.14)*3.,0.,1.);}
 void main()`),`
 varying vec3 vTint; varying vec3 wp;
 void main(){
   vec3 c=aerial(vTint,wp)*(1.-rain*.26);
   gl_FragColor=vec4(c,1.);
   ${T}
 }`,{side:ke});G.put("\u041A\u0430\u043C\u044B\u0448\u0438",Y),s=510851;let ae=u(256,256,(P,C,k)=>{function V(H,q,Q,j,it,et){let ft=H+Math.sin(Q)*j,Z=q-Math.cos(Q)*j;if(P.beginPath(),P.moveTo(H,q),P.lineTo(ft,Z),P.strokeStyle="#737373",P.lineWidth=it,P.stroke(),et>0)for(let at=-1;at<2;at++){let dt=.7+r()*.3;V(H+(ft-H)*dt,q+(Z-q)*dt,Q+at*o(.43,.91),j*o(.54,.77),it*.77,et-1)}if(et<2)for(let at=0;at<5;at++){let dt=o(0,n),wt=ft+o(-14,14),Kt=Z+o(-18,18),ue=o(67,243)|0;P.fillStyle="rgb("+ue+","+ue+","+ue+")",P.beginPath(),P.ellipse(wt,Kt,o(2,5),o(4,9),dt,0,2*n),P.fill()}}for(let H=0;H<5;H++)V(128,205,(H-2)*.416,o(40,54),1.35,3);P.globalCompositeOperation="destination-in";let S=P.createRadialGradient(128,135,88,128,135,122);S.addColorStop(0,"white"),S.addColorStop(1,"#ffffff00"),P.fillStyle=S,P.fillRect(0,0,C,k)});function Wt(P,C=!1){return M(`
   attribute vec3 tint; varying vec3 vTint; varying vec2 st; varying vec3 wp;
   uniform float t;
   void main(){
     st=uv;vec3 p=position;
     #ifdef SEDGE
       const vec2 sway=vec2(.019,.004);
     #else
       const vec2 sway=vec2(.048,.018);
     #endif
     p.x+=sway.x*sin(1.9*p.y+t*.87+p.z*.48)*smoothstep(.1,1.,uv.y);
     p.y+=sway.y*cos(.74*p.z+p.x*1.1+t*.71)*uv.y;
     vec3 dl=p-vec3(-5.03,2.52,-16.3);
     vTint=tint+vec3(.096,.065,.016)*exp(-.153*dot(dl,dl));
     wp=p;
     gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,`
   varying vec2 st;varying vec3 vTint;varying vec3 wp;uniform sampler2D sprig;
   void main(){
     vec4 s=texture2D(sprig,st);
     vec3 leaf=vTint*(.34+s.r*1.15);
     #ifdef SEDGE
       if(s.a<.19)discard;
       leaf=mix(vec3(.006,.021,.027),leaf,smoothstep(.15,.83,st.y));
     #else
       if(s.a<.30)discard;
     #endif
     gl_FragColor=vec4(aerial(leaf,wp)*(1.-rain*.22),1.);
     ${T}
   }`,{side:ke,defines:C?{SEDGE:1}:{},uniforms:{sprig:{value:P}}})}let le=Wt(ae);function Pt(P,C,k,V,S,H,q=0){let Q=o(-.63,.63)*V;K.quad(e(P-V*.5,C-S*.5,k-Q),e(P+V*.5,C-S*.5,k+Q),e(P+V*.5+q,C+S*.5,k+Q),e(P-V*.5+q,C+S*.5,k-Q),N(H,.49),H)}let ce=[.008,.016,.027];function Jt(P,C,k,V,S){s=Math.abs(Math.floor(C*271353));let H=Math.sign(P),q=ft=>{let Z=H*(ft.x-.15),at=(H>0?1.38:2.08)+Math.max(0,-ft.z-11)*.05;return Z<at&&(ft.x=.15+H*(at+.17*(Z-at))),ft};function Q(ft,Z,at,dt,wt){let Kt=e(Math.sin(Z),Math.cos(Z),o(-.34,.34)).normalize(),ue=q(ft.clone().addScaledVector(Kt,at));if(wt>1){let me=ft.clone().lerp(ue,.52);me.x+=Math.cos(ue.y*17.13)*at*.047,me.z-=Math.sin(ue.x*11.37)*at*.067,pt(ft,me,dt,dt*.79,ce,6),pt(me,ue,dt*.79,dt*.66,ce,6)}else pt(ft,ue,dt,dt*(wt?.66:.18),ce,4);if(wt>0)for(let me=-1;me<=1;me++){let Ce=ft.clone().lerp(ue,me===0?1:o(.63,.99));Q(Ce,Z*.74+o(-.35,.35)+me*o(.26,.86),at*o(.58,.8),dt*o(.49,.71),wt-1)}if(wt===0||wt===1){let me=o(.44,1.51),Ce=N([.005,.046,.054],me),Se=o(.61,1.23)*k/6*(l?1.18:1);Pt(ue.x,ue.y+.08,ue.z,Se,Se*.82,Ce,r()*.12)}}let j=e(P,.18,C),it=e(P+S*.53,k*.35,C+.09),et=j.clone().lerp(it,.68);et.x+=.052,et.z-=.12,pt(j,et,V,V*.84,ce,9),pt(et,it,V*.84,V*.74,ce,9);for(let ft=-1;ft<2;ft++){let Z=et.clone().lerp(it,ft===0?1:o(.3,1));Q(Z,S*.38+ft*o(.31,.77),k*o(.19,.285),V*.59,l?2:3)}}Jt(-4.52,-10.11,6.37,.149,.71),Jt(4.157,-13.18,7.23,.191,-.683),Jt(-10.31,-22.3,4.31,.151,-.33),Jt(9.37,-23.55,5.37,.146,.24),Jt(-11.38,-8.32,7.36,.205,.48),Jt(11.57,-10.34,6.18,.216,-.78),s=219303;for(let P=0;P<171;P++){let C=o(-26,26),k=o(-32.8,-25.5),V=N([.011,.032,.066],o(.55,1.02)),S=o(.98,3.04);Pt(C,S*.38,k,1.29*S,S,V)}for(let P=0;P<319;P++){let C=r()*n*2,k=Ct(C),V=o(1.13,1.6),S=(k.x+1.32)*V-1.32,H=(k.z+16.71)*V-16.71;if(H>-12&&Math.abs(S)<4.2)continue;let q=o(.48,1.82)*(H>-11?.74:1),Q=N([.006,.092,.07],o(.36,1.08));Pt(S,q*.42,H,q*1.21,q,Q)}W.put("\u0426\u0432\u0435\u0442\u044B \u0438 \u043A\u0443\u0432\u0448\u0438\u043D\u043A\u0438",L),U.put("\u041A\u0440\u043E\u043D\u044B \u0438 \u0441\u0442\u0432\u043E\u043B\u044B",L),K.put("\u0421\u0430\u0434",le,2);let he=u(256,128,P=>{for(let C=0;C<214;C++){let k=o(-1,1),V=128+111*k,S=o(112,127),H=o(35,119)*(1-k*k*.76),q=o(.69,2.52),Q=o(-.34,.27)*H+k*17,j=o(94,255)|0;P.fillStyle="rgb("+j+","+j+","+j+")",P.beginPath(),P.moveTo(V-q,S),P.quadraticCurveTo(V,S-H*.61,V+Q,S-H),P.quadraticCurveTo(V+q*1.4,S-H*.59,V+q,S),P.fill()}}),F=Wt(he,!0),b=B();for(let P=0;P<(l?1192:2811);P++){let C=o(.21,2.82),k=o(.989,1.81),V=rt(Ct(C),k);if(V.z>-.52||V.z<-14)continue;let S=.5+.5*Math.sin(2.61*V.x+2.17*V.z),H=o(.136,.281)*(.79+S*.69),q=o(.101,.282)*(r()<.5?1:-1),Q=o(-.106,.106),j=e(V.x,V.y-.054,V.z),it=N([.025,.119,.099],o(.46,1.27)),et=o(-.019,.019),ft=j.clone().add(e(-q,-et,Q)),Z=j.clone().add(e(q,et,-Q));b.quad(ft,Z,Z.clone().add(e(0,H,.028)),ft.clone().add(e(0,H,.028)),[.003,.022,.024],it)}b.put("\u041E\u0441\u043E\u043A\u0430",F,3),s=93501;let ut=B();for(let P=0;P<64;P++){let C=o(-7,6),k=o(.28,1.84),V=o(-21,-6),S=o(.026,.066),H=[r(),r(),r()];ut.quad(e(C-S,k-S,V),e(C+S,k-S,V),e(C+S,k+S,V),e(C-S,k+S,V),H)}let Ut=M(`
    varying vec2 st;attribute vec3 tint;uniform float t;varying float strength;
    void main(){
      st=uv;float phase=t*(.6+tint.g*.54)+tint.x*32.;
      strength=pow(.5+.5*sin(phase),4.)*.88;
      vec3 pos=position+vec3(.15*sin(phase*.47),.105*cos(phase*.64),.122*cos(phase*.34));
      gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
    }`,`
    varying vec2 st;varying float strength;
    void main(){
      vec2 p=st-.5;
      float c=gauss(p*10.)+.17*gauss(p*4.);
      gl_FragColor=vec4(vec3(1.2,1.54,.22),c*strength*(1.-rain));
      ${T}
    }`,{transparent:!0,blending:ji,depthWrite:!1,side:ke});ut.put("\u0421\u0432\u0435\u0442\u043B\u044F\u0447\u043A\u0438",Ut,2);function O(P,C,k,V){V||(m.value=P),_.value=k,g.value+=C}function X(){i.removeFromParent();for(let P of[...c,...h,...d])P.dispose()}return{group:i,water:lt,splash:Mt,update:O,dispose:X}}function ud(i,t,e,n){let s=new He;s.name="\u0421\u0435\u0440\u0432\u0430\u043D\u0442 \xB7 \u0421\u0435\u043C\u0435\u0439\u043D\u044B\u0439 \u0447\u0430\u0439";let r=Math.PI,o=r*2,a=J,l={value:1};s.userData.setLamp=A=>{l.value=A};let c=new Map,h=new Map,d=8077,u=()=>(d=Math.imul(d,1664525)+1013904223>>>0)/4294967296,f=(A,st={})=>new ln({color:A,roughness:.48,...st});function m(A,st,rt){let lt=document.createElement("canvas");lt.width=A,lt.height=st,rt(lt.getContext("2d"),A,st);let Mt=new Pn(lt);return Mt.colorSpace=Ke,Mt.anisotropy=4,Mt}let _=f(2495247),g=f(16762478,{metalness:.43,roughness:.26,emissive:1050624}),p=f(16775920,{map:n.enamel,roughness:.24}),v=f(2115760,{map:n.enamel,roughness:.19}),T=f(16777215,{map:n.lime,vertexColors:!0,roughness:.59}),M=m(1024,512,(A,st,rt)=>{A.fillStyle="#fffbec",A.fillRect(0,0,st,rt);for(let lt=0;lt<32;lt++){A.strokeStyle=lt%2?"#24438d":"#103277",A.lineWidth=lt%2?3:6;for(let Mt of[-1,1]){A.beginPath(),A.moveTo((lt-3)*64+Mt*5,25);for(let Dt=1;Dt<=6;Dt++)A.lineTo((lt-3+Dt*Mt*.5)*64+Mt*5,25+Dt*34);A.stroke()}}for(let lt=0;lt<=6;lt++)for(let Mt=-1;Mt<=16;Mt++){let Dt=(Mt+lt%2*.5)*64,kt=25+lt*34;A.save(),A.translate(Dt,kt),A.rotate(.785),A.fillStyle="#e2ac49",A.fillRect(-6,-6,12,12),A.fillStyle="#673e17",A.fillRect(-2,-2,4,4),A.restore()}for(let lt of[5,14,237,248])A.fillStyle="#c89132",A.fillRect(0,lt,st,4);A.save(),A.translate(512,384);for(let lt=0;lt<8;lt++){A.rotate(r/4),A.fillStyle="#153884",A.beginPath(),A.moveTo(0,20),A.bezierCurveTo(8,38,28,54,0,85),A.bezierCurveTo(-28,54,-8,38,0,20),A.fill(),A.strokeStyle="#ac792c",A.lineWidth=2,A.stroke(),A.fillStyle="#7192b7",A.beginPath(),A.ellipse(0,50,2.4,17,0,0,o),A.fill(),A.save(),A.rotate(r/8),A.strokeStyle="#a97529",A.beginPath(),A.moveTo(0,14),A.lineTo(0,97),A.stroke();for(let Mt of[-1,1])A.beginPath(),A.ellipse(6*Mt,72,4,12,.48*Mt,0,o),A.fillStyle="#4162ac",A.fill();A.fillStyle="#d9a24c",A.beginPath(),A.arc(0,92,5,0,o),A.fill(),A.restore()}for(let[lt,Mt]of[[15,"#af7929"],[12,"#103478"],[6,"#dea54f"]])A.fillStyle=Mt,A.beginPath(),A.arc(0,0,lt,0,o),A.fill();A.restore()}),R=f(16777215,{map:M,roughness:.205}),D=m(512,512,(A,st,rt)=>{A.translate(st*.5,rt*.5),A.fillStyle="#feedd1",A.strokeStyle="#fae6bd";for(let lt=0;lt<18;lt++)A.lineWidth=lt%3===0?4:2,A.beginPath(),A.arc(0,0,9+lt*11,0,o),A.stroke();for(let lt=0;lt<48;lt++){A.rotate(o/48);for(let[Mt,Dt,kt]of[[169,8,56],[214,12,33],[103,5,39]])A.beginPath(),A.ellipse(0,Mt,Dt,kt,0,0,o),A.stroke()}}),x=f(16772297,{map:D,alphaTest:.47,side:ke}),y=m(1024,512,(A,st,rt)=>{A.fillStyle="#161f32",A.fillRect(0,0,st,rt);for(let lt=0;lt<12;lt++){let Mt=lt*84+9;A.fillStyle=["#813d2f","#355656","#274060","#4d5837"][lt>>2],A.fillRect(Mt,0,84,rt);let Dt=A.createLinearGradient(Mt,0,Mt+84,0);Dt.addColorStop(0,"#0007"),Dt.addColorStop(.21,"#fff2"),Dt.addColorStop(.61,"#fff0"),Dt.addColorStop(1,"#0008"),A.fillStyle=Dt,A.fillRect(Mt,0,84,rt),A.fillStyle="#e8bd7a",A.font="bold 14px Georgia",A.textAlign="center";for(let[kt,ne]of["\u0421\u041E\u0427\u0418\u041D\u0415\u041D\u0418\u042F","\u041F\u041E\u042D\u0417\u0418\u042F","\u0420\u0410\u0421\u0421\u041A\u0410\u0417\u042B"].entries())kt===lt>>2&&(A.save(),A.translate(Mt+42,209),A.rotate(-r/2),A.font="24px Georgia",A.fillText(ne,0,8),A.restore());for(let kt of[26,35,78,349,413,469,482])A.fillRect(Mt+4,kt,75,3);A.font="22px Georgia",A.fillText("\u2726",Mt+42,65),A.fillText(["I","II","III","IV"][lt%4],Mt+42,387)}}),z=f(16777215,{map:y,roughness:.6,emissiveMap:y,emissive:3750201}),L=new Map([[i,"\u0428\u043F\u043E\u043D"],[t,"\u0424\u0430\u0441\u0430\u0434\u044B \u0438 \u0443\u0433\u043B\u0443\u0431\u043B\u0435\u043D\u0438\u044F"],[e,"\u041B\u0430\u0442\u0443\u043D\u044C"],[g,"\u041F\u043E\u0437\u043E\u043B\u043E\u0442\u0430"],[R,"\u041A\u043E\u0431\u0430\u043B\u044C\u0442\u043E\u0432\u044B\u0439 \u043E\u0440\u043D\u0430\u043C\u0435\u043D\u0442"],[p,"\u0424\u0430\u0440\u0444\u043E\u0440"],[T,"\u041F\u0435\u0440\u0435\u043F\u043B\u0451\u0442\u044B \u0438 \u0434\u0435\u0442\u0430\u043B\u0438"],[v,"\u0421\u0438\u043D\u044F\u044F \u0433\u043B\u0430\u0437\u0443\u0440\u044C"],[z,"\u041A\u043E\u0440\u0435\u0448\u043A\u0438 \u043A\u043D\u0438\u0433"],[_,"\u0426\u043E\u043A\u043E\u043B\u044C \u0438 \u0441\u0442\u044B\u043A\u0438"],[x,"\u041A\u0440\u0443\u0436\u0435\u0432\u043D\u044B\u0435 \u0441\u0430\u043B\u0444\u0435\u0442\u043A\u0438"]]);function B(A,st,rt,lt,Mt,Dt=0,kt=0,ne=0,Y=16777215){c.has(A)||c.set(A,{p:[],n:[],uv:[],i:[],c:[]});let ae=c.get(A),Wt=ae.p.length/3,le=st.attributes;(Dt||kt||ne)&&st.applyMatrix4(new Ue().makeRotationFromEuler(new ni(Dt,kt,ne)));let Pt=le.position,ce=le.normal,Jt=le.uv;h.has(Y)||h.set(Y,new Ee(Y));let he=h.get(Y);for(let F=0;F<Pt.count;F++)ae.p.push(rt+Pt.getX(F),lt+Pt.getY(F),Mt+Pt.getZ(F)),ae.n.push(ce.getX(F),ce.getY(F),ce.getZ(F)),ae.uv.push(Jt?Jt.getX(F):0,Jt?Jt.getY(F):0),A.vertexColors&&ae.c.push(he.r,he.g,he.b);if(st.index)for(let F of st.index.array)ae.i.push(F+Wt);else for(let F=0;F<Pt.count;F++)ae.i.push(F+Wt);st.dispose()}function N(A,st,rt,lt,Mt,Dt,kt,ne=0,Y=16777215,ae=0){let Wt=ne?new ts(Mt,Dt,kt,1,ne):new wn(Mt,Dt,kt);if(A===i||A===t){let le=Wt.attributes.uv,Pt=u(),ce=u();for(let Jt=0;Jt<le.count;Jt++){let he=le.getX(Jt),F=le.getY(Jt);le.setXY(Jt,Pt+(Dt>Mt?F*Dt:he*Mt)*.8,ce+(Dt>Mt?he*Mt:F*Dt)*.9)}}B(A,Wt,st,rt,lt,0,0,ae,Y)}function W(A,st,rt,lt,Mt,Dt,kt,ne=0,Y=16777215){let ae=Math.max(Mt,Dt,kt)<.024;B(A,new On(1,ae?8:12,ae?5:8).scale(Mt,Dt,kt),st,rt,lt,0,0,ne,Y)}function U(A,st,rt,lt,Mt,Dt=.0019,kt=0,ne=28){B(A,new Ri(Mt,Dt,4,Mt<.036?14:ne),st,rt,lt,r*.5+kt)}function G(A,st,rt,lt,Mt,Dt=22,kt=0){let ne=new Ci(Mt.map(([Y,ae])=>new Ft(Y,ae)),Dt);if(A===R){let Y=ne.attributes.uv;for(let ae=0;ae<Y.count;ae++)Y.setY(ae,.504+Y.getY(ae)*.493)}B(A,ne,st,rt,lt,kt)}function K(A,st,rt,lt,Mt,Dt=.004){let kt=new In(Mt.map(ne=>new a(...ne)));B(A,new di(kt,12,Dt,6,!1),st,rt,lt)}function $(A,st,rt){N(e,A,st,rt,.023,.072,.005,.002),W(g,A,st,rt+.012,.016,.018,.012),W(t,A,st,rt+.019,.011,.014,.0058)}function pt(A=!1){let st=new an({transparent:!0,depthWrite:!1,forceSinglePass:!0,side:A?qn:ke,uniforms:{warm:l},defines:{PANE:A?1:0},vertexShader:`
    varying vec3 localP, eyeRay, normalL;varying vec2 coord;
    void main(){
     localP=position;coord=uv;normalL=normal;
     eyeRay=position-(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`
    uniform float warm;
    varying vec3 localP,eyeRay,normalL;varying vec2 coord;
    void main(){
     vec3 V=normalize(eyeRay),N=normalize(normalL);
     vec3 R=reflect(V,N);
     float edge=pow(clamp(1.-abs(dot(N,V)),0.,1.),3.);
     vec3 ll=normalize(vec3(2.07,1.76,.91)-localP);
     vec3 window=normalize(vec3(2.92,1.81,2.77)-localP);
     float blue=max(0.,dot(R,window));
     float lamp=max(0.,dot(R,ll));
     vec3 color=vec3(.094,.16,.29);
     float opacity;
     #if PANE
      vec2 b=min(coord,1.-coord);
      vec2 aa=fwidth(coord);
      float glint=max(1.-smoothstep(.0,.008+aa.x,b.x),1.-smoothstep(.0,.002+aa.y,b.y));
      glint*=1.-smoothstep(.06,.26,max(aa.x,aa.y));
      float wash=pow(blue,12.);
      vec2 hit=localP.zy+R.zy*(2.92-localP.x)/max(.01,R.x)-vec2(2.94,1.58);
      // Faint, slightly defocused reflected sash. In cabinet coordinates, +X faces the window.
      float sash=(1.-smoothstep(.41,.5,abs(mod(hit.x+.46,.92)-.46)))*(1.-smoothstep(.75,.88,abs(hit.y)))*
       (1.-smoothstep(1.27,1.36,abs(hit.x)))*step(.3,R.x);
      color=vec3(.016,.047,.083)+vec3(.31,.52,.76)*wash*(.24+.32*sash)
        +vec3(1.,.51,.115)*(pow(lamp,45.)+.32*pow(lamp,9.))*warm+vec3(.21,.32,.49)*glint;
      opacity=.054+.18*edge+.27*glint+.047*wash;
     #else
      float spark=pow(blue,70.)+warm*pow(lamp,124.);
      float silver=pow(abs(dot(R,normalize(vec3(.74,.04,.68)))),26.);
      float u=coord.x*3.14159*16.,v=coord.y*8.;
      float cut=pow(1.-min(abs(sin(u+v)),abs(sin(u-v))),12.)*(1.-smoothstep(.75,2.,fwidth(u)));
      vec3 cold=vec3(.38,.655,1.)*(pow(blue,14.)+.22*silver+.26*edge);
      vec3 amber=vec3(1.,.49,.145)*pow(lamp,14.)*warm;
      color*=.35;
      color+=cold+amber+vec3(.89,.97,1.)*(spark*1.21+.31*edge+.24*cut);
      opacity=clamp(.091+.42*edge+.41*spark+.14*silver+.26*cut,.09,.79);
     #endif
     gl_FragColor=vec4(color,opacity);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`});return L.set(st,A?"\u0420\u0430\u0437\u0434\u0432\u0438\u0436\u043D\u044B\u0435 \u0441\u0442\u0451\u043A\u043B\u0430":"\u0413\u0440\u0430\u043D\u0451\u043D\u044B\u0439 \u0445\u0440\u0443\u0441\u0442\u0430\u043B\u044C"),st}let ht=pt(!0),ct=pt(!1),Tt=f(3359049,{roughness:.29,metalness:.42,emissive:66827});L.set(Tt,"\u0417\u0430\u0434\u043D\u0435\u0435 \u0437\u0435\u0440\u043A\u0430\u043B\u043E"),N(_,0,.056,.285,2.403,.112,.515),N(t,0,.119,.306,2.538,.043,.59,.008),N(i,0,.46,.296,2.508,.65,.576,.01),N(_,0,.454,.586,2.449,.636,.02);for(let A of[-1,1]){let st=A*.838;N(i,st,.452,.604,.753,.615,.024,.004),N(t,st,.452,.617,.69,.556,.006,.003),N(i,st,.452,.621,.672,.537,.006,.002),$(A*.51,.54,.625),N(t,A*1.246,.46,.303,.024,.65,.571,.004)}for(let A=0;A<3;A++){let st=.246+A*.205;N(i,0,st,.606,.898,.196,.035,.005),N(t,0,st,.625,.837,.151,.006,.002);for(let rt of[-1,1]){let lt=rt*.271;N(e,lt,st,.636,.121,.011,.011,.003);for(let Mt of[-1,1])N(g,lt+.058*Mt,st,.634,.012,.018,.023)}}N(t,0,.788,.311,2.534,.04,.606,.009),N(i,0,.819,.325,2.58,.052,.65,.012),N(e,0,.816,.649,2.532,.0025,.001),N(t,0,1.555,.021,2.509,1.421,.042),N(Tt,.421,1.546,.049,1.645,1.38,.009);for(let A of[-1.24,-.417,.415,1.24])N(i,A,1.566,.235,.039,1.453,.454,.005);for(let A of[.859,2.262])N(i,0,A,.246,2.518,.029,.481,.007),N(e,0,A,.485,2.482,.003,.003);N(t,0,2.29,.257,2.576,.034,.508,.007),N(i,0,2.319,.245,2.54,.038,.49,.008);for(let A of[1.32,1.77]){N(i,-.828,A,.232,.789,.021,.398,.004);for(let st of[0,.83]){N(ht,st,A,.228,.792,.009,.381),N(Tt,st,A,.421,.79,.008,.004);for(let rt of[-1,1])for(let lt of[.103,.365])N(e,st+rt*.387,A-.01,lt,.022,.011,.024)}}for(let A of[-.83,0,.83]){N(t,A,1.559,.446,.01,1.368,.015,.002),N(e,A+.003,1.559,.455,.0024,1.357,.0024);for(let st of[-1,1]){let rt=A+st*.197,lt=.443+st*.005;N(ht,rt,1.559,lt,.403,1.362,.005),N(e,rt+st*.195,1.559,lt+.005,.006,1.358,.004),$(rt+st*.165,1.473,lt+.003)}}function Ot(A,st,rt,lt){B(x,new ze(2*lt,2*lt),A,st+.001,rt,-r/2)}function qt(A,st,rt,lt,Mt=0,Dt=!0){let kt=lt*.18,ne=[[0,0],[lt*.5,0],[lt*.65,.2*kt],[lt*.93,.83*kt],[lt,kt],[lt*.99,kt*1.14],[lt*.88,kt*.94],[lt*.66,kt*.56],[lt*.54,kt*.42]];Mt||ne.push([0,kt*.42]),G(Dt?R:p,A,st,rt,ne,Mt?32:22,Mt);let Y=Math.cos(Mt),ae=Math.sin(Mt);for(let[Wt,le,Pt]of[[lt,.99,g],[lt*.64,.54,v],[lt*.59,.49,g]])Wt<lt&&!Dt||U(Pt,A,st+Y*kt*le,rt+ae*kt*le,Wt,.0015,Mt,Mt?32:22);if(Mt){let Wt=new Ei(lt*.54,32),le=Wt.attributes.uv;for(let Pt=0;Pt<le.count;Pt++)le.setXY(Pt,.5+(le.getX(Pt)-.5)*.24,.25+(le.getY(Pt)-.5)*.48);B(R,Wt,A,st+Y*kt*.42,rt+ae*kt*.42,Mt-r/2)}}function vt(A,st,rt,lt){qt(A,st+lt*.96+.004,rt,lt,r/2-.16);for(let Mt of[-1,1]){let Dt=A+Mt*lt*.32;N(e,Dt,st+.002,rt,.005,.004,lt*.82),N(e,Dt,st+.014,rt+lt*.38,.005,.028,.005),N(e,Dt,st+lt*.41,rt-lt*.028,.005,lt*.82,.005)}}function Lt(A,st,rt,lt=1){qt(A,st,rt,.067,0,!1),st+=.006,G(R,A,st,rt,[[.022,0],[.029,.003],[.029,.009],[.042,.024],[.049,.06],[.047,.07]],20),G(p,A,st,rt,[[.046,.07],[.043,.044],[.033,.021],[.014,.012],[0,.012]],20),K(p,A,st,rt,[[.046*lt,.06,0],[.066*lt,.064,0],[.069*lt,.042,0],[.035*lt,.019,0]],.0043),U(g,A,st+.07,rt,.0465,.0021,0,20)}function Gt(A,st,rt,lt=1,Mt=!0){let Dt=.108*lt;G(R,A,st,rt,[[.04,0],[.059,.007],[Dt*.71,.022],[Dt*.96,.059],[Dt,.088],[Dt*.89,.131],[.058,.164],[.061,.177]],30),U(g,A,st+.174,rt,.061),U(v,A,st+.011,rt,.057,.0035),G(p,A,st,rt,[[.062,.178],[.058,.187],[.035,.199],[.008,.204]],24),W(v,A,st+.214,rt,.014,.017,.014);let kt=[[Dt*.88,.131,0],[Dt+.04,.139,0],[Dt+.054,.1,0],[Dt+.036,.055,0],[Dt*.93,.052,0]];if(K(p,A,st,rt,kt,.009),Mt){let ne=new In([[-.074,.045,0],[-.117,.067,0],[-.144,.114,0],[-.163,.165,0],[-.184,.176,0]].map(Wt=>new a(...Wt))),Y=new di(ne,16,1,16,!1),ae=Y.attributes.position;for(let Wt=0;Wt<ae.count;Wt++){let le=Math.floor(Wt/17)/16,Pt=ne.getPointAt(le),ce=.012+.023*(1-le)**1.4;ae.setXYZ(Wt,Pt.x+(ae.getX(Wt)-Pt.x)*ce,Pt.y+(ae.getY(Wt)-Pt.y)*ce,Pt.z+(ae.getZ(Wt)-Pt.z)*ce)}Y.computeVertexNormals(),B(p,Y,A,st,rt),W(_,A-.183,st+.176,rt,.005,.012,.011,-.5)}else K(p,A,st,rt,kt.map(ne=>[-ne[0],ne[1],0]),.009)}for(let A of[-.258,0,.258])vt(A,1.775,.125,A===0?.142:.11);for(let A of[-.297,-.149,.149,.297])Lt(A,1.776,.312,A>0?1:-1);for(let A of[-.254,.254])vt(A,1.325,.108,.124);Gt(.011,1.326,.203),Lt(-.272,1.326,.307,-1),Lt(.272,1.326,.307);let jt=.875;Ot(-.17,jt,.249,.178),Gt(-.17,jt+.003,.249,.78,!1);for(let A=0;A<6;A++)qt(.19,jt+.011*A,.237,.135,0,A===5);function It(A,st,rt,lt,Mt,Dt=5,kt=16,ne=.79){let Y=[],ae=[],Wt=[];for(let ce=0;ce<=Dt;ce++){let Jt=ce/Dt,he=lt*(ne+(1-ne)*Jt)*(ce%2&&ce!==Dt?.942:1);for(let F=0;F<=kt;F++){let b=o*(F+.5*(ce%2))/kt;if(Y.push(he*Math.sin(b),Jt*Mt,he*Math.cos(b)),Wt.push(F/kt,Jt),F===kt||ce===Dt)continue;let ut=ce*(kt+1)+F,Ut=ut+1,O=ut+kt+1,X=O+1;ce%2?ae.push(ut,Ut,X,ut,X,O):ae.push(ut,Ut,O,Ut,X,O)}}let le=new Be;le.setIndex(ae),le.setAttribute("position",new de(Y,3)),le.setAttribute("uv",new de(Wt,2));let Pt=le.toNonIndexed();Pt.computeVertexNormals(),B(ct,Pt,A,st,rt),le.dispose()}function Ct(A,st,rt,lt,Mt){G(ct,A,st,rt,[[.001,0],[Mt*.78,0],[Mt*.79,.004],[Mt*.34,.009],[.007,.019],[.005,.34*lt],[.008,.4*lt],[Mt*.81,.49*lt]],14),It(A,st+.49*lt,rt,Mt,.315*lt,4,14,.82),G(ct,A,st,rt,[[Mt,.805*lt],[Mt*.96,.979*lt],[Mt*.952,lt],[Mt*.9,lt-.001]],18),U(ct,A,st+lt,rt,Mt*.946,.00165,0,18)}function pe(A,st,rt,lt){G(ct,A,st,rt,[[0,0],[lt,0],[lt,.006],[lt*.89,.009],[0,.009]],14)}function Vt(A,st,rt){pe(A,st,rt,.072),It(A,st,rt,.075,.166,7,18,.96),G(ct,A,st,rt,[[.075,.166],[.073,.188],[.045,.211],[.027,.239],[.024,.282],[.036,.291],[.036,.299],[.021,.302]],22);for(let lt of[.253,.268,.287])U(ct,A,st+lt,rt,.027,.0032);B(ct,new eo(.043,1),A,st+.33,rt)}Vt(.622,1.326,.177);for(let A=0;A<3;A++)Ct(.813+A*.142,1.326,.17,.265,.056);for(let A=0;A<6;A++)Ct(.53+A*.119,1.326,.34,.17,.039);for(let A=0;A<6;A++)Ct(.519+A*.12,.875,.326,.136,.039);for(let A=0;A<6;A++){let st=.516+A*.123;pe(st,.875,.156,.037),It(st,.875,.156,.044,.116,5,14,.842),U(g,st,.991,.156,.044,.00165,0,18)}pe(.615,1.776,.192,.069),It(.615,1.776,.192,.125,.318,8,22,.55),U(ct,.615,2.095,.192,.125,.005),G(ct,1.015,1.776,.23,[[0,0],[.113,0],[.088,.018],[.026,.041],[.029,.091],[.062,.119]],20),It(1.015,1.895,.23,.184,.128,5,22,.34),U(ct,1.015,2.025,.23,.184,.004);for(let A of[.533,.697])G(v,A,1.776,.366,[[.03,0],[.03,.005],[.009,.013],[.007,.051],[.034,.066],[.036,.112],[.03,.138]],20),U(g,A,1.914,.366,.03);let oe=[7679011,1915197,1521490,6774845];function _e(A,st,rt,lt,Mt,Dt,kt){let ne=oe[kt>>2];N(T,A,st+Mt/2,rt,lt,Mt,Dt,0,ne);let Y=new ze(lt,Mt,6,1),ae=Y.attributes.uv;for(let Wt=0;Wt<ae.count;Wt++)Y.attributes.position.setZ(Wt,.006*Math.sin(r*ae.getX(Wt))),ae.setX(Wt,(10+kt*84+ae.getX(Wt)*81)/1024);Y.computeVertexNormals(),B(z,Y,A,st+Mt/2,rt+Dt*.5+4e-4),N(T,A,st+Mt-.002,rt,lt*.805,.004,Dt*.935,0,15851445)}for(let A=0,st=-1.195;A<12;A++){let rt=.046+u()*.018,lt=[.244,.212,.274][A>>2];_e(st+rt*.5,1.331,.201+u()*.013,rt,lt,.173,A),st+=rt+.004}for(let A=0;A<4;A++){let st=.24+u()*.028,rt=.899+A*.046;N(T,-1.053,rt,.224,st,.044,.203,0,oe[A]),N(T,-1.053,rt,.326,st*.97,.032,.002,0,12823688)}let Rt=m(512,384,(A,st,rt)=>{let lt=A.createLinearGradient(0,0,0,rt);lt.addColorStop(0,"#7797bb"),lt.addColorStop(.59,"#ecc997"),lt.addColorStop(.595,"#456c86"),lt.addColorStop(1,"#24314a"),A.fillStyle=lt,A.fillRect(0,0,st,rt),A.fillStyle="#ffeabe",A.beginPath(),A.arc(359,143,45,0,o),A.fill();for(let Mt=0;Mt<300;Mt++)A.fillStyle="rgba(255,215,164,.27)",A.fillRect(u()*st,230+u()*152,5+u()*32,1+u()*4);A.fillStyle="#422f24",A.fillRect(188,63,5,214),A.beginPath(),A.moveTo(81,270),A.lineTo(140,292),A.lineTo(253,292),A.lineTo(321,270),A.fill();for(let Mt of[-1,1])A.fillStyle=Mt<0?"#ead9b6":"#b96c57",A.beginPath(),A.moveTo(190+Mt*7,77),A.lineTo(190+Mt*97,252),A.lineTo(190+Mt*7,252),A.fill()}),Nt=f(16777215,{map:Rt});L.set(Nt,"\u041E\u0442\u043A\u0440\u044B\u0442\u043A\u0430 \u0441 \u043C\u043E\u0440\u044F"),N(i,-.686,1.011,.209,.344,.268,.021,.006),N(g,-.686,1.011,.221,.313,.239,.005),N(p,-.686,1.011,.225,.301,.227,.005),B(Nt,new ze(.276,.204),-.686,1.011,.229),Ot(-.81,1.776,.25,.175),G(v,-.84,1.778,.232,[[.063,0],[.072,.009],[.074,.03],[.107,.11],[.099,.185],[.045,.245],[.041,.309],[.057,.325],[.067,.328],[.052,.32]],24);for(let[A,st]of[[.067,.328],[.048,.243],[.107,.116],[.073,.017]])U(g,-.84,1.778+st,.232,A,.0024);for(let A of[-1.102,-.581]){let st=A<-.7?1:-1;W(p,A,1.815,.32,.073,.04,.034,.12*st),W(p,A+.04*st,1.862,.32,.031,.033,.026),W(v,A-.018*st,1.822,.344,.052,.022,.013,.21*st),W(g,A+.074*st,1.86,.32,.019,.008,.01),W(_,A+.05*st,1.871,.344,.004,.004,.004)}for(let[A,st]of c){let rt=new Be;rt.setAttribute("position",new de(st.p,3)),rt.setAttribute("normal",new de(st.n,3)),rt.setAttribute("uv",new de(st.uv,2)),st.c.length&&rt.setAttribute("color",new de(st.c,3)),rt.setIndex(st.i),rt.computeBoundingSphere();let lt=new Ye(rt,A);lt.name=L.get(A)||"\u0421\u0435\u0440\u0432\u0430\u043D\u0442",lt.castShadow=A===i||A===t||A===T,lt.receiveShadow=!A.transparent,A===ht&&(lt.renderOrder=2),s.add(lt)}return s}function fd(i=1){let t=i>>>0,e=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=Array.from({length:18},(r,o)=>{let a=2**(o%6);return[Math.round(a*(2*e()-1)),Math.round(a*(2*e()-1)),e(),1/Math.sqrt(a)]}),s=.5/n.reduce((r,o)=>r+o[3],0);return(r,o)=>.5+s*n.reduce((a,[l,c,h,d])=>a+d*Math.sin(2*Math.PI*(l*r+c*o+h)),0)}async function dd(i,t,e,n){let s=Math.PI,r=gi.clamp,o={value:0};i.shadowMap.enabled=!0,i.shadowMap.type=ms,i.toneMapping=lo,i.toneMappingExposure=.96,t.background=new Ee(1057086);let a=213,l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,c=(w,tt={})=>new ln({color:w,roughness:.73,...tt}),h="\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u0430",d=0;function u(w,tt,ot,Et,yt=t){return w.position.set(tt,ot,Et),w.name=h+"_"+ ++d,yt.add(w),w}function f(w,tt,ot,Et,yt,Ht){let zt=u(new Ye(w,tt),ot,Et,yt,Ht);return zt.castShadow=zt.receiveShadow=!0,zt}let m=(w,tt,ot,Et,yt,Ht,zt,ie=0,ye)=>f(ie?new ts(Et,yt,Ht,2,ie):new wn(Et,yt,Ht),zt,w,tt,ot,ye),_=(w,tt,ot,Et,yt,Ht,zt,ie)=>f(new Zi(Et,yt,Ht,40),zt,w,tt,ot,ie),g=(w,tt,ot,Et,yt,Ht,zt,ie)=>{let ye=f(new On(1,20,14),zt,w,tt,ot,ie);return ye.scale.set(Et,yt,Ht),ye},p=(w,tt,ot,Et,yt,Ht,zt)=>{let ie=f(new Ri(Et,yt,8,56),Ht,w,tt,ot,zt);return ie.rotation.x=s/2,ie};function v(w,tt,ot,Et,yt){let Ht=new J(...w),zt=new J(...tt),ie=zt.clone().sub(Ht),ye=_(...Ht.lerp(zt,.5).toArray(),ot,ot,ie.length(),Et,yt);return ye.quaternion.setFromUnitVectors(new J(0,1,0),ie.normalize()),ye}function T(w,tt,ot){let Et=document.createElement("canvas");Et.width=w,Et.height=tt,ot(Et.getContext("2d"),w,tt);let yt=new Pn(Et);return yt.colorSpace=Ke,yt.anisotropy=8,yt.wrapS=yt.wrapT=Xi,yt}let M=new io,[R,D]=await Promise.all([td(M,n),M.loadAsync(n("room/atlas.webp"))]),x=D.image;function y(w,tt=1,ot=1){let Et=x.width/2,yt=T(768,768,Ht=>Ht.drawImage(x,w%2*Et+5,Math.floor(w/2)*Et+5,Et-10,Et-10,0,0,768,768));return yt.repeat.set(tt,ot),yt}let z=y(1),L=y(0,4,2),B=y(3,2,2),N=y(2),W=c(16770766,{map:z,bumpMap:z,bumpScale:.0018,roughness:.38}),U=c(9860721,{map:z,roughness:.43}),G=c(16775406,{map:R.enamel,roughness:.48}),K=c(16774365,{map:R.brass,metalness:.45,roughness:.34}),$=c(11974847,{map:R.bakelite,roughness:.46}),pt=c(16776436,{map:R.enamel,bumpMap:R.enamel,bumpScale:.0011,roughness:.4}),ht=c(16775666,{map:R.plafond,bumpMap:R.plafond,bumpScale:28e-5,roughness:.97}),ct=c(16772829,{map:L,bumpMap:L,bumpScale:.001}),Tt=c(16777215,{map:B,bumpMap:B,bumpScale:.006}),Ot=c(16777215,{map:N,bumpMap:N,bumpScale:.007}),qt=T(512,512,w=>{for(let tt=0;tt<512;tt+=2)for(let ot=0;ot<512;ot+=2){let Et=150+l()*65+(ot%4?25:0);w.fillStyle="rgb("+Et+","+Et+","+Et+")",w.fillRect(ot,tt,2,2)}});qt.repeat.set(3,3);let vt=R.sofa,Lt=c(16180955,{map:vt,normalMap:R.weft,roughness:.86}),Gt=(w,tt,ot,Et,yt,Ht,zt)=>Ms(m(w,tt,ot,Et,yt,Ht,Lt,zt),Et,yt,Ht,.187,.178,!1,ot*.72,w*.73);function jt(){let tt=fd(272),ot=new Float32Array(256*256),Et=new Uint8Array(256*256*4);for(let zt=0;zt<256;zt++)for(let ie=0;ie<256;ie++){let ye=ie/256,Ae=zt/256;ot[zt*256+ie]=tt(ye,Ae)*2+.07*Math.sin(ie*1.57)*Math.cos(zt*1.57)+.03*l()}let yt=(zt,ie)=>ot[(zt&255)+256*(ie&255)];for(let zt=0;zt<256;zt++)for(let ie=0;ie<256;ie++){let ye=4*(zt*256+ie),Ae=new J((yt(ie-1,zt)-yt(ie+1,zt))*2,(yt(ie,zt-1)-yt(ie,zt+1))*2,1).normalize();Et.set([127+127*Ae.x,127+127*Ae.y,127+127*Ae.z,255],ye)}let Ht=new $s(Et,256,256);return Ht.wrapS=Ht.wrapT=hi,Ht.repeat.set(3,3),Ht.generateMipmaps=!0,Ht.minFilter=Yc,Ht.magFilter=_n,Ht.needsUpdate=!0,Ht}Tt.normalMap=jt(),Lt.normalScale.set(.52,.52),Tt.normalScale.set(.53,.53);function It(w,tt,ot,Et,yt,Ht,zt=48){let ie=new Ci(w.map(([ye,Ae])=>new Ft(ye,Ae)),zt);return f(ie,tt,ot,Et,yt,Ht)}function Ct(w,tt,ot,Et,yt=!1){let Ht=new In(w.map(zt=>new J(...zt)),yt);return f(new di(Ht,Math.max(28,w.length*2),tt,6,yt),ot,0,0,0,Et)}let pe=T(2048,2048,w=>{for(let tt=0;tt<20;tt++)for(let ot=-1;ot<5;ot++){let Et=ot*512+tt%2*256;w.drawImage(x,x.width*.51,l()*x.height*.34,x.width*.48,x.height*.12,Et,tt*102.4,512,103),w.fillStyle="rgba(28,12,8,"+l()*.32+")",w.fillRect(Et,tt*102.4,512,103),w.strokeStyle="#351a13",w.strokeRect(Et,tt*102.4,512,102.4)}});pe.repeat.set(2,2);let Vt=c(16768958,{map:pe,bumpMap:pe,bumpScale:.003,roughness:.4});m(0,-.045,2.9,6.1,.09,6,Vt),Ms(m(0,3.04,2.9,6.1,.08,6,ht),6.1,.08,6,2.36,2.18,!1,.134,.037);for(let w of[-1,1]){m(w*3.04,1.5,2.9,.08,3,6,ct);for(let tt of[.055,2.935])m(w*2.98,tt,2.9,.055,.11,6,tt<1?W:G,.012)}m(0,1.5,5.84,6,3,.1,ct);for(let[w,tt,ot,Et]of[[-2.33,1.5,1.34,3],[2.04,1.5,1.92,3],[-.29,2.795,2.74,.41],[.105,.47,1.95,.94]]){let yt=m(w,tt,-.06,ot,Et,.12,ct),Ht=yt.geometry.attributes.uv,zt=yt.geometry.attributes.position;for(let ie=0;ie<Ht.count;ie++)Ht.setXY(ie,(zt.getX(ie)+w+3)/6,(zt.getY(ie)+tt)/3)}for(let w of[2.94,2.89])m(0,w,.023,6,.06,.06,G,.01);for(let[w,tt]of[[-2.33,1.34],[1.06,3.88]])m(w,.05,.024,tt,.1,.045,W,.008);h="\u041E\u043A\u043D\u043E",ed({box:m,mat:c,maps:R,brass:K,rod:v,cyl:_,ball:g});for(let w=0;w<12;w++){let tt=-.57+w*.122;Ms(m(tt,.48,.12,.099,.6,.155,pt,.039),.099,.6,.155,.48,.94,!1,.11*w,.07*w);for(let ot of[.242,.716])g(tt,ot,.191,.026,.026,.009,G)}for(let w of[.25,.71])v([-.68,w,.11],[1,w,.11],.036,pt);for(let w of[-.91,.4])v([w,1.24,.14],[w,1.41,.14],.016,K);h="\u0421\u0432\u0435\u0442";let oe=u(new pi(16750919,9,7,1.8),-2.1,1.69,.88),_e=u(new Pi(7912191,14,12,.87,.62,1.7),-.64,2.34,-.67);_e.target=u(new on,1,.12,3);for(let w of[oe,_e])w.castShadow=!0,w.shadow.mapSize.set(1024,1024),w.shadow.bias=-2e-4,w.shadow.normalBias=.018;i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0,u(new so(9287935,6574204,.44),0,2,0);let Rt=u(new pi(16748637,2.6,6),-1.6,2.43,1.59);u(new pi(6667007,.64,5),.12,1.75,.6),h="\u0422\u043E\u0440\u0448\u0435\u0440";function Nt(w,tt,ot,Et,yt){let Ht=u(new Pi(w,tt,7,yt,.86,1.75),...ot);return Ht.target=u(new on,...Et),Ht}let A=Nt(16756565,2.4,[-2.1,1.99,.88],[-2.1,3,.81],.62),st=Nt(16754262,2.2,[-2.1,1.43,.88],[-2.12,.1,.79],.86),rt=Nt(8441087,24,[-.11,2.04,.45],[.8,.4,2.67],.41),lt=Nt(8503295,1.64,[.02,1.89,-.14],[.38,1.18,.27],.69),Mt=Nt(9489151,12.4,[.45,1.68,.64],[2.46,.65,2.6],.55),Dt=Nt(16761486,1.7,[1.34,1.12,2.94],[2.49,.71,2.34],.79),kt=Nt(16758649,.85,[-.68,1.87,1.16],[-.42,1.86,.067],1.13),ne=Nt(16758615,1.1,[-1.88,1.59,1.02],[-2.65,1.1,2.28],.75),Y=u(new He,-2.1,0,.88);for(let[w,tt,ot,Et]of[[.035,.243,.07,U],[.086,.2,.035,W],[.117,.09,.04,K],[.925,.021,1.62,W],[.24,.039,.2,U],[1.48,.036,.065,K],[1.06,.029,.045,K]])_(0,w,0,tt,tt,ot,Et,Y);let ae=nd(T,R.linen),Wt=c(16770758,{map:ae,emissive:16756316,emissiveMap:ae,side:ke});Wt.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <emissivemap_fragment>",["#include <emissivemap_fragment>","float heightFalloff=sin(3.14159*vEmissiveMapUv.y);","totalEmissiveRadiance*=.32+heightFalloff*heightFalloff*.92;"].join(`
`))};let le=new Zi(.195,.368,.46,192,14,!0),Pt=le.attributes.position;for(let w=0;w<Pt.count;w++){let tt=le.attributes.uv.getX(w)*s*64,ot=Pt.getY(w),Et=.0105*Math.sin(tt+.09*Math.sin(13*ot));Pt.setXYZ(w,Pt.getX(w)*(1+Et/.29),ot-.008*Math.sin(tt)*(1-ot*3),Pt.getZ(w)*(1+Et/.29))}le.computeVertexNormals();let ce=f(le,Wt,0,1.71,0,Y);ce.castShadow=ce.receiveShadow=!1;let Jt=c(9655329,{metalness:.27,roughness:.48});It([[.041,.17],[.053,.21],[.045,.24],[.031,.26],[.049,.29],[.041,.34],[.022,.42],[.021,.44]],W,0,0,0,Y);for(let w of[.196,.245,.31,.397,1.01,1.1,1.42])p(0,w,0,w<.33?.046:.023,.004,K,Y);for(let[w,tt]of[[1.5,.36],[1.918,.21]])p(0,w,0,tt,.005,Jt,Y);for(let w=0;w<60;w++){let tt=w/60*s*2,ot=.364*Math.cos(tt),Et=.364*Math.sin(tt),yt=.037+.009*Math.sin(tt*12);_(ot,1.478-yt/2,Et,.002,.003,yt,Jt,Y).castShadow=!1,g(ot,1.478-yt,Et,.004,.006,.004,K,Y).castShadow=!1}for(let[w,tt]of[[1.48,.368],[1.94,.195]])p(0,w,0,tt,.009,K,Y);v([.21,1.49,.12],[.21,1.21,.12],.003,K,Y),g(.21,1.207,.12,.016,.026,.016,K,Y);let he=T(256,256,w=>{let tt=w.createRadialGradient(128,128,0,128,128,128);tt.addColorStop(0,"#fff"),tt.addColorStop(.31,"#ffffff68"),tt.addColorStop(1,"#ffffff00"),w.fillStyle=tt,w.fillRect(0,0,256,256)});h="\u0428\u0442\u043E\u0440\u044B",v([-1.96,2.733,.28],[1.45,2.733,.28],.022,K);for(let w of[-1.96,1.45])g(w,2.733,.28,.05,.05,.05,W);let F=[],b=c(16181724,{map:qt,transparent:!0,opacity:.41,side:ke,depthWrite:!1});for(let w of[-1.74,1.18]){let tt=new ze(1,1,108,32),ot=tt.attributes.position;for(let yt=0;yt<ot.count;yt++){let Ht=ot.getX(yt),zt=.5-ot.getY(yt);ot.setXYZ(yt,Ht*(.51+.16*zt),-zt*(2.45+.026*Math.cos(44*Ht)),.061*Math.sin(52*Ht+zt*.5)+.028*Math.sin(14*Ht+zt*3))}tt.computeVertexNormals();let Et=f(tt,b,w,2.704,.315);Et.castShadow=!1,Et.userData.rest=Array.from({length:ot.count},(yt,Ht)=>ot.getZ(Ht)),F.push(Et);for(let yt=-4;yt<=4;yt++)p(w+.061*yt,2.706,.28,.036,.005,K).rotation.z=s/2}let ut=T(512,1024,(w,tt,ot)=>{w.globalAlpha=.57,w.drawImage(R.linen.image,0,0,tt,tt),w.save(),w.translate(0,ot),w.scale(1,-1),w.drawImage(R.linen.image,0,0,tt,tt),w.restore(),w.globalAlpha=1,w.strokeStyle="#ffffffe5",w.lineWidth=4;for(let Et of[3,16,496,509])w.beginPath(),w.moveTo(Et,0),w.lineTo(Et,ot),w.stroke();for(let Et of[970,984,1010,1017])w.beginPath(),w.moveTo(0,Et),w.lineTo(tt,Et),w.stroke();for(let Et=0;Et<7;Et++)for(let yt=0;yt<4;yt++){w.save(),w.translate(yt*122+70,(Et+.44)*146),w.scale(1,.51),w.lineWidth=Et===6?5:2;for(let Ht=0;Ht<6;Ht++)w.rotate(s/3),w.beginPath(),w.ellipse(0,17,6,16,0,0,2*s),w.stroke();w.restore()}});b.map=ut,b.opacity=.66,b.bumpMap=qt,b.bumpScale=.002,h="\u041A\u043E\u0432\u0440\u044B",m(.05,.014,2.77,3.54,.023,2.58,Ot,.01),m(2.965,1.73,2.58,2.51,1.48,.026,Ot).rotation.y=-s/2,h="\u0414\u0438\u0432\u0430\u043D";for(let w of[1.71,3.83])for(let tt of[2.15,2.79])_(tt,.135,w,.055,.04,.27,U);Gt(2.46,.304,2.78,1,.28,2.51,.09);for(let w of[2.22,3.34])Gt(2.41,.512,w,.98,.226,1.102,.089),Gt(2.818,.9,w,.3,.934,1.106,.115).rotation.z=-.16;for(let w of[1.556,4])Gt(2.423,.57,w,1.06,.686,.233,.115);m(2.505,.851,1.986,.245,.501,.58,Tt,.122).rotation.set(.16,.42,-.45);let O=new ze(1,1,82,96),X=O.attributes.position,P=new In([[2.92,1.27],[2.857,1.39],[2.742,1.386],[2.625,1.28],[2.506,.733],[2.437,.661],[2.366,.64],[2.105,.64],[2.013,.639],[1.956,.625],[1.922,.587],[1.905,.526],[1.897,.419],[1.891,.297]].map(([w,tt])=>new J(w,tt,0)));for(let w=0;w<X.count;w++){let tt=X.getX(w),ot=.5-X.getY(w),Et=P.getPointAt(ot),yt=.012*Math.sin(30*tt+ot*5)+.011*Math.cos(tt*16-ot*7)+.004*Math.cos(56*tt-3*ot),Ht=gi.smoothstep(Et.y,.62,.87)+1-gi.smoothstep(Et.x,1.91,2.13),zt=Math.min(1,Ht),ie=1-gi.smoothstep(Et.y,.29,.51),ye=(.024+yt)*(.46+.54*zt),Ae=Et.x-ye,se=Et.y+ye-.017*zt+ie*(.054*tt+.013*Math.sin(4*tt));Ae>1.91&&Ae<2.53&&se>.56&&(se=Math.max(se,.635+.64*ye)),se<.607&&(Ae=Math.min(Ae,1.903-.49*ye)),X.setXYZ(w,Ae,se,3.105+tt*1.196+.04*Math.sin(ot*7))}O.computeVertexNormals(),Tt.side=ke,f(O,Tt,0,0,0),h="\u0421\u0442\u043E\u043B";let C=u(new He,.99,0,2.79);C.rotation.y=-.12;let k=W.clone();k.onBeforeCompile=w=>{w.uniforms.storm=o,w.vertexShader=`varying vec3 deskP;
`+w.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 deskP=(modelMatrix*vec4(transformed,1.)).xyz;`),w.fragmentShader=`varying vec3 deskP; uniform float storm;
`+w.fragmentShader.replace("#include <opaque_fragment>",`
 vec3 reflectRay=reflect(normalize(deskP-cameraPosition),vec3(0.,1.,0.));
 vec2 panel=deskP.xy+reflectRay.xy*deskP.z/max(-reflectRay.z,.001);
 float windowShape=(1.-smoothstep(1.16,1.61,abs(panel.x+.29)))*(1.-smoothstep(.59,.96,abs(panel.y-1.76)));
 float mullion=.64+.36*smoothstep(.04,.185,abs(mod(panel.x+.21+.32,.64)-.32));
 float moonPatch=exp(-dot(panel-vec2(.14,2.1),panel-vec2(.14,2.1))*.82);
 float lightness=dot(diffuseColor.rgb,vec3(.5,.4,.1));
 vec2 pool=deskP.xz-vec2(.82,2.64);
 float spill=exp(-dot(pool,pool)*6.8);
 vec3 ref=vec3(.125,.42,.76)*(windowShape*mullion*(.31+.53*moonPatch)*step(reflectRay.z,0.)+spill*.27);
 outgoingLight+=ref*(.52+lightness*1.35)*(1.-storm*.42)*max(0.,(inverseTransformDirection(normal,viewMatrix)).y);
 #include <opaque_fragment>
 `)},m(0,.52,0,.837,.067,1.25,k,.027,C),m(0,.195,0,.73,.038,1.137,U,.013,C);for(let w of[-.333,.333])for(let tt of[-.53,.53])m(w,.26,tt,.055,.487,.061,W,.01,C);for(let w=0;w<3;w++){let tt=m(.026,.238+.044*w,.232,.321,.042,.237,[G,U,Lt][w],.006,C);tt.rotation.y=.087*w}h="\u0427\u0430\u0448\u043A\u0430";let V=c(6826246,{roughness:.13}),S=c(16775660,{map:R.enamel,roughness:.17}),H=c(3164300,{map:R.enamel,roughness:.22}),q=c(16775407,{map:R.lime,roughness:.53});It([[0,0],[.069,0],[.114,.01],[.136,.022],[.136,.024],[.124,.024],[.067,.01],[0,.01]],S,-.102,.555,.016,C),p(-.102,.579,.016,.134,.0017,K,C),p(-.102,.573,.016,.107,.002,H,C),It([[.041,0],[.045,.007],[.041,.014],[.064,.034],[.073,.07],[.073,.098],[.076,.113],[.072,.113],[.068,.098],[.068,.075],[.061,.037],[0,.025]],S,-.102,.565,.016,C),_(-.102,.664,.016,.068,.068,.002,V,C),p(-.102,.678,.016,.074,.0023,K,C);for(let[w,tt]of[[.58,.045],[.658,.073],[.67,.074]])p(-.102,w,.016,tt,.0016,H,C);Ct([[-.034,.655,.016],[.006,.67,.016],[.011,.646,.016],[-.014,.612,.016],[-.048,.602,.016]],.006,S,C);for(let w=0;w<14;w++){let tt=s*w/7;g(-.102+Math.cos(tt)*.071,.637,.016+Math.sin(tt)*.071,.003,.012,.003,H,C).rotation.set(.16*Math.sin(tt),0,-.16*Math.cos(tt))}let Q=c(11974847,{roughness:.2,metalness:.4});v([.018,.583,.117],[.171,.559,.183],.004,Q,C),g(-.001,.582,.109,.029,.006,.017,Q,C).rotation.y=-.43,g(.168,.56,.181,.031,.004,.009,Q,C).rotation.y=-.43;let j=u(new He,-.03,.554,.369,C);j.rotation.y=-.24,m(0,.006,0,.411,.011,.281,it(),.005,j);function it(){return c(2443586)}let et=T(512,768,(w,tt,ot)=>{w.fillStyle="#eee1b9",w.fillRect(0,0,tt,ot),w.fillStyle="#52412d",w.font="italic 22px serif",w.textAlign="center",w.fillText("\u041D\u0430 \u0437\u0430\u043A\u0430\u0442\u0435",tt/2,80),w.fillText("37",tt/2,ot-40);for(let Et=0;Et<26;Et++)for(let yt=45+(Et%6?0:30);yt<445;){let Ht=10+l()*45;w.fillRect(yt,133+21*Et,Ht,2.1),yt+=Ht+7}});for(let w of[-1,1]){let tt=m(.104*w,.021,0,.19,.018,.267,q,.008,j);tt.rotation.z=-w*.043;let ot=new ze(.2,.261,34,2),Et=ot.attributes.position;for(let yt=0;yt<Et.count;yt++){let Ht=Et.getX(yt),zt=Et.getY(yt),ie=.5+Ht*w/.2;Et.setXYZ(yt,Ht+w*.1,.024+.012*Math.sin(s*ie)+.016*Math.sin(s*Math.sqrt(Math.max(0,ie))),-zt)}ot.computeVertexNormals(),f(ot,c(16777215,{map:et,side:ke}),0,0,0,j)}Ct([[0,.021,-.11],[.003,.022,0],[.005,.02,.13],[.017,.013,.16]],.003,c(9644322),j);let ft=[];for(let w=0;w<33;w++){let tt=u(new zr(new Ks({map:he,transparent:!0,opacity:.08,depthWrite:!1})),0,0,0,C);ft.push(tt)}let Z=[7679009,3488052,3497576,9920824,5587555].map(w=>c(w));h="\u0422\u0435\u043B\u0435\u0432\u0438\u0437\u043E\u0440",m(1.984,.371,.409,1.176,.72,.56,U,.023);for(let w of[.209])m(1.984,w,.699,1.074,.301,.036,W,.01),v([1.885,w,.737],[2.079,w,.737],.012,K);let at=u(new He,1.972,1.05,.405);at.rotation.y=-.38,m(0,0,0,.944,.615,.499,$,.052,at),m(-.061,0,.235,.714,.517,.099,c(15464191,{map:R.bakelite,roughness:.31}),.049,at);for(let w of[.103,.207])_(.365,w,.259,.042,.046,.026,U,at).rotation.x=s/2;for(let w=0;w<13;w++)m(.364,-.212+w*.018,.251,.123,.006,.009,U,0,at);for(let w of[-1,1])v([0,.31,0],[.345*w,.786,0],.006,$,at);h="\u0427\u0430\u0441\u044B";let dt=u(new He,2.91,2.071,.746);dt.rotation.y=-s/2;for(let[w,tt,ot]of[[.228,0,U],[.204,.029,G]])_(0,0,tt,w,w,.052,ot,dt).rotation.x=s/2;for(let w=0;w<12;w++){let tt=w*s/6;m(Math.sin(tt)*.176,Math.cos(tt)*.176,.059,.009,.032,.006,$,0,dt).rotation.z=-tt}let wt=[.113,.159].map(w=>{let tt=u(new He,0,0,.069,dt);return m(0,w/2,0,.01,w,.007,$,0,tt),tt});for(let w of[-1,1])m(0,.29*w,-.012,.946,.039,.505,W,.016,at),m(.455*w,0,-.013,.028,.589,.506,U,.011,at),_(.365,.155+.052*w,.272,.032,.034,.01,K,at).rotation.x=s/2,m(.365,.155+.052*w,.279,.009,.054,.007,G,.003,at).rotation.z=w*.62,g(.345*w,.786,0,.009,.011,.009,K,at);g(0,.319,0,.075,.028,.073,$,at);let Kt=T(256,64,(w,tt,ot)=>{w.fillStyle="#24201f",w.fillRect(0,0,tt,ot),w.fillStyle="#e2ca99",w.textAlign="center",w.font="italic bold 46px serif",w.fillText("\u0412\u0435\u0447\u0435\u0440",128,46)});m(.36,-.012,.254,.149,.037,.005,c(16777215,{map:Kt}),0,at),p(0,0,.059,.209,.006,K,dt).rotation.x=0,g(0,0,.084,.013,.013,.009,K,dt);let ue=T(512,512,(w,tt,ot)=>{w.fillStyle="#f3dfb9",w.fillRect(0,0,tt,ot),w.fillStyle="#261807",w.font="38px serif",w.textAlign="center",w.textBaseline="middle";for(let Et=0;Et<60;Et++){let yt=Et*s/30;w.save(),w.translate(256,256),w.rotate(yt),w.fillRect(-2,-239,4,10),w.restore(),Et%5===0&&w.fillText(Et/5||12,256+Math.sin(yt)*165,256-Math.cos(yt)*165)}w.font="italic 22px serif",w.fillText("\u0412\u0435\u0441\u043D\u0430",256,187)});f(new Ei(.196,60),c(16777215,{map:ue}),0,0,.056,dt);let me=c(11827032,{map:vt,roughness:.79});for(let w of[2.22,3.34]){for(let tt of[.458,.568])Ct([[1.934,tt,w-.43],[1.928,tt,w],[1.934,tt,w+.43],[2.034,tt,w+.54],[2.51,tt,w+.54],[2.775,tt,w+.5],[2.78,tt,w],[2.775,tt,w-.5],[2.51,tt,w-.54],[2.034,tt,w-.54]],.006,me,t,!0);for(let tt of[-.26,0,.26])for(let ot of[-.16,.16])g(2.667+.16*ot,.929+ot,w+tt,.013,.022,.022,me)}for(let w of[1.552,4]){m(2.425,.903,w,1,.049,.18,W,.024);for(let tt of[1.965,2.865])g(tt,.928,w,.011,.004,.011,K)}for(let w=0;w<68;w++){let tt=7968+Math.floor(w*82/68),ot=X.getX(tt),Et=X.getZ(tt),yt=X.getY(tt);v([ot,yt,Et],[ot+.013*l(),yt-.024-.046*l(),Et+.009],.0025,w%2?G:H)}h="\u0413\u0435\u0440\u0430\u043D\u044C";let Ce=c(13337169,{map:R.lime,bumpMap:R.lime,bumpScale:5e-4,roughness:.55}),Se=c(3500326);_(-.457,1.063,.274,.115,.08,.19,Ce),_(-.457,1.154,.274,.123,.123,.038,Ce),_(-.457,1.175,.274,.111,.111,.005,c(2627343));for(let[w,tt]of[[.118,1.176],[.098,.986],[.125,.975]])p(-.457,tt,.274,w,.006,Ce);let Ie=[],Ge=[];function je(w,tt,ot,Et,yt,Ht,zt){let ie=[];for(let ye=0;ye<=tt;ye++)for(let Ae=0;Ae<=w;Ae++)ie.push(zt(Ae/w,ye/tt));for(let ye=0;ye<tt;ye++)for(let Ae=0;Ae<w;Ae++){let se=ye*(w+1)+Ae;for(let Ze of[se,se+1,se+w+1,se+1,se+w+2,se+w+1]){let[cn,Fe,en,gn]=ie[Ze];Ie.push(cn,Fe,en),Ge.push(ot*gn,Et*gn,yt*gn)}}}for(let w=0;w<24;w++){let tt=w*2.399,ot=.045+l()*.138,Et=-.457+ot*Math.cos(tt),yt=.274+ot*Math.sin(tt),Ht=1.255+.17*l()-ot*.28;v([-.457,1.157,.274],[Et,Ht,yt],.0029,Se);let zt=.05+l()*.063,ie=l()*.132+.114;je(20,7,.046,ie,.016,0,(ye,Ae)=>{let se=(ye-.5)*4.84,Ze=Ae*zt*(.84+.07*Math.cos(se*8)+.035*Math.sin(se*31));return[Et+Ze*Math.cos(tt+se),Ht+Ze*(.37*Math.cos(se)+.23*Math.sin(se)*Math.sin(tt))-.027*Ae*Ae+.004*Ae*Math.cos(se*8),yt+Ze*Math.sin(tt+se),.7+.35*Ae+.65*Math.pow(Math.max(Math.cos(se*8),0),8)-.25*Math.exp(-((Ae-.67)**2)*71)]})}for(let w=0;w<5;w++){let tt=-.457+.128*Math.cos(w*2.37),ot=.267+.087*Math.sin(w*2.37),Et=1.458+l()*.122;v([-.457,1.17,.274],[tt,Et,ot],.0035,Se);for(let yt=0;yt<20;yt++){let Ht=yt*2.4,zt=Math.sqrt(yt/20),ie=tt+.063*zt*Math.cos(Ht),ye=Et+.056*(1-zt*zt),Ae=ot+.063*zt*Math.sin(Ht);for(let se=0;se<5;se++){let Ze=se*1.256+Ht;je(3,3,.54+.32*l(),.014,.055,0,(cn,Fe)=>{let en=Ze+(cn-.5)*1.61,gn=.021*Fe*(1-.66*(cn-.5)**2);return[ie+gn*Math.cos(en),ye+gn*(.6+.64*Math.sin(en)),Ae+gn*Math.sin(en),.42+.75*Fe]})}}}let Ve=new Be;Ve.setAttribute("position",new de(Ie,3)),Ve.setAttribute("color",new de(Ge,3)),Ve.computeVertexNormals(),f(Ve,c(16777215,{vertexColors:!0,side:ke}),0,0,0),h="\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u043D\u044B\u0435 \u0442\u0435\u043D\u0438";let $e=T(256,256,w=>{let tt=w.createRadialGradient(128,128,0,128,128,128);tt.addColorStop(0,"#000e"),tt.addColorStop(1,"#0000"),w.fillStyle=tt,w.fillRect(0,0,256,256)});for(let[w,tt,ot,Et,yt]of[[2.41,2.8,2.6,4,.028],[-2.65,2.92,1.89,4,.005],[1,2.8,1.65,2.3,.028],[.33,.23,.62,.42,.968],[-.46,.26,.38,.35,.968],[1.98,.44,2.2,1.39,.005],[-2.1,.88,.84,.83,.005]]){let Ht=f(new ze(ot,Et),new Tn({map:$e,transparent:!0,depthWrite:!1}),w,yt,tt);Ht.rotation.x=-s/2,Ht.castShadow=!1}h="\u041F\u0440\u0438\u0445\u043E\u0436\u0430\u044F",id({maps:R,mat:c,box:m,ball:g,brass:K,cyl:_,ring:p,rod:v}),m(1.09,.427,5.513,1.73,.828,.462,W,.03);for(let w=0;w<3;w++){m(1.09,.197+w*.24,5.265,1.649,.216,.043,U,.019);for(let tt of[.59,1.59])g(tt,.197+w*.24,5.224,.026,.026,.025,K)}for(let w=0;w<4;w++){let tt=m(.531,.872+w*.055,5.461,.39,.052,.25,Z[w],.006);tt.rotation.y=.12*w}let I=c(3237240,{map:R.enamel,roughness:.2});g(1.68,1.031,5.53,.14,.194,.14,I),_(1.68,1.235,5.53,.069,.061,.132,I),p(1.68,1.301,5.53,.067,.006,K);for(let w of[.054,2.924])m(0,w,5.766,6,.102,.056,G);u(new pi(9157887,1.02,3.8),.54,1.93,4.52);let xt=ud(W,U,K,R);xt.position.set(-2.995,0,2.92),xt.rotation.y=s/2,t.add(xt);let At=cd(R);At.group.position.set(.305,.966,.25),t.add(At.group);let St=hd();t.add(St.group);function bt(w,tt,ot,Et,yt,Ht,zt=.78,ie=0){let ye=f(new ze(yt,Ht),new Tn({map:$e,transparent:!0,opacity:zt,depthWrite:!1}),tt,ot,Et,w);return ye.rotation.set(-s/2,ie,0,"YXZ"),ye.castShadow=ye.receiveShadow=!1,ye.renderOrder=1,ye}bt(C,-.102,.5557,.016,.4,.42,.89),bt(C,-.091,.5558,.047,.29,.25,.76),bt(C,-.011,.5559,.384,.656,.435,.87,-.21),bt(t,2.382,.626,1.993,.742,.901,.9,-.05),bt(t,2.38,.627,2.09,.57,.53,.74,-.05),bt(t,.338,.968,.269,.432,.341,.97),bt(t,.39,.9675,.311,.279,.17,.97),bt(t,.221,.968,.303,.276,.239,.91),bt(t,.197,.9675,.334,.132,.093,.82,-.2),bt(t,.181,.9675,.268,.125,.09,.83,-.2),bt(t,.48,.9675,.37,.11,.14,.67),bt(t,-.468,.968,.294,.31,.36,1),bt(t,1.98,.735,.42,1.24,.661,.98),bt(t,-2.047,.008,.932,1.1,.837,.94);for(let[w,tt]of[[.66,2.215],[1.365,2.26],[1.263,3.346],[.571,3.281]])bt(t,w,.028,tt,.34,.36,.83);function Bt(w,tt,ot=!1){w.onBeforeCompile=Et=>{Et.vertexShader=`varying vec3 atPoint;
`+Et.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 atPoint=(modelMatrix*vec4(transformed,1.)).xyz;`),Et.fragmentShader=`varying vec3 atPoint;
`+Et.fragmentShader.replace("#include <opaque_fragment>",["vec3 pt=atPoint;","float edge=min(3.-abs(pt.x),min(pt.z,5.83-pt.z));","float occ=0.;",tt?"float wallA=abs(pt.x)>2.99?min(pt.z,5.84-pt.z):3.-abs(pt.x);occ=.43*exp(-max(0.,wallA)*4.)+.39*exp(-max(0.,3.-pt.y)*4.)+.56*exp(-max(0.,pt.y)*3.1);occ+=.51*exp(-length((pt-vec3(2.07,.72,0.))*vec3(1.7,1.,2.))*1.6);occ+=.56*exp(-length((pt-vec3(0.,.61,0.))*vec3(.85,1.6,1.))*1.62);":ot?"occ=.19*exp(-max(0.,edge-.021)*7.5)+.28*exp(-max(0.,edge-.019)*38.);":"occ=.57*exp(-max(0.,edge)*2.5);","outgoingLight*=1.-min(.75,occ);","#include <opaque_fragment>"].join(`
`))},w.customProgramCacheKey=()=>tt?"corners":ot?"ceiling":"parquet"}Bt(ht,!1,!0),Bt(ct,!0),Bt(Vt,!1);let Yt=c(16764040,{emissive:16763760,emissiveIntensity:2}),ge=g(0,1.709,0,.052,.074,.052,Yt,Y);ge.castShadow=ge.receiveShadow=!1;for(let w=0;w<3;w++){let tt=w*s*2/3;v([0,1.57,0],[.352*Math.cos(tt),1.497,.352*Math.sin(tt)],.003,K,Y).castShadow=!1}for(let w of[-.32,.32])for(let tt of[-.163,.169])_(w,-.315,tt,.027,.023,.052,$,at);for(let[w,tt]of[[-1.955,-1],[1.443,1]]){Ct([[w,2.71,.285],[w+.035*tt,2.46,.267],[w+.056*tt,2.07,.314],[w+.067*tt,1.79,.325]],.0033,G);let ot=w+.067*tt;It([[.027,0],[.021,.04],[.011,.056],[.012,.067],[.006,.07]],G,ot,1.709,.325),p(ot,1.765,.325,.013,.003,K),g(ot,1.787,.325,.009,.012,.009,K)}let xe=new Be,be=new Float32Array(400*6);for(let w=0;w<be.length;w+=6)be[w]=l()*5-2.5,be[w+1]=l()*3.5,be[w+2]=be[w+5]=-.2-l()*1.7,be[w+3]=be[w]+.014,be[w+4]=be[w+1]+.062;xe.setAttribute("position",new un(be,3));let Je=new kr(xe,new js({color:12508927,transparent:!0,opacity:.118}));t.add(Je),Je.material.depthWrite=!1;let qe=od(at);function rn(w){let tt=new Map;for(let ot of w.children){if(!ot.isMesh||!ot.geometry.attributes.uv||ot.material.transparent||ot.material.vertexColors)continue;let Et=ot.material.uuid+"_"+ot.castShadow+"_"+ot.receiveShadow;tt.has(Et)||tt.set(Et,[]),tt.get(Et).push(ot)}for(let ot of tt.values()){if(ot.length<3)continue;let Et=ot.reduce((Ae,se)=>Ae+se.geometry.attributes.position.count,0),yt=new Be,Ht=[];for(let[Ae,se]of[["position",3],["normal",3],["uv",2]])yt.setAttribute(Ae,new un(new Float32Array(Et*se),se));let zt=0;for(let Ae of ot){Ae.updateMatrix();let se=Ae.geometry;se.applyMatrix4(Ae.matrix);for(let Fe in yt.attributes)yt.attributes[Fe].array.set(se.attributes[Fe].array,zt*yt.attributes[Fe].itemSize);let Ze=se.attributes.position.count,cn=se.index?.array;for(let Fe=0;Fe<(cn?.length||Ze);Fe++)Ht.push(zt+(cn?cn[Fe]:Fe));zt+=Ze,Ae.removeFromParent(),se.dispose()}yt.setIndex(Ht);let ie=ot[0],ye=new Ye(yt,ie.material);ye.name="\u0421\u0442\u0430\u0442\u0438\u043A\u0430 \xB7 "+ie.name,ye.castShadow=ie.castShadow,ye.receiveShadow=ie.receiveShadow,w.add(ye)}}for(let w of[t,Y,at,dt,C,j])rn(w);let E=Nt(16753749,2.4,[-.39,1.29,3.19],[1.23,.56,2.92],.87),nt=Nt(16760708,2.1,[1.78,1.79,4.52],[1.09,1.11,5.5],.67),_t=Nt(10407935,4.6,[1.23,1.74,2.15],[2.12,1.61,.12],.825),mt=Nt(16767663,.88,[1.825,.996,1.455],[1.984,.572,.71],.681),gt=rd({scene:t,desk:C,tv:at,novel:j,wood:W,walnut:U,brass:K,ivory:G,black:$,paint:T,smudge:bt,maps:R}),Xt=jf(T);for(let w of[W,U])Xt(w,"wood");Xt(k,"novel"),Xt(Vt,"floor"),Xt(Lt,"cloth"),Xt(Tt,"cloth"),Xt(K,"metal"),Xt($,"lacquer"),gt.stand.traverse(w=>{w.material?.isMeshStandardMaterial&&w.material.roughness<.36&&Xt(w.material,w.material.metalness>.1?"metal":"lacquer")}),Qf({desk:C,stand:gt.stand,paint:T,mesh:f,mat:c,add:u,box:m,ball:g,cyl:_,ring:p,rod:v,smudge:bt,wear:Xt,combine:rn});let re=await sd({scene:t,asset:n,wood:W,walnut:U,brass:K,box:m,mesh:f,ball:g,combine:rn,paint:T}),Zt=new Map([...re.patches,[gt.stand,"stand"],[gt.radio,"music"],[gt.movies,"tv"],[gt.remote,"tv"],[Y,"lamp"],[at,"tv"],[At.group,"cat"],[dt,"clock"],[St.water,"water"],[C,"book"],[xt,"cabinet"],...F.map(w=>[w,"curtain"])]),Qt=[];t.traverse(w=>{w.isMesh&&(!w.material.transparent||F.includes(w)||w===St.water)&&(w===St.water||!St.group.getObjectById(w.id))&&Qt.push(w)});let fe=new ao,Re=ld(i,t,e,l),Le=0,$t=1,we=0,Qe=0,We=0;return{pictures:re.pictures,pick(w,tt,ot=!1){fe.setFromCamera(new Ft(w*2-1,1-tt*2),e);let Et=fe.intersectObjects(Qt,!1)[0];if(ot){let yt=2*Math.tan(e.fov*s/360)/Math.max(1,i.domElement.clientHeight),Ht=At.touch(fe.ray,yt,Et?.distance??1/0);if(Ht)return{key:"cat",point:Ht}}if(Et){for(let yt=Et.object;yt;yt=yt.parent)if(Zt.has(yt))return{key:Zt.get(yt),point:Et.point}}},pet(){Le=1},splash(w){St.splash(w)},draw(w,tt){let ot=tt.still;ot||(we+=w),$t+=(+tt.lamp-$t)*(1-Math.exp(-w*3.1)),E.intensity=2.49*$t,Dt.intensity=1.25*$t,Mt.intensity=11.2*(1-.28*o.value),kt.intensity=.11+.82*$t,oe.intensity=3.32*$t,Rt.intensity=1.66*$t,Wt.emissiveIntensity=$t*3.11,Yt.emissiveIntensity=$t*3.5,A.intensity=2.4*$t,ne.intensity=.67*$t,st.intensity=2.2*$t,xt.userData.setLamp?.($t),gt.update($t,tt.music,w,ot),re.update($t),nt.intensity=.55+$t*1.72,mt.intensity=.15+.47*$t+.32*Number(tt.tv),Qe+=(+tt.curtains-Qe)*(ot?1:1-Math.exp(-w*2.7)),F.forEach((yt,Ht)=>{yt.scale.x=1+1.79*Qe,yt.position.x=(Ht?1.18:-1.74)+(Ht?-1:1)*.704*Qe}),Le=Math.max(0,Le-w*.24),We+=(tt.sleep-We)*(1-Math.exp(-w*.95)),At.update(we,w,Le,We,ot),St.update(we,w,o.value,ot),qe(we,w,tt.tv,ot,$t);let Et=new Date;wt[0].rotation.z=-(Et.getHours()+Et.getMinutes()/60)*s/6,wt[1].rotation.z=-Et.getMinutes()*s/30,ft.forEach((yt,Ht)=>{let zt=(we*.24+Ht%11/11+Math.floor(Ht/11)*.064)%1,ie=Math.floor(Ht/11)-1;yt.position.set(-.102+ie*.018+.022*zt*Math.sin(zt*7-we*.85+ie)+.048*zt*zt,.69+.304*zt,.016+.022*Math.sin(zt*7-we*.52+ie)),yt.scale.set(.026+zt*.088,.077+zt*.056,1),yt.material.rotation=.23*Math.cos(zt*7-we),yt.material.opacity=.033*Math.sin(s*zt)**1.37}),o.value+=([0,.4,.7,1][tt.rain]-o.value)*(1-Math.exp(-w*1.35)),Je.visible=o.value>.02&&!ot,xe.setDrawRange(0,2*Math.round(400*o.value)),Je.material.opacity=.118*o.value;for(let yt=0;yt<F.length;yt++){let Ht=F[yt],zt=Ht.geometry.attributes.position;for(let ie=0;ie<zt.count;ie++){let ye=zt.getY(ie)/2.45;zt.setZ(ie,Ht.userData.rest[ie]+(ot?0:ye*ye)*(.036*Math.sin(we*.83+ye*3+yt)+.014*Math.sin(we*1.62+zt.getX(ie)*8))*(1+o.value))}zt.needsUpdate=!0}if(_e.intensity=(14+.52*Math.sin(we*.37))*(1-.45*o.value),rt.intensity=20*(1-.33*o.value),tt.rain){for(let yt=1;yt<be.length;yt+=6)be[yt]=(be[yt]+3.5-w*3.74)%3.5,be[yt+3]=be[yt]+.062;xe.attributes.position.needsUpdate=!0}Re(we,$t,o.value,Le,tt.fx,!1)}}}function pd(i,t,e){let n,s,r,o,a,l=0,c=0,h,d=!1,u,f=new Map,m=new Map,_=new Map;function g(y,z=0){let L=n.createGain();return L.gain.value=z,L.connect(y),L}function p(y,z,L=.14){let B=n.currentTime,N=y.gain;if(N.cancelAndHoldAtTime)N.cancelAndHoldAtTime(B);else{let W=N.value;N.cancelScheduledValues(B),N.setValueAtTime(W,B)}N.linearRampToValueAtTime(z,B+L)}function v(y,z){if(l=y,c=z,!s)return;let L=s.gain,B=n.currentTime,N=(y-Date.now())/1e3;if(L.cancelAndHoldAtTime)L.cancelAndHoldAtTime(B);else{let G=L.value;L.cancelScheduledValues(B),L.setValueAtTime(G,B)}if(!y){L.linearRampToValueAtTime(1,B+1.6);return}if(N<=0){L.setValueAtTime(0,B);return}let W=Math.min(1.25,N*.05),U=Math.max(0,N-z/1e3);L.linearRampToValueAtTime(Math.min(1,(N-W)*1e3/z),B+W),U>W&&L.setValueAtTime(1,B+U),L.linearRampToValueAtTime(0,B+N)}function T(){if(!n){n=new AudioContext({latencyHint:"playback",sampleRate:32e3});let y=n.createDynamicsCompressor();y.threshold.value=-12,y.knee.value=6,y.ratio.value=5,y.attack.value=.012,y.release.value=.64,y.connect(n.destination),s=g(y,1),r=g(s),o=g(s);let z=n.createBiquadFilter();z.type="lowpass",z.frequency.value=2650,z.Q.value=-.1,z.connect(r),a=g(z);let L=n.createBuffer(1,n.sampleRate*3,n.sampleRate),B=L.getChannelData(0);for(let W=0;W<B.length;W++)B[W]=Math.random()-.5;let N=n.createBufferSource();N.buffer=L,N.loop=!0,N.connect(a),N.start(),v(l,c)}n.state!=="running"&&n.resume().catch(()=>e("device"))}async function M(y,z,L){let B=y==="purr"?.65:1.75,N=f.get(y);if(N&&z){N.level=z,N.gain&&p(N.gain,z,.75);return}if(!z){if(!N)return;if(f.delete(y),N.node){let U=n.currentTime;_.set(y,(U-N.began)%N.node.buffer.duration),p(N.gain,0,B),N.node.stop(U+B+.01),N.node.onended=()=>{N.node.disconnect(),N.gain.disconnect()}}return}let W={level:z};f.set(y,W);try{if(!m.has(y)){let $=fetch(i("room/"+y+".mp3")).then(pt=>pt.arrayBuffer()).then(pt=>n.decodeAudioData(pt));m.set(y,$)}let U=await m.get(y);if(y!=="music"&&!U.faded){let $=Math.floor(U.sampleRate*.012);for(let pt=0;pt<U.numberOfChannels;pt++){let ht=U.getChannelData(pt);for(let ct=0;ct<$;ct++){let Tt=.5-.5*Math.cos(Math.PI*ct/$);ht[ct]*=Tt,ht[ht.length-ct-1]*=Tt}}U.faded=!0}if(f.get(y)!==W)return;let G=n.createBufferSource();G.buffer=U,G.loop=!0,W.gain=g(L),G.connect(W.gain),W.node=G;let K=_.get(y)||0;W.began=n.currentTime-K,G.start(0,K),p(W.gain,W.level,B)}catch{m.delete(y),f.get(y)===W&&(f.delete(y),e(y))}}function R(){n&&(p(r,t.sound?t.ambience*.007:0,.32),p(o,t.music?t.volume*.0075:0,.55))}function D(){if(n){R(),clearTimeout(u),!t.sound&&!t.music&&(u=setTimeout(()=>{!t.sound&&!t.music&&n.state==="running"&&n.suspend().catch(()=>{})},2150)),M("music",t.music?1:0,o),M("city",t.sound?t.rain?.23:.53:0,r),M("purr",t.sound&&d?.96:0,r);for(let y=1;y<=3;y++)M("rain"+y,t.sound&&y===t.rain?[0,.86,1.51,1.22][y]:0,r);p(a,t.sound&&t.tv?.024:0,.42)}}function x(y,z,L,B){if(!n||!t.sound)return;let N=g(r),W=n.createOscillator(),U=n.currentTime;W.frequency.setValueAtTime(y,U),W.frequency.exponentialRampToValueAtTime(z,U+L),N.gain.setValueAtTime(1e-5,U),N.gain.linearRampToValueAtTime(B,U+.011),N.gain.exponentialRampToValueAtTime(1e-5,U+L),W.connect(N),W.start(),W.stop(U+L+.01),W.onended=()=>{N.disconnect(),W.disconnect()}}return{init:T,sync:D,levels:R,schedule:v,pet(){t.sound&&(d||(d=!0,D()),clearTimeout(h),h=setTimeout(()=>{d=!1,D()},4300))},plop(){x(309,805,.28,.046),x(215,370,.25,.034)},click(){x(845,477,.038,.019),x(285,115,.084,.043)},finish(){clearTimeout(h),d=!1,l=0,c=0,n&&(s.gain.cancelScheduledValues(n.currentTime),s.gain.setValueAtTime(0,n.currentTime),D(),_.clear())},wake(){v(l,c)}}}var ee=i=>document.querySelector(i),Vn=i=>Array.from(document.querySelectorAll(i)),Wl=window.localAsset||(i=>i),Kn=ee("#world"),Xl=gi.clamp,Ih=matchMedia("(pointer:coarse)"),Eh=matchMedia("(prefers-reduced-motion: reduce)"),dr={};try{dr=JSON.parse(localStorage.getItem("doze01"))||{}}catch{}var ve={brightness:92,ambience:39,volume:44,still:Eh.matches,savePower:!1,keepPanel:!1,fx:1},yd=Object.keys(ve);for(let i of yd)typeof dr[i]==typeof ve[i]&&(i==="fx"&&![0,.57,1].includes(dr[i])||(ve[i]=typeof dr[i]=="number"?Xl(dr[i],i==="brightness"?10:0,100):dr[i]));Object.assign(ve,{rain:0,music:!1,sound:!1,tv:!1,lamp:!0,sleep:0,curtains:!1});function Lh(){try{localStorage.setItem("doze01",JSON.stringify(Object.fromEntries(yd.map(i=>[i,ve[i]]))))}catch{}}function bo(i,t){i.querySelector("svg")||i.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24" aria-hidden="true"><use/></svg>'),i.querySelector("use").setAttribute("href","#i-"+t)}Vn("[data-i]").forEach(i=>bo(i,i.dataset.i));var Oi=document.body,Ro=document.createElement("div");Ro.id="dimmer";Oi.appendChild(Ro);Ih.matches&&(ee("#gallery .hint").textContent="\u041F\u0440\u043E\u0432\u0435\u0434\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043F\u043E \u043A\u043E\u043C\u043D\u0430\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043E\u0433\u043B\u044F\u0434\u0435\u0442\u044C\u0441\u044F. \u041A\u043E\u0441\u043D\u0438\u0441\u044C \u043A\u043E\u0442\u0430, \u0447\u0442\u043E\u0431\u044B \u0435\u0433\u043E \u043F\u043E\u0433\u043B\u0430\u0434\u0438\u0442\u044C.");var md,Gn=!1,Gl=!1,gd,Ch=!1,Dh=!1,$n=null,rs=new Set,kl=-50,Bi=()=>ee("dialog[open]");function is(i,t=2500){clearTimeout(gd);let e=ee("#notice");e.textContent=i,e.style.opacity=1,gd=setTimeout(()=>{e.style.opacity=0},t)}function zi(){clearTimeout(md),Oi.classList.remove("idle"),!ve.keepPanel&&(md=setTimeout(()=>{!Bi()&&!$n&&!ee("button:focus-visible")&&!Gn&&(Oi.classList.add("idle"),ee("#tip").hidden=!0)},6800))}function Po(i){if(i==="gallery")for(let t of document.querySelectorAll(".views img[data-src]"))t.src=t.dataset.src,delete t.dataset.src;Gn||Bi()||($n=null,rs.clear(),ee("#tip").hidden=!0,ee("#"+i).showModal(),zi())}Vn("dialog").forEach(i=>{i.addEventListener("click",t=>{(t.target===i||t.target.closest("[data-close]"))&&i.close()}),i.addEventListener("close",()=>{zi(),i.id==="air"&&clearInterval(Td)})});ee("#adjust").onclick=()=>Po("mix");ee("#views").onclick=()=>Po("gallery");ee("#full").hidden=!document.fullscreenEnabled;ee("#full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{is("\u041F\u043E\u043B\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D")}};document.addEventListener("fullscreenchange",()=>{let i=!!document.fullscreenElement;bo(ee("#full"),i?"small":"full"),ee("#full").ariaLabel=i?"\u0412\u044B\u0439\u0442\u0438 \u0438\u0437 \u043F\u043E\u043B\u043D\u043E\u0433\u043E \u044D\u043A\u0440\u0430\u043D\u0430":"\u041F\u043E\u043B\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D"});var Jn=pd(Wl,ve,i=>{(i==="music"||i==="device")&&(ve.music=!1),i!=="music"&&(ve.sound=!1),ql(),Jn.sync(),is("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u0438 \u0437\u0432\u0443\u043A. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0435\u0449\u0451 \u0440\u0430\u0437.")}),Md=["\u0414\u043E\u0436\u0434\u044C \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D","\u0414\u043E\u0436\u0434\u044C \xB7 1 \u0438\u0437 3","\u0414\u043E\u0436\u0434\u044C \xB7 2 \u0438\u0437 3","\u0414\u043E\u0436\u0434\u044C \xB7 3 \u0438\u0437 3"];function ql(){for(let i of["lamp","tv","rain","sound","music"])ee("#"+i).setAttribute("aria-pressed",!!ve[i]);ee("#rain").dataset.level=ve.rain,ee("#rain").ariaLabel=Md[ve.rain],bo(ee("#sound"),ve.sound?"audio":"quiet");for(let i of Vn("[data-bus]")){let t=i.dataset.bus;bo(i,t==="music"?ve.music?"stop":"play":ve.sound?"audio":"quiet"),i.setAttribute("aria-pressed",ve[t])}ee("#sound").ariaLabel=ve.sound?"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B":"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0437\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B",ee("#record").textContent=ve.music?"\u041D\u0430 \u043F\u0430\u0443\u0437\u0443":"\u041C\u0443\u0437\u044B\u043A\u0430",bo(ee(".disc"),ve.music?"stop":"play"),ee("#music").ariaLabel="\u041F\u043E\u043A\u0430 \u0441\u0432\u0435\u0442\u044F\u0442\u0441\u044F \u043E\u043A\u043D\u0430 \xB7 "+(ve.music?"\u043F\u0430\u0443\u0437\u0430":"\u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443")}function Nh(i){if(!Gn){if(i==="rain"?(ve.rain=(ve.rain+1)%4,is(Md[ve.rain])):ve[i]=!ve[i],i==="music"||i==="sound"){if(ve[i])try{Jn.init()}catch{ve[i]=!1,is("\u0411\u0440\u0430\u0443\u0437\u0435\u0440 \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u0437\u0432\u0443\u043A")}i==="sound"&&is(ve.sound?"\u0417\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u044B":"\u0417\u0432\u0443\u043A\u0438 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u044B",1600)}(i==="tv"||i==="lamp")&&Jn.click(),ql(),Jn.sync(),Dn()}}for(let i of["lamp","tv","sound","rain","music"])ee("#"+i).onclick=()=>Nh(i);Vn("[data-bus]").forEach(i=>i.onclick=()=>Nh(i.dataset.bus));ql();function Io(){ee("#shade").style.opacity=1-ve.brightness/100,Oi.style.setProperty("--ui-bright",Math.min(1,.54+ve.brightness/174)),Oi.classList.toggle("still",ve.still),ee("#keepPanel").checked=ve.keepPanel,ee("#still").checked=ve.still,ee("#savePower").checked=ve.savePower;for(let i of Vn("[data-fx]"))i.setAttribute("aria-pressed",Number(i.dataset.fx)===ve.fx)}for(let i of Vn(".levels input")){i.value=ve[i.id];let t=i.nextElementSibling;t.value=i.value+"%",i.oninput=()=>{ve[i.id]=+i.value,t.value=i.value+"%",Io(),Jn.levels(),Lh()}}for(let i of Vn("[data-fx]"))i.onclick=()=>{ve.fx=Number(i.dataset.fx),Io(),Lh(),Dn()};for(let i of["still","savePower","keepPanel"])ee("#"+i).onchange=t=>{ve[i]=t.target.checked,Io(),Lh(),zi(),i==="savePower"&&Fh(),Dn()};Eh.addEventListener("change",()=>{ve.still=Eh.matches,Io(),Dn()});Io();var Fi=0,Eo=0,Sd=0,bd=0,Td=0;function wd(){Bi()?.close(),Gn=!0,rs.clear(),$n=null,ee("#tip").hidden=!0,ee("#wake").hidden=!1,ee("#wake").focus({preventScroll:!0}),ee("#stage").inert=!0,Vn(".chrome").forEach(i=>i.inert=!0),Bh()}function Ad(){Gn&&(Gn=!1,ee("#wake").hidden=!0,ee("#stage").inert=!1,Vn(".chrome").forEach(i=>i.inert=!1),Gl&&(Gl=!1,Jn.wake(),ve.sleep=0,Ro.style.opacity=0),zi(),Dn())}ee("#dark").onclick=wd;ee("#wake").onclick=Ad;function mr(){let i=Fi-Date.now(),t=Fi>0;if(t&&i<=0){Ed();return}let e=Math.max(0,Math.ceil(i/1e3)),n=Math.floor(e/60)+":"+String(e%60).padStart(2,"0");ee("#timer span").textContent=t?n:"\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430",ee("#timer").ariaLabel=t?"\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430 \xB7 \u043E\u0441\u0442\u0430\u043B\u043E\u0441\u044C "+n:"\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430",ee("#timer").classList.toggle("selected",t),ee("#timeinfo").textContent=t?"\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C "+n+". \u0421\u0432\u0435\u0442 \u0438 \u0437\u0432\u0443\u043A \u043F\u043B\u0430\u0432\u043D\u043E \u0443\u0433\u0430\u0441\u043D\u0443\u0442.":"\u0412\u044B\u0431\u0435\u0440\u0438 \u0432\u0440\u0435\u043C\u044F \u0432 \u043C\u0438\u043D\u0443\u0442\u0430\u0445. \u0421\u0432\u0435\u0442 \u0438 \u0437\u0432\u0443\u043A \u043F\u043B\u0430\u0432\u043D\u043E \u0443\u0433\u0430\u0441\u043D\u0443\u0442 \u043F\u0435\u0440\u0435\u0434 \u0441\u043D\u043E\u043C.",ee("#cancel").hidden=!t,ee("#choose button").textContent=t?"\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C":"\u041D\u0430\u0447\u0430\u0442\u044C",ve.sleep=t?Xl(1-i/Eo,0,1):0,Gl||(Ro.style.opacity=ve.sleep),Bi()&&(Bi().style.opacity=1-ve.sleep*.78)}function Uh(){clearTimeout(Sd),clearInterval(bd),Fi=Eo=0;for(let i of Vn("dialog"))i.style.opacity=""}function Ed(){Fi&&(Uh(),Gl=!0,ve.music=ve.sound=!1,Jn.finish(),ql(),Ro.style.opacity=1,wd(),mr())}function Cd(i){Uh();let t=Math.round(i*6e4);Fi=Date.now()+t,Eo=Math.min(6e4,t*.65),Jn.schedule(Fi,Eo),Sd=setTimeout(Ed,t),bd=setInterval(mr,500),mr(),ee("#timing").close(),is("\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430 \xB7 "+i+" \u043C\u0438\u043D")}ee("#timer").onclick=()=>{mr(),Po("timing")};for(let i of Vn("#minutes button"))i.ariaLabel=i.textContent+" \u043C\u0438\u043D\u0443\u0442",i.onclick=()=>{ee("#amount").value=i.textContent,Cd(+i.textContent)};ee("#choose").onsubmit=i=>{i.preventDefault(),Cd(+ee("#amount").value)};ee("#cancel").onclick=()=>{Uh(),mr(),Jn.schedule(0,0),ee("#timing").close(),is("\u0422\u0430\u0439\u043C\u0435\u0440 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D")};ee("#breath").onclick=()=>{Po("air");let i=performance.now(),t="",e=()=>{let n=(performance.now()-i)/1e3%10,s=n<4?"\u0412\u0434\u043E\u0445":"\u0412\u044B\u0434\u043E\u0445";s!==t&&(t=s,ee("#phase").textContent=s);let r=n<4?n/4:(10-n)/6;ee("#halo").style.transform="scale("+(ve.still?.82:.61+.37*(.5-.5*Math.cos(r*Math.PI)))+")"};e(),Td=setInterval(e,50)};var To,Ln,xd,li,ss=0,wo=0,Rd=0,Ss=0,Ui=0,Yl=0,Rh=44,_d,Co=1;function Vx(i){let[t,e,n,s,r,o,a]=Ah[i];return Co<1&&([e,n,s,r,o,a]=[[.06,1.485,4.87,.045,-.054,65],[.28,1.35,1.48,-.008,-.099,61],[-1.21,1.48,.44,.045,.009,56],[-.07,1.47,2.95,1.57,-.04,65],[.51,1.1,3.54,-.54,-.58,67],[.805,1.25,2.64,-.49,-.072,57],[1.71,1.27,3.34,1,-.068,74],[-1.42,1.38,2.99,.23,.02,59],[-2.31,1.33,1.54,.226,-.229,73],[1.112,1.24,3.98,Math.PI,-.062,66],[-1.34,1.49,1.893,Math.PI,0,81],[1.17,1.49,2.833,Math.PI,.04,83],[.975,1.25,2.45,.56,.201,74],[.41,1.209,3.67,-1.14,-.207,72],[.028,1.294,1.24,-.26,-.082,54],[-.335,1.37,2.822,2.8,-.065,61]][i]),[e,n,s,r,o,a]}var Zl=!0;function Vl(i){ss=i,Zl=!0,[wo,Rd,Ss,Ui,Yl,Rh]=Vx(i);for(let[t,e]of Vn(".views button").entries())e.setAttribute("aria-current",+e.dataset.view===i);li&&(li.fov=Pd(),li.updateProjectionMatrix()),Dn()}function Pd(){if(Co<1)return Rh;let i=Math.max(1,Math.min(1.33,1.67/Co));return gi.radToDeg(2*Math.atan(Math.tan(gi.degToRad(Rh/2))*i))}function es(i){if(Ln){if(rs.clear(),$n=null,ee("#tip").hidden=!0,Bi()?.close(),clearTimeout(_d),ve.still){Vl(i),ee("#curtain").style.opacity=0;return}ee("#curtain").style.opacity=1,_d=setTimeout(()=>{Vl(i),requestAnimationFrame(()=>requestAnimationFrame(()=>ee("#curtain").style.opacity=0))},395)}}for(let[i,[t]]of Ah.entries()){let e=document.createElement("button"),n=new Image;n.alt="",n.decoding="async",n.dataset.src=Wl("room/v"+i+".jpg"),e.append(n,t),e.title=t+" \xB7 "+(i<10?(i+1)%10:["P","I","U","Y","K","H"][i-10]),e.dataset.view=i,i>=10&&i<12&&(e.dataset.art=""),e.onclick=()=>es(i),ee(".views").append(e)}var Hx=Vn(".views button");ee(".views").replaceChildren(...[0,14,12,15,10,11,1,13,2,3,4,5,6,7,8,9].map(i=>Hx[i]));var bs=0,Id=ee("#printViewer"),ns=ee("#printImage");function gr(i){if(!Ln?.pictures?.length)return;let t=Ln.pictures.length;bs=(i+t)%t;let{name:e,surface:n}=Ln.pictures[bs];ns.width=n.width,ns.height=n.height,ns.getContext("2d").drawImage(n,0,0),ns.setAttribute("aria-label",e),ee("#printName").textContent=e,ee("#count").textContent=bs+1+" / "+t,Id.open||(Bi()?.close(),Po("printViewer"))}ee("#previousPrint").onclick=()=>gr(bs-1);ee("#nextPrint").onclick=()=>gr(bs+1);ee("#allPrints").onclick=()=>gr(0);Id.addEventListener("keydown",i=>{(i.key==="ArrowRight"||i.key==="ArrowLeft")&&(i.preventDefault(),gr(bs+(i.key==="ArrowRight"?1:-1)))});var pr;ns.onpointerdown=i=>{pr=[i.clientX,i.clientY],ns.setPointerCapture(i.pointerId)};ns.onpointerup=i=>{if(!pr)return;let t=i.clientX-pr[0],e=i.clientY-pr[1];pr=null,Math.abs(t)>42&&Math.abs(t)>1.3*Math.abs(e)&&gr(bs+(t<0?1:-1))};ns.onpointercancel=()=>{pr=null};function Fh(){if(Co=innerWidth/innerHeight,!To||!li)return;Zl&&Vl(ss),li.aspect=Co,li.fov=Pd(),li.updateProjectionMatrix();let i=ve.savePower?89e4:Ih.matches?13e5:31e5,t=Math.min(ve.savePower?1:2.1,devicePixelRatio*Math.max(1,1.28/devicePixelRatio),Math.sqrt(i/(innerWidth*innerHeight)));To.setPixelRatio(t),To.setSize(innerWidth,innerHeight,!1),Dn()}addEventListener("resize",Fh);function Ld(i,t){Zl=!1;let e=wo-Math.sin(Ui)*i+Math.cos(Ui)*t,n=Ss-Math.cos(Ui)*i-Math.sin(Ui)*t,s=(r,o)=>r>-2.12&&r<2.64&&o>.66&&o<5.53&&!(r>1.73&&o>1.19&&o<4.39)&&!(r>1.22&&o<1.17)&&!(r<-1.58&&o<1.42)&&!(r>.32&&o>5.04)&&!(r>.35&&r<1.68&&o>1.93&&o<3.51);s(e,Ss)&&(wo=e),(s(wo,n)||Ss<.66&&n>Ss)&&(Ss=n)}function Hl(i){return Ln?.pick(i.clientX/innerWidth,i.clientY/innerHeight,i.pointerType==="touch"||i.pointerType==="pen")}var Wx={stand:"\u0420\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0442\u0435\u043B\u0435\u0444\u043E\u043D",music:"\u041C\u0430\u0433\u043D\u0438\u0442\u043E\u043B\u0430",cat:"\u041F\u043E\u0433\u043B\u0430\u0434\u0438\u0442\u044C",water:"\u041A\u043E\u0441\u043D\u0443\u0442\u044C\u0441\u044F \u0432\u043E\u0434\u044B",tv:"\u0422\u0435\u043B\u0435\u0432\u0438\u0437\u043E\u0440",lamp:"\u0422\u043E\u0440\u0448\u0435\u0440",clock:"\u0422\u0430\u0439\u043C\u0435\u0440 \u0441\u043D\u0430",cabinet:"\u0420\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0441\u0435\u0440\u0432\u0430\u043D\u0442",book:"\u041F\u043E\u0434\u043E\u0439\u0442\u0438 \u043A \u0441\u0442\u043E\u043B\u0438\u043A\u0443",curtain:"\u0428\u0442\u043E\u0440\u044B"};function Jl(i){if(!i)return;let t=i.key;if(t.startsWith("print"))return gr(+t.slice(5));t==="cat"?(Ln.pet(),Jn.pet(),Dn()):t==="water"?(Ln.splash(i.point),Jn.plop(),Dn()):t==="clock"?ee("#timer").click():t==="stand"?es(ss===8?0:8):t==="cabinet"?es(ss===3?0:3):t==="book"?es(ss===4?0:4):t==="curtain"?(ve.curtains=!ve.curtains,Dn()):Nh(t)}Kn.onpointerdown=i=>{if($n||!Ln||i.button!==0||Gn||i.defaultPrevented)return;ee("#tip").hidden=!0,Kn.setPointerCapture(i.pointerId);let t=Hl(i);$n={id:i.pointerId,x:i.clientX,y:i.clientY,yaw:Ui,pitch:Yl,hit:t,moved:!1},t?.key==="cat"&&Jl(t)};Kn.onpointermove=i=>{let t=$n;if(!t){if(i.pointerType!=="mouse"||i.timeStamp-kl<64)return;kl=i.timeStamp;let s=Hl(i)?.key;Kn.style.cursor=s?"pointer":"grab";let r=ee("#tip");if(r.hidden=!s,!s)return;r.textContent=s.startsWith("print")?Ln.pictures[+s.slice(5)].name:s==="stand"&&ss===8||s==="cabinet"&&ss===3||s==="book"&&ss===4?"\u041A \u043E\u043A\u043D\u0443":Wx[s],r.style.left=Math.min(i.clientX+16,innerWidth-r.offsetWidth-12)+"px",r.style.top=Math.max(9,i.clientY-47)+"px";return}if(i.pointerId!==t.id)return;let e=i.clientX-t.x,n=i.clientY-t.y;if(Math.hypot(e,n)>6&&(t.moved=!0),t.hit?.key==="cat"){i.timeStamp-kl>80&&Hl(i)?.key==="cat"&&(kl=i.timeStamp,Jl(t.hit));return}t.moved&&(Zl=!1,Ui=t.yaw+e*Math.min(.005,2.8/innerHeight),Yl=Xl(t.pitch+n*Math.min(.004,2/innerHeight),-1.27,1.22),Dn())};Kn.onpointerleave=()=>{ee("#tip").hidden=!0};Kn.onpointercancel=Kn.onlostpointercapture=i=>{$n?.id===i.pointerId&&($n=null)};Kn.onpointerup=i=>{let t=$n;i.pointerId===t?.id&&($n=null,!t.moved&&t.hit&&t.hit.key!=="cat"&&Math.hypot(i.clientX-t.x,i.clientY-t.y)<9&&Hl(i)?.key===t.hit.key&&Jl(t.hit))};Kn.onwheel=i=>{Ln&&!i.ctrlKey&&(Ld(Xl(-i.deltaY*.0012,-.18,.18),0),Dn())};for(let i of["pointermove","pointerdown","wheel","focusin"])addEventListener(i,t=>{Gn||(i==="pointerdown"&&Oi.classList.contains("idle")&&t.preventDefault(),zi())},{passive:i!=="pointerdown",capture:!0});addEventListener("keydown",i=>{if(Gn){i.preventDefault(),i.repeat||Ad();return}if(zi(),i.metaKey||i.altKey||i.ctrlKey||Bi()||i.repeat)return;if(i.code==="Escape"){ee("#tip").hidden=!0,Oi.classList.add("idle");return}if(i.code==="Space"&&i.target.closest("button"))return;let t={KeyT:"tv",Space:"lamp",KeyV:"views",KeyQ:"sound",KeyM:"music",KeyR:"rain",KeyF:"full",KeyB:"breath"}[i.code];if(t){i.preventDefault();let e=ee("#"+t);e.hidden||e.click();return}if(/^Digit[0-9]$/.test(i.code)){es((+i.code.slice(-1)+9)%10);return}if(i.code==="KeyK"||i.code==="KeyH"){es(i.code==="KeyK"?14:15);return}if(i.code==="KeyU"||i.code==="KeyY"){es(i.code==="KeyU"?12:13);return}if(i.code==="KeyP"||i.code==="KeyI"){es(i.code==="KeyP"?10:11);return}if(i.code==="KeyC"&&Ln){Jl({key:"cat"});return}["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&(rs.add(i.code),i.preventDefault(),Dn())});addEventListener("keyup",i=>rs.delete(i.code));addEventListener("blur",()=>{rs.clear(),$n=null});var fr=(...i)=>Number(i.some(t=>rs.has(t))),Ni=0,So=0,Ph=0,Oh=0;function Dn(){Ph=performance.now()+5300,Ln&&!Gn&&!document.hidden&&!Ni&&!Dh&&(clearTimeout(Oh),Ni=requestAnimationFrame(Ao))}function Bh(){cancelAnimationFrame(Ni),Ni=0,So=0,clearTimeout(Oh)}function Ao(i){if(Ni=0,Gn||!Ln||document.hidden||Dh)return;let t=So?(i-So)*.001:.05,e=Oi.classList.contains("idle")||!!Bi();if(So&&t<.96/(ve.savePower?e?12:18:e?24:Ih.matches?30:48)){Ni=requestAnimationFrame(Ao);return}So=i;let n=fr("KeyW","ArrowUp")-fr("KeyS","ArrowDown"),s=fr("KeyD")-fr("KeyA"),r=fr("ArrowLeft")-fr("ArrowRight"),o=Math.min(.09,t);if((n||s||r)&&(Ui+=r*o*1.14,Ld(n*o*1.03,s*o*1.03),Ph=i+1500),li.position.set(wo,Rd,Ss),li.rotation.set(Yl,Ui,0,"YXZ"),Ln.draw(Math.min(t,.13),ve),Ch||(Dd(),zi()),ve.still&&i>Ph&&Ch){Oh=setTimeout(()=>{!Gn&&!document.hidden&&!Ni&&(Ni=requestAnimationFrame(Ao))},Math.min(6e4,60030-Date.now()%6e4));return}Ni=requestAnimationFrame(Ao)}document.addEventListener("visibilitychange",()=>{if(document.hidden){Bh(),rs.clear();return}Fi&&(mr(),Fi&&Jn.schedule(Fi,Eo)),Gn||(zi(),Dn())});function Dd(){Ch=!0,Oi.classList.add("ready"),setTimeout(()=>ee("#load").hidden=!0,875)}function vd(){Dh=!0,Bh(),Kn.hidden=!0,ee("#stage").style.backgroundImage='url("'+Wl("room/poster.jpg")+'")';for(let i of["views","lamp","tv","rain","looks","still","savePower"]){let t=ee("#"+i);t.matches("input")?t.parentNode.hidden=!0:t.hidden=!0}ee(".caption").hidden=!0,Dd(),zi(),is("\u0411\u0435\u0437 3D \xB7 \u043C\u0443\u0437\u044B\u043A\u0430, \u0434\u044B\u0445\u0430\u043D\u0438\u0435 \u0438 \u0442\u0430\u0439\u043C\u0435\u0440 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B",6500)}async function Xx(){try{li=new xn(44,1,.025,80),xd=new fs,To=new Ol({canvas:Kn,antialias:!1,powerPreference:"default"}),Kn.addEventListener("webglcontextlost",i=>{i.preventDefault(),vd()}),Fh(),Ln=await dd(To,xd,li,Wl),Vl(0),Ao(performance.now())}catch(i){console.error(i),vd()}}Xx();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
